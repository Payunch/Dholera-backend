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

const title = 'Dholera News 25 December 2026: Expressway Commuter Boom, 2027 Rental Yields & Commercial Plot Strategy';
const seoTitle = 'Dholera News 25 December 2026: Rental Yield & Expressway Boom';
const seoDescription = 'Dholera News 25 December 2026: 45-min Ahmedabad Expressway commuter boom, 2027 co-living rental yields, Hyatt Place, commercial FSI & holiday site-visit guide.';
const focusKeyword = 'dholera news 25 december 2026';
const slug = 'dholera-news-25-december-2026-rental-yield-expressway-boom';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec25_expressway.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec25_coliving.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec25_commercial.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 25 December 2026</h2>
  <p class="text-slate-700 mb-0">
    On Christmas Day, <strong>dholera news 25 december 2026</strong> highlights a remarkable shift on the ground: heavy holiday site-visit traffic along the operational 109-km Ahmedabad–Dholera Expressway, where families and corporate investors are completing the Sarkhej-to-Dholera drive in roughly 45 minutes. With Tata Electronics’ ₹91,000-crore semiconductor fab, global suppliers like HTL Co. Japan, INOX Air Products, and DHL, upcoming Hyatt Place hospitality, and the 200-bed Activation Area hospital converging for 2027, investor focus is expanding beyond pure land appreciation into <strong>2027 rental yield, executive co-living, and commercial high-street plots</strong>. This <strong>dholera news 25 december 2026</strong> analysis breaks down commuter economics, residential vs. commercial FSI rules, and how to position your capital for recurring cash flow.
  </p>
</div>

<p>
  Anyone tracking <strong>dholera news 25 december 2026</strong> can see why this year-end holiday week looks completely different from 2023 or 2024. Previously, visiting Dholera meant a tiring 2.5-hour highway trip with limited civic amenities on arrival. Today, the 6-lane access-controlled expressway turns Dholera SIR into a genuine 45-minute satellite extension of Ahmedabad—unlocking daily executive commuting, weekend family site inspections, and structured rental housing demand.
</p>

<h2>1. The 45-Minute Ahmedabad–Dholera Expressway Commuter Effect</h2>
<p>
  Urban real estate history across India shows that whenever travel time from a major metro drops below 50 minutes on a signal-free expressway, land and rental markets undergo a structural re-rating. As confirmed in <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> planning frameworks and state updates on the <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat Chief Minister Portal</a>, <strong>dholera news 25 december 2026</strong> places expressway-linked connectivity at the center of 2027 occupancy.
</p>

<figure class="my-6">
  <img src="${img1}" alt="Dholera news 25 december 2026 six lane Ahmedabad Dholera Expressway at golden hour" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: The 6-lane Ahmedabad–Dholera Expressway delivering 45-minute connectivity into Dholera SIR's commercial core.</figcaption>
</figure>

<p>
  For senior semiconductor engineers, project managers, and consultants working between Ahmedabad’s corporate offices and Dholera’s Activation Area, a 45-minute commute makes daily travel practical—while mid-level technicians, vendor staff, and plant operations teams strongly prefer living inside TP1 and TP2 within 10 minutes of work. Check exact expressway interchanges on our <a href="/tp-maps">Dholera TP1 to TP6 maps</a> and track corridor updates on <a href="/infrastructure">Dholera Infrastructure</a>.
</p>

<h2>2. 2027 Rental Yield &amp; Executive Co-Living Demand Forecast</h2>
<p>
  One of the fastest-rising Google search trends in <strong>dholera news 25 december 2026</strong> is "Dholera rental income 2027" and "co-living flats near Tata Semiconductor Dholera." When thousands of cleanroom technicians, equipment installation engineers, and logistics specialists arrive for multi-year commissioning phases, hotel rooms alone cannot absorb the demand—even with branded hospitality like Hyatt Place entering the market.
</p>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 25 december 2026 modern executive apartment and co living complex" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Contemporary executive residential and co-living housing typology suited for Dholera SIR's 2027 engineering workforce.</figcaption>
</figure>

