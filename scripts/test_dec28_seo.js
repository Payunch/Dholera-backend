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

const title = 'Dholera News 28 December 2026: Rapid Rail Tender, Tata Fab Timeline, Industrial vs Residential Plots & 2027 Guide';
const seoTitle = 'Dholera News 28 December 2026: Rapid Rail, Fab & Plot Guide';
const seoDescription = 'Dholera News 28 December 2026: ₹20,667 Cr Ahmedabad–Dholera Rapid Rail (Jan 18 tender), Tata ₹91,526 Cr fab timeline, industrial vs residential plots & 2027 guide.';
const focusKeyword = 'dholera news 28 december 2026';
const slug = 'dholera-news-28-december-2026-rapid-rail-fab-plot-guide';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec28_rail.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec28_industrial.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec28_twilight.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 28 December 2026</h2>
  <p class="text-slate-700 mb-0">
    Entering the final three days of the year, <strong>dholera news 28 december 2026</strong> brings crucial clarity for investors tracking rapid rail tenders, semiconductor manufacturing timelines, and industrial-versus-residential plot allocation inside Dholera Special Investment Region (SIR). With the ₹20,667-crore Ahmedabad (Sarkhej)–Dholera semi-high-speed double-line rail corridor (~134 km linking Ahmedabad, Dholera SIR, Navagam Airport, and Lothal) seeing its major ₹18,900+ crore EPC tender window extended to January 18, 2027, Tata Electronics’ ₹91,526-crore PSMC-partnered wafer fab advancing into cleanroom setup and tool installation toward mid-2028 commercial output (55nm/90nm scaling to 28nm), and global vendors like HTL Co. Japan, Fujifilm, INOX Air Products, and DHL securing TP2 footprints, Collector NA inventory in TP1 and TP2 is tightening ahead of 2027. This <strong>dholera news 28 december 2026</strong> briefing breaks down every verified update, compares industrial/logistics plots against residential plots, and answers the top Google search queries.
  </p>
</div>

<p>
  On Monday, December 28, 2026, land market activity across Dholera SIR reflects a clear institutional shift. Instead of chasing unverified promises, buyers researching <strong>dholera news 28 december 2026</strong> want concrete timelines on rail connectivity, semiconductor node roadmaps, and which plot category delivers the best risk-adjusted return between 2027 and 2030. Below is the complete, ground-checked intelligence report.
</p>

<h2>1. Ahmedabad–Dholera Rapid Rail (₹20,667 Cr) &amp; Bhimnath Freight Link Update</h2>
<p>
  While the operational 109-km, 6-lane Ahmedabad–Dholera Expressway already delivers a 45-to-60-minute road commute, rail connectivity is the next multi-decade multiplier highlighted in <strong>dholera news 28 december 2026</strong>. According to state planning frameworks on <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> and industrial updates via <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO Portal</a>, two distinct rail corridors are advancing in parallel:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Sarkhej–Dholera Semi-High-Speed Double-Line Rail (₹20,667 Crore):</strong> Spanning ~134 km to connect Ahmedabad, Dholera SIR, Navagam International Airport, and Lothal, the flagship ~₹18,900+ crore EPC tender deadline has been extended to <strong>January 18, 2027</strong> to accommodate detailed bidder processing, with full corridor completion targeted toward 2030–31.</li>
  <li><strong>Bhimnath–Dholera Broad-Gauge Freight Spur:</strong> Track doubling, electrification, and Multi-Modal Logistics Park (MMLP) groundworks are actively connecting Dholera’s TP4 industrial belt directly to India’s Western Dedicated Freight Corridor (DFC) and nearby coastal ports.</li>
  <li><strong>Navagam Airport Synergy:</strong> With primary runway (3,200m Code 4E) and ATC tower works complete (~80% overall) and AAI–DIACL O&amp;M agreements signed, early-2027 aviation readiness pairs seamlessly with expressway and future rapid-rail transit.</li>
</ul>

<figure class="my-6">
  <img src="${img1}" alt="Dholera news 28 december 2026 rapid rail viaduct and six lane expressway" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Integrated transit vision pairing elevated rapid-rail transit with Dholera SIR's 6-lane expressway network.</figcaption>
</figure>

