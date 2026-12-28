const { expect } = require('chai');
const {
  app,
  request,
  models,
  resetDb,
  waitForAsync,
  getAdminTokens,
} = require('./helpers/testApp');
const { evaluateBlogSeo } = require('../services/blogSeoScorer');
const notificationService = require('../services/notificationService');
const leadNotifications = require('../services/leadNotifications');
const emailMarketingService = require('../services/emailMarketingService');
const { runImport } = require('../scripts/import_static_projects_unverified');

function makeLongArticle(extraHtml = '', wordCountTarget = 1050) {
  const sentence =
    'Dholera Special Investment Region infrastructure development across Town Planning Schemes supports industrial logistics and residential planning. ';
  const count = Math.ceil(wordCountTarget / 15);
  const body = Array.from({ length: count }, () => sentence.trim()).join(' ');
  return `
    <p class="lead">Dholera TP1 plot prices and legal verification guide for investors.</p>
    <h2>Dholera TP1 Infrastructure Overview</h2>
    <p>${body}</p>
    <p>Explore <a href="/tp-maps">TP Maps</a> and <a href="/projects">Verified Projects</a> alongside <a href="https://dholera.gujarat.gov.in" rel="noopener noreferrer">Dholera SIR</a>.</p>
    ${extraHtml}
    <h2>Frequently Asked Questions</h2>
    <h3>What is Dholera TP1?</h3>
    <p>TP1 is the primary activation zone in Dholera SIR.</p>
    <h3>How do buyers verify Collector NA status?</h3>
    <p>Verify Collector NA, Form-F, and 7/12 extracts before purchase.</p>
    <h3>Are site visits available?</h3>
    <p>Guided site visits are available from Ahmedabad.</p>
  `;
}

