const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec8_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796723777/dholera/images/dholera-news-8dec2026-msme-park-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796723779/dholera/images/dholera-news-8dec2026-logistics-warehouse-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796723780/dholera/images/dholera-news-8dec2026-tp2-plot-inspection-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec8_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec8_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 8 December 2026: MSME Parks, Warehousing & ROI',
  seoTitle: 'Dholera News 8 December 2026: MSME Parks, Warehousing & ROI',
  focusKeyword: 'dholera news 8 december 2026',
  seoKeywords: 'dholera news 8 december 2026',
  seoDescription: 'Latest Dholera news 8 December 2026: MSME vendor parks, plug-and-play industrial plots, warehousing demand, TP1-TP2 price bands & 2027 appreciation outlook.',
  slug: 'dholera-news-8-december-2026-msme-parks-warehousing-roi',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 8 december 2026 plug and play MSME industrial park and solar manufacturing avenue',
  imageTitle: 'Dholera News 8 December 2026: MSME Vendor Parks, Warehousing & 2027 ROI',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 8 December 2026, Dholera MSME Industrial Park, Dholera Warehousing Plots, Dholera TP2 Industrial Zone, Dholera 2027 ROI, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-08 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 8 december 2026</strong> industrial and investment brief spotlights one of the fastest-growing segments inside Dholera SIR: plug-and-play MSME vendor parks, Grade-A logistics warehousing near the Ahmedabad–Dholera Expressway, and realistic 2026–2027 return benchmarks across TP1 and TP2. While headline attention often centers on mega semiconductor fabs, Tier-1 and Tier-2 SME suppliers from Ahmedabad, Rajkot, Vadodara, and Surat are driving steady demand for ready-utility industrial and mixed-use plots. This <strong>dholera news 8 december 2026</strong> guide breaks down industrial economics, warehousing yields, and entry price bands before 2027.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🏭 Dec 8, 2026 Key Market Signals (MSMEs, Warehousing &amp; 2027 Outlook)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Plug-and-Play MSME Advantage:</strong> Pre-laid 11kV/33kV feeders, treated water, ICT fiber, and 6-lane internal roads inside TP2 cut factory setup timelines by 12–18 months.</li>
    <li><strong>Grade-A Warehousing Demand:</strong> Operational 45-minute expressway access plus upcoming Navagam air-cargo operations are fueling pre-engineered warehouse inquiries.</li>
    <li><strong>2026–2027 Capital Banding:</strong> Entry-level TP1–TP2 Collector NA residential plots remain accessible alongside higher-ticket industrial and arterial commercial parcels.</li>
    <li><strong>Exit Liquidity Rule:</strong> Demarcated Final Plots with flush utility chambers and clear 7/12 extracts command the strongest bank-loan and resale velocity.</li>
  </ul>
</div>

<h2>Dholera News 8 December 2026: Plug-and-Play MSME Vendor Parks</h2>
<p>Every anchor semiconductor, solar, or defense manufacturer needs dozens of specialized MSME partners for precision machining, cleanroom packaging, specialty gases, PCB assembly, and industrial maintenance. As tracked in our <strong>dholera news 8 december 2026</strong> industrial desk, TP2's Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> planning offers demarcated industrial plots with utilities already terminated at plot boundaries.</p>
<p>In conventional non-SIR estates across Gujarat, an SME promoter frequently spends 12 to 18 months fighting for approach roads, high-tension power poles, water permissions, and drainage clearances before pouring concrete. By contrast, Dholera's plug-and-play utility ducts allow MSMEs to move straight from DSIRDA building-plan approval to construction—freeing up working capital and accelerating time-to-revenue.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 8 december 2026 plug and play MSME industrial park and solar manufacturing avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern solar-equipped MSME manufacturing park and 6-lane paved industrial avenue inside Dholera SIR.</figcaption>
</figure>

<h2>Grade-A Logistics Warehousing &amp; Expressway Interchange Boom</h2>
<p>Alongside light manufacturing, third-party logistics (3PL), cold-chain storage, and bonded warehousing are emerging as major themes in <strong>dholera news 8 december 2026</strong> commercial inquiries aligned with <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> industrial-corridor priorities. Positioned at the crossroads of the operational Ahmedabad–Dholera Expressway, Navagam Airport's cargo terminal, and Bhavnagar Port, Dholera SIR gives logistics operators seamless multimodal reach across Saurashtra and central Gujarat.</p>
<p>For investors, pre-engineered warehouse sheds built on clear-title industrial or logistics-zoned parcels typically generate stronger long-term lease yields than raw vacant land, especially when backed by 5-to-9-year corporate lock-in agreements. Explore exact industrial and logistics zones on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor corridor progress in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Grade A logistics warehouse hub and 6 lane expressway interchange in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Grade-A logistics warehouses with solar roofs and container loading bays adjacent to a 6-lane expressway interchange.</figcaption>
</figure>

