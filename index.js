const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// ==========================================
// PRIORITY 3: GLOBAL CRASH PREVENTION
// ==========================================
if (process.env.NODE_ENV !== 'test') {
  process.on('uncaughtException', (err) => {
    console.error('[CRITICAL] Uncaught Exception:', err);
    console.error('Stack Trace:', err.stack);
    // Keep server alive, do not exit process
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('[CRITICAL] Unhandled Rejection at:', promise);
    console.error('Reason:', reason);
    // Keep server alive, do not exit process
  });
}
// ==========================================

const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const csurf = require('csurf');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { sequelize, PdfDocument, AutoBlogRun, ExperimentEvent, EmailUnsubscribe, EmailCampaign, EmailSendLog } = require('./models');
const { testConnection, getDatabaseInfo } = require('./config/database');
const { buildOriginMatcher } = require('./utils/originMatcher');
const { seedPdfsIfEmpty } = require('./scripts/seed_cloudinary_pdfs');
const { seedBlogIfEmpty } = require('./scripts/seed_blog_startup');
const BackupService = require('./services/backupService');
const { seedExclusiveScheduleIfEmpty, publishNextExclusiveMorning } = require('./services/exclusiveScheduleService');
const autoBlogService = require('./services/autoBlogService');
const { publishDraftToLive } = require('./services/liveBlogPublisher');
const { verifyAccessToken } = require('./services/adminSecurity');
const cron = require('node-cron');

const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (originMatcher.isAllowedOrigin(origin)) {
        return callback(null, true);
      }
      callback(new Error('Not allowed by CORS'));
    },
    credentials: true
  }
});

// Attach io to app so routes can access it
app.set('io', io);

function parseCookieHeader(cookieHeader = '') {
  const cookies = {};
  for (const part of String(cookieHeader || '').split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try { cookies[key] = decodeURIComponent(val); } catch (_) { cookies[key] = val; }
    }
  }
  return cookies;
}

io.on('connection', (socket) => {
  socket.on('join_lead', (leadToken) => {
    if (typeof leadToken !== 'string' || !leadToken.trim()) return;
    socket.join(`lead_${leadToken.trim()}`);
    console.log(`[Socket] Lead joined channel: lead_${leadToken.substring(0, 8)}...`);
  });

  socket.on('join_admin', () => {
    try {
      const cookies = parseCookieHeader(socket.handshake?.headers?.cookie);
      const authHeader = socket.handshake?.headers?.authorization || '';
      const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      const token = socket.handshake?.auth?.token || bearerToken || cookies.admin_access_token;
      if (!token) {
        socket.emit('admin_auth_error', { error: 'Unauthorized' });
        return;
      }
      const adminPayload = verifyAccessToken(token);
      if (!adminPayload?.sub || adminPayload?.role !== 'admin') {
        socket.emit('admin_auth_error', { error: 'Unauthorized' });
        return;
      }
      socket.join('admin_alerts');
      console.log('[Socket] Verified admin joined alert channel');
    } catch (err) {
      console.warn('[Socket] Rejected unauthenticated join_admin attempt');
      socket.emit('admin_auth_error', { error: 'Unauthorized' });
    }
  });
});

const bootAt = new Date().toISOString();

// Build the origin matcher from configured sources. Prefer an explicit
// `ALLOWED_ORIGINS` env var but also include `VITE_SITE_URL` when present
// so frontend deployments that set that variable work without an extra
// ALLOWED_ORIGINS edit in the environment.
const allowedSources = [];
if (process.env.ALLOWED_ORIGINS) allowedSources.push(process.env.ALLOWED_ORIGINS);
if (process.env.VITE_SITE_URL) allowedSources.push(process.env.VITE_SITE_URL);
const originMatcher = buildOriginMatcher(allowedSources.join(','));
const allowedOrigins = originMatcher.allowedOrigins;

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 2000, // Increased from 500 to accommodate frequent tracking pings
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' }
});