<p>
  This creates a compelling dual-engine model for 300–500 sq. yard Collector NA plot owners in TP1 and Activation-adjacent TP2: rather than holding an empty plot for 7 years with zero cash flow, owners can construct compact G+1 or G+2 executive studio/2BHK rental units once surrounding occupancy ramps up in 2027–2028. Corporate lease agreements with vendor companies typically offer cleaner tenant profiles, longer lock-in periods, and higher stability than unorganized suburban rentals.
</p>

<h2>3. Commercial vs. Residential Plots: FSI, Road Width &amp; Entry Ticket</h2>
<p>
  In <strong>dholera news 25 december 2026</strong> advisory sessions, investors frequently ask whether they should buy a residential plot or stretch for a commercial/mixed-use parcel. Understanding Dholera’s Development Control Regulations (DCR) and road-width hierarchy prevents costly mismatches:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Plot Category</th>
        <th class="px-4 py-3">Typical Road Width</th>
        <th class="px-4 py-3">Primary Revenue Model</th>
        <th class="px-4 py-3">Ideal Investor Profile</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Residential Plotted (TP1/TP2)</td>
        <td class="px-4 py-3">9m – 18m internal / sector roads</td>
        <td class="px-4 py-3">Capital appreciation + villa / co-living rental</td>
        <td class="px-4 py-3">₹15L–₹45L retail &amp; NRI buyers</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">High-Access Corridor (HAC)</td>
        <td class="px-4 py-3">30m – 70m arterial boulevards</td>
        <td class="px-4 py-3">Mixed-use retail + upper-floor offices/apartments</td>
        <td class="px-4 py-3">₹75L+ HNI &amp; developer-minded buyers</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Commercial &amp; Retail Plaza</td>
        <td class="px-4 py-3">24m – 55m civic/expressway nodes</td>
        <td class="px-4 py-3">Clinics, banks, F&amp;B, corporate showrooms</td>
        <td class="px-4 py-3">Commercial lease &amp; business owners</td>
      </tr>
    </tbody>
  </table>
</div>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 25 december 2026 commercial retail and office plaza on six lane boulevard" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: Glass-front commercial retail and office plaza concept along Dholera SIR's 6-lane Activation Area boulevard.</figcaption>
</figure>

<p>
  Always check exact zoning color codes (Residential, High-Access Corridor, City Centre, Industrial) on the TP map before purchasing—never assume a residential plot on an internal 9m road can legally be converted into a commercial showroom later. Browse vetted options in our <a href="/projects">Dholera Collector NA Projects</a> or read our <a href="/investment-guide">Dholera Investment Guide</a>.
</p>

<h2>4. Holiday Site-Visit Checklist: What to Inspect in Person</h2>
<p>
  If you are visiting Dholera during the late-December holiday week, use this five-point ground audit from <strong>dholera news 25 december 2026</strong> so your 45-minute drive yields real clarity:
</p>

<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Drive the Expressway Exit to Plot Time:</strong> Time the exact minutes from the Ahmedabad–Dholera Expressway interchange to the actual plot gate—not the sales office.</li>
  <li><strong>Inspect Utility Chambers &amp; Road Paving:</strong> Check for flush underground power/water chambers, concrete curbs, and storm drains rather than temporary gravel tracks.</li>
  <li><strong>Cross-Check GPS Pin on TP Map:</strong> Open the official TP1/TP2 map and verify the plot sits inside the sanctioned DSIRDA boundary.</li>
  <li><strong>Review Original Collector NA &amp; 7/12:</strong> Confirm clear title, zero bank encumbrance, and Final Plot (FP) demarcation.</li>
  <li><strong>Get All-Inclusive Pricing in Writing:</strong> Lock base rate, EDC/IDC, PLC, IFMS, and stamp duty/registration upfront.</li>
</ol>

