const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec4_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796359492/dholera/images/dholera-news-4dec2026-wtp-canal-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796359494/dholera/images/dholera-news-4dec2026-dmic-tp-grid-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796359495/dholera/images/dholera-news-4dec2026-advisory-jantri-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec4_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec4_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 4 December 2026: Water Grid, TP3-TP6 & Jantri',
  seoTitle: 'Dholera News 4 December 2026: Water Grid, TP3-TP6 & Jantri',
  focusKeyword: 'dholera news 4 december 2026',
  seoKeywords: 'dholera news 4 december 2026',
  seoDescription: 'Latest Dholera news 4 December 2026: 20 MLD CETP & WTP water grid, TP1-TP2 vs TP3-TP6 horizon, Jantri circle rates, 4.9% stamp duty & buyer legal guide.',
  slug: 'dholera-news-4-december-2026-water-grid-tp3-tp6-jantri',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 4 december 2026 water treatment plant CETP smart canal and TP schemes',
  imageTitle: 'Dholera News 4 December 2026: Water Grid, TP1–TP6 Phases & Jantri Rules',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 4 December 2026, Dholera Jantri Rates, Dholera CETP Water Plant, Dholera TP3 TP4 TP5 TP6, Gujarat Stamp Duty Dholera, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-04 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 4 december 2026</strong> ground intelligence report focuses on three fundamentals every serious property buyer must understand before signing a sale deed: Dholera SIR's zero-liquid-discharge 20 MLD Common Effluent Treatment Plant (CETP) &amp; bulk Water Treatment Plant (WTP) expansion, the realistic timeline gap between Phase 1 (TP1–TP2) and outer schemes (TP3–TP6), and Gujarat Jantri circle rate &amp; Section 32A stamp duty compliance. Rather than chasing generic hype, this <strong>dholera news 4 december 2026</strong> guide equips buyers with exact engineering, zoning, and registry math to avoid overpaying or buying raw outer-zone land.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">💧 Dec 4, 2026 Key Buyer Takeaways (Water, TP Phases &amp; Jantri)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>WTP, STP &amp; 20 MLD CETP Backbone:</strong> Bulk water treatment and zero-liquid-discharge CETP frameworks active in Phase 1 to power semiconductor &amp; clean-tech manufacturing.</li>
    <li><strong>TP1–TP2 vs TP3–TP6 Reality:</strong> Phase 1 (154 sq km) has finished trunk roads &amp; utilities; TP3–TP4 target airport/logistics rollouts; TP5–TP6 extend into 2030–2040.</li>
    <li><strong>Jantri &amp; Section 32A Stamp Compliance:</strong> Always calculate 4.90% stamp duty + 1.00% registration fee against official village-wise Jantri circle rates.</li>
    <li><strong>Garvi / AnyROR Title Verification:</strong> Cross-check Final Plot (FP) numbers and 7/12 records online before paying any token amount.</li>
  </ul>
</div>

<h2>Dholera News 4 December 2026: Bulk Water, Artificial River &amp; 20 MLD CETP</h2>
<p>Semiconductor fabrication and heavy electronics require millions of liters of ultra-pure water daily alongside strict environmental discharge controls. As detailed in our <strong>dholera news 4 december 2026</strong> utility audit, Water Treatment Plants (WTP), Sewage Treatment Plants (STP), and engineered stormwater networks—including the Dholera Artificial River corridor—are operational across the Phase 1 Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> planning.</p>
<p>Complementing bulk water pipelines, the <strong>20 MLD Common Effluent Treatment Plant (CETP)</strong> EPC rollout enables zero-liquid-discharge industrial recycling for Tata Electronics' semiconductor facility and nearby vendor clusters. For land buyers, this matters directly: industrial companies can only obtain environmental clearances and begin factory construction in zones wired to active WTP/CETP trunks—concentrating immediate commercial demand inside TP1 and TP2.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 4 december 2026 water treatment plant CETP smart canal and TP schemes" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Smart-city Water Treatment Plant (WTP), circular clarifiers, and engineered canal network supporting Dholera SIR Phase 1.</figcaption>
</figure>

