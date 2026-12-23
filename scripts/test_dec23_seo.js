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

const title = 'Dholera News 23 December 2026: 2027 Ground Reality, TP1–TP6 Comparison & Top 10 Buyer Search Queries';
const seoTitle = 'Dholera News 23 December 2026: 2027 Reality & Top Queries';
const seoDescription = 'Dholera News 23 December 2026: 200-bed hospital, Tata ₹91,000 Cr fab, Navagam Airport 2027 readiness, TP1–TP6 comparison, and top Google buyer queries.';
const focusKeyword = 'dholera news 23 december 2026';
const slug = 'dholera-news-23-december-2026-2027-ground-reality-tp1-tp6-buyer-queries';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec23_cover.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec23_semicon.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec23_tp1_visit.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 23 December 2026</h2>
  <p class="text-slate-700 mb-0">
    As the year closes, <strong>dholera news 23 december 2026</strong> marks a decisive transition from master-planned construction to live civic and industrial readiness for 2027. With the 200-bed multi-specialty hospital in the Activation Area targeting late-December completion, the 109-km Ahmedabad–Dholera Expressway delivering 45-minute travel, Navagam International Airport standing at roughly 80% completion under the AAI–DIACL Operations and Management agreement, and Tata Electronics anchoring the ₹91,000-crore semiconductor ecosystem alongside Fujifilm, Inox Air Products, and DHL, serious plot buyers are shifting from hype to granular due diligence. This <strong>dholera news 23 december 2026</strong> briefing breaks down every major 2027 ground-reality milestone, compares TP1 through TP6 side by side, exposes hidden development charges, and answers the top 10 Google search queries investors ask before signing a sale deed.
  </p>
</div>

<p>
  Across India’s real estate and infrastructure corridors, December 2026 is the final evaluation window before institutional commercial operations accelerate in 2027. Anyone tracking <strong>dholera news 23 december 2026</strong> will notice a sharp change in buyer behavior: speculative inquiries about distant agricultural belts are fading, while verified searches for Town Planning Scheme 1 (TP1), Town Planning Scheme 2 (TP2), Collector Non-Agricultural (NA) titles, and industrial workforce housing are climbing rapidly. Whether you are evaluating a ₹15 lakh entry-level residential plot, a ₹35 lakh mid-size family parcel, or a ₹75 lakh+ commercial-adjacent investment, understanding what is physically operational today—versus what remains on multi-year blueprints—is the single most important edge you can hold.
</p>

<h2>1. December 23, 2026 Ground-Reality Scorecard: What Is Operational Right Now</h2>
<p>
  Unlike earlier years when Dholera Special Investment Region (SIR) was judged mainly on conceptual renders, the <strong>dholera news 23 december 2026</strong> ground scorecard rests on physical, verifiable civil infrastructure inside the 22.5 sq km Phase 1 Activation Area. Official updates from <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> and state policy briefings on the <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat Chief Minister Portal</a> confirm that utility, transport, and social infrastructure are converging simultaneously for 2027 occupancy.
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>200-Bed Multi-Specialty Hospital (Late-December 2026 Target):</strong> Designed with emergency trauma care, ICU wings, diagnostics, and specialist outpatient departments inside the Activation Area, removing the historical healthcare gap for incoming engineers and families.</li>
  <li><strong>ABCD Building &amp; Integrated Command and Control Centre (ICCC):</strong> Already serving as the operational nerve center for SCADA water telemetry, automated 24/7 power distribution, smart streetlighting, and city-wide traffic and safety monitoring.</li>
  <li><strong>109-km Ahmedabad–Dholera Expressway (Operational):</strong> The 6-lane access-controlled corridor links Sarkhej / Sardar Patel Ring Road to Dholera SIR in roughly 45 minutes, turning daily commuting from Ahmedabad into a practical reality for executives and site engineers.</li>
  <li><strong>Navagam Dholera International Airport (~80% Complete):</strong> With the 3,200-meter Code 4E runway, taxiways, and Air Traffic Control (ATC) tower physically completed and the AAI–DIACL Operations and Management agreement executed, cargo and passenger readiness is lined up for early 2027.</li>
  <li><strong>Subterranean Plug-and-Play Utilities:</strong> Potable water lines, recycled industrial water networks, stormwater drains, underground 66kV/220kV power cables, and optical fiber ducts are already buried beneath the wide paved arterial roads of TP1 and TP2.</li>
</ul>

