const { expect } = require('chai');
const notificationService = require('../services/notificationService');
const {
  app,
  request,
  models,
  resetDb,
  getAdminTokens,
  signupUser,
} = require('./helpers/testApp');

describe('Security Hardening Phase 2 — Mass Assignment, Clearance Draft Abuse, Size Limits & security.txt', function () {
  this.timeout(15000);

  let adminToken;
  let userToken;

  beforeEach(async () => {
    await resetDb();
    const admin = await getAdminTokens();
    adminToken = admin.accessToken;

    const u = await signupUser({
      name: 'Phase Two User',
      phone: '9876500333',
      email: 'phase2@example.com',
    });
    userToken = u.res.body.token;
  });

  describe('routes/content.js — Mass Assignment Prevention', () => {
    it('rejects unexpected/internal fields on POST /api/content/projects', async () => {
      const res = await request(app)
        .post('/api/content/projects')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          id: 9999,
          slug: 'safe-project',
          name: 'Safe Project',
          category: 'Residential',
          taglineKey: 'tag_key',
          descKey: 'desc_key',
          createdAt: '2020-01-01T00:00:00.000Z',
        });

      expect(res.status).to.equal(400);
    });

    it('allows valid admin project creation, update, and deletion without mass assignment', async () => {
      const createRes = await request(app)
        .post('/api/content/projects')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          slug: 'valid-project',
          name: 'Valid Project',
          category: 'Residential',
          taglineKey: 'valid_tag',
          descKey: 'valid_desc',
        });

      expect(createRes.status).to.equal(201);
      const projectId = createRes.body.project.id;

      const badPutRes = await request(app)
        .put(`/api/content/projects/${projectId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ id: 1, name: 'Hacked' });
      expect(badPutRes.status).to.equal(400);

      const goodPutRes = await request(app)
        .put(`/api/content/projects/${projectId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Updated Project' });
      expect(goodPutRes.status).to.equal(200);
      expect(goodPutRes.body.project.name).to.equal('Updated Project');

      // Exact Flutter project_editor_page.dart PUT payload shape
      const flutterPutRes = await request(app)
        .put(`/api/content/projects/${projectId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Flutter Updated Project',
          slug: 'valid-project',
          category: 'Residential',
          taglineKey: 'valid_tag',
          descKey: 'valid_desc',
          plotSizes: '',
          offering: '',
          roadWidth: '',
          zoning: '',
          status: '',
          reraApproved: false,
          image: '',
        });
      expect(flutterPutRes.status).to.equal(200);
      expect(flutterPutRes.body.project.name).to.equal('Flutter Updated Project');

      const delRes = await request(app)
        .delete(`/api/content/projects/${projectId}`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect(delRes.status).to.equal(200);
    });

    it('rejects unexpected/internal fields on POST and PUT /api/content/tp-maps', async () => {
      const badCreate = await request(app)
        .post('/api/content/tp-maps')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          id: 888,
          tp_id: 'TP-99',
          title: 'TP 99',
          area: '100 sq km',
          focus: 'Residential',
        });
      expect(badCreate.status).to.equal(400);

      const goodCreate = await request(app)
        .post('/api/content/tp-maps')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          tp_id: 'TP-99',
          title: 'TP 99',
          area: '100 sq km',
          focus: 'Residential',
        });
      expect(goodCreate.status).to.equal(201);

      const badUpdate = await request(app)
        .put(`/api/content/tp-maps/${goodCreate.body.map.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ id: 1, title: 'Mutated' });
      expect(badUpdate.status).to.equal(400);

      // Exact Flutter tp_map_editor_page.dart PUT payload shape
      const flutterTpUpdate = await request(app)
        .put(`/api/content/tp-maps/${goodCreate.body.map.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'TP 99 Updated',
          tp_id: 'TP-99',
          area: '100 sq km',
          focus: 'Residential',
          badges: [{ text: 'NA Clear', type: 'success' }],
        });
      expect(flutterTpUpdate.status).to.equal(200);
      expect(flutterTpUpdate.body.map.title).to.equal('TP 99 Updated');
    });
  });

  describe('index.js — Endpoint Request-Size Limits & security.txt', () => {
    it('serves RFC 9116 security.txt at /.well-known/security.txt and /security.txt', async () => {
      const res1 = await request(app).get('/.well-known/security.txt');
      expect(res1.status).to.equal(200);
      expect(res1.headers['content-type']).to.include('text/plain');
      expect(res1.text).to.include('Contact: mailto:gohelnaresh7707@gmail.com');
      expect(res1.text).to.include('Policy: https://www.dholeraplatform.com/privacy-policy');
      expect(res1.text).to.include('Expires:');

      const res2 = await request(app).get('/security.txt');
      expect(res2.status).to.equal(200);
      expect(res2.text).to.equal(res1.text);
    });

    it('rejects >1MB JSON and URL-encoded payloads on standard endpoints with HTTP 413', async () => {
      const oversizedPayload = {
        modelType: '2D',
        configurationData: { blob: 'x'.repeat(1200 * 1024) },
      };

      const res = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${userToken}`)
        .send(oversizedPayload);

      expect(res.status).to.equal(413);

      const urlEncodedRes = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${userToken}`)
        .type('form')
        .send({ blob: 'x'.repeat(1200 * 1024) });

      expect(urlEncodedRes.status).to.equal(413);
    });

    it('allows >1MB and <20MB JSON payloads on designated large-payload exception routes', async () => {
      const largeContent = 'x'.repeat(1500 * 1024); // ~1.5 MB (>1MB, <20MB)
      const exceptionRoutes = [
        '/api/updates',
        '/api/content/updates',
        '/api/email-marketing',
        '/api/import',
      ];

      for (const routePath of exceptionRoutes) {
        const res = await request(app)
          .post(routePath)
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ content: largeContent });

        expect(res.status, `Expected ${routePath} not to return 413`).to.not.equal(413);
      }
    });
  });

  describe('routes/clearance.js — Draft Validation, Status Enforcement & Rate Limiting', () => {
    it('rejects configurationData exceeding 50KB', async () => {
      const res = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          projectName: 'Big Config',
          modelType: '2D',
          configurationData: { blob: 'a'.repeat(55 * 1024) },
        });

      expect(res.status).to.equal(400);
    });

    it('forces status to Draft for non-admin callers even if Approved is requested', async () => {
      const res = await request(app)
        .post('/api/clearance/save')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          projectName: 'User Draft',
          modelType: '3D',
          configurationData: { plot: 10 },
          status: 'Approved',
        });

      expect(res.status).to.equal(201);
      expect(res.body.data.status).to.equal('Draft');
    });

    it('validates PATCH /api/clearance/:id ID and payload for admin', async () => {
      const created = await models.ClearanceModel.create({
        projectName: 'Patch Target',
        modelType: '2D',
        configurationData: { a: 1 },
        status: 'Draft',
      });

      const badId = await request(app)
        .patch('/api/clearance/not-a-number')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'Approved' });
      expect(badId.status).to.equal(404);

      const badStatus = await request(app)
        .patch(`/api/clearance/${created.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'ArbitraryInvalidStatus' });
      expect(badStatus.status).to.equal(400);

      const goodPatch = await request(app)
        .patch(`/api/clearance/${created.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'Approved' });
      expect(goodPatch.status).to.equal(200);
      expect(goodPatch.body.data.status).to.equal('Approved');
    });

    it('blocks anonymous access/modification of clearance records and suppresses admin notifications on anonymous drafts', async () => {
      const myModelsAnon = await request(app).get('/api/clearance/my-models');
      expect(myModelsAnon.status).to.equal(401);

      const getAnon = await request(app).get('/api/clearance/1');
      expect(getAnon.status).to.equal(401);

      const patchAnon = await request(app).patch('/api/clearance/1').send({ status: 'Approved' });
      expect(patchAnon.status).to.equal(401);

      let notified = false;
      const originalSend = notificationService.sendAdminNotification;
      notificationService.sendAdminNotification = () => {
        notified = true;
        return Promise.resolve();
      };

      try {
        const anonSave = await request(app)
          .post('/api/clearance/save')
          .set('X-Forwarded-For', '203.0.113.88')
          .send({
            projectName: 'Anon Status Attempt',
            modelType: '2D',
            configurationData: { plot: 1 },
            status: 'Approved',
          });
        expect(anonSave.status).to.equal(201);
        expect(anonSave.body.data.status).to.equal('Draft');
        expect(anonSave.body.data.LeadId).to.equal(null);
        expect(notified).to.equal(false);
      } finally {
        notificationService.sendAdminNotification = originalSend;
      }
    });

    it('rate-limits repeated anonymous draft saves with HTTP 429', async () => {
      const statuses = [];
      for (let i = 0; i < 6; i += 1) {
        const res = await request(app)
          .post('/api/clearance/save')
          .set('X-Forwarded-For', '203.0.113.77')
          .send({
            projectName: `Anon ${i}`,
            modelType: '2D',
            configurationData: { step: i },
          });
        statuses.push(res.status);
      }

      expect(statuses.slice(0, 5).every((s) => s === 201)).to.equal(true);
      expect(statuses[5]).to.equal(429);
    });
  });
});
