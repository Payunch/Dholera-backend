const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec19_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797684000/dholera/images/dholera-news-19dec2026-semicon-fab-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796235940/dholera/images/dholera-news-3dec2026-airport-navagam-cover.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796965215/dholera/images/dholera-news-11dec2026-registry-handover-fig3.jpg'
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
}

const blogData = {
  title: 'Dholera News 19 December 2026: 2027 Airport, Fab & Closings',
  seoTitle: 'Dholera News 19 December 2026: 2027 Airport, Fab & Closings',
  focusKeyword: 'dholera news 19 december 2026',
  seoKeywords: 'dholera news 19 december 2026',
  seoDescription: 'Latest Dholera news 19 December 2026: Navagam Airport licensing countdown, Tata Fab 2027 milestones, year-end Collector NA closings & TP1-TP2 guide.',
  slug: 'dholera-news-19-december-2026-2027-airport-fab-closings',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 19 december 2026 semiconductor wafer fabrication and cleanroom logistics complex',
  imageTitle: 'Dholera News 19 December 2026: 2027 Airport, Fab Milestones & Year-End Closings',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 19 December 2026, Dholera 2027 Roadmap, Tata Semicon Dholera, Dholera Airport 2027, Year End Plot Closing, Collector NA TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-19 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 19 december 2026</strong> year-end readiness report brings together the key 2027 infrastructure catalysts and final-quarter registry priorities for Dholera SIR buyers. With Tata Electronics' ₹91,000-crore semiconductor fab complex advancing cleanroom and supplier integration, Navagam International Airport progressing toward commercial operations following runway and ATC completion, and the 200-bed Activation Area hospital targeting late-December readiness, investors are using the final weeks of 2026 to lock in clear-title Collector NA plots inside TP1 and TP2. This <strong>dholera news 19 december 2026</strong> briefing outlines your 2027 roadmap and pre-January closing checklist.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🚀 Dec 19, 2026 Key Takeaways (2027 Airport, Fab &amp; Year-End Closings)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Semicon Ecosystem Momentum:</strong> Tata Electronics' PSMC-backed fab and global material partners are driving sustained demand for cleanroom logistics and TP1–TP2 workforce housing.</li>
    <li><strong>Navagam Airport 2027 Launch Window:</strong> With major airside civil works and calibration checks complete, AAI–DIACL operational readiness puts early-2027 commercial connectivity firmly in focus.</li>
    <li><strong>Operational Foundation Ready Today:</strong> The 45-minute Ahmedabad–Dholera Expressway, 300MW+ Solar Park, 400kV GIS grid, and TP1–TP2 underground utilities are already live.</li>
    <li><strong>Year-End Registry Discipline:</strong> Completing Sale Deed (Dastavej) and triggering e-Dhara 7/12 mutation in December positions your title cleanly ahead of Q1 2027 inquiries.</li>
  </ul>
</div>

<h2>Dholera News 19 December 2026: Semiconductor Fab &amp; Supply Chain Scale-Up</h2>
<p>India's flagship semiconductor manufacturing hub inside Dholera SIR remains the single strongest institutional anchor tracked in our <strong>dholera news 19 december 2026</strong> analysis under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> industrial planning. Tata Electronics' joint venture with Taiwan's PSMC, alongside ecosystem supply-chain entrants for specialty chemicals, cleanroom warehousing, and precision testing, is steadily converting Dholera from an infrastructure blueprint into an active manufacturing cluster.</p>
<p>For property buyers, the lesson is straightforward: industrial vendor plants inside TP2 and executive residential demand inside TP1 move in tandem. Securing a demarcated Collector NA Final Plot near the Activation Area today lets you capture both corporate leasing demand and long-term capital appreciation as fab staffing scales through 2027 and 2028.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 19 december 2026 semiconductor wafer fabrication and cleanroom logistics complex" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern semiconductor wafer fabrication and cleanroom logistics complex with rooftop solar arrays in Dholera SIR.</figcaption>
</figure>

<h2>Navagam Airport Licensing &amp; Early-2027 Connectivity Outlook</h2>
<p>Aviation connectivity is the second major catalyst highlighted in <strong>dholera news 19 december 2026</strong> dispatches reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> infrastructure priorities. With the 3,200-meter Code 4E runway, taxiways, and Air Traffic Control (ATC) tower completed and Airports Authority of India (AAI) operations pacts advancing toward commercial launch, Dholera International Airport (Navagam) will connect Saurashtra and central Gujarat directly to domestic and international cargo lanes.</p>
<p>Paired with the already-operational 45-minute Ahmedabad–Dholera Expressway, air-and-road integration elevates Dholera's appeal for corporate executives, NRIs flying in from Dubai or London, and time-sensitive electronics exporters. Explore exact airport-belt and TP1–TP2 boundaries on our <a href="/tp-maps">Dholera TP Maps directory</a> and track live project milestones in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Dholera International Airport Navagam runway ATC tower and expressway approach" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Dholera International Airport (Navagam) runway, terminal, and cargo logistics corridor connecting to TP1–TP4.</figcaption>
</figure>

<h2>Year-End 2026 Closing Checklist Before January 2027</h2>
<p>Investors finalizing a purchase during the closing weeks of December covered in <strong>dholera news 19 december 2026</strong> advisory sessions should run through this four-step verification table before transferring funds:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Closing Milestone</th>
        <th class="border border-slate-300 p-3">Mandatory Verification</th>
        <th class="border border-slate-300 p-3">Why It Protects Your 2027 ROI</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">1. TP &amp; F-Form Match</td>
        <td class="border border-slate-300 p-3">Confirm plot is inside TP1 or TP2 with verified Final Plot (FP) number</td>
        <td class="border border-slate-300 p-3">Ensures active underground power, water, and paved road access</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">2. Collector NA &amp; 30-Yr Title</td>
        <td class="border border-slate-300 p-3">Inspect NA order, AnyROR 7/12, Form 6, and Advocate NEC report</td>
        <td class="border border-slate-300 p-3">Guarantees bank-loan eligibility and clean NRI/domestic transfer</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">3. Jantri &amp; 4.9% Stamp Compliance</td>
        <td class="border border-slate-300 p-3">Execute Dastavej at or above Jantri rate + 1% TDS if ≥ ₹50 lakh</td>
        <td class="border border-slate-300 p-3">Avoids Section 32A penalties and preserves clean white-money exit</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">4. e-Dhara 7/12 Mutation</td>
        <td class="border border-slate-300 p-3">Track Kacha Nondh, 135-D notice, and Pakka Nondh post-registry</td>
        <td class="border border-slate-300 p-3">Updates official Gujarat revenue records in your name</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Following this disciplined four-step framework ensures that whether you are buying a 150-square-yard starter plot, a 300-square-yard executive residential parcel, or a commercial mixed-use corner in TP1–TP2, your ownership starts 2027 with zero legal friction and maximum resale liquidity. Remember that year-end transactions also benefit from organized financial planning: keep your RTGS/cheque payment receipts, e-stamp certificates, and Index-2 registration copy neatly indexed for smooth e-Dhara 7/12 mutation and future capital-gains records. Buyers evaluating NRI remittances should similarly preserve FIRC and NRE/NRO transfer statements from day one so future repatriation stays effortless. Finally, verify physical boundary pillars, paved road widths, DSIRDA Final Plot F-Forms, and underground utility chambers on-site so your asset enters 2027 completely dispute-free. Review our <a href="/investment-guide">Dholera Investment Guide</a> for full buyer frameworks and explore ready-to-register layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Buyers and advisor standing beside newly demarcated Dholera TP1 plot after registry" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Verified buyers inspecting their demarcated Collector NA Final Plot inside Dholera SIR TP1 ahead of 2027.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Year-End TP1–TP2 Closing Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Ready to lock in a verified Collector NA Final Plot in TP1 or TP2 before January 2027? Call or WhatsApp founder Naresh Gohel for transparent rate sheets, complete title verification, and a complimentary site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2019%20December%202026%202027%20Airport,%20Fab%20%26%20Closings%20report%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 19 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What are the biggest Dholera catalysts entering 2027?</h3>
    <p class="text-slate-600 text-sm">Commercial launch readiness at Navagam International Airport, 200-bed Activation Area hospital operations, and Tata Electronics' semiconductor ecosystem expansion are the top 2027 drivers.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why should buyers complete TP1–TP2 plot closings before January 2027?</h3>
    <p class="text-slate-600 text-sm">Closing in December allows time for registered Sale Deed execution and e-Dhara 7/12 mutation before Q1 2027 corporate and aviation milestones lift buyer demand.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which Dholera plots are safest for first-time and NRI buyers?</h3>
    <p class="text-slate-600 text-sm">Individual Collector NA Final Plots inside sanctioned TP1 and TP2 sectors with clear 30-year title reports, F-Forms, and active underground utilities are the safest choice.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is the Ahmedabad–Dholera Expressway fully operational right now?</h3>
    <p class="text-slate-600 text-sm">Yes. The 109-km, 6-lane expressway is operational, cutting travel time between Ahmedabad and Dholera SIR to roughly 45 minutes.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I book a guided year-end site visit to Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to schedule a complimentary guided cab visit from Ahmedabad with verified Collector NA plot sheets.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 19 ડિસેમ્બર 2026: 2027 એરપોર્ટ, સેમિકન્ડક્ટર અને રજિસ્ટ્રી ગાઇડ',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 19 ડિસેમ્બર 2026:</strong> 2027 માં પ્રવેશતાં પહેલાં નવાગામ ઇન્ટરનેશનલ એરપોર્ટ લાઇસન્સિંગ, ટાટા સેમિકન્ડક્ટર ફેબ ઇકોસિસ્ટમ અને TP1–TP2 ના કલેક્ટર NA પ્લોટ્સનું રજિસ્ટ્રી ચેકલિસ્ટ અહીં રજૂ કરવામાં આવ્યું છે.</p>

<h2>19 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>2027 ના મુખ્ય પરિબળો:</strong> એરપોર્ટ કોમર્શિયલ લોન્ચ, 200 બેડ હોસ્પિટલ અને સેમિકન્ડક્ટર વેન્ડર પ્લાન્ટ્સ (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>વર્ષના અંતનું રજિસ્ટ્રી ચેકલિસ્ટ:</strong> TP1–TP2 ફાઇનલ પ્લોટ (FP), કલેક્ટર NA, 4.90% સ્ટેમ્પ ડ્યુટી અને e-Dhara 7/12 નોંધ ચકાસો.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">2027 પહેલાં TP1–TP2 ના વેરિફાઇડ કલેક્ટર NA પ્લોટ્સ અને ફ્રી સાઇટ વિઝિટ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2019%20ડિસેમ્બર%202026%20ધોલેરા%202027%20રોડમેપ%20અને%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">2027 માં ધોલેરાના સૌથી મોટા ગ્રોથ ડ્રાઇવર્સ કયા છે?</h3>
    <p class="text-slate-600 text-sm">નવાગામ એરપોર્ટ, 200 બેડ હોસ્પિટલ અને ટાટા સેમિકન્ડક્ટર ઇકોસિસ્ટમ 2027 ના મુખ્ય પરિબળો છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">પ્રથમ વખત ખરીદદારો માટે કયા પ્લોટ્સ સૌથી સુરક્ષિત છે?</h3>
    <p class="text-slate-600 text-sm">TP1 અને TP2 માં 30 વર્ષના ક્લિયર ટાઇટલ અને F-ફોર્મ ધરાવતા વ્યક્તિગત કલેક્ટર NA પ્લોટ્સ સૌથી સુરક્ષિત છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 19 दिसंबर 2026: 2027 एयरपोर्ट, सेमीकंडक्टर व रजिस्ट्री गाइड',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 19 दिसंबर 2026:</strong> 2027 में प्रवेश से पहले नवागाम इंटरनेशनल एयरपोर्ट लाइसेंसिंग, टाटा सेमीकंडक्टर फैब इकोसिस्टम और TP1–TP2 के कलेक्टर NA प्लॉट्स की ईयर-एंड रजिस्ट्री चेकलिस्ट इस रिपोर्ट में देखें।</p>

<h2>19 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>2027 के प्रमुख ग्रोथ ड्राइवर्स:</strong> एयरपोर्ट कमर्शियल लॉन्च, 200-बेड अस्पताल और सेमीकंडक्टर वेंडर प्लांट्स (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>ईयर-एंड रजिस्ट्री चेकलिस्ट:</strong> TP1–TP2 फाइनल प्लॉट (FP), कलेक्टर NA, 4.90% स्टाम्प ड्यूटी और e-Dhara 7/12 म्यूटेशन जांचें।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">2027 से पहले TP1–TP2 के वेरिफाइड कलेक्टर NA प्लॉट्स और फ्री साइट विजिट के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2019%20दिसंबर%202026%20धोलेरा%202027%20रोडमैप%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">2027 में धोलेरा के सबसे बड़े ग्रोथ ड्राइवर्स क्या हैं?</h3>
    <p class="text-slate-600 text-sm">नवागाम एयरपोर्ट, 200-बेड अस्पताल और टाटा सेमीकंडक्टर इकोसिस्टम 2027 के मुख्य ग्रोथ इंजन हैं।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">पहली बार खरीदारों के लिए कौन से प्लॉट्स सबसे सुरक्षित हैं?</h3>
    <p class="text-slate-600 text-sm">TP1 और TP2 में 30-साल के क्लियर टाइटल और F-फॉर्म वाले इंडिविजुअल कलेक्टर NA प्लॉट्स सबसे सुरक्षित हैं।</p>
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
    console.log(`[✓] Dec 19 Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