<p>
  Inspect every rail alignment, expressway interchange, and airport buffer zone on our <a href="/tp-maps">Dholera TP1 to TP6 maps</a> or monitor milestone trackers on our <a href="/infrastructure">Dholera Infrastructure hub</a>.
</p>

<h2>2. Tata ₹91,526 Cr Semiconductor Fab Roadmap: Cleanroom Fit-Out &amp; Node Scaling</h2>
<p>
  A vital clarification in <strong>dholera news 28 december 2026</strong> concerns the realistic timeline of Tata Electronics’ mega ₹91,526-crore semiconductor wafer fabrication facility developed with Taiwan’s Powerchip Semiconductor Manufacturing Corporation (PSMC). Construction has progressed beyond basic structural civil works into complex cleanroom setup and precision tool installation.
</p>

<p>
  While early political announcements once projected late-2026 rollouts, current industry tracking places initial commercial wafer production toward <strong>mid-2028</strong>, beginning with 55nm and 90nm mature nodes for automotive, power management, and display drivers before scaling toward 28nm nodes. For real estate investors, this multi-year ramp is actually ideal: global ecosystem partners—including <strong>HTL Co. Japan</strong>, <strong>Fujifilm</strong> (~₹700 Cr materials plant), <strong>INOX Air Products</strong>, and <strong>DHL</strong>—are actively locking down TP2 industrial and logistics footprints right now, creating sustained 2027–2029 housing and commercial demand rather than a one-week speculative spike.
</p>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 28 december 2026 clean tech industrial and logistics warehousing park" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Clean-tech industrial and solar-powered logistics warehousing park infrastructure supporting Dholera's semiconductor supply chain.</figcaption>
</figure>

<h2>3. Industrial &amp; Logistics Plots vs. Residential Plots: Which Fits Your Capital?</h2>
<p>
  Many investors reading <strong>dholera news 28 december 2026</strong> ask whether they should buy a DSIRDA industrial/warehousing parcel or stick to Collector NA residential plots in TP1 and TP2. Comparing both asset classes side by side makes the trade-off crystal clear:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Parameter</th>
        <th class="px-4 py-3">Residential Plots (TP1 / TP2)</th>
        <th class="px-4 py-3">Industrial / Logistics (TP2 / TP4)</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Typical Entry Ticket</td>
        <td class="px-4 py-3">₹15 Lakh – ₹45 Lakh (150–500 sq. yd)</td>
        <td class="px-4 py-3">₹75 Lakh – ₹5 Crore+ (larger acreage)</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Dec 2026 Rate Band</td>
        <td class="px-4 py-3">TP1: ₹5,000–₹11,500 | TP2: ₹8,000–₹15,000+/sq. yd</td>
        <td class="px-4 py-3">Bhimnath/TP4: ₹4,800–₹11,500+/sq. yd</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">2027 Income Potential</td>
        <td class="px-4 py-3">Executive co-living, 2BHK flats &amp; villas</td>
        <td class="px-4 py-3">Vendor warehousing, cold-chain &amp; assembly sheds</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Resale Liquidity</td>
        <td class="px-4 py-3">High (broad retail, NRI &amp; family buyer base)</td>
        <td class="px-4 py-3">Moderate (B2B corporate &amp; institutional buyers)</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Key Compliance Check</td>
        <td class="px-4 py-3">Collector NA, Form-F FP, GujRERA, e-Dhara 7/12</td>
        <td class="px-4 py-3">Industrial NA, CETP/pollution norms, rail/road buffers</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  For most individual and NRI investors, Collector NA residential or High-Access Corridor (HAC) plots inside TP1 and Activation-adjacent TP2 offer far superior resale liquidity and lower compliance friction than raw industrial parcels. Review vetted projects in our <a href="/projects">Dholera Collector NA directory</a> and check step-by-step rules in our <a href="/investment-guide">Dholera Investment Guide</a>.
</p>

<h2>4. Six-Point Developer &amp; Layout Audit Before 2027 Rate Revisions</h2>
<p>
  With TP1 and TP2 inventory tightening in <strong>dholera news 28 december 2026</strong>, buyers should audit every developer using this six-point checklist before paying token money:
</p>

