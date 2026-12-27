const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec27_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798347567/dholera/images/dholera-news-27dec2026-abcd-boulevard-cover.jpg',
  rail: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798347568/dholera/images/dholera-news-27dec2026-rail-logistics-fig2.jpg',
  family: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798347569/dholera/images/dholera-news-27dec2026-family-visit-fig3.jpg',
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
  console.log('[Images] Loaded Cloudinary URLs from uploaded_dec27_image_urls.json');
}

const blogData = {
  title: 'Dholera News 27 December 2026: GujRERA, e-Dhara 7/12 Mutation, Red Flags & 2027 Price Outlook',
  seoTitle: 'Dholera News 27 December 2026: RERA, e-Dhara & 2027 Outlook',
  focusKeyword: 'dholera news 27 december 2026',
  seoKeywords: 'dholera news 27 december 2026',
  seoDescription: 'Dholera News 27 December 2026: Year-end buyer checklist, GujRERA & e-Dhara 7/12 mutation guide, Fujifilm ₹700 Cr fab ecosystem, Airport & 2027 price outlook.',
  slug: 'dholera-news-27-december-2026-rera-edhara-2027-price-outlook',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 27 december 2026 ABCD administrative hub and six lane smart city boulevard',
  imageTitle: 'Dholera News 27 December 2026: GujRERA, e-Dhara 7/12 Mutation & 2027 Price Outlook',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 27 December 2026, GujRERA Dholera Plots, e-Dhara 7/12 Mutation, Fujifilm Dholera Fab, Dholera 2027 Price Outlook, Collector NA Plot',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-27 08:30:00.000 +00:00',
  lang: 'en',
  content: `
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
  <img src="${IMAGES.cover}" alt="Dholera news 27 december 2026 ABCD administrative hub and six lane smart city boulevard" class="w-full rounded-xl shadow-md object-cover" />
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
  <img src="${IMAGES.rail}" alt="Dholera news 27 december 2026 multi modal rail freight and logistics park" class="w-full rounded-xl shadow-md object-cover" />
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
  <img src="${IMAGES.family}" alt="Dholera news 27 december 2026 family site visit and TP1 plot boundary inspection" class="w-full rounded-xl shadow-md object-cover" />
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
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 Call +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=Hello%20Naresh%20ji,%20I%20read%20Dholera%20News%2027%20December%202026%20and%20want%20RERA%20and%20plot%20verification." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp Advisory</a>
  </div>
</div>`,

  title_gu: 'ધોલેરા ન્યૂઝ 27 ડિસેમ્બર 2026: GujRERA, e-Dhara 7/12 ફેરફાર, રેડ ફ્લેગ્સ અને 2027 ભાવ અંદાજ',
  seoTitle_gu: 'ધોલેરા ન્યૂઝ 27 ડિસેમ્બર 2026: RERA, e-Dhara અને 2027 અંદાજ',
  seoDescription_gu: 'ધોલેરા ન્યૂઝ 27 ડિસેમ્બર 2026: GujRERA અને e-Dhara 7/12 ચકાસણી, Fujifilm ₹700 કરોડ પ્લાન્ટ, એરપોર્ટ અને 2027 પ્લોટ ભાવ અંદાજ.',
  content_gu: `<p class="lead"><strong>ધોલેરા ન્યૂઝ 27 ડિસેમ્બર 2026</strong> મુજબ 2027 માં પ્રવેશતા પહેલા પ્લોટ ખરીદદારો માટે GujRERA રજિસ્ટ્રેશન, કલેક્ટર NA ઓર્ડર, Form-F ફાઇનલ પ્લોટ અને રજિસ્ટ્રી પછી e-Dhara 7/12 નોંધ ચકાસવી સૌથી મહત્વપૂર્ણ છે. 45-મિનિટ એક્સપ્રેસવે, ~80% પૂર્ણ નવાગામ એરપોર્ટ અને Tata–Fujifilm (~₹700 કરોડ) સેમિકન્ડક્ટર ઇકોસિસ્ટમ TP1 અને TP2 ને મજબૂત બનાવે છે.</p>
<figure class="my-6"><img src="${IMAGES.family}" alt="ધોલેરા TP1 સાઇટ વિઝિટ 27 ડિસેમ્બર 2026" class="w-full rounded-xl shadow-md object-cover" /></figure>
<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a>, <a href="/investment-guide">ઇન્વેસ્ટમેન્ટ ગાઇડ</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ. સત્તાવાર વિગતો માટે <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> ની મુલાકાત લો.</p>
<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">GujRERA અને e-Dhara 7/12 ચકાસણી તેમજ અમદાવાદથી ફ્રી સાઇટ વિઝિટ કેબ માટે આજે જ કોલ કે WhatsApp કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કોલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2027%20ડિસેમ્બર%202026%20RERA%20અને%20પ્લોટ%20ચકાસણી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>
<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl"><h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં રજિસ્ટ્રી પછી e-Dhara 7/12 નોંધ કેમ જરૂરી છે?</h3><p class="text-slate-600 text-sm">e-Dhara ફેરફાર નોંધથી સરકારી મહેસૂલ રેકોર્ડ (7/12) માં તમારું નામ સત્તાવાર રીતે દાખલ થાય છે.</p></div>
</div>`,

  title_hi: 'धोलेरा न्यूज़ 27 दिसंबर 2026: GujRERA, e-Dhara 7/12 म्यूटेशन, रेड फ्लैग्स और 2027 प्राइस आउटलुक',
  seoTitle_hi: 'धोलेरा न्यूज़ 27 दिसंबर 2026: RERA, e-Dhara और 2027 आउटलुक',
  seoDescription_hi: 'धोलेरा न्यूज़ 27 दिसंबर 2026: GujRERA और e-Dhara 7/12 जांच, Fujifilm ₹700 करोड़ प्लांट, एयरपोर्ट और 2027 प्लॉट प्राइस आउटलुक।',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 27 दिसंबर 2026</strong> के अनुसार 2027 से पहले प्लॉट खरीदारों के लिए GujRERA रजिस्ट्रेशन, कलेक्टर NA ऑर्डर, Form-F फाइनल प्लॉट और रजिस्ट्री के बाद e-Dhara 7/12 म्यूटेशन की जांच सबसे जरूरी है। 45-मिनट एक्सप्रेसवे, ~80% पूर्ण नवागाम एयरपोर्ट और Tata–Fujifilm (~₹700 करोड़) सेमीकंडक्टर इकोसिस्टम TP1 व TP2 की मांग को मजबूत बना रहे हैं।</p>
<figure class="my-6"><img src="${IMAGES.family}" alt="धोलेरा TP1 साइट विजिट 27 दिसंबर 2026" class="w-full rounded-xl shadow-md object-cover" /></figure>
<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a>, <a href="/investment-guide">इन्वेस्टमेंट गाइड</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें। आधिकारिक अपडेट के लिए <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> पोर्टल देखें।</p>
<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">GujRERA और e-Dhara 7/12 वेरिफिकेशन तथा अहमदाबाद से फ्री साइट विजिट कैब के लिए कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2027%20दिसंबर%202026%20RERA%20और%20प्लॉट%20वेरिफिकेशन%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>
<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl"><h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा में रजिस्ट्री के बाद e-Dhara 7/12 म्यूटेशन क्यों जरूरी है?</h3><p class="text-slate-600 text-sm">e-Dhara म्यूटेशन से गुजरात के आधिकारिक राजस्व रिकॉर्ड (7/12) में खरीदार का नाम दर्ज होता है।</p></div>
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
    console.log(`[✓] Dec 27 News Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
