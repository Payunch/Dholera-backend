const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec2_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796186840/dholera/images/dholera-news-2dec2026-solar-grid-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796186842/dholera/images/dholera-news-2dec2026-activation-utility-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796186844/dholera/images/dholera-news-2dec2026-plot-inspection-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec2_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec2_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 2 December 2026: Solar Grid, Rail & Plots',
  seoTitle: 'Dholera News 2 December 2026: Solar Grid, Rail & Plots',
  focusKeyword: 'dholera news 2 december 2026',
  seoKeywords: 'dholera news 2 december 2026',
  seoDescription: 'Latest Dholera news 2 December 2026: 1,200 MW Solar Park, Sarkhej-Dholera rail, ABCD utility hub, 363-acre fab park & TP1-TP2 Collector NA plot rates.',
  slug: 'dholera-news-2-december-2026-solar-grid-rail-land-rates',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 2 december 2026 solar park green energy grid and smart city plots',
  imageTitle: 'Dholera News 2 December 2026: Clean Energy, Rail & Smart Utilities',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 2 December 2026, Dholera Solar Park 5000 MW, Sarkhej Dholera Rail, ABCD Building Dholera, Dholera Green Hydrogen, Collector NA Plots TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-02 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 2 december 2026</strong> intelligence briefing spotlights the hidden infrastructure engines transforming Gujarat's flagship smart city into India's lowest-cost green industrial hub: over 1,200 MW of commissioned capacity inside the 5,000 MW Dholera Solar Park, accelerating green hydrogen &amp; data-center renewable power integration, live City Integrated Operations Centre (CIOC) monitoring from the ABCD Building, and progress across the Sarkhej–Dholera semi-high-speed rail link and 363-acre semiconductor vendor park. For land buyers comparing long-term appreciation across TP1, TP2, and the Activation Area, this <strong>dholera news 2 december 2026</strong> analysis unpacks why clean-energy readiness and plug-and-play utilities directly drive residential and industrial plot demand.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">⚡ Dec 2, 2026 Key Ground Highlights for Property Investors</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>5,000 MW Dholera Solar Park (&gt;1,200 MW Active):</strong> Utility-scale solar arrays actively supplying clean power to the Activation Area and Tata Fab construction grid.</li>
    <li><strong>ABCD Building &amp; CIOC Command Hub:</strong> Real-time digital tracking of underground ICT fiber, potable water, stormwater canals, and smart traffic corridors.</li>
    <li><strong>363-Acre Vendor Park &amp; Social Infra:</strong> Multi-specialty hospital (200 beds), international schooling, hotels, and semiconductor supplier clusters taking vertical shape.</li>
    <li><strong>Multi-Modal Transit Synergy:</strong> Sarkhej–Dholera semi-high-speed rail planning advancing alongside the 45-minute Ahmedabad–Dholera Expressway and AAI-managed airport readiness.</li>
  </ul>
</div>

<h2>Dholera News 2 December 2026: Solar Park, Green Hydrogen &amp; Data Center Advantage</h2>
<p>Modern global manufacturers—especially semiconductor fabs, hyperscale data centers, and green hydrogen electrolyzer plants—cannot expand without reliable, green, industrial-grade power. As highlighted in our <strong>dholera news 2 december 2026</strong> review, Dholera Special Investment Region (DSIR) holds an unmatched structural edge in India: Phase 1 of the massive 5,000 MW Dholera Solar Park has already crossed <strong>1,200 MW of commissioned clean generation</strong>, seamlessly backed by 400kV substations overseen under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA / DICDL</a> master planning.</p>
<p>With industrial and data-center policies increasingly requiring 50%+ renewable energy sourcing, green hydrogen component makers and cloud infrastructure operators are actively evaluating industrial parcels adjacent to Dholera's utility corridors. Whenever heavy power-backed industry settles in an industrial zone, nearby residential Town Planning schemes experience sustained rental and capital appreciation from incoming engineering and operations teams.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 2 december 2026 solar park green energy grid and smart city plots" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Utility-scale Dholera Solar Park arrays and 400kV clean-energy grid feeding Dholera SIR's industrial and Activation Area corridors.</figcaption>
</figure>

