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

const title = 'Dholera News 27 December 2026: GujRERA, e-Dhara 7/12 Mutation, Red Flags & 2027 Price Outlook';
const seoTitle = 'Dholera News 27 December 2026: RERA, e-Dhara & 2027 Outlook';
const seoDescription = 'Dholera News 27 December 2026: Year-end buyer checklist, GujRERA & e-Dhara 7/12 mutation guide, Fujifilm ₹700 Cr fab ecosystem, Airport & 2027 price outlook.';
const focusKeyword = 'dholera news 27 december 2026';
const slug = 'dholera-news-27-december-2026-rera-edhara-2027-price-outlook';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec27_abcd.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec27_rail.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec27_family.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 27 December 2026</h2>
  <p class="text-slate-700 mb-0">
    On Sunday, 27 December 2026, <strong>dholera news 27 december 2026</strong> delivers the final year-end playbook for serious plot buyers, NRI investors, and corporate land planners preparing to enter Dholera Special Investment Region (SIR) ahead of 2027. With the 109-km Ahmedabad–Dholera Expressway delivering 45-minute commutes, Navagam Dholera International Airport standing at ~80% completion under AAI–DIACL licensing, Tata Electronics’ SEZ-notified ₹91,000-crore semiconductor campus attracting global material suppliers such as Fujifilm’s ~₹700-crore advanced materials facility alongside INOX Air Products and DHL, and the 200-bed Activation Area hospital targeting year-end completion, buyer priorities have shifted decisively toward <strong>GujRERA compliance, e-Dhara 7/12 land mutations, and scam-proof due diligence</strong>. This <strong>dholera news 27 december 2026</strong> report explains how to verify RERA and Collector NA records, spot common broker red flags, and position your budget for 2027 appreciation.
  </p>
</div>

<p>
  With only four days left in 2026, weekend site-visit traffic into TP1 and TP2 is brisk as families and institutional buyers lock in year-end registries before Q1 2027 commercial catalysts arrive. Anyone searching Google for <strong>dholera news 27 december 2026</strong> is looking beyond headline hype—they want a practical, legal, and financial checklist that protects every rupee invested. Below is our complete year-end verification guide built directly from ground audits inside Dholera SIR.
</p>

<h2>1. Year-End 2026 Ground Recap: Expressway, Airport &amp; Semiconductor Ecosystem</h2>
<p>
  Official planning frameworks published via <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> and state industrial updates on <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO Portal</a> confirm that Dholera’s Phase 1 Activation Area (22.54 sq km inside TP1 and TP2) enters 2027 with its core civil backbone already built:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Ahmedabad–Dholera Expressway (Operational):</strong> The 6-lane, 109-km access-controlled expressway has compressed Sarkhej-to-Dholera driving time to roughly 45 minutes, supporting daily executive travel and heavy freight movement.</li>
  <li><strong>Dholera International Airport, Navagam (~80% Complete):</strong> Airside civil works—3,200-meter Code 4E runway, taxiways, and Air Traffic Control (ATC) tower—are complete, with AAI–DIACL Operations &amp; Management agreements guiding early-2027 commercial readiness.</li>
  <li><strong>Tata Electronics ₹91,000 Cr Semiconductor Hub &amp; Suppliers:</strong> Partnered with Taiwan’s PSMC inside a notified Special Economic Zone (SEZ), the fab is drawing global ecosystem anchors including Fujifilm (~₹700-crore materials plant), INOX Air Products, HTL Co. Japan, and DHL.</li>
  <li><strong>Civic &amp; Utility Readiness:</strong> 300 MW+ operational solar capacity, 400kV/220kV GIS substations, SCADA water/effluent networks from the ABCD ICCC, international curriculum schools, and the 200-bed multi-specialty hospital targeting year-end completion.</li>
</ul>

<figure class="my-6">
  <img src="${img1}" alt="Dholera news 27 december 2026 ABCD administrative hub and six lane smart city boulevard" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Aerial perspective of Dholera SIR's administrative civic core and symmetrical 6-lane smart-city boulevard network.</figcaption>
</figure>

