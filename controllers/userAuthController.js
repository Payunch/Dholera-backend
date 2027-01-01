const bcrypt = require('bcrypt');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const { sequelize, AppUser, PasswordResetOtp, Lead } = require('../models');
const { sendOtpEmail } = require('../services/sendOtpEmail');
const { cleanText, cleanEmail } = require('../utils/sanitize');
const {
  normalizeIndianPhone,
  serializePreferences,
  parsePreferences,
  syncUserToLead,
} = require('../services/userLeadSyncService');
const LeadIntelligenceService = require('../services/leadIntelligence');
const { maybeSendWelcomeMessage } = require('../services/leadNotifications');
const { subscribeTokenToTopic } = require('../services/notificationService');
const { cloudinary, hasCloudinaryConfig } = require('../services/cloudinary');

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_TTL = '30d';
const OTP_TTL_MS = 5 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;
const MAX_LOGIN_ATTEMPTS = 3;
const LOGIN_BASE_LOCK_MS = Number.parseInt(process.env.USER_LOGIN_BASE_LOCK_MS || `${5 * 60 * 1000}`, 10);
const LOGIN_MAX_LOCK_MS = Number.parseInt(process.env.USER_LOGIN_MAX_LOCK_MS || `${60 * 60 * 1000}`, 10);

const normalizePhone = (value) => normalizeIndianPhone(value);

const userPayload = (user, lead = null) => ({
  id: user.id,
  name: user.name,
  phone: user.phone,
  email: user.email,
  avatar_url: user.avatar_url || null,
  data_improvement_consent: user.data_improvement_consent !== false,
  consent_updated_at: user.consent_updated_at || null,
  preferred_language: user.preferred_language || 'en',
  preferred_theme: user.preferred_theme || 'light',
  onboarding_step: user.onboarding_step || 'account_created',
  onboarding_completed_at: user.onboarding_completed_at || null,
  investor_preferences: parsePreferences(user.investor_preferences),
  lead_id: lead?.id || null,
  lead_token: lead?.lead_token || null,
});

const buildOnboardingStatus = (user, lead = null) => {
  const preferences = parsePreferences(user.investor_preferences) || parsePreferences(lead?.investor_preferences) || null;
  const preferencesCompleted = Boolean(
    preferences &&
    Object.values(preferences).some((value) => value !== null && value !== undefined && value !== '')
  );

  return {
    step: user.onboarding_step || 'account_created',
    completedAt: user.onboarding_completed_at || null,
    completed: Boolean(user.onboarding_completed_at),
    checklist: {
      accountCreated: true,
      preferencesCompleted,
      notificationsEnabled: Boolean(user.fcm_token || lead?.fcm_token),
      leadLinked: Boolean(lead?.id),
    },
    preferences,
  };
};

const signToken = (user) => jwt.sign({ sub: user.id, role: 'user' }, JWT_SECRET, { expiresIn: TOKEN_TTL });
const hashOtp = (code) => crypto.createHash('sha256').update(code).digest('hex');
const normalizeIp = (value) => String(value || '').replace(/^::ffff:/, '').slice(0, 64);
const readRequestMeta = (req) => ({
  ip: normalizeIp(req.headers['x-forwarded-for']?.toString().split(',')[0] || req.ip || req.socket?.remoteAddress || ''),
  userAgent: String(req.headers['user-agent'] || '').slice(0, 1000),
});
const isFourDigitPin = (value) => /^\d{4}$/.test(String(value || ''));
const isStrongPassword = (value) => {
  const s = String(value || '');
  return s === s.trim() && /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,72}$/.test(s);
};
let appUserColumnsPromise = null;

async function getAppUserColumns() {
  if (process.env.NODE_ENV === 'test') {
    const tableName = AppUser.getTableName();
    const resolvedTableName = typeof tableName === 'object' && tableName !== null ? tableName.tableName : tableName;
    const columns = await AppUser.sequelize.getQueryInterface().describeTable(resolvedTableName);
    return new Set(Object.keys(columns));
  }
  if (!appUserColumnsPromise) {
    appUserColumnsPromise = (async () => {
      const tableName = AppUser.getTableName();
      const resolvedTableName = typeof tableName === 'object' && tableName !== null ? tableName.tableName : tableName;
      const columns = await AppUser.sequelize.getQueryInterface().describeTable(resolvedTableName);
      return new Set(Object.keys(columns));
    })();
  }
  return appUserColumnsPromise;
}

