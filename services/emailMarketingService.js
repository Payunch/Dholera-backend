const crypto = require('crypto');
const cheerio = require('cheerio');
const { Op } = require('sequelize');
const { Lead, Comment, AppUser, EmailUnsubscribe, EmailCampaign, EmailSendLog } = require('../models');
const { cleanEmail, cleanHtml, cleanText } = require('../utils/sanitize');

let Resend = null;
try {
  ({ Resend } = require('resend'));
} catch (_) {}

const DEFAULT_FROM = process.env.EMAIL_MARKETING_FROM || 'Dholera Platform <updates@dholeraplatform.com>';
const API_PUBLIC_BASE = (process.env.API_PUBLIC_URL || 'https://api.dholeraplatform.com').replace(/\/+$/, '');
const TOKEN_SECRET = process.env.EMAIL_UNSUB_SECRET || process.env.JWT_SECRET || process.env.SESSION_SECRET || 'dholera-email-secret';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function signUnsubscribeToken(email) {
  const normalized = cleanEmail(email);
  const payload = Buffer.from(normalized, 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyUnsubscribeToken(token = '') {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const decoded = Buffer.from(payload, 'base64url').toString('utf8');
  return cleanEmail(decoded) || null;
}

/**
 * Aggregates deduplicated, valid, non-unsubscribed email contacts across Leads, Comments, and AppUsers.
 */
async function getAudienceRecipients(segment = 'all') {
  const [leads, comments, appUsers, unsubs] = await Promise.all([
    (segment === 'all' || segment === 'leads')
      ? Lead.findAll({ attributes: ['name', 'email', 'source', 'createdAt'], where: { email: { [Op.ne]: null } }, raw: true })
      : [],
    (segment === 'all' || segment === 'comments')
      ? Comment.findAll({
          attributes: ['author_name', 'author_email', 'createdAt'],
          where: { author_email: { [Op.ne]: null }, status: { [Op.notIn]: ['spam', 'rejected'] } },
          raw: true
        })
      : [],
    (segment === 'all' || segment === 'app_users')
      ? AppUser.findAll({ attributes: ['name', 'email', 'createdAt'], where: { email: { [Op.ne]: null } }, raw: true })
      : [],
    EmailUnsubscribe.findAll({ attributes: ['email'], raw: true })
  ]);

  const unsubSet = new Set(unsubs.map((u) => cleanEmail(u.email)).filter(Boolean));
  const map = new Map();

  const addContact = (rawEmail, name, sourceTable) => {
    const email = cleanEmail(rawEmail);
    if (!email || unsubSet.has(email)) return;
    if (!map.has(email)) {
      map.set(email, {
        email,
        name: cleanText(name, 80) || 'Investor',
        source_table: sourceTable,
      });
    }
  };

  for (const l of leads) addContact(l.email, l.name, 'lead');
  for (const c of comments) addContact(c.author_email, c.author_name, 'comment');
  for (const u of appUsers) addContact(u.email, u.name, 'app_user');

  return {
    recipients: Array.from(map.values()),
    unsubscribedCount: unsubSet.size,
  };
}

async function getAudienceSummary() {
  const [allData, leadsData, commentsData, usersData] = await Promise.all([
    getAudienceRecipients('all'),
    getAudienceRecipients('leads'),
    getAudienceRecipients('comments'),
    getAudienceRecipients('app_users'),
  ]);

  return {
    counts: {
      all: allData.recipients.length,
      leads: leadsData.recipients.length,
      comments: commentsData.recipients.length,
      app_users: usersData.recipients.length,
      unsubscribed: allData.unsubscribedCount,
    },
    preview: allData.recipients.slice(0, 50),
  };
}

/**
 * Wraps campaign HTML with UTM-tagged click tracking links, an open pixel, and a signed unsubscribe footer.
 */
function buildTrackedEmailHtml({ bodyHtml, previewText, trackingId, utmCampaign, email }) {
  const safeBody = cleanHtml(bodyHtml, 45000);
  const $ = cheerio.load(safeBody, { decodeEntities: false }, false);
  const safeCampaign = encodeURIComponent(cleanText(utmCampaign, 80) || 'dholera_newsletter');

  $('a[href]').each((_, el) => {
    const href = String($(el).attr('href') || '').trim();
    if (!/^https?:\/\//i.test(href)) return;
    try {
      const targetUrl = new URL(href);
      if (!targetUrl.searchParams.has('utm_source')) targetUrl.searchParams.set('utm_source', 'email');
      if (!targetUrl.searchParams.has('utm_medium')) targetUrl.searchParams.set('utm_medium', 'newsletter');
      if (!targetUrl.searchParams.has('utm_campaign')) targetUrl.searchParams.set('utm_campaign', safeCampaign);
      if (trackingId) {
        const trackedUrl = `${API_PUBLIC_BASE}/api/email-marketing/track/click/${encodeURIComponent(trackingId)}?url=${encodeURIComponent(targetUrl.toString())}`;
        $(el).attr('href', trackedUrl);
      } else {
        $(el).attr('href', targetUrl.toString());
      }
    } catch (_) {}
  });

  const unsubToken = signUnsubscribeToken(email);
  const unsubUrl = `${API_PUBLIC_BASE}/api/email-marketing/unsubscribe?token=${encodeURIComponent(unsubToken)}${trackingId ? `&tid=${encodeURIComponent(trackingId)}` : ''}`;
  const pixelImg = trackingId
    ? `<img src="${API_PUBLIC_BASE}/api/email-marketing/track/open/${encodeURIComponent(trackingId)}.gif" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0;" />`
    : '';
  const hiddenPreview = previewText
    ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${cleanText(previewText, 200)}</div>`
    : '';

  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  ${hiddenPreview}
  <div style="max-width:640px;margin:24px auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
    <div style="background:#0f172a;padding:20px 28px;color:#ffffff;">
      <strong style="font-size:18px;letter-spacing:0.5px;color:#ff7a00;">DHOLERA PLATFORM</strong>
      <span style="display:block;font-size:11px;color:#94a3b8;margin-top:4px;">Dholera SIR Infrastructure &amp; Planning Intelligence</span>
    </div>
    <div style="padding:28px;font-size:15px;line-height:1.7;color:#1e293b;">
      ${$.html()}
    </div>
    <div style="padding:18px 28px;background:#f1f5f9;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
      <p style="margin:0 0 8px 0;">You received this update because you submitted your email on DholeraPlatform.com.</p>
      <p style="margin:0;">
        <a href="https://www.dholeraplatform.com" style="color:#ea580c;text-decoration:underline;">Visit Portal</a> &bull;
        <a href="${unsubUrl}" style="color:#64748b;text-decoration:underline;">Unsubscribe</a>
      </p>
    </div>
  </div>
  ${pixelImg}
</body>
</html>`;
}

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not configured on the server.');
  if (!Resend) throw new Error('The resend package is not installed.');
  return new Resend(apiKey);
}

async function sendTestEmail({ toEmail, subject, previewText, bodyHtml, utmCampaign }) {
  const email = cleanEmail(toEmail);
  if (!email) throw new Error('A valid test recipient email is required.');
  const resend = getResendClient();
  const html = buildTrackedEmailHtml({
    bodyHtml,
    previewText,
    trackingId: '',
    utmCampaign: utmCampaign || 'test_preview',
    email,
  });

  const { data, error } = await resend.emails.send({
    from: DEFAULT_FROM,
    to: [email],
    subject: `[TEST] ${cleanText(subject, 180)}`,
    html,
  });

  if (error) throw new Error(error.message || 'Resend rejected test email.');
  return { success: true, id: data?.id || null };
}

async function sendCampaign({ subject, previewText, bodyHtml, segment = 'all', utmCampaign = 'dholera_newsletter' }) {
  const resend = getResendClient();
  const { recipients } = await getAudienceRecipients(segment);
  if (recipients.length === 0) {
    throw new Error('No active subscribed email recipients found for this segment.');
  }

  const campaign = await EmailCampaign.create({
    subject: cleanText(subject, 200),
    preview_text: cleanText(previewText, 255) || null,
    body_html: cleanHtml(bodyHtml, 45000),
    segment,
    utm_campaign: cleanText(utmCampaign, 120) || 'dholera_newsletter',
    status: 'sending',
    total_recipients: recipients.length,
  });

  let sentCount = 0;
  let failedCount = 0;
  let bounceCount = 0;

  for (let i = 0; i < recipients.length; i += 1) {
    const recipient = recipients[i];
    const trackingId = `em_${campaign.id}_${crypto.randomBytes(8).toString('hex')}`;
    const html = buildTrackedEmailHtml({
      bodyHtml: campaign.body_html,
      previewText: campaign.preview_text,
      trackingId,
      utmCampaign: campaign.utm_campaign,
      email: recipient.email,
    });

    try {
      const { data, error } = await resend.emails.send({
        from: DEFAULT_FROM,
        to: [recipient.email],
        subject: campaign.subject,
        html,
      });

      if (error) {
        const msg = String(error.message || 'Send failed').slice(0, 250);
        const isBounce = /bounce|invalid|rejected|suppressed/i.test(msg);
        if (isBounce) bounceCount += 1;
        else failedCount += 1;
        await EmailSendLog.create({
          campaign_id: campaign.id,
          email: recipient.email,
          recipient_name: recipient.name,
          source_table: recipient.source_table,
          tracking_id: trackingId,
          status: isBounce ? 'bounced' : 'failed',
          error_message: msg,
        });
      } else {
        sentCount += 1;
        await EmailSendLog.create({
          campaign_id: campaign.id,
          email: recipient.email,
          recipient_name: recipient.name,
          source_table: recipient.source_table,
          tracking_id: trackingId,
          provider_id: data?.id || null,
          status: 'sent',
        });
      }
    } catch (err) {
      failedCount += 1;
      await EmailSendLog.create({
        campaign_id: campaign.id,
        email: recipient.email,
        recipient_name: recipient.name,
        source_table: recipient.source_table,
        tracking_id: trackingId,
        status: 'failed',
        error_message: String(err.message || 'Unknown error').slice(0, 250),
      });
    }

    if (i < recipients.length - 1) {
      await sleep(120);
    }
  }

  await campaign.update({
    sent_count: sentCount,
    failed_count: failedCount,
    bounce_count: bounceCount,
    status: sentCount > 0 ? 'sent' : 'failed',
    sent_at: new Date(),
  });

  return campaign;
}

module.exports = {
  getAudienceSummary,
  getAudienceRecipients,
  sendTestEmail,
  sendCampaign,
  signUnsubscribeToken,
  verifyUnsubscribeToken,
};
