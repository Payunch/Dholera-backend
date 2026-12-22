const { expect } = require('chai');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const Parser = require('rss-parser');

const {
  app,
  request,
  models,
  resetDb,
  waitForAsync,
  getAdminTokens,
} = require('./helpers/testApp');

const { evaluateBlogSeo } = require('../services/blogSeoScorer');
const autoBlogService = require('../services/autoBlogService');

const FRONTEND_SCORER_PATH = path.resolve(
  __dirname,
  '../../Dholera-frontend/src/features/admin/utils/seoScore.js'
);

describe('Gate 2 Challenger Regression Probes — Backend Blog SEO & Auto-Blog', function () {
  this.timeout(15000);

  let savedGeminiKey;
  let savedGeminiFreeKey;

  beforeEach(async () => {
    savedGeminiKey = process.env.GEMINI_API_KEY;
    savedGeminiFreeKey = process.env.GEMINI_API_KEY_free;
    delete process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY_free;
    await resetDb();
  });

  afterEach(async () => {
    if (savedGeminiKey !== undefined) {
      process.env.GEMINI_API_KEY = savedGeminiKey;
    } else {
      delete process.env.GEMINI_API_KEY;
    }
    if (savedGeminiFreeKey !== undefined) {
      process.env.GEMINI_API_KEY_free = savedGeminiFreeKey;
    } else {
      delete process.env.GEMINI_API_KEY_free;
    }
    await waitForAsync(50);
  });

  describe('1. Auto-Blog Concurrency, Sanitization & Policy Gates', () => {
    it('prevents concurrent checkAndRunDailySlot calls from racing past the mutex before await hasSlotRunToday', async () => {
      const origParseURL = Parser.prototype.parseURL;
      Parser.prototype.parseURL = async () => ({ items: [] });

      try {
        await Promise.all([
          autoBlogService.checkAndRunDailySlot({ trigger: 'concurrent_probe_1', forceSlot: 'morning' }),
          autoBlogService.checkAndRunDailySlot({ trigger: 'concurrent_probe_2', forceSlot: 'morning' }),
        ]);
      } finally {
        Parser.prototype.parseURL = origParseURL;
      }

      const runs = await models.AutoBlogRun.findAll({ raw: true });
      expect(runs).to.have.lengthOf(1);
    });

    it('sanitizes HTML/XSS payloads in metadata fields (title, seoTitle, seoDescription, imageAltText, tags) in prepareAndAuditAutoBlogPost', () => {
      const longFiller = Array.from({ length: 700 }, () => 'infrastructure').join(' ');
      const sourceUrl = 'https://www.dholeraplatform.com/infrastructure';

      const prepared = autoBlogService.prepareAndAuditAutoBlogPost(
        {
          title: 'Dholera Infrastructure Update 2026 <img src=x onerror=alert(1)>',
          seoTitle: 'Dholera Infrastructure 2026 <svg onload=alert(1)>',
          seoDescription:
            'Verified Dholera infrastructure progress <img src=x onerror=alert(1)> across TP1 and TP2 with utility readiness and buyer checklist for 2026.',
          imageAltText: 'Dholera Infrastructure <img src=x onerror=alert(1)>',
          tags: 'Dholera Infrastructure, <script>alert(1)</script>',
          content: `<h2>Dholera Infrastructure</h2><p>Source: <a href="${sourceUrl}">Dholera</a> and <a href="/tp-maps">TP Maps</a> ${longFiller}</p>`,
          focusKeyword: 'Dholera Infrastructure',
        },
        { sourceUrl, imageUrl: '/uploads/images/test.jpg' }
      );

      expect(prepared.rejected).to.equal(false);
      for (const field of ['title', 'seoTitle', 'seoDescription', 'imageAltText', 'tags']) {
        expect(prepared.postPayload[field], `Expected ${field} to strip HTML tags`).to.not.match(/<[a-z!/]/i);
      }
    });

    it('rejects prepareAndAuditAutoBlogPost when sourceUrl is missing even if wordCount >= 650', () => {
      const longFiller = Array.from({ length: 700 }, () => 'infrastructure').join(' ');
      const prepared = autoBlogService.prepareAndAuditAutoBlogPost(
        {
          title: 'Dholera Smart City Progress Update 2026',
          seoTitle: 'Dholera Smart City Progress Update 2026 & Guide',
          seoDescription:
            'Verified Dholera Smart City infrastructure progress across TP1 and TP2 with utility readiness and buyer checklist for 2026 investors.',
          content: `<h2>Overview</h2><p><a href="/tp-maps">tp</a> <a href="/smart-city">sc</a> ${longFiller}</p>`,
        },
        { sourceUrl: undefined }
      );

      expect(prepared.rejected).to.equal(true);
    });

    it('rejects prohibited advertising claims in translated content_hi / content_gu fields', () => {
      const longFiller = Array.from({ length: 700 }, () => 'infrastructure').join(' ');
      const sourceUrl = 'https://www.dholeraplatform.com/infrastructure';

      const prepared = autoBlogService.prepareAndAuditAutoBlogPost(
        {
          title: 'Dholera Smart City Progress Update 2026',
          seoTitle: 'Dholera Smart City Progress Update 2026 & Guide',
          seoDescription:
            'Verified Dholera Smart City infrastructure progress across TP1 and TP2 with utility readiness and buyer checklist for 2026 investors.',
          content: `<h2>Overview</h2><p><a href="${sourceUrl}">src</a> <a href="/tp-maps">tp</a> ${longFiller}</p>`,
          content_hi: '<p>Guaranteed returns and 100% profit in Dholera!</p>',
        },
        { sourceUrl }
      );

      expect(prepared.rejected).to.equal(true);
      expect(prepared.status).to.equal('safety_rejected');
    });
  });

  describe('2. Updates API Input Validation & Slug Uniqueness', () => {
    it('handles array tags (as returned by /seo-review) without crashing with HTTP 500 on POST /api/updates and PUT /api/updates/:id', async () => {
      const { accessToken } = await getAdminTokens();

      const createRes = await request(app)
        .post('/api/updates')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Tags Array Compatibility Check',
          content: '<p>Verified progress update.</p>',
          published: false,
          tags: ['Dholera SIR', 'TP1', 'Airport', 'Gujarat'],
        });

      expect(createRes.status, `Unexpected 500 on POST /api/updates: ${JSON.stringify(createRes.body)}`).to.be.oneOf([201, 400]);

      const validPost = await request(app)
        .post('/api/updates')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Update For PUT Probe',
          content: '<p>Body</p>',
          published: false,
        });
      expect(validPost.status).to.equal(201);

      const putRes = await request(app)
        .put(`/api/updates/${validPost.body.id}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          tags: ['Dholera SIR', 'TP1'],
        });

      expect(putRes.status, `Unexpected 500 on PUT /api/updates/:id: ${JSON.stringify(putRes.body)}`).to.be.oneOf([200, 400]);
    });

    it('rejects non-string object title on POST /api/updates instead of persisting "[object Object]"', async () => {
      const { accessToken } = await getAdminTokens();

      const res = await request(app)
        .post('/api/updates')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: { nested: 'obj' },
          content: '<p>Body</p>',
          published: false,
        });

      expect(res.status).to.equal(400);
    });

    it('disambiguates duplicate slugs when creating two posts with the same title', async () => {
      const { accessToken } = await getAdminTokens();

      const first = await request(app)
        .post('/api/updates')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Duplicate Slug Regression Check',
          content: '<p>First article body</p>',
          published: false,
        });
      expect(first.status).to.equal(201);

      const second = await request(app)
        .post('/api/updates')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Duplicate Slug Regression Check',
          content: '<p>Second article body</p>',
          published: false,
        });
      expect(second.status).to.equal(201);
      expect(second.body.slug).to.not.equal(first.body.slug);
    });
  });

  describe('3. 18-Rule Scorer Parity (Backend blogSeoScorer.js vs Frontend seoScore.js)', () => {
    it('maintains parity between backend evaluateBlogSeo and frontend getSeoReview on links, FAQs, punctuation slugs, and keyword fallbacks', async function () {
      if (!fs.existsSync(FRONTEND_SCORER_PATH)) {
        this.skip();
      }
      const { getSeoReview } = await import(pathToFileURL(FRONTEND_SCORER_PATH).href);

      // 1. Owned-domain query/hash links
      const linkHtml = `
        <a href="/tp-maps">Rel</a>
        <a href="https://dholeraplatform.com/blogs/x">Apex</a>
        <a href="https://www.dholeraplatform.com/blogs/x">WWW</a>
        <a href="https://dholeraplatform.com?utm=1">ApexQuery</a>
        <a href="https://dholeraplatform.com#top">ApexHash</a>
        <a href="https://sub.dholeraplatform.com/x">Subdomain</a>
      `;
      const bLinks = evaluateBlogSeo({ title: 'Test', focusKeyword: 'Test', content: linkHtml });
      const fLinks = getSeoReview({ title: 'Test', focusKeyword: 'Test', content: linkHtml });
      expect(fLinks.internalLinks, 'internalLinks parity').to.equal(bLinks.internalLinks);
      expect(fLinks.externalLinks, 'externalLinks parity').to.equal(bLinks.externalLinks);

      // 2. Punctuation-only & non-ASCII focus keywords must not falsely pass slug check via "".includes("")
      for (const kw of ['+++', 'ધોલેરા']) {
        const payload = {
          title: `${kw} Guide`,
          seoTitle: `${kw} Complete Investment & Infrastructure Guide 2026`,
          seoDescription: `Learn about ${kw} in Dholera Special Investment Region with verified maps, timelines, and buyer verification guidance.`,
          slug: 'dholera-sir-guide',
          focusKeyword: kw,
          content: `<h2>${kw} Overview</h2><p>${kw} body</p>`,
        };
        const bKw = evaluateBlogSeo(payload);
        const fKw = getSeoReview(payload);
        expect(fKw.checks[6][1], `slug check parity for ${kw}`).to.equal(bKw.checks[6].passed);
      }

      // 3. Mixed H2/H3 & inner-tag FAQ headings
      const faqHtml = `
        <h2>Is Dholera Ready?</h2><p>Yes.</p>
        <h3><strong>What</strong> is TP1?</h3><p>Activation area.</p>
        <h3>Total project area?</h3><p>920 sq km.</p>
      `;
      const bFaq = evaluateBlogSeo({ content: faqHtml, focusKeyword: 'dholera' });
      const fFaq = getSeoReview({ content: faqHtml, focusKeyword: 'dholera' });
      expect(fFaq.faqs, 'FAQ count parity').to.equal(bFaq.faqs);

      // 4. Empty focusKeyword with colon-containing title & multi-word partial match parity
      const colonPayload = {
        title: 'Dholera SIR: Ultimate Guide 2026',
        content: '<p>Dholera SIR is growing fast.</p>',
        focusKeyword: '',
        tags: '',
      };
      expect(getSeoReview(colonPayload).score, 'empty focusKeyword colon-title score parity').to.equal(
        evaluateBlogSeo(colonPayload).score
      );

      const multiWordPayload = {
        title: 'Dholera Investment Guide 2026',
        seoTitle: 'Dholera Investment Guide for Smart Investors 2026',
        seoDescription:
          'Dholera Investment Guide covers everything about smart city infrastructure in Gujarat with verified updates for buyers.',
        slug: 'dholera-investment-guide-2026',
        focusKeyword: 'Dholera Airport Plots',
        content: '<h2>Dholera Overview</h2><p>Dholera is expanding.</p>',
        imageAltText: 'Dholera map',
      };
      expect(getSeoReview(multiWordPayload).score, 'multi-word partial match score parity').to.equal(
        evaluateBlogSeo(multiWordPayload).score
      );
    });
  });
});
