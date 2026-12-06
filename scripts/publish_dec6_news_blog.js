const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec6_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796540118/dholera/images/dholera-news-6dec2026-hospital-civic-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796540119/dholera/images/dholera-news-6dec2026-semicon-ecosystem-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796540120/dholera/images/dholera-news-6dec2026-residential-enclave-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec6_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec6_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 6 December 2026: Hospital, Semicon & Rail Hub',
  seoTitle: 'Dholera News 6 December 2026: Hospital, Semicon & Rail Hub',
  focusKeyword: 'dholera news 6 december 2026',
  seoKeywords: 'dholera news 6 december 2026',
  seoDescription: 'Latest Dholera news 6 December 2026 (Dec 5-6): 200-bed hospital completion, Tata semiconductor ecosystem, Bhimnath rail link & TP1-TP2 housing demand.',
  slug: 'dholera-news-6-december-2026-hospital-semicon-rail',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 6 december 2026 200 bed multi specialty hospital and smart city avenue',
  imageTitle: 'Dholera News 6 December 2026: 200-Bed Hospital, Semicon & Rail Hub',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 6 December 2026, Dholera 200 Bed Hospital, Tata Semiconductor Dholera, Bhimnath Dholera Rail, Dholera Residential Plots, Collector NA TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-06 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">This weekend's <strong>dholera news 6 december 2026</strong> intelligence roundup (covering December 5–6 ground updates) highlights the pivotal shift transforming Dholera SIR from an industrial corridor into a full-fledged residential and executive city. With the 200-bed multi-specialty hospital inside the Activation Area approaching late-December completion, Tata Electronics' ₹91,000-crore semiconductor ecosystem onboarding global supply-chain partners, and Bhimnath–Dholera rail &amp; Dedicated Freight Corridor (DFC) linkages advancing, residential plot demand in TP1 and TP2 is accelerating sharply. In this <strong>dholera news 6 december 2026</strong> analysis, we break down how civic healthcare, chip-fab jobs, and rail transit create tangible rental and resale upside for verified Collector NA plot owners.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🏥 Dec 5–6, 2026 Key Dholera Highlights (Civic, Semicon &amp; Rail)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>200-Bed Multi-Specialty Hospital &amp; Schools:</strong> Core healthcare infrastructure inside the Activation Area targets late-December 2026 readiness alongside operational international curriculum schools.</li>
    <li><strong>Semiconductor Ecosystem Scaling:</strong> Tata Electronics' PSMC-backed fab and global partners like Fujifilm are spurring ancillary cleanroom warehousing and thousands of engineering jobs.</li>
    <li><strong>Rail &amp; Expressway Synergy:</strong> Operational 45-minute Ahmedabad–Dholera Expressway paired with Bhimnath–Dholera rail and semi-high-speed transit tenders.</li>
    <li><strong>TP1–TP2 Executive Housing Surge:</strong> Rising demand for staff quarters, rental apartments, and clear-title Collector NA residential plots near Activation Area gates.</li>
  </ul>
</div>

<h2>Dholera News 6 December 2026: 200-Bed Hospital &amp; Civic Livability</h2>
<p>Industrial mega-projects only convert into sustained residential real estate appreciation when families and senior engineers can live on-site comfortably. A major milestone in our <strong>dholera news 6 december 2026</strong> civic review is the 200-bed multi-specialty hospital taking shape inside the Phase 1 Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> urban planning.</p>
<p>Paired with already-functioning international curriculum schools, landscaped public parks, and 24x7 treated water and underground power networks, the hospital removes the final "commuter-only" barrier for plant managers, doctors, and semiconductor specialists. Historically, Indian industrial townships witness a sharp inflection in residential plot values and rental occupancy within 6 to 12 months of hospital and school commissioning—making December 2026 a decisive entry window for TP1 and TP2 residential parcels.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 6 december 2026 200 bed multi specialty hospital and smart city avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern multi-specialty hospital and civic boulevard infrastructure anchoring 24/7 livability inside Dholera SIR's Activation Area.</figcaption>
</figure>

