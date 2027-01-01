const express = require('express');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const router = express.Router();
const { verifyToken } = require('./auth');
const { Lead, AppUser, Translation } = require('../models');
const { cleanText } = require('../utils/sanitize');
const { verifyAccessToken } = require('../services/adminSecurity');
const { syncUserToLead } = require('../services/userLeadSyncService');
const { subscribeTokenToTopic } = require('../services/notificationService');

const webPushSubscribeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many push subscription requests. Please try again later.' },
});

// GET all translations for a specific language
router.get('/translations/:lang', async (req, res) => {
  try {
    const { lang } = req.params;
    const translations = await Translation.findAll({ where: { lang } });

    const dict = {};
    translations.forEach(t => {
      dict[t.key] = t.value;
    });

    res.json(dict);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

const extractToken = (req) => {
  // 1. Try Authorization header first for Bearer tokens
  const authHeader = req.headers['authorization'] || '';
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    const token = authHeader.substring(7).trim();
    if (token) return token;
  }

  const directAuth = authHeader.trim();
  if (directAuth && !directAuth.toLowerCase().startsWith('bearer ')) {
    return directAuth;
  }

  // 2. Try x-lead-token header
  const xLeadToken = req.headers['x-lead-token'];
  if (xLeadToken) return String(xLeadToken).trim();

  // 3. Try cookies (admin_access_token or lead_token)
  if (req.cookies?.admin_access_token) {
    return String(req.cookies.admin_access_token).trim();
  }
  if (req.cookies?.lead_token) {
    return String(req.cookies.lead_token).trim();
  }

  return '';
};

async function resolveCallerIdentity(req) {
  if (req.session?.isAdmin) {
    return { type: 'admin', username: req.session.username || 'admin', token: 'session' };
  }

  const token = extractToken(req);
  if (!token) {
    return { type: 'missing', token: '' };
  }

  // 1. Explicit lead token format
  if (token.startsWith('LT_')) {
    const lead = await Lead.findOne({ where: { lead_token: token } });
    if (!lead) return { type: 'not_found', token };
    const appUser = lead.user_id ? await AppUser.findByPk(lead.user_id) : null;
    return { type: 'lead', lead, appUser, token };
  }

  // 2. Admin JWT
  try {
    const adminPayload = verifyAccessToken(token);
    if (adminPayload?.sub && adminPayload?.role === 'admin') {
      return { type: 'admin', username: adminPayload.sub, token };
    }
  } catch (_) {}

  // 3. AppUser JWT
  const jwtSecret = process.env.JWT_SECRET;
  if (jwtSecret) {
    try {
      const payload = jwt.verify(token, jwtSecret);
      if (payload?.role === 'user' && payload?.sub) {
        const appUser = await AppUser.findByPk(payload.sub);
        if (!appUser) return { type: 'not_found', token };
        let lead = await Lead.findOne({ where: { user_id: appUser.id } });
        if (!lead) {
          lead = await syncUserToLead(appUser).catch(() => null);
        }
        return { type: 'user', appUser, lead, token };
      }
    } catch (_) {}
  }

  // 4. Fallback Lead lookup for non-prefixed tokens
  const lead = await Lead.findOne({ where: { lead_token: token } });
  if (lead) {
    const appUser = lead.user_id ? await AppUser.findByPk(lead.user_id) : null;
    return { type: 'lead', lead, appUser, token };
  }

  return { type: 'not_found', token };
}

// GET user preferences
router.get('/user', async (req, res) => {
  try {
    const identity = await resolveCallerIdentity(req);
    if (identity.type === 'missing') {
      return res.status(400).json({
        error: 'Token required',
        details: 'Missing Authorization header, x-lead-token, or lead_token cookie'
      });
    }
    if (identity.type === 'not_found') {
      return res.status(404).json({ error: 'User not found' });
    }
    if (identity.type === 'admin') {
      return res.json({
        language: 'en',
        theme: 'dark',
        name: identity.username,
        role: 'admin',
      });
    }
    if (identity.type === 'user') {
      return res.json({
        language: identity.appUser.preferred_language || identity.lead?.preferred_language || 'en',
        theme: identity.appUser.preferred_theme || identity.lead?.preferred_theme || 'light',
        name: identity.appUser.name,
        role: 'user',
        lead_token: identity.lead?.lead_token || null,
      });
    }

    return res.json({
      language: identity.lead.preferred_language || 'en',
      theme: identity.lead.preferred_theme || 'light',
      name: identity.lead.name,
      role: 'lead',
    });
  } catch (err) {
    console.error('[preferences.getUser]', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// POST update user preferences
router.post('/user', async (req, res) => {
  try {
    const { language, theme } = req.body || {};
    const identity = await resolveCallerIdentity(req);

    if (identity.type === 'missing') {
      return res.status(400).json({
        error: 'Token required',
        details: 'Missing Authorization header, x-lead-token, or lead_token cookie'
      });
    }
    if (identity.type === 'not_found') {
      return res.status(404).json({ error: 'User not found' });
    }
    if (identity.type === 'admin') {
      return res.json({ success: true, role: 'admin' });
    }

    const updates = {};
    if (language) updates.preferred_language = cleanText(language, 10);
    if (theme) updates.preferred_theme = cleanText(theme, 20);

    if (identity.appUser && Object.keys(updates).length > 0) {
      await identity.appUser.update(updates);
    }
    if (identity.lead && Object.keys(updates).length > 0) {
      await identity.lead.update(updates);
    }

    return res.json({ success: true, role: identity.type });
  } catch (err) {
    console.error('[preferences.postUser]', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// POST register FCM token
router.post('/fcm-token', async (req, res) => {
  try {
    const fcmToken = cleanText(req.body?.fcmToken || req.body?.fcm_token, 4096);
    const identity = await resolveCallerIdentity(req);

    if (identity.type === 'missing') {
      return res.status(400).json({
        error: 'Token required',
        details: 'Missing Authorization header, x-lead-token, or lead_token cookie'
      });
    }
    if (!fcmToken) {
      return res.status(400).json({ error: 'FCM Token required' });
    }
    if (identity.type === 'not_found') {
      return res.status(404).json({ error: 'User not found' });
    }
    if (identity.type === 'admin') {
      return res.json({ success: true, role: 'admin' });
    }

    if (identity.appUser) {
      await identity.appUser.update({ fcm_token: fcmToken });
    }
    if (identity.lead) {
      await identity.lead.update({ fcm_token: fcmToken });
    }

    // Subscribe token to 'investors' topic server-side (supports both Android/iOS and Chrome Web Push)
    await subscribeTokenToTopic(fcmToken, 'investors');

    return res.json({
      success: true,
      role: identity.type,
      leadSynced: Boolean(identity.lead),
    });
  } catch (err) {
    console.error('[preferences.fcmToken]', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// POST subscribe a Chrome/Web Push FCM token (works for both anonymous visitors and logged-in users)
router.post('/web-push/subscribe', webPushSubscribeLimiter, async (req, res) => {
  try {
    const fcmToken = cleanText(req.body?.fcmToken || req.body?.fcm_token, 4096);
    if (!fcmToken || fcmToken.length < 20) {
      return res.status(400).json({ error: 'Valid FCM Token required' });
    }

    const identity = await resolveCallerIdentity(req);
    if (identity.appUser) {
      await identity.appUser.update({ fcm_token: fcmToken });
    }
    if (identity.lead) {
      await identity.lead.update({ fcm_token: fcmToken });
    }

    const sub = await subscribeTokenToTopic(fcmToken, 'investors');
    return res.json({
      success: true,
      topicSubscribed: Boolean(sub.success),
      linkedUser: Boolean(identity.appUser),
    });
  } catch (err) {
    console.error('[preferences.webPushSubscribe]', err);
    res.status(500).json({ error: 'Unable to register web push subscription.' });
  }
});

const seedTranslationsSchema = z.object({
  lang: z.string().trim().regex(/^[a-z]{2,5}$/i, 'Invalid language code.'),
  translations: z.record(
    z.string().trim().min(1).max(120),
    z.string().max(4000)
  ).refine((obj) => Object.keys(obj).length > 0 && Object.keys(obj).length <= 500, 'Translations map must contain 1–500 entries.'),
});

// POST seed translations (Admin only)
router.post('/translations/seed', verifyToken, async (req, res) => {
  try {
    const parsed = seedTranslationsSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid translation seed payload.' });
    }

    const { translations, lang } = parsed.data;
    const normalizedLang = lang.toLowerCase();

    for (const [key, value] of Object.entries(translations)) {
      await Translation.upsert({ key, lang: normalizedLang, value });
    }

    res.json({ success: true, count: Object.keys(translations).length });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

module.exports = router;