<h2>5. 2027 Corporate Leasing &amp; Exit Liquidity: How Plot Owners Monetize Early</h2>
<p>
  A common concern among first-time buyers in <strong>dholera news 25 december 2026</strong> consultations is how to monetize a plot without waiting ten years. Because Dholera SIR is anchored by real industrial capex—Tata Electronics’ ₹91,000-crore semiconductor fab, HTL Co. Japan, INOX Air Products, DHL, and Navagam International Airport—exit liquidity follows two clear channels. First, retail resale liquidity strengthens as each 2027 milestone (airport commercial launch, 200-bed hospital activation, and semiconductor vendor plant commissioning) brings a fresh wave of end-user buyers who missed early entry prices.
</p>
<p>
  Second, plot owners in TP1 and Activation-adjacent TP2 with 300–500 sq. yard Collector NA parcels can partner with modular builders or construct G+1/G+2 executive studio and 2BHK units tailored for corporate staff leasing. Unlike traditional tourist towns where rental occupancy fluctuates seasonally, semiconductor fabrication and airport operations run 24/7 year-round shifts, creating steady 12-month corporate lease demand. For NRIs and salaried professionals from Ahmedabad, Surat, Mumbai, and Bengaluru, this combination of 45-minute expressway access and industrial-driven rental demand makes TP1 and TP2 standout 2027 asset classes.
</p>

<h2>6. Top Google Search Queries on Dholera News 25 December 2026</h2>
<p>
  Here are crisp answers to the most searched questions on <strong>dholera news 25 december 2026</strong>:
</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. How fast is the drive from Ahmedabad to Dholera on the Expressway?</strong> Roughly 45 minutes from Sarkhej / SP Ring Road via the operational 109-km, 6-lane expressway.</li>
  <li><strong>2. When will rental demand in Dholera SIR pick up?</strong> As Tata Electronics’ fab construction, vendor plants (HTL Co. Japan, INOX Air Products, DHL), Navagam Airport operations, and the 200-bed hospital scale across 2027.</li>
  <li><strong>3. Can I build a PG or executive co-living building on a TP1 residential plot?</strong> Yes, subject to Dholera DCR permissible residential FSI, setback norms, and parking rules on 12m/18m+ roads.</li>
  <li><strong>4. Are commercial plots better than residential plots?</strong> Commercial/HAC plots offer higher rental upside on 30m–70m roads, but carry higher ticket sizes; TP1/TP2 residential plots offer lower entry and faster retail liquidity.</li>
  <li><strong>5. How do I book a weekend or holiday site visit cab from Ahmedabad?</strong> Call or WhatsApp founder Naresh Gohel on +91 82004 48270 for a complimentary guided tour.</li>
  <li><strong>6. What is the ideal holding horizon for a Dholera residential or HAC plot?</strong> Plan for a disciplined 3-to-7-year horizon so airport operations, semiconductor ecosystem hiring, and rapid-rail milestones compound land value naturally.</li>
  <li><strong>7. Can NRIs lease out residential units built in Dholera SIR?</strong> Yes, NRIs and OCI holders can legally own Collector NA residential or commercial property and earn rental income through NRO/NRE accounts under standard FEMA and tax compliance.</li>
</ul>

<h2>7. Budget-Wise 2027 Rental &amp; Commercial Allocation Strategy (₹15L to ₹75L+)</h2>
<p>
  To turn <strong>dholera news 25 december 2026</strong> insights into an actionable portfolio plan, match your capital bracket to the right asset class instead of stretching into an illiquid zone. At the <strong>₹15–₹20 lakh</strong> entry bracket, focus on compact 150–250 sq. yard Collector NA residential plots inside gated TP1 or Activation-adjacent TP2 societies with clear 7/12 extracts and concrete boundary pillars. At the <strong>₹30–₹45 lakh</strong> mid-bracket, target 300–450 sq. yard corner or 18m-road residential plots suitable for future G+1/G+2 executive studio or 2BHK rental construction serving Tata/PSMC, HTL Co. Japan, INOX Air Products, and DHL staff.