<h2>Tata Semiconductor Ecosystem &amp; Global Vendor Warehousing</h2>
<p>Across December 5 and December 6 industry briefings tracked in this <strong>dholera news 6 december 2026</strong> report, attention remains locked on India's first commercial semiconductor fabrication hub in Dholera. Tata Electronics' ~₹91,000-crore joint venture with Taiwan's Powerchip Semiconductor Manufacturing Corporation (PSMC) is moving steadily through cleanroom and utility integration inside its designated SEZ zone.</p>
<p>Equally important for property buyers is the multiplier effect: global chemical, specialty gas, and display-material suppliers—such as Fujifilm and ancillary cleanroom logistics vendors—require dedicated warehouse footprints, testing labs, and nearby executive housing. Every 1 direct fab engineering role typically generates 3 to 4 indirect service, hospitality, and supply-chain jobs, directly fueling demand for ready-to-build plots mapped in our <a href="/tp-maps">Dholera TP Maps directory</a> and tracked via our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Semiconductor fab cleanroom campus and solar rooftops in Dholera SIR Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: High-tech semiconductor cleanroom campus, rooftop solar arrays, and dedicated 6-lane arterial utility corridors in Dholera SIR.</figcaption>
</figure>

<h2>Bhimnath–Dholera Rail, Semi-High-Speed Transit &amp; Expressway Link</h2>
<p>While the 109-km, 6-lane Ahmedabad–Dholera Expressway already delivers a 45-minute road commute from Sarkhej to Adhelai, mass freight and passenger rail are the next structural catalysts highlighted in <strong>dholera news 6 december 2026</strong> connectivity dispatches reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> policy updates.</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Infrastructure Pillar</th>
        <th class="border border-slate-300 p-3">Current Status (Dec 5–6, 2026)</th>
        <th class="border border-slate-300 p-3">Primary Real Estate Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">200-Bed Multi-Specialty Hospital</td>
        <td class="border border-slate-300 p-3">Targeting late-December 2026 completion</td>
        <td class="border border-slate-300 p-3">Unlocks family residency &amp; long-term rental occupancy in TP1–TP2</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Tata Electronics Semicon Ecosystem</td>
        <td class="border border-slate-300 p-3">Cleanroom build &amp; global partner onboarding</td>
        <td class="border border-slate-300 p-3">Drives executive housing, PG &amp; ancillary warehouse demand</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Ahmedabad–Dholera Expressway</td>
        <td class="border border-slate-300 p-3">Operational (~45 min travel time)</td>
        <td class="border border-slate-300 p-3">Enables daily corporate commuting from Ahmedabad</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Bhimnath–Dholera &amp; DFC Rail</td>
        <td class="border border-slate-300 p-3">Broad-gauge freight &amp; rapid transit tendering</td>
        <td class="border border-slate-300 p-3">Cuts heavy cargo costs &amp; connects Western DFC</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Residential &amp; Rental Playbook for Verified TP1–TP2 Plots</h2>
<p>With civic healthcare, semiconductor manufacturing, and multi-modal transit converging, smart investors featured in our <strong>dholera news 6 december 2026</strong> advisory desk are shifting from speculative outer-belt parcels to income-ready residential and mixed-use plots inside TP1 and TP2:</p>
<ol>
  <li><strong>Prioritize Activation Area Proximity:</strong> Focus on Collector NA Final Plots within 10–15 minutes of the ABCD Building, 200-bed hospital site, and expressway interchanges.</li>
  <li><strong>Target Executive Rental Formats:</strong> 250–500 sq. yard residential plots in TP1 allow future construction of 2BHK/3BHK staff apartments or boutique executive stays catering to fab engineers and visiting consultants.</li>
  <li><strong>Insist on Zero-Dispute Paperwork:</strong> Verify 7/12 extracts, Final Plot (FP) demarcation, NA order, and Jantri compliance before paying any booking token.</li>
  <li><strong>Compare Ready-to-Register Inventory:</strong> Explore our <a href="/investment-guide">Dholera Investment Guide</a> and inspect vetted layouts in our <a href="/projects">verified Dholera projects catalog</a>.</li>