<h2>ABCD Building, Plug-and-Play Utilities &amp; Social Infrastructure Progress</h2>
<p>Unlike conventional industrial estates where roads are paved first and dug up later for pipes and cables, Dholera's Activation Area was engineered underground-first. From the operational <strong>ABCD Building</strong> (Administrative and Business Centre for Dholera), the City Integrated Operations Centre (CIOC) monitors pressurized water lines, CETP effluent networks, stormwater canals, and high-speed ICT ducts across completed arterial avenues.</p>
<ul>
  <li><strong>363-Acre Semiconductor Supplier Ecosystem:</strong> Alongside Tata Electronics' ₹91,000-crore fab inside its 66-hectare SEZ, the planned 363-acre vendor park creates sustained demand for logistics warehouses, precision component units, and staff housing.</li>
  <li><strong>Live-Work-Play Social Infrastructure:</strong> Government reviews tracked on <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> portals emphasize rapid vertical build-out of a 200-bed multi-specialty hospital, international schools, business hotels, and commercial food courts inside the Activation Area.</li>
  <li><strong>Sarkhej–Dholera Semi-High-Speed Rail + Air Link:</strong> Complementing the operational 45-minute Ahmedabad–Dholera Expressway and AAI-operated Navagam airport readiness, semi-high-speed rail connectivity ensures effortless daily commuting for corporate executives and families.</li>
</ul>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Dholera SIR Activation Area plug-and-play underground utility avenue and smart city buildings" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Completed divided smart-city avenues with subterranean utility trenches, stormwater channels, and administrative complexes in Dholera SIR.</figcaption>
</figure>

<h2>December 2026 Zoning &amp; Utility-Backed Valuation Matrix</h2>
<p>In light of <strong>dholera news 2 december 2026</strong> utility and transit catalysts, investors should evaluate each Town Planning zone by what physical infrastructure is already energized on the ground:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Dholera Corridor / Zone</th>
        <th class="border border-slate-300 p-3">Active Ground Infrastructure</th>
        <th class="border border-slate-300 p-3">Indicative Dec 2026 Band (₹ / Sq. Yard)</th>
        <th class="border border-slate-300 p-3">Primary Growth Catalyst</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP1 Residential &amp; Executive Belt</td>
        <td class="border border-slate-300 p-3">Sector roads, smart water canals, underground power/ICT</td>
        <td class="border border-slate-300 p-3">₹8,800 – ₹14,800</td>
        <td class="border border-slate-300 p-3">Hospital, school &amp; corporate staff housing demand</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP2 Industrial &amp; Clean-Power Zone</td>
        <td class="border border-slate-300 p-3">400kV solar grid access, heavy industrial roads, CETP</td>
        <td class="border border-slate-300 p-3">₹13,500 – ₹20,500</td>
        <td class="border border-slate-300 p-3">363-acre fab vendor park, green hydrogen &amp; logistics</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Activation Area &amp; ABCD Spine</td>
        <td class="border border-slate-300 p-3">CIOC command hub, commercial FSI up to 5.0</td>
        <td class="border border-slate-300 p-3">₹16,800 – ₹27,500</td>
        <td class="border border-slate-300 p-3">Hotels, corporate offices, retail &amp; transit plazas</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Navagam Airport &amp; Rail Corridor</td>
        <td class="border border-slate-300 p-3">AAI O&amp;M runway readiness + expressway/rail access</td>
        <td class="border border-slate-300 p-3">₹14,800 – ₹23,500</td>
        <td class="border border-slate-300 p-3">Air cargo warehousing &amp; aviation hospitality</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Always cross-check exact Final Plot (FP) boundaries and road widths on our <a href="/tp-maps">Dholera TP Maps directory</a>, explore utility networks in our <a href="/infrastructure">Dholera Infrastructure tracker</a>, and compare ROI horizons inside our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Investors inspecting Collector NA demarcated plot and DSIRDA boundary pillars in Dholera SIR" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Buyers verifying physical DSIRDA boundary pillars, utility feeder boxes, and paved sector roads before registry.</figcaption>
</figure>

