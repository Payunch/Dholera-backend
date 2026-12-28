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
const notificationService = require('../services/notificationService');

describe('AppUser -> Lead CRM Sync, Investor Onboarding & FCM Sync', function () {
  this.timeout(15000);

  beforeEach(async () => {
    await resetDb();
  });

  afterEach(async () => {
    await waitForAsync(60);
  });

  it('accepts both snake_case and camelCase consent fields on signup and auto-creates a linked Lead', async () => {
    const { res: snakeRes } = await signupUser({
      name: 'Snake Case Investor',
      phone: '9876511111',
      email: 'snake.investor@example.com',
      acceptedTerms: undefined,
      acceptedPrivacy: undefined,
      accepted_terms: true,
      accepted_privacy: true,
      data_improvement_consent: true,
      preferred_language: 'gu',
    });

    expect(snakeRes.status).to.equal(201);
    expect(snakeRes.body.success).to.equal(true);
    expect(snakeRes.body.token).to.be.a('string');
    expect(snakeRes.body.lead_id).to.be.a('number');
    expect(snakeRes.body.lead_token).to.match(/^LT_/);
    expect(snakeRes.body.user.lead_id).to.equal(snakeRes.body.lead_id);
    expect(snakeRes.body.user.lead_token).to.equal(snakeRes.body.lead_token);

    const { res: camelRes } = await signupUser({
      name: 'Camel Case Investor',
      phone: '9876522222',
      email: 'camel.investor@example.com',
      acceptedTerms: true,
      acceptedPrivacy: true,
    });

    expect(camelRes.status).to.equal(201);
    expect(camelRes.body.lead_id).to.be.a('number');
    expect(camelRes.body.lead_token).to.match(/^LT_/);

    // Immediately queryable via admin /api/leads
    const { accessToken } = await getAdminTokens();
    const leadsRes = await request(app)
      .get('/api/leads')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(leadsRes.status).to.equal(200);
    expect(leadsRes.body.total).to.equal(2);

    const snakeLead = leadsRes.body.data.find((l) => l.phone === '9876511111');
    expect(snakeLead).to.exist;
    expect(snakeLead.user_id).to.equal(snakeRes.body.user.id);
    expect(snakeLead.verified).to.equal(true);
    expect(snakeLead.preferred_language).to.equal('gu');
  });

  it('links pre-existing Lead by phone variants (+91/91/0/10-digit) or email without duplicates and preserves CRM status & notes', async () => {
    const existingByPhone = await models.Lead.create({
      name: 'Verified Visitor',
      phone: '+919876533333',
      email: null,
      status: 'Contacted',
      notes: 'Called once, wants TP2 plot',
      source: 'TP Map Download',
      lead_token: 'LT_existing_phone_token',
      score: 65,
    });

    const existingByEmail = await models.Lead.create({
      name: 'Email Lead',
      phone: '9876544440',
      email: 'existing.email@example.com',
      status: 'Converted',
      notes: 'Purchased plot A-12',
      source: 'Site Visit',
      lead_token: 'LT_existing_email_token',
      score: 90,
    });

    const { res: phoneSignup } = await signupUser({
      name: 'Aarav Patel',
      phone: '9876533333',
      email: 'aarav.patel@example.com',
    });
    expect(phoneSignup.status).to.equal(201);
    expect(phoneSignup.body.lead_id).to.equal(existingByPhone.id);
    expect(phoneSignup.body.lead_token).to.equal('LT_existing_phone_token');

    const refreshedPhoneLead = await models.Lead.findByPk(existingByPhone.id);
    expect(refreshedPhoneLead.user_id).to.equal(phoneSignup.body.user.id);
    expect(refreshedPhoneLead.status).to.equal('Contacted');
    expect(refreshedPhoneLead.notes).to.equal('Called once, wants TP2 plot');
    expect(refreshedPhoneLead.name).to.equal('Aarav Patel');
    expect(refreshedPhoneLead.email).to.equal('aarav.patel@example.com');
    expect(refreshedPhoneLead.phone).to.equal('9876533333');

    const { res: emailSignup } = await signupUser({
      name: 'Meera Shah',
      phone: '9876544441',
      email: 'Existing.Email@example.com',
    });
    expect(emailSignup.status).to.equal(201);
    expect(emailSignup.body.lead_id).to.equal(existingByEmail.id);
    expect(emailSignup.body.lead_token).to.equal('LT_existing_email_token');

    const refreshedEmailLead = await models.Lead.findByPk(existingByEmail.id);
    expect(refreshedEmailLead.user_id).to.equal(emailSignup.body.user.id);
    expect(refreshedEmailLead.status).to.equal('Converted');
    expect(refreshedEmailLead.notes).to.equal('Purchased plot A-12');

    // No duplicate leads created
    const totalLeads = await models.Lead.count();
    expect(totalLeads).to.equal(2);
  });

  it('handles concurrent identical signups cleanly with 201 + 409 Conflict and zero duplicate Leads', async () => {
    const payload = {
      name: 'Concurrent Investor',
      phone: '9876555555',
      email: 'concurrent@example.com',
      password: 'Dholera@2026',
      acceptedTerms: true,
      acceptedPrivacy: true,
    };

    const [resA, resB] = await Promise.all([
      request(app).post('/api/user-auth/signup').send(payload),
      request(app).post('/api/user-auth/signup').send(payload),
    ]);

    const statuses = [resA.status, resB.status].sort((a, b) => a - b);
    expect(statuses).to.deep.equal([201, 409]);

    const userCount = await models.AppUser.count({ where: { email: 'concurrent@example.com' } });
    const leadCount = await models.Lead.count({ where: { phone: '9876555555' } });
    expect(userCount).to.equal(1);
    expect(leadCount).to.equal(1);
  });

  it('links POST /api/leads to a matching AppUser and preserves Lead with user_id=null on DELETE /api/user-auth/me', async () => {
    const { res: signupRes } = await signupUser({
      name: 'Delete Safety Investor',
      phone: '9876566666',
      email: 'delete.safety@example.com',
    });
    expect(signupRes.status).to.equal(201);
    const userId = signupRes.body.user.id;
    const userToken = signupRes.body.token;
    const leadId = signupRes.body.lead_id;

    // Submit a lead inquiry for a different matching AppUser via POST /api/leads
    const { res: secondSignup } = await signupUser({
      name: 'Second Investor',
      phone: '9876577777',
      email: 'second@example.com',
    });
    expect(secondSignup.status).to.equal(201);

    // Clear user_id on second lead to verify POST /api/leads re-links matching AppUser
    await models.Lead.destroy({ where: { id: secondSignup.body.lead_id } });
    const createLeadRes = await request(app)
      .post('/api/leads')
      .send({
        name: 'Second Investor',
        phone: '+919876577777',
        email: 'second@example.com',
        source: 'Site Visit',
      });
    expect(createLeadRes.status).to.equal(201);
    expect(createLeadRes.body.user_id).to.equal(secondSignup.body.user.id);

    // Delete first user account
    const delRes = await request(app)
      .delete('/api/user-auth/me')
      .set('Authorization', `Bearer ${userToken}`);
    expect(delRes.status).to.equal(200);
    expect(delRes.body.success).to.equal(true);

    const deletedUser = await models.AppUser.findByPk(userId);
    expect(deletedUser).to.equal(null);

    const preservedLead = await models.Lead.findByPk(leadId);
    expect(preservedLead).to.exist;
    expect(preservedLead.user_id).to.equal(null);
    expect(preservedLead.phone).to.equal('9876566666');
  });

  it('supports GET/PUT /api/user-auth/onboarding and unified FCM token sync across AppUser, Lead, and Admin', async () => {
    const { res: signupRes } = await signupUser({
      name: 'Onboarding Investor',
      phone: '9876588888',
      email: 'onboarding@example.com',
    });
    expect(signupRes.status).to.equal(201);
    const userToken = signupRes.body.token;
    const leadToken = signupRes.body.lead_token;
    const userId = signupRes.body.user.id;
    const leadId = signupRes.body.lead_id;

    // Unauthenticated rejected
    const unauth = await request(app).get('/api/user-auth/onboarding');
    expect(unauth.status).to.equal(401);

    // Save onboarding preferences
    const putRes = await request(app)
      .put('/api/user-auth/onboarding')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        goal: 'Residential Plot',
        budgetRange: '25L-50L',
        preferredTp: 'TP2',
        horizon: '3-5 years',
        siteVisitInterest: true,
        preferred_language: 'hi',
        preferred_theme: 'dark',
        completed: true,
      });
    expect(putRes.status).to.equal(200);
    expect(putRes.body.success).to.equal(true);
    expect(putRes.body.onboarding.preferences.preferredTp).to.equal('TP2');
    expect(putRes.body.onboarding.checklist.preferencesCompleted).to.equal(true);

    const getRes = await request(app)
      .get('/api/user-auth/onboarding')
      .set('Authorization', `Bearer ${userToken}`);
    expect(getRes.status).to.equal(200);
    expect(getRes.body.onboarding.preferences.goal).to.equal('Residential Plot');
    expect(getRes.body.onboarding.completedAt).to.be.a('string');

    // Verify mirrored to Lead
    const linkedLead = await models.Lead.findByPk(leadId);
    expect(linkedLead.preferred_language).to.equal('hi');
    expect(linkedLead.preferred_theme).to.equal('dark');
    expect(linkedLead.investor_preferences).to.include('TP2');

    // FCM token sync with AppUser JWT -> updates both AppUser & Lead
    const fcmUserRes = await request(app)
      .post('/api/preferences/fcm-token')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ fcmToken: 'fcm-token-user-123' });
    expect(fcmUserRes.status).to.equal(200);
    expect(fcmUserRes.body.success).to.equal(true);

    expect((await models.AppUser.findByPk(userId)).fcm_token).to.equal('fcm-token-user-123');
    expect((await models.Lead.findByPk(leadId)).fcm_token).to.equal('fcm-token-user-123');

    // FCM token sync with lead_token -> updates both Lead & AppUser
    const fcmLeadRes = await request(app)
      .post('/api/preferences/fcm-token')
      .set('x-lead-token', leadToken)
      .send({ fcmToken: 'fcm-token-lead-456' });
    expect(fcmLeadRes.status).to.equal(200);
    expect((await models.AppUser.findByPk(userId)).fcm_token).to.equal('fcm-token-lead-456');
    expect((await models.Lead.findByPk(leadId)).fcm_token).to.equal('fcm-token-lead-456');

    // Preferences GET/POST with AppUser JWT
    const prefGet = await request(app)
      .get('/api/preferences/user')
      .set('Authorization', `Bearer ${userToken}`);
    expect(prefGet.status).to.equal(200);
    expect(prefGet.body.language).to.equal('hi');

    // FCM token sync with Admin JWT -> returns 200 without 404
    const { accessToken } = await getAdminTokens();
    const fcmAdminRes = await request(app)
      .post('/api/preferences/fcm-token')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ fcmToken: 'fcm-token-admin-789' });
    expect(fcmAdminRes.status).to.equal(200);
    expect(fcmAdminRes.body.success).to.equal(true);

    // notificationService.sendDirectNotification returns structured failure when unconfigured
    const directRes = await notificationService.sendDirectNotification('some-token', 'Title', 'Body');
    expect(directRes).to.be.an('object');
    expect(directRes.success).to.equal(false);
    expect(directRes.reason).to.be.a('string').and.not.be.empty;
  });
});