</ol>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Smart city residential enclave with paved roads and underground utilities in Dholera TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Planned smart-city residential enclave with flush underground utility chambers, LED streetlighting, and community green spaces in Dholera SIR.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Investor Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want live Dec 5–6 plot availability near the Activation Area, 200-bed hospital corridor, and Tata Semicon belt? Connect directly with founder Naresh Gohel for verified Collector NA papers and a complimentary site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%205-6%20December%202026%20Dholera%20Hospital,%20Semicon%20%26%20Rail%20news%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 6 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the biggest civic infrastructure update in Dholera news 5–6 December 2026?</h3>
    <p class="text-slate-600 text-sm">The 200-bed multi-specialty hospital inside the Activation Area is targeting late-December 2026 completion, complementing operational international schools and strengthening 24/7 family livability.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How is Tata Electronics' semiconductor fab impacting Dholera plot demand?</h3>
    <p class="text-slate-600 text-sm">Tata Electronics' ₹91,000-crore PSMC-partnered fab and global supply-chain entrants like Fujifilm are driving strong demand for ancillary cleanroom warehouses and executive residential plots in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the status of rail connectivity to Dholera SIR in December 2026?</h3>
    <p class="text-slate-600 text-sm">Alongside the operational 45-minute Ahmedabad–Dholera Expressway, the Bhimnath–Dholera broad-gauge rail link to the Dedicated Freight Corridor and semi-high-speed rail plans are progressing through active tender and execution stages.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which plots benefit most from the hospital and semiconductor workforce influx?</h3>
    <p class="text-slate-600 text-sm">Clear-title Collector NA Final Plots inside TP1 and TP2 near the Activation Area, expressway interchanges, and civic zones offer the fastest rental and resale liquidity.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I book a site visit to inspect Dholera Activation Area developments?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to schedule a complimentary guided cab visit from Ahmedabad covering the Expressway, ABCD Building, TP1/TP2 plots, and verified registry documents.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 5–6 ડિસેમ્બર 2026: 200 બેડ હોસ્પિટલ, સેમિકન્ડક્ટર અને રેલ લિંક',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 5–6 ડિસેમ્બર 2026:</strong> ધોલેરા SIR ના એક્ટિવેશન એરિયામાં 200 બેડની મલ્ટી-સ્પેશિયાલિટી હોસ્પિટલ ડિસેમ્બરના અંત સુધીમાં તૈયાર થવા જઈ રહી છે. સાથે જ ટાટા ઇલેક્ટ્રોનિક્સનો ₹91,000 કરોડનો સેમિકન્ડક્ટર ફેબ, ગ્લોબલ સપ્લાય-ચેઇન ભાગીદારો અને ભીમનાથ–ધોલેરા રેલ કનેક્ટિવિટી TP1–TP2 ના રહેણાંક અને રેન્ટલ પ્લોટ્સની માંગને ઝડપથી વધારી રહ્યા છે.</p>

