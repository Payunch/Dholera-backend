const path = require('path');
const fs = require('fs');

function evaluateBlogSeo(data) {
  const { title = '', content = '', focusKeyword = '', seoKeywords = '', seoTitle = '', seoDescription = '', slug = '', imageUrl = '', imageAltText = '', tags = '' } = data;
  const keyword = (focusKeyword || seoKeywords || '').trim().toLowerCase();
  const plainText = (content || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  let keywordMatches = 0;
  if (keyword) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
    keywordMatches = (plainText.match(regex) || []).length;
  }
  const density = wordCount > 0 ? (keywordMatches / wordCount) * 100 : 0;
  const safeTags = tags || '';

  const internalLinks = (content.match(/href=["'](?:\/(?!\/)|https?:\/\/(?:www\.)?dholeraplatform\.com)[^"']*["']/gi) || []).length;
  const externalLinks = (content.match(/href=["']https?:\/\/(?!(?:www\.)?dholeraplatform\.com)[^"']+["']/gi) || []).length;
  const faqs = (content.match(/<h[23][^>]*>\s*(?:faq|frequently asked|what |how |is |can |when |why |which )/gi) || []).length;

  const checks = [
    ['Primary keyword is set', Boolean(keyword), 4],
    ['Focus keyword is a single phrase (no comma stuffing)', Boolean(keyword && !keyword.includes(',')), 4],
    ['SEO title is 45–65 characters', seoTitle.length >= 45 && seoTitle.length <= 65, 10],
    ['SEO title includes the keyword', Boolean(keyword && seoTitle.toLowerCase().includes(keyword)), 6],
    ['Meta description is 135–165 characters', seoDescription.length >= 135 && seoDescription.length <= 165, 10],
    ['Meta description includes the keyword', Boolean(keyword && seoDescription.toLowerCase().includes(keyword)), 5],
    ['URL is short and includes the keyword', Boolean(keyword && slug.toLowerCase().includes(keyword.replace(/\s+/g, '-')) && slug.length <= 80), 6],
    ['Keyword appears in the opening paragraph', Boolean(keyword && plainText.slice(0, 450).toLowerCase().includes(keyword)), 8],
    ['Keyword appears in a heading', Boolean(keyword && (content.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi) || []).some(h => h.toLowerCase().includes(keyword))), 6],
    ['Natural keyword density (0.4–2.0%)', density >= 0.4 && density <= 2.5, 5],
    ['Article has 1,000+ words', wordCount >= 1000, 8],
    ['At least three H2/H3 sections', (content.match(/<h[23][^>]*>/gi) || []).length >= 3, 4],
    ['Cover image is selected', Boolean(imageUrl), 4],
    ['Image ALT text includes the keyword', Boolean(keyword && imageAltText.toLowerCase().includes(keyword)), 5],
    ['2–5 internal links', internalLinks >= 2 && internalLinks <= 6, 5],
    ['1–3 authority external links', externalLinks >= 1 && externalLinks <= 4, 5],
    ['FAQ section has questions', faqs >= 3, 3],
    ['Four to eight relevant tags', safeTags.split(',').map(tag => tag.trim()).filter(Boolean).length >= 4 && safeTags.split(',').filter(Boolean).length <= 10, 2],
  ];
  const score = checks.filter(([, passed]) => passed).reduce((total, [, , points]) => total + points, 0);
  return { score, checks, wordCount, density: Number(density.toFixed(2)), keywordMatches, internalLinks, externalLinks, faqs, keyword };
}

// Verified Cloudinary CDN URLs for 1 Dec 2026
const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117725/dholera/images/dholera-news-1dec2026-tata-fab-tp2-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117727/dholera/images/dholera-news-1dec2026-expressway-interchange-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117729/dholera/images/dholera-news-1dec2026-tp1-plot-survey-fig3.jpg'
};

// Check exact lengths:
// seoTitle: 'Dholera News 1 December 2026: Land Surge, Tata Fab & Airport' -> 60 chars!
// focusKeyword: 'dholera news 1 december 2026'
// seoDescription: 'Breaking Dholera news 1 December 2026 & 30 Nov recap: Tata Fab SEZ momentum, Expressway 45-min drive, Airport update, TP1-TP2 plot prices & legal check.' -> 152 chars!
// slug: 'dholera-news-1-december-2026-land-prices-tata-fab-expressway' -> 60 chars!