async function safeUpdateUser(user, values) {
  const columns = await getAppUserColumns();
  const filtered = Object.fromEntries(
    Object.entries(values).filter(([key]) => columns.has(key)),
  );
  if (Object.keys(filtered).length === 0) return user;
  return user.update(filtered);
}

function configured(res) {
  if (JWT_SECRET && JWT_SECRET !== 'replace-me-too') return true;
  res.status(503).json({ error: 'User authentication is not configured on the server.' });
  return false;
}

exports.signup = async (req, res) => {
  if (!configured(res)) return;
  try {
    const name = cleanText(req.body?.name, 120);
    const email = cleanEmail(req.body?.email);
    const phone = normalizePhone(req.body?.phone);
    const password = String(req.body?.password || '');
    const acceptedTerms = req.body?.accepted_terms === true || req.body?.acceptedTerms === true;
    const acceptedPrivacy = req.body?.accepted_privacy === true || req.body?.acceptedPrivacy === true;
    const dataImprovementConsent = req.body?.data_improvement_consent !== false;
    const preferredLanguage = cleanText(req.body?.preferred_language, 10) || 'en';
    const preferredTheme = cleanText(req.body?.preferred_theme, 20) || 'light';
    const source = cleanText(req.body?.source, 80) || 'App Signup';
    const investorPreferencesJson = serializePreferences(req.body?.investor_preferences);

    if (!name || !email || !/^[6-9]\d{9}$/.test(phone) || !isStrongPassword(password)) {
      return res.status(400).json({ error: 'Name, valid mobile, email, and a strong password (8–72 chars with uppercase, lowercase, number, and special character) are required.' });
    }
    if (!acceptedTerms || !acceptedPrivacy) {
      return res.status(400).json({ error: 'You must accept the Privacy Policy and Terms & Conditions before creating an account.' });
    }
    const existing = await AppUser.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'An account already exists for this email. Please sign in.' });
    if (await AppUser.findOne({ where: { phone } })) return res.status(409).json({ error: 'An account already exists for this mobile number.' });
    const meta = readRequestMeta(req);
    const now = new Date();
    const passwordHash = await bcrypt.hash(password, 12);

    const user = await AppUser.create({
      name,
      email,
      phone,
      password_hash: passwordHash,
    });

    await safeUpdateUser(user, {
      last_login_at: now,
      last_login_ip: meta.ip,
      last_login_user_agent: meta.userAgent,
      signup_ip: meta.ip,
      signup_user_agent: meta.userAgent,
      accepted_terms_at: now,
      accepted_privacy_at: now,
      data_improvement_consent: dataImprovementConsent,
      consent_updated_at: now,
      preferred_language: preferredLanguage,
      preferred_theme: preferredTheme,
      onboarding_step: investorPreferencesJson ? 'preferences_set' : 'account_created',
      ...(investorPreferencesJson && { investor_preferences: investorPreferencesJson }),
    });

    const lead = await syncUserToLead(user, {
      source,
      preferred_language: preferredLanguage,
      preferred_theme: preferredTheme,
      investor_preferences: investorPreferencesJson,
      utm_source: cleanText(req.body?.utm_source, 80) || 'app',
      utm_medium: cleanText(req.body?.utm_medium, 120),
      utm_campaign: cleanText(req.body?.utm_campaign, 160),
      utm_content: cleanText(req.body?.utm_content, 160),
      utm_term: cleanText(req.body?.utm_term, 160),
      gclid: cleanText(req.body?.gclid, 255),
      first_touch_source: cleanText(req.body?.first_touch_source, 120),
    });

    res.status(201).json({
      success: true,
      token: signToken(user),
      user: userPayload(user, lead),
      lead_id: lead.id,
      lead_token: lead.lead_token,
    });

    setImmediate(async () => {
      try {
        await LeadIntelligenceService.updateLeadIntelligence(lead);
      } catch (e) {
        console.error('[userAuth.signup.intelligence]', e.message);
      }

      try {
        const io = req.app?.get?.('io');
        if (io) {
          io.to('admin_alerts').emit('new_lead', {
            id: lead.id,
            name: lead.name,
            phone: lead.phone,
            source: lead.source,
            user_id: user.id,
            createdAt: lead.createdAt,
          });
        }
      } catch (e) {
        console.error('[userAuth.signup.socket]', e.message);
      }

      try {
        const { sendAdminNotification } = require('../services/notificationService');
        await sendAdminNotification(
          'New Investor Account',
          `${user.name} (${user.phone}) signed up and synced to CRM.`,
          {
            type: 'user_signup',
            lead_id: String(lead.id),
            user_id: String(user.id),
            name: user.name,
            phone: user.phone,
            source: lead.source || 'App Signup',
          }
        );
      } catch (e) {
        console.error('[userAuth.signup.adminNotification]', e.message);
      }

      try {
        await maybeSendWelcomeMessage(lead);
      } catch (e) {
        console.error('[userAuth.signup.welcome]', e.message);
      }
    });
  } catch (err) {
    if (err?.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'An account already exists for this email or mobile number.' });
    }
    console.error('[userAuth.signup]', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
};

