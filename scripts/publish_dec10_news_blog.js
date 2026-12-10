const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec10_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796896060/dholera/images/dholera-news-10dec2026-villa-community-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796896062/dholera/images/dholera-news-10dec2026-knowledge-hub-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796896064/dholera/images/dholera-news-10dec2026-tp-vs-raw-land-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec10_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec10_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 10 December 2026: Villas, Knowledge Hub & Traps',
  seoTitle: 'Dholera News 10 December 2026: Villas, Knowledge Hub & Traps',
  focusKeyword: 'dholera news 10 december 2026',
  seoKeywords: 'dholera news 10 december 2026',
  seoDescription: 'Latest Dholera news 10 December 2026: Knowledge City & schools, gated villas vs open NA plots, and 5 red flags to avoid fake outside-SIR plotting traps.',
  slug: 'dholera-news-10-december-2026-villas-knowledge-hub-traps',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 10 december 2026 gated villa community and landscaped smart city park',
  imageTitle: 'Dholera News 10 December 2026: Villa Townships, Knowledge Hub & Buyer Traps',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 10 December 2026, Dholera Villa Plots, Dholera Knowledge City, Fake Dholera Plots Scam, TP1 TP2 NA Plots, DSIRDA Approved Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-10 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 10 december 2026</strong> buyer-advisory briefing tackles three practical realities every family and property investor faces right now in Dholera SIR: choosing between gated villa townships and standalone Collector NA plots, tracking the emerging Knowledge City &amp; semiconductor skill-university ecosystem, and spotting the 5 biggest red flags used by brokers selling unapproved "outside-SIR" farmland as Dholera Smart City plots. Before paying any booking token this December, use this <strong>dholera news 10 december 2026</strong> guide to separate genuine DSIRDA-aligned assets from risky marketing traps.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🏡 Dec 10, 2026 Key Buyer Takeaways (Villas, Education &amp; Scam Prevention)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Gated Villas vs Open NA Plots:</strong> Gated communities offer security, clubhouses, and maintenance; standalone TP1–TP2 Final Plots offer lower carrying cost and custom FSI flexibility.</li>
    <li><strong>Knowledge City &amp; Skill Ecosystem:</strong> Semiconductor training centers, polytechnics, and international schools are anchoring long-term student, faculty, and family housing demand.</li>
    <li><strong>Spot "Outside-SIR" Traps:</strong> Cheap parcels pitched as "10 mins from Dholera Airport" often sit outside Town Planning boundaries without NA conversion or trunk utilities.</li>
    <li><strong>Verify Before Paying:</strong> Always match the Revenue Survey Number and DSIRDA Final Plot (FP) number against official <a href="/tp-maps">Dholera TP Maps</a>.</li>
  </ul>
</div>

<h2>Dholera News 10 December 2026: Gated Villas vs Open Collector NA Plots</h2>
<p>As residential families and NRI buyers evaluate end-use living in TP1 and TP2, one recurring question in our <strong>dholera news 10 december 2026</strong> consultations is whether to buy inside a gated villa township or purchase a standalone open Collector NA Final Plot. Both formats hold merit when properly approved under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> regulations, but their cost structures differ meaningfully.</p>
<p>Gated villa communities typically bundle 24x7 perimeter security, internal concrete roads, streetlighting, landscaped parks, and shared clubhouses—making them attractive for families and retirees seeking turnkey community living. However, buyers should review monthly maintenance charges and builder completion timelines carefully. Open Collector NA Final Plots inside sanctioned TP1–TP2 layouts, by contrast, carry zero society maintenance overheads and let you build custom duplexes, rental apartments, or corporate guest houses whenever you choose.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 10 december 2026 gated villa community and landscaped smart city park" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Contemporary gated villa community with solar rooftops, concrete internal street, and landscaped park inside Dholera SIR.</figcaption>
</figure>

<h2>Knowledge City, Skill Universities &amp; Family Residency Demand</h2>
<p>Heavy industrial hubs only sustain vibrant residential neighborhoods when quality higher education and technical skilling grow alongside factories. Highlighted in our <strong>dholera news 10 december 2026</strong> civic review alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> skill-development priorities, Dholera's Knowledge &amp; IT Zone and technical training institutes are designed to train thousands of diploma, engineering, and semiconductor-operations specialists locally.</p>
<p>Combined with operational K-12 international schools inside the Activation Area, this education ecosystem drives year-round demand for faculty housing, student hostels, and family rentals in nearby TP1 and TP2 sectors. Track civic and educational milestones in our <a href="/infrastructure">Dholera Infrastructure tracker</a> and compare sector-wise growth drivers in our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Modern technology university and semiconductor skill training campus in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Modern technology university and skill-training campus concept supporting Dholera SIR's Knowledge &amp; IT workforce.</figcaption>
</figure>

