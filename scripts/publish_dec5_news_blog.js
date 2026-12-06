const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec5_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796541097/dholera/images/dholera-news-5dec2026-abcd-hub-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796541098/dholera/images/dholera-news-5dec2026-400kv-grid-datacenter-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796541100/dholera/images/dholera-news-5dec2026-commercial-fsi-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec5_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec5_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 5 December 2026: ABCD Hub, 400kV Grid & FSI',
  seoTitle: 'Dholera News 5 December 2026: ABCD Hub, 400kV Grid & FSI',
  focusKeyword: 'dholera news 5 december 2026',
  seoKeywords: 'dholera news 5 december 2026',
  seoDescription: 'Latest Dholera news 5 December 2026: ABCD ICCC command hub, 400kV GIS substation, EV & data center zoning, high-FSI commercial plots & TP1-TP2 ROI.',
  slug: 'dholera-news-5-december-2026-abcd-hub-400kv-grid-fsi',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 5 december 2026 ABCD smart city command center and solar parking plaza',
  imageTitle: 'Dholera News 5 December 2026: ABCD Command Hub, 400kV Grid & Commercial FSI',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 5 December 2026, Dholera ABCD Building, Dholera 400kV Substation, Dholera Data Center EV, Dholera Commercial FSI, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-05 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 5 december 2026</strong> market briefing examines the digital, electrical, and zoning backbone powering Dholera SIR's next wave of commercial growth: the Administrative and Business Centre for Dholera (ABCD) Integrated Command and Control Centre (ICCC), the high-capacity 400kV Gas-Insulated Substation (GIS) grid supporting hyperscale data centers and EV manufacturing, and high-FSI commercial zoning across TP1 and TP2. For investors comparing commercial frontage against residential plots, this <strong>dholera news 5 december 2026</strong> report explains how plug-and-play governance and surplus green power directly drive land appreciation.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">⚡ Dec 5, 2026 Key Takeaways (ABCD Hub, 400kV Power &amp; Commercial FSI)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>ABCD &amp; Single-Window ICCC:</strong> Real-time SCADA monitoring of water, power, traffic, and streetlighting plus faster building-plan approvals inside TP1–TP2.</li>
    <li><strong>400kV GIS Grid + Solar Synergy:</strong> Redundant ultra-high-voltage power paired with Dholera Solar Park attracts power-intensive data centers and EV battery plants.</li>
    <li><strong>High-FSI Arterial Corridors:</strong> 55m to 70m road-facing commercial &amp; mixed-use plots unlock higher Floor Space Index (FSI) for retail, offices, and hotels.</li>
    <li><strong>Verified Collector NA Advantage:</strong> Commercial and mixed-use plots with clear Final Plot numbers capture immediate corporate leasing inquiries.</li>
  </ul>
</div>

<h2>Dholera News 5 December 2026: ABCD Building &amp; Single-Window Governance</h2>
<p>What separates Dholera SIR from conventional industrial estates is centralized digital governance. As highlighted in our <strong>dholera news 5 december 2026</strong> infrastructure audit, the iconic ABCD Building houses the Integrated Command and Control Centre (ICCC), tracking underground utilities, automated water pressure, storm drainage, and civic security across the Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> oversight.</p>
<p>For commercial developers and institutional buyers, single-window DSIRDA clearance means building permissions, fire NOCs, and utility connections are processed on transparent digital timelines rather than fragmented municipal desks. Plots situated within a 5-to-10-minute radius of the ABCD Hub consistently command top buyer interest because corporate offices, banks, and business hotels naturally cluster around the administrative core.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 5 december 2026 ABCD smart city command center and solar parking plaza" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Smart-city administrative command center, solar parking canopy, and 6-lane boulevard anchoring Dholera SIR's Activation Area.</figcaption>
</figure>