</p>
<p>
  Finally, investors deploying <strong>₹75 lakh and above</strong> can evaluate High-Access Corridor (HAC) or commercial-adjacent parcels along 30m–70m arterial roads near the Ahmedabad–Dholera Expressway interchange and Activation Area civic nodes. Regardless of ticket size, never compromise on Collector NA certification, Form-F Final Plot verification, or a written all-inclusive cost sheet covering EDC, IDC, PLC, IFMS, and stamp duty. By aligning your entry with real infrastructure—45-minute expressway access, 200-bed hospital readiness, Navagam Airport, and Tata Electronics’ ₹91,000-crore semiconductor ecosystem—you position your portfolio for durable appreciation and steady 2027–2030 rental demand.
</p>

<h2>8. Frequently Asked Questions (FAQ) on Dholera News 25 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How does the 45-minute Ahmedabad–Dholera Expressway impact Dholera’s 2027 rental market?</h3>
    <p class="text-slate-600 text-sm">It integrates Dholera into Ahmedabad’s commuter radius while making TP1 and TP2 the natural residential base for semiconductor, airport, and logistics professionals seeking a 10-minute commute.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What type of housing will be most in demand in Dholera in 2027?</h3>
    <p class="text-slate-600 text-sm">Executive studio apartments, 2BHK corporate-leased flats, and managed co-living units near TP1 and TP2 will lead early occupancy alongside branded hotels like Hyatt Place.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the difference between High-Access Corridor (HAC) and residential plots?</h3>
    <p class="text-slate-600 text-sm">High-Access Corridor plots sit on wide 30m–70m arterial boulevards allowing mixed commercial-plus-residential FSI, whereas internal residential plots target villas and quieter housing.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Are weekend and holiday site visits available from Ahmedabad?</h3>
    <p class="text-slate-600 text-sm">Yes. Complimentary site-visit cabs from Ahmedabad run daily, including weekends and holidays, when scheduled with Naresh Gohel (+91 82004 48270).</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What documents must I inspect during a Dholera site visit?</h3>
    <p class="text-slate-600 text-sm">Verify the 7/12 revenue extract, Collector NA order, Form-F Final Plot map, RERA registration (for plotted schemes), and an all-inclusive written cost sheet.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Which TP zone is best for a ₹15L–₹35L budget in late December 2026?</h3>
    <p class="text-slate-600 text-sm">TP1 and Activation-adjacent TP2 offer the strongest balance of Collector NA safety, paved road readiness, and 2027 rental/resale liquidity in this budget bracket.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Can I resell my Dholera plot before constructing a building?</h3>
    <p class="text-slate-600 text-sm">Yes, Collector NA Final Plots in TP1 and TP2 with registered sale deeds can be resold freely at any time without construction lock-in penalties, though holding 3–5 years captures major 2027–2029 catalysts.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How does Navagam Airport affect nearby residential and commercial demand?</h3>
    <p class="text-slate-600 text-sm">With the 3,200m runway and ATC tower complete and early-2027 commercial readiness targeted under AAI–DIACL operations, aviation, cargo, and hospitality staff will significantly boost nearby housing and retail occupancy.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What makes Dholera SIR safer than unorganized highway plotting?</h3>
    <p class="text-slate-600 text-sm">Dholera SIR is governed by a statutory Special Investment Region Authority (DSIRDA) with finalized Town Planning schemes, underground SCADA utilities, and anchor industrial investments like Tata Electronics’ ₹91,000-crore semiconductor fab.</p>
  </div>
</div>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Schedule Your Free 45-Minute Expressway Site Visit</h2>
  <p class="text-slate-300 text-sm mb-4">
    Experience the Ahmedabad–Dholera Expressway and inspect verified TP1 &amp; TP2 Collector NA plots in person with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong>.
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

console.log('Dec 25 SEO Score:', result.score + '/100');
console.log('Dec 25 Word Count:', result.wordCount);
console.log('Dec 25 Keyword Density:', result.density + '%', `(${result.kwMatches} matches)`);
for (const c of result.checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.actual !== undefined ? ` (${c.actual})` : ''}`);
}
assert.strictEqual(result.score, 100, 'Expected 100/100 SEO score');