<h2>5 Red Flags of Fake "Outside-SIR" Plotting Schemes</h2>
<p>Rising national interest in Dholera has unfortunately attracted aggressive cold-callers selling raw agricultural or unapproved layouts miles outside official Town Planning schemes. In our <strong>dholera news 10 december 2026</strong> buyer-protection checklist, walk away immediately if you encounter any of these five warning signs:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Marketing Red Flag</th>
        <th class="border border-slate-300 p-3">What Brokers Claim</th>
        <th class="border border-slate-300 p-3">Ground Reality &amp; How to Verify</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">1. Missing Final Plot (FP) Number</td>
        <td class="border border-slate-300 p-3">"TP approval is coming next month"</td>
        <td class="border border-slate-300 p-3">Outside-SIR farmland has no DSIRDA F-Form or FP number; verify on official TP maps first</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">2. "Agricultural-to-NA in Process"</td>
        <td class="border border-slate-300 p-3">"Pay token now, NA order guaranteed"</td>
        <td class="border border-slate-300 p-3">Never pay for promised future NA; demand an issued Collector NA order upfront</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">3. Vague "Near Airport" Pins</td>
        <td class="border border-slate-300 p-3">"10 minutes from Dholera Airport"</td>
        <td class="border border-slate-300 p-3">Often 25–35 km away in unserviced villages with dirt roads and zero trunk utilities</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">4. Heavy Cash / Under-Jantri Split</td>
        <td class="border border-slate-300 p-3">"Save stamp duty with cash component"</td>
        <td class="border border-slate-300 p-3">Triggers Section 32A penalties and destroys legal resale &amp; bank-loan eligibility</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">5. Zero GujRERA / 7/12 Match</td>
        <td class="border border-slate-300 p-3">"Company agreement is enough"</td>
        <td class="border border-slate-300 p-3">An unregistered MoU gives zero title; insist on registered Sale Deed matching 7/12</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Looking at aerial site boundaries makes the difference unmistakable: inside sanctioned Town Planning schemes, you see 12m to 55m asphalt roads, concrete plot borders, streetlights, and landscaped parks, whereas just across the boundary sit unserviced fields with dirt tracks. Before committing hard-earned savings, always verify exact coordinates against our <a href="/tp-maps">Dholera TP Maps directory</a> and inspect pre-vetted, Collector NA layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Aerial view comparing planned Dholera TP grid roads against raw agricultural farmland" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Sharp visual contrast between a planned Town Planning grid with paved roads and parks (left) and raw unserviced farmland outside TP boundaries (right).</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Verified TP1–TP2 Plot Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want a free second opinion on any Dholera plot offer, or looking for genuine Collector NA Final Plots and villa communities inside TP1 and TP2? Call or WhatsApp founder Naresh Gohel for verified F-Form documents and a complimentary site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2010%20December%202026%20Villas,%20Knowledge%20Hub%20%26%20Plot%20Traps%20guide%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 10 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Should I buy a gated villa plot or an open Collector NA plot in Dholera?</h3>
    <p class="text-slate-600 text-sm">Gated villa plots suit families wanting security and shared amenities, while open Collector NA Final Plots inside TP1–TP2 offer zero society fees and greater construction flexibility.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I check if a Dholera plot is genuinely inside TP1 or TP2?</h3>
    <p class="text-slate-600 text-sm">Ask the seller for the Revenue Survey Number and DSIRDA Final Plot (FP) number, then cross-check both on the official DSIRDA Town Planning map and AnyROR 7/12 portal.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why are "outside-SIR" plots much cheaper than TP1–TP2 plots?</h3>
    <p class="text-slate-600 text-sm">Outside-SIR parcels lack DSIRDA Town Planning roads, underground utilities, and often Collector NA status, meaning they carry high legal risk and decades-long waiting periods.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How does Dholera's Knowledge &amp; Education Hub impact property values?</h3>
    <p class="text-slate-600 text-sm">Skill universities, semiconductor training institutes, and K-12 schools create steady year-round housing demand from students, faculty, and corporate families in TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can I get an existing Dholera plot offer verified before paying a token?</h3>
    <p class="text-slate-600 text-sm">Yes. Call or WhatsApp Naresh Gohel at +91 82004 48270 with the survey number and TP scheme details for a transparent verification check before paying any booking amount.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 10 ડિસેમ્બર 2026: વિલા ટાઉનશિપ, નોલેજ હબ અને નકલી પ્લોટ્સથી સાવધાન',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 10 ડિસેમ્બર 2026:</strong> ધોલેરા SIR માં ગેટેડ વિલા ટાઉનશિપ વિરુદ્ધ ઓપન કલેક્ટર NA પ્લોટ્સ, નોલેજ સિટી અને સેમિકન્ડક્ટર સ્કિલ યુનિવર્સિટી ઇકોસિસ્ટમ, તેમજ SIR બહારના નકલી પ્લોટિંગથી બચવાની 5 મહત્વની ચેતવણીઓ આ લેખમાં સમજાવવામાં આવી છે.</p>

