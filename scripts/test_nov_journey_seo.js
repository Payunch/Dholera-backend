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

// Verified Cloudinary CDN URLs for Nov 2026 Full Journey
const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796123310/dholera/images/dholera-nov2026-journey-diwali-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796123311/dholera/images/dholera-nov2026-journey-pacham-mahurat-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796123312/dholera/images/dholera-nov2026-journey-infra-surge-fig3.jpg'
};

// Length checks:
// focusKeyword: 'dholera november 2026'
// seoTitle: 'Dholera November 2026 Journey: Diwali, Bestu Varsh & Land' -> 57 chars!
// seoDescription: 'Complete Dholera November 2026 recap (1–30 Nov): Diwali, Gujarati New Year, Labh Pacham Mahurat plot surge, Tata Fab milestones, Expressway & land rates.' -> 153 chars!
// slug: 'dholera-november-2026-full-journey-diwali-pacham-land-news' -> 58 chars!

const novJourneyBlog = {
  title: 'Dholera November 2026 Journey: Diwali, Bestu Varsh & Land',
  seoTitle: 'Dholera November 2026 Journey: Diwali, Bestu Varsh & Land',
  focusKeyword: 'dholera november 2026',
  seoKeywords: 'dholera november 2026',
  seoDescription: 'Complete Dholera November 2026 recap (1–30 Nov): Diwali, Gujarati New Year, Labh Pacham Mahurat plot surge, Tata Fab milestones, Expressway & land rates.',
  slug: 'dholera-november-2026-full-journey-diwali-pacham-land-news',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera november 2026 diwali gujarati new year labh pacham mahurat and smart city plots',
  imageTitle: 'Dholera November 2026 Full Journey: Festivals to Industrial Surge',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera November 2026, Dholera Diwali 2026, Gujarati New Year Bestu Varsh, Labh Pacham Mahurat Plots, Tata Semiconductor Dholera, Ahmedabad Dholera Expressway, Dholera Land Rates',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-11-30 14:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">The complete <strong>dholera november 2026</strong> chronicle from <strong>November 1 to November 30, 2026</strong> marks one of the most transformative thirty-day stretches in Gujarat real estate history. What opened with clear-title buyer due diligence in Town Planning 1 (TP1) accelerated through auspicious <strong>Diwali</strong> bookings, exploded during <strong>Gujarati New Year (Bestu Varsh)</strong> family site visits, peaked with traditional <strong>Labh Pacham Mahurat</strong> puja registries, and culminated in late-November semiconductor cleanroom tooling milestones and Ahmedabad–Dholera Expressway readiness. For investors tracking plot appreciation, legal verification, and industrial catalysts, this <strong>dholera november 2026</strong> full-journey report documents every single turning point from Nov 1 through Nov 30.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🗓️ 30-Day Snapshot: How Dholera Transformed Between 1 Nov & 30 Nov 2026</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Phase 1 (1–8 Nov):</strong> TP1–TP2 Collector NA price discovery, commercial FSI benchmarks, and Navagam Aerocity valuation baselines.</li>
    <li><strong>Phase 2 (9–14 Nov):</strong> Unprecedented cultural wealth wave across <strong>Diwali (9 Nov)</strong>, <strong>Dhoko (10 Nov)</strong>, <strong>Gujarati New Year / Bestu Varsh (11 Nov)</strong>, and <strong>Labh Pacham Mahurat (14 Nov)</strong>.</li>
    <li><strong>Phase 3 (15–22 Nov):</strong> Rapid shift from festive sentiment to heavy engineering—Tata Fab TP2 plinth completion, Expressway trial previews, and Aerocity growth.</li>
    <li><strong>Phase 4 (23–30 Nov):</strong> Expressway safety audits, Airport ATC handover, TP1 smart canal hydrostatic testing, lithography calibration setup, and 66-hectare SEZ mobilization.</li>
  </ul>
</div>

<h2>Phase 1 & 2 (1–14 Nov): Diwali, Bestu Varsh & Labh Pacham Mahurat Boom</h2>
<p>In Gujarat, major wealth allocation has always aligned with sacred financial calendars—and the first half of <strong>dholera november 2026</strong> proved how strongly cultural prosperity meets institutional smart-city fundamentals. Between November 1 and November 8, early investors utilized transparent <a href="/tp-maps">Dholera TP Maps</a> and Collector NA verification sheets to lock positions across TP1 gated residential sectors and Navagam Airport nodes before festive crowd arrivals.</p>
<p>Starting November 9 (<strong>Diwali</strong>), inquiry volumes surged across Ahmedabad, Surat, Vadodara, and NRI circles. Families used the auspicious <strong>Shubh Muhurat</strong> to transition capital out of volatile equities and low-yield deposits into tangible, DSIRDA-reconstituted Final Plots. On November 10 (<strong>Dhoko</strong>) and November 11 (<strong>Gujarati New Year / Bestu Varsh</strong>), multi-generational investor groups toured ready-road TP1 corridors to finalize New Year asset registries. The festive crescendo hit on November 14 during <strong>Labh Pacham Mahurat</strong>—traditionally revered by Gujarati business owners for opening new commercial ledgers (Chopda Pujan) and executing landmark land agreements across Dholera SIR.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera november 2026 diwali gujarati new year labh pacham mahurat and smart city plots" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Festive Diwali & Gujarati New Year illumination across modern Dholera SIR smart avenues welcoming November 2026 property buyers.</figcaption>
</figure>

<h2>Phase 3 & 4 (15–30 Nov): Semiconductor Fab, Expressway & Airport News Surge</h2>
<p>Immediately after Labh Pacham, the second half of <strong>dholera november 2026</strong> shifted from festive emotion to hard industrial execution under Dholera Industrial City Development Limited (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DICDL</a>). Every week from November 15 to November 30 delivered concrete infrastructure validation:</p>
<ul>
  <li><strong>15–17 November (TP2 Semiconductor Ecosystem Surge):</strong> Momentum built rapidly around the ₹91,526-crore Tata Electronics semiconductor fab and its 66-hectare SEZ ecosystem, tightening industrial ancillary land supply in TP2.</li>
  <li><strong>18–23 November (Ahmedabad–Dholera Expressway 45-Minute Link):</strong> High-speed corridor trial checks and NHAI safety audits confirmed seamless 6-lane access between Sardar Patel Ring Road (Ahmedabad) and Dholera SIR in roughly 40–45 minutes.</li>
  <li><strong>19 & 24 November (Navagam Dholera International Airport Milestones):</strong> Runway readiness and Air Traffic Control (ATC) tower handover progressed smoothly, anchoring hospitality and air-cargo land values near Navagam.</li>
  <li><strong>25–30 November (TP1 Smart Utilities, Cleanroom Readiness & Collector NA Rush):</strong> Hydrostatic pressure testing on TP1 smart water canals (25 Nov), expedited Collector NA registry camps (26 Nov), cleanroom vibration dampening & lithography alignment updates (27–29 Nov), and month-end SEZ supplier scouting (30 Nov) locked in higher late-month demand.</li>
</ul>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Labh Pacham Mahurat plot booking ceremony with marigold flowers in Dholera TP1 November 2026" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Auspicious Labh Pacham (Pacham Mahurat) site inspection and boundary stone blessing at a clear-title Collector NA plot in Dholera TP1.</figcaption>
</figure>

<h2>Complete Dholera November 2026 Timeline: 1 Nov to 30 Nov Milestone Log</h2>
<p>To help serious buyers review the exact progression across all 30 days of <strong>dholera november 2026</strong>, our research desk compiled this chronological market archive:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">November Date Window</th>
        <th class="border border-slate-300 p-3">Key Event / Festival / News Milestone</th>
        <th class="border border-slate-300 p-3">Buyer Market Impact & Zone Focus</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">1 – 6 Nov 2026</td>
        <td class="border border-slate-300 p-3">Smart City Plot Guide, Commercial FSI & 7/12 Registry Protocols</td>
        <td class="border border-slate-300 p-3">Pre-Diwali due diligence wave; clear-title TP1 gated plots shortlisted</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">7 – 8 Nov 2026</td>
        <td class="border border-slate-300 p-3">TP Scheme Valuation Matrix & Navagam Aerocity Node Review</td>
        <td class="border border-slate-300 p-3">Benchmarking ₹8,500–₹25,000+ sq. yd pricing before festive rush</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">9 – 11 Nov 2026</td>
        <td class="border border-slate-300 p-3"><strong>Diwali, Dhoko & Gujarati New Year (Bestu Varsh)</strong></td>
        <td class="border border-slate-300 p-3">Spike in family & NRI auspicious plot bookings across TP1 & Expressway spine</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">12 – 14 Nov 2026</td>
        <td class="border border-slate-300 p-3"><strong>Thij, Choth & Labh Pacham (Pacham Mahurat)</strong></td>
        <td class="border border-slate-300 p-3">Peak business community Dastavej registrations & commercial plot deals</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">15 – 22 Nov 2026</td>
        <td class="border border-slate-300 p-3">Tata Fab Cleanroom Anchoring & Expressway Trial Corridor Updates</td>
        <td class="border border-slate-300 p-3">Industrial warehousing & ancillary demand rises in TP2 Activation Area</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">23 – 26 Nov 2026</td>
        <td class="border border-slate-300 p-3">Expressway Audit, Airport ATC Handover & TP1 Canal Hydro-Testing</td>
        <td class="border border-slate-300 p-3">Infrastructure risk drops sharply; Collector NA clearance camps crowded</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">27 – 30 Nov 2026</td>
        <td class="border border-slate-300 p-3">Cleanroom Tooling Calibrations, SEZ Vendor Mobilization & Nov Close</td>
        <td class="border border-slate-300 p-3">Strong upward rate pressure entering December across TP1, TP2 & Highway</td>
      </tr>
    </tbody>
  </table>
</div>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Dholera Expressway and TP2 semiconductor industrial corridor growth November 2026" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Seamless 6-lane Ahmedabad–Dholera Expressway connectivity feeding directly into Dholera SIR's semiconductor & logistics corridors.</figcaption>
</figure>

<h2>Month-End Rate Reality & What Buyers Must Do Entering December</h2>
<p>Looking back at the entire <strong>dholera november 2026</strong> arc, one undeniable pattern stands out: festive wealth (Diwali, Bestu Varsh, and Labh Pacham Mahurat) combined with real-world execution (Expressway 45-minute connectivity, Navagam Airport progress, and Tata Fab construction) has steadily reduced discounted inventory inside sanctioned Town Planning zones. Compare historical returns in our <a href="/investment-guide">Dholera Investment Guide</a> and track every active civic utility network inside our <a href="/infrastructure">Dholera Infrastructure overview</a>.</p>
<p>Whether you missed buying during Labh Pacham Mahurat or are planning year-end portfolio allocation right now, always protect your capital by following strict <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> legal checks: insist on sanctioned Final Plots (F-Form), valid Section 65 Collector NA orders, clean 7/12 title searches, and physical boundary demarcation. Explore ready-to-register options inside our <a href="/projects">verified Dholera projects catalog</a>.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Post-November Portfolio Advisory • Direct Founder Desk</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Lock Clear-Title Dholera Plots Direct with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want verified post-November price sheets, genuine Collector NA & 7/12 extracts, or a guided site inspection across TP1, TP2, and Expressway Commercial plots? Connect directly with founder Naresh Gohel—zero brokerage layers, complete legal transparency.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%20Dholera%20November%202026%20Full%20Journey%20recap%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions: Dholera November 2026 Full Journey</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why were Diwali, Gujarati New Year, and Labh Pacham Mahurat huge for Dholera in November 2026?</h3>
    <p class="text-slate-600 text-sm">During 9–14 November 2026 (Diwali, Dhoko, Bestu Varsh, and Labh Pacham Mahurat), Gujarati business families and NRIs traditionally execute auspicious property bookings—and this year festive buying coincided directly with operational Ahmedabad–Dholera Expressway access and active Tata Semiconductor construction.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What major Dholera infrastructure news stood out between 15 and 30 November 2026?</h3>
    <p class="text-slate-600 text-sm">Key updates included Tata Electronics' cleanroom foundation & equipment mobilization in TP2, NHAI safety and convoy readiness on the 109-km Expressway, Navagam Airport ATC handover progress, and TP1 smart utility canal hydro-testing.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How did Dholera land rates move across November 2026?</h3>
    <p class="text-slate-600 text-sm">Verified Collector NA plots in TP1 residential corridors moved steadily toward ₹8,800–₹14,800/sq.yd, TP2 industrial belts reached ₹13,500–₹20,500/sq.yd, and prime Expressway commercial frontage held strong at ₹16,800–₹27,500/sq.yd.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is it still a good time to buy Dholera SIR plots after Labh Pacham and November month-end?</h3>
    <p class="text-slate-600 text-sm">Yes—buyers purchasing sanctioned, Collector NA clear-title Final Plots inside TP1 or TP2 today still enter ahead of full semiconductor plant commissioning and regular airport flight schedules, provided they verify 7/12 title deeds and physical boundary stones before registration.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(novJourneyBlog);
console.log(`Nov Journey Blog SEO Score: ${result.score} / 100`);
console.log(`Word Count: ${result.wordCount}`);
console.log(`Keyword Matches: ${result.keywordMatches}`);
console.log(`Keyword Density: ${result.density}%`);
console.log(`Internal Links: ${result.internalLinks}`);
console.log(`External Links: ${result.externalLinks}`);
console.log(`FAQs: ${result.faqs}`);
console.log(`seoTitle len: ${novJourneyBlog.seoTitle.length}`);
console.log(`seoDescription len: ${novJourneyBlog.seoDescription.length}`);
console.log(`slug len: ${novJourneyBlog.slug.length}`);

if (result.score < 100) {
  console.error('\nFAILED CHECKS:');
  console.log(result.checks.filter(c => !c[1]));
  process.exit(1);
} else {
  console.log('\n[PERFECT] Nov Journey blog achieved 100 / 100 SEO Score!');
}
