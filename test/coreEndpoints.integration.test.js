const { expect } = require('chai');
const {
  app,
  request,
  models,
  resetDb,
  waitForAsync,
  getAdminTokens,
} = require('./helpers/testApp');

describe('Core Backend Endpoints Integration (Leads & Updates/Blogs)', function () {
  this.timeout(15000);

  beforeEach(async () => {
    await resetDb();
  });

  afterEach(async () => {
    await waitForAsync(50);
  });

  it('supports leads onboard, verify-token, profile update, admin status/notes CRUD, and deletion', async () => {
    const { accessToken } = await getAdminTokens();

    const onboardRes = await request(app)
      .post('/api/leads/onboard')
      .send({
        name: 'Kiran Desai',
        phone: '9876512345',
        source: 'TP Maps',
        preferred_language: 'en',
      });
    expect(onboardRes.status).to.equal(200);
    expect(onboardRes.body.success).to.equal(true);
    expect(onboardRes.body.lead_token).to.match(/^LT_/);

    const leadToken = onboardRes.body.lead_token;

    const verifyRes = await request(app)
      .get('/api/leads/verify-token')
      .set('Authorization', `Bearer ${leadToken}`);
    expect(verifyRes.status).to.equal(200);
    expect(verifyRes.body.valid).to.equal(true);
    const leadId = verifyRes.body.lead.id;

    const patchProfile = await request(app)
      .patch('/api/leads/profile')
      .set('Authorization', `Bearer ${leadToken}`)
      .send({ name: 'Kiran R. Desai' });
    expect(patchProfile.status).to.equal(200);
    expect(patchProfile.body.lead.name).to.equal('Kiran R. Desai');

    const statusRes = await request(app)
      .put(`/api/leads/${leadId}/status`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ status: 'Follow-up' });
    expect(statusRes.status).to.equal(200);
    expect(statusRes.body.status).to.equal('Follow-up');

    const notesRes = await request(app)
      .put(`/api/leads/${leadId}/notes`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ notes: 'Interested in TP4 commercial zone' });
    expect(notesRes.status).to.equal(200);
    expect(notesRes.body.notes).to.equal('Interested in TP4 commercial zone');

    const delRes = await request(app)
      .delete(`/api/leads/${leadId}`)
      .set('Authorization', `Bearer ${accessToken}`);
    expect(delRes.status).to.equal(200);
    expect(await models.Lead.findByPk(leadId)).to.equal(null);
  });

  it('enforces draft/approval/exclusive boundaries across public and admin updates endpoints', async () => {
    const { accessToken } = await getAdminTokens();

    const publicPost = await models.Update.create({
      title: 'Dholera International Airport Progress',
      content: '<p>Runway and terminal construction update.</p>',
      category: 'Airport',
      lang: 'en',
      published: true,
      isApproved: true,
      isExclusive: false,
      publishedAt: new Date(),
    });

    const appExclusivePost = await models.Update.create({
      title: 'App Exclusive Investor Alert',
      content: '<p>App-only TP3 infrastructure memo.</p>',
      category: 'App News',
      lang: 'en',
      published: true,
      isApproved: true,
      isExclusive: true,
      publishedAt: new Date(),
    });

    const draftPost = await models.Update.create({
      title: 'Unpublished Draft Article',
      content: '<p>Draft text not ready for public.</p>',
      category: 'General',
      lang: 'en',
      published: false,
      isApproved: false,
      isExclusive: false,
      publishedAt: new Date(),
    });

    // Default web public feed excludes drafts and app-exclusive posts
    const webFeed = await request(app).get('/api/updates');
    expect(webFeed.status).to.equal(200);
    const webIds = webFeed.body.map((u) => u.id);
    expect(webIds).to.include(publicPost.id);
    expect(webIds).to.not.include(appExclusivePost.id);
    expect(webIds).to.not.include(draftPost.id);

    // App audience feed includes app-exclusive posts while still excluding drafts
    const appFeed = await request(app).get('/api/updates?audience=app');
    expect(appFeed.status).to.equal(200);
    const appIds = appFeed.body.map((u) => u.id);
    expect(appIds).to.include(publicPost.id);
    expect(appIds).to.include(appExclusivePost.id);
    expect(appIds).to.not.include(draftPost.id);

    // Admin feed includes all posts
    const adminFeed = await request(app)
      .get('/api/updates/admin/all')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(adminFeed.status).to.equal(200);
    const adminIds = adminFeed.body.map((u) => u.id);
    expect(adminIds).to.include.members([publicPost.id, appExclusivePost.id, draftPost.id]);

    // Direct draft access without all=true returns 404
    const draftDetail = await request(app).get(`/api/updates/${draftPost.id}`);
    expect(draftDetail.status).to.equal(404);
  });
});
