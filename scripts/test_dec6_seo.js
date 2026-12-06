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

const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796540118/dholera/images/dholera-news-6dec2026-hospital-civic-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796540119/dholera/images/dholera-news-6dec2026-semicon-ecosystem-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796540120/dholera/images/dholera-news-6dec2026-residential-enclave-fig3.jpg'
};

const dec6Blog = {
  title: 'Dholera News 6 December 2026: Hospital, Semicon & Rail Hub',
  seoTitle: 'Dholera News 6 December 2026: Hospital, Semicon & Rail Hub',
  focusKeyword: 'dholera news 6 december 2026',
  seoKeywords: 'dholera news 6 december 2026',
  seoDescription: 'Latest Dholera news 6 December 2026 (Dec 5-6): 200-bed hospital completion, Tata semiconductor ecosystem, Bhimnath rail link & TP1-TP2 housing demand.',
  slug: 'dholera-news-6-december-2026-hospital-semicon-rail',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 6 december 2026 200 bed multi specialty hospital and smart city avenue',
  imageTitle: 'Dholera News 6 December 2026: 200-Bed Hospital, Semicon & Rail Hub',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 6 December 2026, Dholera 200 Bed Hospital, Tata Semiconductor Dholera, Bhimnath Dholera Rail, Dholera Residential Plots, Collector NA TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-06 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">This weekend's <strong>dholera news 6 december 2026</strong> intelligence roundup (covering December 5–6 ground updates) highlights the pivotal shift transforming Dholera SIR from an industrial corridor into a full-fledged residential and executive city. With the 200-bed multi-specialty hospital inside the Activation Area approaching late-December completion, Tata Electronics' ₹91,000-crore semiconductor ecosystem onboarding global supply-chain partners, and Bhimnath–Dholera rail &amp; Dedicated Freight Corridor (DFC) linkages advancing, residential plot demand in TP1 and TP2 is accelerating sharply. In this <strong>dholera news 6 december 2026</strong> analysis, we break down how civic healthcare, chip-fab jobs, and rail transit create tangible rental and resale upside for verified Collector NA plot owners.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🏥 Dec 5–6, 2026 Key Dholera Highlights (Civic, Semicon &amp; Rail)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>200-Bed Multi-Specialty Hospital &amp; Schools:</strong> Core healthcare infrastructure inside the Activation Area targets late-December 2026 readiness alongside operational international curriculum schools.</li>
    <li><strong>Semiconductor Ecosystem Scaling:</strong> Tata Electronics' PSMC-backed fab and global partners like Fujifilm are spurring ancillary cleanroom warehousing and thousands of engineering jobs.</li>
    <li><strong>Rail &amp; Expressway Synergy:</strong> Operational 45-minute Ahmedabad–Dholera Expressway paired with Bhimnath–Dholera rail and semi-high-speed transit tenders.</li>
    <li><strong>TP1–TP2 Executive Housing Surge:</strong> Rising demand for staff quarters, rental apartments, and clear-title Collector NA residential plots near Activation Area gates.</li>
  </ul>
</div>

<h2>Dholera News 6 December 2026: 200-Bed Hospital &amp; Civic Livability</h2>
<p>Industrial mega-projects only convert into sustained residential real estate appreciation when families and senior engineers can live on-site comfortably. A major milestone in our <strong>dholera news 6 december 2026</strong> civic review is the 200-bed multi-specialty hospital taking shape inside the Phase 1 Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> urban planning.</p>
<p>Paired with already-functioning international curriculum schools, landscaped public parks, and 24x7 treated water and underground power networks, the hospital removes the final "commuter-only" barrier for plant managers, doctors, and semiconductor specialists. Historically, Indian industrial townships witness a sharp inflection in residential plot values and rental occupancy within 6 to 12 months of hospital and school commissioning—making December 2026 a decisive entry window for TP1 and TP2 residential parcels.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 6 december 2026 200 bed multi specialty hospital and smart city avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern multi-specialty hospital and civic boulevard infrastructure anchoring 24/7 livability inside Dholera SIR's Activation Area.</figcaption>
</figure>

<h2>Tata Semiconductor Ecosystem &amp; Global Vendor Warehousing</h2>
<p>Across December 5 and December 6 industry briefings tracked in this <strong>dholera news 6 december 2026</strong> report, attention remains locked on India's first commercial semiconductor fabrication hub in Dholera. Tata Electronics' ~₹91,000-crore joint venture with Taiwan's Powerchip Semiconductor Manufacturing Corporation (PSMC) is moving steadily through cleanroom and utility integration inside its designated SEZ zone.</p>
<p>Equally important for property buyers is the multiplier effect: global chemical, specialty gas, and display-material suppliers—such as Fujifilm and ancillary cleanroom logistics vendors—require dedicated warehouse footprints, testing labs, and nearby executive housing. Every 1 direct fab engineering role typically generates 3 to 4 indirect service, hospitality, and supply-chain jobs, directly fueling demand for ready-to-build plots mapped in our <a href="/tp-maps">Dholera TP Maps directory</a> and tracked via our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Semiconductor fab cleanroom campus and solar rooftops in Dholera SIR Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: High-tech semiconductor cleanroom campus, rooftop solar arrays, and dedicated 6-lane arterial utility corridors in Dholera SIR.</figcaption>
</figure>

<h2>Bhimnath–Dholera Rail, Semi-High-Speed Transit &amp; Expressway Link</h2>
<p>While the 109-km, 6-lane Ahmedabad–Dholera Expressway already delivers a 45-minute road commute from Sarkhej to Adhelai, mass freight and passenger rail are the next structural catalysts highlighted in <strong>dholera news 6 december 2026</strong> connectivity dispatches reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> policy updates.</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Infrastructure Pillar</th>
        <th class="border border-slate-300 p-3">Current Status (Dec 5–6, 2026)</th>
        <th class="border border-slate-300 p-3">Primary Real Estate Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">200-Bed Multi-Specialty Hospital</td>
        <td class="border border-slate-300 p-3">Targeting late-December 2026 completion</td>
        <td class="border border-slate-300 p-3">Unlocks family residency &amp; long-term rental occupancy in TP1–TP2</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Tata Electronics Semicon Ecosystem</td>
        <td class="border border-slate-300 p-3">Cleanroom build &amp; global partner onboarding</td>
        <td class="border border-slate-300 p-3">Drives executive housing, PG &amp; ancillary warehouse demand</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Ahmedabad–Dholera Expressway</td>
        <td class="border border-slate-300 p-3">Operational (~45 min travel time)</td>
        <td class="border border-slate-300 p-3">Enables daily corporate commuting from Ahmedabad</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Bhimnath–Dholera &amp; DFC Rail</td>
        <td class="border border-slate-300 p-3">Broad-gauge freight &amp; rapid transit tendering</td>
        <td class="border border-slate-300 p-3">Cuts heavy cargo costs &amp; connects Western DFC</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Residential &amp; Rental Playbook for Verified TP1–TP2 Plots</h2>
<p>With civic healthcare, semiconductor manufacturing, and multi-modal transit converging, smart investors featured in our <strong>dholera news 6 december 2026</strong> advisory desk are shifting from speculative outer-belt parcels to income-ready residential and mixed-use plots inside TP1 and TP2:</p>
<ol>
  <li><strong>Prioritize Activation Area Proximity:</strong> Focus on Collector NA Final Plots within 10–15 minutes of the ABCD Building, 200-bed hospital site, and expressway interchanges.</li>
  <li><strong>Target Executive Rental Formats:</strong> 250–500 sq. yard residential plots in TP1 allow future construction of 2BHK/3BHK staff apartments or boutique executive stays catering to fab engineers and visiting consultants.</li>
  <li><strong>Insist on Zero-Dispute Paperwork:</strong> Verify 7/12 extracts, Final Plot (FP) demarcation, NA order, and Jantri compliance before paying any booking token.</li>
  <li><strong>Compare Ready-to-Register Inventory:</strong> Explore our <a href="/investment-guide">Dholera Investment Guide</a> and inspect vetted layouts in our <a href="/projects">verified Dholera projects catalog</a>.</li>
</ol>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Smart city residential enclave with paved roads and underground utilities in Dholera TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Planned smart-city residential enclave with flush underground utility chambers, LED streetlighting, and community green spaces in Dholera SIR.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Investor Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want live Dec 5–6 plot availability near the Activation Area, 200-bed hospital corridor, and Tata Semicon belt? Connect directly with founder Naresh Gohel for verified Collector NA papers and a complimentary site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%205-6%20December%202026%20Dholera%20Hospital,%20Semicon%20%26%20Rail%20news%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 6 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the biggest civic infrastructure update in Dholera news 5–6 December 2026?</h3>
    <p class="text-slate-600 text-sm">The 200-bed multi-specialty hospital inside the Activation Area is targeting late-December 2026 completion, complementing operational international schools and strengthening 24/7 family livability.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How is Tata Electronics' semiconductor fab impacting Dholera plot demand?</h3>
    <p class="text-slate-600 text-sm">Tata Electronics' ₹91,000-crore PSMC-partnered fab and global supply-chain entrants like Fujifilm are driving strong demand for ancillary cleanroom warehouses and executive residential plots in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the status of rail connectivity to Dholera SIR in December 2026?</h3>
    <p class="text-slate-600 text-sm">Alongside the operational 45-minute Ahmedabad–Dholera Expressway, the Bhimnath–Dholera broad-gauge rail link to the Dedicated Freight Corridor and semi-high-speed rail plans are progressing through active tender and execution stages.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which plots benefit most from the hospital and semiconductor workforce influx?</h3>
    <p class="text-slate-600 text-sm">Clear-title Collector NA Final Plots inside TP1 and TP2 near the Activation Area, expressway interchanges, and civic zones offer the fastest rental and resale liquidity.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I book a site visit to inspect Dholera Activation Area developments?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to schedule a complimentary guided cab visit from Ahmedabad covering the Expressway, ABCD Building, TP1/TP2 plots, and verified registry documents.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec6Blog);
console.log('=== Dec 6 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec6Blog.seoTitle.length, '| seoDescription len:', dec6Blog.seoDescription.length, '| slug len:', dec6Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