<h2>How Smart Land Buyers Verify Utility-Ready Plots Before Registry</h2>
<p>Before paying any booking token inspired by <strong>dholera news 2 december 2026</strong> updates, insist on four non-negotiable legal and physical checks:</p>
<ol>
  <li><strong>Sanctioned Final Plot (F-Form) Inside TP1–TP6:</strong> Verify that the land is officially reconstituted under DSIRDA Town Planning—never settle for unpooled agricultural land outside TP boundaries.</li>
  <li><strong>Valid Collector NA &amp; Plan Pass Orders:</strong> Confirm Section 65 Non-Agricultural approval matching your intended residential, commercial, or industrial use.</li>
  <li><strong>Clean 7/12 Extract &amp; 30-Year Title Search:</strong> Ensure zero agricultural tenancy blocks (Section 43/63), court stays, or undisclosed bank liens.</li>
  <li><strong>On-Site Utility &amp; Road Verification:</strong> Inspect red-and-white DSIRDA boundary stones and finished sector road access, or shortlist pre-verified options in our <a href="/projects">approved Dholera projects catalog</a>.</li>
</ol>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Founder Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want clear-title Collector NA plots near the Activation Area, TP1 residential sectors, or TP2 industrial belt? Connect directly with founder Naresh Gohel for verified 7/12 title papers, TP survey sheets, and a guided site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%202%20December%202026%20Dholera%20update%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 2 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How much power is currently active in the Dholera Solar Park?</h3>
    <p class="text-slate-600 text-sm">Phase 1 of the 5,000 MW Dholera Solar Park has crossed 1,200 MW of commissioned clean-energy capacity, directly supporting the Activation Area and industrial construction zones.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What does the ABCD Building do in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">The ABCD Building is Dholera's operational administrative hub housing the City Integrated Operations Centre (CIOC), which monitors smart underground utilities, water systems, ICT ducts, and traffic in real time.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why does green energy matter for Dholera land buyers in 2026?</h3>
    <p class="text-slate-600 text-sm">Semiconductor fabs, hyperscale data centers, and green hydrogen units require 50%+ renewable power sourcing. Dholera's solar + 400kV grid attracts long-term anchor employers, driving residential and commercial plot demand.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which transit projects connect Ahmedabad to Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">The 109-km Ahmedabad–Dholera Expressway cuts road travel to ~45 minutes, complemented by the Sarkhej–Dholera semi-high-speed rail corridor and AAI-managed Dholera International Airport near Navagam.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 2 ડિસેમ્બર 2026: 1,200 MW સોલર પાર્ક, રેલ અને પ્લોટ ભાવ',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 2 ડિસેમ્બર 2026:</strong> ગુજરાતના ગ્રીનફિલ્ડ સ્માર્ટ સિટી ધોલેરા SIRમાં 5,000 MW સોલર પાર્કના પ્રથમ તબક્કામાં <strong>1,200 MW થી વધુ સ્વચ્છ વીજળી</strong> કાર્યરત થઈ ગઈ છે, જે એક્ટિવેશન એરિયા, ગ્રીન હાઇડ્રોજન અને 363-એકર સેમિકન્ડક્ટર વેન્ડર પાર્કને સીધી ઊર્જા પૂરી પાડી રહી છે. સાથે જ ABCD બિલ્ડિંગનું CIOC કમાન્ડ સેન્ટર અને સરખેજ–ધોલેરા સેમી-હાઈ-સ્પીડ રેલ પ્રોજેક્ટ TP1 અને TP2 ના કલેક્ટર NA પ્લોટ્સની માંગને નવી ઊંચાઈએ લઈ જઈ રહ્યા છે.</p>