<h2>Phase 1 (TP1–TP2) vs Phase 2 (TP3–TP4) vs Phase 3 (TP5–TP6)</h2>
<p>One of the most expensive mistakes highlighted in <strong>dholera news 4 december 2026</strong> advisory reviews is treating all 920 square kilometers of Dholera SIR as equally ready today. Under the Delhi–Mumbai Industrial Corridor (DMIC) phased master plan reviewed across <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> updates, each Town Planning cluster has a distinct infrastructure horizon:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">TP Phase &amp; Schemes</th>
        <th class="border border-slate-300 p-3">Infrastructure &amp; Utility Readiness</th>
        <th class="border border-slate-300 p-3">Realistic Holding Horizon</th>
        <th class="border border-slate-300 p-3">Recommended Buyer Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Phase 1: TP1 &amp; TP2 (~154 sq km)</td>
        <td class="border border-slate-300 p-3">100% trunk roads, WTP/STP, 400kV power, ICT ducts ready</td>
        <td class="border border-slate-300 p-3">Immediate to 3–5 Years</td>
        <td class="border border-slate-300 p-3">Buy Collector NA Final Plots for fastest liquidity &amp; rental yield</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Phase 2: TP3 &amp; TP4 (Airport Belt)</td>
        <td class="border border-slate-300 p-3">Arterial roads &amp; Navagam Airport logistics links rolling out</td>
        <td class="border border-slate-300 p-3">5–8 Years (Medium-Long)</td>
        <td class="border border-slate-300 p-3">Target warehousing &amp; logistics parcels with clear F-Form</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Phase 3: TP5 &amp; TP6 (Outer Ring)</td>
        <td class="border border-slate-300 p-3">Early planning; heavy industrial, EV &amp; solar reserves</td>
        <td class="border border-slate-300 p-3">8–15+ Years (2030–2040)</td>
        <td class="border border-slate-300 p-3">Institutional land banking only; avoid misleading "ready" claims</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Always verify exact Town Planning boundaries and road widths on our <a href="/tp-maps">Dholera TP Maps directory</a>, track utility progress in our <a href="/infrastructure">Dholera Infrastructure tracker</a>, and compare risk-adjusted returns in our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="DMIC trunk highway and Town Planning grid infrastructure in Dholera SIR" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: DMIC arterial trunk roads and grid-planned Town Planning sectors across Dholera SIR.</figcaption>
</figure>

<h2>Jantri Circle Rates, Section 32A &amp; Stamp Duty Rules for Buyers</h2>
<p>Before finalizing any plot purchase covered under <strong>dholera news 4 december 2026</strong> market updates, buyers must budget accurately for Gujarat government registry charges:</p>
<ol>
  <li><strong>Official Jantri (ASR) Benchmark:</strong> Every village survey number and Final Plot inside Dholera SIR carries a notified Annual Statement of Rates (Jantri). Under <strong>Section 32A of the Gujarat Stamp Act</strong>, executing a sale deed below Jantri value triggers deed impoundment and deficit stamp penalties.</li>
  <li><strong>Standard Registry Cost Breakdown:</strong> Factor in <strong>4.90% Stamp Duty</strong> plus <strong>1.00% Registration Fee</strong> (subject to applicable female co-owner concessions on registration fees) calculated on the higher of consideration value or Jantri value.</li>
  <li><strong>Garvi &amp; AnyROR Online Cross-Check:</strong> Verify the seller's name, Survey/Final Plot number, and Collector NA conversion status on official Gujarat revenue portals before releasing cheque/RTGS funds.</li>
  <li><strong>Pre-Verified Clear-Title Options:</strong> Browse vetted, ready-to-register Final Plots inside our <a href="/projects">approved Dholera projects catalog</a>.</li>
