const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec17_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797683244/dholera/images/dholera-news-17dec2026-coliving-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797683245/dholera/images/dholera-news-17dec2026-2bhk-interior-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797683246/dholera/images/dholera-news-17dec2026-workforce-tenants-fig3.jpg'
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
}

const blogData = {
  title: 'Dholera News 17 December 2026: Rental Yield, PGs & Housing',
  seoTitle: 'Dholera News 17 December 2026: Rental Yield, PGs & Housing',
  focusKeyword: 'dholera news 17 december 2026',
  seoKeywords: 'dholera news 17 december 2026',
  seoDescription: 'Latest Dholera news 17 December 2026: semiconductor workforce housing, executive PG rental yields, 2BHK build math & TP1-TP2 Collector NA plot guide.',
  slug: 'dholera-news-17-december-2026-rental-yield-pgs-housing',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 17 december 2026 executive co living residential complex in TP1',
  imageTitle: 'Dholera News 17 December 2026: Workforce Housing, Executive PGs & Rental Yield',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 17 December 2026, Dholera Rental Yield, Dholera PG Co Living, Semiconductor Workforce Housing, 2BHK Construction Dholera, TP1 TP2 Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-17 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 17 december 2026</strong> income-investing report examines how Dholera SIR's growing semiconductor, solar, hospital, and aviation workforce is creating a powerful rental-housing market inside TP1 and TP2. Rather than relying solely on passive land appreciation, forward-looking plot owners are evaluating executive co-living PGs, furnished 2BHK apartments, and corporate staff quarters to generate recurring monthly cash flow. This <strong>dholera news 17 december 2026</strong> guide breaks down construction math, tenant profiles, and plot selection for rental yields entering 2027.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🏢 Dec 17, 2026 Key Takeaways (Rental Yield, Co-Living PGs &amp; 2BHK Math)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>High-Skill Tenant Pipeline:</strong> Semiconductor fab engineers, EPC managers, hospital doctors, and aviation consultants prefer furnished accommodation inside TP1–TP2 over commuting from Bhavnagar or Ahmedabad.</li>
    <li><strong>Executive PG &amp; Co-Living Edge:</strong> Multi-room G+2 or G+3 layouts on 250–500 sq. yard Collector NA plots maximize per-bed monthly rental yield.</li>
    <li><strong>Plug-and-Play Utilities Cut Capex:</strong> Ready water, 11kV power, and paved roads in TP1–TP2 eliminate borewell and approach-road costs during construction.</li>
    <li><strong>Dual Return Engine:</strong> Holding income-producing real estate lets you earn steady corporate rent while underlying land values appreciate through 2027–2030.</li>
  </ul>
</div>

<h2>Dholera News 17 December 2026: Workforce Influx &amp; Housing Gap</h2>
<p>Every major industrial township in Gujarat—from Sanand to Dahej—experienced an acute shortage of quality executive housing during its initial factory ramp-up. As tracked in our <strong>dholera news 17 december 2026</strong> demand study under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> planning, Dholera SIR is entering that exact phase as Tata Electronics' semiconductor ecosystem, the 200-bed Activation Area hospital, and airport operations bring thousands of white-collar specialists on-site.</p>
<p>Today, many visiting engineers stay in Ahmedabad and commute 45 minutes via the expressway, or rent scattered units in nearby towns. Furnished, gated-style executive apartments and managed PG residences right inside TP1 and TP2 immediately capture corporate lease agreements from companies seeking reliable accommodation near work.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 17 december 2026 executive co living residential complex in TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern 4-story executive residential and co-living complex concept suited for Dholera SIR TP1–TP2.</figcaption>
</figure>

<h2>Executive 2BHK vs Co-Living PG Economics in TP1 &amp; TP2</h2>
<p>Understanding which rental format fits your budget is central to <strong>dholera news 17 december 2026</strong> advisory planning reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> urban-housing growth trends. Compare the three most practical build strategies on sanctioned Collector NA Final Plots:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Rental Format</th>
        <th class="border border-slate-300 p-3">Ideal Plot Size (TP1–TP2)</th>
        <th class="border border-slate-300 p-3">Target Tenant Segment</th>
        <th class="border border-slate-300 p-3">Key Advantage</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Twin 2BHK / Duplex Units</td>
        <td class="border border-slate-300 p-3">200–300 Sq. Yards</td>
        <td class="border border-slate-300 p-3">Plant managers, doctors &amp; married engineers</td>
        <td class="border border-slate-300 p-3">Longer 2–3 year family leases &amp; low turnover</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Managed Co-Living / Executive PG</td>
        <td class="border border-slate-300 p-3">300–500 Sq. Yards</td>
        <td class="border border-slate-300 p-3">Single tech specialists, EPC teams &amp; trainees</td>
        <td class="border border-slate-300 p-3">Highest gross yield per sq. ft via per-bed pricing</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Corporate Guest House</td>
        <td class="border border-slate-300 p-3">500+ Sq. Yards (Corner / Main Road)</td>
        <td class="border border-slate-300 p-3">Semiconductor &amp; aviation vendor companies</td>
        <td class="border border-slate-300 p-3">Single-tenant B2B lease with institutional security</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Explore exact residential and mixed-use zones on our <a href="/tp-maps">Dholera TP Maps directory</a> and track civic amenities in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Sunlit modern furnished 2BHK executive apartment living room in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Furnished 2BHK executive apartment interior designed for corporate leasing inside Dholera SIR.</figcaption>
</figure>

<h2>Plot Selection Rules Before Building Rental Assets</h2>
<p>Before constructing rental housing covered in today's <strong>dholera news 17 december 2026</strong> playbook, make sure your underlying land passes four strict criteria: first, buy exclusively inside TP1 or TP2 with verified Collector NA conversion and a clear DSIRDA Final Plot number so building-plan sanctioning proceeds smoothly; second, prioritize plots within 10–15 minutes of the ABCD Hub, 200-bed hospital, and expressway interchanges where tenant commute times stay minimal; third, confirm 12m to 24m paved road frontage and active underground utility chambers to keep construction logistics hassle-free; and fourth, structure your budget carefully so you retain comfortable working capital for furnishing, Wi-Fi, and solar rooftop net-metering—features corporate tenants willingly pay a monthly premium for. In addition, run a realistic conservative yield model factoring 10 to 11 months of annual occupancy, basic property maintenance, and local municipal taxes so your net cash-flow projection remains rock-solid even before full industrial commissioning. Combining steady corporate rent with TP1–TP2 land appreciation creates a resilient dual-return portfolio entering 2027, giving NRIs and domestic landlords both monthly cash yield, strong inflation protection, higher resale appeal to income-focused buyers, predictable corporate lease renewals, easier bank financing on rent-producing property, and long-term capital growth inside Dholera's core Activation Area without the maintenance headaches of unserviced outer-zone layouts. Always confirm DSIRDA Final Plot numbers, Collector NA orders, municipal setback rules, permissible FSI limits, vehicle parking norms, and updated 7/12 revenue records with an advisor before starting architectural drawings, contractor agreements, or civil construction inside TP1 and TP2. Review our <a href="/investment-guide">Dholera Investment Guide</a> and browse construction-ready plots in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Young Indian engineers walking along landscaped smart city residential avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Young engineers and tech professionals walking along a landscaped smart-city residential avenue.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Rental-Ready TP1–TP2 Plot Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Looking for 250–500 sq. yard Collector NA Final Plots in TP1 or TP2 ideal for executive 2BHKs, co-living PGs, or corporate guest houses? Call or WhatsApp founder Naresh Gohel for verified plot sheets and a complimentary site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2017%20December%202026%20Rental%20Yield,%20PGs%20%26%20Housing%20guide%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 17 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is there real rental housing demand in Dholera SIR entering 2027?</h3>
    <p class="text-slate-600 text-sm">Yes. Semiconductor vendor teams, solar EPC engineers, hospital staff, and airport contractors are driving steady demand for furnished 2BHK units and executive PGs inside TP1 and TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which plot size works best for building a PG or co-living building in Dholera?</h3>
    <p class="text-slate-600 text-sm">A 300 to 500 sq. yard Collector NA Final Plot inside TP1 or TP2 allows multi-room executive PG layouts with comfortable parking and strong per-bed rental yield.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Are TP1–TP2 plots ready for immediate residential construction?</h3>
    <p class="text-slate-600 text-sm">Yes. Sanctioned TP1 and TP2 Collector NA Final Plots have paved roads, water, and underground power feeders, enabling single-window DSIRDA building-plan approval.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What features help landlords secure corporate B2B leases in Dholera?</h3>
    <p class="text-slate-600 text-sm">Proximity to the ABCD Hub and expressway interchanges, furnished rooms, high-speed fiber broadband, power backup/rooftop solar, and dedicated parking attract corporate leases.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I shortlist rental-grade TP1–TP2 plots with clear titles?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 for verified Collector NA plot inventory, F-Form layouts, and a complimentary site visit from Ahmedabad.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 17 ડિસેમ્બર 2026: રેન્ટલ યીલ્ડ, PG અને એક્ઝિક્યુટિવ હાઉસિંગ',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 17 ડિસેમ્બર 2026:</strong> ધોલેરા SIR માં સેમિકન્ડક્ટર, સોલાર, હોસ્પિટલ અને એરપોર્ટ વર્કફોર્સ વધવાથી TP1–TP2 માં ફર્નિશ્ડ 2BHK અને એક્ઝિક્યુટિવ PG કો-લિવિંગ દ્વારા નિયમિત ભાડાની આવક કેવી રીતે મેળવી શકાય તે અહીં સમજાવ્યું છે.</p>

<h2>17 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>વર્કફોર્સ હાઉસિંગ માંગ:</strong> એન્જિનિયરો અને ડોક્ટરો માટે એક્ટિવેશન એરિયા નજીક રહેઠાણની મોટી જરૂરિયાત ઊભી થઈ રહી છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>250–500 ચો.વાર પ્લોટ્સ:</strong> TP1–TP2 કલેક્ટર NA પ્લોટ્સ પર ટ્વિન 2BHK કે એક્ઝિક્યુટિવ PG બનાવવાથી ભાડું અને જમીન બંનેનો લાભ મળે છે.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">રેન્ટલ હાઉસિંગ અને PG માટે યોગ્ય TP1–TP2 કલેક્ટર NA પ્લોટ્સ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2017%20ડિસેમ્બર%202026%20રેન્ટલ%20યીલ્ડ,%20PG%20અને%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરામાં PG કે કો-લિવિંગ માટે કઈ પ્લોટ સાઇઝ શ્રેષ્ઠ છે?</h3>
    <p class="text-slate-600 text-sm">TP1 કે TP2 માં 300 થી 500 ચોરસ વારનો કલેક્ટર NA ફાઇનલ પ્લોટ મલ્ટી-રૂમ PG માટે શ્રેષ્ઠ રહે છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">શું TP1–TP2 પ્લોટ્સ તાત્કાલિક બાંધકામ માટે તૈયાર છે?</h3>
    <p class="text-slate-600 text-sm">હા, રસ્તા, પાણી અને વીજળી તૈયાર હોવાથી સિંગલ-વિન્ડો DSIRDA મંજૂરીથી બાંધકામ શરૂ કરી શકાય છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 17 दिसंबर 2026: रेंटल यील्ड, PG व एग्जीक्यूटिव हाउसिंग',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 17 दिसंबर 2026:</strong> धोलेरा SIR में सेमीकंडक्टर, सोलर, अस्पताल और एयरपोर्ट वर्कफोर्स बढ़ने से TP1–TP2 में फर्निश्ड 2BHK और एग्जीक्यूटिव PG को-लिविंग से नियमित मासिक किराये की आय कैसे प्राप्त करें, इस रिपोर्ट में जानें।</p>

<h2>17 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>वर्कफोर्स हाउसिंग डिमांड:</strong> इंजीनियरों और डॉक्टरों के लिए एक्टिवेशन एरिया के पास आवास की मांग तेजी से बढ़ रही है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>250–500 वर्ग गज प्लॉट्स:</strong> TP1–TP2 कलेक्टर NA प्लॉट्स पर ट्विन 2BHK या एग्जीक्यूटिव PG बनाने से किराया व प्रॉपर्टी ग्रोथ दोनों का लाभ मिलता है।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">रेंटल हाउसिंग और PG के लिए उपयुक्त TP1–TP2 कलेक्टर NA प्लॉट्स के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2017%20दिसंबर%202026%20रेंटल%20यील्ड,%20PG%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा में PG या को-लिविंग के लिए कौन सा प्लॉट साइज बेस्ट है?</h3>
    <p class="text-slate-600 text-sm">TP1 या TP2 में 300 से 500 वर्ग गज का कलेक्टर NA फाइनल प्लॉट मल्टी-रूम एग्जीक्यूटिव PG के लिए सबसे उपयुक्त है।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">क्या TP1–TP2 प्लॉट्स तुरंत निर्माण के लिए तैयार हैं?</h3>
    <p class="text-slate-600 text-sm">हां, सड़कें, पानी और बिजली तैयार होने से सिंगल-विंडो DSIRDA मंजूरी के साथ निर्माण शुरू किया जा सकता है।</p>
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
    console.log(`[✓] Dec 17 Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
