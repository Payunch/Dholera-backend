const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec13_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797148680/dholera/images/dholera-news-13dec2026-tp-sector-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797148681/dholera/images/dholera-news-13dec2026-corner-plot-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797148682/dholera/images/dholera-news-13dec2026-plot-size-deed-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec13_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec13_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 13 December 2026: 2027 Rates, Plot Sizes & Deeds',
  seoTitle: 'Dholera News 13 December 2026: 2027 Rates, Plot Sizes & Deeds',
  focusKeyword: 'dholera news 13 december 2026',
  seoKeywords: 'dholera news 13 december 2026',
  seoDescription: 'Latest Dholera news 13 December 2026: 2027 TP1-TP2 price outlook, 150 vs 300 vs 500 sq yd plot selection, corner premiums & individual deed vs pooling risks.',
  slug: 'dholera-news-13-december-2026-2027-rates-plot-sizes-deeds',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 13 december 2026 TP residential sector aerial view with park and corner plots',
  imageTitle: 'Dholera News 13 December 2026: 2027 Price Outlook, Plot Sizes & Individual Deeds',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 13 December 2026, Dholera 2027 Plot Prices, 150 vs 300 Sq Yard Dholera, Dholera Corner Plot Premium, Individual Sale Deed Dholera, TP1 TP2 Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-13 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 13 december 2026</strong> Sunday strategy briefing breaks down the three decisions that directly shape your net return entering 2027: micro-location pricing drivers (corner, park-facing, and 18m–24m sector road premiums), choosing the optimal plot size between 150, 300, and 500 square yards inside TP1 and TP2, and why an individual registered Sale Deed on a demarcated Collector NA Final Plot beats fractional or group-pooling schemes every single time. With year-end inquiries peaking across Gujarat and NRI hubs, this <strong>dholera news 13 december 2026</strong> guide gives you concrete math to buy smarter before 2027.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">📊 Dec 13, 2026 Key Buyer Takeaways (2027 Rates, Sizes &amp; Individual Deeds)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Corner &amp; Park-Facing Premium:</strong> Two-side open corner plots and park-facing parcels in TP1–TP2 historically achieve 15%–25% faster resale velocity than interior lanes.</li>
    <li><strong>Plot Size Liquidity Rule:</strong> 150–200 sq. yard plots maximize entry affordability; 300 sq. yard plots balance family villa builds and rental PGs; 500+ sq. yards suit executive apartments.</li>
    <li><strong>Individual Deed Over Pooling:</strong> Avoid undivided-share "fractional" agreements—insist on a standalone registered Dastavej with a dedicated sub-plot and 7/12 entry.</li>
    <li><strong>2027 Catalyst Pipeline:</strong> Upcoming airport commercial launch, 200-bed hospital completion, and semiconductor vendor onboarding anchor 2027 valuation momentum.</li>
  </ul>
</div>

<h2>Dholera News 13 December 2026: Micro-Location &amp; Corner Plot Premiums</h2>
<p>Many first-time buyers look only at average per-square-yard quotes when tracking <strong>dholera news 13 december 2026</strong> market listings, missing why two plots inside the same Town Planning scheme resell at very different speeds. Under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> sector layouts, plot orientation, road width, and green-park adjacency create sharp value tiers inside TP1 and TP2.</p>
<p>Specifically, corner plots on 18-meter or 24-meter sector roads enjoy dual-side ventilation, easier vehicle access, and higher commercial or boutique-PG flexibility, while park-facing parcels attract end-user families willing to pay a clear premium at resale. Explore exact sector parks and road widths on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor nearby utility readiness in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 13 december 2026 TP residential sector aerial view with park and corner plots" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Aerial view of a planned TP residential sector featuring central green parks, wide paved avenues, and active home construction in Dholera SIR.</figcaption>
</figure>