<h2>ધોલેરા સોલર પાર્ક, ગ્રીન હાઇડ્રોજન અને ABCD બિલ્ડિંગ અપડેટ</h2>
<ul>
  <li><strong>5,000 MW સોલર પાર્ક (1,200+ MW સક્રિય):</strong> 400kV ગ્રીન ગ્રીડથી ડેટા સેન્ટર્સ અને સેમિકન્ડક્ટર ઉદ્યોગોને સતત પાવર સપ્લાય (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>ABCD બિલ્ડિંગ અને સ્માર્ટ યુટિલિટીઝ:</strong> અંડરગ્રાઉન્ડ પાણી, ICT ફાઇબર અને ટ્રાફિકનું 24×7 રિયલ-ટાઇમ મોનિટરિંગ.</li>
  <li><strong>સોશિયલ ઇન્ફ્રાસ્ટ્રક્ચર અને રેલ કનેક્ટિવિટી:</strong> 200-બેડ હોસ્પિટલ, આંતરરાષ્ટ્રીય શાળાઓ, હોટેલ્સ અને 45 મિનિટ એક્સપ્રેસવે સાથે રેલ જોડાણ.</li>
</ul>

<p>સત્તાવાર સેક્ટર અને ભાવ જોવા માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> તપાસો.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1 અને TP2 માં સ્પષ્ટ 7/12 ટાઇટલ ધરાવતા કલેક્ટર NA પ્લોટ્સના સાચા ભાવ માટે આજે જ કૉલ અથવા WhatsApp કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%202%20ડિસેમ્બર%202026%20ધોલેરા%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરા સોલર પાર્કમાં હાલમાં કેટલી વીજળી ઉત્પન્ન થાય છે?</h3>
    <p class="text-slate-600 text-sm">5,000 MW ધોલેરા સોલર પાર્કના પ્રથમ તબક્કામાં 1,200 MW થી વધુ ક્ષમતા કાર્યરત થઈ ચૂકી છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં ABCD બિલ્ડિંગનું શું મહત્વ છે?</h3>
    <p class="text-slate-600 text-sm">ABCD બિલ્ડિંગમાં સિટી ઇન્ટિગ્રેટેડ ઓપરેશન્સ સેન્ટર (CIOC) આવેલું છે જે સમગ્ર શહેરની સ્માર્ટ યુટિલિટીઝનું સંચાલન કરે છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 2 दिसंबर 2026: 1,200 MW सोलर पार्क, रेल और प्लॉट रेट',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 2 दिसंबर 2026:</strong> गुजरात की ग्रीनफील्ड स्मार्ट सिटी धोलेरा SIR में 5,000 MW सोलर पार्क के पहले चरण में <strong>1,200 MW से अधिक स्वच्छ ऊर्जा</strong> चालू हो चुकी है, जो एक्टिवेशन एरिया, ग्रीन हाइड्रोजन और 363-एकड़ सेमीकंडक्टर वेंडर पार्क को सीधी बिजली दे रही है। साथ ही ABCD बिल्डिंग का CIOC कमांड सेंटर और सरखेज–धोलेरा सेमी-हाई-स्पीड रेल प्रोजेक्ट TP1 व TP2 के कलेक्टर NA प्लॉट्स की मांग को तेजी से बढ़ा रहे हैं।</p>

<h2>धोलेरा सोलर पार्क, ग्रीन हाइड्रोजन और ABCD बिल्डिंग अपडेट</h2>
<ul>
  <li><strong>5,000 MW सोलर पार्क (1,200+ MW सक्रिय):</strong> 400kV ग्रीन ग्रिड से डेटा सेंटर और सेमीकंडक्टर इकाइयों को भरोसेमंद बिजली (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>ABCD बिल्डिंग और अंडरग्राउंड यूटिलिटीज:</strong> पानी, ICT फाइबर और स्मार्ट ट्रैफिक का 24×7 रियल-टाइम नियंत्रण।</li>
  <li><strong>सोशल इंफ्रास्ट्रक्चर व रेल लिंक:</strong> 200-बेड अस्पताल, इंटरनेशनल स्कूल, होटल और 45 मिनट एक्सप्रेसवे के साथ रेल कनेक्टिविटी।</li>
</ul>

<p>आधिकारिक सेक्टर व कीमतें देखने के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1 और TP2 में क्लियर 7/12 टाइटल कलेक्टर NA प्लॉट्स की सही कीमत के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%202%20दिसंबर%202026%20धोलेरा%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा सोलर पार्क में अभी कितनी बिजली चालू है?</h3>
    <p class="text-slate-600 text-sm">5,000 MW धोलेरा सोलर पार्क के पहले चरण में 1,200 MW से अधिक क्षमता सक्रिय हो चुकी है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा में ABCD बिल्डिंग का क्या काम है?</h3>
    <p class="text-slate-600 text-sm">ABCD बिल्डिंग में सिटी इंटीग्रेटेड ऑपरेशंस सेंटर (CIOC) है जो शहर की सभी स्मार्ट यूटिलिटीज की निगरानी करता है।</p>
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
    console.log(`\n[SUCCESS] December 2, 2026 Blog (EN + GU + HI) is Live!`);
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