</ol>
<p>For practical clarity, consider a 300-square-yard residential Collector NA Final Plot inside TP1 purchased at ₹10,000 per sq. yard (total deed value ₹30,00,000, assuming it meets or exceeds the village Jantri benchmark): the buyer should budget roughly ₹1,47,000 toward 4.90% Gujarat stamp duty and ₹30,000 toward 1.00% registration fees, alongside standard advocate title search charges. Calculating these statutory expenses upfront prevents last-minute surprises at the Sub-Registrar office and keeps your acquisition 100% compliant with Section 32A valuation norms.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Property legal advisor reviewing Dholera TP zoning map and Jantri sheets with investors" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Buyers reviewing Town Planning zoning maps, 7/12 title deeds, and Jantri calculations before Dastavej registration.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Title &amp; Jantri Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want exact village-wise Jantri calculations, 7/12 extracts, Collector NA papers, and ready-possession TP1 or TP2 plot sheets? Connect directly with founder Naresh Gohel for transparent, zero-brokerage guidance.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%204%20December%202026%20Water,%20TP3-TP6%20%26%20Jantri%20guide%20and%20want%20verified%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 4 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which Dholera TP schemes have 100% completed trunk utilities right now?</h3>
    <p class="text-slate-600 text-sm">Phase 1—covering TP1 and TP2 (~154 sq km Activation Area)—has completed trunk roads, bulk WTP/STP water networks, 400kV power, and underground ICT utility corridors.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How much are Gujarat stamp duty and registration fees in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Standard registry costs include 4.90% Stamp Duty plus 1.00% Registration Fee calculated on the higher of sale deed value or notified Jantri circle rate under Section 32A.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why is the 20 MLD CETP important for Dholera real estate?</h3>
    <p class="text-slate-600 text-sm">Zero-liquid-discharge CETP processing allows semiconductor, chemical, and electronics manufacturers to secure environmental clearances and scale operations inside TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Should retail buyers choose TP1–TP2 or TP5–TP6?</h3>
    <p class="text-slate-600 text-sm">Retail buyers seeking 3–5 year liquidity and immediate legal development should prioritize Collector NA Final Plots in TP1–TP2, as TP5–TP6 carry an 8–15+ year development horizon.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I verify my Dholera plot Jantri rate and 7/12 title online?</h3>
    <p class="text-slate-600 text-sm">You can verify official village-wise Jantri rates on Gujarat's Garvi portal and inspect live 7/12 ownership extracts on AnyROR using the exact Revenue Survey Number and DSIRDA Final Plot number.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 4 ડિસેમ્બર 2026: વોટર ગ્રીડ, TP3–TP6 ફેઝ અને જંત્રી નિયમો',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 4 ડિસેમ્બર 2026:</strong> ધોલેરા SIR માં ફેઝ 1 (TP1 અને TP2 — 154 ચો.કિ.મી.) ખાતે બલ્ક વોટર ટ્રીટમેન્ટ પ્લાન્ટ (WTP), STP, આર્ટિફિશિયલ રિવર અને 20 MLD CETP પ્રોજેક્ટ ઝડપથી આગળ વધી રહ્યા છે. સાથે જ દસ્તાવેજ કરતાં પહેલાં TP1–TP2 વિરુદ્ધ TP3–TP6 નો સમયગાળો, ગુજરાત જંત્રી ભાવ અને 4.90% સ્ટેમ્પ ડ્યુટી + 1.00% રજિસ્ટ્રેશન ફી સમજવી દરેક રોકાણકાર માટે અત્યંત જરૂરી છે.</p>