<h2>150 vs 300 vs 500 Sq. Yard Plots: Matching Size to Your 2027 Goal</h2>
<p>Selecting the right ticket size is equally critical in <strong>dholera news 13 december 2026</strong> portfolio planning reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> urban-housing growth projections. Rather than stretching into an oversized unapproved parcel outside the SIR, smart buyers size their purchase cleanly inside TP1 or TP2:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Plot Size Band</th>
        <th class="border border-slate-300 p-3">Best End-Use &amp; Rental Format</th>
        <th class="border border-slate-300 p-3">Resale Buyer Pool</th>
        <th class="border border-slate-300 p-3">Recommended Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">150–200 Sq. Yards</td>
        <td class="border border-slate-300 p-3">Compact 2BHK–3BHK row house or starter villa</td>
        <td class="border border-slate-300 p-3">Widest salaried &amp; first-time buyer pool</td>
        <td class="border border-slate-300 p-3">Ideal for high resale liquidity &amp; ₹12–20L budgets</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">250–350 Sq. Yards</td>
        <td class="border border-slate-300 p-3">Spacious family duplex or 4–6 room executive PG</td>
        <td class="border border-slate-300 p-3">NRI families &amp; mid-level semiconductor staff</td>
        <td class="border border-slate-300 p-3">Best all-rounder for rental yield + appreciation</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">500+ Sq. Yards</td>
        <td class="border border-slate-300 p-3">Multi-unit 2BHK apartments, guest house or corner retail</td>
        <td class="border border-slate-300 p-3">HNI builders &amp; corporate housing operators</td>
        <td class="border border-slate-300 p-3">Prioritize 18m–36m wide roads or corner frontage</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Notice how corner and park-facing plots in the 250–350 square yard bracket combine strong end-user appeal with manageable capital outlay—making them the sweet spot for balanced 2027–2030 returns.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Corner residential plot with concrete boundary pillars and park view in Dholera TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Street-level view of a demarcated corner residential plot with flush utility covers facing a landscaped neighborhood park.</figcaption>
</figure>

<h2>Individual Sale Deed vs Fractional / Group-Pooling Schemes</h2>
<p>A critical warning emphasized in today's <strong>dholera news 13 december 2026</strong> legal desk concerns low-ticket "fractional" or "co-ownership" land schemes circulating on social media. Instead of transferring an independent, physically demarcated Collector NA plot, these schemes sell undivided percentage shares in a large un-subdivided block. That creates three severe problems: first, you cannot obtain an individual bank loan or build independently without co-owner signatures; second, reselling your share requires finding a buyer willing to enter a multi-party pool; and third, boundary disputes frequently arise when investors try to claim physical possession.</p>
<p>Always insist on an individual registered Sale Deed (Dastavej) tied to a specific Final Plot (FP) and approved sub-plot number with clear road access, Collector NA status, and post-registry e-Dhara 7/12 mutation in your sole or family name. When reviewing your draft deed, verify that your exact square-yard area, four-side boundary directions, and independent Index-2 registration reference are recorded clearly—so you can fence your plot, apply for an individual power meter, or resell to any bank-financed buyer without needing permission from co-owners. Before finalizing any size or location, review our <a href="/investment-guide">Dholera Investment Guide</a> and compare ready-to-register individual plots in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Real estate advisor and buyers reviewing 3D plot layout model and site plans in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Buyers comparing plot dimensions, corner orientation, and individual Sale Deed documentation with an advisor.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Plot Selection &amp; Rate Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Comparing 150, 300, or 500 sq. yard corner and park-facing Collector NA plots in TP1 or TP2 before 2027? Call or WhatsApp founder Naresh Gohel for verified individual-deed inventory, layout maps, and a complimentary site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2013%20December%202026%202027%20Rates,%20Plot%20Sizes%20%26%20Deeds%20guide%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 13 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which plot size is best for first-time buyers in Dholera TP1–TP2?</h3>
    <p class="text-slate-600 text-sm">A 150 to 300 sq. yard individual Collector NA Final Plot inside TP1 or TP2 balances entry affordability with strong resale demand from salaried families and NRIs.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is paying extra for a corner or park-facing plot in Dholera worth it?</h3>
    <p class="text-slate-600 text-sm">Yes. Corner and park-facing plots typically attract 15%–25% faster resale velocity and stronger end-user demand due to better light, ventilation, and dual road access.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why should buyers avoid fractional or undivided-share Dholera plots?</h3>
    <p class="text-slate-600 text-sm">Fractional shares lack independent physical demarcation, bank-loan eligibility, and solo construction rights, making future resale and possession far harder than an individual Sale Deed.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What will drive Dholera plot prices in 2027?</h3>
    <p class="text-slate-600 text-sm">Commercial commissioning of Navagam International Airport, completion of the 200-bed Activation Area hospital, and Tata Electronics' semiconductor ecosystem expansion are the main 2027 catalysts.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I get verified rate sheets for 150–500 sq. yard plots in TP1 and TP2?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to receive verified individual-deed plot availability, layout maps, and zero-brokerage registry pricing.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 13 ડિસેમ્બર 2026: 2027 ભાવ, પ્લોટ સાઇઝ અને વ્યક્તિગત દસ્તાવેજ',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 13 ડિસેમ્બર 2026:</strong> 2027 પહેલાં ધોલેરા SIR ના TP1 અને TP2 માં કોર્નર તથા પાર્ક-ફેસિંગ પ્લોટ્સનું પ્રીમિયમ, 150 vs 300 vs 500 ચોરસ વાર પ્લોટ સાઇઝની પસંદગી અને ફ્રેક્શનલ પૂલિંગને બદલે સ્વતંત્ર રજિસ્ટર્ડ દસ્તાવેજ કેમ જરૂરી છે તે અહીં સમજાવ્યું છે.</p>

