const crypto = require('crypto');
const { Op } = require('sequelize');
const { sequelize, Lead, AppUser } = require('../models');
const { cleanText, cleanEmail } = require('../utils/sanitize');

function normalizeIndianPhone(value) {
  const digits = String(value || '').replace(/\D/g, '').replace(/^0+/, '');
  if (!digits) return '';
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  return digits;
}

function getPhoneVariants(phone10) {
  const normalized = normalizeIndianPhone(phone10);
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return normalized ? [normalized] : [];
  }
  return [
    normalized,
    `91${normalized}`,
    `+91${normalized}`,
    `0${normalized}`,
  ];
}

function generateLeadToken() {
  return `LT_${crypto.randomBytes(16).toString('hex')}`;
}

function serializePreferences(value) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;
    try {
      JSON.parse(trimmed);
      return trimmed.slice(0, 4000);
    } catch (_) {
      return null;
    }
  }
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value).slice(0, 4000);
    } catch (_) {
      return null;
    }
  }
  return null;
}

function parsePreferences(value) {
  if (!value) return null;
  if (typeof value === 'object') return value;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (_) {
    return null;
  }
}

async function findMatchingLead({ userId = null, phone = '', email = '', transaction = null } = {}) {
  const queryOpts = transaction ? { transaction } : {};

  if (userId) {
    const byUser = await Lead.findOne({
      where: { user_id: userId },
      order: [['updatedAt', 'DESC']],
      ...queryOpts,
    });
    if (byUser) return byUser;
  }

  const phone10 = normalizeIndianPhone(phone);
  if (phone10) {
    const variants = getPhoneVariants(phone10);
    if (variants.length > 0) {
      const byExactVariant = await Lead.findOne({
        where: { phone: { [Op.in]: variants } },
        order: [['updatedAt', 'DESC']],
        ...queryOpts,
      });
      if (byExactVariant) return byExactVariant;
    }

    // Fallback for legacy formatted numbers like "+91 98765-43210"
    if (/^[6-9]\d{9}$/.test(phone10)) {
      const suffix = phone10.slice(-4);
      const candidates = await Lead.findAll({
        where: { phone: { [Op.like]: `%${suffix}` } },
        order: [['updatedAt', 'DESC']],
        limit: 25,
        ...queryOpts,
      });
      const formattedMatch = candidates.find((candidate) => normalizeIndianPhone(candidate.phone) === phone10);
      if (formattedMatch) return formattedMatch;
    }
  }

  const normalizedEmail = cleanEmail(email);
  if (normalizedEmail) {
    const byEmail = await Lead.findOne({
      where: { email: normalizedEmail },
      order: [['updatedAt', 'DESC']],
      ...queryOpts,
    });
    if (byEmail) return byEmail;
  }

  return null;
}

async function findMatchingUser({ phone = '', email = '', transaction = null } = {}) {
  const queryOpts = transaction ? { transaction } : {};
  const phone10 = normalizeIndianPhone(phone);
  const normalizedEmail = cleanEmail(email);

  if (phone10) {
    const variants = getPhoneVariants(phone10);
    if (variants.length > 0) {
      const byPhone = await AppUser.findOne({
        where: { phone: { [Op.in]: variants } },
        ...queryOpts,
      });
      if (byPhone) return byPhone;
    }
  }

  if (normalizedEmail) {
    const byEmail = await AppUser.findOne({
      where: { email: normalizedEmail },
      ...queryOpts,
    });
    if (byEmail) return byEmail;
  }

  return null;
}

