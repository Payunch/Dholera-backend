const path = require('path');
const fs = require('fs');
const { evaluateBlogSeo } = require('../services/blogSeoScorer');

const urlsPath = path.join(__dirname, 'uploaded_dec30_image_urls.json');
const fallbackUrlsPath = path.join(__dirname, 'uploaded_dec28_image_urls.json');
let IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117725/dholera/images/dholera-news-1dec2026-tata-fab-tp2-cover.jpg',
  airport: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117727/dholera/images/dholera-news-1dec2026-expressway-interchange-fig2.jpg',
  visit: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798347569/dholera/images/dholera-news-27dec2026-family-visit-fig3.jpg',
};
for (const candidate of [urlsPath, fallbackUrlsPath]) {
  if (fs.existsSync(candidate)) {
    try {
      IMAGES = { ...IMAGES, ...JSON.parse(fs.readFileSync(candidate, 'utf8')) };
      break;
    } catch (e) {
      // Keep default verified Cloudinary URLs
    }
  }
}

const blogData = {
  title: 'Dholera SIR Residential Plots Price 2026: TP1–TP6 Rates & Buyer Guide',
  seoTitle: 'Dholera SIR Residential Plots Price 2026: TP1–TP6 Rates',
  focusKeyword: 'dholera sir residential plots price 2026',
  seoKeywords: 'dholera sir residential plots price 2026',
  seoDescription: 'Updated dholera sir residential plots price 2026 guide: TP1 to TP6 Collector NA plot rates, e-Dhara 7/12 & Form F legal checklist, and buyer site visit.',
  slug: 'dholera-sir-residential-plots-price-2026-tp1-tp6-guide',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera SIR residential plots price 2026 TP1 and TP2 Collector NA smart city layout',
  imageTitle: 'Dholera SIR Residential Plots Price 2026: TP1–TP6 Rates & Buyer Guide',
  category: 'Investment',
  author: 'Naresh Gohel',
  tags: 'Dholera SIR Residential Plots Price 2026, Dholera TP1 NA Plots, Dholera Form F Allotment, Collector NA Plots Dholera, Dholera Land Buyer Guide, 7/12 Legal Check Dholera',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-30 08:30:00.000 +00:00',
  lang: 'en',
  content: `
<div class="bg-slate-50 border-l-4 border-orange-500 p-5 rounded-r-xl my-6">
  <h2 class="text-xl font-bold text-slate-900 mt-0 mb-2">Executive Summary: Dholera SIR Residential Plots Price 2026</h2>
  <p class="text-slate-700 mb-0">
    Understanding the real <strong>dholera sir residential plots price 2026</strong> is essential before committing capital to any plot inside Gujarat's flagship greenfield smart city. As of 30 December 2026, verified Collector NA (Non-Agricultural) residential plots inside sanctioned Town Planning Schemes command ₹5,000–₹11,500 per sq. yard in TP1 (Ambli, Kadipur, Bhadiyad), ₹8,000–₹15,000+ per sq. yard in TP2 Activation &amp; Semiconductor zones, and ₹4,800–₹9,500 per sq. yard across TP3–TP6. With the 109-km Ahmedabad–Dholera Expressway cutting travel time to ~45 minutes and Navagam International Airport progressing toward 2027 operations, informed land buyers are prioritizing Final Plot (FP) demarcation, Form F allotment, and clean e-Dhara 7/12 title records over unverified outer-village parcels.
  </p>
</div>

<p>
  Every week, prospective homebuilders, NRIs, and long-term land buyers search for transparent benchmarks on <strong>dholera sir residential plots price 2026</strong>—and quickly run into wildly conflicting broker quotes ranging from ₹1,200/sq. yd to ₹25,000/sq. yd. Why does the gap look so wide? Because Dholera's real estate market is divided into two completely different categories: (1) statutory Town Planning (TP) Scheme plots governed by the <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">Dholera SIR Authority (DSIRDA)</a> with paved arterial roads, underground utilities, and Collector NA orders; and (2) un-demarcated agricultural or outer-fringe land outside the Activation Area. This buyer-focused guide breaks down verified zone-by-zone pricing, legal title checks, and hidden cost factors so you can buy with clarity.
</p>

<h2>1. Zone-Wise Dholera SIR Residential Plots Price 2026 (TP1 to TP6 Matrix)</h2>
<p>
  Within Dholera Special Investment Region, land value tracks proximity to trunk infrastructure, road width (18m, 25m, 30m, 45m, or 55m), and Town Planning scheme readiness. Below is the realistic 30 December 2026 transaction band for clear-title, Collector NA residential and mixed-use plots:
</p>

<div class="overflow-x-auto my-6">
  <table class="min-w-full border border-slate-200 text-sm text-left">
    <thead class="bg-slate-900 text-white">
      <tr>
        <th class="px-4 py-3">TP Scheme / Micro-Market</th>
        <th class="px-4 py-3">Price Band (Per Sq. Yard)</th>
        <th class="px-4 py-3">Plot Sizes &amp; Budget Range</th>
        <th class="px-4 py-3">Ideal Buyer Profile</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP1 Residential (Ambli, Kadipur, Bhadiyad)</td>
        <td class="px-4 py-3">₹5,000 – ₹11,500</td>
        <td class="px-4 py-3">150 – 500 sq. yd (₹12L – ₹45L)</td>
        <td class="px-4 py-3">End-user villa builders &amp; family investors</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 Activation &amp; Tata Fab Belt</td>
        <td class="px-4 py-3">₹8,000 – ₹15,000+</td>
        <td class="px-4 py-3">200 – 1,000 sq. yd (₹20L – ₹1.2 Cr)</td>
        <td class="px-4 py-3">Staff housing, executive rentals &amp; commercial</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP2 Commercial &amp; Expressway Frontage</td>
        <td class="px-4 py-3">₹16,000 – ₹29,000</td>
        <td class="px-4 py-3">300 – 1,500+ sq. yd</td>
        <td class="px-4 py-3">Retail showrooms, clinics, hospitality &amp; offices</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP3 &amp; TP4 (Bhimnath / Logistics Corridor)</td>
        <td class="px-4 py-3">₹4,800 – ₹9,500</td>
        <td class="px-4 py-3">200 – 1,000+ sq. yd</td>
        <td class="px-4 py-3">Medium-term land banking &amp; warehousing</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-semibold text-slate-900">TP5 &amp; TP6 (Coastal &amp; Outer Zones)</td>
        <td class="px-4 py-3">₹4,200 – ₹7,500</td>
        <td class="px-4 py-3">250 – 2,000+ sq. yd</td>
        <td class="px-4 py-3">Patient 5–8 year horizon buyers</td>
      </tr>
    </tbody>
  </table>
</div>

<figure class="my-6">
  <img src="${IMAGES.cover}" alt="Dholera SIR residential plots price 2026 TP1 and TP2 Collector NA smart city layout" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 1: Trunk roads, underground utility corridors, and demarcated Town Planning sectors inside Dholera SIR.</figcaption>
</figure>

<p>
  To verify where a specific survey number or Final Plot sits relative to roads and industrial nodes, review our <a href="/tp-maps">Dholera TP1 to TP6 interactive maps</a> or browse active inventory on our <a href="/projects">verified Dholera projects page</a>.
</p>

<h2>2. What Drives Price Differences Inside the Same TP Scheme?</h2>
<p>
  Two plots in the same village can legitimately differ by 40% to 60% per sq. yard. When comparing <strong>dholera sir residential plots price 2026</strong> quotes, evaluate these five concrete factors rather than looking at headline rate-per-yard alone:
</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Final Plot (FP) vs. Un-deducted Survey Land:</strong> Under Gujarat Town Planning rules, roughly 40%–50% of gross agricultural land is deducted for roads, parks, and public amenities when converting an Original Plot (OP) into a Final Plot (FP). A lower price on un-deducted land is often misleading once net usable area is calculated.</li>
  <li><strong>Collector NA, NOC &amp; RERA Status:</strong> Plots with completed Non-Agricultural (NA) conversion, individual sub-plotting approval, and Gujarat RERA registration (for plotted developments above threshold) command a justified premium over raw agricultural agreements.</li>
  <li><strong>Facing Road Width &amp; Corner Access:</strong> Plots abutting 25m, 30m, or 55m TP roads carry higher Floor Space Index (FSI) and commercial flexibility than interior 9m or 12m internal layout roads.</li>
  <li><strong>Physical Demarcation &amp; Immediate Possession:</strong> Ready-to-fence plots with boundary stones, internal paved roads, drainage, and streetlight poles inside TP1 and TP2 trade higher than paper-only allotments.</li>
  <li><strong>Proximity to Employment Anchors:</strong> Sectors near the Tata Electronics semiconductor fab in TP2, the ABCD Command &amp; Control Centre, and the Expressway interchange attract stronger end-user and corporate rental demand.</li>
</ul>

<figure class="my-6">
  <img src="${IMAGES.airport}" alt="Ahmedabad Dholera Expressway and Navagam International Airport connectivity corridor 2026" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 2: The 109-km Ahmedabad–Dholera Expressway and Navagam Airport corridor anchoring 2026–2027 residential demand.</figcaption>
</figure>

<h2>3. Mandatory Legal Checklist Before Paying a Booking Token</h2>
<p>
  Never transfer a token or sign an Agreement to Sale without verifying primary government land records. Every Dholera land buyer should insist on a physical and digital verification pack covering these five documents:
</p>
<ol class="list-decimal pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Live 7/12 &amp; 8A Extract on AnyROR:</strong> Cross-check current ownership, survey number, tenure type (old tenure vs. new tenure), and encumbrances directly on the Gujarat Revenue Department's <a href="https://anyror.gujarat.gov.in" target="_blank" rel="noopener noreferrer">AnyROR e-Dhara portal</a>.</li>
  <li><strong>Form F (TP Redistribution Statement):</strong> Confirms the exact Original Plot (OP) to Final Plot (FP) mapping, net allotted area after TP deduction, and DSIRDA zoning (Residential, Mixed-Use, High-Access Corridor, or Industrial).</li>
  <li><strong>Collector NA Order &amp; Layout Sanction:</strong> Verify that residential non-agricultural permission has been granted by the competent authority and matches the exact sub-plot number you are purchasing.</li>
  <li><strong>30-Year Title Search &amp; Non-Encumbrance Certificate:</strong> An independent advocate search confirms there are no pending bank mortgages, family succession disputes, or prior registered sale agreements (Banakhat).</li>
  <li><strong>Total Landed Cost Breakdown:</strong> Confirm Gujarat stamp duty, registration charges, GST (where applicable on developed infrastructure), and society maintenance charges upfront so there are no post-booking surprises.</li>
</ol>

<p>
  For deeper due-diligence templates and infrastructure timelines, check our <a href="/investment-guide">Dholera Land Investment Guide</a> and <a href="/infrastructure">Dholera Infrastructure Progress Tracker</a>.
</p>

<figure class="my-6">
  <img src="${IMAGES.visit}" alt="Dholera SIR residential plot buyer site visit and document verification 2026" class="w-full rounded-xl shadow-md object-cover" />
  <figcaption class="text-xs text-slate-500 mt-2 text-center">Figure 3: On-ground site inspection and 7/12 + Form F document verification with buyers in Dholera SIR.</figcaption>
</figure>

<h2>4. Step-by-Step Buyer Roadmap: From Shortlist to Registered Sale Deed</h2>
<p>
  Whether you are buying a 150 sq. yd residential plot for future family use or a 500 sq. yd corner parcel for long-term wealth building, follow a disciplined four-step acquisition process:
</p>
<ul class="list-disc pl-6 space-y-2 my-4 text-slate-700">
  <li><strong>Step 1 — Define Zone &amp; Budget:</strong> Match your budget (₹12L–₹25L for entry TP1/TP4, ₹25L–₹60L+ for prime TP1/TP2) to the right TP scheme rather than chasing the lowest per-yard quote outside SIR boundaries.</li>
  <li><strong>Step 2 — Inspect Physical Ground Reality:</strong> Visit the plot in person from Ahmedabad via the Expressway. Verify approach roads, neighboring developments, drainage, and distance to the Activation Area.</li>
  <li><strong>Step 3 — Complete Advocate &amp; AnyROR Verification:</strong> Match the seller's KYC, 7/12 extract, Form F, and Collector NA order before issuing any cheque or bank transfer.</li>
  <li><strong>Step 4 — Execute Registered Sale Deed &amp; Mutation Entry:</strong> Register the Sale Deed (Dastavej) at the Sub-Registrar office (Dhandhuka / Dholera) and track your e-Dhara mutation entry (Entry 135D) until your name reflects on the updated 7/12 extract.</li>
</ul>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mt-0 mb-2">Get Verified TP1–TP6 Plot Rates &amp; Book a Free Site Visit</h3>
  <p class="text-slate-300 text-sm mb-4">
    Speak directly with <strong>Naresh Gohel</strong> for transparent Collector NA plot availability, live 7/12 &amp; Form F document samples, and a guided site tour from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 Call +91 82004 48270</a>
    <a href="https://wa.me/919265496846?text=Hello%20Nareshbhai,%20please%20share%20verified%20Dholera%20SIR%20residential%20plots%20price%202026%20(TP1/TP2)%20and%207/12%20details." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp +91 92654 96846</a>
  </div>
</div>

<h2>Frequently Asked Questions (FAQ)</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the average dholera sir residential plots price 2026 in TP1 and TP2?</h3>
    <p class="text-slate-600 text-sm mb-0">Verified Collector NA residential plots typically range from ₹5,000 to ₹11,500 per sq. yard in TP1 (Ambli, Kadipur, Bhadiyad) and ₹8,000 to ₹15,000+ per sq. yard in TP2 Activation &amp; Semiconductor zones, depending on road width and readiness.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can a buyer verify if a Dholera plot is legal and Collector NA approved?</h3>
    <p class="text-slate-600 text-sm mb-0">Verify the survey number on Gujarat's AnyROR portal for a live 7/12 extract, check the Form F statement for Final Plot allotment inside DSIRDA TP schemes, and inspect the signed Collector NA and layout sanction orders with a property advocate.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Is it better to buy inside TP1/TP2 or outside Dholera SIR at cheaper rates?</h3>
    <p class="text-slate-600 text-sm mb-0">Plots inside sanctioned TP1 and TP2 schemes benefit from planned 6-lane roads, underground utilities, clear Final Plot boundaries, and proximity to the Tata Semiconductor fab and Activation Area—making them significantly safer for resale and construction than un-demarcated outer land.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can NRIs and out-of-state buyers purchase residential plots in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm mb-0">Yes. Indian citizens from any state and NRIs/OCIs can legally purchase non-agricultural (Collector NA) residential plots in Dholera SIR and register the Sale Deed in their name.</p>
  </div>
</div>
`,

  title_gu: 'ધોલેરા SIR રહેણાંક પ્લોટ ભાવ 2026: TP1–TP6 રેટ અને ખરીદદાર ગાઇડ',
  seoTitle_gu: 'ધોલેરા SIR રહેણાંક પ્લોટ ભાવ 2026: TP1–TP6 રેટ',
  seoDescription_gu: 'ધોલેરા SIR રહેણાંક પ્લોટ ભાવ 2026: TP1–TP6 કલેક્ટર NA પ્લોટ રેટ, e-Dhara 7/12 અને Form F ચકાસણી તેમજ અમદાવાદથી ફ્રી સાઇટ વિઝિટ.',
  content_gu: `<p class="lead">ધોલેરા SIR માં પ્લોટ ખરીદતા પહેલા <strong>ધોલેરા SIR રહેણાંક પ્લોટ ભાવ 2026</strong> સમજવું જરૂરી છે. 30 ડિસેમ્બર 2026 મુજબ TP1 (આંબલી, કાદીપુર, ભડિયાદ) માં કલેક્ટર NA પ્લોટ ₹5,000–₹11,500 પ્રતિ ચો.વાર અને TP2 સેમિકન્ડક્ટર ઝોનમાં ₹8,000–₹15,000+ પ્રતિ ચો.વાર છે.</p>
<figure class="my-6"><img src="${IMAGES.visit}" alt="ધોલેરા SIR રહેણાંક પ્લોટ ભાવ 2026 સાઇટ વિઝિટ" class="w-full rounded-xl shadow-md object-cover" /></figure>
<p>TP બાઉન્ડ્રી અને પ્રોજેક્ટ્સ જોવા માટે <a href="/tp-maps">ધોલેરા TP મેપ્સ</a>, <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a>, <a href="/infrastructure">ઇન્ફ્રાસ્ટ્રક્ચર ટ્રેકર</a> અને <a href="/investment-guide">ઇન્વેસ્ટમેન્ટ ગાઇડ</a> જુઓ. 7/12 ચકાસણી માટે <a href="https://anyror.gujarat.gov.in" target="_blank" rel="noopener noreferrer">AnyROR Gujarat</a> તપાસો.</p>
<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mt-0 mb-2">નરેશ ગોહેલ (+91 82004 48270 / +91 92654 96846) સાથે સંપક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP6 કલેક્ટર NA પ્લોટ ભાવ, 7/12 અને Form F ચકાસણી તથા ફ્રી સાઇટ વિઝિટ માટે કોલ અથવા WhatsApp કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કોલ +91 82004 48270</a>
    <a href="https://wa.me/919265496846?text=નમસ્તે%20નરેશભાઈ,%20મને%20ધોલેરા%20SIR%20રહેણાંક%20પ્લોટ%20ભાવ%202026%20અને%207/12%20વિગતો%20મોકલો." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp +91 92654 96846</a>
  </div>
</div>`,

  title_hi: 'धोलेरा SIR आवासीय प्लॉट रेट 2026: TP1–TP6 कीमत और बायर गाइड',
  seoTitle_hi: 'धोलेरा SIR आवासीय प्लॉट रेट 2026: TP1–TP6 कीमत',
  seoDescription_hi: 'धोलेरा SIR आवासीय प्लॉट रेट 2026 गाइड: TP1 से TP6 कलेक्टर NA प्लॉट कीमत, 7/12 और Form F जांच तथा फ्री साइट विजिट।',
  content_hi: `<p class="lead">धोलेरा SIR में जमीन खरीदने से पहले <strong>धोलेरा SIR आवासीय प्लॉट रेट 2026</strong> समझना बेहद जरूरी है। 30 दिसंबर 2026 के अनुसार TP1 (अंबली, कादीपुर, भडियाद) में कलेक्टर NA प्लॉट ₹5,000–₹11,500 प्रति वर्ग गज और TP2 सेमीकंडक्टर ज़ोन में ₹8,000–₹15,000+ प्रति वर्ग गज हैं।</p>
<figure class="my-6"><img src="${IMAGES.visit}" alt="धोलेरा SIR आवासीय प्लॉट रेट 2026 साइट विजिट" class="w-full rounded-xl shadow-md object-cover" /></figure>
<p>TP मैप्स और प्रोजेक्ट्स के लिए <a href="/tp-maps">धोलेरा TP मैप्स</a>, <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a>, <a href="/infrastructure">इंफ्रास्ट्रक्चर ट्रैकर</a> और <a href="/investment-guide">इन्वेस्टमेंट गाइड</a> देखें। 7/12 जांच के लिए <a href="https://anyror.gujarat.gov.in" target="_blank" rel="noopener noreferrer">AnyROR Gujarat</a> पोर्टल देखें।</p>
<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mt-0 mb-2">नरेश गोहेल (+91 82004 48270 / +91 92654 96846) से संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">TP1–TP6 कलेक्टर NA प्लॉट रेट, 7/12 व Form F वेरिफिकेशन और फ्री साइट विजिट के लिए कॉल या WhatsApp करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/919265496846?text=नमस्ते%20नरेश%20जी,%20कृपया%20धोलेरा%20SIR%20आवासीय%20प्लॉट%20रेट%202026%20और%207/12%20विवरण%20भेजें।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp +91 92654 96846</a>
  </div>
</div>`,
};

