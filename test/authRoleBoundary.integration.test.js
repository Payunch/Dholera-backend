const { expect } = require('chai');
const jwt = require('jsonwebtoken');
const {
  app,
  request,
  models,
  assertMemoryDb,
  getDatabaseInfo,
  resetDb,
  waitForAsync,
  getAdminTokens,
  signupUser,
} = require('./helpers/testApp');
const { verifyAccessToken, verifyRefreshToken } = require('../services/adminSecurity');

describe('Database Isolation & Admin vs User Role Boundaries', function () {
  this.timeout(15000);

  beforeEach(async () => {
    await resetDb();
  });

  afterEach(async () => {
    await waitForAsync(50);
  });

  it('resolves Sequelize exclusively to :memory: SQLite during test runs', () => {
    const info = assertMemoryDb();
    expect(info.mode).to.equal('sqlite');
    expect(info.storagePath).to.equal(':memory:');
    expect(info.persistent).to.equal(false);
    expect(getDatabaseInfo().storagePath).to.not.include('database.sqlite');
  });

  it('rejects regular user JWTs on all admin endpoints and in adminSecurity helpers', async () => {
    const { res: signupRes } = await signupUser({
      name: 'Boundary Investor',
      phone: '9876501122',
      email: 'boundary.investor@example.com',
    });
    expect(signupRes.status).to.equal(201);
    const userToken = signupRes.body.token;
    expect(userToken).to.be.a('string');

    // User endpoint accepts the user JWT
    const userMe = await request(app)
      .get('/api/user-auth/me')
      .set('Authorization', `Bearer ${userToken}`);
    expect(userMe.status).to.equal(200);
    expect(userMe.body.user.email).to.equal('boundary.investor@example.com');

    // Direct adminSecurity checks must reject role: 'user' tokens
    expect(() => verifyAccessToken(userToken)).to.throw();
    const forgedRefresh = jwt.sign(
      { sub: signupRes.body.user.id, role: 'user', typ: 'refresh', jti: 'fake-jti' },
      process.env.ADMIN_REFRESH_TOKEN_SECRET || process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    expect(verifyRefreshToken(forgedRefresh)).to.equal(null);

    // Admin HTTP routes must reject the user JWT with 401
    const adminRoutes = [
      { method: 'get', path: '/api/auth/me' },
      { method: 'get', path: '/api/auth/sessions' },
      { method: 'get', path: '/api/leads' },
      { method: 'get', path: '/api/whatsapp/stats' },
      { method: 'post', path: '/api/whatsapp/send', body: { leadId: 1, templateName: 'welcome_en' } },
      { method: 'get', path: '/api/updates/admin/all' },
      { method: 'post', path: '/api/pdf/upload', body: {} },
    ];

    for (const route of adminRoutes) {
      const req = request(app)[route.method](route.path).set('Authorization', `Bearer ${userToken}`);
      if (route.body) req.send(route.body);
      const res = await req;
      expect(res.status, `Expected 401 for ${route.method.toUpperCase()} ${route.path}`).to.equal(401);
    }
  });

  it('does not elevate a forged role:user JWT to isAdmin in /api/pdf/view/:id', async () => {
    const protectedPdf = await models.PdfDocument.create({
      title: 'Protected TP Map 1',
      category: 'TP Maps',
      file_path: '/uploads/nonexistent-protected.pdf',
      is_protected: true,
    });

    const nonexistentUserToken = jwt.sign(
      { sub: 999999, role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    const res = await request(app)
      .get(`/api/pdf/view/${protectedPdf.id}`)
      .set('Authorization', `Bearer ${nonexistentUserToken}`);

    // Must fail closed with 403 (never treated as admin to bypass hasPdfAccess)
    expect(res.status).to.equal(403);
  });

  it('allows valid admin tokens on admin routes and rejects admin tokens on user-only /api/user-auth/me', async () => {
    const { accessToken } = await getAdminTokens();

    const adminMe = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(adminMe.status).to.equal(200);
    expect(adminMe.body.username).to.equal(process.env.ADMIN_USER);

    const leadsRes = await request(app)
      .get('/api/leads')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(leadsRes.status).to.equal(200);
    expect(leadsRes.body).to.have.property('data');

    const userMeWithAdmin = await request(app)
      .get('/api/user-auth/me')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(userMeWithAdmin.status).to.equal(401);
  });
});
