const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec22_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797933155/dholera/images/dholera-news-22dec2026-master-panorama-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797933156/dholera/images/dholera-news-22dec2026-civic-commercial-plaza-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797933157/dholera/images/dholera-news-22dec2026-tp1-family-visit-fig3.jpg'
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
  console.log('[Images] Loaded Cloudinary URLs from uploaded_dec22_image_urls.json');
}

const blogData = {
  title: 'Dholera News 22 December 2026: Complete 2027 Master Report',
  seoTitle: 'Dholera News 22 December 2026: Complete 2027 Master Report',
  focusKeyword: 'dholera news 22 december 2026',
  seoKeywords: 'dholera news 22 december 2026',
  seoDescription: 'Latest Dholera news 22 December 2026: Airport, Expressway, Tata Semiconductor Fab, 200-bed hospital, 2027 plot price per sq yard & TP1-TP6 buyer guide.',
  slug: 'dholera-news-22-december-2026-complete-2027-master-report',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 22 december 2026 smart city golden hour panorama expressway ABCD hub and solar park',
  imageTitle: 'Dholera News 22 December 2026: Complete Infrastructure, Plot Rates & 2027 Master Report',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 22 December 2026, Dholera Smart City Latest News, Dholera Plot Price 2026, Dholera Airport Tata Fab, TP1 TP2 Collector NA, Ahmedabad Dholera Expressway',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-22 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Welcome to the definitive <strong>dholera news 22 december 2026</strong> master intelligence report—your complete year-end briefing on Dholera Special Investment Region (SIR), Gujarat. Whether you are searching for the latest status of Dholera International Airport (Navagam), the operational 45-minute Ahmedabad–Dholera Expressway, Tata Electronics' ₹91,000-crore semiconductor fabrication campus, or verified 2026–2027 plot prices per square yard across TP1 through TP6, this <strong>dholera news 22 december 2026</strong> pillar guide consolidates every verified infrastructure milestone, village-level rate band, and legal due-diligence rule in one place.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">📌 Dec 22, 2026 Executive Snapshot: Dholera Smart City Ground Reality</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Ahmedabad–Dholera Expressway (Operational):</strong> The 109-km, 6-lane expressway is fully open, cutting drive time from Sarkhej (Ahmedabad) to Dholera SIR to roughly 45 minutes.</li>
    <li><strong>Dholera International Airport (Navagam):</strong> Airside civil works—3,200m Code 4E runway, taxiways, and ATC tower—are complete (~80% overall completion) as AAI–DIACL licensing targets early-2027 commercial readiness.</li>
    <li><strong>Tata Electronics Semiconductor Hub:</strong> Construction and cleanroom/supply-chain integration on the ~₹91,000-crore PSMC-partnered wafer fab continue scaling, drawing global chemical and logistics vendors.</li>
    <li><strong>TP1–TP2 Activation Area Plot Rates (Dec 2026):</strong> Completed resale zones trade around ₹12,600–₹13,500/sq. yd, active Collector NA bookings at ₹9,000–₹11,700/sq. yd, and pre-launch infrastructure belts at ₹6,500–₹7,500/sq. yd.</li>
    <li><strong>200-Bed Hospital &amp; 300MW+ Solar Grid:</strong> Civic healthcare infrastructure in the Activation Area targets late-December 2026 completion alongside 300 MW of operational grid-connected solar power.</li>
  </ul>
</div>

<h2>Dholera News 22 December 2026: Expressway, Airport &amp; Rail Connectivity</h2>
<p>Connectivity is the single fastest driver of real estate re-rating in any greenfield city, and as confirmed in today's <strong>dholera news 22 december 2026</strong> ground audit under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> planning, Dholera SIR has decisively crossed from "paper blueprint" into active physical access. Previously, a visit from Ahmedabad took over two hours along crowded state highways; today, the inaugurated 109-km, 6-lane Ahmedabad–Dholera Expressway delivers a smooth 45-minute commute straight into the Activation Area and Adhelai.</p>
<p>Just north of the Activation Area at Navagam, Dholera International Airport has completed its 3,200-meter runway, taxiways, and Air Traffic Control (ATC) tower, with calibration flights executed and overall project completion sitting around 80%. Under Airports Authority of India (AAI) and DIACL operational agreements, commercial passenger and cargo flights—backed by a dedicated 2,500-square-meter cargo terminal scalable toward 100,000 tonnes—are positioned as a major early-2027 catalyst.</p>
<p>Complementing road and air access, two rail projects strengthen Dholera's long-term industrial backbone: first, the Bhimnath–Dholera broad-gauge rail spur linking heavy factories directly to the Western Dedicated Freight Corridor (DFC) and Bhavnagar Port (65 km south); and second, the proposed ₹20,667-crore Sarkhej–Dholera semi-high-speed rapid rail corridor advancing through planning and tender stages. You can inspect all expressway interchanges, airport buffers, and rail alignments on our <a href="/tp-maps">Dholera TP Maps directory</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 22 december 2026 smart city golden hour panorama expressway ABCD hub and solar park" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Golden-hour aerial panorama of Dholera Smart City SIR showing the 6-lane expressway, ABCD administrative hub, semiconductor campus, and solar arrays.</figcaption>
</figure>

<h2>Tata Semiconductor Fab, Solar Park &amp; Civic Infrastructure Status</h2>
<p>Beyond transport, industrial anchoring determines whether land values hold steady and generate real rental demand. Highlighted in this <strong>dholera news 22 december 2026</strong> industrial tracker alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> policy updates, Tata Electronics' ₹91,000-crore semiconductor fabrication plant—developed with Taiwan's PSMC inside a dedicated SEZ—is anchoring India's "Semicon City" vision. Global ecosystem suppliers for specialty gases, photoresists, display components, and cleanroom logistics (such as Fujifilm and allied vendors) are actively evaluating warehouse and support footprints nearby.</p>
<p>Supporting these power- and water-intensive industries is Dholera's finished utility spine inside the 22.54 sq. km. core Activation Area (within the 154 sq. km. Phase 1 TP1–TP2 cluster): 400kV/220kV Gas-Insulated Substations (GIS), ~300 MW of operational solar power generation feeding clean energy into the grid, bulk Water Treatment Plants (WTP), Sewage Treatment Plants (STP), and a 20 MLD Common Effluent Treatment Plant (CETP) framework enabling zero-liquid-discharge compliance. Every utility—11kV/33kV power, potable and recycled water, stormwater drainage, and ICT optical fiber—runs inside concrete underground ducts beneath paved sidewalks, leaving sectors completely free of overhead wires.</p>
<p>Equally significant for families and engineers relocating in 2027 is social infrastructure: international curriculum schools are already operational inside the Activation Area, while construction on a vital 200-bed multi-specialty hospital is targeting late-December 2026 completion. Historically, once schools and multi-specialty healthcare open inside an industrial city, residential occupancy and rental yields rise sharply within 6 to 12 months. Monitor live civic and industrial rollouts in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Dholera SIR commercial and civic plaza with solar parking canopies and EV charging" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Modern commercial and civic plaza featuring solar parking canopies, EV charging bays, and wide 6-lane avenues in Dholera SIR.</figcaption>
</figure>

<h2>Dholera Plot Price Per Sq. Yard (December 2026) &amp; TP1–TP6 Comparison</h2>
<p>One of the highest-volume Google search queries covered in <strong>dholera news 22 december 2026</strong> buyer research is the exact price of plots in Dholera Smart City. Unlike uniform metro apartments, Dholera pricing varies dramatically across Town Planning (TP) schemes and legal approval status. The table below summarizes verified December 2026 market bands:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Zone / Project Tier</th>
        <th class="border border-slate-300 p-3">Dec 2026 Price Band (Per Sq. Yd)</th>
        <th class="border border-slate-300 p-3">Infrastructure Readiness</th>
        <th class="border border-slate-300 p-3">Best-Fit Buyer Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Activation Area Completed / Resale (TP1–TP2)</td>
        <td class="border border-slate-300 p-3">₹12,600 – ₹13,500 (~₹1,400–₹1,500/sq.ft)</td>
        <td class="border border-slate-300 p-3">100% roads, WTP/STP, ICT ducts &amp; 400kV grid live</td>
        <td class="border border-slate-300 p-3">Immediate construction, rental PGs &amp; fastest resale liquidity</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Activation Area Active Bookings (TP1–TP2)</td>
        <td class="border border-slate-300 p-3">₹9,000 – ₹11,700 (~₹1,000–₹1,300/sq.ft)</td>
        <td class="border border-slate-300 p-3">Trunk infrastructure ready; internal layout finishing</td>
        <td class="border border-slate-300 p-3">Balanced 3–5 year appreciation &amp; Collector NA safety</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP3–TP4 Airport &amp; Logistics Belts</td>
        <td class="border border-slate-300 p-3">₹6,500 – ₹7,500 (~₹725–₹850/sq.ft)</td>
        <td class="border border-slate-300 p-3">Arterial roads &amp; airport logistics corridors rolling out</td>
        <td class="border border-slate-300 p-3">Medium-long 5–8 year hold; verify F-Form &amp; NA</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP5–TP6 Outer Ring &amp; Outside-SIR</td>
        <td class="border border-slate-300 p-3">₹1,800 – ₹5,400 (~₹200–₹600/sq.ft)</td>
        <td class="border border-slate-300 p-3">Early planning (2030–2040) or unapproved raw land</td>
        <td class="border border-slate-300 p-3">Avoid unapproved outside-SIR pockets lacking NA/FP</td>
      </tr>
    </tbody>
  </table>
</div>

<p>When comparing quotes, always ask for the all-inclusive landed cost—checking whether Base Selling Price (BSP) excludes External Development Charges (EDC), Infrastructure Maintenance Deposits (IFMS), or Preferential Location Charges (PLC) for corner and park-facing plots. Remember that corner plots on 18m–24m sector roads typically command a modest premium upfront while delivering 15%–25% faster resale velocity later. Compare zone-by-zone return models in our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<h2>Complete Legal Due-Diligence Checklist: NA, 7/12, RERA, Jantri &amp; NRI Rules</h2>
<p>High search interest around <strong>dholera news 22 december 2026</strong> also brings aggressive cold-calling from unverified brokers pitching cheap agricultural parcels outside Town Planning boundaries. Protect your capital by enforcing this seven-point legal checklist before paying any booking token:</p>
<ol>
  <li><strong>DSIRDA Final Plot (FP) &amp; F-Form Verification:</strong> Confirm the exact Revenue Survey Number and allotted DSIRDA Final Plot number inside TP1–TP4. Never buy a plot with a vague "near airport" pin and no FP allotment.</li>
  <li><strong>Collector Non-Agricultural (NA) Order:</strong> Only buy plots with an already-issued Collector NA conversion order. Under FEMA, NRIs and OCIs cannot legally purchase agricultural land in India, making valid Collector NA mandatory.</li>
  <li><strong>30-Year Title Search &amp; AnyROR Check:</strong> Obtain an independent advocate's 30-year Title Clearance Certificate and Non-Encumbrance Certificate (NEC), verifying 7/12 extracts, Form 6 (Hak Patrak), and Form 8A online on Gujarat's AnyROR portal.</li>
  <li><strong>GujRERA Registration:</strong> For plotted townships exceeding 500 sq. meters or 8+ units, verify GujRERA registration and sanctioned layout drawings.</li>
  <li><strong>Jantri &amp; Stamp Duty Compliance:</strong> Budget for 4.90% Gujarat Stamp Duty plus 1.00% Registration Fee calculated at or above official village-wise Jantri circle rates under Section 32A, plus 1% TDS (Form 26QB) if the deal is ₹50 lakh or above.</li>
  <li><strong>Individual Registered Sale Deed (Dastavej):</strong> Avoid "fractional" or undivided-share co-ownership agreements; insist on an independent registered Sale Deed with physical concrete boundary pillars.</li>
  <li><strong>Post-Registry e-Dhara 7/12 Mutation:</strong> After registration, track Kacha Nondh, the 30-day Section 135-D notice period, and Pakka Nondh certification so your name updates cleanly on the official 7/12 extract.</li>
</ol>
<p>For NRI buyers in the UAE, USA, UK, Canada, or Australia, executing a Special Power of Attorney attested by the Indian Consulate and adjudicated in Gujarat within 90 days allows smooth Sub-Registrar registration without flying to India—while funding via NRE/NRO accounts preserves clean Form 15CA/15CB repatriation trails upon future resale. Browse pre-vetted, clear-title Collector NA layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Indian property advisor and investor family inspecting demarcated Dholera TP1 plot" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Property advisor guiding an investor family during a site inspection of a demarcated Collector NA plot in Dholera SIR TP1.</figcaption>
</figure>

<h2>2027–2030 Strategic Outlook: How to Position Your Portfolio Today</h2>
<p>Looking ahead from this <strong>dholera news 22 december 2026</strong> benchmark into 2027 and beyond, three asset strategies stand out depending on your budget and holding horizon. First, retail and NRI investors with budgets between ₹15 lakh and ₹45 lakh should prioritize 150 to 350 sq. yard individual Collector NA residential plots inside TP1 or TP2—these offer the widest future buyer pool, bank-loan eligibility (60%–75% LTV), and fastest resale liquidity as airport and hospital operations ramp up. Second, income-focused landlords with higher capital can construct twin 2BHK units or managed co-living PGs on 300–500 sq. yard TP1 plots to capture monthly corporate rent from semiconductor and aviation staff. Third, SMEs and HNI syndicates can target TP2 plug-and-play industrial parcels or 24m–70m high-FSI commercial avenues tied to Bhavnagar Port (65 km) and Bhimnath rail logistics.</p>
<p>Whichever path you choose, remember that driving down the 45-minute Ahmedabad–Dholera Expressway to inspect the ABCD Building, road grids, utility chambers, and original registry papers in person remains the best safeguard against misleading marketing claims. Every verified milestone documented in <strong>dholera news 22 december 2026</strong> reinforces why early-cycle, clear-title positioning inside TP1 and TP2 remains one of western India's most compelling long-term land opportunities.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Dholera Advisory &amp; Free Site Visit • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want live December 2026 rate sheets, village-wise TP1–TP2 Collector NA plots, 7/12 &amp; F-Form verification, or a complimentary guided cab visit from Ahmedabad? Connect directly with founder Naresh Gohel today.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2022%20December%202026%20Master%20Report%20and%20want%20verified%20TP1-TP2%20plot%20rates%20%26%20site%20visit%20details." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 22 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the current plot price per sq. yard in Dholera Smart City (Dec 2026)?</h3>
    <p class="text-slate-600 text-sm">Verified TP1–TP2 Activation Area completed/resale plots trade around ₹12,600–₹13,500 per sq. yard, active Collector NA bookings range from ₹9,000–₹11,700 per sq. yard, and pre-launch infrastructure-belt phases start near ₹6,500–₹7,500 per sq. yard.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is the Ahmedabad–Dholera Expressway open right now?</h3>
    <p class="text-slate-600 text-sm">Yes. The 109-km, 6-lane Ahmedabad–Dholera Expressway is operational, cutting travel time between Ahmedabad and Dholera SIR to roughly 45 minutes.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">When will Dholera International Airport start commercial flights?</h3>
    <p class="text-slate-600 text-sm">Airside civil works including the 3,200m runway and ATC tower are complete (~80% overall project progress), with calibration landings done and AAI–DIACL licensing targeting early-2027 commercial readiness.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the status of Tata Electronics' semiconductor plant in Dholera?</h3>
    <p class="text-slate-600 text-sm">Tata Electronics' ~₹91,000-crore PSMC-partnered wafer fab is actively progressing through structural and cleanroom integration phases alongside global supply-chain partner onboarding.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which TP scheme in Dholera is safest for retail buyers?</h3>
    <p class="text-slate-600 text-sm">Phase 1—covering TP1 and TP2 (~154 sq km including the 22.54 sq km core Activation Area)—is safest because trunk roads, WTP/STP water, 400kV power, and underground ICT ducts are already established.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can NRIs buy and finance plots in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Yes. NRIs and OCIs can legally purchase Collector NA residential and commercial plots via NRE/NRO accounts without prior RBI approval, and approved TP1–TP2 plots also qualify for bank financing.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How much stamp duty and registration fee applies in Dholera?</h3>
    <p class="text-slate-600 text-sm">Standard Gujarat registry costs are 4.90% Stamp Duty plus 1.00% Registration Fee on the higher of deed value or Jantri rate, plus 1% TDS under Section 194-IA for deals of ₹50 lakh or more.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I book a free guided site visit to Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to schedule a complimentary guided cab visit from Ahmedabad covering the Expressway, ABCD Building, and verified Collector NA plots.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 22 ડિસેમ્બર 2026: 2027 માસ્ટર રિપોર્ટ, એરપોર્ટ, ફેબ અને પ્લોટ ભાવ',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 22 ડિસેમ્બર 2026:</strong> અમદાવાદ–ધોલેરા એક્સપ્રેસવે (45 મિનિટ મુસાફરી), નવાગામ ઇન્ટરનેશનલ એરપોર્ટ (~80% પૂર્ણ, 2027 કોમર્શિયલ લોન્ચ લક્ષ્ય), ટાટા ₹91,000 કરોડ સેમિકન્ડક્ટર ફેબ, 200 બેડ હોસ્પિટલ અને TP1–TP6 ના ડિસેમ્બર 2026 પ્લોટ ભાવ (₹9,000 થી ₹13,500 પ્રતિ ચો.વાર) ની સંપૂર્ણ માહિતી અહીં રજૂ કરવામાં આવી છે.</p>

<h2>22 ડિસેમ્બર 2026 ના મુખ્ય ઇન્ફ્રાસ્ટ્રક્ચર અને ભાવ અપડેટ્સ</h2>
<ul>
  <li><strong>એક્સપ્રેસવે અને એરપોર્ટ:</strong> 109 કિમી 6-લેન એક્સપ્રેસવે કાર્યરત છે અને નવાગામ એરપોર્ટનો 3,200 મીટર રનવે તથા ATC ટાવર તૈયાર છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>સેમિકન્ડક્ટર, સોલાર અને હોસ્પિટલ:</strong> ટાટા–PSMC ફેબ, 300 MW+ સોલાર ગ્રીડ અને 200 બેડ મલ્ટી-સ્પેશિયાલિટી હોસ્પિટલ 2027 ના વિકાસને વેગ આપી રહ્યા છે (<a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a>).</li>
  <li><strong>TP1–TP2 પ્લોટ ભાવ (ડિસેમ્બર 2026):</strong> તૈયાર એક્ટિવેશન એરિયામાં ₹12,600–₹13,500/ચો.વાર, સક્રિય બુકિંગમાં ₹9,000–₹11,700/ચો.વાર અને પ્રી-લોન્ચ બેલ્ટમાં ₹6,500–₹7,500/ચો.વાર.</li>
  <li><strong>કાનૂની સુરક્ષા:</strong> હંમેશા DSIRDA ફાઇનલ પ્લોટ (FP), કલેક્ટર NA ઓર્ડર, AnyROR 7/12, GujRERA અને e-Dhara નોંધ ચકાસો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a>, <a href="/investment-guide">ઇન્વેસ્ટમેન્ટ ગાઇડ</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 ના વેરિફાઇડ કલેક્ટર NA પ્લોટ્સ, 7/12 દસ્તાવેજ અને અમદાવાદથી ફ્રી સાઇટ વિઝિટ કેબ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2022%20ડિસેમ્બર%202026%20માસ્ટર%20રિપોર્ટ%20અને%20TP1-TP2%20પ્લોટ%20રેટ્સ%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ડિસેમ્બર 2026 માં ધોલેરા TP1–TP2 માં પ્લોટનો ભાવ શું છે?</h3>
    <p class="text-slate-600 text-sm">એક્ટિવેશન એરિયામાં તૈયાર પ્લોટ્સ ₹12,600–₹13,500 પ્રતિ ચોરસ વાર અને સક્રિય કલેક્ટર NA બુકિંગ ₹9,000–₹11,700 પ્રતિ ચોરસ વાર આસપાસ છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">નવાગામ એરપોર્ટ પર ફ્લાઇટ્સ ક્યારે શરૂ થશે?</h3>
    <p class="text-slate-600 text-sm">3,200 મીટર રનવે અને ATC ટાવર તૈયાર છે (~80% કામ પૂર્ણ) અને 2027 ની શરૂઆતમાં કોમર્શિયલ કામગીરીનું લક્ષ્ય છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 22 दिसंबर 2026: 2027 मास्टर रिपोर्ट, एयरपोर्ट, फैब व प्लॉट रेट्स',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 22 दिसंबर 2026:</strong> अहमदाबाद–धोलेरा एक्सप्रेसवे (45 मिनट सफर), नवागाम इंटरनेशनल एयरपोर्ट (~80% पूर्ण, 2027 कमर्शियल लॉन्च लक्ष्य), टाटा ₹91,000 करोड़ सेमीकंडक्टर फैब, 200-बेड अस्पताल और TP1–TP6 के दिसंबर 2026 प्लॉट रेट्स (₹9,000 से ₹13,500 प्रति वर्ग गज) की संपूर्ण जानकारी इस मास्टर रिपोर्ट में पढ़ें।</p>

<h2>22 दिसंबर 2026 की प्रमुख खबरें व कीमतें</h2>
<ul>
  <li><strong>एक्सप्रेसवे व एयरपोर्ट:</strong> 109 किमी 6-लेन एक्सप्रेसवे चालू है और नवागाम एयरपोर्ट का 3,200 मीटर रनवे व ATC टावर तैयार हैं (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>सेमीकंडक्टर, सोलर व अस्पताल:</strong> टाटा–PSMC फैब, 300 MW+ सोलर ग्रिड और 200-बेड मल्टी-स्पेशियलिटी अस्पताल 2027 में विकास को गति दे रहे हैं (<a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a>)।</li>
  <li><strong>TP1–TP2 प्लॉट कीमतें (दिसंबर 2026):</strong> रेडी एक्टिवेशन एरिया में ₹12,600–₹13,500/वर्ग गज, सक्रिय कलेक्टर NA बुकिंग ₹9,000–₹11,700/वर्ग गज और प्री-लॉन्च बेल्ट ₹6,500–₹7,500/वर्ग गज।</li>
  <li><strong>कानूनी सुरक्षा:</strong> हमेशा DSIRDA फाइनल प्लॉट (FP), कलेक्टर NA ऑर्डर, AnyROR 7/12, GujRERA और e-Dhara म्यूटेशन जांचें।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a>, <a href="/investment-guide">इन्वेस्टमेंट गाइड</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 के वेरिफाइड कलेक्टर NA प्लॉट्स, 7/12 कागजात और अहमदाबाद से फ्री साइट विजिट कैब के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2022%20दिसंबर%202026%20मास्टर%20रिपोर्ट%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">दिसंबर 2026 में धोलेरा TP1–TP2 में प्लॉट का रेट क्या है?</h3>
    <p class="text-slate-600 text-sm">एक्टिवेशन एरिया में तैयार प्लॉट्स ₹12,600–₹13,500 प्रति वर्ग गज और सक्रिय कलेक्टर NA बुकिंग ₹9,000–₹11,700 प्रति वर्ग गज के बीच हैं।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">नवागाम एयरपोर्ट पर कमर्शियल उड़ानें कब शुरू होंगी?</h3>
    <p class="text-slate-600 text-sm">3,200 मीटर रनवे और ATC टावर तैयार हैं (~80% कार्य पूर्ण) तथा 2027 की शुरुआत में कमर्शियल संचालन का लक्ष्य है।</p>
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

    await sequelize.query(`UPDATE Updates SET slug = '${blogData.slug}', publishedAt = '${blogData.publishedAt}', createdAt = '${blogData.publishedAt}', published = 1, isApproved = 1 WHERE id = ${post.id}`);
    console.log(`[✓] Dec 22 Master Report Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
