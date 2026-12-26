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

const title = 'Dholera News 24 December 2026: Village-by-Village Plot Rates, 300MW+ Solar Grid & Water/Power Utilities';
const seoTitle = 'Dholera News 24 December 2026: Village Rates & Solar Grid';
const seoDescription = 'Dholera News 24 December 2026: Village-by-village plot rates (Ambli, Kadipur, Bhadiyad, Navagam), 300MW+ solar park, 400kV GIS & WTP/CETP utility guide.';
const focusKeyword = 'dholera news 24 december 2026';
const slug = 'dholera-news-24-december-2026-village-rates-solar-utility-grid';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec24_solar.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec24_wtp.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec24_tp1.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 24 December 2026</h2>
  <p class="text-slate-700 mb-0">
    In this <strong>dholera news 24 december 2026</strong> intelligence briefing, we audit the two foundational engines driving real land value inside Dholera Special Investment Region (SIR): utility-grade clean energy and water infrastructure, and village-by-village Collector Non-Agricultural (NA) pricing across TP1, TP2, and airport-adjacent corridors. While headlines often focus on Tata Electronics’ ₹91,000-crore semiconductor fab or the 45-minute Ahmedabad–Dholera Expressway, industrial investors evaluate Dholera on something even more concrete—operational 300 MW+ solar generation, 400kV/220kV Gas-Insulated Substations (GIS), Water Treatment Plants (WTP), Sewage Treatment Plants (STP), and a 20 MLD Common Effluent Treatment Plant (CETP). This <strong>dholera news 24 december 2026</strong> report delivers a granular village-rate matrix covering Ambli, Kadipur, Bhadiyad, Navagam, and Adhelai, along with practical due-diligence rules for comparing Survey Numbers against Town Planning Final Plots.
  </p>
</div>

<p>
  Every serious buyer tracking <strong>dholera news 24 december 2026</strong> quickly learns that Dholera is not a single uniform market. Plot values, development timelines, and resale liquidity vary sharply from village to village depending on whether a parcel falls inside the 22.54 sq km Phase 1 Activation Area, along the High-Access Corridor (HAC), near Navagam International Airport, or outside DSIRDA-sanctioned Town Planning boundaries. Understanding how utility readiness maps onto village geography is the fastest way to protect capital and capture 2027 appreciation.
</p>

<h2>1. Solar Park &amp; 400kV GIS Power Backbone: Why Multinationals Choose Dholera</h2>
<p>
  Heavy semiconductor fabrication, specialty gas plants, and cleanroom logistics cannot tolerate voltage fluctuations or grid outages. As highlighted in official updates from <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> and state energy briefings on the <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat Chief Minister Portal</a>, <strong>dholera news 24 december 2026</strong> confirms that Dholera’s power architecture is already live at industrial scale.
</p>

<figure class="my-6">
  <img src="${img1}" alt="Dholera news 24 december 2026 solar power park and 400kV GIS substation" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Utility-scale solar generation arrays and 400kV power substation infrastructure powering Dholera SIR's clean-energy grid.</figcaption>
</figure>

<p>
  With over 300 MW of grid-connected solar capacity operational inside the Dholera Solar Park framework and multi-tiered 400kV/220kV/66kV Gas-Insulated Substations (GIS) feeding underground 11kV and 33kV distribution loops, factories inside TP1 and TP2 receive dual-feed redundant power. Unlike conventional industrial estates where overhead cables suffer monsoon trips, every power line inside the Activation Area sits inside reinforced subterranean utility ducts—creating a zero-overhead-wire skyline that meets global ESG and Scope-2 green-energy mandates.
</p>

<h2>2. Water Treatment, SCADA Telemetry &amp; 20 MLD Zero-Liquid-Discharge Systems</h2>
<p>
  Just as critical as electricity in <strong>dholera news 24 december 2026</strong> is industrial and potable water security. Semiconductor wafer fabs require millions of liters of ultra-pure water daily alongside strict effluent recycling. Dholera SIR addresses both through Narmada bulk water pipelines, high-capacity Water Treatment Plants (WTP), master balancing reservoirs, Sewage Treatment Plants (STP), and a 20 MLD Common Effluent Treatment Plant (CETP) designed for zero-liquid-discharge compliance.