<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Verify Exact DSIRDA Sector:</strong> Confirm the project lies inside sanctioned TP1, TP2, or TP4—not an unapproved peripheral village 20 km away.</li>
  <li><strong>Inspect GujRERA &amp; Form-F Sanction:</strong> Cross-check the RERA registration number and post-deduction Final Plot (FP) boundary on official records.</li>
  <li><strong>Authenticate Collector NA Order:</strong> Ensure non-agricultural conversion is already granted (never buy agricultural land on a verbal "NA in process" promise).</li>
  <li><strong>Check On-Ground Civil Works:</strong> Look for paved asphalt internal roads, concrete curbs, stormwater drains, and physical boundary pillars.</li>
  <li><strong>Demand Written All-Inclusive Costing:</strong> Lock base rate, EDC, IDC, PLC, IFMS, and stamp duty/e-registration (~5.9%–6.9%) in writing.</li>
  <li><strong>Track Post-Registry e-Dhara Mutation:</strong> Confirm your Sale Deed updates cleanly onto the Village Form 7/12 extract.</li>
</ol>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 28 december 2026 illuminated smart city boulevard at twilight" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: Illuminated 6-lane smart-city boulevard and LED streetlighting inside Dholera SIR's Phase 1 Activation Area.</figcaption>
</figure>

<h2>5. Why TP1 &amp; TP2 Inventory Is Tightening Before Q1 2027</h2>
<p>
  Across our <strong>dholera news 28 december 2026</strong> market desk, one clear pattern stands out during the final three days of the year: quality Collector NA Final Plots inside TP1 and Activation-adjacent TP2 are seeing noticeably tighter supply than in early 2026. Three concrete forces explain this tightening. First, the operational 109-km Ahmedabad–Dholera Expressway has removed the "distance barrier," enabling corporate buyers and families from Ahmedabad, Vadodara, and Surat to inspect plots in a 45-to-60-minute drive and make same-day decisions.
</p>
<p>
  Second, institutional vendor onboarding around Tata Electronics’ ₹91,526-crore semiconductor fab—including HTL Co. Japan, Fujifilm, INOX Air Products, and DHL—has convinced previously hesitant investors that Dholera’s industrial demand is permanent. Third, with Navagam International Airport’s primary runway and ATC tower finished and AAI–DIACL operations lined up for early 2027, existing landowners in prime TP1 and TP2 pockets are holding out for post-airport price discovery rather than discounting year-end inventory. For new buyers, the takeaway is straightforward: verify documents thoroughly, avoid unapproved peripheral land outside DSIRDA boundaries, and secure clear-title Final Plots before Q1 2027 catalysts trigger the next repricing cycle.
</p>

<h2>6. Top 12 Google Search Queries on Dholera News 28 December 2026</h2>
<p>
  Here are direct, fact-checked answers to the top 12 Google search queries around <strong>dholera news 28 december 2026</strong>:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. What is the Ahmedabad–Dholera Rapid Rail tender update?</strong> The ₹20,667-crore (~134 km) semi-high-speed double-line rail EPC tender (~₹18,900+ crore package) deadline was extended to January 18, 2027, targeting 2030–31 execution.</li>
  <li><strong>2. When will Tata Electronics’ Dholera fab start commercial production?</strong> Cleanroom setup and tool installation are underway, with initial commercial wafer output (55nm/90nm scaling to 28nm) targeted toward mid-2028.</li>
  <li><strong>3. Which global vendors are joining Tata in Dholera TP2?</strong> HTL Co. Japan, Fujifilm (~₹700 Cr materials plant), INOX Air Products, and DHL are anchoring supply-chain operations in Dholera SIR.</li>
  <li><strong>4. Is the Ahmedabad–Dholera Expressway fully open?</strong> Yes, the 109-km, 6-lane expressway is operational, delivering a 45-to-60-minute drive from Sarkhej to Dholera.</li>
  <li><strong>5. When will Navagam Dholera Airport start flights?</strong> Primary runway and ATC tower works are complete (~80% overall) with AAI–DIACL O&amp;M agreements targeting early-2027 commercial readiness.</li>
  <li><strong>6. Are TP1 and TP2 plot prices rising in 2027?</strong> Tighter Collector NA inventory and approaching 2027 airport/hospital milestones are creating steady upward pressure on TP1 (₹5,000–₹11,500/sq. yd) and TP2 (₹8,000–₹15,000+/sq. yd).</li>
  <li><strong>7. Should retail investors buy industrial or residential plots?</strong> Collector NA residential plots in TP1/TP2 offer lower entry (₹15L–₹45L) and faster retail/NRI resale liquidity than heavy industrial acreage.</li>
  <li><strong>8. What is the Bhimnath–Dholera rail link?</strong> A broad-gauge freight corridor linking TP4 and MMLP logistics zones directly to India’s Western Dedicated Freight Corridor.</li>
  <li><strong>9. Is the 200-bed hospital in Dholera ready?</strong> Located inside the Activation Area, the 200-bed multi-specialty hospital is targeting year-end 2026 completion for 2027 civic occupancy.</li>
  <li><strong>10. How much solar power is operational in Dholera SIR?</strong> Over 300 MW of grid-connected solar capacity is operational alongside 400kV/220kV GIS substations and SCADA water utilities.</li>
  <li><strong>11. Can NRIs buy plots in Dholera without visiting in person?</strong> Yes, via NRE/NRO banking channels and an apostilled Power of Attorney (PoA) under FEMA guidelines.</li>
  <li><strong>12. How do I book a verified site visit before New Year 2027?</strong> Call or WhatsApp founder Naresh Gohel on +91 82004 48270 for a complimentary guided cab tour from Ahmedabad.</li>