<h2>2026–2027 Asset Class Comparison: Industrial vs Residential Plots</h2>
<p>Buyers reviewing <strong>dholera news 8 december 2026</strong> portfolio options often ask how industrial/warehousing parcels compare against retail residential Collector NA plots heading into 2027. The comparison below outlines realistic ticket sizes, utility readiness, and exit liquidity:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Plot Category (TP1–TP2)</th>
        <th class="border border-slate-300 p-3">Typical Buyer Profile</th>
        <th class="border border-slate-300 p-3">Primary Return Driver</th>
        <th class="border border-slate-300 p-3">Liquidity &amp; Holding Fit</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Industrial / MSME Plots (TP2)</td>
        <td class="border border-slate-300 p-3">SME factories, vendors &amp; HNI syndicates</td>
        <td class="border border-slate-300 p-3">Lease yield from sheds + industrial appreciation</td>
        <td class="border border-slate-300 p-3">3–7 Years (Operational factory demand)</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Logistics &amp; Warehousing Belt</td>
        <td class="border border-slate-300 p-3">3PL operators, cold-chain &amp; cargo firms</td>
        <td class="border border-slate-300 p-3">Expressway &amp; airport freight volume growth</td>
        <td class="border border-slate-300 p-3">5–8 Years (Airport &amp; port ramp-up)</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Collector NA Residential (TP1–TP2)</td>
        <td class="border border-slate-300 p-3">Retail, salaried &amp; NRI buyers (200–500 sq. yd)</td>
        <td class="border border-slate-300 p-3">Workforce housing &amp; civic milestone rerating</td>
        <td class="border border-slate-300 p-3">2–5 Years (Highest retail resale liquidity)</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Regardless of asset class, physical ground verification remains non-negotiable in today's <strong>dholera news 8 december 2026</strong> market checklist. Before committing capital, visit the site to inspect concrete boundary demarcation pillars, flush underground utility manhole covers along the paved road, and exact Final Plot (FP) numbers matching your F-Form and 7/12 extract. For example, an SME promoter allocating a 2,000-square-meter industrial parcel in TP2 should verify exact heavy-vehicle turning radii, 33kV feeder distance, and stormwater invert levels during the inspection, while a retail investor acquiring a 300-square-yard residential plot in TP1 should confirm direct 12m or 18m paved road frontage, clear Collector NA status, and zero overhead high-tension line crossings. Taking these extra two hours on the ground eliminates boundary surprises, protects long-term resale value, prevents costly layout disputes, and positions your asset cleanly for 2027 corporate leasing or bank-financed construction. Review our <a href="/investment-guide">Dholera Investment Guide</a> for capital-allocation frameworks and browse ready-to-register layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Industrialists inspecting demarcated TP2 plot boundary pillars and utility chambers in Dholera" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Physical inspection of demarcated plot boundaries, paved road frontage, and underground utility chambers inside Dholera SIR TP2.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Industrial &amp; Residential Plot Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Evaluating TP2 industrial/MSME plots, warehousing land near the expressway, or ready-to-register TP1–TP2 residential Collector NA plots before 2027? Call or WhatsApp founder Naresh Gohel for verified F-Form papers and a free guided site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%208%20December%202026%20MSME%20Parks,%20Warehousing%20%26%202027%20ROI%20report%20and%20want%20verified%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 8 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why are MSMEs and SMEs choosing Dholera SIR TP2 over older industrial estates?</h3>
    <p class="text-slate-600 text-sm">TP2 provides plug-and-play 11kV/33kV power, treated water, ICT fiber, and 6-lane paved roads directly at plot boundaries, cutting factory setup time by 12–18 months compared to raw estates.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What drives Grade-A warehousing demand in Dholera entering 2027?</h3>
    <p class="text-slate-600 text-sm">The operational 45-minute Ahmedabad–Dholera Expressway, proximity to Bhavnagar Port, and Navagam International Airport's cargo terminal make Dholera a prime multimodal 3PL hub.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which option offers faster resale liquidity: residential NA or industrial plots?</h3>
    <p class="text-slate-600 text-sm">Smaller-ticket Collector NA residential plots (200–500 sq. yards) in TP1 and TP2 typically enjoy faster retail resale liquidity, while industrial plots excel for long-term lease yields.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What should I check physically during a Dholera TP2 plot site visit?</h3>
    <p class="text-slate-600 text-sm">Verify physical concrete boundary pillars, paved approach road width, flush underground utility manhole chambers, and confirm the Final Plot number matches your DSIRDA F-Form.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I get verified 2026–2027 plot rate sheets for TP1 and TP2?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 for transparent, zero-brokerage rate sheets, Collector NA documentation, and a complimentary site visit from Ahmedabad.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 8 ડિસેમ્બર 2026: MSME પાર્ક, વેરહાઉસિંગ અને 2027 ROI માર્ગદર્શિકા',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 8 ડિસેમ્બર 2026:</strong> ધોલેરા SIR ના TP2 ખાતે પ્લગ-એન્ડ-પ્લે MSME વેન્ડર પાર્ક્સ, એક્સપ્રેસવે ઇન્ટરચેન્જ નજીક ગ્રેડ-A લોજિસ્ટિક્સ વેરહાઉસિંગ અને 2026–2027 માટે TP1–TP2 ના ઇન્ડસ્ટ્રિયલ વિરુદ્ધ રહેણાંક પ્લોટ્સના રિટર્ન અંદાજો રોકાણકારો માટે મોટો અવસર ઊભો કરી રહ્યા છે.</p>