</p>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 24 december 2026 automated water treatment plant and utility corridor" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Automated Water Treatment Plant (WTP) and SCADA-monitored utility corridor serving TP1 and TP2 sectors.</figcaption>
</figure>

<p>
  All water, stormwater, and recycled-water pipelines are monitored 24/7 from the Integrated Command and Control Centre (ICCC) inside the ABCD building via SCADA sensors. For residential plot buyers, this means two tangible benefits: zero seasonal water-tanker dependency once you build a home, and monsoon-proof stormwater drainage engineered for coastal Gujarat rainfall patterns. You can inspect live utility corridors on our <a href="/infrastructure">Dholera Infrastructure tracker</a>.
</p>

<h2>3. Village-by-Village Plot Price Audit (24 December 2026)</h2>
<p>
  One of the highest-volume search queries in <strong>dholera news 24 december 2026</strong> is the exact per-square-yard rate across specific villages. While brokers often quote vague averages, buyers should benchmark village pricing against infrastructure readiness and Final Plot (FP) status. Review our <a href="/tp-maps">official Dholera TP1 to TP6 maps</a> alongside this village-level table:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Village / Belt</th>
        <th class="px-4 py-3">TP Scheme Alignment</th>
        <th class="px-4 py-3">Dec 2026 Rate Band (per sq. yd)</th>
        <th class="px-4 py-3">Key Demand Driver</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Ambli</td>
        <td class="px-4 py-3">TP1 (Residential &amp; Civic Core)</td>
        <td class="px-4 py-3">₹6,500 – ₹11,500</td>
        <td class="px-4 py-3">Proximity to ABCD building, 200-bed hospital &amp; schools</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Kadipur</td>
        <td class="px-4 py-3">TP1 / Activation Fringe</td>
        <td class="px-4 py-3">₹5,500 – ₹10,200</td>
        <td class="px-4 py-3">Collector NA residential layouts &amp; wide sector roads</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Bhadiyad</td>
        <td class="px-4 py-3">TP1 / Expressway Access</td>
        <td class="px-4 py-3">₹5,000 – ₹9,800</td>
        <td class="px-4 py-3">Direct 45-min Ahmedabad–Dholera Expressway connectivity</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Navagam</td>
        <td class="px-4 py-3">Airport &amp; Northern Corridor</td>
        <td class="px-4 py-3">₹5,200 – ₹10,500</td>
        <td class="px-4 py-3">Dholera International Airport (~80% complete)</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 Activation / Fab Belt</td>
        <td class="px-4 py-3">TP2 (Industrial &amp; Mixed)</td>
        <td class="px-4 py-3">₹8,000 – ₹15,000+</td>
        <td class="px-4 py-3">Tata ₹91,000 Cr fab, Fujifilm, INOX Air &amp; DHL</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  Notice why plots inside completed TP1/TP2 gated layouts with concrete boundary pillars and internal asphalt roads command higher rates than raw survey-number land: the developer has already absorbed the ~40–50% Town Planning land deduction, paid NA conversion fees, and delivered physical road demarcation.
</p>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 24 december 2026 TP1 residential plotted layout with paved roads and pillars" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: Demarcated residential plotted layout in Dholera SIR TP1 featuring paved internal roads, curbs, and concrete boundary pillars.</figcaption>
</figure>

<h2>4. Survey Number vs. Final Plot (FP): Avoid the #1 Dholera Buyer Trap</h2>
<p>
  Every week in our <strong>dholera news 24 december 2026</strong> legal desk, we see first-time buyers confuse an agricultural "Survey Number" with a sanctioned Town Planning "Final Plot (FP) Number." Under the Gujarat Town Planning and Urban Development Act, raw original plots inside a TP scheme undergo statutory deduction (typically 40% to 50%) to carve out 18m–70m roads, parks, utilities, and civic amenities.
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Always Demand Form-F &amp; FP Number:</strong> Verify the post-deduction Final Plot area in square meters/yards rather than paying for pre-deduction gross area.</li>
  <li><strong>Verify Collector NA Order:</strong> Non-farmers cannot legally hold agricultural-status land in Gujarat; ensure the Collector Non-Agricultural order matches the exact Final Plot.</li>
  <li><strong>Check Physical Boundary Pillars:</strong> Visit the site in person to confirm concrete boundary stones, road width, and zero encroachment.</li>
