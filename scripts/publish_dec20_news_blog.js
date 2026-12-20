const path = require('path');
const fs = require('fs');
const { Update, sequelize } = require('../models');

const urlsPath = path.join(__dirname, 'uploaded_dec20_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797775480/dholera/images/dholera-news-20dec2026-dcr-avenue-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797775481/dholera/images/dholera-news-20dec2026-villa-construction-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797775482/dholera/images/dholera-news-20dec2026-blueprint-review-fig3.jpg'
};
if (fs.existsSync(urlsPath)) {
  IMAGES = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
}

const blogData = {
  title: 'Dholera News 20 December 2026: FSI, Setbacks & Build Rules',
  seoTitle: 'Dholera News 20 December 2026: FSI, Setbacks & Build Rules',
  focusKeyword: 'dholera news 20 december 2026',
  seoKeywords: 'dholera news 20 december 2026',
  seoDescription: 'Latest Dholera news 20 December 2026: DSIRDA DCR building rules, FSI & ground coverage, residential setback norms & 2027 TP1-TP2 construction guide.',
  slug: 'dholera-news-20-december-2026-fsi-setbacks-build-rules',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 20 december 2026 modern residential duplexes and mixed use avenue in TP1',
  imageTitle: 'Dholera News 20 December 2026: DSIRDA FSI, Setbacks & 2027 Build Rules',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 20 December 2026, Dholera DCR Rules, Dholera FSI Setbacks, DSIRDA Building Approval, TP1 Villa Construction, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-20 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 20 december 2026</strong> architecture and construction briefing explains the exact Development Control Regulations (DCR) governing home and commercial building in Dholera SIR: permissible Floor Space Index (FSI) by road width, mandatory front/side setbacks, maximum ground coverage, and single-window DSIRDA plan sanctioning. As plot owners prepare blueprints to start construction in 2027 for family villas, executive PGs, or mixed-use offices, this <strong>dholera news 20 december 2026</strong> guide gives you practical design math before hiring an architect or contractor.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">📐 Dec 20, 2026 Key Takeaways (DCR, FSI, Setbacks &amp; 2027 Build Rules)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Single-Window DSIRDA Approval:</strong> Collector NA Final Plots inside TP1–TP2 receive transparent digital building-plan clearance via ABCD ICCC rather than multi-department delays.</li>
    <li><strong>Road-Width Linked FSI:</strong> Wider 24m–70m sector and arterial avenues unlock higher commercial/mixed-use FSI than 12m internal residential lanes.</li>
    <li><strong>Mandatory Margin &amp; Parking Norms:</strong> Front setbacks, side margins, rainwater harvesting pits, and dedicated off-street parking are strictly checked before Occupancy Certificate (OC).</li>
    <li><strong>Outside-SIR Sanction Trap:</strong> Unapproved agricultural layouts outside Town Planning boundaries fail DSIRDA building permissions and formal utility connections.</li>
  </ul>
</div>

<h2>Dholera News 20 December 2026: DSIRDA Development Control Regulations</h2>
<p>Every planned smart city relies on uniform zoning and urban design rules so neighborhoods remain airy, sunlit, and congestion-free decades from now. Under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> Development Control Regulations highlighted in our <strong>dholera news 20 december 2026</strong> technical desk, building height, Floor Space Index (FSI), and ground coverage are calibrated to plot size and abutting road width across TP1 and TP2.</p>
<p>For homeowners and small developers, this means you never have to worry about a neighbor blocking your ventilation or encroaching onto the street—every sanctioned layout enforces neat front garden setbacks, boundary-wall lines, and underground utility tie-ins. Check sector road widths on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor utility readiness in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 20 december 2026 modern residential duplexes and mixed use avenue in TP1" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Contemporary residential duplexes with uniform front setbacks, rooftop solar panels, and landscaped medians along a TP1 avenue.</figcaption>
</figure>

<h2>FSI, Ground Coverage &amp; Setback Planning for 2027 Builds</h2>
<p>Before finalizing structural drawings covered in our <strong>dholera news 20 december 2026</strong> construction advisory alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> urban-planning standards, owners should align their floor count and open margins with the target use case:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Project Type (TP1–TP2)</th>
        <th class="border border-slate-300 p-3">Key DCR &amp; Design Focus</th>
        <th class="border border-slate-300 p-3">Essential Pre-Build Check</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Residential Villa / Duplex (150–300 sq. yd)</td>
        <td class="border border-slate-300 p-3">Front garden setback, stilt/open car parking &amp; G+1/G+2 height</td>
        <td class="border border-slate-300 p-3">Verify plot dimensions on F-Form &amp; 12m/18m road alignment</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Executive PG / 2BHK Apartments (300–500 sq. yd)</td>
        <td class="border border-slate-300 p-3">Fire-safety stair width, multi-vehicle parking &amp; solar net-metering</td>
        <td class="border border-slate-300 p-3">Confirm permissible residential/mixed-use FSI on 18m–24m roads</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Commercial / Office Boulevard (500+ sq. yd)</td>
        <td class="border border-slate-300 p-3">High-FSI vertical buildability, visitor parking &amp; fire NOC</td>
        <td class="border border-slate-300 p-3">Obtain official DSIRDA Zoning Certificate for 55m–70m corridors</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Notice why Collector NA Final Plots inside TP1 and TP2 command far stronger construction financing from nationalized banks: banks disburse home-construction loans in stages only when the borrower holds an official DSIRDA building permission and verified architectural drawings matching DCR margins. Equally important, building in compliance with coastal soil-bearing tests and raising your ground-floor plinth safely above the finished TP road crown protects your structure during heavy monsoons and guarantees smooth Occupancy Certificate (OC) clearance upon completion. Whether you are constructing a self-use family villa, an executive co-living PG, or an income-generating rental apartment inside TP1 or TP2, disciplined DCR compliance preserves long-term resale value, prevents costly municipal demolition or regularization notices, ensures seamless fire-safety approval, and keeps your asset 100% bank-fundable for future buyers.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Modern two story concrete villa under construction on demarcated plot in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Two-story reinforced-concrete villa under active construction on a demarcated plot with paved road frontage and flush utility covers.</figcaption>
</figure>

<h2>Pre-Construction Blueprint &amp; Cost Checklist for Plot Owners</h2>
<p>If you plan to break ground in 2027, today's <strong>dholera news 20 december 2026</strong> blueprint checklist will save both time and rework: first, commission a physical contour and boundary survey matching your DSIRDA F-Form pillars before drafting floor plans; second, instruct a licensed architect familiar with Gujarat CGDCR and DSIRDA DCR norms to maximize usable carpet area while preserving legal setbacks, rainwater harvesting recharge pits, and rooftop solar structural provisions; third, secure formal water and temporary construction power connections directly from the sector's underground feeder chambers rather than relying on irregular tankers; and fourth, budget a realistic 10% contingency reserve alongside contractor milestone schedules so your home or rental building reaches Occupancy Certificate (OC) smoothly. Explore our <a href="/investment-guide">Dholera Investment Guide</a> for build-ready planning benchmarks and browse sanctioned plots in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Indian architect and homeowner reviewing floor plan blueprints and tablet in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Architect and homeowner reviewing floor-plan blueprints, setback margins, and 3D elevation on a tablet before DSIRDA submission.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Build-Ready TP1–TP2 Plot Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want build-ready Collector NA Final Plots in TP1 or TP2 with verified road widths, F-Forms, and DSIRDA zoning clarity for 2027 construction? Call or WhatsApp founder Naresh Gohel for verified plot sheets and a free site visit.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2020%20December%202026%20FSI,%20Setbacks%20%26%20Build%20Rules%20guide%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 20 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Who approves building plans inside Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Building permissions inside Dholera SIR are processed through DSIRDA's single-window digital system under Development Control Regulations (DCR) for sanctioned Town Planning Final Plots.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What determines permissible FSI on a Dholera plot?</h3>
    <p class="text-slate-600 text-sm">Permissible Floor Space Index (FSI) depends on your plot's DSIRDA land-use zone (Residential, Mixed-Use, City Centre, or Industrial) and the width of the abutting TP road.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can I build a G+1 or G+2 home immediately on a TP1 Collector NA plot?</h3>
    <p class="text-slate-600 text-sm">Yes. Once you hold a registered Sale Deed, updated 7/12 extract, and DSIRDA plan sanction on a TP1 or TP2 Collector NA Final Plot, you can begin construction immediately.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why are rainwater harvesting and solar provisions important in Dholera builds?</h3>
    <p class="text-slate-600 text-sm">Incorporating rainwater recharge pits, dedicated parking, and rooftop solar readiness meets smart-city sustainability standards and lowers ongoing utility bills for residents and tenants.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I verify road width and zoning before buying a build-ready plot?</h3>
    <p class="text-slate-600 text-sm">Call or WhatsApp Naresh Gohel at +91 82004 48270 to review the official DSIRDA Zoning Certificate, F-Form, and physical road frontage during a guided site visit.</p>
  </div>
</div>`,
  title_gu: 'ધોલેરા સમાચાર 20 ડિસેમ્બર 2026: FSI, સેટબેક અને બાંધકામ નિયમો',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 20 ડિસેમ્બર 2026:</strong> ધોલેરા SIR ના TP1 અને TP2 માં ઘર, વિલા કે કોમર્શિયલ બિલ્ડિંગ બનાવતાં પહેલાં DSIRDA ના DCR નિયમો, રોડની પહોળાઈ મુજબ FSI, ફ્રન્ટ-સાઇડ સેટબેક અને સિંગલ-વિન્ડો પ્લાન મંજૂરી સમજવી અત્યંત જરૂરી છે.</p>

<h2>20 ડિસેમ્બર 2026 ના મુખ્ય મુદ્દાઓ</h2>
<ul>
  <li><strong>સિંગલ-વિન્ડો DSIRDA મંજૂરી:</strong> કલેક્ટર NA ફાઇનલ પ્લોટ્સ પર ડિજિટલ પ્રક્રિયાથી ઝડપી બાંધકામ પરવાનગી મળે છે (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>).</li>
  <li><strong>રોડ-આધારિત FSI અને સેટબેક:</strong> 24m–70m મુખ્ય રોડ પર વધુ FSI, ફ્રન્ટ ગાર્ડન સેટબેક, પાર્કિંગ અને રેઈનવોટર હાર્વેસ્ટિંગ ફરજિયાત હોય છે.</li>
</ul>

<p>વધુ વિગતો માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">2027 માં બાંધકામ માટે તૈયાર TP1–TP2 કલેક્ટર NA પ્લોટ્સ અને ઝોનિંગ સર્ટિફિકેટ માટે આજે જ સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%2020%20ડિસેમ્બર%202026%20FSI,%20સેટબેક%20અને%20TP1-TP2%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">ધોલેરા SIR માં બિલ્ડિંગ પ્લાન મંજૂરી કોણ આપે છે?</h3>
    <p class="text-slate-600 text-sm">DSIRDA દ્વારા DCR નિયમો મુજબ સિંગલ-વિન્ડો ડિજિટલ સિસ્ટમથી બિલ્ડિંગ પ્લાન મંજૂર કરવામાં આવે છે.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">શું TP1 કલેક્ટર NA પ્લોટ પર તરત જ બાંધકામ શરૂ કરી શકાય?</h3>
    <p class="text-slate-600 text-sm">હા, રજિસ્ટર્ડ દસ્તાવેજ, અપડેટેડ 7/12 અને DSIRDA પ્લાન મંજૂરી બાદ તરત જ બાંધકામ શરૂ કરી શકાય છે.</p>
  </div>
</div>`,
  title_hi: 'धोलेरा न्यूज़ 20 दिसंबर 2026: FSI, सेटबैक और निर्माण नियम',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 20 दिसंबर 2026:</strong> धोलेरा SIR के TP1 और TP2 में घर, विला या कमर्शियल बिल्डिंग बनाने से पहले DSIRDA के DCR नियम, सड़क की चौड़ाई के अनुसार FSI, फ्रंट-साइड सेटबैक और सिंगल-विंडो प्लान मंजूरी समझना बेहद जरूरी है।</p>

<h2>20 दिसंबर 2026 की प्रमुख बातें</h2>
<ul>
  <li><strong>सिंगल-विंडो DSIRDA मंजूरी:</strong> कलेक्टर NA फाइनल प्लॉट्स पर डिजिटल प्रक्रिया से तेज बिल्डिंग प्लान अप्रूवल मिलता है (<a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a>)।</li>
  <li><strong>सड़क आधारित FSI व सेटबैक:</strong> 24m–70m मुख्य सड़कों पर अधिक FSI, फ्रंट सेटबैक, पार्किंग और रेनवॉटर हार्वेस्टिंग अनिवार्य हैं।</li>
</ul>

<p>अधिक जानकारी के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">2027 में निर्माण के लिए तैयार TP1–TP2 कलेक्टर NA प्लॉट्स और जोनिंग सर्टिफिकेट के लिए आज ही कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%2020%20दिसंबर%202026%20FSI,%20सेटबैक%20और%20TP1-TP2%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">धोलेरा SIR में बिल्डिंग प्लान की मंजूरी कौन देता है?</h3>
    <p class="text-slate-600 text-sm">DSIRDA द्वारा DCR नियमों के तहत सिंगल-विंडो डिजिटल सिस्टम से बिल्डिंग प्लान स्वीकृत किए जाते हैं।</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">क्या TP1 कलेक्टर NA प्लॉट पर तुरंत निर्माण शुरू किया जा सकता है?</h3>
    <p class="text-slate-600 text-sm">हां, रजिस्टर्ड सेल डीड, अपडेटेड 7/12 और DSIRDA प्लान मंजूरी के बाद तुरंत निर्माण शुरू किया जा सकता है।</p>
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
    console.log(`[✓] Dec 20 Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

publish();