// Middleware
app.set('trust proxy', 1);
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(cors({
  origin: (origin, callback) => {
    // Allow same-origin (no origin), local development, exact matches, and wildcard allowlist entries.
    if (originMatcher.isAllowedOrigin(origin)) {
      return callback(null, true);
    }

    console.warn(`[CORS] Blocked origin: ${origin}`);
    return callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'X-CSRF-Token', 'X-Firebase-AppCheck']
}));
app.use(globalLimiter);

// Hardened Security: Block any direct attempts to read sqlite databases, env configs, git, or data folders
app.use((req, res, next) => {
  if (/\.(sqlite|sqlite3|db|env|git|bak|backup)(\/|$)/i.test(req.path) || /^\/data(\/|$)/i.test(req.path)) {
    return res.status(404).json({ error: 'Not found' });
  }
  next();
});

const defaultJsonParser = express.json({ limit: '1mb' });
const largeJsonParser = express.json({ limit: '20mb' }); // Large rich-text posts, email templates & imports only
const defaultUrlencodedParser = express.urlencoded({ extended: true, limit: '1mb' });
const largeUrlencodedParser = express.urlencoded({ extended: true, limit: '20mb' });
const isLargePayloadRoute = (reqPath) => /^\/api\/(updates|content\/updates|email-marketing|import)(\/|$)/.test(reqPath);

app.use((req, res, next) => (isLargePayloadRoute(req.path) ? largeJsonParser : defaultJsonParser)(req, res, next));
app.use((req, res, next) => (isLargePayloadRoute(req.path) ? largeUrlencodedParser : defaultUrlencodedParser)(req, res, next));

// RFC 9116 security.txt
const securityContact = process.env.SECURITY_CONTACT_EMAIL || 'gohelnaresh7707@gmail.com';
const securityTxtHandler = (req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8');
  res.send([
    `Contact: mailto:${securityContact}`,
    'Preferred-Languages: en',
    'Canonical: https://api.dholeraplatform.com/.well-known/security.txt',
    'Policy: https://www.dholeraplatform.com/privacy-policy',
    'Expires: 2027-12-31T23:59:59.000Z'
  ].join('\n') + '\n');
};
app.get('/.well-known/security.txt', securityTxtHandler);
app.get('/security.txt', securityTxtHandler);
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}
app.use(cookieParser());

// Ensure required directories exist
const fs = require('fs');
const uploadsDir = path.join(__dirname, 'uploads');
const imagesDir = path.join(uploadsDir, 'images');
[uploadsDir, imagesDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// Session store: use PostgreSQL for persistent sessions in production
let sessionStore = undefined;
if (process.env.DATABASE_URL && process.env.DATABASE_URL.startsWith('postgres')) {
  try {
    const pgSession = require('connect-pg-simple')(session);
    sessionStore = new pgSession({
      conString: process.env.DATABASE_URL,
      tableName: 'UserSessions_Store', // Custom table name to avoid conflict with model
      createTableIfMissing: true
    });
    console.log('[Session] Using PostgreSQL persistent store');
  } catch (err) {
    console.error('[Session] Failed to initialize Postgres store:', err.message);
  }
} else if (process.env.NODE_ENV === 'production' || process.env.DATABASE_URL?.includes('sqlite')) {
  try {
    const SQLiteStore = require('connect-sqlite3')(session);
    const { getDatabaseInfo } = require('./config/database');
    const dbInfo = getDatabaseInfo();

    // Use the same directory as the main database for the session store
    let sessionDir = dbInfo.storagePath ? path.dirname(dbInfo.storagePath) : __dirname;

    // Final check for sessionDir writability
    try {
      if (!fs.existsSync(sessionDir)) {
        fs.mkdirSync(sessionDir, { recursive: true });
      }
      fs.accessSync(sessionDir, fs.constants.W_OK);
    } catch (err) {
      console.warn(`[Session] Warning: ${sessionDir} is not writable, falling back to OS temp dir.`);
      sessionDir = require('os').tmpdir();
    }

    sessionStore = new SQLiteStore({
      db: 'sessions.sqlite',
      dir: sessionDir,
      concurrentDB: true
    });
    console.log(`[Session] Using SQLite persistent store at ${path.join(sessionDir, 'sessions.sqlite')}`);
  } catch (err) {
    console.error('[Session] Failed to initialize SQLite store:', err.message);
  }
} else {
  console.warn('PostgreSQL not detected: using in-memory session store (not suitable for production)');
}

const SESSION_SECRET = process.env.SESSION_SECRET || process.env.JWT_SECRET;
if (!SESSION_SECRET) {
  throw new Error('CRITICAL: SESSION_SECRET or JWT_SECRET must be set in environment variables.');
}
const isProd = process.env.NODE_ENV === 'production';
let cookieDomain = process.env.COOKIE_DOMAIN;
if (!cookieDomain && isProd) {
  cookieDomain = '.dholeraplatform.com';
}

app.use(session({
  store: sessionStore,
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: isProd, // Only secure in production to allow local HTTP testing
    sameSite: 'lax', // Use lax to perfectly match admin_access_token domain strategy
    path: '/',
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    ...(cookieDomain && { domain: cookieDomain })
  }
}));