</ul>

<p>
  Explore our <a href="/investment-guide">Dholera investment due-diligence guide</a> and browse verified <a href="/projects">Collector NA projects in TP1 and TP2</a> before paying any booking token.
</p>

<h2>5. Step-by-Step Utility &amp; Circle-Rate Verification Before Paying Token Money</h2>
<p>
  In our <strong>dholera news 24 december 2026</strong> advisory audits, we recommend a disciplined five-step verification sequence before transferring any booking amount. First, match the physical plot’s latitude and longitude on the official DSIRDA Town Planning map so you know with 100% certainty whether the parcel falls inside TP1, TP2, or an outside peripheral village. Second, verify the current Gujarat Jantri (government circle rate) applicable to that survey number so you can estimate stamp duty (~5.9%–6.9% depending on female ownership concessions) accurately.
</p>
<p>
  Third, inspect the internal layout engineering: check whether stormwater drains, concrete curbs, avenue tree pits, and underground electrical conduits are already laid or merely promised on paper. Fourth, verify the seller’s 30-year Title Search Report (TSR) to rule out pending revenue litigation, ancestral family partition claims, or agricultural bank mortgages. Fifth, demand an all-inclusive written cost sheet separating basic plot rate from External Development Charges (EDC), Internal Development Charges (IDC), Preferential Location Charges (PLC), and Interest-Free Maintenance Security (IFMS). Taking these five precautions ensures your capital enters Dholera SIR on rock-solid legal footing.
</p>

<h2>6. Top Google Search Queries on Dholera News 24 December 2026</h2>
<p>
  Here are direct, fact-checked answers to the top search queries driving <strong>dholera news 24 december 2026</strong> traffic across Gujarat and NRI hubs:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. Which village is best to buy a residential plot in Dholera?</strong> Ambli, Kadipur, and Bhadiyad inside TP1 offer the strongest blend of Collector NA availability, civic infrastructure, and expressway access.</li>
  <li><strong>2. Does Dholera have 24/7 water and electricity already?</strong> Yes, inside the Phase 1 Activation Area (TP1/TP2), 300MW+ solar integration, 400kV/220kV GIS substations, and SCADA-monitored WTP/STP networks are operational.</li>
  <li><strong>3. What happens if I buy land outside the official Dholera SIR boundary?</strong> Outside-SIR land does not receive DSIRDA smart-city roads, underground utility ducts, or municipal services, limiting future end-user resale.</li>
  <li><strong>4. How much land is deducted under TP schemes?</strong> Typically 40%–50% from raw survey land; buying an already-allotted Final Plot (FP) eliminates deduction uncertainty.</li>
  <li><strong>5. Are bank loans available for Dholera NA plots?</strong> Select approved RERA-registered Collector NA residential projects inside TP1/TP2 qualify for plot financing depending on borrower profile and clear 30-year title.</li>
  <li><strong>6. Why do TP2 plots near Tata Electronics cost more than TP3 or TP5?</strong> TP2 sits inside the active infrastructure grid with paved roads, SCADA utilities, and immediate proximity to the ₹91,000-crore semiconductor ecosystem, whereas TP3–TP6 are phased over longer horizons.</li>
  <li><strong>7. Can non-farmers from Mumbai, Delhi, or Bengaluru buy plots in Dholera?</strong> Yes—provided the plot holds a valid Collector Non-Agricultural (NA) order and clear 7/12 extract. Non-farmers cannot legally purchase agricultural land in Gujarat.</li>
</ul>