async function mergeAndSaveLead(lead, user, context = {}, transaction = null) {
  const queryOpts = transaction ? { transaction } : {};
  const phone10 = normalizeIndianPhone(user.phone);
  const email = cleanEmail(user.email);
  const updates = {};

  if (lead.user_id !== user.id) {
    updates.user_id = user.id;
  }

  if (phone10 && lead.phone !== phone10) {
    const conflict = await Lead.findOne({
      where: { phone: phone10, id: { [Op.ne]: lead.id } },
      ...queryOpts,
    });
    if (!conflict) {
      updates.phone = phone10;
    }
  }

  if (!lead.verified) {
    updates.verified = true;
  }

  if (!lead.lead_token) {
    updates.lead_token = generateLeadToken();
  }

  if (!lead.email && email) {
    updates.email = email;
  }

  if ((!lead.name || lead.name === 'Verified Visitor') && user.name) {
    updates.name = cleanText(user.name, 120);
  }

  const nextScore = Math.max(lead.score || 0, 35);
  if (nextScore !== lead.score) {
    updates.score = nextScore;
  }

  const lang = cleanText(context.preferred_language || user.preferred_language || '', 10);
  if (lang && (!lead.preferred_language || context.preferred_language)) {
    updates.preferred_language = lang;
  }

  const theme = cleanText(context.preferred_theme || user.preferred_theme || '', 20);
  if (theme && (!lead.preferred_theme || context.preferred_theme)) {
    updates.preferred_theme = theme;
  }

  const fcmToken = context.fcm_token || user.fcm_token;
  if (fcmToken && lead.fcm_token !== fcmToken) {
    updates.fcm_token = fcmToken;
  }

  const prefsJson = serializePreferences(context.investor_preferences ?? user.investor_preferences);
  if (prefsJson && lead.investor_preferences !== prefsJson) {
    updates.investor_preferences = prefsJson;
  }

  if (!lead.source && context.source) {
    updates.source = cleanText(context.source, 80);
  }

  if (Object.keys(updates).length > 0) {
    await lead.update(updates, queryOpts);
  }

  return lead;
}

async function syncUserToLead(user, context = {}) {
  if (!user || !user.id) {
    throw new Error('Valid AppUser instance is required for syncUserToLead.');
  }

  const phone10 = normalizeIndianPhone(user.phone);
  const email = cleanEmail(user.email);
  const prefsJson = serializePreferences(context.investor_preferences ?? user.investor_preferences);

  const runInTransaction = async (t) => {
    const existing = await findMatchingLead({
      userId: user.id,
      phone: phone10,
      email,
      transaction: t,
    });

    if (existing) {
      return mergeAndSaveLead(existing, user, context, t);
    }

    const utmSource = cleanText(context.utm_source, 80) || 'app';
    const created = await Lead.create({
      user_id: user.id,
      name: cleanText(user.name, 120) || 'Investor',
      phone: phone10 || String(user.phone || '').trim(),
      email: email || null,
      source: cleanText(context.source, 80) || 'App Signup',
      status: 'New',
      verified: true,
      lead_token: generateLeadToken(),
      preferred_language: cleanText(context.preferred_language || user.preferred_language, 10) || 'en',
      preferred_theme: cleanText(context.preferred_theme || user.preferred_theme, 20) || 'light',
      fcm_token: context.fcm_token || user.fcm_token || null,
      investor_preferences: prefsJson,
      score: 35,
      utm_source: utmSource,
      utm_medium: cleanText(context.utm_medium, 120) || null,
      utm_campaign: cleanText(context.utm_campaign, 160) || null,
      utm_content: cleanText(context.utm_content, 160) || null,
      utm_term: cleanText(context.utm_term, 160) || null,
      gclid: cleanText(context.gclid, 255) || null,
      first_touch_source: cleanText(context.first_touch_source, 120) || utmSource,
    }, { transaction: t });

    return created;
  };

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      if (context.transaction) {
        return await runInTransaction(context.transaction);
      }
      return await sequelize.transaction(runInTransaction);
    } catch (err) {
      const isUniqueError = err?.name === 'SequelizeUniqueConstraintError' || /SQLITE_CONSTRAINT/i.test(err?.message || '');
      if (isUniqueError && attempt === 0 && !context.transaction) {
        continue;
      }
      throw err;
    }
  }
}

async function linkLeadToMatchingUser(lead, { transaction = null } = {}) {
  if (!lead) return null;
  if (lead.user_id) return lead;

  const user = await findMatchingUser({
    phone: lead.phone,
    email: lead.email,
    transaction,
  });

  if (!user) return lead;

  const updates = { user_id: user.id };
  if (!lead.email && user.email) updates.email = user.email;
  if (!lead.preferred_language && user.preferred_language) updates.preferred_language = user.preferred_language;
  if (!lead.preferred_theme && user.preferred_theme) updates.preferred_theme = user.preferred_theme;
  if (!lead.fcm_token && user.fcm_token) updates.fcm_token = user.fcm_token;
  if (!lead.investor_preferences && user.investor_preferences) updates.investor_preferences = user.investor_preferences;

  await lead.update(updates, transaction ? { transaction } : undefined);
  return lead;
}

module.exports = {
  normalizeIndianPhone,
  getPhoneVariants,
  generateLeadToken,
  serializePreferences,
  parsePreferences,
  findMatchingLead,
  findMatchingUser,
  syncUserToLead,
  linkLeadToMatchingUser,
};