<p>
  For buyers comparing <a href="/infrastructure">Dholera SIR infrastructure progress</a> against traditional urban outskirts, the difference lies in front-loaded engineering. Every major road in the Activation Area was laid alongside its underground utility corridor, eliminating the post-construction digging and waterlogging that plague unplanned Indian suburbs.
</p>

<h2>2. Tata ₹91,000 Crore Semiconductor Fab &amp; Global Supply-Chain Ecosystem</h2>
<p>
  The biggest structural driver behind <strong>dholera news 23 december 2026</strong> is industrial job creation rather than weekend speculation. Tata Electronics’ ₹91,000-crore 300mm semiconductor wafer fabrication facility—being built in partnership with Taiwan’s Powerchip Semiconductor Manufacturing Corporation (PSMC)—has catalyzed an entire tier-one supplier ecosystem inside Dholera SIR.
</p>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 23 december 2026 semiconductor manufacturing campus and six lane avenue" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Modern cleanroom manufacturing infrastructure and solar-powered industrial avenues anchoring Dholera SIR's 2027 semiconductor ecosystem.</figcaption>
</figure>

<p>
  A wafer fab cannot operate in isolation; it requires ultra-pure chemicals, specialty industrial gases, precision logistics, and uninterrupted grid power. That is why the arrival of global industrial partners—including Fujifilm for semiconductor materials, Inox Air Products for ultra-high-purity industrial gases, and DHL for specialized high-tech supply-chain logistics—matters so much to land investors. Each anchor facility brings thousands of skilled engineers, technicians, quality-assurance specialists, and vendor managers who need housing, schools, clinics, and retail conveniences within a 10-to-15-minute radius.
</p>

<p>
  When combined with the operational 300 MW+ solar power infrastructure and dedicated industrial water treatment plants, Dholera has crossed the credibility threshold for multinational boardrooms. In practical terms for plot buyers, industrial occupancy creates rental yields and end-user resale liquidity—two pillars that pure land banking never offered.
</p>

<h2>3. TP1 to TP6 Deep-Dive Comparison: Where Should You Actually Buy?</h2>
<p>
  One of the highest-volume search categories in <strong>dholera news 23 december 2026</strong> is the difference between Town Planning Scheme 1 (TP1), TP2, TP3, TP4, TP5, and TP6. Many buyers hear sales pitches claiming that "all of Dholera is the same," which is factually incorrect and financially dangerous. Before reviewing <a href="/tp-maps">official Dholera TP1 to TP6 master plan maps</a>, study how each zone actually stands as of December 2026:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">TP Zone</th>
        <th class="px-4 py-3">Ground Status (Dec 2026)</th>
        <th class="px-4 py-3">Primary Land Use</th>
        <th class="px-4 py-3">Ideal Horizon</th>
        <th class="px-4 py-3">Buyer Suitability</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP1 (Activation Core)</td>
        <td class="px-4 py-3">Roads, SCADA utilities, ABCD, hospital &amp; civic core active</td>
        <td class="px-4 py-3">Residential, High-Access Corridor, Commercial</td>
        <td class="px-4 py-3">1–3 Years</td>
        <td class="px-4 py-3">Immediate construction, rental &amp; high-liquidity buyers</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 (Industrial &amp; Mixed)</td>
        <td class="px-4 py-3">Activation overlap, industrial arterials &amp; fab ecosystem</td>
        <td class="px-4 py-3">Industrial, Logistics, Workforce Housing</td>
        <td class="px-4 py-3">2–5 Years</td>
        <td class="px-4 py-3">Industrial-adjacent plots, co-living &amp; staff housing</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP3 &amp; TP4</td>
        <td class="px-4 py-3">Finalized TP boundaries; internal trunk infra phased</td>
        <td class="px-4 py-3">Residential &amp; Knowledge/IT Zones</td>
        <td class="px-4 py-3">5–8 Years</td>
        <td class="px-4 py-3">Patient medium-term appreciation investors</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP5 &amp; TP6</td>
        <td class="px-4 py-3">Early planning / agricultural-belt transition</td>
        <td class="px-4 py-3">Future Residential, Recreation &amp; Solar Buffer</td>
        <td class="px-4 py-3">8–12+ Years</td>
        <td class="px-4 py-3">Only deep-pocket institutional land bankers</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  Notice the sharp split: TP1 and the Activation Area portion of TP2 already have physical asphalt roads, streetlights, storm drainage, and sub-surface utility chambers. By contrast, unapproved parcels outside sanctioned TP boundaries—or distant plots marketed as "Dholera Smart City" 25 km away near coastal villages—do not receive DICDL municipal services. Always cross-check the exact Final Plot (FP) number and Survey Number on the Gujarat Town Planning record before paying a single rupee.
