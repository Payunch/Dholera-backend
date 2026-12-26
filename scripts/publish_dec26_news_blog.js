const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec26_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798254268/dholera/images/dholera-news-26dec2026-airport-interchange-cover.jpg',
  hospital: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798254269/dholera/images/dholera-news-26dec2026-hospital-civic-fig2.jpg',
  office: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798254271/dholera/images/dholera-news-26dec2026-title-office-fig3.jpg',
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
  console.log('[Images] Loaded Cloudinary URLs from uploaded_dec26_image_urls.json');
}

const blogData = {
  title: 'Dholera News 26 December 2026: Dec 24–26 Updates, Airport, Bhimnath Rail & TP1–TP4 Plot Rates',
  seoTitle: 'Dholera News 26 December 2026: Dec 24–26 Updates & Plot Rates',
  focusKeyword: 'dholera news 26 december 2026',
  seoKeywords: 'dholera news 26 december 2026',
  seoDescription: 'Dholera News 26 December 2026: Latest Dec 24–26 updates on Navagam Airport, 45-min Expressway, Tata Fab, Bhimnath rail, 200-bed hospital & TP1–TP4 plot rates.',
  slug: 'dholera-news-26-december-2026-dec-24-26-updates-plot-rates',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 26 december 2026 Navagam International Airport runway and six lane expressway interchange',
  imageTitle: 'Dholera News 26 December 2026: Dec 24–26 Updates, Airport & TP1–TP4 Rates',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 26 December 2026, Dholera News 24 25 26 Dec 2026, Dholera Airport Navagam, Bhimnath Rail Link, TP1 TP2 TP4 Plot Rates, Collector NA Dholera',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-26 08:30:00.000 +00:00',
  lang: 'en',
  content: `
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
  <img src="${IMAGES.cover}" alt="Dholera news 26 december 2026 Navagam International Airport runway and six lane expressway interchange" class="w-full rounded-xl shadow-md object-cover" />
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
  <img src="${IMAGES.hospital}" alt="Dholera news 26 december 2026 modern 200 bed multi specialty hospital and civic campus" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Modern multi-specialty healthcare and civic infrastructure inside the Phase 1 Activation Area targeting year-end 2026 readiness.</figcaption>
</figure>

<p>
  On the social-infrastructure front, the <strong>200-bed multi-specialty hospital</strong> inside the Activation Area is hitting year-end completion targets alongside operational international curriculum schools, a fire station, and upcoming hospitality projects such as Hyatt Place. For incoming engineers and families, healthcare and schooling readiness removes the final hesitation against relocating to Dholera in 2027.
</p>

<h2>3. Inside-SIR vs. Outside-SIR Plot Prices (Dec 24–26, 2026 Market Audit)</h2>
<p>
  One of the most searched questions in <strong>dholera news 26 december 2026</strong> is why two plots advertised online as "Dholera Smart City" can differ in price by ₹6,000+ per square yard. The answer is simple: <strong>Inside-SIR (DSIRDA-sanctioned TP1–TP6)</strong> versus <strong>Outside-SIR peripheral village land</strong>. Unapproved schemes outside the official SIR boundary do not receive underground SCADA utilities, 6-lane paved roads, or municipal services.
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
  <img src="${IMAGES.office}" alt="Dholera news 26 december 2026 property advisor and investors checking TP1 land title documents" class="w-full rounded-xl shadow-md object-cover" />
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
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 Call +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=Hello%20Naresh%20ji,%20I%20read%20Dholera%20News%2026%20December%202026%20and%20want%20TP1-TP2%20plot%20details." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp Advisory</a>
  </div>
</div>`,

  title_gu: 'ધોલેરા ન્યૂઝ 26 ડિસેમ્બર 2026: 24–26 ડિસેમ્બર અપડેટ્સ, એરપોર્ટ, ભીમનાથ રેલ અને TP1–TP4 પ્લોટ ભાવ',
  seoTitle_gu: 'ધોલેરા ન્યૂઝ 26 ડિસેમ્બર 2026: 24–26 ડિસેમ્બર અપડેટ્સ અને ભાવ',
  seoDescription_gu: 'ધોલેરા ન્યૂઝ 26 ડિસેમ્બર 2026: 24–26 ડિસેમ્બરના નવાગામ એરપોર્ટ, 45-મિનિટ એક્સપ્રેસવે, Tata ફેબ, ભીમનાથ રેલ અને TP1–TP4 પ્લોટ ભાવની સંપૂર્ણ વિગત.',
  content_gu: `<p class="lead"><strong>ધોલેરા ન્યૂઝ 26 ડિસેમ્બર 2026</strong> (24, 25 અને 26 ડિસેમ્બરનો સંયુક્ત અહેવાલ) મુજબ અમદાવાદ–ધોલેરા એક્સપ્રેસવે પર 45 મિનિટની મુસાફરી, નવાગામ એરપોર્ટનો 3,200 મીટર રનવે અને ATC ટાવર (~80% પૂર્ણ), Tata Electronics ₹91,000 કરોડ ફેબ (HTL Co. Japan, INOX Air Products, DHL સાથે), 200 બેડ હોસ્પિટલ અને ભીમનાથ રેલ-MMLP કોરિડોર 2027 માટે મજબૂત આધાર બને છે.</p>

<h2>24–26 ડિસેમ્બર 2026 TP1, TP2 અને ભીમનાથ (TP4) પ્લોટ ભાવ</h2>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>TP2 (એક્ટિવેશન / સેમિકન્ડક્ટર નજીક):</strong> ₹8,000 થી ₹15,000+ પ્રતિ ચો. વાર (તૈયાર રેસીડેન્શિયલ/કોમર્શિયલ લેઆઉટ ₹12,600–₹13,500+).</li>
  <li><strong>TP1 (આંબલી–કાદીપુર–ભાડિયાદ):</strong> ₹5,000 થી ₹10,500 પ્રતિ ચો. વાર (કલેક્ટર NA અને Form-F સ્પષ્ટ ટાઇટલ).</li>
  <li><strong>ભીમનાથ / TP4 ફ્રેઇટ બેલ્ટ:</strong> ₹4,800 થી ₹11,500+ પ્રતિ ચો. વાર (રેલવે સેફ્ટી બફર અને FP સીમાંકન તપાસવું જરૂરી).</li>
</ul>

<figure class="my-6">
  <img src="${IMAGES.hospital}" alt="ધોલેરા 200 બેડ હોસ્પિટલ 26 ડિસેમ્બર 2026" class="w-full rounded-xl shadow-md object-cover" />
</figure>

<p>વધુ માહિતી માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a>, <a href="/investment-guide">ઇન્વેસ્ટમેન્ટ ગાઇડ</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ. સત્તાવાર વિગતો માટે <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> ની મુલાકાત લો.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1, TP2 અને TP4 ના વેરિફાઇડ કલેક્ટર NA પ્લોટ્સ, 7/12 ચકાસણી અને અમદાવાદથી ફ્રી સાઇટ વિઝિટ કેબ માટે આજે જ કોલ કે WhatsApp કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કોલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2026%20ડિસેમ્બર%202026%20ધોલેરા%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">26 ડિસેમ્બર 2026 મુજબ TP1 અને TP2 માં પ્લોટનો ભાવ શું છે?</h3>
    <p class="text-slate-600 text-sm">TP1 માં ₹5,000–₹10,500 પ્રતિ ચો. વાર અને TP2 માં ₹8,000–₹15,000+ પ્રતિ ચો. વાર ચાલે છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">નવાગામ એરપોર્ટ પર ફ્લાઇટ્સ ક્યારે શરૂ થશે?</h3>
    <p class="text-slate-600 text-sm">રનવે અને ATC ટાવર તૈયાર છે (~80% કામ પૂર્ણ) અને 2027ની શરૂઆતમાં કોમર્શિયલ કામગીરીનું લક્ષ્ય છે.</p>
  </div>
</div>`,

  title_hi: 'धोलेरा न्यूज़ 26 दिसंबर 2026: 24–26 दिसंबर अपडेट्स, एयरपोर्ट, भीमनाथ रेल और TP1–TP4 प्लॉट रेट्स',
  seoTitle_hi: 'धोलेरा न्यूज़ 26 दिसंबर 2026: 24–26 दिसंबर अपडेट्स और रेट्स',
  seoDescription_hi: 'धोलेरा न्यूज़ 26 दिसंबर 2026: 24–26 दिसंबर के नवागाम एयरपोर्ट, 45-मिनट एक्सप्रेसवे, Tata फैब, भीमनाथ रेल और TP1–TP4 प्लॉट रेट्स की पूरी जानकारी।',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 26 दिसंबर 2026</strong> (24, 25 और 26 दिसंबर की संयुक्त रिपोर्ट) के अनुसार अहमदाबाद–धोलेरा एक्सप्रेसवे से 45 मिनट की कनेक्टिविटी, नवागाम एयरपोर्ट का 3,200 मीटर रनवे और ATC टावर (~80% पूर्ण), Tata Electronics ₹91,000 करोड़ फैब (HTL Co. Japan, INOX Air Products, DHL के साथ), 200-बेड अस्पताल और भीमनाथ रेल-MMLP कॉरिडोर 2027 की तेज़ी को दर्शाते हैं।</p>

<h2>24–26 दिसंबर 2026 TP1, TP2 और भीमनाथ (TP4) प्लॉट रेट्स</h2>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>TP2 (एक्टिवेशन / सेमीकंडक्टर के पास):</strong> ₹8,000 से ₹15,000+ प्रति वर्ग गज (तैयार लेआउट ₹12,600–₹13,500+)।</li>
  <li><strong>TP1 (आंबली–कादीपुर–भाडियाद):</strong> ₹5,000 से ₹10,500 प्रति वर्ग गज (कलेक्टर NA और Form-F क्लियर टाइटल)।</li>
  <li><strong>भीमनाथ / TP4 फ्रेट बेल्ट:</strong> ₹4,800 से ₹11,500+ प्रति वर्ग गज (रेलवे सेफ्टी बफर और FP सीमांकन की जांच जरूरी)।</li>
</ul>

<figure class="my-6">
  <img src="${IMAGES.hospital}" alt="धोलेरा 200 बेड अस्पताल 26 दिसंबर 2026" class="w-full rounded-xl shadow-md object-cover" />
</figure>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a>, <a href="/investment-guide">इन्वेस्टमेंट गाइड</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें। आधिकारिक अपडेट के लिए <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> पोर्टल देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1, TP2 और TP4 के वेरिफाइड कलेक्टर NA प्लॉट्स, 7/12 जांच और अहमदाबाद से फ्री साइट विजिट कैब के लिए कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2026%20दिसंबर%202026%20धोलेरा%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">26 दिसंबर 2026 को TP1 और TP2 में प्लॉट का रेट क्या है?</h3>
    <p class="text-slate-600 text-sm">TP1 में ₹5,000–₹10,500 प्रति वर्ग गज और TP2 में ₹8,000–₹15,000+ प्रति वर्ग गज चल रहा है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">नवागाम एयरपोर्ट पर कमर्शियल उड़ानें कब शुरू होंगी?</h3>
    <p class="text-slate-600 text-sm">रनवे और ATC टावर तैयार हैं (~80% कार्य पूर्ण) तथा 2027 की शुरुआत में कमर्शियल संचालन का लक्ष्य है।</p>
  </div>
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
    console.log(`[✓] Dec 26 News Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
