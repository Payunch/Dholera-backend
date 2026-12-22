const { expect } = require('chai');
const {
  app,
  request,
  models,
  resetDb,
  waitForAsync,
  getAdminTokens,
} = require('./helpers/testApp');

const {
  evaluateBlogSeo,
  countLinks,
  extractFaqQuestions,
  normalizeFocusKeyword,
} = require('../services/blogSeoScorer');
const {
  normalizeInternalLinks,
  validateGeneratedBlog,
} = require('../services/autoBlogEditorialPolicy');
const autoBlogService = require('../services/autoBlogService');

function buildCompliantArticle({
  focusKeyword = 'dholera international airport',
  wordTarget = 1050,
  extraHtml = '',
} = {}) {
  const fillerSentence =
    `Verified infrastructure progress for ${focusKeyword} across Town Planning Schemes supports industrial manufacturing, logistics corridors, and urban utility readiness for serious long-term stakeholders evaluating Dholera Special Investment Region. `;
  const baseParagraphs = [
    `<p class="lead">The ${focusKeyword} milestone marks a pivotal logistics transition for Dholera SIR, linking expressway corridors with air cargo capacity across Gujarat.</p>`,
    `<h2>Understanding ${focusKeyword} Infrastructure Readiness</h2>`,
    `<p>Planners designed the ${focusKeyword} precinct to integrate multi-modal freight rail, clean solar power distribution, and high-capacity arterial roads without speculative claims.</p>`,
    `<p>Readers can review <a href="/tp-maps">TP1 to TP6 maps</a>, check the <a href="https://dholeraplatform.com/smart-city">smart city utility brief</a>, and compare <a href="https://www.dholeraplatform.com/investment-guide">due diligence steps</a> alongside official updates from <a href="https://dholera.gujarat.gov.in" rel="noopener noreferrer">Dholera SIR Authority</a> and <a href="https://www.aai.aero" rel="noopener noreferrer">Airports Authority of India</a>.</p>`,
    `<h2>Connectivity, Logistics, and Zoning Verification</h2>`,
  ];

  const existingText = baseParagraphs.join(' ').replace(/<[^>]*>/g, ' ').trim();
  const existingWords = existingText.split(/\s+/).filter(Boolean).length;
  const fillerPlain =
    'Verified infrastructure progress across Town Planning Schemes supports industrial manufacturing, logistics corridors, and urban utility readiness for serious long-term stakeholders evaluating Dholera Special Investment Region. ';
  const fillerWordsPerSentence = fillerPlain.trim().split(/\s+/).length;
  const neededSentences = Math.max(2, Math.ceil((wordTarget - existingWords) / fillerWordsPerSentence));
  const fillerBody = `<p>${Array.from({ length: neededSentences }, (_, idx) => (idx < 3 ? fillerSentence.trim() : fillerPlain.trim())).join(' ')}</p>`;

  const faqSection = `
    <h2>Frequently Asked Questions</h2>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <h3>What role does ${focusKeyword} play in Gujarat logistics?</h3>
      <p>It connects dedicated freight corridors and regional manufacturing clusters with domestic and international air cargo routes.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <h3>How can buyers verify plot titles near the corridor?</h3>
      <p>Always verify Collector NA status, final TP plot boundaries, and official DSIRDA zoning records before making commitments.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <h3>Does the activation area already have utility networks?</h3>
      <p>Subterranean power, potable water lines, and stormwater drainage are laid across priority activation zones.</p>
    </div>
    ${extraHtml}
  `;

  return `${baseParagraphs.join('\n')}\n${fillerBody}\n<p>{{cta_rate_sheet}}</p>\n${faqSection}`;
}

