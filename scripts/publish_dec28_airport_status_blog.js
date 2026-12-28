const path = require('path');
const fs = require('fs');
const { evaluateBlogSeo } = require('../services/blogSeoScorer');
const { Update, sequelize } = require('../models');

const IMAGE_URL =
  process.env.AIRPORT_IMAGE_URL ||
  'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798471061/dholera/images/dholera-international-airport-status-28dec2026-cover.jpg';

const blogData = {
  title: 'Dholera International Airport Status 2026: Construction Progress, DGCA Licence and Latest Update',
  seoTitle: 'Dholera International Airport Status 2026: Latest Update',
  focusKeyword: 'Dholera International Airport status',
  seoKeywords: 'Dholera International Airport status',
  seoDescription:
    'Check the Dholera International Airport status on 28 December 2026: construction progress, DGCA licence position, connectivity plans and what buyers should verify.',
  slug: 'dholera-international-airport-status-28-december-2026',
  imageUrl: IMAGE_URL,
  imageAltText: 'Illustrative airport development concept for a Dholera infrastructure update',
  imageTitle: 'Dholera Airport: Construction, Licence and Connectivity Update',
  category: 'Infrastructure & Connectivity',
  author: 'Naresh Gohel',
  tags: 'Dholera Airport, Dholera SIR, Gujarat Infrastructure, Airport Development, Dholera Property Research',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-28 15:15:00.000 +00:00',
  lang: 'en',
  title_gu: null,
  content_gu: null,
  title_hi: null,
  content_hi: null,
  content: `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <p class="text-xs font-semibold uppercase tracking-wide text-orange-700 mb-1">Published: 28 December 2026 · Dholera Infrastructure &amp; Connectivity · 6–7 min read</p>
  <p class="text-slate-700 mb-0">
    For readers checking the <strong>Dholera International Airport status</strong> on 28 December 2026, the key takeaway is the distinction between three separate milestones: physical construction progress, regulatory licensing, and scheduled commercial operations. Dholera International Airport is planned to support the development of <a href="/projects">Dholera Special Investment Region (Dholera SIR)</a> in Gujarat, improve regional connectivity, and support the wider industrial, manufacturing, and logistics ecosystem.
  </p>
</div>

<p>
  However, one important question remains for residents, businesses, and property buyers: <strong>Has the airport officially started commercial operations?</strong>
</p>

<p>
  As of 28 December 2026, the latest publicly available <a href="https://www.dgca.gov.in/digigov-portal/scan?LicenseTypeFlag=1&amp;actionVal=loadAerodromeDtls&amp;objval=3&amp;requestType=ApplicationRH&amp;screenId=26110181" target="_blank" rel="noopener noreferrer">Directorate General of Civil Aviation (DGCA) list of licensed public-use aerodromes</a> does not include Dholera International Airport. This means readers should not treat the airport as an operational public-use airport or assume that commercial flights have started.
</p>

<p>
  Here is a fact-based update on the <strong>Dholera International Airport status</strong> covering construction progress, regulatory status, connectivity plans, and the implications for people considering property in the region.
</p>

<figure class="my-6">
  <img src="${IMAGE_URL}" alt="Illustrative airport development concept for a Dholera infrastructure update" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Conceptual AI illustration of Dholera International Airport development — not an actual photograph of the Dholera airport site.</figcaption>
</figure>

<h2>1. What Is the Latest Dholera Airport Construction Status?</h2>
<p>
  On 14 July 2026, the Union Ministry of Civil Aviation published an <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2284609&amp;lang=2&amp;reg=48" target="_blank" rel="noopener noreferrer">official progress update via PIB</a> following a review by Union Civil Aviation Minister Rammohan Naidu. The ministry reported approximately <strong>80% overall construction progress</strong> at that time.
</p>

<p>The reported progress included:</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Primary runway:</strong> reported complete.</li>
  <li><strong>Taxiway:</strong> reported complete.</li>
  <li><strong>Air Traffic Control (ATC) tower:</strong> reported complete.</li>
  <li><strong>Passenger terminal:</strong> approximately 75% complete.</li>
  <li><strong>Other ancillary structures:</strong> reported complete.</li>
</ul>

<p>
  These figures describe the position reported in July 2026. They should not be presented as independently confirmed December completion percentages. The ministry also described a dedicated cargo terminal and a passenger terminal as part of the airport's planned facilities.
</p>

<p>
  <strong>Important:</strong> Completion of runway and airport buildings does not automatically mean an airport can begin scheduled commercial operations.
</p>

<h2>2. Has Dholera International Airport Received Its DGCA Licence?</h2>
<p>
  This is one of the most important points to check before relying on an airport opening announcement when evaluating the <strong>Dholera International Airport status</strong>.
</p>

<p>
  The DGCA maintains a public list of licensed aerodromes in India, and the version available on 28 December 2026 is updated to that date. Dholera does not appear in that published public-use aerodrome list. Therefore, based on the regulator's published list, a public-use aerodrome licence for Dholera was not listed as of 28 December 2026.
</p>

<p>This distinction matters because:</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Construction progress</strong> is a physical project milestone.</li>
  <li><strong>Regulatory licensing</strong> is a separate approval milestone.</li>
  <li><strong>Commercial passenger services</strong> require further operational arrangements, including airline schedules.</li>
</ul>

<p>
  A trial or calibration aircraft movement, if reported, should not be confused with a scheduled passenger service. Similarly, a secondary industry report in November 2026 noted an <a href="https://www.psuconnect.in/psu-news/aai-signs-o-m-agreement-for-dholera-airport-with-diacl" target="_blank" rel="noopener noreferrer">AAI–DIACL operations and maintenance agreement</a>, which is an institutional arrangement rather than proof that the airport has received its DGCA licence or started commercial flights. For the latest regulatory position, readers should check the official DGCA aerodrome records and our <a href="/airport">Dholera Airport tracker</a> rather than relying only on promotional announcements.
</p>

<h2>3. What Are the Planned Airport Facilities?</h2>
<p>
  The Ministry of Civil Aviation's July 2026 update described the following planned facilities:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Facility</th>
        <th class="px-4 py-3">Details Reported by the Ministry (July 2026)</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Passenger terminal</td>
        <td class="px-4 py-3">25,000 square metres</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Planned annual passenger handling capacity</td>
        <td class="px-4 py-3">20 lakh passengers</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Dedicated cargo terminal</td>
        <td class="px-4 py-3">2,500 square metres</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Primary runway</td>
        <td class="px-4 py-3">Reported complete in July 2026</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Taxiway</td>
        <td class="px-4 py-3">Reported complete in July 2026</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">ATC tower</td>
        <td class="px-4 py-3">Reported complete in July 2026</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  These are project details reported by the Ministry, not proof that every facility is currently operational. The airport is intended to support more than passenger travel; its proposed role includes cargo movement and connectivity for the wider industrial region.
</p>

<h2>4. How Will the Airport Connect With Ahmedabad and Dholera SIR?</h2>
<p>
  Dholera's development strategy includes multiple forms of connectivity. The airport is one part of this larger infrastructure network, which you can explore alongside broader regional updates in our <a href="/blogs/dholera-news-28-december-2026-rapid-rail-fab-plot-guide">28 December Dholera infrastructure overview</a>.
</p>

<h3>Ahmedabad–Dholera Rail Corridor</h3>
<p>
  On 13 May 2026, the Union Cabinet approved the <a href="https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2260626&amp;lang=1&amp;reg=3" target="_blank" rel="noopener noreferrer">Ahmedabad (Sarkhej)–Dholera semi-high-speed rail project</a>. According to the Ministry of Railways, the approved project:
</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li>Covers approximately 134 kilometres.</li>
  <li>Has an estimated cost of approximately ₹20,667 crore.</li>
  <li>Is planned to connect Ahmedabad, Dholera SIR, the upcoming airport, and the Lothal National Maritime Heritage Complex.</li>
  <li>Has a stated completion horizon of 2030–31.</li>
</ul>
<p>This is an approved rail project, not an already operational passenger service.</p>

<h3>Road Connectivity and Multimodal Development</h3>
<p>
  The Ahmedabad–Dholera road corridor is another important part of the region's connectivity plan. For anyone travelling to the area, it is sensible to check the actual route, current road conditions, and travel time rather than assuming that every proposed transport connection is already available.
</p>
<p>
  The long-term idea is to connect industrial facilities, logistics operations, the airport, and the wider city through road, rail, and air infrastructure. The benefits of this network will depend on the completion and operation of the individual projects.
</p>

<h2>5. What Does the Airport Mean for Dholera Property Buyers?</h2>
<p>
  Infrastructure development can influence the long-term attractiveness of a region. Improved transport can support business activity, employment, logistics, and demand for services. However, an airport announcement or <strong>Dholera International Airport status</strong> update alone cannot establish the current market value of a plot.
</p>
<p>
  Property buyers should evaluate the actual land and its documentation independently. When reviewing projects in the area—whether browsing <a href="/projects">Dholera projects</a> or inspecting specific listings such as <a href="/projects/mangalam-aero-vista">Mangalam Aero Vista</a>—always verify the underlying legal records independently before committing funds.
</p>

<p>Before purchasing any property in or around Dholera, check:</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Exact location:</strong> Confirm the village, survey number, plot number, and location on the relevant official map.</li>
  <li><strong>Land-use permission:</strong> Check the applicable zoning and land-use status for the specific property.</li>
  <li><strong>Title documents:</strong> Review the ownership chain, property records, encumbrances, and applicable legal documents.</li>
  <li><strong>NA permission:</strong> Confirm whether the specific land has the required non-agricultural permission for the proposed use.</li>
  <li><strong>TP scheme:</strong> Check the applicable Town Planning scheme, final plot details, and road access.</li>
  <li><strong>RERA status:</strong> Verify registration requirements and the project's registration status where applicable.</li>
  <li><strong>Actual price:</strong> Obtain a written quotation and verify what is included in the price.</li>
  <li><strong>Infrastructure access:</strong> Check the actual distance and usable road connection rather than relying on a broad airport-distance claim.</li>
</ul>
<p>A location advertised as airport-connected should not automatically be considered a verified investment opportunity.</p>

<h2>6. What Should Buyers Watch Next?</h2>
<p>
  Rather than relying on repeated opening-date predictions, readers tracking the <strong>Dholera International Airport status</strong> should monitor these measurable milestones:
</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li>Publication of the relevant DGCA aerodrome licence.</li>
  <li>Official confirmation of airport operational readiness.</li>
  <li>Announced airline routes and scheduled services.</li>
  <li>Confirmation of cargo operations, where applicable.</li>
  <li>Verified updates from the Ministry of Civil Aviation and Airports Authority of India.</li>
</ul>
<p>These milestones will provide a much clearer picture than an estimated opening date shared in advertisements.</p>

<h2>7. Frequently Asked Questions on Dholera International Airport Status</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the Dholera International Airport status in December 2026?</h3>
    <p class="text-slate-600 text-sm mb-0">The DGCA public-use aerodrome list updated on 28 December 2026 does not include Dholera. Readers should not treat it as a licensed operational public-use airport on the basis of construction updates alone.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How much of the airport construction was complete?</h3>
    <p class="text-slate-600 text-sm mb-0">The Ministry of Civil Aviation reported approximately 80% overall progress on 14 July 2026. It also reported the runway, taxiway, and ATC tower complete, with the passenger terminal approximately 75% complete at that time.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the planned passenger terminal capacity?</h3>
    <p class="text-slate-600 text-sm mb-0">The Ministry's July 2026 update described a 25,000-square-metre passenger terminal with planned annual handling capacity of 20 lakh passengers, alongside a 2,500-square-metre dedicated cargo terminal.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Is the Ahmedabad–Dholera railway line operational?</h3>
    <p class="text-slate-600 text-sm mb-0">No. The semi-high-speed rail corridor was approved by the Union Cabinet in May 2026, with a stated completion horizon of 2030–31. Approval should not be confused with an operational railway service.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Will the airport increase property prices in Dholera?</h3>
    <p class="text-slate-600 text-sm mb-0">There is no guaranteed price increase from an airport project. Property values depend on location, title, permissions, infrastructure access, actual demand, and market conditions. Buyers should independently verify every property before making a decision.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Where can I check official airport updates?</h3>
    <p class="text-slate-600 text-sm mb-0">Check the Ministry of Civil Aviation, Airports Authority of India, and DGCA websites for government and regulatory updates.</p>
  </div>
</div>

<h2>Conclusion: Follow Verified Milestones, Not Just Opening-Date Predictions</h2>
<p>
  Dholera International Airport remains an important part of the region's long-term infrastructure plan. The Ministry's July progress report documented substantial construction progress, while the DGCA's published public-use aerodrome list updated on 28 December 2026 does not list Dholera.
</p>
<p>
  The next important developments to watch are regulatory licensing, operational readiness, and confirmed airline services. For property buyers, the most sensible approach is to evaluate the actual land, permissions, title documents, and location instead of relying on an infrastructure announcement or an estimated future price.
</p>
<p><strong>Research before you invest. Verify the property before you pay.</strong></p>

<div class="my-8 p-6 bg-slate-50 border border-slate-200 rounded-2xl">
  <h3 class="text-lg font-bold text-slate-900 mt-0 mb-2">About Dholera Platform</h3>
  <p class="text-slate-700 text-sm mb-2">
    Dholera Platform shares information about Dholera SIR, regional infrastructure, property documentation, and development updates to help readers make more informed decisions. For project information or property enquiries, visit <a href="/projects">Dholera Platform Projects</a> or contact the team.
  </p>
  <p class="text-slate-500 text-xs mb-0">
    <strong>Editorial note:</strong> This article is an infrastructure research update, not a property valuation, legal opinion, investment guarantee, or confirmation of airport operations.
  </p>
</div>
`,
  sourceRegister: [
    {
      claim: 'Airport construction progress (~80% overall, runway/taxiway/ATC complete, terminal ~75%) and planned facilities (25,000 sqm terminal, 20 lakh capacity, 2,500 sqm cargo)',
      value: '80% overall construction; 25,000 sqm / 20 lakh capacity',
      sourceName: 'Ministry of Civil Aviation / PIB',
      sourceUrl: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2284609&lang=2&reg=48',
      publishedDate: '2026-07-14',
      verifiedAt: '2026-12-28',
      status: 'verified',
    },
    {
      claim: 'Dholera not listed on DGCA public-use licensed aerodromes list as of 28 December 2026',
      value: 'Not listed on public-use aerodrome list',
      sourceName: 'DGCA Licensed Aerodromes Portal',
      sourceUrl: 'https://www.dgca.gov.in/digigov-portal/scan?LicenseTypeFlag=1&actionVal=loadAerodromeDtls&objval=3&requestType=ApplicationRH&screenId=26110181',
      publishedDate: '2026-12-28',
      verifiedAt: '2026-12-28',
      status: 'verified',
    },
    {
      claim: 'Ahmedabad (Sarkhej)–Dholera semi-high-speed rail approval (~134 km, ~₹20,667 crore, 2030–31 horizon)',
      value: '134 km, ₹20,667 crore, 2030–31 horizon',
      sourceName: 'Ministry of Railways / PIB',
      sourceUrl: 'https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2260626&lang=1&reg=3',
      publishedDate: '2026-05-13',
      verifiedAt: '2026-12-28',
      status: 'verified',
    },
    {
      claim: 'AAI–DIACL operations and maintenance agreement reported in November 2026',
      value: 'O&M agreement reported',
      sourceName: 'PSU Connect',
      sourceUrl: 'https://www.psuconnect.in/psu-news/aai-signs-o-m-agreement-for-dholera-airport-with-diacl',
      publishedDate: '2026-11-03',
      verifiedAt: '2026-12-28',
      status: 'secondary',
    },
  ],
};