<h2>7. 2027 Infrastructure &amp; Utility Timeline: What Happens Next in TP1 &amp; TP2</h2>
<p>
  Investors reading <strong>dholera news 24 december 2026</strong> should also map how existing utility infrastructure converts into residential and commercial absorption over the next four quarters. Inside the Activation Area, 100% of primary trunk roads, potable water distribution headers, recycled industrial water lines, and underground 66kV/220kV power cables are already laid. As the 200-bed multi-specialty hospital transitions into live operations and Tata Electronics’ semiconductor ecosystem suppliers begin active civil and cleanroom fit-outs across 2027, plotted societies in Ambli, Kadipur, and Bhadiyad will shift from pure land holdings into active villa, duplex, and executive housing construction.
</p>
<p>
  For long-term wealth preservation, always prioritize plots inside TP1 or Activation-adjacent TP2 that already have physical road demarcation, storm drainage, and clear Collector Non-Agricultural (NA) orders. Avoid unapproved agricultural subdivisions located outside the DSIRDA boundary, even if marketed at steep discounts—without municipal water, SCADA power, and sanctioned Town Planning access, those parcels rarely attract institutional or end-user buyers when you decide to exit.
</p>

<h2>8. Frequently Asked Questions (FAQ) on Dholera News 24 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What are the plot rates in Ambli, Kadipur, and Bhadiyad as of 24 December 2026?</h3>
    <p class="text-slate-600 text-sm">Clear-title Collector NA plots in TP1 villages generally trade around ₹6,500–₹11,500/sq. yd in Ambli, ₹5,500–₹10,200/sq. yd in Kadipur, and ₹5,000–₹9,800/sq. yd in Bhadiyad depending on road width and layout readiness.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Why is Dholera’s 300MW+ solar and 400kV GIS grid important for plot buyers?</h3>
    <p class="text-slate-600 text-sm">Reliable green power attracts global semiconductor and logistics companies like Tata Electronics, Fujifilm, and INOX Air Products, which directly drives housing and commercial demand in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the difference between a Survey Number and a Final Plot (FP) in Dholera?</h3>
    <p class="text-slate-600 text-sm">A Survey Number is the original revenue parcel before Town Planning deduction, whereas a Final Plot (FP) is the post-deduction net plot with sanctioned roads and municipal boundaries.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Is Navagam a good area for long-term airport-linked investment?</h3>
    <p class="text-slate-600 text-sm">Yes, Navagam sits beside Dholera International Airport (~80% complete with a 3,200m runway), though buyers must verify height/noise zone clearances and Collector NA status.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How does Dholera prevent waterlogging during monsoon?</h3>
    <p class="text-slate-600 text-sm">The Activation Area uses graded road elevations, dedicated subterranean stormwater drainage lines, and retention canals monitored via SCADA from the ABCD ICCC.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How can I verify a Dholera plot’s 7/12 extract and Collector NA order?</h3>
    <p class="text-slate-600 text-sm">Call founder Naresh Gohel on +91 82004 48270 to review original 7/12 extracts, Form-F Final Plot maps, and book a complimentary site visit from Ahmedabad.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the stamp duty and registration cost for a plot in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">In Gujarat, buyers should budget roughly 5.9% to 6.9% of the agreement or Jantri value (whichever is higher) for stamp duty and e-registration, with concessions available when registering jointly or solely in a female buyer’s name.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Is underground power and fiber internet available in TP1 and TP2?</h3>
    <p class="text-slate-600 text-sm">Yes, the Phase 1 Activation Area is engineered with subterranean concrete utility ducts carrying 11kV/33kV power lines, potable water, recycled water, and high-speed optical fiber cables.</p>
  </div>
</div>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Get Village-Level Rate Sheets &amp; Free Site Visit</h2>
  <p class="text-slate-300 text-sm mb-4">
    Compare Ambli, Kadipur, Bhadiyad, and TP2 Collector NA plots transparently with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong>. Complimentary Ahmedabad pickup cab available.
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

console.log('Dec 24 SEO Score:', result.score + '/100');
console.log('Dec 24 Word Count:', result.wordCount);
console.log('Dec 24 Keyword Density:', result.density + '%', `(${result.kwMatches} matches)`);
for (const c of result.checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.actual !== undefined ? ` (${c.actual})` : ''}`);
}
assert.strictEqual(result.score, 100, 'Expected 100/100 SEO score');
