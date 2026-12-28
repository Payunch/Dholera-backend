const { Lead, PdfView, PdfDocument, Update, Setting } = require('../models');
const { Op } = require('sequelize');
const ExcelJS = require('exceljs');
const { Readable } = require('stream');
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const { verifyToken } = require('../routes/auth');
const { 
  normalizePhone, 
  buildManualWhatsAppMessage, 
  logWhatsAppActivity 
} = require('../services/whatsapp');
const {
  normalizeIndianPhone,
  findMatchingLead,
  linkLeadToMatchingUser,
} = require('../services/userLeadSyncService');
const { logAuditEvent } = require('../services/auditLogger');
const { maybeNotifyHighInterestLead, isHighInterestLead, maybeSendWelcomeMessage } = require('../services/leadNotifications');
const LeadIntelligenceService = require('../services/leadIntelligence');
const { cleanText, cleanEmail, cleanPathFragment, parsePositiveInt } = require('../utils/sanitize');
const multer = require('multer');
const memoryUpload = multer({ storage: multer.memoryStorage() });

// Rate Limiters removed


const isValidPhone = (phone) => {
  if (!phone) return false;
  const digits = String(phone).replace(/\D/g, '');
  // Extract last 10 digits if it includes country code
  const last10 = digits.length >= 10 ? digits.slice(-10) : digits;
  return /^[6-9]\d{9}$/.test(last10);
};
const ALLOWED_LEAD_STATUSES = new Set(['New', 'Contacted', 'Converted', 'Follow-up', 'Not Interested', 'Closed']);

const extractToken = (authHeader = '') => {
  if (!authHeader) return '';
  if (authHeader.toLowerCase().startsWith('bearer ')) return authHeader.slice(7).trim();
  return authHeader.trim();
};

const safeJsonParse = (value, fallback = []) => {
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (err) {
    return fallback;
  }
};

const getLeadContext = async (lead) => {
  const plainLead = lead?.get ? lead.get({ plain: true }) : { ...lead };
  const VisitorSession = require('../models').VisitorSession;
  const sessions = plainLead.browserFingerprint && VisitorSession
    ? await VisitorSession.findAll({
        where: { browserFingerprint: plainLead.browserFingerprint },
        order: [['createdAt', 'DESC']]
      })
    : [];

  const pdfViews = plainLead.id
    ? await PdfView.findAll({
        where: { lead_id: plainLead.id },
        include: [PdfDocument],
        order: [['createdAt', 'DESC']]
      })
    : [];

  const sessionPages = sessions.flatMap((session) => safeJsonParse(session.visitedPages, []));
  const leadPages = safeJsonParse(plainLead.visited_pages, []);
  const pages = [...new Set([...leadPages, ...sessionPages])];

  return {
    plainLead,
    sessions,
    pdfViews,
    pages,
    total_sessions: sessions.length,
    totalTimeSpent: (plainLead.timeSpent || 0) + sessions.reduce((acc, session) => acc + (session.timeSpent || 0), 0),
    pdf_view_count: pdfViews.length
  };
};

const maybeNotifyLeadIfHighInterest = async (lead, context = {}) => {
  const leadData = lead?.get ? lead.get({ plain: true }) : { ...lead };
  const notificationContext = {
    pages: context.pages || safeJsonParse(leadData.visited_pages, []),
    sessions: context.sessions || [],
    views: context.pdfViews || context.views || []
  };
  const mergedLeadData = {
    ...leadData,
    timeSpent: context.totalTimeSpent ?? leadData.timeSpent,
    pdf_view_count: notificationContext.views.length
  };

  if (!isHighInterestLead(mergedLeadData)) {
    return { notified: false, reason: 'not_high_interest' };
  }

  if (leadData.high_interest_whatsapp_notified_at) {
    return { notified: false, reason: 'already_notified' };
  }

  const result = await maybeNotifyHighInterestLead(mergedLeadData, notificationContext);
  const updates = {};
  if (result.whatsapp?.sent && !leadData.high_interest_whatsapp_notified_at) {
    updates.high_interest_whatsapp_notified_at = new Date();
  }
  if (Object.keys(updates).length && lead?.update) {
    await lead.update(updates);
  }

  return result;
};