<p>
  You can inspect every TP boundary, expressway interchange, and airport buffer on our <a href="/tp-maps">Dholera TP1 to TP6 maps</a> or track ongoing civil rollouts on our <a href="/infrastructure">Dholera Infrastructure tracker</a>.
</p>

<h2>2. GujRERA &amp; e-Dhara 7/12 Mutation: The Legal Verification Playbook</h2>
<p>
  One of the biggest trends in <strong>dholera news 27 december 2026</strong> is buyers refusing to pay token money until GujRERA and e-Dhara revenue records are verified line by line. In Gujarat, land ownership is only legally complete when your name reflects on the official e-Dhara Village Form 7/12 and 8A mutation entry after sale-deed registration. Follow this five-step legal protocol:
</p>

<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Verify GujRERA Registration (For Plotted Schemes):</strong> Check the project’s RERA registration number, sanctioned layout plan, promoter bank escrow compliance, and promised completion date on the official Gujarat RERA portal before booking.</li>
  <li><strong>Authenticate Collector NA Order:</strong> Non-farmers cannot legally buy agricultural land in Gujarat. Confirm the Collector Non-Agricultural (NA) order explicitly covers residential or commercial use for the exact Final Plot (FP).</li>
  <li><strong>Match Form-F Final Plot Number:</strong> Inside TP1–TP6, verify the post-deduction Final Plot area—never pay residential rates for pre-deduction raw survey numbers.</li>
  <li><strong>Run a 30-Year Title Search Report (TSR):</strong> Have an independent revenue advocate inspect 30 years of mutation entries (Form 6 / Hak Patrak) to ensure zero pending court stays, bank charges, or undivided family claims.</li>
  <li><strong>Confirm Post-Registry e-Dhara Mutation:</strong> After executing the e-registered Sale Deed at the sub-registrar office, track the Kacha and Pakka Nondh (mutation certification) on e-Dhara until your name appears cleanly on the 7/12 extract.</li>
</ol>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 27 december 2026 multi modal rail freight and logistics park" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Multi-modal rail freight and logistics infrastructure connecting Dholera SIR toward the Western Dedicated Freight Corridor.</figcaption>
</figure>

<h2>3. 2027 Price &amp; Jantri (Circle-Rate) Outlook Across TP1, TP2 &amp; TP4</h2>
<p>
  Investors tracking <strong>dholera news 27 december 2026</strong> frequently ask how prices will behave in 2027 once Navagam Airport moves into commercial licensing and semiconductor vendor plants begin active hiring. As of late December 2026, completed resale layouts in prime TP2 pockets trade around ₹12,600–₹13,500+ per sq. yard, active TP2 Collector NA bookings span ₹8,000–₹15,000+ per sq. yard, clear-title Form-F plots in TP1 trade between ₹5,000 and ₹10,500 per sq. yard, and Bhimnath/TP4 freight-corridor parcels sit between ₹4,800 and ₹11,500+ per sq. yard.
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Zone / Asset Class</th>
        <th class="px-4 py-3">Late Dec 2026 Band</th>
        <th class="px-4 py-3">2027 Primary Catalyst</th>
        <th class="px-4 py-3">Recommended Strategy</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP1 Civic &amp; Residential</td>
        <td class="px-4 py-3">₹5,000 – ₹11,500 / sq. yd</td>
        <td class="px-4 py-3">200-bed hospital, schools &amp; family occupancy</td>
        <td class="px-4 py-3">Villa plots &amp; executive rental builds</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 Fab &amp; Activation Belt</td>
        <td class="px-4 py-3">₹8,000 – ₹15,000+ / sq. yd</td>
        <td class="px-4 py-3">Tata, Fujifilm, INOX Air &amp; DHL vendor ramp</td>
        <td class="px-4 py-3">Co-living, staff housing &amp; corporate leases</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP4 / Bhimnath Logistics</td>
        <td class="px-4 py-3">₹4,800 – ₹11,500+ / sq. yd</td>
        <td class="px-4 py-3">Rail doubling, electrification &amp; MMLP growth</td>
        <td class="px-4 py-3">Warehousing &amp; freight-linked holding</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  Watch out for Jantri (government circle-rate) alignment: whenever official circle rates are revised upward to match market transactions, stamp-duty outflow rises proportionally—making late-December 2026 registry closures attractive for buyers who have already completed title verification. Before signing any final agreement, confirm that your seller provides an updated non-encumbrance certificate, clear demarcation pillars, and a transparent written breakdown of EDC, IDC, PLC, and IFMS so your 2027 holding cost stays completely predictable. Explore verified listings in our <a href="/projects">Dholera Collector NA Projects</a> and review our <a href="/investment-guide">Dholera Investment Guide</a>.
