const cheerio = require('cheerio');

const cleanText = (value, maxLen = 255) => {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/[<>]/g, '')
    // Strip null bytes and dangerous control chars BUT preserve \n (0x0A), \r (0x0D), \t (0x09)
    // so that article/blog paragraph formatting survives the round-trip.
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
};

const DANGEROUS_HTML_TAGS = 'script, style, iframe, object, embed, applet, svg, math, form, input, button, textarea, select, base, meta, link';
const SAFE_URL_PROTOCOLS = /^(?:https?:|mailto:|tel:|\/|#)/i;

/**
 * Parses HTML with Cheerio to strip unsafe elements, inline event handlers,
 * and dangerous URI schemes without relying on fragile regex matching alone.
 */
const cleanHtml = (value, maxLen = 50000) => {
  if (value === undefined || value === null) return '';
  const raw = String(value)
    // Strip null bytes and dangerous control chars BUT preserve \n, \r, \t
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

  if (!raw) return '';

  const $ = cheerio.load(raw, { decodeEntities: false }, false);
  $(DANGEROUS_HTML_TAGS).remove();

  $('*').each((_, el) => {
    const attribs = el.attribs || {};
    for (const attrName of Object.keys(attribs)) {
      const lower = attrName.toLowerCase();
      const val = String(attribs[attrName] || '').trim();

      // Strip all inline event handlers and unsafe attributes
      if (lower.startsWith('on') || lower === 'srcdoc' || lower === 'formaction') {
        $(el).removeAttr(attrName);
        continue;
      }

      // Sanitize style attributes against CSS script execution
      if (lower === 'style' && /(?:expression\s*\(|javascript:|vbscript:|behavior\s*:)/i.test(val)) {
        $(el).removeAttr(attrName);
        continue;
      }

      // Sanitize URL attributes against javascript:/vbscript:/data:text/html
      if (lower === 'href' || lower === 'src' || lower === 'action' || lower === 'xlink:href') {
        const collapsed = val.replace(/[\s\u0000-\u001F]+/g, '');
        const isSafeDataImage = lower === 'src' && /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,/i.test(collapsed);
        if (collapsed && !SAFE_URL_PROTOCOLS.test(collapsed) && !isSafeDataImage) {
          $(el).attr(attrName, 'about:blank');
        }
      }
    }
  });

  return $.html().slice(0, maxLen);
};

const cleanEmail = (value) => {
  const email = cleanText(value, 255).toLowerCase();
  if (!email) return '';
  const emailPattern = /^(?![.])(?!.*[.]{2})[a-z0-9._%+-]{1,64}(?<![.])@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
  return emailPattern.test(email) ? email : '';
};

const cleanPathFragment = (value, maxLen = 120) => {
  const page = cleanText(value, maxLen);
  if (!page) return '';
  return page.startsWith('/') ? page : '';
};

const parsePositiveInt = (value, defaultValue = 0, max = Number.MAX_SAFE_INTEGER) => {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 0) return defaultValue;
  return Math.min(parsed, max);
};

module.exports = {
  cleanText,
  cleanEmail,
  cleanPathFragment,
  parsePositiveInt,
  cleanHtml
};
