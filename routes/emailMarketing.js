const express = require('express');
const router = express.Router();
const { z } = require('zod');
const { verifyToken } = require('./auth');
const { EmailCampaign, EmailSendLog, EmailUnsubscribe } = require('../models');
const {
  getAudienceSummary,
  sendTestEmail,
  sendCampaign,
  verifyUnsubscribeToken,
} = require('../services/emailMarketingService');
const { cleanText } = require('../utils/sanitize');

const TRANSPARENT_GIF = Buffer.from(
  'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  'base64'
);

const testEmailSchema = z.object({
  toEmail: z.string().trim().email().max(255),
  subject: z.string().trim().min(1).max(200),
  previewText: z.string().trim().max(255).optional().default(''),
  bodyHtml: z.string().trim().min(1).max(45000),
  utmCampaign: z.string().trim().max(120).optional().default('test_preview'),
});

const sendCampaignSchema = z.object({
  subject: z.string().trim().min(1).max(200),
  previewText: z.string().trim().max(255).optional().default(''),
  bodyHtml: z.string().trim().min(1).max(45000),
  segment: z.enum(['all', 'leads', 'app_users']).optional().default('all'),
  utmCampaign: z.string().trim().max(120).optional().default('dholera_newsletter'),
});

// GET audience summary across Leads, Comments, and AppUsers (Admin)
router.get('/audience', verifyToken, async (req, res) => {
  try {
    const summary = await getAudienceSummary();
    res.json({ success: true, ...summary });
  } catch (err) {
    console.error('[EmailMarketing Audience] Error:', err);
    res.status(500).json({ error: 'Failed to load email audience.' });
  }
});

// GET campaign history + Unit 5 KPIs (Admin)
router.get('/campaigns', verifyToken, async (req, res) => {
  try {
    const campaigns = await EmailCampaign.findAll({
      order: [['createdAt', 'DESC']],
      limit: 30,
      raw: true,
    });

    const formatted = campaigns.map((c) => {
      const attempted = c.total_recipients || 0;
      const delivered = Math.max(0, (c.sent_count || 0) - (c.bounce_count || 0));
      const opens = c.open_count || 0;
      const clicks = c.click_count || 0;
      const unsubs = c.unsubscribe_count || 0;

      return {
        ...c,
        deliveryRate: attempted > 0 ? Number(((delivered / attempted) * 100).toFixed(1)) : 0,
        openRate: delivered > 0 ? Number(((opens / delivered) * 100).toFixed(1)) : 0,
        ctor: opens > 0 ? Number(((clicks / opens) * 100).toFixed(1)) : 0,
        bounceRate: attempted > 0 ? Number((((c.bounce_count || 0) / attempted) * 100).toFixed(1)) : 0,
        unsubscribeRate: delivered > 0 ? Number(((unsubs / delivered) * 100).toFixed(2)) : 0,
      };
    });

    res.json({ success: true, campaigns: formatted });
  } catch (err) {
    console.error('[EmailMarketing Campaigns] Error:', err);
    res.status(500).json({ error: 'Failed to load email campaigns.' });
  }
});

// POST send a single test email (Admin)
router.post('/test', verifyToken, async (req, res) => {
  try {
    const parsed = testEmailSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid test email payload.' });
    }
    const result = await sendTestEmail(parsed.data);
    res.json(result);
  } catch (err) {
    console.error('[EmailMarketing Test] Error:', err.message);
    res.status(500).json({ error: err.message || 'Failed to send test email.' });
  }
});

// POST create and send a campaign to a selected audience segment (Admin)
router.post('/send', verifyToken, async (req, res) => {
  try {
    const parsed = sendCampaignSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid campaign payload.' });
    }
    const campaign = await sendCampaign(parsed.data);
    res.status(201).json({ success: true, campaign });
  } catch (err) {
    console.error('[EmailMarketing Send] Error:', err.message);
    res.status(500).json({ error: err.message || 'Failed to send email campaign.' });
  }
});

// GET open tracking pixel (Public)
router.get('/track/open/:trackingFile', async (req, res) => {
  try {
    const trackingId = cleanText(String(req.params.trackingFile || '').replace(/\.gif$/i, ''), 64);
    if (trackingId) {
      const log = await EmailSendLog.findOne({ where: { tracking_id: trackingId } });
      if (log && !log.opened_at) {
        await log.update({ opened_at: new Date() });
        await EmailCampaign.increment('open_count', { by: 1, where: { id: log.campaign_id } });
      }
    }
  } catch (_) {}

  res.set({
    'Content-Type': 'image/gif',
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  });
  res.status(200).end(TRANSPARENT_GIF);
});

const ALLOWED_REDIRECT_HOSTS = new Set(
  [
    'dholeraplatform.com',
    'www.dholeraplatform.com',
    'api.dholeraplatform.com',
    ...(process.env.ALLOWED_REDIRECT_HOSTS || '').split(',').map((h) => h.trim().toLowerCase()).filter(Boolean),
  ]
);

// GET click tracking redirect (Public)
router.get('/track/click/:trackingId', async (req, res) => {
  const rawUrl = String(req.query.url || '').trim();
  let safeRedirect = 'https://www.dholeraplatform.com';
  try {
    const parsed = new URL(rawUrl);
    const hostname = parsed.hostname.toLowerCase();
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      ALLOWED_REDIRECT_HOSTS.has(hostname)
    ) {
      safeRedirect = parsed.toString();
    }
  } catch (_) {}

  try {
    const trackingId = cleanText(req.params.trackingId, 64);
    if (trackingId) {
      const log = await EmailSendLog.findOne({ where: { tracking_id: trackingId } });
      if (log) {
        if (!log.opened_at) {
          await log.update({ opened_at: new Date(), clicked_at: new Date() });
          await EmailCampaign.increment({ open_count: 1, click_count: 1 }, { where: { id: log.campaign_id } });
        } else if (!log.clicked_at) {
          await log.update({ clicked_at: new Date() });
          await EmailCampaign.increment('click_count', { by: 1, where: { id: log.campaign_id } });
        }
      }
    }
  } catch (_) {}

  res.redirect(302, safeRedirect);
});

// GET one-click signed unsubscribe (Public)
router.get('/unsubscribe', async (req, res) => {
  const token = String(req.query.token || '');
  const trackingId = cleanText(req.query.tid, 64);
  const email = verifyUnsubscribeToken(token);

  if (!email) {
    return res.status(400).send('<h2>Invalid or expired unsubscribe link.</h2>');
  }

  try {
    await EmailUnsubscribe.findOrCreate({
      where: { email },
      defaults: { email, source: 'email_footer', unsubscribed_at: new Date() }
    });

    if (trackingId) {
      const log = await EmailSendLog.findOne({ where: { tracking_id: trackingId } });
      if (log && !log.unsubscribed_at) {
        await log.update({ unsubscribed_at: new Date() });
        await EmailCampaign.increment('unsubscribe_count', { by: 1, where: { id: log.campaign_id } });
      }
    }
  } catch (err) {
    console.error('[EmailMarketing Unsubscribe] Error:', err.message);
  }

  res.set('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(`<!DOCTYPE html>
<html>
<body style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center;color:#0f172a;">
  <h2>You have been unsubscribed</h2>
  <p style="color:#475569;line-height:1.6;"><strong>${email}</strong> has been removed from Dholera Platform email updates.</p>
  <p style="margin-top:24px;"><a href="https://www.dholeraplatform.com" style="color:#ea580c;">Return to Dholera Platform</a></p>
</body>
</html>`);
});

module.exports = router;