exports.login = async (req, res) => {
  if (!configured(res)) return;
  const identifier = cleanText(req.body?.identifier, 255).toLowerCase();
  const user = await AppUser.findOne({ where: identifier.includes('@') ? { email: identifier } : { phone: normalizePhone(identifier) } });
  const meta = readRequestMeta(req);
  const now = new Date();
  if (!user) {
    return res.status(401).json({ error: 'Invalid email/mobile number or password.' });
  }
  if (user.locked_until && new Date(user.locked_until) > now) {
    const remainingMs = new Date(user.locked_until).getTime() - now.getTime();
    const remainingMinutes = Math.max(1, Math.ceil(remainingMs / 60000));
    return res.status(429).json({
      error: `Account is locked for ${remainingMinutes} minute(s) after too many failed attempts.`,
    });
  }
  const password = String(req.body?.password || '');
  if (password.length < 4 || password.length > 72 || !(await bcrypt.compare(password, user.password_hash))) {
    const failedLoginAttempts = (user.failed_login_attempts || 0) + 1;
    const updates = {
      failed_login_attempts: failedLoginAttempts,
      last_failed_login_at: now,
      last_login_ip: meta.ip,
      last_login_user_agent: meta.userAgent,
    };
    if (failedLoginAttempts >= MAX_LOGIN_ATTEMPTS) {
      const lockExponent = failedLoginAttempts - MAX_LOGIN_ATTEMPTS;
      const lockMs = Math.min(LOGIN_BASE_LOCK_MS * Math.pow(2, lockExponent), LOGIN_MAX_LOCK_MS);
      updates.locked_until = new Date(now.getTime() + lockMs);
    }
    await safeUpdateUser(user, updates);
    return res.status(401).json({ error: 'Invalid email/mobile number or password.' });
  }
  await safeUpdateUser(user, {
    last_login_at: now,
    last_login_ip: meta.ip,
    last_login_user_agent: meta.userAgent,
    failed_login_attempts: 0,
    locked_until: null,
    last_failed_login_at: null,
  });

  let lead = null;
  try {
    lead = await syncUserToLead(user);
  } catch (syncErr) {
    console.error('[userAuth.login.sync]', syncErr.message);
  }

  return res.json({
    success: true,
    token: signToken(user),
    requiresPasswordUpgrade: isFourDigitPin(password),
    user: userPayload(user, lead),
    lead_id: lead?.id || null,
    lead_token: lead?.lead_token || null,
  });
};

exports.me = async (req, res) => {
  try {
    let lead = await Lead.findOne({ where: { user_id: req.appUser.id } });
    if (!lead) {
      lead = await syncUserToLead(req.appUser);
    }
    return res.json({
      success: true,
      user: userPayload(req.appUser, lead),
      lead_id: lead?.id || null,
      lead_token: lead?.lead_token || null,
    });
  } catch (err) {
    console.error('[userAuth.me]', err);
    return res.json({ success: true, user: userPayload(req.appUser, null), lead_id: null, lead_token: null });
  }
};

exports.getOnboarding = async (req, res) => {
  try {
    const user = req.appUser;
    let lead = await Lead.findOne({ where: { user_id: user.id } });
    if (!lead) {
      lead = await syncUserToLead(user);
    }
    return res.json({
      success: true,
      user: userPayload(user, lead),
      onboarding: buildOnboardingStatus(user, lead),
    });
  } catch (err) {
    console.error('[userAuth.getOnboarding]', err);
    return res.status(500).json({ error: 'Failed to load onboarding state.' });
  }
};

