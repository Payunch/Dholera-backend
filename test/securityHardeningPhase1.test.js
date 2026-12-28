const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const { expect } = require('chai');
const {
  app,
  request,
  models,
  resetDb,
  waitForAsync,
  getAdminTokens,
  signupUser,
} = require('./helpers/testApp');
const userService = require('../services/userService');

describe('Security Hardening Phase 1 — Authorization, BOLA, Validation & Error Hygiene', function () {
  this.timeout(15000);

  let userAToken;
  let userBToken;
  let leadA;
  let leadB;
  let clearanceA;
  let clearanceB;
  let adminToken;
  let expiredUserToken;

  beforeEach(async () => {
    await resetDb();

    const admin = await getAdminTokens();
    adminToken = admin.accessToken;

    const uA = await signupUser({
      name: 'User Alpha',
      phone: '9876500111',
      email: 'alpha@example.com',
    });
    userAToken = uA.res.body.token;
    leadA = await models.Lead.findByPk(uA.res.body.lead_id);

    const uB = await signupUser({
      name: 'User Beta',
      phone: '9876500222',
      email: 'beta@example.com',
    });
    userBToken = uB.res.body.token;
    leadB = await models.Lead.findByPk(uB.res.body.lead_id);

    clearanceA = await models.ClearanceModel.create({
      projectName: 'Alpha Clearance',
      modelType: 'Residential',
      configurationData: JSON.stringify({ sqYd: 200 }),
      LeadId: leadA.id,
      status: 'Draft',
    });

    clearanceB = await models.ClearanceModel.create({
      projectName: 'Beta Clearance',
      modelType: 'Industrial',
      configurationData: JSON.stringify({ sqYd: 1000 }),
      LeadId: leadB.id,
      status: 'Draft',
    });

    expiredUserToken = jwt.sign(
      { sub: uA.res.body.user.id, role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: -10 }
    );
  });

  afterEach(async () => {
    await waitForAsync(40);
  });

  describe('A. POST /api/user', () => {
    it('rejects anonymous, invalid/expired, user JWT, and lead_token requests', async () => {
      const anon = await request(app).post('/api/user').send({ Op: 'UserList' });
      expect(anon.status).to.equal(401);

      const expired = await request(app)
        .post('/api/user')
        .set('Authorization', `Bearer ${expiredUserToken}`)
        .send({ Op: 'UserList' });
      expect(expired.status).to.equal(401);

      const userJwt = await request(app)
        .post('/api/user')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({ Op: 'UserList' });
      expect(userJwt.status).to.equal(401);

      const leadJwt = await request(app)
        .post('/api/user')
        .set('Authorization', `Bearer ${leadA.lead_token}`)
        .send({ Op: 'DeleteUser', edit_userid: 1 });
      expect(leadJwt.status).to.equal(401);
    });

    it('allows admin, rejects invalid Op/payload, and hides internal error details', async () => {
      const ok = await request(app)
        .post('/api/user')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ Op: 'UserList', bint_ci: 1 });
      expect(ok.status).to.equal(200);

      const invalidOp = await request(app)
        .post('/api/user')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ Op: 'DropTable' });
      expect(invalidOp.status).to.equal(400);

      const origUserList = userService.userList;
      userService.userList = async () => {
        throw new Error('SQLITE_ERROR: secret internal table leak');
      };
      try {
        const errRes = await request(app)
          .post('/api/user')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ Op: 'UserList' });
        expect(errRes.status).to.equal(500);
        expect(JSON.stringify(errRes.body)).to.not.include('SQLITE_ERROR');
        expect(JSON.stringify(errRes.body)).to.not.include('secret internal');
      } finally {
        userService.userList = origUserList;
      }
    });
  });

  describe('B. POST /api/preferences/translations/seed', () => {
    it('rejects anonymous, expired, user JWT, and lead_token writes while preserving GET /translations/:lang', async () => {
      const anon = await request(app)
        .post('/api/preferences/translations/seed')
        .send({ lang: 'en', translations: { hero_title: 'Hacked' } });
      expect(anon.status).to.equal(401);

      const expired = await request(app)
        .post('/api/preferences/translations/seed')
        .set('Authorization', `Bearer ${expiredUserToken}`)
        .send({ lang: 'en', translations: { hero_title: 'Hacked' } });
      expect(expired.status).to.equal(401);

      const userJwt = await request(app)
        .post('/api/preferences/translations/seed')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({ lang: 'en', translations: { hero_title: 'Hacked' } });
      expect(userJwt.status).to.equal(401);

      const leadTok = await request(app)
        .post('/api/preferences/translations/seed')
        .set('Authorization', `Bearer ${leadA.lead_token}`)
        .send({ lang: 'en', translations: { hero_title: 'Hacked' } });
      expect(leadTok.status).to.equal(401);

      const invalidPayload = await request(app)
        .post('/api/preferences/translations/seed')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ lang: '123', translations: {} });
      expect(invalidPayload.status).to.equal(400);

      const adminOk = await request(app)
        .post('/api/preferences/translations/seed')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ lang: 'en', translations: { hero_title: 'Verified Dholera Portal' } });
      expect(adminOk.status).to.equal(200);
      expect(adminOk.body.success).to.equal(true);

      const getRes = await request(app).get('/api/preferences/translations/en');
      expect(getRes.status).to.equal(200);
      expect(getRes.body.hero_title).to.equal('Verified Dholera Portal');
    });
  });

  describe('C. GET /api/clearance/:id (BOLA / IDOR protection)', () => {
    it('blocks anonymous and expired tokens with 401, prevents cross-user/lead access with 404, and allows owner & admin', async () => {
      const anon = await request(app).get(`/api/clearance/${clearanceA.id}`);
      expect(anon.status).to.equal(401);

      const expired = await request(app)
        .get(`/api/clearance/${clearanceA.id}`)
        .set('Authorization', `Bearer ${expiredUserToken}`);
      expect(expired.status).to.equal(401);

      // User A accessing User A's record -> 200
      const ownUserRes = await request(app)
        .get(`/api/clearance/${clearanceA.id}`)
        .set('Authorization', `Bearer ${userAToken}`);
      expect(ownUserRes.status).to.equal(200);
      expect(ownUserRes.body.data.id).to.equal(clearanceA.id);

      // User B attempting to access User A's record (even with forged LeadId query) -> 404
      const crossUserRes = await request(app)
        .get(`/api/clearance/${clearanceA.id}?LeadId=${leadA.id}`)
        .set('Authorization', `Bearer ${userBToken}`);
      expect(crossUserRes.status).to.equal(404);

      // Lead A accessing Lead A's record -> 200; Lead B accessing Lead A's record -> 404
      const ownLeadRes = await request(app)
        .get(`/api/clearance/${clearanceA.id}`)
        .set('Authorization', `Bearer ${leadA.lead_token}`);
      expect(ownLeadRes.status).to.equal(200);

      const crossLeadRes = await request(app)
        .get(`/api/clearance/${clearanceA.id}`)
        .set('Authorization', `Bearer ${leadB.lead_token}`);
      expect(crossLeadRes.status).to.equal(404);

      // Admin can access both
      const adminRes = await request(app)
        .get(`/api/clearance/${clearanceB.id}`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect(adminRes.status).to.equal(200);
      expect(adminRes.body.data.id).to.equal(clearanceB.id);

      // Invalid ID -> 404
      const invalidIdRes = await request(app)
        .get('/api/clearance/not-an-id')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(invalidIdRes.status).to.equal(404);
    });

    it('enforces ownership on GET /api/clearance/my-models and ignores forged query leadId', async () => {
      const anon = await request(app).get('/api/clearance/my-models');
      expect(anon.status).to.equal(401);

      const expired = await request(app)
        .get('/api/clearance/my-models')
        .set('Authorization', `Bearer ${expiredUserToken}`);
      expect(expired.status).to.equal(401);

      const invalidTok = await request(app)
        .get('/api/clearance/my-models')
        .set('Authorization', 'Bearer LT_invalid_token_value');
      expect(invalidTok.status).to.equal(401);

      // Lead A with forged ?leadId=leadB.id still only sees Lead A's models
      const forgedQueryRes = await request(app)
        .get(`/api/clearance/my-models?leadId=${leadB.id}`)
        .set('Authorization', `Bearer ${leadA.lead_token}`);
      expect(forgedQueryRes.status).to.equal(200);
      expect(forgedQueryRes.body.data).to.have.lengthOf(1);
      expect(forgedQueryRes.body.data[0].id).to.equal(clearanceA.id);
      expect(forgedQueryRes.body.data[0].LeadId).to.equal(leadA.id);

      // Admin can inspect all models or filter by leadId
      const adminAllRes = await request(app)
        .get('/api/clearance/my-models')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(adminAllRes.status).to.equal(200);
      expect(adminAllRes.body.data).to.have.lengthOf(2);
    });

    it('enforces ownership on POST /api/clearance/save and blocks forged body LeadId', async () => {
      // Anonymous with forged LeadId -> 401
      const anonForged = await request(app)
        .post('/api/clearance/save')
        .send({
          projectName: 'Forged Anon',
          modelType: 'Residential',
          configurationData: { sqYd: 150 },
          LeadId: leadA.id,
        });
      expect(anonForged.status).to.equal(401);

      // Anonymous without LeadId (public calculator draft) -> 201 with LeadId: null
      const anonDraft = await request(app)
        .post('/api/clearance/save')
        .send({
          projectName: 'Public Calculator Draft',
          modelType: 'Residential',
          configurationData: { sqYd: 150 },
        });
      expect(anonDraft.status).to.equal(201);
      expect(anonDraft.body.data.LeadId).to.equal(null);

      // Invalid/expired token -> 401
      const expiredSave = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${expiredUserToken}`)
        .send({
          projectName: 'Expired Save',
          modelType: 'Residential',
          configurationData: { sqYd: 150 },
        });
      expect(expiredSave.status).to.equal(401);

      // Lead A trying to save against Lead B's LeadId -> 403
      const crossLeadSave = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${leadA.lead_token}`)
        .send({
          projectName: 'Cross Lead Forgery',
          modelType: 'Residential',
          configurationData: { sqYd: 150 },
          LeadId: leadB.id,
        });
      expect(crossLeadSave.status).to.equal(403);

      // Lead A saving without LeadId derives LeadId = leadA.id automatically
      const ownSave = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${leadA.lead_token}`)
        .send({
          projectName: 'Lead A Own Save',
          modelType: 'Commercial',
          configurationData: { sqYd: 400 },
        });
      expect(ownSave.status).to.equal(201);
      expect(ownSave.body.data.LeadId).to.equal(leadA.id);

      // Admin can save for a specific LeadId
      const adminSave = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          projectName: 'Admin Assisted Save',
          modelType: 'Industrial',
          configurationData: { sqYd: 1200 },
          LeadId: leadB.id,
        });
      expect(adminSave.status).to.equal(201);
      expect(adminSave.body.data.LeadId).to.equal(leadB.id);
    });
  });

  describe('D. POST /api/pdf/sync-disk', () => {
    const tempPdfRel = 'uploads/test_sync_disk_private.pdf';
    const tempPdfAbs = path.resolve(__dirname, '..', tempPdfRel);

    afterEach(() => {
      if (fs.existsSync(tempPdfAbs)) fs.unlinkSync(tempPdfAbs);
    });

    it('rejects anonymous, expired, user JWT, and lead_token, blocks path traversal, and keeps synced PDFs private', async () => {
      const anon = await request(app).post('/api/pdf/sync-disk').send({});
      expect(anon.status).to.equal(401);

      const expired = await request(app)
        .post('/api/pdf/sync-disk')
        .set('Authorization', `Bearer ${expiredUserToken}`)
        .send({});
      expect(expired.status).to.equal(401);

      const userJwt = await request(app)
        .post('/api/pdf/sync-disk')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({});
      expect(userJwt.status).to.equal(401);

      const leadTok = await request(app)
        .post('/api/pdf/sync-disk')
        .set('Authorization', `Bearer ${leadA.lead_token}`)
        .send({});
      expect(leadTok.status).to.equal(401);

      // Path traversal / arbitrary dir rejected
      const traversalRes = await request(app)
        .post('/api/pdf/sync-disk')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ dir: '../../etc' });
      expect(traversalRes.status).to.equal(400);

      // Admin sync-disk succeeds and marks discovered PDFs is_public=false
      fs.mkdirSync(path.dirname(tempPdfAbs), { recursive: true });
      fs.writeFileSync(tempPdfAbs, '%PDF-1.4\n%%EOF');

      const adminSync = await request(app)
        .post('/api/pdf/sync-disk')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({});
      expect(adminSync.status).to.equal(200);
      expect(adminSync.body.success).to.equal(true);

      const syncedRow = await models.PdfDocument.findOne({
        where: { file_path: tempPdfRel },
      });
      expect(syncedRow).to.exist;
      expect(syncedRow.is_public).to.equal(false);
    });
  });
});