</p>

<h2>4. Budget Allocation Framework: ₹15L, ₹35L, and ₹75L+ Plot Strategies</h2>
<p>
  In our <strong>dholera news 23 december 2026</strong> advisory desk reviews, buyers consistently ask what size and zone fit their capital without over-leveraging. A disciplined budget framework prevents you from buying an oversized illiquid parcel in an unserviced belt when a smaller, fully titled plot in TP1 or TP2 would outperform on both safety and exit speed.
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>₹15 Lakh Budget Bracket:</strong> Target compact 150–250 sq. yard Collector NA residential plots in vetted private plotted societies inside TP1 or Activation-adjacent TP2. Prioritize clear 7/12 extract, demarcated concrete boundaries, and internal paved road connectivity over flashy brochure promises.</li>
  <li><strong>₹35 Lakh Budget Bracket:</strong> Ideal for 300–500 sq. yard corner or park-facing residential plots along 18m–24m sector roads in TP1/TP2, or two contiguous plots allowing future villa or dual-unit executive rental construction for fab professionals.</li>
  <li><strong>₹75 Lakh+ Budget Bracket:</strong> Suited for larger mixed-use, commercial-corridor, or high-FSI residential-cum-retail parcels near the Expressway interchange, Navagam Airport approach, or Activation Area civic nodes. At this ticket size, insist on a full legal title search covering 30 years of revenue history.</li>
</ul>

<p>
  For step-by-step title verification checklists and stamp-duty rules, explore our <a href="/investment-guide">Dholera Smart City investment guide</a> or browse currently vetted <a href="/projects">Collector NA plotted projects in Dholera SIR</a>.
</p>

<h2>5. Hidden Charges Exposed: EDC, IFMS, PLC, and Registry Costs</h2>
<p>
  A major reason first-time buyers get surprised in <strong>dholera news 23 december 2026</strong> transactions is quoting confusion between "basic land rate per sq. yard" and "all-inclusive landed cost." Unscrupulous brokers advertise an artificially low base price, then add hefty surcharges at allotment or possession. Always demand a written cost sheet separating:
</p>

<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>External Development Charges (EDC) &amp; Internal Development Charges (IDC):</strong> Confirm whether road paving, boundary walling, water lines, and transformer cabling are already included in the quoted rate or billed separately.</li>
  <li><strong>Interest-Free Maintenance Security (IFMS) &amp; Society Corpus:</strong> Verify how many years of security, horticulture, and streetlighting upkeep are covered, and whether the society maintenance fund is held transparently.</li>
  <li><strong>Preferential Location Charges (PLC):</strong> Corner plots, east-facing plots, and 24m/30m road-facing plots often carry 5%–15% PLC; lock this in writing on day one.</li>
  <li><strong>Stamp Duty, Registration &amp; Legal Documentation:</strong> Budget ~5.9%–6.9% (depending on female co-owner registration concessions in Gujarat) for government stamp duty, e-registration fees, and independent advocate title scrutiny.</li>
</ol>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 23 december 2026 property advisor reviewing TP1 zoning map with investors" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">On-ground verification of Town Planning Final Plot boundaries, concrete pillars, and flush utility chambers in Dholera SIR TP1.</figcaption>
</figure>