// GET all leads (Admin) - with filters and search
exports.getLeads = async (req, res) => {
  try {
    const status = cleanText(req.query?.status, 40);
    const source = cleanText(req.query?.source, 80);
    const search = cleanText(req.query?.search, 80).replace(/[%_]/g, '');
    const days = parsePositiveInt(req.query?.days, 0, 3650);
    
    // Pagination
    const page = parsePositiveInt(req.query?.page, 1, 1000);
    const limit = parsePositiveInt(req.query?.limit, 50, 100);
    const offset = (page - 1) * limit;

    const where = {};
    
    if (status && ALLOWED_LEAD_STATUSES.has(status)) where.status = status;
    if (source) where.source = source;
    if (days) {
      const date = new Date();
      date.setDate(date.getDate() - days);
      where.createdAt = { [Op.gte]: date };
    }
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { phone: { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows: leads } = await Lead.findAndCountAll({ 
      where, 
      include: [{
        model: PdfView,
        include: [PdfDocument]
      }],
      order: [['createdAt', 'DESC']],
      limit,
      offset
    });

    const VisitorSession = require('../models').VisitorSession;
    // Manually attach VisitorSession data for each lead based on fingerprint
    const leadsWithIntelligence = await Promise.all(leads.map(async (lead) => {
      const plainLead = lead.get({ plain: true });
      const leadPages = safeJsonParse(plainLead.visited_pages, []);

      if (plainLead.browserFingerprint && VisitorSession) {
        const sessions = await VisitorSession.findAll({
          where: { browserFingerprint: plainLead.browserFingerprint },
          order: [['createdAt', 'DESC']]
        });
        plainLead.sessions = sessions;
        plainLead.total_sessions = sessions.length;
        
        // Re-calculate total time spent including anonymous sessions
        plainLead.totalTimeSpent = (plainLead.timeSpent || 0) + sessions.reduce((acc, s) => acc + (s.timeSpent || 0), 0);

        // Merge visited pages from Lead and all associated sessions
        const sessionPages = sessions.flatMap((s) => safeJsonParse(s.visitedPages, []));
        plainLead.visitedPages = [...new Set([...leadPages, ...sessionPages])];
      } else {
        plainLead.sessions = [];
        plainLead.total_sessions = 0;
        plainLead.totalTimeSpent = plainLead.timeSpent || 0;
        plainLead.visitedPages = leadPages;
      }
      return plainLead;
    }));

    res.json({ data: leadsWithIntelligence, total: count, page, pageSize: limit });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// GET check if visitor is already verified by fingerprint
exports.checkVisitor = async (req, res) => {
  try {
    const fingerprint = cleanText(req.params?.fingerprint, 120);
    if (!/^fp_[a-z0-9]+$/i.test(fingerprint)) {
      return res.status(400).json({ error: 'Invalid fingerprint format.' });
    }

    const lead = await Lead.findOne({ 
      where: { browserFingerprint: fingerprint, verified: true },
      order: [['updatedAt', 'DESC']]
    });
    
    if (lead) {
      // Update visit count for returning visitor without exposing PII or auth tokens
      await lead.update({ 
        returning_visitor: true,
        visit_count: lead.visit_count + 1
      });
      return res.json({ verified: true, returning: true });
    }
    
    res.json({ verified: false });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

/**
 * POST /api/leads/onboard
 * Required: name, phone
 * No OTP verification. Just stores the lead and returns a token.
 */
// onboardRateLimiter removed

const extractAttribution = (body = {}, defaultUtmSource = '') => ({
  utm_source: cleanText(body?.utm_source, 80) || defaultUtmSource,
  utm_medium: cleanText(body?.utm_medium, 120) || null,
  utm_campaign: cleanText(body?.utm_campaign, 160) || null,
  utm_content: cleanText(body?.utm_content, 160) || null,
  utm_term: cleanText(body?.utm_term, 160) || null,
  gclid: cleanText(body?.gclid, 255) || null,
  first_touch_source: cleanText(body?.first_touch_source, 120) || null,
});

// POST Onboard Lead (Public)
exports.onboardLead = async (req, res) => {
  try {
    const name = cleanText(req.body?.name, 120) || 'Verified Visitor';
    const phone = cleanText(req.body?.phone, 20);
    const source = cleanText(req.body?.source, 80) || 'Quick Onboard';
    const browserFingerprint = cleanText(req.body?.browserFingerprint, 120);
    const sessionId = cleanText(req.body?.sessionId, 100);
    const preferred_language = cleanText(req.body?.preferred_language, 5) || 'en';
    const budget = cleanText(req.body?.budget, 64);
    const preferredZone = cleanText(req.body?.preferredZone, 80);
    const plotSize = cleanText(req.body?.plotSize, 64);
    const blogSlug = cleanText(req.body?.blogSlug, 160);
    const projectSlug = cleanText(req.body?.projectSlug, 160);
    const plotCategory = cleanText(req.body?.plotCategory, 120);
    const projectId = req.body?.projectId ? cleanText(String(req.body.projectId), 64) : '';
    const consentAccepted = req.body?.consentAccepted;
    const attribution = extractAttribution(req.body, 'organic');

    if (!phone) {
      return res.status(400).json({ error: 'Phone Number is required' });
    }

    if ((source === 'blog_inline_enquiry' || source === 'project_detail_enquiry') && consentAccepted !== true) {
      return res.status(400).json({ error: 'Please accept the privacy policy and contact consent.' });
    }

    const localPhone = normalizeIndianPhone(phone);

    if (!isValidPhone(localPhone)) {
      return res.status(400).json({ error: 'Invalid phone number format' });
    }

    // Server-side-only test mode: never controlled by public request parameters
    const configuredTestPhone = process.env.LEAD_TEST_PHONE
      ? normalizeIndianPhone(process.env.LEAD_TEST_PHONE)
      : '';
    const isServerTestLead =
      process.env.LEAD_TEST_MODE === 'true' &&
      Boolean(configuredTestPhone) &&
      localPhone === configuredTestPhone &&
      /^\[TEST\]/i.test(name);

    const effectiveSource = isServerTestLead
      ? (source.endsWith('_test') ? source : `${source}_test`)
      : source;

    const enquiryPayload = (budget || preferredZone || plotSize || blogSlug || projectSlug || plotCategory || projectId || isServerTestLead) ? {
      ...(budget ? { budget } : {}),
      ...(preferredZone ? { preferredZone } : {}),
      ...(plotSize ? { plotSize } : {}),
      ...(blogSlug ? { blogSlug } : {}),
      ...(projectSlug ? { projectSlug } : {}),
      ...(plotCategory ? { plotCategory } : {}),
      ...(projectId ? { projectId } : {}),
      ...(consentAccepted === true ? { consentAcceptedAt: new Date().toISOString() } : {}),
      ...(isServerTestLead ? { isTest: true } : {}),
    } : null;

    const enquirySummaryParts = [];
    if (isServerTestLead) enquirySummaryParts.push('[TEST RECORD]');
    if (source === 'blog_inline_enquiry') enquirySummaryParts.push('Blog Inline Enquiry');
    if (source === 'project_detail_enquiry') enquirySummaryParts.push('Project Detail Enquiry');
    if (preferredZone) enquirySummaryParts.push(`Zone: ${preferredZone}`);
    if (budget) enquirySummaryParts.push(`Budget: ${budget}`);
    if (plotSize) enquirySummaryParts.push(`Plot Size: ${plotSize}`);
    if (plotCategory) enquirySummaryParts.push(`Category: ${plotCategory}`);
    if (blogSlug) enquirySummaryParts.push(`Blog: ${blogSlug}`);
    if (projectSlug) enquirySummaryParts.push(`Project: ${projectSlug}`);
    if (projectId) enquirySummaryParts.push(`Project ID: ${projectId}`);
    const enquiryNote = enquirySummaryParts.length > 0
      ? `[${new Date().toISOString().slice(0, 10)}] ${enquirySummaryParts.join(' | ')}`
      : '';

    // Find or create lead (deduplicating phone variants & linking AppUser if present)
    let lead = await findMatchingLead({ phone: localPhone });
    let isDuplicateEnquiry = false;

    if (lead && isServerTestLead) {
      let existingPrefs = {};
      try {
        existingPrefs = lead.investor_preferences ? JSON.parse(lead.investor_preferences) : {};
      } catch {
        existingPrefs = {};
      }
      const isExistingTestLead = Boolean(existingPrefs.isTest) || String(lead.source || '').endsWith('_test');
      if (!isExistingTestLead) {
        return res.status(409).json({
          error: 'LEAD_TEST_PHONE matches an existing customer lead; refusing to overwrite or relabel.'
        });
      }
    }

    if (lead) {
      let existingPrefs = {};
      try {
        existingPrefs = lead.investor_preferences ? JSON.parse(lead.investor_preferences) : {};
      } catch {
        existingPrefs = {};
      }
      if (blogSlug && existingPrefs.blogSlug === blogSlug && source === 'blog_inline_enquiry') {
        isDuplicateEnquiry = true;
      }
      const mergedPrefs = enquiryPayload ? JSON.stringify({ ...existingPrefs, ...enquiryPayload }) : lead.investor_preferences;
      const mergedNotes = enquiryNote
        ? (lead.notes ? `${lead.notes}\n${enquiryNote}` : enquiryNote)
        : lead.notes;

      const isInlineEnquirySource = source === 'blog_inline_enquiry' || source === 'project_detail_enquiry';
      await lead.update({
        name: (!lead.name || lead.name === 'Verified Visitor') ? name : lead.name,
        browserFingerprint: browserFingerprint || lead.browserFingerprint,
        verified: true,
        source: (isInlineEnquirySource || isServerTestLead) ? effectiveSource : (lead.source || effectiveSource),
        preferred_language: preferred_language || lead.preferred_language,
        ...(mergedPrefs ? { investor_preferences: mergedPrefs } : {}),
        ...(mergedNotes ? { notes: mergedNotes } : {}),
        ...(attribution.utm_source && attribution.utm_source !== 'organic' && { utm_source: attribution.utm_source }),
        ...(attribution.utm_medium && { utm_medium: attribution.utm_medium }),
        ...(attribution.utm_campaign && { utm_campaign: attribution.utm_campaign }),
        ...(attribution.utm_content && { utm_content: attribution.utm_content }),
        ...(attribution.utm_term && { utm_term: attribution.utm_term }),
        ...(attribution.gclid && { gclid: attribution.gclid }),
        ...(!lead.first_touch_source && attribution.first_touch_source && { first_touch_source: attribution.first_touch_source }),
      });
    } else {
      const leadToken = `LT_${crypto.randomBytes(16).toString('hex')}`;
      lead = await Lead.create({
        name,
        phone: localPhone,
        lead_token: leadToken,
        browserFingerprint,
        verified: true,
        source: effectiveSource,
        preferred_language,
        ...(enquiryPayload ? { investor_preferences: JSON.stringify(enquiryPayload) } : {}),
        ...(enquiryNote ? { notes: enquiryNote } : {}),
        ...attribution,
        first_touch_source: attribution.first_touch_source || attribution.utm_source,
      });
    }

    await linkLeadToMatchingUser(lead);

    // Return success immediately so the UI navigates in < 50ms
    res.json({
      success: true,
      lead_token: lead.lead_token,
      name: lead.name,
      phone: lead.phone,
      duplicate: isDuplicateEnquiry,
    });

    setImmediate(async () => {
      try {
        await LeadIntelligenceService.updateLeadIntelligence(lead);
      } catch (e) {
        console.error('[onboardLead.intelligence]', e.message);
      }

      try {
        await logAuditEvent({
          eventType: 'lead.onboard.success',
          actorType: 'lead',
          actorId: localPhone,
          success: true,
          ip: req.ip,
          userAgent: req.headers['user-agent'],
          details: { leadId: lead.id }
        });
      } catch (e) {
        console.error('[onboardLead.audit]', e.message);
      }

      try {
        if (!isServerTestLead) {
          const { sendAdminNotification } = require('../services/notificationService');
          await sendAdminNotification(
            'New User Onboarded',
            `${lead.name} (${lead.phone}) joined the platform.`,
            { 
              type: 'lead_onboard', 
              lead_id: lead.id.toString(),
              name: lead.name,
              phone: lead.phone,
              source: lead.source || 'Website',
              createdAt: lead.createdAt.toISOString()
            }
          );
        }
      } catch (e) {
        console.error('[onboardLead.adminNotification]', e.message);
      }
    });
  } catch (err) {
    console.error('Onboard error:', err);
    res.status(500).json({ error: 'Failed to onboard user' });
  }
};

// POST Verify OTP (Public)
exports.verifyOtp = async (req, res) => {
  try {
    const name = cleanText(req.body?.name, 120) || 'Verified Visitor';
    const phone = cleanText(req.body?.phone, 20);
    const firebaseToken = req.body?.firebaseToken;
    const browserFingerprint = cleanText(req.body?.browserFingerprint, 120);
    const sessionId = cleanText(req.body?.sessionId, 100);
    const preferred_language = cleanText(req.body?.preferred_language, 5) || 'en';
    const attribution = extractAttribution(req.body, 'organic');
    const utm_source = attribution.utm_source;

    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const localPhone = normalizeIndianPhone(phone);

    if (!isValidPhone(localPhone)) {
      return res.status(400).json({ error: 'Invalid phone number format' });
    }

    // Firebase Token Verification
    const admin = require('firebase-admin');
    if (firebaseToken && admin.apps.length > 0) {
      try {
        const decodedToken = await admin.auth().verifyIdToken(firebaseToken);
        const tokenPhone = decodedToken.phone_number;
        if (tokenPhone) {
          const cleanTokenPhone = tokenPhone.replace(/\D/g, '').slice(-10);
          if (cleanTokenPhone !== localPhone) {
            return res.status(400).json({ error: 'Phone number mismatch with verified OTP.' });
          }
        } else {
          return res.status(400).json({ error: 'Verification token does not contain a phone number.' });
        }
      } catch (err) {
        console.error('[VerifyOTP] Token verification failed:', err.message);
        return res.status(401).json({ error: 'OTP verification token is invalid or expired.' });
      }
    } else if (process.env.NODE_ENV === 'production') {
      // Allow bypass in production only if App Check/Firebase is specifically bypass-configured
      if (process.env.BYPASS_APP_CHECK !== 'true') {
        return res.status(400).json({ error: 'Firebase OTP verification token is required in production.' });
      }
    }

    // Find or create lead (deduplicating phone variants & linking AppUser if present)
    let lead = await findMatchingLead({ phone: localPhone });
    
    if (lead) {
      await lead.update({ 
        name: (!lead.name || lead.name === 'Verified Visitor') ? name : lead.name,
        browserFingerprint: browserFingerprint || lead.browserFingerprint,
        verified: true,
        preferred_language: preferred_language || lead.preferred_language,
        ...(utm_source && utm_source !== 'organic' && { utm_source }),
        ...(attribution.utm_medium && { utm_medium: attribution.utm_medium }),
        ...(attribution.utm_campaign && { utm_campaign: attribution.utm_campaign }),
        ...(attribution.utm_content && { utm_content: attribution.utm_content }),
        ...(attribution.utm_term && { utm_term: attribution.utm_term }),
        ...(attribution.gclid && { gclid: attribution.gclid }),
        ...(!lead.first_touch_source && attribution.first_touch_source && { first_touch_source: attribution.first_touch_source }),
      });
    } else {
      const leadToken = `LT_${crypto.randomBytes(16).toString('hex')}`;
      let score = 25; // Base score for verified OTP
      if (utm_source && utm_source !== 'organic') score += 10;
      
      lead = await Lead.create({
        name,
        phone: localPhone,
        lead_token: leadToken,
        browserFingerprint,
        verified: true,
        source: 'OTP Onboard',
        preferred_language,
        ...attribution,
        utm_source: utm_source || 'organic',
        first_touch_source: attribution.first_touch_source || utm_source || 'organic',
        score
      });
    }

    await linkLeadToMatchingUser(lead);

    // Set Session access
    if (req.session) {
      req.session.pdfVerified = true;
      req.session.verifiedLeadId = lead.id;
    }

    // Return success immediately so the UI navigates in < 50ms
    res.json({
      success: true,
      lead_token: lead.lead_token,
      name: lead.name,
      phone: lead.phone
    });

    setImmediate(async () => {
      try {
        await LeadIntelligenceService.updateLeadIntelligence(lead);
      } catch (e) {}

      try {
        await logAuditEvent({
          eventType: 'lead.otp_verify.success',
          actorType: 'lead',
          actorId: localPhone,
          success: true,
          ip: req.ip,
          userAgent: req.headers['user-agent'],
          details: { leadId: lead.id }
        });
      } catch (e) {}

      try {
        const { sendAdminNotification } = require('../services/notificationService');
        await sendAdminNotification(
          'New Lead Verified via OTP',
          `${lead.name} (${lead.phone}) completed OTP verification and unlocked PDFs.`,
          { 
            type: 'lead_otp_verify', 
            lead_id: lead.id.toString(),
            name: lead.name,
            phone: lead.phone,
            createdAt: lead.createdAt.toISOString()
          }
        );
      } catch (e) {}

      try {
        await maybeSendWelcomeMessage(lead);
      } catch (e) {}
    });
  } catch (err) {
    console.error('Verify OTP error:', err);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
};

// POST save lead directly (LEGACY -> Redirect to onboard)
exports.saveDirect = async (req, res) => {
  req.url = '/onboard';
  return exports.onboardLead(req, res);
};

// POST track returning verified user
exports.trackReturning = async (req, res) => {
  try {
    const leadToken = extractToken(req.headers['authorization']);
    if (!leadToken) return res.status(403).json({ error: 'Missing token' });

    const page = cleanPathFragment(req.body?.page, 120);
    const timeSpent = parsePositiveInt(req.body?.timeSpent, 5, 60);
    
    const lead = await Lead.findOne({ where: { lead_token: leadToken } });
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    let pages = JSON.parse(lead.visited_pages || '[]');
    if (page && !pages.includes(page)) {
      pages.push(page);
    }

    // Accumulate time spent
    const newTime = (lead.timeSpent || 0) + (timeSpent || 5);
    
    await lead.update({
      timeSpent: newTime,
      visited_pages: JSON.stringify(pages),
      last_contacted: new Date()
    });

    // AI Intelligence Update & High-Interest Notification (non-blocking on external providers)
    try {
      await LeadIntelligenceService.updateLeadIntelligence(lead);
    } catch (intelErr) {
      console.error('[trackReturning.intelligence]', intelErr.message);
    }

    try {
      const leadContext = await getLeadContext(lead);
      await maybeNotifyHighInterestLead(lead, leadContext);
    } catch (notifyErr) {
      console.error('[trackReturning.highInterest]', notifyErr.message);
    }

    // Trigger behavioral follow up if applicable (fire and forget)
    const { maybeSendBehavioralFollowUp } = require('../services/leadNotifications');
    maybeSendBehavioralFollowUp(lead).catch(err => console.error('Failed to send behavioral follow up:', err));

    res.json({ success: true, lead: { name: lead.name, phone: lead.phone } });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// GET verify lead token (Public/Lead)
exports.verifyLeadToken = async (req, res) => {
  try {
    const leadToken = extractToken(req.headers['authorization']);
    if (!leadToken) return res.status(401).json({ error: 'No token provided' });

    const lead = await Lead.findOne({ where: { lead_token: leadToken, verified: true } });
    if (!lead) {
      return res.status(404).json({ error: 'Lead session invalid or expired' });
    }

    res.json({ 
      valid: true, 
      lead: { 
        id: lead.id,
        name: lead.name, 
        phone: lead.phone,
        status: lead.status,
        source: lead.source,
        is_registered: lead.is_registered,
        is_trial: lead.is_trial,
        is_pro: lead.is_pro,
        createdAt: lead.createdAt
      } 
    });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// PATCH update lead profile (Public/Lead with token)
exports.updateProfile = async (req, res) => {
  try {
    const leadToken = extractToken(req.headers['authorization']);
    if (!leadToken) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const lead = await Lead.findOne({ where: { lead_token: leadToken, verified: true } });
    if (!lead) {
      return res.status(404).json({ error: 'Lead session invalid or expired' });
    }

    const nextName = cleanText(req.body?.name, 120);

    const updates = {};
    if (nextName) updates.name = nextName;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No profile changes provided' });
    }

    await lead.update(updates);

    return res.json({
      success: true,
      lead: {
        id: lead.id,
        name: lead.name,
        phone: lead.phone,
        status: lead.status,
        source: lead.source,
        is_registered: lead.is_registered,
        is_pro: lead.is_pro,
        createdAt: lead.createdAt
      }
    });
  } catch (err) {
    return res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// GET export leads to Excel (Admin)
exports.exportLeads = async (req, res) => {
  try {
    const leads = await Lead.findAll({
      include: [{
        model: PdfView,
        include: [PdfDocument]
      }],
      order: [['createdAt', 'DESC']]
    });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Leads');
    const sessionsSheet = workbook.addWorksheet('Visitor Sessions');
    const viewsSheet = workbook.addWorksheet('Document Views');
    const updatesSheet = workbook.addWorksheet('Property Updates');

    worksheet.columns = [
      { header: 'Name', key: 'name', width: 20 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Time Spent (s)', key: 'time_spent', width: 15 },
      { header: 'Source', key: 'source', width: 15 },
      { header: 'Visits', key: 'visit_count', width: 10 },
      { header: 'Total Sessions', key: 'total_sessions', width: 14 },
      { header: 'Document Views', key: 'document_views', width: 14 },
      { header: 'Pages Visited', key: 'pages_visited', width: 40 },
      { header: 'Created Date', key: 'createdAt', width: 20 },
      { header: 'Last Contacted', key: 'last_contacted', width: 20 }
    ];

    sessionsSheet.columns = [
      { header: 'Lead Name', key: 'lead_name', width: 20 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Fingerprint', key: 'browserFingerprint', width: 24 },
      { header: 'Session ID', key: 'sessionId', width: 24 },
      { header: 'Time Spent (s)', key: 'timeSpent', width: 15 },
      { header: 'Visited Pages', key: 'visitedPages', width: 50 },
      { header: 'Created Date', key: 'createdAt', width: 20 }
    ];

    viewsSheet.columns = [
      { header: 'Lead Name', key: 'lead_name', width: 20 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Document', key: 'document', width: 30 },
      { header: 'Category', key: 'category', width: 18 },
      { header: 'Viewed At', key: 'viewedAt', width: 20 },
      { header: 'Time Spent (s)', key: 'timeSpent', width: 15 }
    ];

    updatesSheet.columns = [
      { header: 'Title', key: 'title', width: 30 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Content', key: 'content', width: 50 },
      { header: 'Image URL', key: 'imageUrl', width: 30 },
      { header: 'Published', key: 'published', width: 10 },
      { header: 'Created At', key: 'createdAt', width: 20 }
    ];

    for (const lead of leads) {
      const context = await getLeadContext(lead);
      worksheet.addRow({
        name: lead.name,
        phone: lead.phone,
        status: lead.status,
        time_spent: lead.timeSpent,
        source: lead.source,
        visit_count: lead.visit_count,
        total_sessions: context.total_sessions,
        document_views: context.pdf_view_count,
        pages_visited: context.pages.join(', '),
        createdAt: new Date(lead.createdAt).toLocaleString(),
        last_contacted: lead.last_contacted ? new Date(lead.last_contacted).toLocaleString() : ''
      });

      context.sessions.forEach((session) => {
        sessionsSheet.addRow({
          lead_name: lead.name,
          phone: lead.phone,
          browserFingerprint: lead.browserFingerprint,
          sessionId: session.sessionId,
          timeSpent: session.timeSpent,
          visitedPages: session.visitedPages,
          createdAt: new Date(session.createdAt).toLocaleString()
        });
      });

      context.pdfViews.forEach((view) => {
        viewsSheet.addRow({
          lead_name: lead.name,
          phone: lead.phone,
          document: view.PdfDocument?.title || 'Document',
          category: view.PdfDocument?.category || '',
          viewedAt: new Date(view.createdAt).toLocaleString(),
          timeSpent: view.time_spent || 0
        });
      });
    }

    // Add updates to sheet
    const updates = await Update.findAll({ order: [['createdAt', 'DESC']] });
    updates.forEach((update) => {
      updatesSheet.addRow({
        title: update.title,
        category: update.category,
        content: update.content,
        imageUrl: update.imageUrl,
        published: update.published ? 'Yes' : 'No',
        createdAt: new Date(update.createdAt).toLocaleString()
      });
    });
    
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + 'leads_export.xlsx');
    
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error('EXPORT LEADS ERROR:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// POST a new lead (Public)
exports.createLead = async (req, res) => {
  try {
    const name = cleanText(req.body?.name, 120);
    const source = cleanText(req.body?.source, 80);
    const email = cleanEmail(req.body?.email);
    const notes = cleanText(req.body?.notes, 2000);
    const attribution = extractAttribution(req.body, 'organic');
    const utm_source = attribution.utm_source;
    const sessionId = cleanText(req.body?.sessionId, 100);
    const phone = cleanText(req.body?.phone, 20);
    const preferred_language = cleanText(req.body?.preferred_language, 5) || 'en';

    const localPhone = normalizeIndianPhone(phone);

    if (!name || !isValidPhone(localPhone)) {
      return res.status(400).json({ error: 'Valid name and phone are required.' });
    }

    let timeSpent = 0;
    let visitedPages = '[]';
    
    const VisitorSession = require('../models').VisitorSession;
    if (sessionId && VisitorSession) {
      const session = await VisitorSession.findOne({ where: { sessionId } });
      if (session) {
        timeSpent = session.timeSpent;
        visitedPages = session.visitedPages;
      }
    }
    
    let score = 10; // Base score
    if (source && source.toLowerCase().includes('site visit')) score += 50;
    else if (source && source.toLowerCase().includes('contact')) score += 20;
    if (utm_source !== 'organic') score += 10;

    let lead = await findMatchingLead({ phone: localPhone, email });
    if (lead) {
      await lead.update({
        name: (!lead.name || lead.name === 'Verified Visitor') ? name : lead.name,
        ...(!lead.email && email && { email }),
        ...(!lead.notes && notes && { notes }),
        ...(!lead.source && source && { source }),
        score: Math.max(lead.score || 0, score),
        timeSpent: Math.max(lead.timeSpent || 0, timeSpent),
        ...(preferred_language && !lead.preferred_language && { preferred_language }),
        ...(attribution.utm_medium && !lead.utm_medium && { utm_medium: attribution.utm_medium }),
        ...(attribution.utm_campaign && !lead.utm_campaign && { utm_campaign: attribution.utm_campaign }),
        ...(attribution.utm_content && !lead.utm_content && { utm_content: attribution.utm_content }),
        ...(attribution.utm_term && !lead.utm_term && { utm_term: attribution.utm_term }),
        ...(attribution.gclid && !lead.gclid && { gclid: attribution.gclid }),
        ...(!lead.first_touch_source && { first_touch_source: attribution.first_touch_source || utm_source }),
      });
    } else {
      lead = await Lead.create({
        name,
        phone: localPhone,
        ...(email && { email }),
        ...(notes && { notes }),
        source: source || 'Website',
        ...attribution,
        first_touch_source: attribution.first_touch_source || utm_source,
        score,
        timeSpent,
        visited_pages: visitedPages,
        preferred_language
      });
    }

    await linkLeadToMatchingUser(lead);

    // Send HTTP response immediately so browser navigates to thank-you page in < 50ms
    res.status(201).json(lead);

    // Run AI Intelligence & external notifications asynchronously in the background
    setImmediate(async () => {
      try {
        await LeadIntelligenceService.updateLeadIntelligence(lead);
      } catch (err) {
        console.error('[createLead.intelligence]', err.message);
      }
      
      try {
        await maybeSendWelcomeMessage(lead);
      } catch (err) {
        console.error('[createLead.welcome]', err.message);
      }

      try {
        const { sendAdminNotification } = require('../services/notificationService');
        await sendAdminNotification(
          'New Lead Registered',
          `${lead.name} has joined the platform via ${lead.source}`,
          { 
            type: 'lead_registration', 
            lead_id: lead.id.toString(),
            name: lead.name,
            phone: lead.phone,
            source: lead.source || 'Website',
            createdAt: lead.createdAt.toISOString()
          }
        );
      } catch (err) {
        console.error('[createLead.adminNotification]', err.message);
      }

      try {
        await maybeNotifyHighInterestLead(lead, { pages: safeJsonParse(visitedPages, []), totalTimeSpent: timeSpent });
      } catch (err) {
        console.error('[createLead.highInterest]', err.message);
      }
    });
  } catch (err) {
    console.error('[leadsController.createLead]', err);
    res.status(400).json({ error: 'Unable to create the lead right now.' });
  }
};

// PUT update lead status (Admin)
exports.updateStatus = async (req, res) => {
  try {
    const status = cleanText(req.body?.status, 40);
    if (!ALLOWED_LEAD_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Invalid lead status' });
    }

    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    await lead.update({ status, last_contacted: new Date() });

    await maybeNotifyLeadIfHighInterest(lead);

    await logAuditEvent({
      eventType: 'lead.status.updated',
      actorType: 'admin',
      actorId: req.user?.role || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { leadId: lead.id, status }
    });

    res.json(lead);
  } catch (err) {
    console.error('[leadsController.updateStatus]', err);
    res.status(400).json({ error: 'Unable to update the lead right now.' });
  }
};

// PUT update lead notes (Admin)
exports.updateNotes = async (req, res) => {
  try {
    const notes = cleanText(req.body?.notes, 2000);
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    await lead.update({ notes });

    await logAuditEvent({
      eventType: 'lead.notes.updated',
      actorType: 'admin',
      actorId: req.user?.role || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { leadId: lead.id }
    });

    res.json(lead);
  } catch (err) {
    console.error('[leadsController.updateNotes]', err);
    res.status(400).json({ error: 'Unable to update the lead right now.' });
  }
};



// GET WhatsApp URL for a lead (Admin)
exports.getWhatsappUrl = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    const url = await buildManualWhatsAppMessage(lead);
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// POST log WhatsApp activity (Admin)
exports.logWhatsapp = async (req, res) => {
  try {
    const leadId = req.params.id;
    const messageSent = req.body?.message_sent !== false;
    
    const log = await logWhatsAppActivity({ 
      leadId, 
      messageSent, 
      messageType: 'manual' 
    });

    await logAuditEvent({
      eventType: 'lead.whatsapp.manual_click',
      actorType: 'admin',
      actorId: req.user?.role || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { leadId, logId: log.id }
    });

    res.json({ success: true, log });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// POST import leads from Excel (Admin)
exports.importLeads = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileName = String(req.file.originalname || '');
    const extension = fileName.slice(fileName.lastIndexOf('.')).toLowerCase();
    if (!['.csv', '.xlsx'].includes(extension)) {
      return res.status(400).json({ error: 'Please upload a CSV or XLSX file.' });
    }

    const workbook = new ExcelJS.Workbook();
    if (extension === '.csv') {
      await workbook.csv.read(Readable.from([req.file.buffer]));
    } else {
      await workbook.xlsx.load(req.file.buffer);
    }
    const worksheet = workbook.getWorksheet(1); // Get first worksheet
    if (!worksheet) {
      return res.status(400).json({ error: 'The import file does not contain a worksheet.' });
    }
    
    const leadsToCreate = [];
    const summary = { total: 0, created: 0, updated: 0, failed: 0 };

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header

      const name = cleanText(row.getCell(1).value, 120);
      const phone = cleanText(row.getCell(2).value, 20);
      const status = cleanText(row.getCell(4).value, 40);

      const localPhone = normalizeIndianPhone(phone);

      if (name && isValidPhone(localPhone)) {
        leadsToCreate.push({
          name,
          phone: localPhone,
          status: ALLOWED_LEAD_STATUSES.has(status) ? status : 'New',
          source: 'Import'
        });
        summary.total++;
      } else {
        summary.failed++;
      }
    });

    for (const leadData of leadsToCreate) {
      let lead = await findMatchingLead({ phone: leadData.phone });
      if (lead) {
        await lead.update({
          name: (!lead.name || lead.name === 'Verified Visitor') ? leadData.name : lead.name,
          status: lead.status && lead.status !== 'New' ? lead.status : leadData.status,
          source: lead.source || leadData.source,
        });
        await linkLeadToMatchingUser(lead);
        summary.updated++;
      } else {
        lead = await Lead.create(leadData);
        await linkLeadToMatchingUser(lead);
        summary.created++;
      }
    }

    await logAuditEvent({
      eventType: 'leads.imported',
      actorType: 'admin',
      actorId: req.user?.username || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: summary
    });

    res.json({ success: true, summary });
  } catch (err) {
    console.error('Import error:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// PUT mark lead as read
exports.markRead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    await lead.update({ isRead: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// GET full system backup (JSON)
exports.systemBackup = async (req, res) => {
  try {
    const { UserSession, AuditLog } = require('../models');
    const data = {
      leads: await Lead.findAll(),
      updates: await Update.findAll(),
      sessions: await (UserSession?.findAll() || Promise.resolve([])),
      pdfs: await PdfDocument.findAll(),
      settings: await Setting.findAll(),
      auditLogs: await (AuditLog?.findAll() || Promise.resolve([]))
    };
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=' + 'dholera_full_backup.json');
    res.send(JSON.stringify(data, null, 2));
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// POST restore from backup
exports.systemRestore = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    
    const root = JSON.parse(req.file.buffer.toString());
    const data = root.data || root;
    
    const results = {
      leads: { created: 0, updated: 0 },
      updates: { created: 0, updated: 0 },
      sessions: { created: 0 },
      pdfs: { created: 0, updated: 0 }
    };

    const leadList = data.Lead || data.leads;
    if (leadList) {
      for (const item of leadList) {
        const [obj, created] = await Lead.findOrCreate({
          where: { phone: item.phone },
          defaults: item
        });
        if (!created) {
          await obj.update(item);
          results.leads.updated++;
        } else {
          results.leads.created++;
        }
      }
    }

    const updateList = data.Update || data.updates;
    if (updateList) {
      for (const item of updateList) {
        const [obj, created] = await Update.findOrCreate({
          where: { title: item.title },
          defaults: item
        });
        if (!created) {
          await obj.update(item);
          results.updates.updated++;
        } else {
          results.updates.created++;
        }
      }
    }

    const pdfList = data.PdfDocument || data.pdfs;
    if (pdfList) {
      for (const item of pdfList) {
        const [obj, created] = await PdfDocument.findOrCreate({
          where: { title: item.title },
          defaults: item
        });
        if (!created) {
          await obj.update(item);
          results.pdfs.updated++;
        } else {
          results.pdfs.created++;
        }
      }
    }

    const { UserSession } = require('../models');
    const sessionList = data.UserSession || data.sessions;
    if (sessionList && UserSession) {
      for (const item of sessionList) {
        await UserSession.create(item);
        results.sessions.created++;
      }
    }

    await logAuditEvent({
      eventType: 'system.restore',
      actorType: 'admin',
      actorId: req.user?.username || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: results
    });

    res.json({ success: true, results });
  } catch (err) {
    console.error('Restore error:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};



// POST Google Ads Webhook
exports.googleAdsWebhook = async (req, res) => {
  try {
    const payload = req.body;
    const webhookKey = process.env.GOOGLE_ADS_WEBHOOK_KEY;
    
    // Fail closed if the key is not configured in the environment
    if (!webhookKey) {
      console.error('CRITICAL: GOOGLE_ADS_WEBHOOK_KEY is not defined in environment variables.');
      return res.status(500).json({ error: 'Server configuration error' });
    }
    
    // 1. Verify Key
    if (payload.google_key !== webhookKey) {
      console.warn('Invalid Google Ads Webhook Key received:', payload.google_key);
      return res.status(401).json({ error: 'Unauthorized key' });
    }
    
    // 2. Extract Data
    let name = '';
    let firstName = '';
    let lastName = '';
    let phone = '';
    let email = '';
    
    if (Array.isArray(payload.user_column_data)) {
      for (const field of payload.user_column_data) {
        if (field.column_id === 'FULL_NAME' || field.column_name === 'Full Name' || field.column_name === 'Name') name = field.string_value;
        if (field.column_id === 'FIRST_NAME' || field.column_name === 'First Name') firstName = field.string_value;
        if (field.column_id === 'LAST_NAME' || field.column_name === 'Last Name') lastName = field.string_value;
        if (field.column_id === 'PHONE_NUMBER' || field.column_name === 'User Phone' || field.column_name === 'Phone number') phone = field.string_value;
        if (field.column_id === 'EMAIL' || field.column_name === 'User Email' || field.column_name === 'Email') email = field.string_value;
      }
    }
    
    // Combine first and last name if Full Name wasn't provided
    if (!name) {
      name = [firstName, lastName].filter(Boolean).join(' ') || 'Google Ads Lead';
    }
    
    if (!phone) {
      return res.status(400).json({ error: 'Phone is missing in payload' });
    }
    
    // 3. Normalize Phone
    const localPhone = normalizeIndianPhone(phone);
    const cleanedEmail = cleanEmail(email);

    // 4. Save to DB (deduplicate & link matching AppUser if present)
    let lead = await findMatchingLead({ phone: localPhone, email: cleanedEmail });
    const created = !lead;
    if (!lead) {
      lead = await Lead.create({
        name: cleanText(name, 120),
        phone: localPhone,
        source: payload.is_test ? 'Google Ads (Test)' : 'Google Ads',
        utm_source: 'google_ads',
        score: payload.is_test ? 0 : 75, // High score for ads
        verified: true, // Lead form phone is pre-verified by Google
        email: cleanedEmail || null
      });
    } else if (!payload.is_test) {
      await lead.update({
        source: lead.source || 'Google Ads',
        utm_source: lead.utm_source && lead.utm_source !== 'organic' ? lead.utm_source : 'google_ads',
        score: (lead.score || 0) + 20,
        last_contacted: new Date(),
        ...(!lead.email && cleanedEmail && { email: cleanedEmail }),
      });
    }

    await linkLeadToMatchingUser(lead);
    
    // 5. Intelligence & Notifications (non-blocking on external WhatsApp/FCM failures)
    if (!payload.is_test) {
      try {
        const LeadIntelligenceService = require('../services/leadIntelligence');
        await LeadIntelligenceService.updateLeadIntelligence(lead);
      } catch (intelErr) {
        console.error('[googleAdsWebhook.intelligence]', intelErr.message);
      }

      try {
        const { sendAdminNotification } = require('../services/notificationService');
        await sendAdminNotification(
          'New Google Ads Lead 🚀',
          `${lead.name} (${lead.phone}) just submitted the Google Ads form!`,
          { 
            type: 'lead_google_ads', 
            lead_id: lead.id.toString(),
            name: lead.name,
            phone: lead.phone,
            source: lead.source,
            createdAt: lead.createdAt.toISOString()
          }
        );
      } catch (notifyErr) {
        console.error('[googleAdsWebhook.adminNotification]', notifyErr.message);
      }
      
      try {
        const { maybeSendWelcomeMessage } = require('../services/leadNotifications');
        await maybeSendWelcomeMessage(lead);
      } catch (waErr) {
        console.error('[googleAdsWebhook.welcome]', waErr.message);
      }
    }
    
    res.status(200).json({ success: true, message: 'Lead received successfully' });
  } catch (err) {
    console.error('Google Ads Webhook Error:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};

// DELETE a lead (Admin)
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    const { PdfView, WhatsAppLog, PdfPurchase } = require('../models');
    
    // Manually delete associated rows to prevent SQLITE_CONSTRAINT error
    if (PdfView) await PdfView.destroy({ where: { lead_id: lead.id } });
    if (WhatsAppLog) await WhatsAppLog.destroy({ where: { lead_id: lead.id } });
    if (PdfPurchase) await PdfPurchase.destroy({ where: { lead_id: lead.id } });
    
    await lead.destroy();
    
    await logAuditEvent({
      eventType: 'lead.deleted',
      actorType: 'admin',
      actorId: req.user?.role || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { leadId: req.params.id, name: lead.name, phone: lead.phone }
    });

    res.json({ success: true, message: 'Lead deleted successfully' });
  } catch (err) {
    console.error('Failed to delete lead:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
};