<h2>5–6 ડિસેમ્બર 2026 ના મુખ્ય અપડેટ્સ</h2>
<ul>
  <li><strong>200 બેડ હોસ્પિટલ અને સ્કૂલ્સ:</strong> એક્ટિવેશન એરિયામાં આધુનિક હેલ્થકેર અને ઇન્ટરનેશનલ સ્કૂલ્સ 24/7 પરિવાર રહેઠાણ માટે તૈયાર (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>સેમિકન્ડક્ટર ઇકોસિસ્ટમ:</strong> ટાટા–PSMC ફેબ અને ફ્યુજીફિલ્મ જેવા સપ્લાયર્સથી એન્જિનિયરો માટે હાઉસિંગ અને વેરહાઉસની મોટી માંગ.</li>
  <li><strong>રેલ અને એક્સપ્રેસવે:</strong> 45 મિનિટનો અમદાવાદ–ધોલેરા એક્સપ્રેસવે અને ભીમનાથ–ધોલેરા DFC રેલ લિંક.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">એક્ટિવેશન એરિયા, હોસ્પિટલ કોરિડોર અને TP1–TP2 ના કલેક્ટર NA પ્લોટ્સ તથા ફ્રી સાઇટ વિઝિટ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%205-6%20ડિસેમ્બર%202026%20ધોલેરા%20હોસ્પિટલ%20અને%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં 200 બેડ હોસ્પિટલ ક્યારે શરૂ થશે?</h3>
    <p class="text-slate-600 text-sm">એક્ટિવેશન એરિયામાં બની રહેલી 200 બેડની મલ્ટી-સ્પેશિયાલિટી હોસ્પિટલ ડિસેમ્બર 2026 ના અંત સુધીમાં પૂર્ણ થવાના લક્ષ્ય સાથે આગળ વધી રહી છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">સેમિકન્ડક્ટર ફેબથી કયા વિસ્તારના પ્લોટને ફાયદો થશે?</h3>
    <p class="text-slate-600 text-sm">TP1 અને TP2 માં એક્ટિવેશન એરિયા અને એક્સપ્રેસવે ઇન્ટરચેન્જ નજીકના કલેક્ટર NA ફાઇનલ પ્લોટ્સમાં રહેણાંક અને ભાડાની માંગ સૌથી વધુ છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 5–6 दिसंबर 2026: 200-बेड अस्पताल, सेमीकंडक्टर व रेल लिंक',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 5–6 दिसंबर 2026:</strong> धोलेरा SIR के एक्टिवेशन एरिया में 200-बेड मल्टी-स्पेशियलिटी अस्पताल दिसंबर 2026 के अंत तक तैयार होने के करीब है। इसके साथ ही टाटा इलेक्ट्रॉनिक्स के ₹91,000 करोड़ सेमीकंडक्टर फैब, ग्लोबल सप्लाई-चेन पार्टनर्स और भीमनाथ–धोलेरा रेल कनेक्टिविटी से TP1–TP2 में रेजिडेंशियल और रेंटल प्लॉट्स की मांग तेजी से बढ़ रही है।</p>

<h2>5–6 दिसंबर 2026 की प्रमुख खबरें</h2>
<ul>
  <li><strong>200-बेड अस्पताल और स्कूल:</strong> एक्टिवेशन एरिया में आधुनिक स्वास्थ्य सेवाएं और इंटरनेशनल स्कूल 24/7 आवासीय जीवन को मजबूत कर रहे हैं (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>सेमीकंडक्टर इकोसिस्टम:</strong> टाटा–PSMC फैब और फुजीफिल्म जैसे ग्लोबल पार्टनर्स से इंजीनियर हाउसिंग और क्लीनरूम वेयरहाउसिंग की मांग।</li>
  <li><strong>रेल और एक्सप्रेसवे:</strong> 45 मिनट का अहमदाबाद–धोलेरा एक्सप्रेसवे और भीमनाथ–धोलेरा DFC रेल लिंक।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">एक्टिवेशन एरिया, अस्पताल कॉरिडोर और TP1–TP2 में क्लियर-टाइटल कलेक्टर NA प्लॉट्स एवं फ्री साइट विजिट के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%205-6%20दिसंबर%202026%20धोलेरा%20अस्पताल%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा में 200-बेड अस्पताल का काम कब तक पूरा होगा?</h3>
    <p class="text-slate-600 text-sm">एक्टिवेशन एरिया में बन रहा 200-बेड मल्टी-स्पेशियलिटी अस्पताल दिसंबर 2026 के अंत तक पूरा होने के लक्ष्य पर है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">सेमीकंडक्टर और अस्पताल प्रोजेक्ट्स से किन प्लॉट्स को फायदा होगा?</h3>
    <p class="text-slate-600 text-sm">TP1 और TP2 में एक्टिवेशन एरिया व एक्सप्रेसवे इंटरचेंज के पास स्थित कलेक्टर NA फाइनल प्लॉट्स में किराये और रीसेल की सबसे तेज मांग है।</p>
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
    console.log(`\n[SUCCESS] December 5-6, 2026 Blog (EN + GU + HI) is Live!`);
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