// Request logger for debugging (Moved after session middleware)
app.use((req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  }
  next();
});

const csrfProtection = csurf({
  cookie: {
    key: '_csrf',
    secure: isProd,
    sameSite: 'lax',
    httpOnly: true,
    ...(cookieDomain && { domain: cookieDomain })
  }
});

// Apply CSRF only to admin/session-protected mutations.
app.use((req, res, next) => {
  if (process.env.NODE_ENV === 'test') return next();

  const isSafeMethod = req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS';
  if (isSafeMethod) return next();

  const isAuthMutation = req.path === '/api/auth/login' || req.path === '/api/auth/logout';

  // FIXED: Explicitly exclude login from CSRF during the credential check phase
  // CSRF is still enforced for all other admin mutations via the logic below.
  if (isAuthMutation) return next();

  const isAdminSessionMutation = Boolean(req.session?.isAdmin || req.cookies?.admin_access_token || req.cookies?.admin_refresh_token);
  const isPublicPath = [
    '/api/leads',
    '/api/leads/onboard',
    '/api/leads/save-direct',
    '/api/leads/track-returning',
    '/api/leads/verify-otp',
    '/api/analytics/track',
    '/api/analytics/ab-event'
  ].includes(req.path);

  // DELETE/PUT/POST endpoints for updates/leads are protected by CORS preflight and verifyToken (JWT).
  // We only bypass csurf here if the request explicitly uses a valid Bearer token (cross-domain integration).
  // If it relies on ambient session cookies, CSRF protection MUST be enforced.
  const hasBearerToken = req.headers.authorization && req.headers.authorization.startsWith('Bearer ');
  let isBearerValid = false;
  if (hasBearerToken) {
    try {
      verifyAccessToken(req.headers.authorization.split(' ')[1]);
      isBearerValid = true;
    } catch (e) { }
  }
  const isSafeDelete = req.method === 'DELETE' && req.path.startsWith('/api/leads/') && isBearerValid;
  const isSafeUpdateMutation = (req.method === 'PUT' || req.method === 'POST' || req.method === 'DELETE') && req.path.startsWith('/api/updates') && isBearerValid;

  const isUserAuthOrPrefPath =
    req.path.startsWith('/api/user-auth/') ||
    req.path.startsWith('/api/preferences/');

  const isPublicMutation = isPublicPath || isUserAuthOrPrefPath || isSafeDelete || isSafeUpdateMutation;

  if (isAdminSessionMutation && !isPublicMutation) {
    return csrfProtection(req, res, next);
  }
  return next();
});

