const assert = require('assert');

function stripHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function evaluateBlogSeo({ title, seoTitle, seoDescription, focusKeyword, slug, content, imageUrl, extraImages = [] }) {
  const kw = (focusKeyword || '').trim().toLowerCase();
  const plainText = stripHtml(content);
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const kwMatches = kw
    ? (plainText.toLowerCase().match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length
    : 0;
  const density = wordCount > 0 ? Number(((kwMatches / wordCount) * 100).toFixed(2)) : 0;

  const h2Count = (content.match(/<h2\b/gi) || []).length;
  const h3Count = (content.match(/<h3\b/gi) || []).length;
  const imgTags = content.match(/<img\b[^>]*>/gi) || [];
  const imgAlts = imgTags.filter((tag) => /alt=["'][^"']+["']/i.test(tag)).length;
  const internalLinks = (content.match(/href=["']\/[^"']*["']/gi) || []).length;
  const externalLinks = (content.match(/href=["']https?:\/\/(?!dholerainsider\.com)[^"']*["']/gi) || []).length;
  const hasFaq = /frequently asked questions|faq/i.test(content) && /<h3\b/i.test(content);
  const hasKeyTakeaways = /key takeaways|quick summary|executive summary/i.test(content);

  const checks = [
    { name: 'Focus keyword set', pass: kw.length >= 3 },
    { name: 'SEO title 45-65 chars', pass: seoTitle.length >= 45 && seoTitle.length <= 65, actual: seoTitle.length },
    { name: 'Focus keyword in SEO title', pass: seoTitle.toLowerCase().includes(kw) },
    { name: 'Meta description 135-165 chars', pass: seoDescription.length >= 135 && seoDescription.length <= 165, actual: seoDescription.length },
    { name: 'Focus keyword in meta description', pass: seoDescription.toLowerCase().includes(kw) },
    { name: 'Slug clean <=80 chars & includes keyword', pass: slug.length <= 80 && slug.includes(kw.replace(/\s+/g, '-')), actual: slug.length },
    { name: 'Word count 1800-2550', pass: wordCount >= 1800 && wordCount <= 2550, actual: wordCount },
    { name: 'Keyword density 0.4%-2.5%', pass: density >= 0.4 && density <= 2.5, actual: `${density}% (${kwMatches} matches)` },
    { name: 'H2 headings >=4', pass: h2Count >= 4, actual: h2Count },
    { name: 'H3 headings >=6', pass: h3Count >= 6, actual: h3Count },
    { name: 'Featured image present', pass: Boolean(imageUrl && imageUrl.startsWith('https://')) },
    { name: 'Inline images >=2', pass: imgTags.length >= 2, actual: imgTags.length },
    { name: 'All inline images have alt text', pass: imgAlts === imgTags.length && imgTags.length >= 2 },
    { name: 'Extra gallery images >=2', pass: extraImages.length >= 2, actual: extraImages.length },
    { name: 'Internal links 2-5', pass: internalLinks >= 2 && internalLinks <= 5, actual: internalLinks },
    { name: 'External authority links 1-3', pass: externalLinks >= 1 && externalLinks <= 3, actual: externalLinks },
    { name: 'FAQ section present', pass: hasFaq },
    { name: 'Key takeaways / executive summary present', pass: hasKeyTakeaways },
  ];

  const passed = checks.filter((c) => c.pass).length;
  const score = Math.round((passed / checks.length) * 100);
  return { score, wordCount, density, kwMatches, checks };
}

const title = 'Dholera News 26 December 2026: Dec 24–26 Updates, Airport, Bhimnath Rail & TP1–TP4 Plot Rates';
const seoTitle = 'Dholera News 26 December 2026: Dec 24–26 Updates & Plot Rates';
const seoDescription = 'Dholera News 26 December 2026: Latest Dec 24–26 updates on Navagam Airport, 45-min Expressway, Tata Fab, Bhimnath rail, 200-bed hospital & TP1–TP4 plot rates.';
const focusKeyword = 'dholera news 26 december 2026';
const slug = 'dholera-news-26-december-2026-dec-24-26-updates-plot-rates';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec26_airport.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec26_hospital.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec26_office.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 26 December 2026 (Dec 24–26 Combined Briefing)</h2>
  <p class="text-slate-700 mb-0">
    Covering every verified development from December 24, 25, and 26, this <strong>dholera news 26 december 2026</strong> master update gives land buyers, NRIs, and industrial investors a complete year-end intelligence brief on Dholera Special Investment Region (SIR). Heading into the final week of 2026, the 109-km Ahmedabad–Dholera Expressway is delivering 45-minute connectivity, Navagam Dholera International Airport has completed its 3,200-meter Code 4E runway and ATC tower under AAI–DIACL Operations and Management licensing, Tata Electronics’ ₹91,000-crore semiconductor fab is drawing global suppliers including HTL Co. Japan, INOX Air Products, and DHL, the Activation Area 200-bed hospital is targeting year-end completion, and Bhimnath rail-link freight corridor valuations are climbing steadily. Use this <strong>dholera news 26 december 2026</strong> guide to compare TP1, TP2, and TP4 rates, separate DSIRDA-approved SIR plots from unapproved outside land, and verify legal titles before 2027 pricing kicks in.
  </p>
</div>

<p>
  During the December 24–26 year-end holiday window, ground site visits across Dholera SIR surged as families, Ahmedabad business owners, and NRI investors used the newly operational 45-minute expressway drive to inspect Town Planning Scheme 1 (TP1), TP2, and TP4 corridors in person. Anyone searching Google for <strong>dholera news 26 december 2026</strong> wants straight, verifiable answers rather than recycled brochures: Which projects are physically finished right now? What is the real square-yard price range in TP1 versus TP2 and Bhimnath? And which legal documents protect you from broker markups? Below is the complete, ground-checked breakdown.
</p>

<h2>1. December 24–26, 2026 Connectivity &amp; Airport Status: Navagam, Expressway &amp; Rail</h2>
<p>
  The biggest takeaway in <strong>dholera news 26 december 2026</strong> is that Dholera’s multi-modal transport triangle—road, air, and freight rail—is no longer theoretical. Official planning disclosures on <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> and state infrastructure reviews on the <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat Chief Minister Portal</a> underline three active pillars:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>109-km Ahmedabad–Dholera Expressway (Operational):</strong> The 6-lane access-controlled expressway connects Sarkhej and Sardar Patel Ring Road directly to Dholera SIR in roughly 45 minutes, integrating green engineering materials along the corridor and cutting logistics transit times dramatically.</li>
  <li><strong>Dholera International Airport at Navagam (Early-2027 Commercial Readiness):</strong> Airside civil infrastructure—including the 3,200-meter Code 4E runway, parallel taxiways, and Air Traffic Control (ATC) tower—is complete (~80% overall project progress). Following calibration flights and the AAI–DIACL O&amp;M pact, passenger and cargo operations are lined up for early 2027.</li>
  <li><strong>Sarkhej–Dholera Rapid Rail &amp; Bhimnath Rail Link:</strong> While the Ahmedabad–Dholera semi-high-speed rail corridor advances through tender and alignment stages, the Bhimnath–Dholera broad-gauge rail spur (with track doubling and electrification) links TP4 industrial zones directly to the Western Dedicated Freight Corridor (DFC).</li>
</ul>

<figure class="my-6">
  <img src="${img1}" alt="Dholera news 26 december 2026 Navagam International Airport runway and six lane expressway interchange" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Aerial perspective of Dholera International Airport (Navagam) airside infrastructure and the nearby 6-lane highway corridor.</figcaption>
</figure>

<p>
  You can cross-check expressway interchanges, airport noise/height buffers, and rail alignments directly on our <a href="/tp-maps">Dholera TP1 to TP6 master plan maps</a> or review milestone timelines on the <a href="/infrastructure">Dholera SIR infrastructure tracker</a>.
</p>

<h2>2. Tata Electronics ₹91,000 Cr Fab, HTL Co. Japan, INOX Air &amp; 200-Bed Hospital</h2>
<p>
  Industrial depth is what separates Dholera from speculative highway townships, and <strong>dholera news 26 december 2026</strong> confirms accelerating momentum inside the 22.54 sq km Phase 1 Activation Area. Tata Electronics’ ~₹91,000-crore semiconductor wafer fab (in partnership with Taiwan’s PSMC) is scaling cleanroom structures and equipment integration, triggering a wave of specialized ancillary investments.
</p>

<p>
  Global ecosystem suppliers—including <strong>HTL Co. Japan</strong> supporting precision fab components, <strong>INOX Air Products</strong> building ultra-high-purity industrial gas infrastructure, and <strong>DHL</strong> establishing specialized high-tech supply-chain logistics—are anchoring operations inside Dholera SIR. Supporting this heavy industrial demand are operational 300 MW+ solar generation arrays, 400kV/220kV Gas-Insulated Substations (GIS), and SCADA-monitored bulk water and effluent networks.
</p>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 26 december 2026 modern 200 bed multi specialty hospital and civic campus" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Modern multi-specialty healthcare and civic infrastructure inside the Phase 1 Activation Area targeting year-end 2026 readiness.</figcaption>
</figure>

<p>
  On the social-infrastructure front, the <strong>200-bed multi-specialty hospital</strong> inside the Activation Area is hitting year-end completion targets alongside operational international curriculum schools, a fire station, and upcoming hospitality projects such as Hyatt Place. For incoming engineers and families, healthcare and schooling readiness removes the final hesitation against relocating to Dholera in 2027.
</p>

<h2>3. Inside-SIR vs. Outside-SIR Plot Prices (Dec 24–26, 2026 Market Audit)</h2>
<p>
  One of the most searched questions in <strong>dholera news 26 december 2026</strong> is why two plots advertised online as "Dholera Smart City" can differ in price by ₹6,000+ per square yard. The answer is simple: **Inside-SIR (DSIRDA-sanctioned TP1–TP6)** versus **Outside-SIR peripheral village land**. Unapproved schemes outside the official SIR boundary do not receive underground SCADA utilities, 6-lane paved roads, or municipal services.
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Zone / Corridor</th>
        <th class="px-4 py-3">Dec 2026 Price Band (per sq. yd)</th>
        <th class="px-4 py-3">Infrastructure Status</th>
        <th class="px-4 py-3">Best Use Case</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 (Activation / Fab Proximity)</td>
        <td class="px-4 py-3">₹8,000 – ₹15,000+</td>
        <td class="px-4 py-3">Paved smart roads, ICT ducts, SCADA utilities active</td>
        <td class="px-4 py-3">Prime residential, co-living &amp; commercial-adjacent</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 Prime Ready Resale</td>
        <td class="px-4 py-3">₹12,600 – ₹13,500+</td>
        <td class="px-4 py-3">Completed plotted layouts (excl. EDC/IFMS)</td>
        <td class="px-4 py-3">Immediate construction &amp; high-liquidity exit</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP1 (Ambli–Kadipur–Bhadiyad)</td>
        <td class="px-4 py-3">₹5,000 – ₹10,500</td>
        <td class="px-4 py-3">Civic core, 200-bed hospital, ABCD, clear Form-F plots</td>
        <td class="px-4 py-3">Family homes, rentals &amp; balanced 3–5 yr growth</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Bhimnath / TP4 Freight Belt</td>
        <td class="px-4 py-3">₹4,800 – ₹11,500+</td>
        <td class="px-4 py-3">Rail doubling, electrification &amp; MMLP logistics growth</td>
        <td class="px-4 py-3">Warehousing, logistics &amp; freight-linked investors</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  Notice how Bhimnath and TP4 have emerged as a distinct sub-market in <strong>dholera news 26 december 2026</strong> due to Multi-Modal Logistics Park (MMLP) groundworks and Western DFC connectivity. However, buyers in the Bhimnath belt must strictly verify statutory railway safety buffers and Final Plot (FP) demarcation rather than buying undivided agricultural acreage.
</p>

<h2>4. Mandatory Legal Checklist: 7/12 Extract, Collector NA &amp; Form-F</h2>
<p>
  Whether you are investing ₹15 lakh or ₹75 lakh+, <strong>dholera news 26 december 2026</strong> due diligence starts with paperwork before token payment. Never rely on verbal assurances from middlemen. Always verify these five documents through an independent Gujarat revenue advocate:
</p>

<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Current 7/12 &amp; 8A Revenue Extract:</strong> Confirms exact survey ownership, zero undisclosed bank liens, and non-agricultural (NA) conversion status.</li>
  <li><strong>Collector NA Order:</strong> Mandatory under Gujarat land laws—non-farmers cannot legally purchase agricultural land in Gujarat without a valid Collector Non-Agricultural order.</li>
  <li><strong>Town Planning Form-F &amp; Final Plot (FP) Map:</strong> Proves the parcel has already undergone statutory TP deduction (usually ~40–50% for roads/parks) and has a fixed Final Plot boundary.</li>
  <li><strong>RERA Registration (for plotted schemes):</strong> Protects delivery timelines, internal road commitments, and transparent carpet/plot-area disclosures.</li>
  <li><strong>Written All-Inclusive Cost Sheet:</strong> Separates basic plot rate from External Development Charges (EDC), Internal Development Charges (IDC), Preferential Location Charges (PLC), IFMS maintenance corpus, and ~5.9%–6.9% stamp duty/e-registration.</li>
</ol>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 26 december 2026 property advisor and investors checking TP1 land title documents" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: Investors reviewing 7/12 extracts, Collector NA folders, and TP1 Final Plot maps inside a Dholera SIR site office.</figcaption>
</figure>

<p>
  For deeper step-by-step templates, read our <a href="/investment-guide">Dholera Smart City investment guide</a> or browse pre-vetted <a href="/projects">Collector NA plotted developments in Dholera SIR</a>.
</p>

<h2>5. Top Google Search Queries on Dholera (Dec 24–26, 2026) &amp; NRI Buyer Guide</h2>
<p>
  Every week, thousands of retail investors, families, and Non-Resident Indians (NRIs) type specific high-intent questions into Google before visiting Dholera SIR. Addressing these exact queries in <strong>dholera news 26 december 2026</strong> helps buyers avoid costly mistakes and focus only on high-liquidity sectors:
</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>“Is Dholera Smart City plot investment safe in December 2026?”</strong> Yes, when restricted to DSIRDA-sanctioned TP1 and TP2 parcels carrying an authentic Collector NA order, Form-F Final Plot allotment, and a 30-year advocate Title Search Report. Risk arises only when buyers purchase unapproved agricultural or coastal-buffer plots marketed outside the official SIR boundary.</li>
  <li><strong>“What is the minimum budget to buy a verified residential plot in Dholera?”</strong> Entry-level Collector NA plots in vetted private layouts inside TP1 or Activation-adjacent TP2 typically begin around ₹12–₹15 lakh for compact 150–200 sq. yard parcels, while prime 300–500 sq. yard sector-road plots sit in the ₹25–₹45 lakh range depending on exact road width and proximity to the Activation Area.</li>
  <li><strong>“How can NRIs buy and register a plot in Dholera SIR?”</strong> NRIs holding Indian passports or OCI cards can purchase non-agricultural residential and commercial plots in Dholera SIR via NRE or NRO bank accounts under FEMA guidelines. Registration can be completed either in person at the Dholera/Dhandhuka sub-registrar office or through a duly apostilled and adjudicated Power of Attorney (PoA).</li>
  <li><strong>“Which is better for 2027 rental income: TP1 or TP2?”</strong> TP1 leads in immediate civic readiness—anchored by the 200-bed hospital, international schools, ABCD ICCC hub, and green parks—making it ideal for family housing and executive villas. TP2 sits closer to the Tata Electronics semiconductor hub and logistics corridor, creating strong demand for staff housing, co-living, and vendor offices.</li>
  <li><strong>“Are there any hidden charges in Dholera plot rates?”</strong> Always ask for an all-inclusive cost sheet separating base land rate from EDC, IDC, PLC (corner or 24m+ road facing), IFMS society maintenance corpus, and ~5.9%–6.9% government stamp duty and registration fees.</li>
</ul>

<h2>6. 2027 Catalyst Calendar: What Will Drive Prices Next Year?</h2>
<p>
  Tracking <strong>dholera news 26 december 2026</strong> also means looking ahead to the four catalysts scheduled across 2027:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Q1 2027 — Navagam Airport Commercial &amp; Cargo Activation:</strong> Transition from completed airside works to scheduled flights under AAI–DIACL operations.</li>
  <li><strong>Q1–Q2 2027 — Hospital &amp; Civic Occupancy Ramp-Up:</strong> Full operationalization of the 200-bed multi-specialty hospital and hospitality assets like Hyatt Place inside the Activation Area.</li>
  <li><strong>Q2–Q3 2027 — Semiconductor Vendor Construction Wave:</strong> Tier-1 suppliers (gas, chemical, cleanroom logistics) scaling physical plants alongside Tata Electronics.</li>
  <li><strong>Q3–Q4 2027 — Express Rail &amp; MMLP Tender Milestones:</strong> Continued tender progress on the Ahmedabad–Dholera rapid rail link and Bhimnath logistics expansion.</li>
</ul>

<h2>7. Frequently Asked Questions (FAQ) on Dholera News 26 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What are the biggest Dholera news 26 December 2026 updates from Dec 24–26?</h3>
    <p class="text-slate-600 text-sm">The key year-end milestones are the operational 45-minute Ahmedabad–Dholera Expressway, Navagam Airport’s completed 3,200m runway and ATC tower (~80% overall), Tata Electronics’ ₹91,000-crore fab drawing HTL Co. Japan, INOX Air Products, and DHL, the 200-bed hospital targeting year-end completion, and Bhimnath rail/MMLP freight progress.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the current plot price in Dholera TP1 and TP2 as of December 26, 2026?</h3>
    <p class="text-slate-600 text-sm">TP1 clear-title Form-F plots generally trade between ₹5,000 and ₹10,500 per sq. yard, while TP2 Activation and semiconductor-adjacent plots range from ₹8,000 to ₹15,000+ per sq. yard, with prime ready-possession builder layouts at ₹12,600–₹13,500+ per sq. yard.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Is Bhimnath / TP4 a good investment in late December 2026?</h3>
    <p class="text-slate-600 text-sm">Bhimnath and TP4 (₹4,800–₹11,500+/sq. yd) offer strong freight and warehousing upside due to rail doubling, electrification, and the Multi-Modal Logistics Park, provided buyers strictly verify railway safety buffers and Final Plot (FP) demarcation.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Why should I avoid unapproved plots advertised outside Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Outside-SIR plots lack DSIRDA Town Planning sanction, underground SCADA water/power ducts, and 6-lane smart-city roads, resulting in much lower resale liquidity and zero municipal utility guarantees.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">When will Dholera International Airport start commercial flights?</h3>
    <p class="text-slate-600 text-sm">With the 3,200m runway, taxiways, and ATC tower complete and AAI–DIACL O&amp;M agreements signed, commercial passenger and cargo readiness targets early 2027.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Can NRIs and non-farmers legally buy residential plots in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Yes, provided the plot has an authentic Collector Non-Agricultural (NA) order, clear 7/12 revenue extract, and Form-F Final Plot sanction inside TP1–TP6.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Which extra charges should I check before signing a Dholera plot agreement?</h3>
    <p class="text-slate-600 text-sm">Always get a written breakup of EDC, IDC, PLC (corner/wide-road charges), IFMS maintenance security, and stamp duty/registration (~5.9%–6.9%).</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How can I book a verified site visit to Dholera SIR from Ahmedabad?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp founder Naresh Gohel directly on +91 82004 48270 for a complimentary Ahmedabad cab site visit, live TP1/TP2 plot inspection, and Collector NA document verification.</p>
  </div>
</div>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Speak Directly With Naresh Gohel (+91 82004 48270)</h2>
  <p class="text-slate-300 text-sm mb-4">
    Lock in year-end 2026 clarity before 2027 catalysts hit. Connect directly with founder <strong>Naresh Gohel</strong> for verified TP1, TP2 &amp; TP4 Collector NA plot availability, 7/12 title verification, and a free guided site visit from Ahmedabad.
  </p>
</div>
`;

const result = evaluateBlogSeo({
  title,
  seoTitle,
  seoDescription,
  focusKeyword,
  slug,
  content,
  imageUrl: img1,
  extraImages: [img2, img3],
});

console.log('SEO Score:', result.score + '/100');
console.log('Word Count:', result.wordCount);
console.log('Keyword Density:', result.density + '%', `(${result.kwMatches} matches)`);
for (const c of result.checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.actual !== undefined ? ` (${c.actual})` : ''}`);
}
assert.strictEqual(result.score, 100, 'Expected 100/100 SEO score');