</ul>

<h2>7. Frequently Asked Questions (FAQ) on Dholera News 28 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the biggest highlight in Dholera news 28 December 2026?</h3>
    <p class="text-slate-600 text-sm">The extension of the ₹18,900+ crore Ahmedabad–Dholera Rapid Rail EPC tender to January 18, 2027, alongside Tata Electronics’ ₹91,526-crore fab moving into cleanroom/tool installation toward mid-2028 production.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">When will the Ahmedabad–Dholera semi-high-speed rail be completed?</h3>
    <p class="text-slate-600 text-sm">Following the January 18, 2027 tender milestone for the ₹20,667-crore double-line corridor (~134 km), full execution is targeted toward 2030–31, complementing the already operational 45-minute expressway.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What semiconductor nodes will Tata Electronics produce in Dholera?</h3>
    <p class="text-slate-600 text-sm">Current industry roadmaps indicate initial output around mid-2028 focusing on 55nm and 90nm nodes before scaling to 28nm, supported by PSMC and global vendors like HTL Co. Japan, Fujifilm, and INOX Air Products.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Is it better to buy a residential plot or an industrial plot in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">For most retail and NRI buyers, Collector NA residential plots in TP1 and TP2 provide lower entry tickets (₹15L–₹45L), easier compliance, and much stronger resale liquidity than industrial land.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Why is TP1 and TP2 inventory tightening at the end of December 2026?</h3>
    <p class="text-slate-600 text-sm">Operational expressway access, early-2027 airport readiness, and vendor land acquisition around TP2 have increased year-end site visits and pushed buyers toward verified Collector NA Final Plots.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What documents protect me from Dholera plot fraud?</h3>
    <p class="text-slate-600 text-sm">Always verify GujRERA registration, an authentic Collector NA order, Form-F Final Plot demarcation, a 30-year Title Search Report, and post-registry e-Dhara 7/12 mutation.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How can I inspect TP1 and TP2 plots before 2027 prices adjust?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp founder Naresh Gohel on +91 82004 48270 to book a complimentary site-visit cab from Ahmedabad and review original 7/12 and Collector NA records in person.</p>
  </div>
</div>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Lock In Year-End 2026 Clarity With Naresh Gohel</h2>
  <p class="text-slate-300 text-sm mb-4">
    Speak directly with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong> for verified TP1 &amp; TP2 Collector NA plot availability, GujRERA/7/12 checks, and a complimentary guided site visit from Ahmedabad.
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

console.log('Dec 28 SEO Score:', result.score + '/100');
console.log('Dec 28 Word Count:', result.wordCount);
console.log('Dec 28 Keyword Density:', result.density + '%', `(${result.kwMatches} matches)`);
for (const c of result.checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.actual !== undefined ? ` (${c.actual})` : ''}`);
}
assert.strictEqual(result.score, 100, 'Expected 100/100 SEO score');