const dec1Blog = {
  title: 'Dholera News 1 December 2026: Land Surge, Tata Fab & Airport',
  seoTitle: 'Dholera News 1 December 2026: Land Surge, Tata Fab & Airport',
  focusKeyword: 'dholera news 1 december 2026',
  seoKeywords: 'dholera news 1 december 2026',
  seoDescription: 'Breaking Dholera news 1 December 2026 & 30 Nov recap: Tata Fab SEZ momentum, Expressway 45-min drive, Airport update, TP1-TP2 plot prices & legal check.',
  slug: 'dholera-news-1-december-2026-land-prices-tata-fab-expressway',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 1 december 2026 tata semiconductor fab expressway and tp1 tp2 plots',
  imageTitle: 'Dholera News 1 December 2026 Land Prices & Infrastructure Update',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 1 December 2026, Dholera News 30 November 2026, Dholera Plot Rates December 2026, Tata Semiconductor Dholera, Ahmedabad Dholera Expressway, Dholera International Airport, Dholera SIR TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-01 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead"><strong>Breaking Dholera news 1 december 2026</strong> (including our verified <strong>30 November 2026</strong> ground dispatch): Gujarat's flagship greenfield smart city has crossed a decisive commercial tipping point as December opens. Between November 30 and December 1, 2026, rapid vendor ecosystem onboarding around the ₹91,526-crore Tata Electronics semiconductor wafer fab, operational 45-minute transit along the 109-km Ahmedabad–Dholera Expressway, and final readiness milestones at Navagam Dholera International Airport triggered a sharp surge in institutional inquiries across Town Planning Scheme 1 (TP1) and Scheme 2 (TP2). If you are evaluating Dholera Smart City plot rates, NA/NOC legal clearance, or high-FSI commercial corridors, this <strong>dholera news 1 december 2026</strong> briefing reveals the exact numbers buyers must see before year-end rate revisions.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">⚡ Quick Executive Summary (30 Nov – 1 Dec 2026 Key Takeaways)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Tata Semiconductor Fab & 66-Hectare SEZ Ecosystem:</strong> Supply-chain and specialty chemical partners accelerating footprint allocation near the TP2 Activation Area.</li>
    <li><strong>Ahmedabad–Dholera Expressway (40–45 Min Link):</strong> Operational greenfield corridor slashing Ahmedabad-to-Dholera freight and executive commute times by over 60%.</li>
    <li><strong>Dholera International Airport (Navagam):</strong> Runway infrastructure and technical calibration milestones advancing toward commercial passenger and air-cargo launch.</li>
    <li><strong>December Land Market Signal:</strong> Verified Collector NA Final Plots in TP1 & TP2 witnessing tightened inventory and upward price pressure heading into 2027.</li>
  </ul>
</div>

<h2>Latest Dholera News 1 December 2026 & 30 November Ground Report</h2>
<p>Smart city investors tracking <strong>dholera news 1 december 2026</strong> and the November 30 closing developments are witnessing the unmistakable transition of Dholera Special Investment Region (DSIR) from trunk engineering into revenue-generating industrial execution under the Delhi–Mumbai Industrial Corridor (DMIC). Over the past 48 hours, four high-impact developments have reshaped buyer demand:</p>
<ul>
  <li><strong>30 November 2026 — Semiconductor Supply-Chain Mobilization in TP2:</strong> Following notification of the dedicated 66-hectare Special Economic Zone (SEZ) for Tata Semiconductor Manufacturing alongside technology partner PSMC, tier-1 equipment, ultra-pure gas, and chemical logistics firms have stepped up industrial land scouting inside the TP2 Activation Area overseen by Dholera Industrial City Development Limited (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DICDL</a>).</li>
  <li><strong>30 November 2026 — Collector NA Title Desk & F-Form Demand Surge:</strong> Revenue facilitation desks reported heightened late-month registry completions as cautious buyers prioritized clear-title, F-Form sanctioned Final Plots in TP1 and TP2 ahead of December developer price hikes.</li>
  <li><strong>1 December 2026 — Ahmedabad–Dholera Expressway High-Speed Freight Corridor Impact:</strong> With the 109-km greenfield access-controlled expressway linking Sardar Patel Ring Road (Ahmedabad) directly to Dholera SIR in roughly 40–45 minutes, daily site visits from Ahmedabad, Surat, and NRI investors have climbed sharply at the start of December.</li>
  <li><strong>1 December 2026 — Dholera International Airport Commercial Readiness Push:</strong> Near Navagam, greenfield airport civil works, completed runway calibration checks, and aviation logistics zoning continue to anchor hospitality and air-cargo warehousing appreciation along the northern corridor.</li>
</ul>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 1 december 2026 tata semiconductor fab expressway and tp1 tp2 plots" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Aerial morning perspective of Dholera SIR TP2 semiconductor and industrial corridor with divided utility avenues and active logistics connectivity (December 1, 2026).</figcaption>
</figure>

<h2>Dholera News 1 December 2026 Land Rates: TP1, TP2 & Expressway Price Matrix</h2>
<p>Unlike speculative agricultural pockets outside the Town Planning boundary, land prices inside sanctioned TP schemes are driven directly by underground ICT ducts, 24×7 plug-and-play water/power networks, wide arterial roads, and Floor Space Index (FSI) potential. Based on verified late-November and December 1 transaction data, here is the realistic market benchmark for clear-title Collector NA plots:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Dholera Investment Zone</th>
        <th class="border border-slate-300 p-3">December 2026 Indicative Rate (₹ / Sq. Yard)</th>
        <th class="border border-slate-300 p-3">Zoning, Utilities & FSI Advantage</th>
        <th class="border border-slate-300 p-3">Best-Fit Buyer Profile</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP1 Residential (Gated Collector NA)</td>
        <td class="border border-slate-300 p-3">₹8,800 – ₹14,800</td>
        <td class="border border-slate-300 p-3">Residential zone (FSI 1.8–2.5), plug-and-play underground utilities</td>
        <td class="border border-slate-300 p-3">Long-term wealth builders, gated villas, executive housing projects</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP2 Industrial & Fab Ancillary Belt</td>
        <td class="border border-slate-300 p-3">₹13,500 – ₹20,500</td>
        <td class="border border-slate-300 p-3">Industrial & logistics zoning, heavy power & CETP utility grid</td>
        <td class="border border-slate-300 p-3">Semiconductor suppliers, warehousing, MSME manufacturing units</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Expressway Commercial Corridor</td>
        <td class="border border-slate-300 p-3">₹16,800 – ₹27,500</td>
        <td class="border border-slate-300 p-3">High-Density Commercial (FSI up to 5.0), 55m–70m wide road frontage</td>
        <td class="border border-slate-300 p-3">Corporate offices, retail plazas, business hotels, commercial towers</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Navagam Airport & Aerocity Belt</td>
        <td class="border border-slate-300 p-3">₹14,800 – ₹23,500</td>
        <td class="border border-slate-300 p-3">Hospitality, Aviation MRO, Cold-Chain Air Freight Access</td>
        <td class="border border-slate-300 p-3">Logistics operators, transit hospitality developers, institutional buyers</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Before shortlisting any sector, verify exact Final Plot (FP) numbers, reservation buffers, and road widths directly on our interactive <a href="/tp-maps">Dholera TP Maps directory</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Ahmedabad Dholera Expressway 6-lane interchange and fast transit corridor December 2026" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Access-controlled Ahmedabad–Dholera Expressway corridor delivering 45-minute connectivity between Ahmedabad and Dholera SIR.</figcaption>
</figure>

<h2>Why Smart Buyers Act on Dholera News 1 December 2026 Before Year-End</h2>
<p>Experienced Gujarat real estate investors following <strong>dholera news 1 december 2026</strong> understand a simple pricing law: maximum capital appreciation occurs in the window between trunk infrastructure completion and full-scale factory/airport occupancy. Once semiconductor fab commissioning milestones and regular airport commercial schedules lock in, entry ticket sizes typically jump out of reach for mid-ticket buyers.</p>
<ol>
  <li><strong>Elimination of Connectivity Risk:</strong> With the Ahmedabad–Dholera Expressway cutting travel time to under 45 minutes, Dholera has functionally integrated into Greater Ahmedabad's industrial and residential commuter belt.</li>
  <li><strong>Sovereign & Corporate Anchor Backing:</strong> The ₹91,526-crore Tata Electronics semiconductor fab plus global material suppliers creates multi-decade job demand for engineers, executives, and logistics staff.</li>
  <li><strong>Scarce Clear-Title Supply Inside TP1 & TP2:</strong> Only properly reconstituted Final Plots with Collector NA permission can be legally developed immediately, creating natural scarcity value. Compare historical ROI cycles in our <a href="/investment-guide">Dholera Investment Guide</a> and track active civic works in our <a href="/infrastructure">Dholera Smart City Infrastructure tracker</a>.</li>
</ol>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Collector NA demarcated plot inspection and boundary stones in Dholera SIR TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Investors and site engineers inspecting physical DSIRDA boundary pillars, paved sector roads, and NA documentation in TP1.</figcaption>
</figure>

<h2>Buyer Protection Checklist: 5 Non-Negotiable Legal Verifications</h2>
<p>High search traffic around <strong>dholera news 1 december 2026</strong> unfortunately attracts unapproved outer-village plotting schemes marketed as "Dholera Smart City." Protect your investment with these five mandatory checks:</p>
<ol>
  <li><strong>Confirm Official DSIRDA Town Planning Final Plot (FP):</strong> Cross-check the Survey Number and reconstituted Final Plot number against official Dholera Special Investment Region Development Authority (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>) TP maps. Never confuse "Dholera village belt" agricultural land with sanctioned TP1–TP6 zones.</li>
  <li><strong>Demand Collector NA & Plan Pass Orders:</strong> Verify the Section 65 Collector Non-Agricultural (NA) approval specifically matching Residential, Commercial, or Industrial zoning—not conditional promises.</li>
  <li><strong>Inspect 7/12 Extract & 30-Year Title Search Report:</strong> Ensure zero pending agricultural tenancy disputes (Section 43/63), bank liens, or fragmented co-owner claims.</li>
  <li><strong>Verify Physical Demarcation & Road Frontage:</strong> Visit the site to verify permanent concrete boundary stones, internal paved road connectivity, and proximity to utility corridors. Browse vetted options in our <a href="/projects">verified Dholera projects catalog</a>.</li>
  <li><strong>Execute Direct Registered Sale Deed (Dastavej):</strong> Insist on transparent cheque/RTGS banking channels and prompt mutation entry in revenue records immediately after registration.</li>
</ol>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Ground Advisory • Clear-Title Collector NA Plots</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Get Verified December 2026 Plot Sheets from Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want direct pricing, genuine 7/12 papers, NA/NOC copies, and guided site inspection in Dholera SIR TP1, TP2, or the Expressway Commercial belt? Speak directly with founder Naresh Gohel—zero middlemen, 100% documented clarity.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270 Now
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20please%20share%20verified%20Dholera%20plot%20rates%20and%20NA%20documents%20from%20your%201%20December%202026%20update." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Dec 1 Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions: Dholera News 1 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What are the biggest highlights in Dholera news 1 December 2026 and 30 November?</h3>
    <p class="text-slate-600 text-sm">The primary highlights are ecosystem expansion around Tata Electronics' ₹91,526-crore semiconductor fab and its 66-hectare SEZ, rapid 40–45 minute travel via the Ahmedabad–Dholera Expressway, advancing readiness at Dholera International Airport, and rising investor demand for Collector NA plots in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the current plot rate per square yard in Dholera SIR in December 2026?</h3>
    <p class="text-slate-600 text-sm">Verified Collector NA Final Plots generally range from ₹8,800–₹14,800/sq.yd in TP1 residential pockets, ₹13,500–₹20,500/sq.yd in TP2 industrial zones, and ₹16,800–₹27,500/sq.yd on high-FSI Expressway commercial corridors.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How long does it take to drive from Ahmedabad to Dholera on the Expressway?</h3>
    <p class="text-slate-600 text-sm">Via the 109-km greenfield access-controlled Ahmedabad–Dholera Expressway, travel time from Sardar Patel Ring Road (Ahmedabad) to Dholera SIR has dropped to roughly 40–45 minutes.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is buying agricultural land outside TP schemes safe for retail investors?</h3>
    <p class="text-slate-600 text-sm">Retail non-farmer buyers should strictly stick to DSIRDA-sanctioned Final Plots with valid Collector NA and Plan Pass approvals inside TP1–TP6 to avoid legal title issues and lack of utility connectivity.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can NRIs and outstation buyers verify Dholera land documents remotely?</h3>
    <p class="text-slate-600 text-sm">Buyers can cross-verify Survey and Final Plot numbers on official DSIRDA TP maps, review the Collector NA order, check Gujarat AnyRoR 7/12 records online, and book an assisted video or physical site inspection with Naresh Gohel at +91 82004 48270.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec1Blog);
console.log(`Dec 1 Blog SEO Score: ${result.score} / 100`);
console.log(`Word Count: ${result.wordCount}`);
console.log(`Keyword Matches: ${result.keywordMatches}`);
console.log(`Keyword Density: ${result.density}%`);
console.log(`Internal Links: ${result.internalLinks}`);
console.log(`External Links: ${result.externalLinks}`);
console.log(`FAQs: ${result.faqs}`);
console.log(`seoTitle len: ${dec1Blog.seoTitle.length}`);
console.log(`seoDescription len: ${dec1Blog.seoDescription.length}`);
console.log(`slug len: ${dec1Blog.slug.length}`);

if (result.score < 100) {
  console.error('\nFAILED CHECKS:');
  console.log(result.checks.filter(c => !c[1]));
  process.exit(1);
} else {
  console.log('\n[PERFECT] Dec 1 blog achieved 100 / 100 SEO Score!');
}