describe('Blog SEO Scorer, Auto-Blog Pipeline & Updates SEO Integration (M3)', function () {
  this.timeout(15000);

  let savedGeminiFreeKey;

  beforeEach(async () => {
    savedGeminiFreeKey = process.env.GEMINI_API_KEY_free;
    delete process.env.GEMINI_API_KEY_free;
    await resetDb();
  });

  afterEach(async () => {
    if (savedGeminiFreeKey !== undefined) {
      process.env.GEMINI_API_KEY_free = savedGeminiFreeKey;
    } else {
      delete process.env.GEMINI_API_KEY_free;
    }
    await waitForAsync(80);
  });

  describe('services/blogSeoScorer.js (evaluateBlogSeo 18-rule rubric)', () => {
    it('awards 100/100 across all 18 rules for a fully compliant blog post', () => {
      const focusKeyword = 'Dholera International Airport';
      const content = buildCompliantArticle({ focusKeyword: 'dholera international airport', wordTarget: 1060 });

      const result = evaluateBlogSeo({
        title: 'Dholera International Airport Cargo & Runway Update',
        content,
        focusKeyword,
        seoTitle: 'Dholera International Airport Cargo & Connectivity Guide', // 56 chars
        seoDescription:
          'Explore verified Dholera International Airport milestones, cargo terminal connectivity, TP scheme zoning checks, and buyer due diligence across Dholera SIR.', // 154 chars
        slug: 'dholera-international-airport-cargo-guide',
        imageUrl: '/uploads/images/dholera-airport.webp',
        imageAltText: 'Aerial view of Dholera International Airport runway construction',
        tags: 'Dholera International Airport, Dholera SIR, Gujarat Logistics, TP4 Zoning, Smart City',
      });

      expect(result.checks).to.have.lengthOf(18);
      const totalMaxPoints = result.checks.reduce((sum, c) => sum + c.maxPoints, 0);
      expect(totalMaxPoints).to.equal(100);
      expect(result.score).to.equal(100);
      expect(result.missingItems).to.deep.equal([]);
      expect(result.improvements).to.deep.equal([]);
      expect(result.wordCount).to.be.at.least(1000);
      expect(result.internalLinks).to.equal(3);
      expect(result.externalLinks).to.equal(2);
      expect(result.faqs).to.equal(3);
    });

    it('flags comma-stuffed focusKeyword, missing ALT keyword, and short word count', () => {
      const shortContent = `
        <h2>Overview</h2>
        <p>Dholera Airport progress continues steadily near Navagam with <a href="/tp-maps">TP maps</a> and <a href="/smart-city">smart city</a> corridors and <a href="https://dholera.gujarat.gov.in">DSIRDA</a>.</p>
        <h2>Zoning</h2>
        <h2>Timeline</h2>
      `;

      const result = evaluateBlogSeo({
        title: 'Dholera Airport Construction Status',
        content: shortContent,
        focusKeyword: 'Dholera Airport, Dholera SIR, Smart City',
        seoTitle: 'Dholera Airport Construction & Zoning Progress 2026',
        seoDescription:
          'Review verified Dholera Airport infrastructure progress, official TP scheme maps, and essential land verification steps for informed real estate decisions.',
        slug: 'dholera-airport-construction-status',
        imageUrl: '/uploads/images/airport.jpg',
        imageAltText: 'Runway tarmac construction site in Gujarat',
        tags: 'Dholera Airport, Dholera SIR, Infrastructure, Gujarat',
      });

      const byId = Object.fromEntries(result.checks.map((c) => [c.id, c]));
      expect(byId.single_phrase_keyword.passed).to.equal(false);
      expect(byId.single_phrase_keyword.points).to.equal(0);

      expect(byId.image_alt_keyword.passed).to.equal(false);
      expect(byId.image_alt_keyword.points).to.equal(0);

      expect(byId.word_count.passed).to.equal(false);
      expect(byId.word_count.points).to.equal(0);

      expect(result.score).to.be.lessThan(100);
      expect(result.missingItems).to.include('Focus keyword is a single phrase (no comma stuffing)');
      expect(result.missingItems).to.include('Image ALT text includes the keyword');
      expect(result.missingItems).to.include('Article has 1,000+ words');
    });

    it('classifies owned-domain https://(www.)?dholeraplatform.com links as internal rather than external', () => {
      const html = `
        <a href="/infrastructure">Relative Internal</a>
        <a href="https://dholeraplatform.com/smart-city">Apex Domain Internal</a>
        <a href="https://www.dholeraplatform.com/tp-maps">WWW Domain Internal</a>
        <a href="https://dholera.gujarat.gov.in/">Authority External</a>
        <a href="https://www.nicdc.in/dholera">NICDC External</a>
      `;
      const counts = countLinks(html);
      expect(counts.internalLinks).to.equal(3);
      expect(counts.externalLinks).to.equal(2);

      const evaluated = evaluateBlogSeo({
        title: 'Dholera Link Classification Check',
        content: `<p>Dholera link check</p>${html}`,
        focusKeyword: 'Dholera link',
      });
      expect(evaluated.internalLinks).to.equal(3);
      expect(evaluated.externalLinks).to.equal(2);
    });

    it('extracts interrogative and question-mark FAQ headings cleanly', () => {
      const html = `
        <h2>Frequently Asked Questions</h2>
        <h3>Q1: Where is Dholera SIR located relative to Ahmedabad?</h3>
        <p>About 100 km southwest of Ahmedabad.</p>
        <h3>Should industrial buyers check NA conversion records?</h3>
        <p>Yes, verify Collector NA and title clearance.</p>
        <h3>Total activation area in TP1 and TP2?</h3>
        <p>Covering priority industrial and residential sectors.</p>
        <h3>Standard Infrastructure Overview</h3>
        <p>Not a question heading.</p>
      `;

      const faqs = extractFaqQuestions(html);
      expect(faqs).to.have.lengthOf(3);
      expect(faqs[0]).to.match(/^Q1: Where is Dholera SIR/i);
      expect(faqs[1]).to.match(/^Should industrial buyers/i);
      expect(faqs[2]).to.match(/\?$/);
    });
  });

  describe('services/autoBlogEditorialPolicy.js & services/autoBlogService.js', () => {
    it('normalizes CURATED_TOPICS sourceUrl values and passes validateGeneratedBlog with normalized links', () => {
      expect(autoBlogService.CURATED_TOPICS).to.be.an('array').that.is.not.empty;

      for (const topic of autoBlogService.CURATED_TOPICS) {
        expect(topic.sourceUrl).to.match(/^https:\/\/www\.dholeraplatform\.com\//);
        expect(normalizeInternalLinks(topic.sourceUrl)).to.equal(topic.sourceUrl);
      }

      const sampleTopic = autoBlogService.CURATED_TOPICS[0];
      const rawHtmlWithApexSource = buildCompliantArticle({
        focusKeyword: 'dholera airport cargo terminal',
        wordTarget: 800,
      }).replace(
        '<p class="lead">',
        `<p class="lead">Source reference: <a href="${sampleTopic.sourceUrl.replace('https://www.', 'https://')}">Official Brief</a>. `
      );

      const normalizedHtml = normalizeInternalLinks(rawHtmlWithApexSource);
      const validation = validateGeneratedBlog(
        {
          title: 'Dholera Airport Cargo Terminal Calibration Progress 2026',
          seoTitle: 'Dholera Airport Cargo Calibration & Logistics Readiness',
          seoDescription:
            'Detailed assessment of Dholera International Airport cargo calibration, TP4 proximity, and verification points for industrial stakeholders.',
          content: normalizedHtml,
        },
        { sourceUrl: sampleTopic.sourceUrl, contentMode: 'web' }
      );

      expect(validation.valid, `Unexpected validation errors: ${validation.errors.join('; ')}`).to.equal(true);
    });

    it('enriches and remediates auto-blog drafts via prepareAndAuditAutoBlogPost with single-phrase seoKeywords', () => {
      const sampleTopic = autoBlogService.CURATED_TOPICS[1];
      const filler = Array.from(
        { length: 90 },
        () => 'Dholera solar park clean grid synchronization supports sustainable industrial manufacturing across Town Planning Schemes.'
      ).join(' ');

      const prepared = autoBlogService.prepareAndAuditAutoBlogPost(
        {
          title: 'Dholera Solar Park 4,400 MW Grid Synchronization Update',
          focusKeyword: 'Dholera Solar Park, Clean Energy, TP2',
          seoTitle: 'Dholera Solar Park 4,400 MW Smart Grid Update 2026',
          seoDescription:
            'Verified progress on Dholera Solar Park 4,400 MW grid synchronization, industrial power reliability, and buyer due diligence in Gujarat.',
          slug: 'Dholera Solar Park 4400 MW Grid Update!',
          imageAltText: 'Aerial view of utility solar arrays in Gujarat',
          content: `
            <h1>Duplicate Heading To Demote</h1>
            <p class="lead">Details from <a href="${sampleTopic.sourceUrl}">Dholera Smart City overview</a> covering Dholera Solar Park readiness.</p>
            <h2>Dholera Solar Park Grid Integration</h2>
            <p>${filler}</p>
            <h2>Frequently Asked Questions</h2>
            <h3>What capacity does Dholera Solar Park target?</h3><p>Up to 4,400 MW across phased blocks.</p>
            <h3>How does green power benefit TP2 industries?</h3><p>It supports clean industrial operations via 400kV substations.</p>
            <h3>Is substation infrastructure active?</h3><p>Phased grid synchronization is underway.</p>
          `,
        },
        {
          sourceUrl: sampleTopic.sourceUrl,
          imageUrl: '/uploads/images/solar.webp',
        }
      );

      expect(prepared.rejected).to.equal(false);
      expect(prepared.postPayload.seoKeywords).to.equal('Dholera Solar Park');
      expect(prepared.postPayload.seoKeywords).to.not.include(',');
      expect(prepared.postPayload.slug).to.equal('dholera-solar-park-4400-mw-grid-update');
      expect(prepared.postPayload.imageAltText.toLowerCase()).to.include('dholera solar park');
      expect(prepared.postPayload.content).to.not.match(/<h1\b/i);
      expect(prepared.postPayload.content).to.include('{{cta_rate_sheet}}');
      expect(prepared.postPayload.content).to.include('/tp-maps');
      expect(prepared.seoAudit.internalLinks).to.be.at.least(2);
      expect(prepared.seoAudit.score).to.be.a('number').and.at.least(70);
    });

    it('rejects prohibited advertising claims and critically short posts in prepareAndAuditAutoBlogPost', () => {
      const sampleTopic = autoBlogService.CURATED_TOPICS[0];
      const unsafe = autoBlogService.prepareAndAuditAutoBlogPost(
        {
          title: 'Dholera Airport Quick Investment Bulletin 2026',
          content: '<p>Guaranteed returns and 100% profit in six months.</p>',
        },
        { sourceUrl: sampleTopic.sourceUrl }
      );
      expect(unsafe.rejected).to.equal(true);
      expect(unsafe.status).to.equal('safety_rejected');

      const tooShort = autoBlogService.prepareAndAuditAutoBlogPost(
        {
          title: 'Dholera Airport Short Note For Stakeholders 2026',
          seoTitle: 'Dholera Airport Short Note & Infrastructure Update',
          seoDescription:
            'A short note describing Dholera Airport progress without sufficient editorial depth for publication on the web portal.',
          content: `<h2>Update</h2><p>Read <a href="${sampleTopic.sourceUrl}">source</a> for Dholera Airport status.</p>`,
        },
        { sourceUrl: sampleTopic.sourceUrl }
      );
      expect(tooShort.rejected).to.equal(true);
      expect(tooShort.status).to.equal('failed');
    });

    it('exports autoBlogService.runDaily as a callable function', async () => {
      expect(autoBlogService.runDaily).to.be.a('function');
      expect(normalizeFocusKeyword('Dholera Metro, Ahmedabad, Gujarat')).to.equal('Dholera Metro');
    });
  });

  describe('HTTP Integration: /api/updates/seo-review and /api/updates CRUD SEO normalization', () => {
    it('POST /api/updates/seo-review returns 200 deterministic 18-rule audit + SeoReviewResult fields when GEMINI_API_KEY_free is unset, and 503 for mode=ai_only', async () => {
      const { accessToken } = await getAdminTokens();
      const content = buildCompliantArticle({ focusKeyword: 'dholera smart city plots', wordTarget: 1050 });

      const unauthRes = await request(app)
        .post('/api/updates/seo-review')
        .send({ title: 'Test', content: '<p>Body</p>' });
      expect(unauthRes.status).to.equal(401);

      const deterministicRes = await request(app)
        .post('/api/updates/seo-review')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Smart City Plots Buyer Checklist 2026',
          content,
          focusKeyword: 'Dholera Smart City Plots, Dholera SIR',
          seoTitle: 'Dholera Smart City Plots Checklist & Zoning Guide',
          seoDescription:
            'Complete 2026 guide to Dholera Smart City plots covering Collector NA checks, TP1 to TP6 zoning, and verified due diligence.',
          slug: 'dholera-smart-city-plots-checklist',
          imageUrl: '/uploads/images/tp1.webp',
          imageAltText: 'Dholera Smart City Plots layout in TP1 activation area',
          tags: 'Dholera Smart City Plots, Dholera SIR, TP1, Collector NA',
        });

      expect(deterministicRes.status).to.equal(200);
      const body = deterministicRes.body;
      expect(body.aiEnhanced).to.equal(false);
      expect(body.deterministicScore).to.be.a('number');
      expect(body.estimatedScore).to.equal(body.deterministicScore);
      expect(body.checks).to.be.an('array').with.lengthOf(18);
      expect(body.wordCount).to.be.at.least(1000);
      expect(body.density).to.be.a('number');
      expect(body.internalLinks).to.equal(3);
      expect(body.externalLinks).to.equal(2);
      expect(body.faqs).to.equal(3);

      // SeoReviewResult fields expected by Flutter & Web admin clients
      expect(body.primaryKeyword).to.equal('Dholera Smart City Plots');
      expect(body.seoTitle).to.be.a('string').and.not.be.empty;
      expect(body.metaDescription).to.be.a('string').and.not.be.empty;
      expect(body.slug).to.equal('dholera-smart-city-plots-checklist');
      expect(body.imageAltText).to.be.a('string').and.not.be.empty;
      expect(body.imageTitle).to.be.a('string').and.not.be.empty;
      expect(body.tags).to.be.an('array').with.length.greaterThan(0);
      expect(body.missingItems).to.be.an('array');
      expect(body.improvements).to.be.an('array');
      expect(body.faqQuestions).to.be.an('array').with.lengthOf(3);

      const aiOnlyRes = await request(app)
        .post('/api/updates/seo-review')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Smart City Plots Buyer Checklist 2026',
          content,
          mode: 'ai_only',
        });

      expect(aiOnlyRes.status).to.equal(503);
      expect(aiOnlyRes.body.code).to.equal('AI_REVIEW_UNAVAILABLE');
    });

    it('POST /api/updates and PUT /api/updates/:id normalize slug (from slug || title) and map focusKeyword -> seoKeywords without comma stuffing', async () => {
      const { accessToken } = await getAdminTokens();

      const createRes = await request(app)
        .post('/api/updates')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Dholera Expressway & Metro Rail Corridor 2026!',
          content: '<p>Verified progress on the expressway corridor linking Ahmedabad to Dholera SIR.</p>',
          title_hi: 'धोलेरा एक्सप्रेसवे और मेट्रो रेल कॉरिडोर 2026',
          content_hi: '<p>अहमदाबाद से धोलेरा एसआईआर एक्सप्रेसवे कॉरिडोर पर प्रगति।</p>',
          title_gu: 'ધોલેરા એક્સપ્રેસવે અને મેટ્રો રેલ કોરિડોર 2026',
          content_gu: '<p>અમદાવાદથી ધોલેરા એસઆઈઆર એક્સપ્રેસવે કોરિડોરની પ્રગતિ.</p>',
          category: 'Infrastructure',
          published: false,
          focusKeyword: 'Dholera Expressway Corridor, Dholera Metro, Smart City',
        });

      expect(createRes.status).to.equal(201);
      expect(createRes.body.slug).to.equal('dholera-expressway-metro-rail-corridor-2026');
      expect(createRes.body.seoKeywords).to.equal('Dholera Expressway Corridor');
      expect(createRes.body.seoKeywords).to.not.include(',');

      const updateId = createRes.body.id;

      const putRes = await request(app)
        .put(`/api/updates/${updateId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          slug: '  Dholera Expressway Phase 2 Status!  ',
          focusKeyword: 'Dholera Expressway Phase 2, Gujarat Infrastructure',
          isApproved: true,
        });

      expect(putRes.status).to.equal(200);
      expect(putRes.body.slug).to.equal('dholera-expressway-phase-2-status');
      expect(putRes.body.seoKeywords).to.equal('Dholera Expressway Phase 2');
      expect(putRes.body.seoKeywords).to.not.include(',');

      const persisted = await models.Update.findByPk(updateId);
      expect(persisted.slug).to.equal('dholera-expressway-phase-2-status');
      expect(persisted.seoKeywords).to.equal('Dholera Expressway Phase 2');
    });
  });
});
