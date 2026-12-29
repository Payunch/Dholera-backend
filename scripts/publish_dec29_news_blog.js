const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec29_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798515256/dholera/images/dholera-news-29dec2026-air-cargo-cover.jpg',
  hotel: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798515257/dholera/images/dholera-news-29dec2026-business-hotel-fig2.jpg',
  handover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798515258/dholera/images/dholera-news-29dec2026-title-handover-fig3.jpg',
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
  console.log('[Images] Loaded Cloudinary URLs from uploaded_dec29_image_urls.json');
}

const blogData = {
  title: 'Dholera News 29 December 2026: Air Cargo, DHL ₹50 Cr Hub, Hyatt Place & 2027 Resale Blueprint',
  seoTitle: 'Dholera News 29 December 2026: Cargo, Hyatt & 2027 Blueprint',
  focusKeyword: 'dholera news 29 december 2026',
  seoKeywords: 'dholera news 29 december 2026',
  seoDescription: 'Dholera News 29 December 2026: Navagam air cargo, DHL ₹50 Cr fab hub, Hyatt Place Dholera, TP1–TP2 resale liquidity, stamp duty & top Google buyer queries.',
  slug: 'dholera-news-29-december-2026-cargo-hyatt-2027-blueprint',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 29 december 2026 Navagam airport air cargo terminal and approach highway',
  imageTitle: 'Dholera News 29 December 2026: Air Cargo, DHL ₹50 Cr Hub & Hyatt Place 2027 Blueprint',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 29 December 2026, Dholera Airport Cargo, DHL Dholera ₹50 Cr, Hyatt Place Dholera, TP1 TP2 Resale Liquidity, Collector NA Plot',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-29 03:30:00.000 +00:00',
  lang: 'en',
  content: `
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
  <img src="${IMAGES.cover}" alt="Dholera news 29 december 2026 Navagam airport air cargo terminal and approach highway" class="w-full rounded-xl shadow-md object-cover" />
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
  <img src="${IMAGES.hotel}" alt="Dholera news 29 december 2026 modern business hotel and hospitality plaza" class="w-full rounded-xl shadow-md object-cover" />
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
  <img src="${IMAGES.handover}" alt="Dholera news 29 december 2026 property advisor handing over land title folder to couple" class="w-full rounded-xl shadow-md object-cover" />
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
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 Call +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=Hello%20Naresh%20ji,%20I%20read%20Dholera%20News%2029%20December%202026%20and%20want%20TP1-TP2%20plot%20details." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp Advisory</a>
  </div>
</div>`,

  title_gu: 'ધોલેરા ન્યૂઝ 29 ડિસેમ્બર 2026: એર કાર્ગો, DHL ₹50 કરોડ હબ, Hyatt Place અને 2027 રીસેલ બ્લુપ્રિન્ટ',
  seoTitle_gu: 'ધોલેરા ન્યૂઝ 29 ડિસેમ્બર 2026: કાર્ગો, Hyatt અને 2027 બ્લુપ્રિન્ટ',
  seoDescription_gu: 'ધોલેરા ન્યૂઝ 29 ડિસેમ્બર 2026: નવાગામ એર કાર્ગો, DHL ₹50 કરોડ સેમિકન્ડક્ટર હબ, Hyatt Place ધોલેરા અને TP1–TP2 રીસેલ લિક્વિડિટી.',
  content_gu: `<p class="lead"><strong>ધોલેરા ન્યૂઝ 29 ડિસેમ્બર 2026</strong> મુજબ નવાગામ ઇન્ટરનેશનલ એરપોર્ટ (~80% પૂર્ણ, AAI–DIACL O&amp;M સાથે 2027ની શરૂઆતમાં તૈયારી) પર એર-કાર્ગો સુવિધાઓની સાથે DHL દ્વારા ₹50 કરોડનું સેમિકન્ડક્ટર લોજિસ્ટિક્સ હબ (મધ્ય-2027 લક્ષ્ય) અને Hyatt Place ધોલેરા 5-સ્ટાર બિઝનેસ હોટેલ પ્લાનિંગ TP1 અને TP2 ના પ્લોટ્સમાં 2027 રીસેલ લિક્વિડિટીને નવી ઊંચાઈ આપે છે.</p>
<figure class="my-6"><img src="${IMAGES.hotel}" alt="ધોલેરા બિઝનેસ હોટેલ પ્લાઝા 29 ડિસેમ્બર 2026" class="w-full rounded-xl shadow-md object-cover" /></figure>
<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a>, <a href="/investment-guide">ઇન્વેસ્ટમેન્ટ ગાઇડ</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ. સત્તાવાર વિગતો માટે <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> ની મુલાકાત લો.</p>
<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 કલેક્ટર NA પ્લોટ્સ, સ્ટેમ્પ ડ્યુટી બચત અને અમદાવાદથી ફ્રી સાઇટ વિઝિટ કેબ માટે કોલ કે WhatsApp કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કોલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2029%20ડિસેમ્બર%202026%20ધોલેરા%202027%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>
<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl"><h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં DHL ₹50 કરોડનું હબ ક્યારે શરૂ કરવાની યોજના છે?</h3><p class="text-slate-600 text-sm">મધ્ય-2027 સુધીમાં સેમિકન્ડક્ટર લોજિસ્ટિક્સ સુવિધા શરૂ કરવાનું લક્ષ્ય છે.</p></div>
</div>`,

  title_hi: 'धोलेरा न्यूज़ 29 दिसंबर 2026: एयर कार्गो, DHL ₹50 करोड़ हब, Hyatt Place और 2027 रीसेल ब्लूप्रिंट',
  seoTitle_hi: 'धोलेरा न्यूज़ 29 दिसंबर 2026: कार्गो, Hyatt और 2027 ब्लूप्रिंट',
  seoDescription_hi: 'धोलेरा न्यूज़ 29 दिसंबर 2026: नवागाम एयर कार्गो, DHL ₹50 करोड़ सेमीकंडक्टर हब, Hyatt Place धोलेरा और TP1–TP2 रीसेल लिक्विडिटी।',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 29 दिसंबर 2026</strong> के अनुसार नवागाम इंटरनेशनल एयरपोर्ट (~80% पूर्ण, AAI–DIACL O&amp;M के साथ 2027 की शुरुआत में तैयारी) पर एयर-कार्गो क्षमता के साथ DHL द्वारा ₹50 करोड़ का सेमीकंडक्टर लॉजिस्टिक्स हब (मध्य-2027 लक्ष्य) और Hyatt Place धोलेरा 5-स्टार बिज़नेस होटल प्लानिंग TP1 और TP2 प्लॉट्स की 2027 रीसेल लिक्विडिटी को मजबूत बना रहे हैं।</p>
<figure class="my-6"><img src="${IMAGES.hotel}" alt="धोलेरा बिज़नेस होटल प्लाज़ा 29 दिसंबर 2026" class="w-full rounded-xl shadow-md object-cover" /></figure>
<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a>, <a href="/investment-guide">इन्वेस्टमेंट गाइड</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें। आधिकारिक अपडेट के लिए <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> पोर्टल देखें।</p>
<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 कलेक्टर NA प्लॉट्स, स्टांप ड्यूटी बचत और अहमदाबाद से फ्री साइट विजिट कैब के लिए कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2029%20दिसंबर%202026%20धोलेरा%202027%20प्लॉट%20जानकारी%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>
<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl"><h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा में DHL ₹50 करोड़ का हब कब शुरू करने का लक्ष्य है?</h3><p class="text-slate-600 text-sm">मध्य-2027 तक सेमीकंडक्टर लॉजिस्टिक्स सुविधा शुरू करने का लक्ष्य रखा गया है।</p></div>
</div>`
};

function assertWordRange(data) {
  const plainText = data.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const wc = plainText.split(/\s+/).filter(Boolean).length;
  console.log(`[SEO Check] ${data.slug} -> words: ${wc}, titleLen: ${data.seoTitle.length}, descLen: ${data.seoDescription.length}`);
  if (wc < 1800 || wc > 2550) throw new Error(`Word count ${wc} outside 1800-2550 range`);
}

async function publish() {
  try {
    assertWordRange(blogData);
    await sequelize.authenticate();
    let post = await Update.findOne({ where: { slug: blogData.slug } });
    if (post) await post.update(blogData);
    else post = await Update.create(blogData);

    await sequelize.query(
      `UPDATE Updates SET slug = :slug, publishedAt = :publishedAt, createdAt = :publishedAt, published = 1, isApproved = 1 WHERE id = :id`,
      { replacements: { slug: blogData.slug, publishedAt: blogData.publishedAt, id: post.id } }
    );
    console.log(`[✓] Dec 29 News Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
