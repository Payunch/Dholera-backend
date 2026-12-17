const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

// Load uploaded Cloudinary URLs
const urlsPath = path.join(__dirname, 'uploaded_dec18_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797497771/dholera/images/dholera-news-dec14-18-2026-smart-corridor-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797497772/dholera/images/dholera-news-dec14-18-2026-tax-repatriation-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797497774/dholera/images/dholera-news-dec14-18-2026-tp1-residence-fig3.jpg'
};

if (fs.existsSync(urlsPath)) {
  try {
    IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
    console.log('[Images] Loaded Cloudinary URLs from uploaded_dec18_image_urls.json');
  } catch (e) {
    console.warn('[Images] Could not parse uploaded_dec18_image_urls.json, using defaults');
  }
}

const blogData = {
  title: 'Dholera News December 2026: Dec 14-18 Tax, NRI & 2027 Surge',
  seoTitle: 'Dholera News December 2026: Dec 14-18 Tax, NRI & 2027 Surge',
  focusKeyword: 'dholera news december 2026',
  seoKeywords: 'dholera news december 2026',
  seoDescription: 'Latest Dholera news December 2026 (Dec 14-18): Section 54F tax & 194-IA TDS rules, NRI Form 15CA repatriation, 2027 catalysts & TP1-TP2 Collector NA guide.',
  slug: 'dholera-news-december-2026-dec-14-18-tax-nri-2027-surge',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news december 2026 integrated smart city urban corridor expressway and solar hubs',
  imageTitle: 'Dholera News December 2026 (Dec 14–18): Tax Strategy, NRI Repatriation & 2027 Surge',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News December 2026, Dholera 14 18 December, Section 54F Dholera, NRI Repatriation Dholera, Form 15CA 15CB Property, TP1 TP2 Collector NA',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-17 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">This mid-month <strong>dholera news december 2026</strong> intelligence digest—covering key developments from December 14 through December 18—focuses on the financial, tax, and repatriation rules shaping year-end closings in Dholera SIR. Alongside accelerating ground activity across the 45-minute Ahmedabad–Dholera Expressway, Navagam Airport, and Tata Electronics' semiconductor ecosystem, domestic investors are structuring Section 54F capital-gains reinvestments and Section 194-IA TDS compliance, while NRIs are locking in clean NRE/NRO repatriation trails. Use this <strong>dholera news december 2026</strong> briefing to close December deals cleanly ahead of 2027.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">💼 Dec 14–18, 2026 Key Takeaways (Tax, NRI Repatriation &amp; 2027 Surge)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Section 54F Plot-Plus-Home Strategy:</strong> Investors booking long-term capital gains from equity or older real estate can evaluate constructing a residential house on a TP1–TP2 Collector NA plot within statutory timelines.</li>
    <li><strong>1% TDS Under Section 194-IA:</strong> Resident buyers purchasing plots at or above ₹50 lakh must deduct and deposit 1% TDS via Form 26QB—never overlook this before Sub-Registrar Dastavej.</li>
    <li><strong>NRI Repatriation Trail (Form 15CA/15CB):</strong> Funding your Dholera plot through NRE or NRO accounts preserves clean FEMA repatriation pathways (up to USD 1M/FY for NRO sales).</li>
    <li><strong>Dec 14–18 Ground Momentum:</strong> Activation Area utilities, 200-bed hospital progress, and airport licensing readiness keep TP1–TP2 demand resilient entering 2027.</li>
  </ul>
</div>

<h2>Dholera News December 2026 (Dec 14–18): Year-End Activation Surge</h2>
<p>Across December 14 to December 18 field reviews in our <strong>dholera news december 2026</strong> desk, buyer activity inside <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>'s Phase 1 Activation Area remains concentrated around clear-title Collector NA Final Plots in TP1 and TP2. With the operational 109-km Ahmedabad–Dholera Expressway delivering 45-minute connectivity and the 200-bed multi-specialty hospital approaching completion, family and corporate buyers are locking in plots before Q1 2027 commercial catalysts.</p>
<p>Importantly, serious investors are moving beyond surface-level price quotes to evaluate post-tax net returns. Understanding how capital gains exemptions, TDS deductions, and NRI banking trails work directly protects your realized profit when you build or resell inside Dholera SIR. Check exact sector layouts on our <a href="/tp-maps">Dholera TP Maps directory</a> and follow live construction milestones in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news december 2026 integrated smart city urban corridor expressway and solar hubs" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Integrated smart-city urban corridor featuring 6-lane expressway ramps, commercial hubs, and solar-equipped campuses in Dholera SIR.</figcaption>
</figure>

<h2>Section 54F Capital Gains, 194-IA TDS &amp; NRI Repatriation Rules</h2>
<p>One of the most valuable insights shared in our <strong>dholera news december 2026</strong> tax-planning sessions alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> investor facilitation norms is getting banking and tax documentation right from day one. Whether you are a domestic buyer or an NRI, follow this compliance matrix:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Tax / Banking Rule</th>
        <th class="border border-slate-300 p-3">Applicability in Dholera</th>
        <th class="border border-slate-300 p-3">Why It Matters at Purchase &amp; Exit</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Section 54 / 54F Reinvestment</td>
        <td class="border border-slate-300 p-3">Applies when constructing a residential house on an NA plot within 3 years of asset sale</td>
        <td class="border border-slate-300 p-3">Note: Buying a vacant plot alone without house construction does not qualify under 54F</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Section 194-IA (1% TDS)</td>
        <td class="border border-slate-300 p-3">Mandatory on property consideration or stamp duty value ≥ ₹50 lakh (resident seller)</td>
        <td class="border border-slate-300 p-3">File Form 26QB &amp; issue Form 16B to avoid Income Tax interest &amp; late fees</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">NRI Purchase TDS (Section 195)</td>
        <td class="border border-slate-300 p-3">Applies when buying a resale plot from an NRI seller (higher withholding or Form 13 lower-TDS certificate)</td>
        <td class="border border-slate-300 p-3">Prevents heavy tax notices on the buyer after Sub-Registrar registration</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">NRI Repatriation (Form 15CA/15CB)</td>
        <td class="border border-slate-300 p-3">NRE-funded principal/gains or up to USD 1M/FY from NRO with CA certification</td>
        <td class="border border-slate-300 p-3">Guarantees smooth overseas wire transfer when you exit in 3–5 years</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Consulting your Chartered Accountant before signing a Sale Deed ensures your payment trail—whether RTGS from a resident savings account or inward remittance via NRE/NRO—aligns seamlessly with Income Tax, banking KYC, and FEMA repatriation norms.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Indian tax advisor and property investor reviewing Dholera deed and Section 54F compliance" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Property investor and tax advisor reviewing Section 54F timelines, Form 26QB TDS compliance, and NRI repatriation trails.</figcaption>
</figure>

<h2>Plot-Plus-Construction Playbook in TP1 &amp; TP2 for 2027</h2>
<p>For investors exploring Section 54F reinvestment or rental-income generation highlighted in this <strong>dholera news december 2026</strong> report, buying a verified Collector NA Final Plot inside TP1 or TP2 and building a modern two-story home or executive duplex unlocks dual benefits: immediate compliance for residential house construction exemptions alongside strong rental demand from semiconductor, aviation, and hospital professionals arriving in 2027. Because TP1 and TP2 already feature underground water, 11kV/33kV power, and paved sector roads, securing DSIRDA building-plan approval is straightforward compared to unserviced outer zones. Explore our <a href="/investment-guide">Dholera Investment Guide</a> for construction-cost benchmarks and inspect ready-to-register layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Newly built contemporary two story solar family home in Dholera SIR TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Contemporary two-story solar-equipped residence built on a paved Collector NA Final Plot inside Dholera SIR TP1.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Year-End Tax, NRI &amp; Plot Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Closing a Dholera investment between Dec 14–18 or planning a 2027 TP1–TP2 acquisition with clean banking, TDS, and Collector NA paperwork? Call or WhatsApp founder Naresh Gohel for verified plot sheets and a complimentary site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%20Dec%2014-18,%202026%20Tax,%20NRI%20%26%202027%20Surge%20digest%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Does buying a vacant Dholera plot qualify for Section 54F capital gains exemption?</h3>
    <p class="text-slate-600 text-sm">No. Under Section 54F, you must construct a residential house on the plot within 3 years of the original asset sale (subject to Income Tax rules and CA verification) to claim exemption.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">When is 1% TDS under Section 194-IA mandatory for Dholera plots?</h3>
    <p class="text-slate-600 text-sm">Whenever the sale consideration or stamp duty value of a non-agricultural plot bought from a resident seller is ₹50 lakh or more, the buyer must deduct 1% TDS and file Form 26QB.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can NRIs repatriate sale proceeds after selling a Dholera plot?</h3>
    <p class="text-slate-600 text-sm">Yes. NRIs can repatriate proceeds up to USD 1 million per financial year from NRO accounts (with Form 15CA and CA-certified Form 15CB) or full eligible amounts if originally funded via NRE.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How easy is house construction in Dholera TP1 and TP2?</h3>
    <p class="text-slate-600 text-sm">TP1 and TP2 Collector NA Final Plots have pre-laid paved roads, water, and power feeders, enabling streamlined single-window DSIRDA building-plan approval for residential homes and duplexes.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I schedule a site visit and get verified TP1–TP2 plot rates?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 for transparent plot inventory, Collector NA documentation, and a complimentary guided site visit from Ahmedabad.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 14–18 ડિસેમ્બર 2026: ટેક્સ નિયમો, NRI રિપેટ્રિએશન અને 2027 પ્લાન',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 14–18 ડિસેમ્બર 2026:</strong> વર્ષના અંતે ધોલેરા SIR ના TP1 અને TP2 માં રોકાણ કરતી વખતે સેક્શન 54F કેપિટલ ગેઇન્સ ટેક્સ, ₹50 લાખથી વધુની ખરીદી પર 1% TDS (સેક્શન 194-IA) અને NRI માટે NRE/NRO રિપેટ્રિએશન (ફોર્મ 15CA/15CB) નિયમો સમજવા અત્યંત જરૂરી છે.</p>

<h2>14–18 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>સેક્શન 54F અને ઘર બાંધકામ:</strong> માત્ર ખાલી પ્લોટ પર નહીં, પરંતુ TP1–TP2 કલેક્ટર NA પ્લોટ પર 3 વર્ષમાં રહેણાંક ઘર બનાવવાથી સેક્શન 54F નો લાભ મળી શકે છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>1% TDS (ફોર્મ 26QB):</strong> ₹50 લાખ કે તેથી વધુના દસ્તાવેજ પર 1% TDS જમા કરાવવો ફરજિયાત છે.</li>
  <li><strong>NRI રિપેટ્રિએશન:</strong> NRE/NRO ખાતા દ્વારા પેમેન્ટ કરવાથી ભવિષ્યમાં વેચાણની રકમ વિદેશ મોકલવી સરળ રહે છે.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">2027 પહેલાં ક્લિયર-ટાઇટલ TP1–TP2 કલેક્ટર NA પ્લોટ્સ અને NRE/NRO/TDS માર્ગદર્શન માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2014-18%20ડિસેમ્બર%202026%20ધોલેરા%20ટેક્સ,%20NRI%20અને%20TP1-TP2%20પ્લોટ%20રેટ્સ%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">શું ₹50 લાખથી વધુના પ્લોટ પર 1% TDS કાપવો જરૂરી છે?</h3>
    <p class="text-slate-600 text-sm">હા, સેક્શન 194-IA હેઠળ ₹50 લાખ કે તેથી વધુના વ્યવહારમાં 1% TDS કાપીને ફોર્મ 26QB ભરવું ફરજિયાત છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">NRI ધોલેરા પ્લોટના વેચાણના પૈસા વિદેશ કેવી રીતે મોકલી શકે?</h3>
    <p class="text-slate-600 text-sm">NRE ખાતા દ્વારા અથવા NRO ખાતામાંથી CA ના ફોર્મ 15CB અને ફોર્મ 15CA સાથે વાર્ષિક USD 1 મિલિયન સુધી રિપેટ્રિએટ કરી શકાય છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 14–18 दिसंबर 2026: टैक्स नियम, NRI रिपैट्रिएशन व 2027 प्लान',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 14–18 दिसंबर 2026:</strong> साल के अंत में धोलेरा SIR के TP1 और TP2 में निवेश करते समय सेक्शन 54F कैपिटल गेन्स टैक्स, ₹50 लाख से अधिक के प्लॉट पर 1% TDS (सेक्शन 194-IA) और NRI के लिए NRE/NRO रिपैट्रिएशन (फॉर्म 15CA/15CB) नियम समझना बेहद जरूरी है।</p>

<h2>14–18 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>सेक्शन 54F व मकान निर्माण:</strong> केवल खाली प्लॉट नहीं, बल्कि TP1–TP2 कलेक्टर NA प्लॉट पर 3 साल में घर बनाने पर सेक्शन 54F का लाभ लिया जा सकता है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>1% TDS (फॉर्म 26QB):</strong> ₹50 लाख या उससे अधिक की प्रॉपर्टी खरीद पर 1% TDS जमा करना अनिवार्य है।</li>
  <li><strong>NRI रिपैट्रिएशन:</strong> NRE/NRO खाते से भुगतान करने पर भविष्य में बिक्री की राशि विदेश भेजना आसान रहता है।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">2027 से पहले क्लियर-टाइटल TP1–TP2 कलेक्टर NA प्लॉट्स और NRE/NRO/TDS मार्गदर्शन के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2014-18%20दिसंबर%202026%20धोलेरा%20टैक्स,%20NRI%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">क्या ₹50 लाख से अधिक के प्लॉट पर 1% TDS काटना जरूरी है?</h3>
    <p class="text-slate-600 text-sm">हां, सेक्शन 194-IA के तहत ₹50 लाख या उससे अधिक के सौदे पर 1% TDS काटकर फॉर्म 26QB भरना अनिवार्य है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">NRI धोलेरा प्लॉट बेचने के बाद पैसा विदेश कैसे भेज सकते हैं?</h3>
    <p class="text-slate-600 text-sm">NRE खाते से या NRO खाते से CA के फॉर्म 15CB और फॉर्म 15CA द्वारा प्रति वित्त वर्ष USD 1 मिलियन तक रिपैट्रिएट किया जा सकता है।</p>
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
    console.log(`\n[SUCCESS] December 14-18, 2026 Blog (EN + GU + HI) is Live!`);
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