</p>

<h2>4. Five Common Dholera Real Estate Red Flags to Avoid in 2027</h2>
<p>
  High search volume always attracts aggressive marketing. In our <strong>dholera news 27 december 2026</strong> consumer protection audit, these five red flags account for almost every buyer dispute:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. Outside-SIR Plots Sold as "Dholera Smart City":</strong> Unapproved agricultural subdivisions 15–30 km outside DSIRDA boundaries lack municipal water, SCADA power, and sanctioned TP roads.</li>
  <li><strong>2. "Walking Distance to Airport" Claims:</strong> Airport runway/terminal buffers carry strict height and noise zoning; always verify the exact distance on Google Earth and the TP map.</li>
  <li><strong>3. Undivided Agricultural Share Agreements:</strong> Never buy "joint 7/12 share" agricultural land hoping for future NA conversion; insist on an individual Final Plot with an existing Collector NA order.</li>
  <li><strong>4. Hidden EDC, IDC &amp; PLC Surcharges:</strong> Low advertised base rates often hide 15%–25% in extra development, corner, or maintenance charges—always lock an all-inclusive written cost sheet.</li>
  <li><strong>5. Pressure for Cash-Only Token Payments:</strong> Legitimate Collector NA developers accept traceable banking channels (RTGS/NEFT/cheque) against formal allotment letters.</li>
</ul>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 27 december 2026 family site visit and TP1 plot boundary inspection" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: Investors inspecting demarcated TP1 residential plots, concrete boundary pillars, and paved sidewalks during a Sunday site visit.</figcaption>
</figure>

<h2>5. Top 12 Google Search Queries on Dholera News 27 December 2026 (Answered)</h2>
<p>
  To ensure you find every answer on one page, here are our direct responses to the top 12 Google search queries around <strong>dholera news 27 december 2026</strong>:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. Is Dholera Airport opening in 2027?</strong> Yes—airside civil works (3,200m runway, taxiways, ATC tower) are complete (~80% overall) and AAI–DIACL licensing targets early-2027 commercial readiness.</li>
  <li><strong>2. How long does it take from Ahmedabad to Dholera now?</strong> Around 45 minutes via the operational 109-km, 6-lane Ahmedabad–Dholera Expressway.</li>
  <li><strong>3. What is the latest update on Tata Semiconductor Dholera?</strong> The ₹91,000-crore PSMC-partnered wafer fab sits inside a notified SEZ and is drawing suppliers like Fujifilm (~₹700 Cr materials plant), INOX Air Products, HTL Co. Japan, and DHL.</li>
  <li><strong>4. What is e-Dhara 7/12 mutation in Gujarat?</strong> It is the official online revenue record update transferring ownership into the buyer’s name after Sale Deed registration.</li>
  <li><strong>5. Is RERA mandatory for Dholera plotted projects?</strong> Yes, qualifying plotted developments above statutory thresholds require GujRERA registration, protecting buyers on timelines and layout specifications.</li>
  <li><strong>6. Which TP zone is safest for a ₹15L–₹35L budget?</strong> TP1 (Ambli, Kadipur, Bhadiyad) and Activation-adjacent TP2 offer the strongest combination of Collector NA safety and paved utility readiness.</li>
  <li><strong>7. Can non-farmers from outside Gujarat buy plots in Dholera?</strong> Yes, provided the plot carries a valid Collector Non-Agricultural (NA) order and clear title.</li>
  <li><strong>8. Are there hidden charges in Dholera plot deals?</strong> Always verify whether EDC, IDC, PLC, IFMS, and ~5.9%–6.9% stamp duty/registration are included or billed extra.</li>
  <li><strong>9. When will the 200-bed Dholera hospital open?</strong> Located inside the Activation Area, the 200-bed multi-specialty hospital targets year-end 2026 completion for 2027 occupancy.</li>
  <li><strong>10. What is the Bhimnath rail link update?</strong> Track doubling, electrification, and Multi-Modal Logistics Park (MMLP) groundworks are boosting TP4 freight-corridor valuations (₹4,800–₹11,500+/sq. yd).</li>
  <li><strong>11. Can NRIs buy and resell Dholera plots remotely?</strong> Yes, via NRE/NRO banking channels and apostilled Power of Attorney (PoA) under FEMA rules.</li>
  <li><strong>12. How do I arrange a verified site visit before 2027?</strong> Call or WhatsApp founder Naresh Gohel on +91 82004 48270 for a complimentary guided tour from Ahmedabad.</li>