exports.updateOnboarding = async (req, res) => {
  try {
    const user = req.appUser;
    const body = req.body || {};

    const existingPrefs = parsePreferences(user.investor_preferences) || {};
    const nestedPrefs = (body.investor_preferences && typeof body.investor_preferences === 'object')
      ? body.investor_preferences
      : (parsePreferences(body.investor_preferences) || {});

    const mergedPrefs = {
      ...existingPrefs,
      ...nestedPrefs,
    };

    if (body.goal !== undefined) mergedPrefs.goal = cleanText(body.goal, 80);
    if (body.budgetRange !== undefined) mergedPrefs.budgetRange = cleanText(body.budgetRange, 80);
    if (body.preferredTp !== undefined) mergedPrefs.preferredTp = cleanText(body.preferredTp, 80);
    if (body.horizon !== undefined) mergedPrefs.horizon = cleanText(body.horizon, 80);
    if (body.siteVisitInterest !== undefined) mergedPrefs.siteVisitInterest = Boolean(body.siteVisitInterest);

    const preferredLanguage = body.preferred_language ? cleanText(body.preferred_language, 10) : (user.preferred_language || 'en');
    const preferredTheme = body.preferred_theme ? cleanText(body.preferred_theme, 20) : (user.preferred_theme || 'light');
    const isCompleted = body.completed !== false;
    const nextStep = cleanText(body.onboarding_step, 40) || (isCompleted ? 'completed' : 'preferences_updated');
    const serializedPrefs = serializePreferences(mergedPrefs);

    await safeUpdateUser(user, {
      investor_preferences: serializedPrefs,
      preferred_language: preferredLanguage,
      preferred_theme: preferredTheme,
      onboarding_step: nextStep,
      ...(isCompleted && !user.onboarding_completed_at ? { onboarding_completed_at: new Date() } : {}),
    });

    const lead = await syncUserToLead(user, {
      preferred_language: preferredLanguage,
      preferred_theme: preferredTheme,
      investor_preferences: serializedPrefs,
    });

    try {
      await LeadIntelligenceService.updateLeadIntelligence(lead);
    } catch (intelErr) {
      console.error('[userAuth.updateOnboarding.intelligence]', intelErr.message);
    }

    return res.json({
      success: true,
      user: userPayload(user, lead),
      onboarding: buildOnboardingStatus(user, lead),
    });
  } catch (err) {
    console.error('[userAuth.updateOnboarding]', err);
    return res.status(500).json({ error: 'Failed to save onboarding preferences.' });
  }
};

exports.updateFcmToken = async (req, res) => {
  try {
    const user = req.appUser;
    const fcmToken = cleanText(req.body?.fcmToken || req.body?.fcm_token, 4096);
    if (!fcmToken) {
      return res.status(400).json({ error: 'FCM Token required' });
    }

    await safeUpdateUser(user, { fcm_token: fcmToken });
    const lead = await Lead.findOne({ where: { user_id: user.id } });
    if (lead) {
      await lead.update({ fcm_token: fcmToken });
    }
    await subscribeTokenToTopic(fcmToken, 'investors');

    return res.json({ success: true, leadSynced: Boolean(lead) });
  } catch (err) {
    console.error('[userAuth.updateFcmToken]', err);
    return res.status(500).json({ error: 'Failed to register FCM token.' });
  }
};

exports.updateConsent = async (req, res) => {
  try {
    const user = req.appUser;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    const consent = req.body?.data_improvement_consent;
    if (typeof consent !== 'boolean') {
      return res.status(400).json({ error: 'data_improvement_consent must be a boolean.' });
    }
    const now = new Date();
    await safeUpdateUser(user, {
      data_improvement_consent: consent,
      consent_updated_at: now,
    });
    const lead = await Lead.findOne({ where: { user_id: user.id } }).catch(() => null);
    return res.json({ success: true, user: userPayload(user, lead) });
  } catch (err) {
    console.error('[userAuth.updateConsent]', err);
    return res.status(500).json({ error: 'Failed to update consent preferences.' });
  }
};