<h2>13 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>કોર્નર અને પાર્ક-ફેસિંગ પ્લોટ્સ:</strong> 18m–24m રોડ પરના કોર્નર પ્લોટ્સમાં 15%–25% વધુ ઝડપી રીસેલ માંગ રહે છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>પ્લોટ સાઇઝ પસંદગી:</strong> ₹12–20 લાખના બજેટ માટે 150–200 ચો.વાર અને રેન્ટલ/વિલા માટે 250–350 ચો.વાર શ્રેષ્ઠ છે.</li>
  <li><strong>વ્યક્તિગત દસ્તાવેજ:</strong> ફ્રેક્શનલ શેરને બદલે અલગ ફાઇનલ પ્લોટ (FP) અને 7/12 નોંધ ધરાવતો સ્વતંત્ર દસ્તાવેજ જ કરાવો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 માં 150, 300 અને 500 ચોરસ વારના વ્યક્તિગત દસ્તાવેજ વાળા કલેક્ટર NA પ્લોટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2013%20ડિસેમ્બર%202026%20ધોલેરા%202027%20રેટ્સ,%20પ્લોટ%20સાઇઝ%20અને%20દસ્તાવેજ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">પ્રથમ વખત રોકાણકારો માટે ધોલેરામાં કઈ પ્લોટ સાઇઝ શ્રેષ્ઠ છે?</h3>
    <p class="text-slate-600 text-sm">TP1 અને TP2 માં 150 થી 300 ચોરસ વારનો વ્યક્તિગત કલેક્ટર NA પ્લોટ ઓછા બજેટ અને ઝડપી રીસેલ માટે શ્રેષ્ઠ છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ફ્રેક્શનલ અથવા ગ્રુપ-પૂલિંગ પ્લોટ્સ કેમ ટાળવા જોઈએ?</h3>
    <p class="text-slate-600 text-sm">ફ્રેક્શનલ હિસ્સામાં સ્વતંત્ર બાઉન્ડ્રી, બેંક લોન કે એકલા બાંધકામનો અધિકાર મળતો નથી.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 13 दिसंबर 2026: 2027 रेट्स, प्लॉट साइज व इंडिविजुअल रजिस्ट्री',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 13 दिसंबर 2026:</strong> 2027 से पहले धोलेरा SIR के TP1 और TP2 में कॉर्नर व पार्क-फेसिंग प्लॉट्स का प्रीमियम, 150 बनाम 300 बनाम 500 वर्ग गज प्लॉट साइज का चुनाव और फ्रैक्शनल पूलिंग के बजाय स्वतंत्र रजिस्टर्ड सेल डीड क्यों जरूरी है, इस गाइड में जानें।</p>

<h2>13 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>कॉर्नर व पार्क-फेसिंग प्लॉट्स:</strong> 18m–24m सेक्टर रोड वाले कॉर्नर प्लॉट्स में 15%–25% तेज रीसेल डिमांड रहती है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>प्लॉट साइज रणनीति:</strong> ₹12–20 लाख बजट के लिए 150–200 वर्ग गज और रेंटल PG/विला के लिए 250–350 वर्ग गज श्रेष्ठ हैं।</li>
  <li><strong>इंडिविजुअल रजिस्ट्री:</strong> फ्रैक्शनल शेयर के बजाय अलग फाइनल प्लॉट (FP) और 7/12 एंट्री वाली स्वतंत्र रजिस्ट्री ही कराएं।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP2 में 150, 300 और 500 वर्ग गज के इंडिविजुअल डीड कलेक्टर NA प्लॉट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2013%20दिसंबर%202026%20धोलेरा%202027%20रेट्स,%20प्लॉट%20साइज%20और%20रजिस्ट्री%20जानकारी%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">पहली बार खरीदारों के लिए धोलेरा में कौन सा प्लॉट साइज बेस्ट है?</h3>
    <p class="text-slate-600 text-sm">TP1 और TP2 में 150 से 300 वर्ग गज का इंडिविजुअल कलेक्टर NA प्लॉट बजट और तेज रीसेल लिक्विडिटी के लिए सबसे उपयुक्त है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">फ्रैक्शनल या ग्रुप-पूलिंग प्लॉट्स से क्यों बचना चाहिए?</h3>
    <p class="text-slate-600 text-sm">फ्रैक्शनल शेयर में स्वतंत्र बाउंड्री, बैंक लोन और अकेले निर्माण करने का अधिकार नहीं मिलता है।</p>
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
    console.log(`\n[SUCCESS] December 13, 2026 Blog (EN + GU + HI) is Live!`);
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
