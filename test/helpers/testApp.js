const path = require('path');

// Force strictly isolated in-memory SQLite and deterministic test secrets
// BEFORE loading config/database, models, or index.js.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = ':memory:';
process.env.DB_DIALECT = 'sqlite';
process.env.JWT_SECRET = 'dholera-test-jwt-secret-key-2026';
delete process.env.ADMIN_JWT_SECRET;
process.env.ADMIN_REFRESH_TOKEN_SECRET = 'dholera-test-refresh-secret-2026';
process.env.SESSION_SECRET = 'dholera-test-session-secret-2026';
process.env.ADMIN_USER = 'testadmin';
process.env.ADMIN_PASS = 'TestAdmin!2026';
process.env.ADMIN_MFA_SECRET = '';
process.env.GOOGLE_ADS_WEBHOOK_KEY = 'test-google-ads-key';
process.env.BYPASS_APP_CHECK = 'true';
process.env.AUTO_BLOG_ENABLED = 'false';
process.env.DISABLE_AUTO_BLOG = 'true';
process.env.AUTO_BLOG_RUN_ON_STARTUP = 'false';
process.env.FIREBASE_SERVICE_ACCOUNT = '';
process.env.FIREBASE_SERVICE_ACCOUNT_PATH = path.join(__dirname, '__missing_firebase_sa__.json');
process.env.WHATSAPP_TIMEOUT_MS = '150';

// Generous rate-limit overrides so integration tests never hit 429 from limiters
process.env.USER_SIGNUP_LIMIT_MAX = '1000';
process.env.USER_LOGIN_LIMIT_MAX = '1000';
process.env.USER_RESET_LIMIT_MAX = '1000';
process.env.ADMIN_LOGIN_MAX_ATTEMPTS = '1000';
process.env.LEAD_OTP_LIMIT_MAX = '1000';
process.env.LEAD_FORM_LIMIT_MAX = '1000';
process.env.LEAD_ONBOARD_LIMIT_MAX = '1000';
process.env.LEAD_TRACK_LIMIT_MAX = '1000';
process.env.LEAD_CHECK_VISITOR_LIMIT_MAX = '1000';
process.env.UPDATE_ADMIN_LIMIT_MAX = '1000';

const request = require('supertest');
const assert = require('node:assert/strict');
const { getDatabaseInfo } = require('../../config/database');
const models = require('../../models');
const app = require('../../index');

function assertMemoryDb() {
  const info = getDatabaseInfo();
  assert.equal(info.mode, 'sqlite', `Expected sqlite mode, got ${info.mode}`);
  assert.equal(info.storagePath, ':memory:', `Refusing to run tests against non-memory DB: ${info.storagePath}`);
  return info;
}

async function resetDb() {
  assertMemoryDb();
  await models.sequelize.sync({ force: true });
}

function waitForAsync(ms = 80) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getAdminTokens() {
  const res = await request(app)
    .post('/api/auth/mobile-login')
    .send({
      username: process.env.ADMIN_USER,
      password: process.env.ADMIN_PASS,
    });
  assert.equal(res.status, 200, `Admin mobile-login failed: ${JSON.stringify(res.body)}`);
  assert.ok(res.body.token, 'Expected admin access token from /api/auth/mobile-login');
  return {
    accessToken: res.body.token,
    refreshToken: res.body.refreshToken,
  };
}

async function signupUser(overrides = {}) {
  const suffix = Math.floor(10000 + Math.random() * 89999);
  const payload = {
    name: `Investor ${suffix}`,
    phone: `98765${suffix}`,
    email: `investor.${suffix}@example.com`,
    password: 'Dholera@2026',
    acceptedTerms: true,
    acceptedPrivacy: true,
    ...overrides,
  };
  const res = await request(app)
    .post('/api/user-auth/signup')
    .send(payload);
  return { res, payload };
}

module.exports = {
  app,
  request,
  models,
  getDatabaseInfo,
  assertMemoryDb,
  resetDb,
  waitForAsync,
  getAdminTokens,
  signupUser,
};