exports.exportMyData = async (req, res) => {
  try {
    const user = req.appUser;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    const parseJsonSafe = (raw) => {
      if (!raw) return null;
      if (typeof raw === 'object') return raw;
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    };

    const lead = await Lead.findOne({ where: { user_id: user.id } }).catch(() => null);
    return res.json({
      exportedAt: new Date().toISOString(),
      compliance: ['DPDP Act 2023 (India)', 'GDPR Art. 15 & 20'],
      account: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        preferred_language: user.preferred_language,
        preferred_theme: user.preferred_theme,
        accepted_terms_at: user.accepted_terms_at,
        accepted_privacy_at: user.accepted_privacy_at,
        data_improvement_consent: user.data_improvement_consent,
        consent_updated_at: user.consent_updated_at,
        investor_preferences: parseJsonSafe(user.investor_preferences),
        createdAt: user.createdAt,
        last_login_at: user.last_login_at,
      },
      linkedEnquirySummary: lead
        ? {
            source: lead.source,
            status: lead.status,
            preferred_language: lead.preferred_language,
            investor_preferences: parseJsonSafe(lead.investor_preferences),
            createdAt: lead.createdAt,
          }
        : null,
    });
  } catch (err) {
    console.error('[userAuth.exportMyData]', err);
    return res.status(500).json({ error: 'Failed to export account data.' });
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    const user = req.appUser;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    await sequelize.transaction(async (t) => {
      await Lead.update({ user_id: null }, { where: { user_id: user.id }, transaction: t });
      await PasswordResetOtp.destroy({ where: { user_id: user.id }, transaction: t });
      await user.destroy({ transaction: t });
    });

    return res.json({ success: true, message: 'Account deleted successfully.' });
  } catch (err) {
    console.error('[userAuth.deleteAccount]', err);
    return res.status(500).json({ error: 'Failed to delete account. Please try again later.' });
  }
};

exports.requestPasswordReset = async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const user = email ? await AppUser.findOne({ where: { email } }) : null;
  // Do not reveal whether an email has an account.
  if (!user) return res.json({ success: true, message: 'If that email has an account, a code has been sent.' });
  const code = crypto.randomInt(100000, 1000000).toString();
  await PasswordResetOtp.upsert({ user_id: user.id, code_hash: hashOtp(code), expires_at: new Date(Date.now() + OTP_TTL_MS), attempts: 0 });
  const result = await sendOtpEmail(user.email, user.name, code);
  if (!result.success) return res.status(503).json({ error: 'Unable to send verification email. Please try again later.' });
  return res.json({ success: true, message: 'If that email has an account, a code has been sent.' });
};

exports.resetPassword = async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const code = String(req.body?.otp || '');
  const password = String(req.body?.password || '');
  const user = email ? await AppUser.findOne({ where: { email } }) : null;
  const otp = user ? await PasswordResetOtp.findOne({ where: { user_id: user.id } }) : null;
  if (!user || !otp || otp.expires_at <= new Date() || otp.attempts >= MAX_OTP_ATTEMPTS || !/^\d{6}$/.test(code) || hashOtp(code) !== otp.code_hash) {
    if (otp) await otp.increment('attempts');
    return res.status(400).json({ error: 'Invalid or expired verification code.' });
  }
  if (!isStrongPassword(password)) return res.status(400).json({ error: 'Password must be 8–72 characters with uppercase, lowercase, number, and special character.' });
  await safeUpdateUser(user, {
    password_hash: await bcrypt.hash(password, 12),
    last_login_at: new Date(),
    failed_login_attempts: 0,
    locked_until: null,
    last_failed_login_at: null,
  });
  await otp.destroy();
  const lead = await Lead.findOne({ where: { user_id: user.id } }).catch(() => null);
  return res.json({
    success: true,
    token: signToken(user),
    requiresPasswordUpgrade: isFourDigitPin(password),
    user: userPayload(user, lead),
    lead_id: lead?.id || null,
    lead_token: lead?.lead_token || null,
  });
};

