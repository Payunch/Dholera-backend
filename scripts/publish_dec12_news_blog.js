const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec12_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797067968/dholera/images/dholera-news-12dec2026-urban-core-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797067969/dholera/images/dholera-news-12dec2026-expressway-interchange-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797067971/dholera/images/dholera-news-12dec2026-weekend-site-visit-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec12_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec12_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News 12 December 2026: Villages, GIFT City & ROI',
  seoTitle: 'Dholera News 12 December 2026: Villages, GIFT City & ROI',
  focusKeyword: 'dholera news 12 december 2026',
  seoKeywords: 'dholera news 12 december 2026',
  seoDescription: 'Latest Dholera news 12 December 2026: Dholera vs GIFT City & Sanand ROI, village-wise TP1-TP2 map (Navagam, Bhimnath, Pipli) & weekend site visit guide.',
  slug: 'dholera-news-12-december-2026-villages-gift-city-roi',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 12 december 2026 smart city urban core panorama and coastal horizon',
  imageTitle: 'Dholera News 12 December 2026: Village-Wise Map, GIFT City Comparison & ROI',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 12 December 2026, Dholera vs GIFT City, Dholera Village Map, Navagam Bhimnath Pipli, Dholera Weekend Site Visit, Collector NA TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-12 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 12 december 2026</strong> weekend investor guide delivers a neck-to-neck comparison of Gujarat's three biggest growth corridors—Dholera SIR, GIFT City, and Sanand—alongside a village-by-village breakdown of Navagam, Mingalpur, Bhimnath, Sandhida, Ambli, Pipli, and Fedra. Whether you are evaluating where ₹25–50 lakh achieves the strongest 5-year appreciation or planning a weekend site inspection from Ahmedabad, this <strong>dholera news 12 december 2026</strong> report gives you clear micro-market data to pick the right village and Town Planning scheme.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🗺️ Dec 12, 2026 Key Buyer Takeaways (Dholera vs GIFT City &amp; Village Map)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Neck-to-Neck ROI Advantage:</strong> GIFT City and Sanand have already priced in much of their growth; Dholera TP1–TP2 Collector NA plots still offer greenfield entry tickets with major 2027 catalysts ahead.</li>
    <li><strong>Core TP1–TP2 Villages:</strong> Parts of Ambli, Mingalpur, Bhimnath, and Sandhida anchor the Activation Area with operational trunk roads, water, and 400kV power.</li>
    <li><strong>Airport &amp; Highway Villages:</strong> Navagam anchors Dholera International Airport, while Pipli and Fedra sit along expressway approaches—verify exact TP boundaries before buying.</li>
    <li><strong>Weekend Site-Visit Rule:</strong> Always drive the 45-minute expressway route personally to inspect boundary pillars, road widths, and Final Plot F-Forms on site.</li>
  </ul>
</div>