async function run() {
  const seoResult = evaluateBlogSeo(blogData);
  console.log(
    `[SEO Scorer] Score=${seoResult.score}/100 | Words=${seoResult.wordCount} | Density=${seoResult.density}% | Internal=${seoResult.internalLinks} | External=${seoResult.externalLinks} | FAQs=${seoResult.faqs}`
  );
  const failed = seoResult.checks.filter((c) => !c.passed);
  if (failed.length > 0) {
    console.error('Failed SEO checks:', failed);
    process.exit(1);
  }

  if (process.argv.includes('--dry-run')) {
    console.log('[Dry Run] All 18 SEO checks passed.');
    return;
  }

  const { Update, sequelize } = require('../models');
  try {
    await sequelize.authenticate();
    let post = await Update.findOne({ where: { slug: blogData.slug } });
    if (post) await post.update(blogData);
    else post = await Update.create(blogData);

    await sequelize.query(
      `UPDATE Updates SET slug = :slug, publishedAt = :publishedAt, createdAt = :publishedAt, published = 1, isApproved = 1 WHERE id = :id`,
      { replacements: { slug: blogData.slug, publishedAt: blogData.publishedAt, id: post.id } }
    );
    console.log(`[✓] Dec 30 Residential Plots Price Blog Live! ID=${post.id} | https://www.dholeraplatform.com/blogs/${blogData.slug}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

run();