// Helper endpoint for frontend to fetch the CSRF token (establishes session cookie)
app.get('/api/auth/csrf-token', csrfProtection, (req, res) => {
  try {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    const token = req.csrfToken();
    if (req.session) {
      req.session.save((err) => {
        if (err) console.error('[CSRF] Failed to save session:', err);
        return res.json({ csrfToken: token });
      });
    } else {
      return res.json({ csrfToken: token });
    }
  } catch (err) {
    return res.status(500).json({ error: 'Failed to generate CSRF token' });
  }
});
app.use('/uploads', (req, res, next) => {
  if (/\.pdf$/i.test(req.path)) {
    return res.status(403).json({ error: 'Direct PDF access is forbidden. Use secure viewer.' });
  }
  next();
}, express.static(path.join(__dirname, 'uploads')), (req, res, next) => {
  const safeName = path.basename(req.path || '');
  if (safeName && /\.(jpg|jpeg|png|webp|gif)$/i.test(safeName)) {
    const fallbackPath = path.join(imagesDir, safeName);
    if (fs.existsSync(fallbackPath)) {
      return res.sendFile(fallbackPath);
    }
  }
  next();
});

app.use('/blogs images', express.static(imagesDir));
app.use('/images/blogs', express.static(imagesDir));

app.use('/downloads', express.static(path.join(__dirname, 'downloads')));

app.get('/healthz', (req, res) => {
  res.json({ ok: true, service: 'dholera-backend' });
});

// Global /api/track endpoint to prevent 404s
app.post('/api/track', (req, res) => {
  res.status(204).end();
});

const { verifyToken } = require('./routes/auth');

app.get('/healthz/runtime', verifyToken, async (req, res) => {
  const configuredPort = Number.parseInt(process.env.PORT || '3000', 10);
  const lastAutoBlogRun = await AutoBlogRun.findOne({
    attributes: ['startedAt', 'completedAt', 'status', 'updateId'],
    order: [['startedAt', 'DESC']],
    raw: true
  }).catch(() => null);
  res.json({
    ok: true,
    service: 'dholera-backend',
    bootAt,
    pid: process.pid,
    nodeEnv: process.env.NODE_ENV || 'development',
    configuredPort,
    database: getDatabaseInfo(),
    allowedOrigins,
    exactAllowedOrigins: originMatcher.exactOrigins,
    wildcardAllowedOrigins: originMatcher.wildcardOrigins,
    uptimeSec: Math.round(process.uptime()),
    autoBlog: {
      schedule: AUTO_BLOG_CRON,
      timezone: AUTO_BLOG_TIMEZONE,
      lastRun: lastAutoBlogRun
    }
  });
});