<h2>10 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>ગેટેડ વિલા vs ઓપન NA પ્લોટ્સ:</strong> વિલા ટાઉનશિપમાં સુરક્ષા અને ક્લબહાઉસ મળે છે, જ્યારે TP1–TP2 ફાઇનલ પ્લોટ્સમાં મેઇન્ટેનન્સ ખર્ચ શૂન્ય હોય છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>નોલેજ સિટી અને સ્કૂલ્સ:</strong> સ્કિલ યુનિવર્સિટી અને K-12 ઇન્ટરનેશનલ સ્કૂલ્સથી પરિવાર અને વિદ્યાર્થી રહેઠાણની માંગ વધે છે.</li>
  <li><strong>નકલી "આઉટસાઇડ-SIR" પ્લોટ્સથી બચો:</strong> ફાઇનલ પ્લોટ (FP) નંબર અને કલેક્ટર NA ઓર્ડર વગર ક્યારેય ટોકન ન આપો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">કોઈપણ ધોલેરા પ્લોટ ઓફરની ફ્રી ચકાસણી અથવા TP1–TP2 ના અસલી કલેક્ટર NA પ્લોટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2010%20ડિસેમ્બર%202026%20વિલા,%20નોલેજ%20હબ%20અને%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં પ્લોટ અસલી TP1 કે TP2 માં છે કે નહીં તે કેવી રીતે તપાસવું?</h3>
    <p class="text-slate-600 text-sm">વેચનાર પાસેથી રેવન્યુ સર્વે નંબર અને DSIRDA ફાઇનલ પ્લોટ (FP) નંબર માંગીને સત્તાવાર TP મેપ અને AnyROR 7/12 પર ચકાસો.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">SIR બહારના પ્લોટ્સ કેમ સસ્તા હોય છે?</h3>
    <p class="text-slate-600 text-sm">SIR બહારના પ્લોટ્સમાં DSIRDA ના રસ્તા, અંડરગ્રાઉન્ડ સુવિધાઓ કે કલેક્ટર NA હોતા નથી, જેનાથી મોટું કાનૂની જોખમ રહે છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 10 दिसंबर 2026: विला टाउनशिप, नॉलेज हब व फर्जी प्लॉट्स से सावधान',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 10 दिसंबर 2026:</strong> धोलेरा SIR में गेटेड विला टाउनशिप बनाम ओपन कलेक्टर NA प्लॉट्स, नॉलेज सिटी व सेमीकंडक्टर स्किल यूनिवर्सिटी इकोसिस्टम, तथा SIR से बाहर फर्जी प्लॉटिंग स्कीम्स से बचने के 5 मुख्य संकेत इस रिपोर्ट में बताए गए हैं।</p>

<h2>10 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>गेटेड विला बनाम ओपन NA प्लॉट्स:</strong> विला कम्युनिटी में सुरक्षा व क्लबहाउस मिलता है, जबकि TP1–TP2 फाइनल प्लॉट्स में मेंटेनेंस खर्च शून्य रहता है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>नॉलेज सिटी व स्कूल:</strong> स्किल यूनिवर्सिटी और K-12 इंटरनेशनल स्कूलों से परिवार व छात्र आवास की मांग लगातार बढ़ रही है।</li>
  <li><strong>बाहरी फर्जी प्लॉट्स से बचें:</strong> फाइनल प्लॉट (FP) नंबर और कलेक्टर NA ऑर्डर के बिना कभी टोकन राशि न दें।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">किसी भी धोलेरा प्लॉट ऑफर की फ्री जांच या TP1–TP2 के असली कलेक्टर NA प्लॉट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2010%20दिसंबर%202026%20विला,%20नॉलेज%20हब%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">कैसे जांचें कि प्लॉट असली TP1 या TP2 के अंदर है?</h3>
    <p class="text-slate-600 text-sm">विक्रेता से रेवेन्यू सर्वे नंबर और DSIRDA फाइनल प्लॉट (FP) नंबर मांगकर आधिकारिक TP मैप और AnyROR 7/12 पर जांचें।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">SIR से बाहर के प्लॉट्स इतने सस्ते क्यों होते हैं?</h3>
    <p class="text-slate-600 text-sm">बाहरी प्लॉट्स में DSIRDA की सड़कें, भूमिगत यूटिलिटीज और कलेक्टर NA नहीं होते, जिससे कानूनी जोखिम और लंबा इंतजार रहता है।</p>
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
    console.log(`\n[SUCCESS] December 10, 2026 Blog (EN + GU + HI) is Live!`);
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