<h2>વોટર ગ્રીડ, TP1–TP6 ફેઝ અને જંત્રી માર્ગદર્શિકા</h2>
<ul>
  <li><strong>20 MLD CETP અને WTP:</strong> સેમિકન્ડક્ટર ફેબ અને સ્વચ્છ ઉદ્યોગો માટે ઝીરો-લિક્વિડ-ડિસ્ચાર્જ પાણીની વ્યવસ્થા (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>TP1–TP2 vs TP3–TP6:</strong> TP1–TP2 માં ટ્રંક ઇન્ફ્રાસ્ટ્રક્ચર તૈયાર છે; TP3–TP4 એરપોર્ટ લોજિસ્ટિક્સ માટે અને TP5–TP6 2030–2040 લાંબા ગાળા માટે છે.</li>
  <li><strong>સેક્શન 32A અને જંત્રી:</strong> ગરવી/AnyROR પોર્ટલ પર 7/12 અને જંત્રી તપાસીને 4.90% સ્ટેમ્પ ડ્યુટી મુજબ દસ્તાવેજ કરાવો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 ના જંત્રી મુજબ સ્પષ્ટ ટાઇટલ કલેક્ટર NA પ્લોટ્સ માટે આજે જ સીધો સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%204%20ડિસેમ્બર%202026%20જંત્રી%20અને%20ધોલેરા%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં કઈ TP સ્કીમમાં 100% સુવિધાઓ તૈયાર છે?</h3>
    <p class="text-slate-600 text-sm">ફેઝ 1 (TP1 અને TP2 — 154 ચો.કિ.મી. એક્ટિવેશન એરિયા) માં રસ્તા, પાણી, ગટર અને 400kV વીજળી તૈયાર છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ગુજરાતમાં પ્લોટ દસ્તાવેજ માટે સ્ટેમ્પ ડ્યુટી કેટલી છે?</h3>
    <p class="text-slate-600 text-sm">જંત્રી અથવા ખરીદ કિંમત બંનેમાંથી જે વધુ હોય તેના પર 4.90% સ્ટેમ્પ ડ્યુટી અને 1.00% રજિસ્ટ્રેશન ફી લાગુ પડે છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 4 दिसंबर 2026: वॉटर ग्रिड, TP3–TP6 फेज और जंत्री नियम',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 4 दिसंबर 2026:</strong> धोलेरा SIR के फेज 1 (TP1 व TP2 — 154 वर्ग किमी) में बल्क वॉटर ट्रीटमेंट प्लांट (WTP), STP, आर्टिफिशियल रिवर और 20 MLD CETP प्रोजेक्ट औद्योगिक विकास को मजबूत आधार दे रहे हैं। रजिस्ट्री से पहले TP1–TP2 बनाम TP3–TP6 की टाइमलाइन, गुजरात जंत्री सर्कल रेट और 4.90% स्टाम्प ड्यूटी + 1.00% रजिस्ट्रेशन शुल्क समझना बेहद जरूरी है।</p>

<h2>वॉटर ग्रिड, TP1–TP6 फेज और जंत्री गाइड</h2>
<ul>
  <li><strong>20 MLD CETP व WTP:</strong> सेमीकंडक्टर फैब और ग्रीन इंडस्ट्री के लिए जीरो-लिक्विड-डिस्चार्ज जल प्रबंधन (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>TP1–TP2 बनाम TP3–TP6:</strong> TP1–TP2 में ट्रंक इंफ्रास्ट्रक्चर तैयार है; TP3–TP4 एयरपोर्ट लॉजिस्टिक्स और TP5–TP6 2030–2040 के लिए हैं।</li>
  <li><strong>सेक्शन 32A व जंत्री जांच:</strong> गरवी/AnyROR पर 7/12 और जंत्री रेट जांचकर 4.90% स्टाम्प ड्यूटी अनुसार रजिस्ट्री कराएं।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 में जंत्री के अनुसार क्लियर-टाइटल कलेक्टर NA प्लॉट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%204%20दिसंबर%202026%20जंत्री%20और%20धोलेरा%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा की किन TP स्कीम्स में 100% यूटिलिटीज तैयार हैं?</h3>
    <p class="text-slate-600 text-sm">फेज 1 (TP1 और TP2 — 154 वर्ग किमी एक्टिवेशन एरिया) में सड़कें, पानी, सीवरेज और 400kV बिजली नेटवर्क तैयार हैं।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">गुजरात में प्लॉट रजिस्ट्री पर स्टाम्प ड्यूटी कितनी लगती है?</h3>
    <p class="text-slate-600 text-sm">जंत्री या सौदे की कीमत में से जो अधिक हो, उस पर 4.90% स्टाम्प ड्यूटी और 1.00% रजिस्ट्रेशन शुल्क लागू होता है।</p>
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
    console.log(`\n[SUCCESS] December 4, 2026 Blog (EN + GU + HI) is Live!`);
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