describe('Phase 2.1 Publishing Gate & Conversion Regression Tests', function () {
  this.timeout(15000);

  beforeEach(async () => {
    await resetDb();
  });

  afterEach(async () => {
    await waitForAsync(60);
  });

  describe('Publishing Gate (blogSeoScorer)', () => {
    it('blocks an article with unsupported numerical claims when sourceRegister is missing or unverified', () => {
      const content = makeLongArticle('<p>The expressway project costs ₹20,667 crore and solar capacity exceeds 300 MW.</p>');
      const resNoSources = evaluateBlogSeo({
        title: 'Dholera TP1 Plot Prices & Infrastructure',
        seoTitle: 'Dholera TP1 Plot Prices & Infrastructure Guide 2026',
        seoDescription: 'Verify Dholera TP1 plot prices, Collector NA status, and infrastructure progress with official records before buying.',
        focusKeyword: 'dholera tp1 plot prices',
        slug: 'dholera-tp1-plot-prices-guide',
        imageUrl: 'https://example.com/cover.jpg',
        imageAltText: 'Dholera TP1 plot prices map',
        tags: 'dholera, tp1, plots, na',
        author: 'Naresh Gohel',
        publishedAt: '2026-12-28',
        content,
        sourceRegister: [],
      });

      expect(resNoSources.qualityDecision.status).to.equal('block');
      expect(resNoSources.qualityDecision.blockers.map((b) => b.code)).to.include('missing_source_register');

      const resUnverified = evaluateBlogSeo({
        title: 'Dholera TP1 Plot Prices & Infrastructure',
        seoTitle: 'Dholera TP1 Plot Prices & Infrastructure Guide 2026',
        seoDescription: 'Verify Dholera TP1 plot prices, Collector NA status, and infrastructure progress with official records before buying.',
        focusKeyword: 'dholera tp1 plot prices',
        slug: 'dholera-tp1-plot-prices-guide',
        imageUrl: 'https://example.com/cover.jpg',
        imageAltText: 'Dholera TP1 plot prices map',
        tags: 'dholera, tp1, plots, na',
        author: 'Naresh Gohel',
        publishedAt: '2026-12-28',
        content,
        sourceRegister: [
          {
            claim: 'Expressway cost ₹20,667 crore',
            sourceName: 'Unverified Blog',
            sourceUrl: 'https://example.com/source',
            publishedDate: '2026-12-01',
            status: 'unverified',
          },
        ],
      });

      expect(resUnverified.qualityDecision.status).to.equal('block');
      expect(resUnverified.qualityDecision.blockers.map((b) => b.code)).to.include('unverified_source_claim');
    });

    it('blocks incomplete translations (translationBlocked: true) while keeping the English article eligible', () => {
      const content = makeLongArticle();
      const res = evaluateBlogSeo({
        title: 'Dholera TP1 Plot Prices Guide',
        seoTitle: 'Dholera TP1 Plot Prices & Collector NA Guide 2026',
        seoDescription: 'Verify Dholera TP1 plot prices, Collector NA status, and infrastructure progress with official records before buying.',
        focusKeyword: 'dholera tp1 plot prices',
        slug: 'dholera-tp1-plot-prices-guide',
        imageUrl: 'https://example.com/cover.jpg',
        imageAltText: 'Dholera TP1 plot prices map',
        tags: 'dholera, tp1, plots, na',
        author: 'Naresh Gohel',
        publishedAt: '2026-12-28',
        content,
        content_gu: '<p>ધોલેરા ટીપી૧ પ્લોટ ભાવ ટૂંકો સારાંશ.</p>',
        content_hi: '<p>धोलेरा टीपी1 प्लॉट कीमत संक्षिप्त जानकारी।</p>',
        sourceRegister: [],
      });

      expect(res.qualityDecision.translationBlocked).to.equal(true);
      expect(res.qualityDecision.translationIssues.map((i) => i.lang)).to.deep.equal(['gu', 'hi']);
      // English article is flagged for review, NOT blocked
      expect(res.qualityDecision.status).to.equal('review');
    });

    it('blocks misleading AI/conceptual image captions that claim to be actual site photos', () => {
      const content = makeLongArticle(`
        <figure>
          <img src="/uploads/dholera_news_conceptual_1.jpg" alt="Dholera rapid rail conceptual" />
          <figcaption>Actual site photo of the operational rapid rail corridor in Dholera.</figcaption>
        </figure>
      `);
      const res = evaluateBlogSeo({
        title: 'Dholera TP1 Plot Prices Guide',
        seoTitle: 'Dholera TP1 Plot Prices & Collector NA Guide 2026',
        seoDescription: 'Verify Dholera TP1 plot prices, Collector NA status, and infrastructure progress with official records before buying.',
        focusKeyword: 'dholera tp1 plot prices',
        slug: 'dholera-tp1-plot-prices-guide',
        imageUrl: 'https://example.com/cover.jpg',
        imageAltText: 'Dholera TP1 plot prices map',
        tags: 'dholera, tp1, plots, na',
        author: 'Naresh Gohel',
        publishedAt: '2026-12-28',
        content,
        sourceRegister: [],
      });

      expect(res.qualityDecision.status).to.equal('block');
      expect(res.qualityDecision.blockers.map((b) => b.code)).to.include('misleading_image_caption');
    });

    it('validates sourceRegister structure without claiming remote URL content verification', () => {
      const content = makeLongArticle('<p>Dholera Airport construction reached 80% milestone.</p>');
      const res = evaluateBlogSeo({
        title: 'Dholera Airport Construction Update',
        seoTitle: 'Dholera Airport Construction Update & Plot Guide 2026',
        seoDescription: 'Review Dholera Airport construction progress, verified PIB milestones, and nearby TP plot due diligence steps.',
        focusKeyword: 'dholera airport construction',
        slug: 'dholera-airport-construction-guide',
        imageUrl: 'https://example.com/cover.jpg',
        imageAltText: 'Dholera airport construction map',
        tags: 'dholera, airport, infrastructure, navagam',
        author: 'Naresh Gohel',
        publishedAt: '2026-12-28',
        content,
        sourceRegister: [
          {
            claim: 'Dholera Airport 80% overall construction',
            sourceName: 'Press Information Bureau',
            sourceUrl: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2284609',
            publishedDate: '2026-07-14',
            verifiedAt: '2026-12-28',
            status: 'verified',
          },
        ],
      });

      // Structural validation passes synchronously without making external HTTP calls
      expect(res.qualityDecision.sourceVerifiedCount).to.equal(1);
      expect(res.qualityDecision.blockers).to.have.lengthOf(0);
    });

    it('warns on >6 exact date-keyword repetitions without blocking an otherwise valid English article', () => {
      const repeated = Array.from({ length: 8 }, () => 'dholera news 28 december 2026').join(' ');
      const content = makeLongArticle(`<p>${repeated}</p>`);
      const res = evaluateBlogSeo({
        title: 'Dholera News 28 December 2026 Update',
        seoTitle: 'Dholera News 28 December 2026: Infrastructure & Plots',
        seoDescription: 'Read Dholera News 28 December 2026 for verified infrastructure updates, TP1-TP2 rates, and buyer due diligence.',
        focusKeyword: 'dholera news 28 december 2026',
        slug: 'dholera-news-28-december-2026-update',
        imageUrl: 'https://example.com/cover.jpg',
        imageAltText: 'dholera news 28 december 2026 overview',
        tags: 'dholera, news, tp1, tp2',
        author: 'Naresh Gohel',
        publishedAt: '2026-12-28',
        content,
        sourceRegister: [],
      });

      expect(res.qualityDecision.status).to.equal('review');
      expect(res.qualityDecision.blockers).to.have.lengthOf(0);
      expect(res.qualityDecision.warnings.map((w) => w.code)).to.include('date_keyword_repetition');
    });
  });

  describe('Lead Enquiry & Verified Projects Regression', () => {
    it('rejects blog_inline_enquiry when consentAccepted is missing or false', async () => {
      const res = await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Test Buyer',
          phone: '9876543211',
          source: 'blog_inline_enquiry',
          preferredZone: 'TP1',
          budget: '₹10L–₹20L',
          plotSize: '100–200 Sq.Yd',
          blogSlug: 'dholera-tp1-plot-prices',
          consentAccepted: false,
        });

      expect(res.status).to.equal(400);
      expect(res.body.error).to.match(/consent|privacy/i);
    });

    it('rejects invalid Indian mobile numbers on /api/leads/onboard', async () => {
      const res = await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Invalid Phone Buyer',
          phone: '1234567890',
          source: 'blog_inline_enquiry',
          consentAccepted: true,
        });

      expect(res.status).to.equal(400);
    });

    it('appends returning enquiry notes without removing previous notes and updates latest investor_preferences', async () => {
      const firstRes = await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Returning Buyer',
          phone: '9876543212',
          source: 'blog_inline_enquiry',
          preferredZone: 'TP1',
          budget: '₹10L–₹20L',
          plotSize: '100–200 Sq.Yd',
          blogSlug: 'first-blog-slug',
          consentAccepted: true,
        });

      expect(firstRes.status).to.equal(200);
      expect(firstRes.body.success).to.equal(true);

      const secondRes = await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Returning Buyer',
          phone: '+91 9876543212',
          source: 'blog_inline_enquiry',
          preferredZone: 'TP2',
          budget: '₹20L–₹40L',
          plotSize: '200–500 Sq.Yd',
          blogSlug: 'second-blog-slug',
          projectId: 42,
          consentAccepted: true,
        });

      expect(secondRes.status).to.equal(200);
      expect(secondRes.body.success).to.equal(true);

      const { accessToken } = await getAdminTokens();
      const leadsRes = await request(app)
        .get('/api/leads')
        .set('Authorization', `Bearer ${accessToken}`);

      expect(leadsRes.status).to.equal(200);
      const leadList = Array.isArray(leadsRes.body) ? leadsRes.body : (leadsRes.body.data || []);
      const lead = leadList.find((l) => l.phone === '9876543212');
      expect(lead).to.exist;
      expect(lead.notes).to.include('first-blog-slug');
      expect(lead.notes).to.include('second-blog-slug');
      expect(lead.notes).to.include('Zone: TP1');
      expect(lead.notes).to.include('Zone: TP2');

      const prefs = JSON.parse(lead.investor_preferences);
      expect(prefs.blogSlug).to.equal('second-blog-slug');
      expect(prefs.preferredZone).to.equal('TP2');
      expect(prefs.budget).to.equal('₹20L–₹40L');
      expect(prefs.projectId).to.equal('42');
    });

    it('excludes unverified properties from /api/content/projects?verifiedOnly=true and returns [] when none are verified', async () => {
      await models.Project.create({
        slug: 'unverified-sample-plot',
        name: 'Unverified Sample Plot',
        category: 'Residential',
        taglineKey: 'tag',
        descKey: 'desc',
        verificationStatus: 'unverified',
      });

      const emptyRes = await request(app).get('/api/content/projects?verifiedOnly=true');
      expect(emptyRes.status).to.equal(200);
      expect(emptyRes.body).to.deep.equal([]);

      await models.Project.create({
        slug: 'verified-tp1-plot',
        name: 'Verified TP1 Residency',
        category: 'Residential',
        taglineKey: 'tag',
        descKey: 'desc',
        tpZone: 'TP1',
        location: 'Dholera TP1',
        priceMin: 1200000,
        priceMax: 1800000,
        plotSizes: '150-300 Sq.Yd',
        naStatus: 'Collector NA',
        formFStatus: 'Final Plot Approved',
        reraStatus: 'Registered',
        verificationStatus: 'verified',
        lastVerifiedAt: new Date(),
        lastPriceUpdatedAt: new Date(),
      });

      const verifiedRes = await request(app).get('/api/content/projects?verifiedOnly=true');
      expect(verifiedRes.status).to.equal(200);
      expect(verifiedRes.body).to.have.lengthOf(1);
      expect(verifiedRes.body[0].slug).to.equal('verified-tp1-plot');
    });

    it('requires consent for project_detail_enquiry and records projectSlug, plotCategory, and projectId while preserving prior notes', async () => {
      const noConsentRes = await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Project Buyer',
          phone: '9876543217',
          source: 'project_detail_enquiry',
          projectSlug: 'mangalam-aero-vista',
          plotCategory: 'Boutique',
          consentAccepted: false,
        });
      expect(noConsentRes.status).to.equal(400);

      // First submit a blog enquiry
      await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Project Buyer',
          phone: '9876543217',
          source: 'blog_inline_enquiry',
          blogSlug: 'dholera-tp1-plot-prices',
          consentAccepted: true,
        });

      // Then submit a project_detail_enquiry from the same phone
      const projRes = await request(app)
        .post('/api/leads/onboard')
        .send({
          name: 'Project Buyer',
          phone: '9876543217',
          source: 'project_detail_enquiry',
          projectId: 5,
          projectSlug: 'mangalam-aero-vista',
          plotCategory: 'Signature',
          budget: '₹20L–₹40L',
          consentAccepted: true,
        });
      expect(projRes.status).to.equal(200);

      const { accessToken } = await getAdminTokens();
      const leadsRes = await request(app)
        .get('/api/leads')
        .set('Authorization', `Bearer ${accessToken}`);
      const leadList = Array.isArray(leadsRes.body) ? leadsRes.body : (leadsRes.body.data || []);
      const lead = leadList.find((l) => l.phone === '9876543217');
      expect(lead).to.exist;
      expect(lead.source).to.equal('project_detail_enquiry');
      expect(lead.notes).to.include('dholera-tp1-plot-prices');
      expect(lead.notes).to.include('Project: mangalam-aero-vista');
      expect(lead.notes).to.include('Category: Signature');

      const prefs = JSON.parse(lead.investor_preferences);
      expect(prefs.projectSlug).to.equal('mangalam-aero-vista');
      expect(prefs.plotCategory).to.equal('Signature');
      expect(prefs.projectId).to.equal('5');
    });

    it('imports static projects as unverified so verifiedOnly=true remains empty until approved', async () => {
      await runImport();
      const allRes = await request(app).get('/api/content/projects');
      expect(allRes.status).to.equal(200);
      expect(allRes.body).to.have.lengthOf(4);
      expect(allRes.body.every((p) => p.verificationStatus === 'unverified')).to.equal(true);

      const verifiedRes = await request(app).get('/api/content/projects?verifiedOnly=true');
      expect(verifiedRes.status).to.equal(200);
      expect(verifiedRes.body).to.deep.equal([]);

      // Rerunning migration after one project is verified must not duplicate or reset it
      await models.Project.update(
        { verificationStatus: 'verified', lastVerifiedAt: new Date() },
        { where: { slug: 'dholera-tp2-smart-residency' } }
      );
      await runImport();
      const afterSecondRun = await request(app).get('/api/content/projects');
      expect(afterSecondRun.body).to.have.lengthOf(4);
      const verifiedItem = afterSecondRun.body.find((p) => p.slug === 'dholera-tp2-smart-residency');
      expect(verifiedItem.verificationStatus).to.equal('verified');
    });

    it('skips admin notification only when server-side LEAD_TEST_MODE + LEAD_TEST_PHONE + [TEST] prefix all match, and ignores public testMode flags', async () => {
      const originalSendAdmin = notificationService.sendAdminNotification;
      const savedTestMode = process.env.LEAD_TEST_MODE;
      const savedTestPhone = process.env.LEAD_TEST_PHONE;
      let adminNotifyCalls = 0;

      notificationService.sendAdminNotification = async () => {
        adminNotifyCalls += 1;
        return { success: true };
      };

      try {
        // 1. Public request body testMode=true must NOT bypass notifications when env is off
        delete process.env.LEAD_TEST_MODE;
        delete process.env.LEAD_TEST_PHONE;

        const nonTestRes = await request(app)
          .post('/api/leads/onboard')
          .send({
            name: '[TEST] Public Flag Attempt',
            phone: '9876543213',
            source: 'blog_inline_enquiry',
            blogSlug: 'test-blog',
            consentAccepted: true,
            testMode: true,
          });
        expect(nonTestRes.status).to.equal(200);
        await waitForAsync(80);
        expect(adminNotifyCalls).to.equal(1);

        // 2. Server-side LEAD_TEST_MODE=true + matching LEAD_TEST_PHONE + [TEST] prefix skips admin notification
        process.env.LEAD_TEST_MODE = 'true';
        process.env.LEAD_TEST_PHONE = '9876543214';

        const testRes = await request(app)
          .post('/api/leads/onboard')
          .send({
            name: '[TEST] Controlled Smoke Buyer',
            phone: '9876543214',
            source: 'blog_inline_enquiry',
            preferredZone: 'TP1',
            budget: '₹10L–₹20L',
            plotSize: '100–200 Sq.Yd',
            blogSlug: 'dholera-tp1-plot-prices',
            consentAccepted: true,
          });
        expect(testRes.status).to.equal(200);
        await waitForAsync(80);
        expect(adminNotifyCalls).to.equal(1);

        const { accessToken } = await getAdminTokens();
        const leadsRes = await request(app)
          .get('/api/leads')
          .set('Authorization', `Bearer ${accessToken}`);
        const leadList = Array.isArray(leadsRes.body) ? leadsRes.body : (leadsRes.body.data || []);
        const testLead = leadList.find((l) => l.phone === '9876543214');
        expect(testLead).to.exist;
        expect(testLead.source).to.equal('blog_inline_enquiry_test');
        expect(testLead.notes).to.include('[TEST RECORD]');
        expect(JSON.parse(testLead.investor_preferences).isTest).to.equal(true);

        // 3. Test submission must refuse (409) if LEAD_TEST_PHONE matches an existing real customer lead
        await models.Lead.create({
          name: 'Real Customer',
          phone: '9876543215',
          source: 'Website',
          verified: true,
        });
        process.env.LEAD_TEST_PHONE = '9876543215';
        const overwriteAttempt = await request(app)
          .post('/api/leads/onboard')
          .send({
            name: '[TEST] Overwrite Guard',
            phone: '9876543215',
            source: 'blog_inline_enquiry',
            blogSlug: 'dholera-tp1-plot-prices',
            consentAccepted: true,
          });
        expect(overwriteAttempt.status).to.equal(409);

        // 4. Downstream CRM follow-up & email campaign services must exclude _test / isTest leads
        const highInterestRes = await leadNotifications.maybeNotifyHighInterestLead(testLead);
        expect(highInterestRes.notified).to.equal(false);
        expect(highInterestRes.reason).to.equal('test_lead_excluded');

        const welcomeRes = await leadNotifications.maybeSendWelcomeMessage(testLead);
        expect(welcomeRes.sent).to.equal(false);
        expect(welcomeRes.reason).to.equal('test_lead_excluded');

        const followupRes = await leadNotifications.maybeSendBehavioralFollowUp({
          ...testLead,
          timeSpent: 900,
          visited_pages: JSON.stringify(['/pdf']),
        });
        expect(followupRes.sent).to.equal(false);
        expect(followupRes.reason).to.equal('test_lead_excluded');

        await models.Lead.create({
          name: '[TEST] Email Excluded',
          phone: '9876543216',
          email: 'test-excluded@example.com',
          source: 'blog_inline_enquiry_test',
          investor_preferences: JSON.stringify({ isTest: true }),
        });
        const audienceResult = await emailMarketingService.getAudienceRecipients('leads');
        expect(audienceResult.recipients.some((r) => r.email === 'test-excluded@example.com')).to.equal(false);
      } finally {
        notificationService.sendAdminNotification = originalSendAdmin;
        if (savedTestMode !== undefined) process.env.LEAD_TEST_MODE = savedTestMode;
        else delete process.env.LEAD_TEST_MODE;
        if (savedTestPhone !== undefined) process.env.LEAD_TEST_PHONE = savedTestPhone;
        else delete process.env.LEAD_TEST_PHONE;
      }
    });

    it('enforces strong passwords on signup, preserves legacy 4-digit PIN login compatibility, and provides sanitized DPDP/GDPR data export', async () => {
      const bcrypt = require('bcrypt');

      // 1. Weak / 4-digit PIN signup must be rejected (400)
      const weakRes = await request(app)
        .post('/api/user-auth/signup')
        .send({
          name: 'Weak Pass User',
          phone: '9876543288',
          email: 'weak.user@example.com',
          password: '1234',
          acceptedTerms: true,
          acceptedPrivacy: true,
        });
      expect(weakRes.status).to.equal(400);

      // 2. Strong password signup succeeds (201) and export-data omits secrets
      const strongRes = await request(app)
        .post('/api/user-auth/signup')
        .send({
          name: 'Strong Pass User',
          phone: '9876543288',
          email: 'strong.user@example.com',
          password: 'DholeraUser@2026',
          acceptedTerms: true,
          acceptedPrivacy: true,
        });
      expect(strongRes.status).to.equal(201);
      expect(strongRes.body.token).to.be.a('string');

      const exportRes = await request(app)
        .get('/api/user-auth/export-data')
        .set('Authorization', `Bearer ${strongRes.body.token}`);
      expect(exportRes.status).to.equal(200);
      expect(exportRes.body.account.email).to.equal('strong.user@example.com');
      expect(exportRes.body.account).to.not.have.property('password_hash');
      expect(exportRes.body.compliance).to.include('DPDP Act 2023 (India)');

      // 3. Legacy 4-digit PIN user can still log in and receives requiresPasswordUpgrade: true
      const legacyHash = await bcrypt.hash('4321', 10);
      await models.AppUser.create({
        name: 'Legacy PIN User',
        phone: '9876543289',
        email: 'legacy.pin@example.com',
        password_hash: legacyHash,
        accepted_terms_at: new Date(),
        accepted_privacy_at: new Date(),
      });
      const legacyLogin = await request(app)
        .post('/api/user-auth/login')
        .send({ identifier: 'legacy.pin@example.com', password: '4321' });
      expect(legacyLogin.status).to.equal(200);
      expect(legacyLogin.body.requiresPasswordUpgrade).to.equal(true);
    });
  });
});