async function run() {
  const seoResult = evaluateBlogSeo({
    ...blogData,
    sourceRegister: blogData.sourceRegister,
  });

  console.log('=== SEO Scorer Report ===');
  console.log(`Score: ${seoResult.score}/100`);
  console.log(`Words: ${seoResult.wordCount}`);
  console.log(`Keyword Density: ${seoResult.density}% (${seoResult.keywordMatches} matches)`);
  console.log(`Internal Links: ${seoResult.internalLinks} | External Links: ${seoResult.externalLinks} | FAQs: ${seoResult.faqs}`);
  console.log(`Quality Decision: ${seoResult.qualityDecision.status}`);
  console.log(`Verified Sources: ${seoResult.qualityDecision.sourceVerifiedCount}`);

  const failedChecks = seoResult.checks.filter((c) => !c.passed);
  if (failedChecks.length > 0) {
    console.log('Failed Checks:', failedChecks.map((c) => `${c.id}: ${c.label}`));
  }
  if (seoResult.qualityDecision.warnings.length > 0) {
    console.log('Warnings:', seoResult.qualityDecision.warnings);
  }
  if (seoResult.qualityDecision.blockers.length > 0) {
    console.error('Blockers:', seoResult.qualityDecision.blockers);
    process.exit(1);
  }

  if (process.argv.includes('--dry-run')) {
    console.log('[Dry Run] Completed without database write.');
    return;
  }

  try {
    await sequelize.authenticate();
    let post = await Update.findOne({ where: { slug: blogData.slug } });
    if (post) {
      await post.update(blogData);
    } else {
      post = await Update.create(blogData);
    }

    await sequelize.query(
      `UPDATE Updates SET slug = :slug, publishedAt = :publishedAt, createdAt = :publishedAt, published = 1, isApproved = 1 WHERE id = :id`,
      { replacements: { slug: blogData.slug, publishedAt: blogData.publishedAt, id: post.id } }
    );
    console.log(`[✓] Dec 28 Airport Status Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

run();