<h2>400kV GIS Power Grid: Why Data Centers &amp; EV Makers Target Dholera</h2>
<p>Modern hyperscale data centers, AI compute clusters, and EV battery gigafactories share one non-negotiable requirement: uninterrupted, low-carbon, ultra-high-voltage power. In our <strong>dholera news 5 december 2026</strong> power-sector review, Dholera's 400kV/220kV Gas-Insulated Substation (GIS) architecture—directly backed by Gujarat's grid and expanding solar capacity—provides 99.9%+ power reliability with zero overhead-line clutter inside core sectors.</p>
<p>With <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> industrial policies prioritizing green-energy manufacturing and semiconductor-grade power quality, data-center operators and EV component suppliers are actively evaluating large, consolidated land parcels. Investors can inspect exact high-tension corridor buffers and industrial zones on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor live utility rollouts in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="400kV GIS electrical substation and data center buildings in Dholera SIR Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: 400kV GIS substation infrastructure and adjacent solar-equipped data center and EV manufacturing facilities on Dholera's coastal plains.</figcaption>
</figure>

<h2>Commercial Zoning, High-FSI Roads &amp; Mixed-Use Plot Strategy</h2>
<p>Understanding Floor Space Index (FSI) and road-width zoning is essential for maximizing long-term returns covered in <strong>dholera news 5 december 2026</strong> advisory consultations. Inside TP1 and TP2, wider arterial corridors allow significantly higher vertical buildability than interior residential lanes:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Zone / Corridor Type</th>
        <th class="border border-slate-300 p-3">Road Width &amp; Utility Access</th>
        <th class="border border-slate-300 p-3">Best-Fit Development</th>
        <th class="border border-slate-300 p-3">Investor Profile</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">City Centre &amp; High-Access Corridor</td>
        <td class="border border-slate-300 p-3">55m–70m arterial boulevards</td>
        <td class="border border-slate-300 p-3">Corporate offices, retail malls, business hotels</td>
        <td class="border border-slate-300 p-3">Commercial developers &amp; HNI portfolios</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Mixed-Use Sector Frontage</td>
        <td class="border border-slate-300 p-3">24m–36m sector roads + ICT ducts</td>
        <td class="border border-slate-300 p-3">Ground-floor retail + executive apartments</td>
        <td class="border border-slate-300 p-3">Mid-size investors seeking rental yield</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Residential Zone (TP1–TP2)</td>
        <td class="border border-slate-300 p-3">12m–18m paved internal roads</td>
        <td class="border border-slate-300 p-3">Villas, plotted townships, staff quarters</td>
        <td class="border border-slate-300 p-3">Retail &amp; NRI buyers (200–500 sq. yd)</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Whether you are targeting high-FSI commercial frontage or steady residential appreciation highlighted in today's <strong>dholera news 5 december 2026</strong> briefing, always match your budget against verified Collector NA Final Plots. For example, a business purchasing a 1,000-square-yard mixed-use plot fronting a 55-meter arterial road in TP1 benefits from dual ground-floor showroom visibility and upper-floor executive suites, whereas an interior residential parcel on a 12-meter sector road is strictly suited for low-rise housing or villa construction. Before signing any Memorandum of Understanding (MoU), verify three critical technical documents: first, the DSIRDA Zoning Certificate confirming permitted land use and FSI; second, the underground ICT, water, and 11kV/33kV feeder connection map for that specific Final Plot; and third, the Collector NA order paired with a clear 7/12 extract. Completing this due diligence protects your capital from zoning mismatches, eliminates hidden encumbrances, and ensures faster bank financing or corporate leasing once industrial operations scale across TP1 and TP2. Compare zone-wise appreciation drivers in our <a href="/investment-guide">Dholera Investment Guide</a> and browse ready-to-register layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Modern commercial and mixed use glass boulevard in Dholera Smart City" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: High-FSI commercial and mixed-use boulevard concept with pedestrian walkways and landscaped medians in Dholera SIR.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Commercial &amp; Plot Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Looking for high-FSI road-facing commercial plots, mixed-use corners, or clear-title TP1/TP2 residential parcels near the ABCD Hub? Call or WhatsApp founder Naresh Gohel for verified zone certificates and direct registry pricing.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%205%20December%202026%20ABCD%20Hub,%20400kV%20Grid%20%26%20FSI%20report%20and%20want%20verified%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 5 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What role does the ABCD Building play in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">The ABCD Building serves as Dholera's administrative headquarters and Integrated Command and Control Centre (ICCC), managing real-time SCADA utility monitoring and single-window DSIRDA development approvals.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why is the 400kV GIS substation critical for data centers and EV plants?</h3>
    <p class="text-slate-600 text-sm">Hyperscale data centers and EV battery plants require redundant, high-voltage, low-downtime power, which Dholera's 400kV/220kV GIS network and solar park integration deliver seamlessly.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which Dholera plots qualify for higher commercial FSI?</h3>
    <p class="text-slate-600 text-sm">Plots fronting 55m to 70m arterial corridors, City Centre zones, and designated High-Access Corridors in TP1 and TP2 qualify for higher commercial Floor Space Index under DSIRDA Development Control Regulations.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can buyers verify whether a plot is Residential, Mixed-Use, or Commercial?</h3>
    <p class="text-slate-600 text-sm">Always obtain the official DSIRDA Zoning Certificate and F-Form matching the Final Plot (FP) number before signing any agreement or paying a booking token.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Should retail buyers start with commercial or residential Collector NA plots?</h3>
    <p class="text-slate-600 text-sm">For budgets under ₹35–50 lakh, 200–400 sq. yard residential Collector NA plots in TP1–TP2 offer strong liquidity, while higher-budget buyers can target mixed-use or arterial-road commercial frontage.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 5 ડિસેમ્બર 2026: ABCD હબ, 400kV પાવર ગ્રીડ અને કોમર્શિયલ FSI',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 5 ડિસેમ્બર 2026:</strong> ધોલેરા SIR માં ABCD બિલ્ડિંગનું ઇન્ટિગ્રેટેડ કમાન્ડ એન્ડ કંટ્રોલ સેન્ટર (ICCC), 400kV GIS સબસ્ટેશન અને TP1–TP2 ના હાઈ-FSI કોમર્શિયલ કોરિડોર ડેટા સેન્ટર્સ, EV પ્લાન્ટ્સ અને રિટેલ ઇન્વેસ્ટર્સ માટે મુખ્ય આકર્ષણ બની રહ્યા છે.</p>