<h2>8 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>પ્લગ-એન્ડ-પ્લે MSME પ્લોટ્સ:</strong> TP2 માં 11kV/33kV વીજળી, પાણી અને 6-લેન રોડ તૈયાર હોવાથી ફેક્ટરી સેટઅપ સમય 12–18 મહિના બચે છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>ગ્રેડ-A વેરહાઉસિંગ:</strong> અમદાવાદ–ધોલેરા એક્સપ્રેસવે અને નવાગામ એરપોર્ટ કાર્ગો ટર્મિનલથી 3PL અને કોલ્ડ-ચેઇન માંગમાં વધારો.</li>
  <li><strong>2027 માટે પ્લોટ પસંદગી:</strong> ઝડપી રીસેલ માટે TP1–TP2 કલેક્ટર NA રહેણાંક પ્લોટ્સ અને લાંબા ગાળાની લીઝ આવક માટે ઇન્ડસ્ટ્રિયલ પ્લોટ્સ શ્રેષ્ઠ છે.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP2 MSME ઇન્ડસ્ટ્રિયલ પ્લોટ્સ, વેરહાઉસિંગ લેન્ડ અને TP1–TP2 કલેક્ટર NA પ્લોટ્સના વેરિફાઇડ રેટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%208%20ડિસેમ્બર%202026%20MSME%20પાર્ક,%20વેરહાઉસિંગ%20અને%20પ્લોટ%20રેટ્સ%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">MSME ઉદ્યોગો TP2 ને કેમ પસંદ કરી રહ્યા છે?</h3>
    <p class="text-slate-600 text-sm">TP2 માં પ્લોટની બોર્ડર સુધી વીજળી, પાણી, ICT ફાઇબર અને પાકા રસ્તા તૈયાર હોવાથી ઉદ્યોગ શરૂ કરવાનો સમય ઘણો ઘટી જાય છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">સૌથી ઝડપી રીસેલ લિક્વિડિટી કયા પ્લોટ્સમાં મળે છે?</h3>
    <p class="text-slate-600 text-sm">TP1 અને TP2 ના 200–500 ચોરસ વારના કલેક્ટર NA રહેણાંક પ્લોટ્સમાં સૌથી ઝડપી રીસેલ લિક્વિડિટી જોવા મળે છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 8 दिसंबर 2026: MSME पार्क, वेयरहाउसिंग व 2027 ROI गाइड',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 8 दिसंबर 2026:</strong> धोलेरा SIR के TP2 में प्लग-एंड-प्ले MSME वेंडर पार्क्स, एक्सप्रेसवे इंटरचेंज के पास ग्रेड-A लॉजिस्टिक्स वेयरहाउसिंग और 2026–2027 के लिए TP1–TP2 के इंडस्ट्रियल बनाम रेजिडेंशियल प्लॉट्स का रिटर्न आउटलुक निवेशकों के लिए बड़ा अवसर बना रहा है।</p>

<h2>8 दिसंबर 2026 की प्रमुख खबरें</h2>
<ul>
  <li><strong>प्लग-एंड-प्ले MSME प्लॉट्स:</strong> TP2 में 11kV/33kV पावर, पानी और 6-लेन सड़कें तैयार होने से फैक्ट्री सेटअप समय 12–18 महीने बचता है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>ग्रेड-A वेयरहाउसिंग:</strong> अहमदाबाद–धोलेरा एक्सप्रेसवे और नवागाम एयरपोर्ट कार्गो टर्मिनल से 3PL व कोल्ड-चेन की मांग में उछाल।</li>
  <li><strong>2027 निवेश रणनीति:</strong> तेज रीसेल के लिए TP1–TP2 कलेक्टर NA रेजिडेंशियल प्लॉट्स और किराये की आय के लिए इंडस्ट्रियल प्लॉट्स उपयुक्त हैं।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP2 MSME इंडस्ट्रियल प्लॉट्स, वेयरहाउसिंग लैंड और TP1–TP2 कलेक्टर NA प्लॉट्स के वेरिफाइड रेट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%208%20दिसंबर%202026%20MSME%20पार्क,%20वेयरहाउसिंग%20और%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">MSME कंपनियां TP2 को क्यों चुन रही हैं?</h3>
    <p class="text-slate-600 text-sm">TP2 में प्लॉट बाउंड्री तक बिजली, पानी, ICT फाइबर और पक्की सड़कें पहले से तैयार होने से फैक्ट्री शुरू करने का समय काफी कम हो जाता है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">सबसे तेज रीसेल लिक्विडिटी किन प्लॉट्स में मिलती है?</h3>
    <p class="text-slate-600 text-sm">TP1 और TP2 में 200–500 वर्ग गज के कलेक्टर NA रेजिडेंशियल प्लॉट्स में सबसे तेज रिटेल रीसेल लिक्विडिटी मिलती है।</p>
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
    console.log(`\n[SUCCESS] December 8, 2026 Blog (EN + GU + HI) is Live!`);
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
