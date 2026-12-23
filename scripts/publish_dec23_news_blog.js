const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec23_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798019257/dholera/images/dholera-news-23dec2026-activation-area-cover.jpg',
  semicon: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798019258/dholera/images/dholera-news-23dec2026-semicon-campus-fig2.jpg',
  tp1visit: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798019260/dholera/images/dholera-news-23dec2026-tp1-site-visit-fig3.jpg',
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
  console.log('[Images] Loaded Cloudinary URLs from uploaded_dec23_image_urls.json');
}

const blogData = {
  title: 'Dholera News 23 December 2026: 2027 Ground Reality, TP1–TP6 Comparison & Top 10 Buyer Search Queries',
  seoTitle: 'Dholera News 23 December 2026: 2027 Reality & Top Queries',
  focusKeyword: 'dholera news 23 december 2026',
  seoKeywords: 'dholera news 23 december 2026',
  seoDescription: 'Dholera News 23 December 2026: 200-bed hospital, Tata ₹91,000 Cr fab, Navagam Airport 2027 readiness, TP1–TP6 comparison, and top Google buyer queries.',
  slug: 'dholera-news-23-december-2026-2027-ground-reality-tp1-tp6-buyer-queries',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 23 december 2026 Phase 1 Activation Area six lane boulevard and TP1 sectors',
  imageTitle: 'Dholera News 23 December 2026: 2027 Ground Reality & TP1–TP6 Guide',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 23 December 2026, Dholera Smart City 2027, TP1 vs TP2 Dholera, Tata Semiconductor Dholera, Dholera Airport Navagam, Collector NA Plot Dholera',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-23 08:30:00.000 +00:00',
  lang: 'en',
  content: `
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

<figure class="my-6">
  <img src="${IMAGES.cover}" alt="Dholera news 23 december 2026 Phase 1 Activation Area six lane boulevard and TP1 sectors" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Aerial view of Dholera SIR Phase 1 Activation Area showcasing 6-lane paved smart-city boulevards, green parks, and demarcated TP sectors.</figcaption>
</figure>

<h2>2. Tata ₹91,000 Crore Semiconductor Fab &amp; Global Supply-Chain Ecosystem</h2>
<p>
  The biggest structural driver behind <strong>dholera news 23 december 2026</strong> is industrial job creation rather than weekend speculation. Tata Electronics’ ₹91,000-crore 300mm semiconductor wafer fabrication facility—being built in partnership with Taiwan’s Powerchip Semiconductor Manufacturing Corporation (PSMC)—has catalyzed an entire tier-one supplier ecosystem inside Dholera SIR.
</p>

<figure class="my-6">
  <img src="${IMAGES.semicon}" alt="Dholera news 23 december 2026 semiconductor manufacturing campus and six lane avenue" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: Modern cleanroom manufacturing infrastructure and solar-powered industrial avenues anchoring Dholera SIR's 2027 semiconductor ecosystem.</figcaption>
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
  <img src="${IMAGES.tp1visit}" alt="Dholera news 23 december 2026 property advisor reviewing TP1 zoning map with investors" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: On-ground verification of Town Planning Final Plot boundaries, concrete pillars, and flush utility chambers in Dholera SIR TP1.</figcaption>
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

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h2 class="text-2xl font-bold text-white mt-0 mb-2">Book Your Verified Dholera SIR Site Visit &amp; Title Check</h2>
  <p class="text-slate-300 text-sm mb-4">
    Do not rely on hearsay or unverified maps. Speak directly with founder <strong>Naresh Gohel</strong> on <strong>+91 82004 48270</strong> for transparent TP1 &amp; TP2 plot comparisons, Collector NA document verification, and a complimentary site-visit cab from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 Call +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=Hello%20Naresh%20ji,%20I%20read%20Dholera%20News%2023%20December%202026%20and%20want%20TP1-TP2%20plot%20details." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp Advisory</a>
  </div>
</div>`,

  title_gu: 'ધોલેરા ન્યૂઝ 23 ડિસેમ્બર 2026: 2027 ગ્રાઉન્ડ રિયાલિટી, TP1–TP6 સરખામણી અને ટોપ 10 બાયર પ્રશ્નો',
  seoTitle_gu: 'ધોલેરા ન્યૂઝ 23 ડિસેમ્બર 2026: 2027 રિયાલિટી અને TP1–TP6',
  seoDescription_gu: 'ધોલેરા ન્યૂઝ 23 ડિસેમ્બર 2026: 200 બેડની હોસ્પિટલ, Tata ₹91,000 કરોડ ફેબ, નવાગામ એરપોર્ટ 2027, TP1–TP6 સરખામણી અને મુખ્ય બાયર પ્રશ્નો.',
  content_gu: `<p class="lead"><strong>ધોલેરા ન્યૂઝ 23 ડિસેમ્બર 2026</strong> મુજબ ધોલેરા SIR હવે 2027ની ઔદ્યોગિક અને રહેણાંક કામગીરી માટે સંપૂર્ણ સજ્જ થઈ રહ્યું છે. એક્ટિવેશન એરિયામાં 200 બેડની મલ્ટી-સ્પેશિયાલિટી હોસ્પિટલ, 45 મિનિટનો અમદાવાદ–ધોલેરા એક્સપ્રેસવે, ~80% પૂર્ણ નવાગામ ઇન્ટરનેશનલ એરપોર્ટ અને Tata Electronics ₹91,000 કરોડ સેમિકન્ડક્ટર ફેબ (Fujifilm, Inox Air Products, DHL સાથે) પ્લોટ ખરીદદારો માટે મજબૂત આધાર બને છે.</p>

<h2>23 ડિસેમ્બર 2026 ગ્રાઉન્ડ રિયાલિટી અને TP1–TP6 સરખામણી</h2>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>TP1 (એક્ટિવેશન કોર):</strong> ભૂગર્ભ SCADA પાણી, પાવર, ABCD ICCC બિલ્ડિંગ, હોસ્પિટલ અને 6-લેન રસ્તા તૈયાર છે.</li>
  <li><strong>TP2 (ઇન્ડસ્ટ્રિયલ અને મિક્સ્ડ ઝોન):</strong> સેમિકન્ડક્ટર અને લોજિસ્ટિક્સ ઇકોસિસ્ટમની નજીક રોજગાર-આધારિત રહેણાંક માંગ.</li>
  <li><strong>TP3 થી TP6:</strong> મધ્યમથી લાંબા ગાળાના રોકાણ માટે, જ્યાં આંતરિક સુવિધાઓ તબક્કાવાર વિકસી રહી છે.</li>
</ul>

<figure class="my-6">
  <img src="${IMAGES.semicon}" alt="ધોલેરા સેમિકન્ડક્ટર કેમ્પસ 23 ડિસેમ્બર 2026" class="w-full rounded-xl shadow-md object-cover" />
</figure>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a>, <a href="/investment-guide">ઇન્વેસ્ટમેન્ટ ગાઇડ</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ. સત્તાવાર અપડેટ માટે <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> ની મુલાકાત લો.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 ના વેરિફાઇડ કલેક્ટર NA પ્લોટ્સ, EDC/IFMS/PLC ખર્ચની સ્પષ્ટ માહિતી અને અમદાવાદથી ફ્રી સાઇટ વિઝિટ કેબ માટે કોલ કે WhatsApp કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કોલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2023%20ડિસેમ્બર%202026%20ધોલેરા%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">2027 માં ધોલેરા TP1 અને TP2 માંથી કયો ઝોન વધુ સુરક્ષિત છે?</h3>
    <p class="text-slate-600 text-sm">TP1 માં નાગરિક સુવિધાઓ અને 200 બેડ હોસ્પિટલ તૈયાર છે, જ્યારે TP2 સેમિકન્ડક્ટર ઇન્ડસ્ટ્રિયલ બેલ્ટની નજીક છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">પ્લોટ ખરીદતા પહેલા કયા છુપા ખર્ચ તપાસવા જોઈએ?</h3>
    <p class="text-slate-600 text-sm">બેઝ રેટ ઉપરાંત EDC/IDC, PLC, IFMS મેન્ટેનન્સ અને સ્ટેમ્પ ડ્યુટીની લેખિત વિગત હંમેશા પહેલા માંગો.</p>
  </div>
</div>`,

  title_hi: 'धोलेरा न्यूज़ 23 दिसंबर 2026: 2027 ग्राउंड रियलिटी, TP1–TP6 तुलना और टॉप 10 बायर सवाल',
  seoTitle_hi: 'धोलेरा न्यूज़ 23 दिसंबर 2026: 2027 रियलिटी और TP1–TP6',
  seoDescription_hi: 'धोलेरा न्यूज़ 23 दिसंबर 2026: 200-बेड अस्पताल, Tata ₹91,000 करोड़ फैब, नवागाम एयरपोर्ट 2027, TP1–TP6 तुलना और टॉप Google सवाल।',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 23 दिसंबर 2026</strong> के अनुसार धोलेरा SIR 2027 के व्यावसायिक और आवासीय संचालन के लिए पूरी तरह तैयार हो रहा है। एक्टिवेशन एरिया में 200-बेड मल्टी-स्पेशलिटी अस्पताल, 45 मिनट का अहमदाबाद–धोलेरा एक्सप्रेसवे, ~80% पूर्ण नवागाम इंटरनेशनल एयरपोर्ट और Tata Electronics ₹91,000 करोड़ सेमीकंडक्टर फैब (Fujifilm, Inox Air Products और DHL के साथ) प्लॉट खरीदारों के लिए मजबूत आधार हैं।</p>

<h2>23 दिसंबर 2026 ग्राउंड रियलिटी और TP1–TP6 तुलना</h2>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>TP1 (एक्टिवेशन कोर):</strong> भूमिगत SCADA पानी, बिजली, ABCD ICCC भवन, अस्पताल और 6-लेन सड़कें तैयार हैं।</li>
  <li><strong>TP2 (इंडस्ट्रियल और मिक्स्ड ज़ोन):</strong> सेमीकंडक्टर और लॉजिस्टिक्स इकोसिस्टम के पास रोजगार-आधारित हाउसिंग मांग।</li>
  <li><strong>TP3 से TP6:</strong> मध्यम से दीर्घकालिक निवेश के लिए उपयुक्त, जहाँ आंतरिक ढांचा चरणबद्ध विकसित हो रहा है।</li>
</ul>

<figure class="my-6">
  <img src="${IMAGES.semicon}" alt="धोलेरा सेमीकंडक्टर कैंपस 23 दिसंबर 2026" class="w-full rounded-xl shadow-md object-cover" />
</figure>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a>, <a href="/investment-guide">इन्वेस्टमेंट गाइड</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें। आधिकारिक अपडेट के लिए <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority</a> पोर्टल देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 के वेरिफाइड कलेक्टर NA प्लॉट्स, EDC/IFMS/PLC खर्च की पूरी जानकारी और अहमदाबाद से फ्री साइट विजिट कैब के लिए कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2023%20दिसंबर%202026%20धोलेरा%20TP1-TP2%20प्लॉट%20जानकारी%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">2027 में धोलेरा TP1 और TP2 में कौन सा ज़ोन सबसे सुरक्षित है?</h3>
    <p class="text-slate-600 text-sm">TP1 में 200-बेड अस्पताल, ABCD ICCC और पक्की सड़कें तैयार हैं, जबकि TP2 सेमीकंडक्टर इंडस्ट्रियल बेल्ट के सबसे करीब है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">प्लॉट खरीदते समय किन छिपे हुए खर्चों की जांच करें?</h3>
    <p class="text-slate-600 text-sm">बेसिक रेट के अलावा EDC/IDC, PLC, IFMS मेंटेनेंस और स्टांप ड्यूटी का लिखित ब्रेकअप हमेशा पहले मांगें।</p>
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
    console.log(`[✓] Dec 23 News Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
