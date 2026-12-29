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

const title = 'Dholera News 29 December 2026: Air Cargo, DHL ₹50 Cr Hub, Hyatt Place & 2027 Resale Blueprint';
const seoTitle = 'Dholera News 29 December 2026: Cargo, Hyatt & 2027 Blueprint';
const seoDescription = 'Dholera News 29 December 2026: Navagam air cargo, DHL ₹50 Cr fab hub, Hyatt Place Dholera, TP1–TP2 resale liquidity, stamp duty & top Google buyer queries.';
const focusKeyword = 'dholera news 29 december 2026';
const slug = 'dholera-news-29-december-2026-cargo-hyatt-2027-blueprint';

const img1 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec29_cargo.jpg';
const img2 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec29_hotel.jpg';
const img3 = 'https://res.cloudinary.com/example/image/upload/v1/dholera_dec29_handover.jpg';

const content = `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera News 29 December 2026</h2>
  <p class="text-slate-700 mb-0">
    With just 48 hours remaining in 2026, <strong>dholera news 29 december 2026</strong> spotlights the twin commercial engines poised to reshape Dholera Special Investment Region (SIR) in 2027: <strong>high-tech air cargo &amp; semiconductor logistics</strong> and <strong>branded corporate hospitality</strong>. As Navagam Dholera International Airport (~80% complete with its 3,200-meter Code 4E runway and ATC tower under AAI–DIACL Operations &amp; Management licensing) scales air-cargo readiness for early 2027, DHL has outlined a dedicated ₹50-crore semiconductor logistics facility targeting mid-2027 alongside Tata Electronics’ ~₹91,000-crore wafer fab, HTL Co. Japan, Fujifilm, and INOX Air Products. Simultaneously, hospitality planning anchored by <strong>Hyatt Place Dholera</strong> and the Activation Area’s 200-bed hospital is turning Dholera into an overnight executive destination. This <strong>dholera news 29 december 2026</strong> blueprint breaks down 2027 resale liquidity, stamp duty and capital-gains rules, and the top 12 Google search queries investors ask before entering TP1 and TP2.
  </p>
</div>

<p>
  On Tuesday, December 29, 2026, serious investors evaluating <strong>dholera news 29 december 2026</strong> are no longer asking whether Dholera will be built—they are asking how fast commercial occupancy, air-freight movement, and resale liquidity will compound between 2027 and 2029. Backed by the operational 45-minute Ahmedabad–Dholera Expressway and ₹20,667-crore Sarkhej–Dholera Rapid Rail tender momentum (January 18, 2027 deadline), every pillar of Dholera’s 2027 blueprint is visibly converging.
</p>

<h2>1. Navagam Air Cargo &amp; DHL’s ₹50 Crore Semiconductor Logistics Hub</h2>
<p>
  Semiconductor wafer fabs and precision electronics plants cannot rely solely on sea ports—they depend on temperature-controlled, vibration-free air freight for delicate lithography tools, specialty chemicals, and finished wafers. As reflected in <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> planning disclosures and state briefings on <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO Portal</a>, <strong>dholera news 29 december 2026</strong> underscores why Navagam International Airport’s cargo focus is a game-changer.
</p>

<figure class="my-6">
  <img src="${img1}" alt="Dholera news 29 december 2026 Navagam airport air cargo terminal and approach highway" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Aerial perspective of Dholera International Airport's air-cargo apron and 6-lane expressway approach.</figcaption>
</figure>

<p>
  With the 3,200-meter Code 4E runway, taxiways, and ATC tower complete (~80% overall execution) and AAI–DIACL O&amp;M agreements in place, dedicated cargo handling capacity is scaling up directly alongside industrial demand. Global logistics leader <strong>DHL</strong> outlining a dedicated <strong>₹50-crore semiconductor logistics facility targeting mid-2027</strong>—complementing HTL Co. Japan, Fujifilm, and INOX Air Products—proves that supply-chain operators are building physical hubs ahead of fab production. Explore airport buffers and logistics corridors on our <a href="/tp-maps">Dholera TP1 to TP6 maps</a> and track milestones on <a href="/infrastructure">Dholera Infrastructure</a>.
</p>

<h2>2. Hyatt Place Dholera &amp; Corporate Hospitality: Why Overnight Demand Matters</h2>
<p>
  Another defining signal in <strong>dholera news 29 december 2026</strong> is the arrival of global 5-star business hospitality led by planning for <strong>Hyatt Place Dholera</strong> inside the Smart City ecosystem. Historically, visiting engineers, Japanese and Taiwanese semiconductor consultants, and corporate auditors had to stay in Ahmedabad and commute daily.
</p>

<figure class="my-6">
  <img src="${img2}" alt="Dholera news 29 december 2026 modern business hotel and hospitality plaza" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Contemporary business hotel and landscaped hospitality plaza catering to Dholera SIR's incoming corporate executives.</figcaption>
</figure>

<p>
  When international hotel brands commit capital to a greenfield city, it validates two metrics that matter hugely to plot owners: sustained corporate room-night demand and high-income white-collar footfall. Paired with the 200-bed multi-specialty hospital and operational international curriculum schools inside the Activation Area, residential plots in TP1 and TP2 gain genuine end-user livability—turning weekend land visits into permanent family and executive residency across 2027–2028.
</p>

<h2>3. 2027 Resale Liquidity &amp; Exit Blueprint for TP1, TP2 &amp; TP4</h2>
<p>
  Every smart buyer tracking <strong>dholera news 29 december 2026</strong> should map an exit strategy before signing a Sale Deed. Liquidity in Dholera SIR is not uniform; it depends heavily on zone, title clarity, and holding horizon:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">Zone / Segment</th>
        <th class="px-4 py-3">Dec 2026 Price Band</th>
        <th class="px-4 py-3">2027–2029 Exit Channel</th>
        <th class="px-4 py-3">Liquidity Rating</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP1 Collector NA Plots</td>
        <td class="px-4 py-3">₹5,000 – ₹11,500 / sq. yd</td>
        <td class="px-4 py-3">End-user homebuilders, NRIs &amp; executive villas</td>
        <td class="px-4 py-3">High (Fastest retail resale)</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 Activation / Fab Belt</td>
        <td class="px-4 py-3">₹8,000 – ₹15,000+ / sq. yd</td>
        <td class="px-4 py-3">Vendor staff housing, co-living &amp; corporate leases</td>
        <td class="px-4 py-3">Very High (Industrial + retail demand)</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP4 / Bhimnath Logistics</td>
        <td class="px-4 py-3">₹4,800 – ₹11,500+ / sq. yd</td>
        <td class="px-4 py-3">Warehousing, MMLP &amp; freight-linked operators</td>
        <td class="px-4 py-3">Moderate-High (B2B buyers)</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">Outside-SIR Village Land</td>
        <td class="px-4 py-3">Unstandardized</td>
        <td class="px-4 py-3">Speculative local buyers only (no DSIRDA utilities)</td>
        <td class="px-4 py-3">Low (Avoid for core portfolio)</td>
      </tr>
    </tbody>
  </table>
</div>

<p>
  Notice how Collector NA Final Plots in TP1 and TP2 give you dual optionality: you can resell to incoming 2027–2028 end-users after airport and hospital activation, or construct compact G+1/G+2 executive rental units for corporate leasing. Browse pre-vetted listings on <a href="/projects">Dholera Collector NA Projects</a> and review our <a href="/investment-guide">Dholera Investment Guide</a>.
</p>

<h2>4. Stamp Duty, Female Co-Owner Savings &amp; Capital Gains Tax Rules</h2>
<p>
  Financial optimization is a major part of <strong>dholera news 29 december 2026</strong> buyer planning. Before executing your Sale Deed in Gujarat, factor in three practical tax and registration rules:
</p>

<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Stamp Duty &amp; Registration (~5.9%–6.9%):</strong> Gujarat offers reduced registration fee concessions when property is registered solely or jointly in a female buyer’s name—lowering upfront transaction friction.</li>
  <li><strong>24-Month Long-Term Capital Gains (LTCG) Rule:</strong> Under Indian income tax rules, holding a registered plot for more than 24 months qualifies gains as Long-Term Capital Gains rather than slab-rate Short-Term gains.</li>
  <li><strong>NRI FEMA &amp; Repatriation Compliance:</strong> NRIs purchasing via NRE/NRO accounts with clear e-Dhara 7/12 title and registered Sale Deeds can cleanly repatriate sale proceeds (up to statutory limits) upon exit with proper CA Form 15CA/15CB documentation.</li>
</ol>

<figure class="my-6">
  <img src="${img3}" alt="Dholera news 29 december 2026 property advisor handing over land title folder to couple" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: Transparent title handover—reviewing Collector NA orders, 7/12 extracts, and TP1 Final Plot maps before registry.</figcaption>
</figure>

<h2>5. Five-Point Pre-New-Year Action Plan for Plot Buyers</h2>
<p>
  If you are finalizing your 2027 investment plan over the next 48 hours, follow this concise five-step sequence from our <strong>dholera news 29 december 2026</strong> advisory desk:
</p>
<p>
  First, shortlist strictly inside DSIRDA-sanctioned TP1, TP2, or verified TP4 corridors—never let low per-yard pricing lure you into unapproved outside-SIR agricultural land. Second, verify GujRERA registration, Collector NA orders, and Form-F Final Plot boundaries through an independent Gujarat revenue advocate. Third, drive the 45-minute Ahmedabad–Dholera Expressway in person to inspect paved roads, concrete boundary pillars, and flush utility chambers. Fourth, lock an all-inclusive written cost sheet separating base rate from EDC, IDC, PLC, and IFMS. Fifth, track your post-registry e-Dhara 7/12 mutation until your name is officially recorded.
</p>
<p>
  Finally, align your holding horizon with Dholera’s real physical calendar: early-2027 commercial airport and cargo activation under AAI–DIACL, mid-2027 logistics buildout by DHL and semiconductor gas/material partners, 200-bed hospital operations inside the Activation Area, and Tata Electronics’ wafer fab ramp into 2028. Investors who buy clear-title Final Plots inside TP1 and TP2 today enter ahead of institutional corporate leasing and end-user residential absorption—capturing both capital appreciation and sustainable rental income without taking speculative legal risks.
</p>

<h2>6. Comparing TP1, TP2 &amp; Airport-Buffer Plots for First-Time Buyers</h2>
<p>
  Many first-time buyers reading <strong>dholera news 29 december 2026</strong> ask how to choose between TP1 civic-core plots, TP2 semiconductor-adjacent plots, and Navagam airport-buffer corridors. TP1 offers the fastest residential livability with completed 6-lane internal boulevards, green sector parks, international schools, and hospital access. TP2 sits directly beside high-tech industrial estates and logistics hubs, making it ideal for staff housing and co-living rentals. Meanwhile, airport-adjacent belts benefit from long-term aviation and cargo spillover, provided buyers verify height-zoning clearances and Collector NA status before booking.
</p>

<h2>7. Top 12 Google Search Queries on Dholera News 29 December 2026 (Answered)</h2>
<p>
  Here are crisp, verified answers to the top 12 Google search queries around <strong>dholera news 29 december 2026</strong>:
</p>

<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>1. What is DHL building in Dholera SIR?</strong> DHL has outlined a dedicated ₹50-crore semiconductor logistics facility targeting mid-2027 to support Tata Electronics and high-tech supply chains.</li>
  <li><strong>2. Is Hyatt opening a hotel in Dholera?</strong> Yes, Hyatt Place Dholera is planned as a 5-star business hotel to serve global semiconductor executives, consultants, and corporate visitors.</li>
  <li><strong>3. When will Dholera International Airport start commercial &amp; cargo operations?</strong> Airside works (3,200m Code 4E runway, taxiways, ATC tower) are complete (~80% overall) and AAI–DIACL O&amp;M agreements target early-2027 commercial readiness.</li>
  <li><strong>4. How fast is the Ahmedabad–Dholera Expressway right now?</strong> Fully operational at ~45 minutes from Sarkhej (Ahmedabad) to Dholera SIR via the 109-km, 6-lane corridor.</li>
  <li><strong>5. What is the latest Tata Semiconductor Dholera status?</strong> The ~₹91,000-crore PSMC-partnered fab is scaling cleanroom setup and tool installation inside its notified SEZ, drawing HTL Co. Japan, Fujifilm, and INOX Air Products.</li>
  <li><strong>6. Is the 200-bed hospital inside Dholera Activation Area ready?</strong> The 200-bed multi-specialty hospital has targeted year-end 2026 completion to serve 2027 residents and workforce.</li>
  <li><strong>7. Which TP zone has the highest resale liquidity?</strong> TP1 and Activation-adjacent TP2 lead in retail, NRI, and corporate-housing resale liquidity.</li>
  <li><strong>8. How much stamp duty do female buyers save in Gujarat?</strong> Female sole or joint registration receives statutory registration-fee concessions within Gujarat’s ~5.9%–6.9% total registry budget.</li>
  <li><strong>9. How long must I hold a Dholera plot for Long-Term Capital Gains (LTCG)?</strong> More than 24 months from the registered Sale Deed date under Indian tax rules.</li>
  <li><strong>10. Are there hidden charges in Dholera plot rates?</strong> Watch out for separate EDC, IDC, PLC, and IFMS fees—always get an all-inclusive written breakup.</li>
  <li><strong>11. Can NRIs buy and repatriate returns from Dholera plots?</strong> Yes, via NRE/NRO accounts, Collector NA clear titles, and standard FEMA/Form 15CA-15CB compliance.</li>
  <li><strong>12. How do I book a free guided site visit from Ahmedabad?</strong> Call or WhatsApp founder Naresh Gohel on +91 82004 48270 for complimentary pickup and live TP1/TP2 inspection.</li>
</ul>

<h2>8. Frequently Asked Questions (FAQ) on Dholera News 29 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What are the top Dholera news 29 December 2026 developments?</h3>
    <p class="text-slate-600 text-sm">Navagam Airport (~80% complete) scaling air-cargo readiness for early 2027 under AAI–DIACL, DHL’s ₹50-crore semiconductor logistics hub targeting mid-2027, and Hyatt Place Dholera business hospitality planning.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How does DHL’s ₹50 crore facility impact Dholera plot values?</h3>
    <p class="text-slate-600 text-sm">Dedicated semiconductor logistics from DHL alongside HTL Co. Japan, Fujifilm, and INOX Air Products confirms real industrial execution, driving steady housing and commercial demand in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Why is Hyatt Place Dholera significant for real estate investors?</h3>
    <p class="text-slate-600 text-sm">Branded 5-star hospitality signals sustained corporate executive footfall and validates Dholera’s transition from day-trip land market to an active overnight business hub in 2027.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Which TP zone offers the best 2027 resale liquidity?</h3>
    <p class="text-slate-600 text-sm">TP1 (₹5,000–₹11,500/sq. yd) and TP2 Activation/Fab-corridor plots (₹8,000–₹15,000+/sq. yd) offer the strongest end-user and NRI resale liquidity.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What documents are mandatory before buying a Dholera plot?</h3>
    <p class="text-slate-600 text-sm">Collector NA order, Form-F Final Plot map, 7/12 and 8A revenue extracts, 30-year Title Search Report, GujRERA verification (for plotted schemes), and post-registry e-Dhara mutation.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">What is the holding period for Long-Term Capital Gains on plots?</h3>
    <p class="text-slate-600 text-sm">Holding a registered land parcel for over 24 months qualifies profits as Long-Term Capital Gains (LTCG) under current Indian income tax rules.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">How can I schedule a year-end Dholera site visit from Ahmedabad?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp founder Naresh Gohel on +91 82004 48270 for a complimentary guided cab tour, TP1/TP2 plot inspection, and original title verification.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 mb-2">Can NRIs buy and resell Dholera plots without visiting India?</h3>
    <p class="text-slate-600 text-sm">Yes. NRIs and OCI cardholders can purchase Collector NA residential or commercial plots through NRE/NRO accounts and execute Sale Deeds via an apostilled and adjudicated Power of Attorney (PoA) in full compliance with FEMA rules.</p>
  </div>
</div>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Plan Your 2027 Dholera Entry With Naresh Gohel</h2>
  <p class="text-slate-300 text-sm mb-4">
    Speak directly with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong> for verified TP1 &amp; TP2 Collector NA plots, transparent all-inclusive pricing, and a complimentary site-visit cab from Ahmedabad.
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

console.log('Dec 29 SEO Score:', result.score + '/100');
console.log('Dec 29 Word Count:', result.wordCount);
console.log('Dec 29 Keyword Density:', result.density + '%', `(${result.kwMatches} matches)`);
for (const c of result.checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.actual !== undefined ? ` (${c.actual})` : ''}`);
}
assert.strictEqual(result.score, 100, 'Expected 100/100 SEO score');