<h2>6. Top 10 Google Search Queries on Dholera News 23 December 2026 (Answered)</h2>
<p>
  To help serious investors cut through clickbait videos and outdated forum posts, here are the exact answers to the top 10 Google search queries shaping <strong>dholera news 23 december 2026</strong>:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. Is Dholera Airport opening in 2027?</strong> Navagam International Airport is roughly 80% complete with its 3,200m runway and ATC tower finished; under the AAI–DIACL O&amp;M framework, commercial and cargo readiness targets early 2027.</li>
  <li><strong>2. When will the 200-bed Dholera hospital open?</strong> Construction targets late-December 2026 completion, bringing ICU, emergency, and specialist OPD care directly into the Activation Area for 2027 residents.</li>
  <li><strong>3. Can non-farmers buy land in Dholera SIR?</strong> Yes—provided the plot holds a valid Collector Non-Agricultural (NA) order and clear title. Never buy agricultural-status land as a non-farmer in Gujarat.</li>
  <li><strong>4. Which is better: TP1 or TP2?</strong> TP1 leads in civic/residential readiness (ABCD, hospital, schools, wide parks), while TP2 offers strong proximity to industrial zones and the semiconductor ecosystem.</li>
  <li><strong>5. How long is the drive from Ahmedabad to Dholera now?</strong> Around 45 minutes via the operational 109-km, 6-lane Ahmedabad–Dholera Expressway.</li>
  <li><strong>6. What is the impact of Tata’s ₹91,000 Cr fab?</strong> It anchors long-term high-skill employment and attracts global suppliers like Fujifilm, Inox Air Products, and DHL, driving genuine housing and commercial demand.</li>
  <li><strong>7. Are there hidden charges when buying a plot?</strong> Watch out for separate EDC/IDC, IFMS, PLC, and GST on development services—always insist on an all-inclusive written breakup.</li>
  <li><strong>8. What documents prove a plot is genuine?</strong> 7/12 extract, Collector NA order, approved TP/FP layout sanction, 30-year Title Search Report, and registered Sale Deed.</li>
  <li><strong>9. Is Dholera good for 2-year quick flipping?</strong> No. Treat Dholera as a 3-to-7-year infrastructure-backed wealth asset; short-term speculative flipping carries brokerage friction.</li>
  <li><strong>10. How do I verify a plot before paying token money?</strong> Visit the physical site, match GPS coordinates with the TP map, and have an independent revenue advocate verify the Collector NA order.</li>
</ul>

<h2>7. Frequently Asked Questions (FAQ) on Dholera News 23 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the biggest highlight in Dholera news 23 December 2026 for homebuyers?</h3>
    <p class="text-slate-600 text-sm">The convergence of social and industrial readiness for 2027—specifically the 200-bed multi-specialty hospital targeting late-December 2026 completion, operational 45-minute Ahmedabad–Dholera Expressway travel, Navagam Airport at ~80% completion, and Tata’s ₹91,000-crore semiconductor ecosystem.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Which Town Planning scheme is safest to buy in Dholera as of December 2026?</h3>
    <p class="text-slate-600 text-sm">TP1 and the Activation Area corridor of TP2 are the safest zones because underground power, SCADA water, stormwater drains, and 6-lane paved roads are already built on the ground, reducing execution risk compared to TP3–TP6.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Why is Collector NA certification mandatory before paying any booking amount?</h3>
    <p class="text-slate-600 text-sm">Under Gujarat revenue law, non-agriculturalists cannot legally own agricultural land. A valid Collector NA order proves the parcel is legally converted for residential or commercial use, ensuring clean e-registration and bankable title.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How does the Ahmedabad–Dholera Expressway change Dholera’s 2027 investment case?</h3>
    <p class="text-slate-600 text-sm">Cutting travel time to roughly 45 minutes integrates Dholera directly into Ahmedabad’s industrial and residential commuter shed, enabling engineers, consultants, and families to live or operate between both cities daily.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What hidden costs should plot buyers check in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Always verify whether External Development Charges (EDC), Internal Development Charges (IDC), Preferential Location Charges (PLC), IFMS maintenance deposits, and stamp duty/registration fees are included or billed extra.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Are international companies really setting up operations alongside Tata Electronics?</h3>
    <p class="text-slate-600 text-sm">Yes. Beyond Tata Electronics’ ₹91,000-crore fab with PSMC, ecosystem partners including Fujifilm, Inox Air Products, and DHL are anchoring materials, ultra-pure gases, and high-tech logistics inside Dholera SIR.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is a realistic budget to enter Dholera SIR in late 2026?</h3>
    <p class="text-slate-600 text-sm">Disciplined entry starts around ₹15 lakh for compact Collector NA residential plots in vetted TP1/TP2 societies, ₹35 lakh for prime sector-road or dual-plot family parcels, and ₹75 lakh+ for commercial-corridor or high-FSI assets.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How can I inspect a Dholera plot and verify its TP boundaries in person?</h3>
    <p class="text-slate-600 text-sm">You can book a free guided site visit from Ahmedabad with founder Naresh Gohel (+91 82004 48270) to physically inspect TP1 and TP2 plots, review Collector NA records, and compare real-time development on the ground.</p>
  </div>
</div>

<div class="bg-slate-900 text-white p-6 rounded-2xl my-8">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Book Your Verified Dholera SIR Site Visit &amp; Title Check</h2>
  <p class="text-slate-300 mb-4">
    Do not rely on hearsay or unverified maps. Speak directly with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong> for transparent TP1 &amp; TP2 plot comparisons, Collector NA document verification, and a complimentary site-visit cab from Ahmedabad.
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
