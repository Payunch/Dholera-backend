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
const whatsappService = require('../services/whatsapp');

describe('WhatsApp Cloud API Graceful Failure Handling', function () {
  this.timeout(15000);

  let originalFetch;
  let originalPhoneId;
  let originalAccessToken;

  beforeEach(async () => {
    await resetDb();
    originalFetch = global.fetch;
    originalPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    originalAccessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  });

  afterEach(async () => {
    global.fetch = originalFetch;
    if (originalPhoneId === undefined) delete process.env.WHATSAPP_PHONE_NUMBER_ID;
    else process.env.WHATSAPP_PHONE_NUMBER_ID = originalPhoneId;

    if (originalAccessToken === undefined) delete process.env.WHATSAPP_ACCESS_TOKEN;
    else process.env.WHATSAPP_ACCESS_TOKEN = originalAccessToken;

    await waitForAsync(60);
  });

  it('skips gracefully when credentials are missing and logs structured skipped entry', async () => {
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;
    delete process.env.WHATSAPP_ACCESS_TOKEN;

    const lead = await models.Lead.create({
      name: 'No Creds Lead',
      phone: '9876500001',
      verified: true,
      lead_token: 'LT_wa_nocreds',
    });

    const result = await whatsappService.sendWelcomeMessageOnWhatsapp({ lead });
    expect(result.sent).to.equal(false);
    expect(result.skipped).to.equal(true);
    expect(result.errorCode).to.equal('MISSING_CREDENTIALS');

    const logs = await models.WhatsAppLog.findAll({ where: { lead_id: lead.id } });
    expect(logs).to.have.lengthOf(1);
    expect(logs[0].status).to.equal('skipped');
    expect(logs[0].error_code).to.equal('MISSING_CREDENTIALS');

    const updatedLead = await models.Lead.findByPk(lead.id);
    expect(updatedLead.whatsapp_sent_count).to.equal(0);
  });

  it('catches Meta test-number restriction (131030), auth/permission errors (190/10/200), and timeouts without throwing', async () => {
    process.env.WHATSAPP_PHONE_NUMBER_ID = '100200300';
    process.env.WHATSAPP_ACCESS_TOKEN = 'test-meta-token';

    const lead = await models.Lead.create({
      name: 'Meta Error Lead',
      phone: '9876500002',
      verified: true,
      lead_token: 'LT_wa_meta_err',
    });

    // 1. Meta 131030 test-number allowed-list failure
    const mock131030 = async () => ({
      ok: false,
      status: 400,
      text: async () => JSON.stringify({
        error: {
          message: 'Recipient phone number not in allowed list',
          type: 'OAuthException',
          code: 131030,
          error_subcode: 2494015,
        },
      }),
      json: async () => ({
        error: {
          message: 'Recipient phone number not in allowed list',
          type: 'OAuthException',
          code: 131030,
          error_subcode: 2494015,
        },
      }),
    });

    const res131030 = await whatsappService.sendTemplateMessage({
      phone: lead.phone,
      templateName: 'welcome_en',
      fetchImpl: mock131030,
    });
    expect(res131030.sent).to.equal(false);
    expect(String(res131030.errorCode)).to.equal('131030');
    expect(res131030.category).to.equal('test_number_restriction');
    expect(res131030.httpStatus).to.equal(400);

    // 2. Meta 190 expired/invalid token & 10/200 permission errors
    for (const [code, httpStatus] of [[190, 401], [10, 403], [200, 403]]) {
      const mockAuthErr = async () => ({
        ok: false,
        status: httpStatus,
        text: async () => JSON.stringify({
          error: {
            message: `Meta auth/permission error ${code}`,
            type: 'OAuthException',
            code,
          },
        }),
        json: async () => ({
          error: {
            message: `Meta auth/permission error ${code}`,
            type: 'OAuthException',
            code,
          },
        }),
      });

      const resAuth = await whatsappService.sendTemplateMessage({
        phone: lead.phone,
        templateName: 'welcome_en',
        fetchImpl: mockAuthErr,
      });
      expect(resAuth.sent).to.equal(false);
      expect(String(resAuth.errorCode)).to.equal(String(code));
      expect(resAuth.category).to.equal('permission_or_auth');
    }

    // 3. Network timeout / AbortError
    const mockTimeout = async () => {
      const err = new Error('The operation was aborted due to timeout');
      err.name = 'AbortError';
      throw err;
    };
    const resTimeout = await whatsappService.sendTemplateMessage({
      phone: lead.phone,
      templateName: 'welcome_en',
      fetchImpl: mockTimeout,
    });
    expect(resTimeout.sent).to.equal(false);
    expect(resTimeout.errorCode).to.equal('TIMEOUT');
    expect(resTimeout.category).to.equal('network_or_timeout');
  });

  it('logs sendLeadAlertOnWhatsapp failures even when lead.id is null without SQLITE_CONSTRAINT errors', async () => {
    process.env.WHATSAPP_PHONE_NUMBER_ID = '100200300';
    process.env.WHATSAPP_ACCESS_TOKEN = 'test-meta-token';

    global.fetch = async () => ({
      ok: false,
      status: 403,
      text: async () => JSON.stringify({
        error: { message: 'Missing whatsapp_business_messaging permission', code: 10 },
      }),
      json: async () => ({
        error: { message: 'Missing whatsapp_business_messaging permission', code: 10 },
      }),
    });

    const alertResult = await whatsappService.sendLeadAlertOnWhatsapp({
      phone: '9876599999',
      lead: { name: 'Unsaved Lead', phone: '9876500003', preferred_language: 'en' },
    });

    expect(alertResult.sent).to.equal(false);
    expect(String(alertResult.errorCode)).to.equal('10');

    const nullLeadLogs = await models.WhatsAppLog.findAll({ where: { lead_id: null } });
    expect(nullLeadLogs.length).to.be.at.least(1);
    expect(nullLeadLogs[0].status).to.equal('failed');
    expect(String(nullLeadLogs[0].error_code)).to.equal('10');
  });

  it('keeps POST /api/whatsapp/send, GET /api/whatsapp/stats, signup, and track-returning non-blocking on Meta failure', async () => {
    process.env.WHATSAPP_PHONE_NUMBER_ID = '100200300';
    process.env.WHATSAPP_ACCESS_TOKEN = 'test-meta-token';

    global.fetch = async () => ({
      ok: false,
      status: 400,
      text: async () => JSON.stringify({
        error: {
          message: 'Recipient phone number not in allowed list',
          code: 131030,
        },
      }),
      json: async () => ({
        error: {
          message: 'Recipient phone number not in allowed list',
          code: 131030,
        },
      }),
    });

    const { accessToken } = await getAdminTokens();

    // Signup succeeds despite Meta error
    const { res: signupRes } = await signupUser({
      name: 'Resilient Signup',
      phone: '9876500004',
      email: 'resilient.signup@example.com',
    });
    expect(signupRes.status).to.equal(201);
    const leadId = signupRes.body.lead_id;
    const leadToken = signupRes.body.lead_token;

    // POST /api/whatsapp/send returns 200 with structured failure info and creates WhatsAppLog
    const sendRes = await request(app)
      .post('/api/whatsapp/send')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ leadId, templateName: 'welcome_en' });
    expect(sendRes.status).to.equal(200);
    expect(sendRes.body.sent).to.equal(false);
    expect(String(sendRes.body.errorCode)).to.equal('131030');

    const leadAfterFail = await models.Lead.findByPk(leadId);
    expect(leadAfterFail.whatsapp_sent_count).to.equal(0);

    // track-returning remains 200 even when behavioral follow-up hits Meta 131030
    await leadAfterFail.update({ timeSpent: 360, visited_pages: JSON.stringify(['/pdf/19']) });
    const trackRes = await request(app)
      .post('/api/leads/track-returning')
      .set('Authorization', `Bearer ${leadToken}`)
      .send({ page: '/pdf/19', timeSpent: 10 });
    expect(trackRes.status).to.equal(200);
    expect(trackRes.body.success).to.equal(true);
    await waitForAsync(80);

    // GET /api/whatsapp/stats includes both legacy keys and new failure/skip counters
    const statsRes = await request(app)
      .get('/api/whatsapp/stats')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(statsRes.status).to.equal(200);
    expect(statsRes.body).to.include.all.keys(
      'totalClicks',
      'leadsContacted',
      'conversionsAfterWhatsApp',
      'responseRate',
      'totalSent',
      'totalFailed',
      'totalSkipped',
      'recentFailures'
    );
    expect(statsRes.body.totalFailed).to.be.at.least(1);
    expect(statsRes.body.recentFailures).to.be.an('array').with.length.at.least(1);
  });
});