exports.requireUser = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
    const payload = token && jwt.verify(token, JWT_SECRET);
    if (!payload || payload.role !== 'user') throw new Error('Unauthorized');
    const user = await AppUser.findByPk(payload.sub);
    if (!user) throw new Error('Unauthorized');
    req.appUser = user;
    next();
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[userAuth.requireUser]', err);
    }
    res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const user = req.appUser;
    const rawName = req.body?.name;
    const rawEmail = req.body?.email;
    const rawAvatar = req.body?.avatar_url;

    const nextName = rawName !== undefined ? cleanText(rawName, 120) : user.name;
    const nextEmail = rawEmail !== undefined ? cleanEmail(rawEmail) : user.email;
    let nextAvatarUrl = user.avatar_url || null;

    if (rawAvatar !== undefined) {
      if (rawAvatar === null || rawAvatar === '') {
        nextAvatarUrl = null;
      } else {
        const candidate = String(rawAvatar).trim();
        if (
          candidate.length > 1024 ||
          (!candidate.startsWith('https://') && !candidate.startsWith('/uploads/avatars/'))
        ) {
          return res.status(400).json({ error: 'Invalid avatar URL.' });
        }
        nextAvatarUrl = candidate;
      }
    }

    if (!nextName || nextName.length < 2) {
      return res.status(400).json({ error: 'Please enter a valid full name (at least 2 characters).' });
    }
    if (!nextEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    if (nextEmail !== user.email) {
      const existing = await AppUser.findOne({ where: { email: nextEmail }, attributes: ['id'], raw: true });
      if (existing && Number(existing.id) !== Number(user.id)) {
        return res.status(409).json({ error: 'This email is already associated with another account.' });
      }
    }

    await user.update({ name: nextName, email: nextEmail, avatar_url: nextAvatarUrl });

    let syncedLead = null;
    try {
      syncedLead = await syncUserToLead(user, { source: 'app_profile_update' });
    } catch (syncErr) {
      console.warn('[userAuth.updateProfile] Lead sync warning:', syncErr.message);
    }

    return res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        avatar_url: user.avatar_url || null,
      },
      lead_id: syncedLead?.id || null,
    });
  } catch (err) {
    console.error('[userAuth.updateProfile]', err);
    return res.status(500).json({ error: 'Unable to update profile right now.' });
  }
};

exports.uploadAvatar = async (req, res) => {
  try {
    const user = req.appUser;
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: 'Please choose an image file (JPG, PNG, or WebP).' });
    }

    const mimeToExt = {
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
    };
    let ext = mimeToExt[String(req.file.mimetype || '').toLowerCase()];
    if (!ext) {
      const buf = req.file.buffer;
      if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
        ext = 'jpg';
      } else if (
        buf.length >= 8 &&
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      ) {
        ext = 'png';
      } else if (
        buf.length >= 12 &&
        buf.slice(0, 4).toString('ascii') === 'RIFF' &&
        buf.slice(8, 12).toString('ascii') === 'WEBP'
      ) {
        ext = 'webp';
      }
    }
    if (!ext) {
      return res.status(400).json({ error: 'Only JPG, PNG, and WebP images are supported.' });
    }

    let avatarUrl = null;
    if (hasCloudinaryConfig()) {
      try {
        avatarUrl = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: process.env.CLOUDINARY_AVATAR_FOLDER || 'dholera/avatars',
              public_id: `user_${user.id}_${Date.now()}`,
              resource_type: 'image',
              overwrite: true,
              transformation: [{ width: 512, height: 512, crop: 'fill', gravity: 'face' }],
            },
            (err, result) => {
              if (err) return reject(err);
              return resolve(result?.secure_url || null);
            }
          );
          stream.end(req.file.buffer);
        });
      } catch (cloudErr) {
        console.warn('[userAuth.uploadAvatar] Cloudinary fallback to local disk:', cloudErr.message);
      }
    }

    if (!avatarUrl) {
      const avatarsDir = path.join(__dirname, '..', 'uploads', 'avatars');
      fs.mkdirSync(avatarsDir, { recursive: true });
      const fileName = `user_${user.id}_${Date.now()}.${ext}`;
      fs.writeFileSync(path.join(avatarsDir, fileName), req.file.buffer);
      avatarUrl = `/uploads/avatars/${fileName}`;
    }

    await safeUpdateUser(user, { avatar_url: avatarUrl });

    return res.json({
      success: true,
      avatar_url: avatarUrl,
      user: userPayload(user),
    });
  } catch (err) {
    console.error('[userAuth.uploadAvatar]', err);
    return res.status(500).json({ error: 'Unable to upload profile picture right now.' });
  }
};
