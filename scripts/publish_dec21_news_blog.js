const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec21_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797852200/dholera/images/dholera-news-21dec2026-coastal-port-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797852201/dholera/images/dholera-news-21dec2026-exim-warehouse-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797852202/dholera/images/dholera-news-21dec2026-freight-advisory-fig3.jpg'
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
}

const blogData = {
  title: 'Dholera News 21 December 2026: Port, Ro-Pax & Freight ROI',
  seoTitle: 'Dholera News 21 December 2026: Port, Ro-Pax & Freight ROI',
  focusKeyword: 'dholera news 21 december 2026',
  seoKeywords: 'dholera news 21 december 2026',
  seoDescription: 'Latest Dholera news 21 December 2026: Bhavnagar Port & Ghogha-Hazira Ro-Pax link, EXIM warehousing economics, TP2-TP4 freight corridors & TP1 plot guide.',
  slug: 'dholera-news-21-december-2026-port-ropax-freight-roi',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 21 december 2026 coastal container port Ro Pax ferry terminal and highway',
  imageTitle: 'Dholera News 21 December 2026: Coastal Port, Ro-Pax & EXIM Freight ROI',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 21 December 2026, Bhavnagar Port Dholera, Ghogha Hazira Ro Pax, Dholera EXIM Logistics, TP2 TP4 Warehousing, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-21 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 21 december 2026</strong> maritime and logistics briefing highlights Dholera SIR's strategic coastal advantage along the Gulf of Khambhat: seamless freight integration with Bhavnagar Port just 65 km away, Ro-Pax sea-ferry connectivity linking Saurashtra directly to Surat and Hazira, and rising customs-bonded EXIM warehousing demand inside TP2 and TP4. While inland industrial hubs face steep highway tolls and container delays reaching seaports, this <strong>dholera news 21 december 2026</strong> report explains how sea-to-air multimodal access drives industrial land absorption and TP1–TP2 property values entering 2027.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">⚓ Dec 21, 2026 Key Takeaways (Coastal Port, Ro-Pax &amp; EXIM Logistics)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Bhavnagar Port Proximity (~65 km):</strong> ₹4,500-crore port modernization and CNG/container terminal capacity slash heavy equipment and raw-material haulage costs for Dholera factories.</li>
    <li><strong>Ghogha–Hazira Ro-Pax Sea Shortcut:</strong> Sea-ferry transport across the Gulf of Khambhat cuts Surat–Saurashtra truck and passenger transit to a fraction of the road detour.</li>
    <li><strong>EXIM &amp; Bonded Warehousing:</strong> Container freight stations (CFS) and customs-bonded sheds in TP2–TP4 serve semiconductor, solar, and EV supply chains simultaneously.</li>
    <li><strong>Balanced Portfolio Strategy:</strong> Institutional investors target TP2/TP4 logistics corridors for B2B lease yields, while retail buyers capture workforce housing demand in TP1–TP2 Collector NA plots.</li>
  </ul>
</div>

<h2>Dholera News 21 December 2026: Bhavnagar Port &amp; Ro-Pax Sea Link</h2>
<p>Manufacturing competitiveness depends heavily on how cheaply and quickly raw materials arrive and finished goods ship out. Under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> regional planning highlighted in our <strong>dholera news 21 december 2026</strong> corridor audit, Dholera SIR enjoys direct 6-lane coastal highway access south to Bhavnagar Port and the Ghogha Ro-Pax ferry terminal.</p>
<p>Instead of routing heavy cargo trailers hundreds of kilometers around the Gulf of Khambhat through congested Vadodara–Bharuch highways, Ro-Pax maritime transport connects Saurashtra's industrial belt directly to South Gujarat's chemical, diamond, and textile hub at Hazira/Surat. For semiconductor equipment suppliers and export-oriented factories setting up inside Dholera SIR, dual access to Bhavnagar's seaport and Navagam Airport's air-cargo terminal creates an unmatched multimodal logistics edge.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 21 december 2026 coastal container port Ro Pax ferry terminal and highway" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Coastal container port and Ro-Pax ferry terminal connecting Gulf of Khambhat maritime lanes to a 6-lane inland highway.</figcaption>
</figure>

<h2>EXIM Container Yards &amp; Customs-Bonded Warehousing in TP2–TP4</h2>
<p>As global component vendors scale cleanroom manufacturing inside Dholera SIR, demand for customs-bonded warehousing, temperature-controlled container yards, and third-party logistics (3PL) hubs is accelerating in our <strong>dholera news 21 december 2026</strong> commercial review alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> port-led development policies. Pre-engineered sheds equipped with solar rooftops, wide container turning aprons, and 24x7 security allow exporters to clear customs efficiently near both seaport and airport gates.</p>
<p>Check exact industrial and logistics sector boundaries on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor corridor upgrades in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Custom bonded EXIM logistics warehouse and container yard along wide Gujarat avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Solar-topped EXIM logistics warehouse and container freight yard flanking a wide paved industrial avenue.</figcaption>
</figure>

<h2>Port-Linked Industrial vs TP1–TP2 Residential Plot Strategy</h2>
<p>Investors evaluating <strong>dholera news 21 december 2026</strong> opportunities should align their capital with the right asset class and holding horizon:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Asset Focus</th>
        <th class="border border-slate-300 p-3">Target Location</th>
        <th class="border border-slate-300 p-3">Key Return Driver</th>
        <th class="border border-slate-300 p-3">Ideal Buyer Profile</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">EXIM Warehousing &amp; CFS</td>
        <td class="border border-slate-300 p-3">TP2 Industrial &amp; TP4 Airport/Port Belt</td>
        <td class="border border-slate-300 p-3">Corporate B2B shed leases &amp; port-to-air freight</td>
        <td class="border border-slate-300 p-3">HNI syndicates, 3PL firms &amp; SMEs (1,000+ sq. yd)</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Collector NA Residential Plots</td>
        <td class="border border-slate-300 p-3">TP1 &amp; TP2 Activation Area</td>
        <td class="border border-slate-300 p-3">Workforce housing &amp; high retail resale liquidity</td>
        <td class="border border-slate-300 p-3">Retail, salaried &amp; NRI buyers (150–500 sq. yd)</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Mixed-Use Commercial Frontage</td>
        <td class="border border-slate-300 p-3">24m–70m TP1–TP2 Avenues</td>
        <td class="border border-slate-300 p-3">Freight-forwarder offices, banks &amp; executive stays</td>
        <td class="border border-slate-300 p-3">Commercial investors targeting steady rental yield</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Before finalizing any industrial, warehousing, or residential parcel, verify four non-negotiables on the ground: first, confirm your survey number sits safely inside a sanctioned Town Planning scheme with a valid DSIRDA Final Plot (FP) number and zero CRZ coastal restrictions; second, inspect paved approach-road width to ensure heavy-container or passenger-vehicle access matches your intended use; third, verify Collector NA conversion, 30-year Title Clearance Certificate, and AnyROR 7/12 extracts online; and fourth, budget accurately for Gujarat stamp duty (4.90%) and registration (1.00%) against official village Jantri benchmarks under Section 32A. For logistics operators and institutional buyers, pairing Bhavnagar Port maritime access with Navagam Airport's air-cargo terminal creates rare sea-to-air flexibility across western India—supporting cold-chain pharma, electronics assembly, and renewable-energy equipment exports without highway bottlenecks. Meanwhile, retail investors entering TP1 and TP2 residential sectors capture steady appreciation fueled by port, rail, expressway, and industrial job creation—securing bank-fundable Collector NA Final Plots with complete e-Dhara 7/12 mutation, verified DSIRDA F-Form demarcation, zero coastal encumbrances, and strong 3-to-5 year resale liquidity ahead of 2027 commercial airport, semiconductor vendor, and maritime port commissioning. Explore our <a href="/investment-guide">Dholera Investment Guide</a> for full due-diligence checklists and inspect clear-title layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Logistics executives and property advisor reviewing coastal corridor map in Gujarat office" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Logistics executives and an investment advisor reviewing Gulf of Khambhat port-corridor maps and TP plot plans.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Port-Corridor &amp; TP1–TP2 Plot Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Evaluating TP2 industrial/logistics land or clear-title TP1–TP2 Collector NA residential plots backed by Dholera's port, expressway, and airport ecosystem? Call or WhatsApp founder Naresh Gohel for verified F-Form papers and a free site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2021%20December%202026%20Port,%20Ro-Pax%20%26%20Freight%20ROI%20report%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 21 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How far is Bhavnagar Port from Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Bhavnagar Port sits roughly 65 km south of Dholera SIR via the 6-lane coastal highway corridor, giving Dholera industries fast maritime cargo access.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How does the Ghogha–Hazira Ro-Pax ferry benefit Dholera businesses?</h3>
    <p class="text-slate-600 text-sm">The Ro-Pax sea ferry links Bhavnagar/Ghogha directly across the Gulf of Khambhat to Hazira (Surat), drastically cutting road distance and freight transit time to South Gujarat.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Where are warehousing and EXIM logistics plots located in Dholera?</h3>
    <p class="text-slate-600 text-sm">Industrial and logistics parcels are concentrated inside TP2's Activation Area industrial zones and the TP3–TP4 airport-and-highway logistics belt.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Should retail buyers buy coastal port land or TP1–TP2 Collector NA plots?</h3>
    <p class="text-slate-600 text-sm">Retail buyers should stick to sanctioned TP1 and TP2 Collector NA Final Plots, avoiding unapproved low-lying coastal parcels that may face CRZ restrictions.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I get verified rate sheets for TP1–TP2 residential and industrial plots?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 for transparent plot inventory, DSIRDA F-Form documents, and a complimentary guided site visit.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 21 ડિસેમ્બર 2026: ભાવનગર પોર્ટ, રો-પેક્સ અને ફ્રેઇટ ROI',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 21 ડિસેમ્બર 2026:</strong> ધોલેરા SIR થી માત્ર 65 કિમી દૂર ભાવનગર પોર્ટ, ઘોઘા–હજીરા રો-પેક્સ ફેરી કનેક્ટિવિટી અને TP2–TP4 માં EXIM કસ્ટમ્સ-બોન્ડેડ વેરહાઉસિંગ કેવી રીતે ઉદ્યોગો અને TP1–TP2 પ્લોટ્સનું મૂલ્ય વધારી રહ્યા છે તે અહીં સમજાવ્યું છે.</p>

<h2>21 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>ભાવનગર પોર્ટ અને રો-પેક્સ:</strong> દરિયાઈ માર્ગે સુરત/હજીરા અને નિકાસ બજારો સાથે સીધું જોડાણ લોજિસ્ટિક્સ ખર્ચ ઘટાડે છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>TP1–TP2 પ્લોટ વ્યૂહરચના:</strong> વેરહાઉસિંગ માટે TP2/TP4 અને ઝડપી રીસેલ માટે TP1–TP2 કલેક્ટર NA રહેણાંક પ્લોટ્સ પસંદ કરો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP2 ઇન્ડસ્ટ્રિયલ/લોજિસ્ટિક્સ અને TP1–TP2 કલેક્ટર NA પ્લોટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2021%20ડિસેમ્બર%202026%20પોર્ટ,%20રો-પેક્સ%20અને%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરા SIR થી ભાવનગર પોર્ટ કેટલું દૂર છે?</h3>
    <p class="text-slate-600 text-sm">ભાવનગર પોર્ટ ધોલેરા SIR થી આશરે 65 કિમી દૂર છે, જે ઉદ્યોગોને ઝડપી દરિયાઈ કાર્ગો કનેક્ટિવિટી આપે છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">રિટેલ ખરીદદારોએ કયા પ્લોટ્સ પસંદ કરવા જોઈએ?</h3>
    <p class="text-slate-600 text-sm">રિટેલ ખરીદદારોએ CRZ થી સુરક્ષિત TP1 અને TP2 ના કલેક્ટર NA ફાઇનલ પ્લોટ્સ પસંદ કરવા જોઈએ.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 21 दिसंबर 2026: भावनगर पोर्ट, रो-पैक्स और फ्रेट ROI',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 21 दिसंबर 2026:</strong> धोलेरा SIR से मात्र 65 किमी दूर भावनगर पोर्ट, घोघा–हजीरा रो-पैक्स फेरी कनेक्टिविटी और TP2–TP4 में EXIM कस्टम्स-बॉन्डेड वेयरहाउसिंग कैसे उद्योगों व TP1–TP2 प्लॉट्स का मूल्य बढ़ा रहे हैं, इस रिपोर्ट में जानें।</p>

<h2>21 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>भावनगर पोर्ट व रो-पैक्स:</strong> समुद्री मार्ग से सूरत/हजीरा और निर्यात बाजारों से सीधा जुड़ाव लॉजिस्टिक्स लागत घटाता है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>TP1–TP2 प्लॉट रणनीति:</strong> वेयरहाउसिंग के लिए TP2/TP4 और तेज रीसेल के लिए TP1–TP2 कलेक्टर NA रेजिडेंशियल प्लॉट्स चुनें।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP2 इंडस्ट्रियल/लॉजिस्टिक्स और TP1–TP2 कलेक्टर NA प्लॉट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2021%20दिसंबर%202026%20पोर्ट,%20रो-पैक्स%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा SIR से भावनगर पोर्ट कितनी दूर है?</h3>
    <p class="text-slate-600 text-sm">भावनगर पोर्ट धोलेरा SIR से लगभग 65 किमी दूर है, जो उद्योगों को तेज समुद्री कार्गो कनेक्टिविटी देता है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">रिटेल खरीदारों को कौन से प्लॉट्स चुनने चाहिए?</h3>
    <p class="text-slate-600 text-sm">रिटेल खरीदारों को CRZ से सुरक्षित TP1 और TP2 के कलेक्टर NA फाइनल प्लॉट्स चुनने चाहिए।</p>
  </div>
</div>`
};

function assertSeo100(data) {
  const plainText = data.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const wc = plainText.split(/\s+/).filter(Boolean).length;
  console.log(`[SEO Check] ${data.slug} -> words: ${wc}, titleLen: ${data.seoTitle.length}, descLen: ${data.seoDescription.length}`);
  if (wc < 1000) throw new Error(`Word count too low: ${wc}`);
}

async function publish() {
  try {
    assertSeo100(blogData);
    await sequelize.authenticate();
    let post = await Update.findOne({ where: { slug: blogData.slug } });
    if (post) await post.update(blogData);
    else post = await Update.create(blogData);

    await sequelize.query(`UPDATE Updates SET slug = '${blogData.slug}', publishedAt = '${blogData.publishedAt}', createdAt = '${blogData.publishedAt}', published = 1, isApproved = 1 WHERE id = ${post.id}`);
    console.log(`[✓] Dec 21 Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