<h2>Dholera News 12 December 2026: Dholera vs GIFT City vs Sanand</h2>
<p>Investors comparing Gujarat real estate corridors in our <strong>dholera news 12 december 2026</strong> desk consistently ask whether capital works harder in GIFT City (Gandhinagar), Sanand (Ahmedabad's auto/semicon belt), or Dholera SIR. While GIFT City excels for high-ticket commercial office towers and Sanand suits established factory workers, <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>-planned Dholera SIR stands alone on scale (920 sq km) and early-cycle land pricing.</p>
<p>In GIFT City, entry tickets for prime residential or commercial units typically start well above ₹1.2–2.5 crore, compressing percentage appreciation for mid-sized investors. Sanand, meanwhile, has already witnessed steep industrial-land repricing around its automotive and semiconductor clusters, leaving fewer affordable retail-sized plots. By contrast, verified Collector NA Final Plots inside Dholera's TP1 and TP2 allow retail and NRI buyers to own freehold, debt-free land at a fraction of metro rates—positioning portfolios ahead of airport launch, Bhimnath rail links, and Tata Electronics' semiconductor ramp-up.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 12 december 2026 smart city urban core panorama and coastal horizon" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Golden-hour panorama of Dholera SIR's planned urban core, wide 6-lane avenues, green parks, and coastal horizon.</figcaption>
</figure>

<h2>Village-Wise Micro-Market Guide: Navagam, Bhimnath, Pipli &amp; Fedra</h2>
<p>One of the fastest ways to avoid overpaying highlighted in <strong>dholera news 12 december 2026</strong> advisory reviews alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> corridor updates is understanding which Dholera villages sit inside ready-utility TP1–TP2 versus outer zones:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Village / Micro-Market</th>
        <th class="border border-slate-300 p-3">TP / Zone Mapping</th>
        <th class="border border-slate-300 p-3">Primary Growth Driver</th>
        <th class="border border-slate-300 p-3">Buyer Guidance</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Ambli, Mingalpur &amp; Sandhida</td>
        <td class="border border-slate-300 p-3">Core TP1 &amp; TP2 (Activation Area)</td>
        <td class="border border-slate-300 p-3">ABCD Hub, 200-bed hospital, Tata Semicon &amp; trunk utilities</td>
        <td class="border border-slate-300 p-3">Top choice for 3–5 yr liquidity &amp; Collector NA plots</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Navagam</td>
        <td class="border border-slate-300 p-3">Airport Belt (TP3 / TP4 Adjacency)</td>
        <td class="border border-slate-300 p-3">Dholera International Airport 3,200m runway &amp; cargo hub</td>
        <td class="border border-slate-300 p-3">Strong aviation &amp; hospitality upside; verify TP status</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Bhimnath</td>
        <td class="border border-slate-300 p-3">Rail &amp; Industrial Junction</td>
        <td class="border border-slate-300 p-3">Bhimnath–Dholera broad-gauge rail &amp; DFC freight link</td>
        <td class="border border-slate-300 p-3">Ideal for logistics, warehousing &amp; long-term industrial hold</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Pipli &amp; Fedra</td>
        <td class="border border-slate-300 p-3">Expressway / Highway Approach</td>
        <td class="border border-slate-300 p-3">Ahmedabad–Dholera Expressway &amp; highway retail visibility</td>
        <td class="border border-slate-300 p-3">Check carefully whether plot is inside SIR TP or outside-SIR</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Always cross-check exact village survey numbers and Town Planning boundaries on our <a href="/tp-maps">Dholera TP Maps directory</a>, follow interchange construction in our <a href="/infrastructure">Dholera Infrastructure tracker</a>, and review risk-adjusted holding strategies in our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Ahmedabad Dholera Expressway trumpet interchange feeding into planned Town Planning sectors" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: 6-lane expressway trumpet interchange feeding directly into Dholera SIR's demarcated Town Planning road grid.</figcaption>
</figure>

<h2>Weekend Site Visit Playbook: What to Inspect on the Ground</h2>
<p>With the 109-km Ahmedabad–Dholera Expressway cutting travel time from Sarkhej to roughly 45 minutes, more buyers are scheduling Saturday and Sunday ground inspections covered in today's <strong>dholera news 12 december 2026</strong> field checklist. Before leaving Ahmedabad, prepare a focused four-point inspection plan: first, drive directly to the ABCD Building and Activation Area roads to see completed utility corridors firsthand; second, visit your shortlisted TP1 or TP2 project site and physically match concrete boundary pillars against the layout plan; third, verify flush underground water, power, and ICT chambers along your plot's road frontage; and fourth, inspect original Collector NA orders, 7/12 extracts, and DSIRDA F-Forms before discussing token amounts. Also verify live GPS coordinates on-site against the official DSIRDA village map, sector numbering, and road-widening alignment to ensure zero boundary ambiguity. Browse ready-to-visit layouts in our <a href="/projects">verified Dholera projects catalog</a> so your weekend trip covers only clear-title, high-potential inventory.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Investors arriving in SUV for weekend Dholera TP1 plot site visit with advisor" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Investors arriving for a guided weekend inspection of demarcated TP1 plots along a paved smart-city avenue.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Complimentary Weekend Site Visit • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want a village-wise rate comparison across TP1 and TP2 or a complimentary weekend cab visit from Ahmedabad covering the Expressway, ABCD Building, and verified Collector NA plots? Call or WhatsApp founder Naresh Gohel today.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2012%20December%202026%20Villages,%20GIFT%20City%20%26%20ROI%20guide%20and%20want%20to%20book%20a%20weekend%20site%20visit." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp to Book Site Visit
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 12 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which is better for 2026–2030 ROI: Dholera SIR or GIFT City?</h3>
    <p class="text-slate-600 text-sm">GIFT City suits high-budget commercial office buyers, while Dholera SIR TP1–TP2 Collector NA plots offer lower entry tickets and stronger percentage appreciation ahead of airport and semiconductor milestones.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which Dholera villages are inside the ready Phase 1 Activation Area?</h3>
    <p class="text-slate-600 text-sm">Key parts of Ambli, Mingalpur, Sandhida, and surrounding TP1–TP2 sectors form the Phase 1 Activation Area with completed trunk roads, water, and 400kV power infrastructure.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Are all plots in Pipli or Fedra part of Dholera SIR TP schemes?</h3>
    <p class="text-slate-600 text-sm">No. While Pipli and Fedra sit along major highway approaches, many plotted layouts there lie outside official DSIRDA Town Planning boundaries—always verify the Final Plot (FP) number first.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How long does a weekend Dholera site visit from Ahmedabad take?</h3>
    <p class="text-slate-600 text-sm">Via the operational Ahmedabad–Dholera Expressway, travel takes roughly 45 minutes each way, allowing a comfortable half-day guided inspection of the ABCD Hub, Airport road, and TP1–TP2 plots.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How do I book a free guided weekend site visit to Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to schedule a complimentary cab visit from Ahmedabad with verified Collector NA plot sheets and official TP maps.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 12 ડિસેમ્બર 2026: ગામ-વાઈઝ મેપ, GIFT સિટી સરખામણી અને ROI',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 12 ડિસેમ્બર 2026:</strong> ધોલેરા SIR વિરુદ્ધ GIFT સિટી અને સાણંદની ROI સરખામણી, નવાગામ, ભીમનાથ, મીંગળપુર, સાંધીડા, આંબલી, પીપળી અને ફેદરા ગામોનો TP નકશો તેમજ વીકેન્ડ સાઇટ વિઝિટ ગાઇડ અહીં રજૂ કરવામાં આવ્યા છે.</p>

<h2>12 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>ધોલેરા vs GIFT સિટી:</strong> GIFT સિટીમાં ઊંચા ભાવ સામે ધોલેરા TP1–TP2 ના કલેક્ટર NA પ્લોટ્સ ઓછા બજેટમાં વધુ ટકાવારી વૃદ્ધિ આપે છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>કોર TP1–TP2 ગામો:</strong> આંબલી, મીંગળપુર અને સાંધીડા એક્ટિવેશન એરિયામાં રસ્તા, પાણી અને 400kV વીજળીથી સજ્જ છે; નવાગામ એરપોર્ટ અને ભીમનાથ રેલ જંક્શન માટે જાણીતા છે.</li>
  <li><strong>વીકેન્ડ સાઇટ વિઝિટ:</strong> અમદાવાદથી 45 મિનિટના એક્સપ્રેસવે પર જઈને બાઉન્ડ્રી પિલર અને F-ફોર્મ રૂબરૂ ચકાસો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">અમદાવાદથી ફ્રી વીકેન્ડ સાઇટ વિઝિટ કેબ અને TP1–TP2 ના ગામ-વાઈઝ વેરિફાઇડ રેટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2012%20ડિસેમ્બર%202026%20ધોલેરા%20ગામ-વાઈઝ%20મેપ%20અને%20વીકેન્ડ%20સાઇટ%20વિઝિટ%20બુક%20કરવી%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">2026–2030 ના ROI માટે ધોલેરા અને GIFT સિટીમાંથી કયું શ્રેષ્ઠ છે?</h3>
    <p class="text-slate-600 text-sm">મધ્યમ બજેટના રોકાણકારો માટે ધોલેરા TP1–TP2 ના કલેક્ટર NA પ્લોટ્સ ઓછા એન્ટ્રી ખર્ચમાં વધુ વળતરની ક્ષમતા આપે છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">શું પીપળી અને ફેદરાના બધા પ્લોટ્સ ધોલેરા SIR TP માં આવે છે?</h3>
    <p class="text-slate-600 text-sm">ના, ઘણા પ્લોટ્સ SIR TP બહાર આવેલા હોય છે, તેથી હંમેશા ફાઇનલ પ્લોટ (FP) નંબર અને TP મેપ ચકાસો.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 12 दिसंबर 2026: गांव-वार मैप, GIFT सिटी तुलना व ROI गाइड',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 12 दिसंबर 2026:</strong> धोलेरा SIR बनाम GIFT सिटी व साणंद की ROI तुलना, नवागाम, भीमनाथ, मिंगलपुर, संधीदा, आंबली, पीपली व फेदरा गांवों का TP मैप और वीकेंड साइट विजिट गाइड इस रिपोर्ट में शामिल हैं।</p>

<h2>12 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>धोलेरा बनाम GIFT सिटी:</strong> GIFT सिटी की तुलना में धोलेरा TP1–TP2 कलेक्टर NA प्लॉट्स कम बजट में अधिक प्रतिशत रिटर्न देते हैं (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>मुख्य TP1–TP2 गांव:</strong> आंबली, मिंगलपुर और संधीदा एक्टिवेशन एरिया का हिस्सा हैं, जबकि नवागाम एयरपोर्ट और भीमनाथ रेल जंक्शन के लिए प्रमुख हैं।</li>
  <li><strong>वीकेंड साइट विजिट:</strong> अहमदाबाद से 45 मिनट के एक्सप्रेसवे द्वारा जाकर बाउंड्री पिलर और F-फॉर्म मौके पर जांचें।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">अहमदाबाद से फ्री वीकेंड साइट विजिट कैब और TP1–TP2 के गांव-वार वेरिफाइड रेट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2012%20दिसंबर%202026%20धोलेरा%20गांव-वार%20मैप%20और%20वीकेंड%20साइट%20विजिट%20बुक%20करनी%20है।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">2026–2030 ROI के लिए धोलेरा और GIFT सिटी में कौन बेहतर है?</h3>
    <p class="text-slate-600 text-sm">मध्यम बजट वाले निवेशकों के लिए धोलेरा TP1–TP2 कलेक्टर NA प्लॉट्स कम एंट्री टिकट पर बेहतर प्रतिशत रिटर्न की संभावना देते हैं।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">क्या पीपली और फेदरा के सभी प्लॉट्स धोलेरा SIR TP में आते हैं?</h3>
    <p class="text-slate-600 text-sm">नहीं, वहां कई लेआउट आधिकारिक SIR TP सीमा से बाहर हैं—इसलिए हमेशा फाइनल प्लॉट (FP) नंबर की जांच पहले करें।</p>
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
    console.log(`\n[SUCCESS] December 12, 2026 Blog (EN + GU + HI) is Live!`);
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