<h2>5 ડિસેમ્બર 2026 ના મુખ્ય અપડેટ્સ</h2>
<ul>
  <li><strong>ABCD હબ અને સિંગલ-વિન્ડો ક્લિયરન્સ:</strong> રિયલ-ટાઇમ SCADA મોનિટરિંગ અને ઝડપી મંજૂરી (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>400kV GIS પાવર અને સોલાર ગ્રીડ:</strong> ડેટા સેન્ટર્સ અને EV બેટરી ઉત્પાદન માટે 24x7 અવિરત ગ્રીન પાવર.</li>
  <li><strong>હાઈ-FSI કોમર્શિયલ અને મિક્સ્ડ-યુઝ ઝોન:</strong> 55m–70m રોડ ફ્રન્ટેજ પર કોમર્શિયલ અને ઓફિસ બિલ્ડિંગ માટે ઊંચી FSI ક્ષમતા.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">ABCD હબ નજીક હાઈ-FSI કોમર્શિયલ અથવા TP1–TP2 કલેક્ટર NA પ્લોટ્સના વેરિફાઇડ રેટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%205%20ડિસેમ્બર%202026%20ABCD%20હબ%20અને%20કોમર્શિયલ%20FSI%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં ABCD બિલ્ડિંગનું મુખ્ય કાર્ય શું છે?</h3>
    <p class="text-slate-600 text-sm">ABCD બિલ્ડિંગ ICCC દ્વારા પાણી, વીજળી અને ટ્રાફિકનું રિયલ-ટાઇમ નિયંત્રણ કરે છે અને સિંગલ-વિન્ડો ડેવલપમેન્ટ મંજૂરી આપે છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">કયા પ્લોટ્સને વધુ કોમર્શિયલ FSI મળે છે?</h3>
    <p class="text-slate-600 text-sm">TP1 અને TP2 માં 55m થી 70m મુખ્ય રોડ, સિટી સેન્ટર અને હાઈ-એક્સેસ કોરિડોર પરના પ્લોટ્સને વધુ FSI મળે છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 5 दिसंबर 2026: ABCD हब, 400kV पावर ग्रिड व कमर्शियल FSI',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 5 दिसंबर 2026:</strong> धोलेरा SIR में ABCD बिल्डिंग का इंटीग्रेटेड कमांड एंड कंट्रोल सेंटर (ICCC), 400kV GIS सबस्टेशन और TP1–TP2 के हाई-FSI कमर्शियल कॉरिडोर डेटा सेंटर्स, EV मैन्युफैक्चरिंग और कमर्शियल निवेशकों को आकर्षित कर रहे हैं।</p>

<h2>5 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>ABCD हब व सिंगल-विंडो क्लियरेंस:</strong> रियल-टाइम SCADA मॉनिटरिंग और तेज बिल्डिंग प्लान अप्रूवल (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>400kV GIS पावर व सोलर ग्रिड:</strong> डेटा सेंटर्स और EV बैटरी प्लांट्स के लिए 24x7 निर्बाध ग्रीन पावर।</li>
  <li><strong>हाई-FSI कमर्शियल और मिक्स्ड-यूज जोन:</strong> 55m–70m रोड फ्रंटेज पर कमर्शियल व ऑफिस बिल्डिंग के लिए अधिक FSI लाभ।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">ABCD हब के पास हाई-FSI कमर्शियल या TP1–TP2 कलेक्टर NA प्लॉट्स के वेरिफाइड रेट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%205%20दिसंबर%202026%20ABCD%20हब%20और%20कमर्शियल%20FSI%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा में ABCD बिल्डिंग की क्या भूमिका है?</h3>
    <p class="text-slate-600 text-sm">ABCD बिल्डिंग ICCC के माध्यम से पानी, बिजली और ट्रैफिक की रियल-टाइम निगरानी करती है और सिंगल-विंडो डेवलपमेंट मंजूरी प्रदान करती है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">किन प्लॉट्स को अधिक कमर्शियल FSI मिलता है?</h3>
    <p class="text-slate-600 text-sm">TP1 और TP2 में 55m से 70m मुख्य सड़कों, सिटी सेंटर और हाई-एक्सेस कॉरिडोर वाले प्लॉट्स को अधिक FSI मिलता है।</p>
  </div>
</div>`
};

async function publish() {
  try {
    await sequelize.authenticate();
    console.log('[DB] Connected to database.');

    let post = await Update.findOne({ where: { slug: blogData.slug } });
    if (!post) {
      post = await Update.findOne({ where: { title: blogData.title } });
    }

    if (post) {
      console.log(`[DB] Existing post found (ID ${post.id}). Updating...`);
      await post.update(blogData);
      console.log(`[✓] Post ID ${post.id} updated.`);
    } else {
      console.log(`[DB] Creating new post for "${blogData.title}"...`);
      post = await Update.create(blogData);
      console.log(`[✓] Created new post ID ${post.id}.`);
    }

    // Set exact SQLite date format
    await sequelize.query(`
      UPDATE Updates 
      SET slug = '${blogData.slug}',
          publishedAt = '${blogData.publishedAt}',
          createdAt = '${blogData.publishedAt}',
          published = 1,
          isApproved = 1
      WHERE id = ${post.id}
    `);

    console.log(`[✓] Successfully set publishedAt to '${blogData.publishedAt}' for post ID ${post.id}`);
    console.log(`\n[SUCCESS] December 5, 2026 Blog (EN + GU + HI) is Live!`);
    console.log(`Title: ${blogData.title}`);
    console.log(`Slug: ${blogData.slug}`);
    console.log(`URL: https://www.dholeraplatform.com/blogs/${blogData.slug}`);

  } catch (err) {
    console.error('Error publishing blog:', err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