// Routes
app.use('/api/leads', require('./routes/leads'));
app.use('/api/updates', require('./routes/updates'));
app.use('/api/content/updates', require('./routes/updates'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/email-marketing', require('./routes/emailMarketing'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user-auth', require('./routes/userAuth'));
app.use('/api/pdf', require('./routes/pdf'));
app.use('/api/payment', require('./routes/payment'));
app.use('/api/bi', require('./routes/bi'));
app.use('/api/whatsapp', require('./routes/whatsapp'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/clearance', require('./routes/clearance'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/preferences', require('./routes/preferences'));
app.use('/api/content', require('./routes/content'));
app.use('/api/intelligence', require('./routes/intelligence'));
app.use('/api/tblmng', require('./routes/tblmng'));
app.use('/api/user', require('./routes/user'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/generalsetting', require('./routes/generalsettings'));
app.use('/api/invoicesetting', require('./routes/generalsettings'));
app.use('/api/defaultentrysetting', require('./routes/generalsettings'));
app.use('/api/import', require('./routes/import'));

const PORT = process.env.PORT || 3000;
const AUTO_BLOG_TIMEZONE = 'Asia/Kolkata';
const AUTO_BLOG_TEST_DATE = '2026-08-08';
// Run 7 daily IST slots: 6 AM (web), 8 AM (app), 10 AM (web), 12 PM (app), 2 PM (web), 4 PM (app), 6 PM (web)
// Prepare each blog 30 minutes early (:30) with 3 images + SEO, then publish/display at :00.
const AUTO_BLOG_PREPARE_CRON = process.env.AUTO_BLOG_PREPARE_CRON || '30 5,7,9,11,13,15,17 * * *';
const AUTO_BLOG_CRON = process.env.AUTO_BLOG_CRON || '0 6,8,10,12,14,16,18 * * *';
let autoBlogRunInProgress = false;

// This cron expression includes today's IST date and the task stops after its
// first invocation, preventing these test uploads from repeating tomorrow.
function scheduleOneTimeAutoBlogTest(hour, minute, label, job = () => autoBlogService.runDaily()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: AUTO_BLOG_TIMEZONE,
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(new Date());
  const day = parts.find(part => part.type === 'day').value;
  const month = parts.find(part => part.type === 'month').value;
  const year = parts.find(part => part.type === 'year').value;
  const istDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  if (istDate !== AUTO_BLOG_TEST_DATE) return;
  const currentMinutes = Number(parts.find(part => part.type === 'hour').value) * 60
    + Number(parts.find(part => part.type === 'minute').value);
  const scheduledMinutes = hour * 60 + minute;

  // If deployment finishes a little after a one-time test minute, preserve the
  // test by running it once immediately. Never carry it to another day.
  if (currentMinutes > scheduledMinutes) {
    if (currentMinutes <= scheduledMinutes + 2) {
      console.log(`[AutoBlog] ${label} test was deployed late; running it immediately.`);
      void job();
    }
    return;
  }

  const task = cron.schedule(`${minute} ${hour} ${day} ${month} *`, async () => {
    task.stop();
    console.log(`[AutoBlog] Running one-time ${label} test.`);
    await job();
  }, { timezone: AUTO_BLOG_TIMEZONE });

  console.log(`[AutoBlog] One-time ${label} test scheduled for today at ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} IST.`);
}

async function runOneTimeLiveBlogTest() {
  const localDraft = await autoBlogService.runDaily();
  if (!localDraft) {
    console.log('[LiveBlog] No verified local draft was created, so nothing was sent to production.');
    return;
  }

  try {
    const liveBlog = await publishDraftToLive(localDraft);
    console.log(`[LiveBlog] Production draft ${liveBlog.alreadyExists ? 'already exists' : 'created'} with ID: ${liveBlog.id}`);
  } catch (error) {
    console.error('[LiveBlog] Failed to sync draft to production:', error.response?.data?.error || error.message);
  }
}

async function runScheduledAutoBlog(trigger, forceSlot = null) {
  try {
    console.log(`[AutoBlog] Checking daily slot for ${trigger}...`);
    return await autoBlogService.checkAndRunDailySlot({ trigger, forceSlot });
  } catch (error) {
    console.error(`[AutoBlog] ${trigger} run failed:`, error.message);
    return null;
  }
}

async function runScheduledAutoBlogPrepare(trigger, forceSlot = null) {
  try {
    console.log(`[AutoBlog] Checking 20-min pre-generation window for ${trigger}...`);
    return await autoBlogService.prepareUpcomingSlot({ trigger, forceSlot });
  } catch (error) {
    console.error(`[AutoBlog] ${trigger} prepare failed:`, error.message);
    return null;
  }
}

// Database Sync and Idempotent Schema Migrations
const shouldAlterSchema = process.env.NODE_ENV === 'test' ? false : process.env.DB_SYNC_ALTER !== 'false';

async function migrateWhatsAppLogsNullableLeadId() {
  if (sequelize.getDialect() !== 'sqlite') return;

  const [cols] = await sequelize.query("PRAGMA table_info('WhatsAppLogs');");
  if (!Array.isArray(cols) || cols.length === 0) return;

  const leadIdCol = cols.find((c) => c.name === 'lead_id');
  const existingNames = new Set(cols.map((c) => c.name));

  if (leadIdCol && Number(leadIdCol.notnull) === 1) {
    console.log('[DB] Rebuilding WhatsAppLogs table to make lead_id nullable...');
    await sequelize.query('PRAGMA foreign_keys = OFF;');
    try {
      await sequelize.transaction(async (t) => {
        await sequelize.query('DROP TABLE IF EXISTS "WhatsAppLogs_new";', { transaction: t });
        await sequelize.query(`
          CREATE TABLE "WhatsAppLogs_new" (
            "id" INTEGER PRIMARY KEY AUTOINCREMENT,
            "lead_id" INTEGER REFERENCES "Leads" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
            "message_sent" TINYINT(1) NOT NULL DEFAULT 1,
            "message_type" VARCHAR(255) NOT NULL DEFAULT 'manual',
            "template_name" VARCHAR(255),
            "status" VARCHAR(255) DEFAULT 'clicked',
            "provider" VARCHAR(255),
            "recipient_phone" VARCHAR(255),
            "http_status" INTEGER,
            "error_code" VARCHAR(255),
            "error_message" TEXT,
            "provider_message_id" VARCHAR(255),
            "response_payload" TEXT,
            "createdAt" DATETIME NOT NULL,
            "updatedAt" DATETIME NOT NULL
          );
        `, { transaction: t });

        const targetCols = [
          'id',
          'lead_id',
          'message_sent',
          'message_type',
          'template_name',
          'status',
          'provider',
          'recipient_phone',
          'http_status',
          'error_code',
          'error_message',
          'provider_message_id',
          'response_payload',
          'createdAt',
          'updatedAt',
        ];
        const selectExprs = targetCols.map((col) => (existingNames.has(col) ? `"${col}"` : `NULL AS "${col}"`));
        await sequelize.query(
          `INSERT INTO "WhatsAppLogs_new" (${targetCols.map((c) => `"${c}"`).join(', ')}) SELECT ${selectExprs.join(', ')} FROM "WhatsAppLogs";`,
          { transaction: t }
        );
        await sequelize.query('DROP TABLE "WhatsAppLogs";', { transaction: t });
        await sequelize.query('ALTER TABLE "WhatsAppLogs_new" RENAME TO "WhatsAppLogs";', { transaction: t });
      });
    } finally {
      await sequelize.query('PRAGMA foreign_keys = ON;');
    }
  }

  const whatsAppColumns = [
    ['provider', 'VARCHAR(255)'],
    ['recipient_phone', 'VARCHAR(255)'],
    ['http_status', 'INTEGER'],
    ['error_code', 'VARCHAR(255)'],
    ['error_message', 'TEXT'],
    ['provider_message_id', 'VARCHAR(255)'],
    ['response_payload', 'TEXT'],
  ];
  for (const [column, definition] of whatsAppColumns) {
    await sequelize.query(`ALTER TABLE WhatsAppLogs ADD COLUMN ${column} ${definition}`).catch(() => { });
  }
}

async function ensureSchemaMigrations() {
  // Manually add columns to SQLite since alter:true often fails
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN author VARCHAR(255);'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN tags TEXT;'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN seoTitle VARCHAR(255);'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN seoDescription TEXT;'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN seoKeywords TEXT;'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN slug VARCHAR(120);'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN imageAltText VARCHAR(255);'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN imageTitle VARCHAR(255);'); } catch (e) { }
  try { await sequelize.query("ALTER TABLE AutoBlogRuns ADD COLUMN contentMode VARCHAR(32) DEFAULT 'web';"); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN title_gu VARCHAR(255);'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN content_gu TEXT;'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN title_hi VARCHAR(255);'); } catch (e) { }
  try { await sequelize.query('ALTER TABLE Updates ADD COLUMN content_hi TEXT;'); } catch (e) { }
  await sequelize.query("ALTER TABLE Leads ADD COLUMN utm_source VARCHAR(255) DEFAULT 'organic'").catch(() => { });
  const leadColumns = [
    ['utm_medium', 'VARCHAR(120)'],
    ['utm_campaign', 'VARCHAR(160)'],
    ['utm_content', 'VARCHAR(160)'],
    ['utm_term', 'VARCHAR(160)'],
    ['gclid', 'VARCHAR(255)'],
    ['first_touch_source', 'VARCHAR(120)'],
    ['user_id', 'INTEGER'],
    ['investor_preferences', 'TEXT'],
  ];
  for (const [column, definition] of leadColumns) {
    await sequelize.query(`ALTER TABLE Leads ADD COLUMN ${column} ${definition}`).catch(() => { });
  }
  await sequelize.query("ALTER TABLE Leads ADD COLUMN score INTEGER DEFAULT 0").catch(() => { });
  const projectColumns = [
    ['verificationStatus', "VARCHAR(32) DEFAULT 'unverified'"],
    ['lastVerifiedAt', 'DATETIME'],
    ['lastPriceUpdatedAt', 'DATETIME'],
    ['tpZone', 'VARCHAR(64)'],
    ['priceMin', 'INTEGER'],
    ['priceMax', 'INTEGER'],
    ['naStatus', 'VARCHAR(120)'],
    ['formFStatus', 'VARCHAR(120)'],
    ['reraStatus', 'VARCHAR(120)'],
    ['projectUrl', 'VARCHAR(255)'],
    ['whatsappNumber', 'VARCHAR(32)'],
    ['developer', 'VARCHAR(160)'],
    ['surveyNumbers', 'VARCHAR(120)'],
    ['totalPlannedPlots', 'INTEGER'],
    ['plotSizeCategories', 'TEXT'],
    ['naPermissions', 'TEXT'],
    ['verificationEvidence', 'TEXT'],
  ];
  for (const [column, definition] of projectColumns) {
    await sequelize.query(`ALTER TABLE Projects ADD COLUMN ${column} ${definition}`).catch(() => { });
  }
  await sequelize.query("ALTER TABLE PdfDocuments ADD COLUMN is_public BOOLEAN DEFAULT 1").catch(() => { });
  await sequelize.query("ALTER TABLE Updates ADD COLUMN isApproved BOOLEAN DEFAULT 0").catch(() => { });
  await sequelize.query("ALTER TABLE Updates ADD COLUMN isExclusive BOOLEAN DEFAULT 0").catch(() => { });
  await sequelize.query("UPDATE Updates SET author = 'Dholera Admin' WHERE author IN ('Auto-Blogger AI', 'Auto-Blogger AI App News')").catch(() => { });

  const appUserColumns = [
    ['last_login_at', 'DATETIME'],
    ['last_login_ip', 'VARCHAR(64)'],
    ['last_login_user_agent', 'TEXT'],
    ['last_failed_login_at', 'DATETIME'],
    ['failed_login_attempts', 'INTEGER DEFAULT 0'],
    ['locked_until', 'DATETIME'],
    ['signup_ip', 'VARCHAR(64)'],
    ['signup_user_agent', 'TEXT'],
    ['accepted_terms_at', 'DATETIME'],
    ['accepted_privacy_at', 'DATETIME'],
    ['data_improvement_consent', 'BOOLEAN DEFAULT 1'],
    ['consent_updated_at', 'DATETIME'],
    ['preferred_language', "VARCHAR(10) DEFAULT 'en'"],
    ['preferred_theme', "VARCHAR(20) DEFAULT 'light'"],
    ['avatar_url', 'TEXT'],
    ['fcm_token', 'TEXT'],
    ['investor_preferences', 'TEXT'],
    ['onboarding_step', "VARCHAR(40) DEFAULT 'account_created'"],
    ['onboarding_completed_at', 'DATETIME'],
  ];
  for (const [column, definition] of appUserColumns) {
    await sequelize.query(`ALTER TABLE AppUsers ADD COLUMN ${column} ${definition}`).catch(() => { });
  }

  await migrateWhatsAppLogsNullableLeadId();

  await sequelize.sync({ alter: shouldAlterSchema });
  if (ExperimentEvent?.sync) {
    await ExperimentEvent.sync();
  }
  for (const model of [EmailUnsubscribe, EmailCampaign, EmailSendLog]) {
    if (model?.sync) await model.sync();
  }
}

const startServer = async () => {
  const connected = await testConnection();
  if (!connected) {
    console.error('[DB] ❌ Aborting server start due to database connection failure.');
    process.exit(1);
  }

  try {
    console.log('[DB] Running robust schema patches for SQLite...');
    await ensureSchemaMigrations();
    console.log(`[DB] Tables synced successfully (Alter: ${shouldAlterSchema}).`);
  } catch (err) {
    console.error('[DB] ❌ Failed to sync tables:', err.message);
    console.log('[DB] Continuing server start despite sync failure to prevent 502 Gateway errors.');
  }

  server.listen(PORT, () => {
    console.log(`[Server] ✅ Running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
    console.log(`[Socket] ⚡ Engine active`);

    // Run background tasks after server is up to avoid blocking health checks
    seedPdfsIfEmpty(PdfDocument).catch(err => console.error('[Seed] PDF seed failed:', err));
    seedBlogIfEmpty().catch(err => console.error('[Seed] Blog seed failed:', err));
    seedExclusiveScheduleIfEmpty().catch(err => console.error('[Seed] Exclusive 7-day seed failed:', err));

    // Daily 8:00 AM IST App-Exclusive briefing release + push notification
    const EXCLUSIVE_CRON = process.env.EXCLUSIVE_BRIEFING_CRON || '0 8 * * *';
    cron.schedule(EXCLUSIVE_CRON, () => {
      void publishNextExclusiveMorning();
    }, {
      timezone: AUTO_BLOG_TIMEZONE
    });
    console.log(`[ExclusiveSchedule] Daily 8:00 AM briefing cron active: "${EXCLUSIVE_CRON}" (${AUTO_BLOG_TIMEZONE}).`);

    // Initialize Backup Service
    BackupService.init();

    // One-time test uploads for today only. The normal schedule remains below.
    scheduleOneTimeAutoBlogTest(10, 25, '10:25 AM live blog', runOneTimeLiveBlogTest);

    // 7-slot daily automated blog generation (6 AM, 8 AM, 10 AM, 12 PM, 2 PM, 4 PM, 6 PM IST)
    const isAutoBlogEnabled = process.env.AUTO_BLOG_ENABLED !== 'false' && process.env.DISABLE_AUTO_BLOG !== 'true';

    if (!isAutoBlogEnabled) {
      console.log('[AutoBlog] Automated cron blogging is DISABLED via environment configuration.');
    } else {
      cron.schedule(AUTO_BLOG_PREPARE_CRON, () => {
        void runScheduledAutoBlogPrepare('30m_early_prepare');
      }, {
        timezone: AUTO_BLOG_TIMEZONE
      });

      cron.schedule(AUTO_BLOG_CRON, () => {
        void runScheduledAutoBlog('7slot_scheduled');
      }, {
        timezone: AUTO_BLOG_TIMEZONE
      });

      console.log(`[AutoBlog] 30m-early prepare cron active: "${AUTO_BLOG_PREPARE_CRON}" (${AUTO_BLOG_TIMEZONE}).`);
      console.log(`[AutoBlog] 7-slot publish cron active: "${AUTO_BLOG_CRON}" (${AUTO_BLOG_TIMEZONE}).`);

      if (process.env.AUTO_BLOG_RUN_ON_STARTUP !== 'false') {
        void runScheduledAutoBlogPrepare('startup prepare recovery');
        void runScheduledAutoBlog('startup recovery');
      }
    }
  });
};

if (require.main === module && process.env.NODE_ENV !== 'test') {
  startServer();
}

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);

  if (err && err.code === 'EBADCSRFTOKEN') {
    return res.status(403).json({ error: 'Your request could not be completed. Please refresh and try again.' });
  }

  // Handle Multer errors
  if (err instanceof require('multer').MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE' || err.code === 'LIMIT_FIELD_VALUE' || err.code === 'LIMIT_PART_COUNT' || err.code === 'LIMIT_FIELD_COUNT') {
      return res.status(413).json({
        error: 'Upload too large. Please reduce the image or post size and try again.'
      });
    }
    return res.status(400).json({ error: 'Upload failed. Please check the file and try again.' });
  }

  res.status(err.status || 500).json({
    error: 'Something went wrong. Please try again later.'
  });
});

if (process.env.NODE_ENV !== 'test') {
  process.on('uncaughtException', (err) => {
    console.error('[CRITICAL] Uncaught Exception:', err);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('[CRITICAL] Unhandled Rejection at:', promise, 'reason:', reason);
  });
}

app.app = app;
app.sequelize = sequelize;
app.ensureSchemaMigrations = ensureSchemaMigrations;
app.startServer = startServer;
app.server = server;
app.io = io;

module.exports = app;