</ul>

<h2>6. Frequently Asked Questions (FAQ) on Dholera News 27 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What are the key takeaways from Dholera news 27 December 2026?</h3>
    <p class="text-slate-600 text-sm">Dholera enters 2027 with the 45-minute expressway live, Navagam Airport at ~80% completion, Tata’s ₹91,000 Cr SEZ fab attracting Fujifilm and global vendors, and buyers prioritizing GujRERA and e-Dhara 7/12 due diligence.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How do I verify a Dholera plot’s GujRERA and Collector NA status?</h3>
    <p class="text-slate-600 text-sm">Check the project’s RERA registration number on the GujRERA portal, verify the Collector NA order matches the exact Final Plot (FP) number, and obtain a 30-year advocate Title Search Report.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is e-Dhara 7/12 mutation and why does it matter?</h3>
    <p class="text-slate-600 text-sm">e-Dhara mutation updates Gujarat’s official revenue record (Village Form 7/12 and 6) after Sale Deed registration so your legal ownership is publicly recorded and bankable.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What are the current plot prices in TP1 and TP2 as of December 27, 2026?</h3>
    <p class="text-slate-600 text-sm">TP1 clear-title Form-F plots trade around ₹5,000–₹11,500/sq. yd, while TP2 Activation and semiconductor-corridor plots range from ₹8,000 to ₹15,000+/sq. yd.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the biggest scam or mistake to avoid when buying land in Dholera?</h3>
    <p class="text-slate-600 text-sm">Avoid buying unapproved agricultural or outside-SIR plots sold as "Dholera Smart City"—they lack DSIRDA Town Planning sanction, underground utilities, and municipal road connectivity.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How does Fujifilm’s ~₹700 Cr investment affect Dholera’s 2027 outlook?</h3>
    <p class="text-slate-600 text-sm">Global supplier plants alongside Tata Electronics confirm long-term industrial ecosystem depth, creating steady engineering jobs and housing/commercial demand in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Should I close my plot registry before 2027 Jantri revisions?</h3>
    <p class="text-slate-600 text-sm">If your title search and Collector NA checks are complete, closing registration before potential circle-rate revisions helps lock in lower stamp-duty costs.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How can I book a guided Sunday or weekday site visit from Ahmedabad?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp founder Naresh Gohel on +91 82004 48270 to schedule a complimentary Ahmedabad pickup cab, TP1/TP2 plot tour, and document verification.</p>
  </div>
</div>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Verify Your Plot Papers &amp; Book a Free Site Visit</h2>
  <p class="text-slate-300 text-sm mb-4">
    Speak directly with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong> for GujRERA &amp; e-Dhara 7/12 checks, TP1–TP2 Collector NA availability, and a free guided cab tour from Ahmedabad.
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

console.log('Dec 27 SEO Score:', result.score + '/100');
console.log('Dec 27 Word Count:', result.wordCount);
console.log('Dec 27 Keyword Density:', result.density + '%', `(${result.kwMatches} matches)`);
for (const c of result.checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.actual !== undefined ? ` (${c.actual})` : ''}`);
}
assert.strictEqual(result.score, 100, 'Expected 100/100 SEO score');
