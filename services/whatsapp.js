const crypto = require('crypto');
const { Lead, WhatsAppLog, Setting } = require('../models');

const getWhatsAppConfig = () => ({
  apiVersion: process.env.WHATSAPP_API_VERSION || 'v25.0',
  phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
  accessToken: process.env.WHATSAPP_ACCESS_TOKEN || '',
  otpTemplateName: process.env.WHATSAPP_OTP_TEMPLATE_NAME || 'otp_verification',
  leadAlertTemplateName: process.env.WHATSAPP_LEAD_ALERT_TEMPLATE_NAME || 'lead_alert',
  templateLanguage: process.env.WHATSAPP_TEMPLATE_LANGUAGE || 'en_US',
  timeoutMs: Number.parseInt(process.env.WHATSAPP_TIMEOUT_MS || '8000', 10) || 8000,
});

const canSendRealWhatsapp = () => {
  const cfg = getWhatsAppConfig();
  return Boolean(cfg.phoneNumberId && cfg.accessToken);
};

/**
 * Normalizes phone number to WhatsApp format (e.g., 91XXXXXXXXXX)
 */
const normalizePhone = (phone) => {
  if (!phone) return '';
  let digits = String(phone).replace(/\D/g, '').replace(/^0+/, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return digits;
};

const safeTruncatePayload = (value, maxLen = 2000) => {
  if (value === undefined || value === null) return null;
  try {
    const raw = typeof value === 'string' ? value : JSON.stringify(value);
    return raw.length > maxLen ? raw.slice(0, maxLen) : raw;
  } catch (_) {
    return String(value).slice(0, maxLen);
  }
};

function classifyMetaError({ httpStatus = null, data = null, err = null } = {}) {
  if (err) {
    if (err.name === 'AbortError' || /abort|timeout/i.test(err.message || '')) {
      return {
        errorCode: 'TIMEOUT',
        category: 'network_or_timeout',
        message: err.message || 'WhatsApp Cloud API request timed out.',
      };
    }
    return {
      errorCode: String(err.code || 'NETWORK_ERROR'),
      category: 'network_or_timeout',
      message: err.message || 'WhatsApp Cloud API network error.',
    };
  }

  const apiErr = data?.error || {};
  const numericCode = Number(apiErr.code);
  const errorCode = apiErr.code !== undefined && apiErr.code !== null
    ? String(apiErr.code)
    : (httpStatus ? `HTTP_${httpStatus}` : 'META_API_ERROR');
  const message = apiErr.error_user_msg || apiErr.message || `WhatsApp Cloud API returned HTTP ${httpStatus || 500}`;

  if (numericCode === 131030) {
    return { errorCode, category: 'test_number_restriction', message };
  }
  if (numericCode === 190 || numericCode === 10 || numericCode === 200 || httpStatus === 401 || httpStatus === 403) {
    return { errorCode, category: 'permission_or_auth', message };
  }
  if (Number.isFinite(numericCode) && numericCode >= 132000 && numericCode < 133000) {
    return { errorCode, category: 'template_error', message };
  }
  if (numericCode === 130429 || numericCode === 4 || numericCode === 80007 || httpStatus === 429) {
    return { errorCode, category: 'rate_limit', message };
  }

  return { errorCode, category: 'api_error', message };
}

/**
 * Get business settings for WhatsApp messages
 */
const getBusinessSettings = async () => {
  const settings = await Setting.findAll({
    where: { category: 'business_details' }
  });

  const config = {
    site_owner_name: 'Naresh Gohel',
    phone: '8200448270',
    email: 'gohelnaresh7707@gmail.com',
    facebook: '',
    instagram: '',
    twitter: ''
  };

  settings.forEach(s => {
    if (Object.prototype.hasOwnProperty.call(config, s.key)) {
      config[s.key] = s.value;
    }
  });

  return config;
};

/**
 * Build a manual WhatsApp message link (wa.me) for cases where API isn't used
 */
const buildManualWhatsAppMessage = async (lead) => {
  const config = await getBusinessSettings();
  const phone = normalizePhone(lead.phone);

  const greeting = lead.name ? `Hello ${lead.name}! 👋` : 'Hello! 👋';

  let interestMsg = 'We noticed your interest in our planning maps and projects.';
  if (lead.visited_pages) {
    try {
      const pages = JSON.parse(lead.visited_pages);
      if (pages && pages.length > 0) {
        const pageNames = pages.slice(0, 2).map(p => {
          return p.replace(/^\//, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        }).join(' and ');
        interestMsg = `We noticed you were recently looking at ${pageNames} plans on our website.`;
      }
    } catch (e) { }
  }

  const message = `${greeting}

Thank you for your interest in Dholera Smart City.

Site Owner: ${config.site_owner_name}  
📞 ${config.phone}  
📧 ${config.email}  

${interestMsg}

Let us know if you would like:
✔ Site visit  
✔ Plot details  
✔ Investment guidance  

Regards,  
Dholera Team`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
};

/**
 * Log WhatsApp activity to database (never throws)
 */
const logWhatsAppActivity = async ({
  leadId = null,
  messageSent = false,
  messageType = 'manual',
  templateName = null,
  status = null,
  provider = null,
  recipientPhone = null,
  httpStatus = null,
  errorCode = null,
  errorMessage = null,
  providerMessageId = null,
  responsePayload = null,
}) => {
  const resolvedStatus = status || (messageSent ? (messageType === 'manual' ? 'clicked' : 'sent') : 'failed');
  const shouldIncrementLeadCount = Boolean(leadId) && Boolean(messageSent) && resolvedStatus !== 'skipped' && resolvedStatus !== 'failed';

  try {
    const log = await WhatsAppLog.create({
      lead_id: leadId || null,
      message_sent: Boolean(messageSent),
      message_type: messageType || 'manual',
      template_name: templateName || null,
      status: resolvedStatus,
      provider: provider || null,
      recipient_phone: recipientPhone || null,
      http_status: Number.isInteger(httpStatus) ? httpStatus : null,
      error_code: errorCode ? String(errorCode).slice(0, 80) : null,
      error_message: errorMessage ? String(errorMessage).slice(0, 2000) : null,
      provider_message_id: providerMessageId ? String(providerMessageId).slice(0, 255) : null,
      response_payload: safeTruncatePayload(responsePayload, 2000),
    });

    if (shouldIncrementLeadCount) {
      const lead = await Lead.findByPk(leadId);
      if (lead) {
        await lead.update({
          whatsapp_sent_count: (lead.whatsapp_sent_count || 0) + 1,
          last_whatsapp_sent: new Date(),
          status: lead.status === 'New' ? 'Contacted' : lead.status
        });
      }
    }

    return log;
  } catch (err) {
    console.error('[WhatsApp] Failed to persist WhatsAppLog:', err.message);
    return null;
  }
};

/**
 * Sends a template message using WhatsApp Cloud API (never throws)
 */
const sendTemplateMessage = async ({
  phone,
  templateName,
  languageCode,
  parameters = [],
  fetchImpl = globalThis.fetch,
  timeoutMs,
} = {}) => {
  const cfg = getWhatsAppConfig();
  const normalizedPhone = normalizePhone(phone);

  if (!normalizedPhone) {
    return {
      sent: false,
      skipped: true,
      status: 'skipped',
      provider: 'whatsapp-cloud-api',
      recipientPhone: '',
      httpStatus: null,
      errorCode: 'INVALID_PHONE',
      category: 'invalid_input',
      error: 'Recipient phone number is missing or invalid.',
      messageId: null,
    };
  }

  if (!canSendRealWhatsapp()) {
    console.warn(`WhatsApp API credentials missing. Skipping Cloud API call for ${normalizedPhone}.`);
    return {
      sent: false,
      skipped: true,
      status: 'skipped',
      provider: 'fallback',
      recipientPhone: normalizedPhone,
      httpStatus: null,
      errorCode: 'MISSING_CREDENTIALS',
      category: 'missing_credentials',
      error: 'WhatsApp Cloud API credentials are not configured.',
      messageId: crypto.randomUUID(),
    };
  }

  if (typeof fetchImpl !== 'function') {
    return {
      sent: false,
      skipped: true,
      status: 'skipped',
      provider: 'fallback',
      recipientPhone: normalizedPhone,
      httpStatus: null,
      errorCode: 'FETCH_UNAVAILABLE',
      category: 'network_or_timeout',
      error: 'HTTP fetch client is unavailable.',
      messageId: null,
    };
  }

  const url = `https://graph.facebook.com/${cfg.apiVersion}/${cfg.phoneNumberId}/messages`;
  const effectiveLang = languageCode || cfg.templateLanguage;
  const effectiveTimeoutMs = Number.isFinite(Number(timeoutMs)) && Number(timeoutMs) > 0
    ? Number(timeoutMs)
    : cfg.timeoutMs;

  const payload = {
    messaging_product: 'whatsapp',
    to: normalizedPhone,
    type: 'template',
    template: {
      name: templateName,
      language: { code: effectiveLang },
      components: [
        {
          type: 'body',
          parameters: (Array.isArray(parameters) ? parameters : []).map((text) => ({ type: 'text', text: String(text) }))
        }
      ]
    }
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), effectiveTimeoutMs);

  try {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${cfg.accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data = null;
    try {
      data = await response.json();
    } catch (_) {
      data = null;
    }

    if (!response.ok) {
      const classified = classifyMetaError({ httpStatus: response.status, data });
      console.warn(`[WhatsApp] Meta API error (${classified.errorCode}/${classified.category}): ${classified.message}`);
      return {
        sent: false,
        skipped: false,
        status: 'failed',
        provider: 'whatsapp-cloud-api',
        recipientPhone: normalizedPhone,
        httpStatus: response.status,
        errorCode: classified.errorCode,
        category: classified.category,
        error: classified.message,
        messageId: null,
        responsePayload: safeTruncatePayload(data, 2000),
      };
    }

    return {
      sent: true,
      skipped: false,
      status: 'sent',
      provider: 'whatsapp-cloud-api',
      recipientPhone: normalizedPhone,
      httpStatus: response.status,
      errorCode: null,
      category: null,
      error: null,
      messageId: data?.messages?.[0]?.id || null,
      responsePayload: safeTruncatePayload(data, 2000),
    };
  } catch (err) {
    const classified = classifyMetaError({ err });
    console.warn(`[WhatsApp] Service exception (${classified.errorCode}/${classified.category}): ${classified.message}`);
    return {
      sent: false,
      skipped: false,
      status: 'failed',
      provider: 'whatsapp-cloud-api',
      recipientPhone: normalizedPhone,
      httpStatus: null,
      errorCode: classified.errorCode,
      category: classified.category,
      error: classified.message,
      messageId: null,
      responsePayload: null,
    };
  } finally {
    clearTimeout(timer);
  }
};

/**
 * Specialized: Send Lead Alert to Admin
 */
const sendLeadAlertOnWhatsapp = async ({ phone, lead, fetchImpl, timeoutMs } = {}) => {
  const cfg = getWhatsAppConfig();
  const parameters = [
    lead?.name || 'New Lead',
    lead?.phone || 'N/A',
    lead?.preferred_language?.toUpperCase() || 'EN',
    new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  ];

  const result = await sendTemplateMessage({
    phone,
    templateName: cfg.leadAlertTemplateName,
    parameters,
    fetchImpl,
    timeoutMs,
  });

  await logWhatsAppActivity({
    leadId: lead?.id || null,
    messageSent: result.sent,
    messageType: 'admin_alert',
    templateName: cfg.leadAlertTemplateName,
    status: result.status,
    provider: result.provider,
    recipientPhone: result.recipientPhone || normalizePhone(phone),
    httpStatus: result.httpStatus,
    errorCode: result.errorCode,
    errorMessage: result.error,
    providerMessageId: result.messageId,
    responsePayload: result.responsePayload,
  });

  return result;
};

/**
 * Specialized: Send Welcome Message to Lead
 */
const sendWelcomeMessageOnWhatsapp = async ({ lead, fetchImpl, timeoutMs } = {}) => {
  if (!lead?.phone) {
    return {
      sent: false,
      skipped: true,
      status: 'skipped',
      provider: 'whatsapp-cloud-api',
      recipientPhone: '',
      errorCode: 'NO_PHONE',
      category: 'invalid_input',
      error: 'no_phone',
      messageId: null,
    };
  }

  const lang = lead.preferred_language || 'en';
  const templateName = lang === 'hi' ? 'welcome_hi' : lang === 'gu' ? 'welcome_gu' : 'welcome_en';

  const parameters = [
    lead.name || 'Investor'
  ];

  const result = await sendTemplateMessage({
    phone: lead.phone,
    templateName,
    languageCode: lang === 'hi' ? 'hi' : lang === 'gu' ? 'gu' : 'en_US',
    parameters,
    fetchImpl,
    timeoutMs,
  });

  if (lead.id) {
    await logWhatsAppActivity({
      leadId: lead.id,
      messageSent: result.sent,
      messageType: 'automated',
      templateName,
      status: result.status,
      provider: result.provider,
      recipientPhone: result.recipientPhone || normalizePhone(lead.phone),
      httpStatus: result.httpStatus,
      errorCode: result.errorCode,
      errorMessage: result.error,
      providerMessageId: result.messageId,
      responsePayload: result.responsePayload,
    });
  }

  return result;
};

module.exports = {
  sendLeadAlertOnWhatsapp,
  sendWelcomeMessageOnWhatsapp,
  sendTemplateMessage,
  normalizePhone,
  getBusinessSettings,
  buildManualWhatsAppMessage,
  logWhatsAppActivity,
  classifyMetaError,
  canSendRealWhatsapp,
};
