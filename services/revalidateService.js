const axios = require('axios');

const DEFAULT_FRONTEND_ORIGIN = 'https://www.dholeraplatform.com';
const REVALIDATE_PATH = '/api/revalidate';
let missingSecretLogged = false;

/**
 * Resolves the target Next.js on-demand revalidation endpoint.
 * Normalizes apex domain dholeraplatform.com -> https://www.dholeraplatform.com
 * and upgrades http: -> https: for dholeraplatform.com / www.dholeraplatform.com
 * to avoid 308 redirects on POST requests, ignoring arbitrary URL paths.
 */
function resolveRevalidateUrl() {
  const explicitUrl = String(process.env.FRONTEND_REVALIDATE_URL || '').trim();
  if (explicitUrl) {
    return explicitUrl.replace(/\/+$/, '');
  }

  const rawFrontendUrl = String(process.env.FRONTEND_URL || '').trim();
  if (!rawFrontendUrl) {
    return `${DEFAULT_FRONTEND_ORIGIN}${REVALIDATE_PATH}`;
  }

  try {
    const parsed = new URL(rawFrontendUrl);
    const host = parsed.hostname.toLowerCase();
    const isStandardPort = !parsed.port || parsed.port === '443' || (parsed.protocol === 'http:' && parsed.port === '80');

    if ((host === 'dholeraplatform.com' || host === 'www.dholeraplatform.com') && isStandardPort) {
      return `${DEFAULT_FRONTEND_ORIGIN}${REVALIDATE_PATH}`;
    }

    return `${parsed.origin}${REVALIDATE_PATH}`;
  } catch {
    const fallbackOrigin = rawFrontendUrl.replace(/\/+$/, '');
    if (fallbackOrigin.endsWith(REVALIDATE_PATH)) {
      return fallbackOrigin;
    }
    return `${fallbackOrigin}${REVALIDATE_PATH}`;
  }
}

/**
 * Triggers non-blocking on-demand ISR revalidation on the Next.js frontend.
 * Never throws and never blocks caller flows.
 *
 * @param {Object} params
 * @param {string} [params.slug]
 * @param {number|string} [params.id]
 * @param {string[]} [params.paths]
 * @param {string[]} [params.tags]
 * @param {Object} [options]
 * @param {boolean} [options.forceInTest]
 * @param {Function} [options.httpPost]
 * @returns {Promise<Object>}
 */
async function triggerFrontendRevalidate({ slug, id, paths, tags } = {}, options = {}) {
  if (process.env.NODE_ENV === 'test' && !options.forceInTest) {
    return { skipped: true, reason: 'test_env' };
  }

  const secret = String(process.env.REVALIDATE_SECRET || '').trim();
  if (!secret) {
    if (!missingSecretLogged) {
      missingSecretLogged = true;
      console.warn('[Revalidate] REVALIDATE_SECRET not set; skipping on-demand frontend revalidation.');
    }
    return { skipped: true, reason: 'missing_secret' };
  }

  const url = resolveRevalidateUrl();
  const payload = {};
  if (slug) payload.slug = slug;
  if (id !== undefined && id !== null) payload.id = id;
  if (Array.isArray(paths) && paths.length > 0) payload.paths = paths;
  if (Array.isArray(tags) && tags.length > 0) payload.tags = tags;

  const postFn = typeof options.httpPost === 'function' ? options.httpPost : axios.post;

  try {
    const response = await postFn(url, payload, {
      headers: {
        'x-revalidate-secret': secret,
        'Content-Type': 'application/json'
      },
      timeout: 5000
    });
    return {
      ok: true,
      status: response?.status ?? 200,
      data: response?.data
    };
  } catch (err) {
    const message = err?.message || String(err);
    console.warn(`[Revalidate] Non-fatal error: ${message}`);
    return { ok: false, error: message };
  }
}

module.exports = {
  triggerFrontendRevalidate,
  resolveRevalidateUrl
};
