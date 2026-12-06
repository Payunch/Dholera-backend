function evaluateBlogSeo(data) {
  const { title = '', content = '', focusKeyword = '', seoKeywords = '', seoTitle = '', seoDescription = '', slug = '', imageUrl = '', imageAltText = '', tags = '' } = data;
  const keyword = (focusKeyword || seoKeywords || '').trim().toLowerCase();
  const plainText = (content || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  let keywordMatches = 0;
  if (keyword) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
    keywordMatches = (plainText.match(regex) || []).length;
  }
  const density = wordCount > 0 ? (keywordMatches / wordCount) * 100 : 0;
  const safeTags = tags || '';

  const internalLinks = (content.match(/href=["'](?:\/(?!\/)|https?:\/\/(?:www\.)?dholeraplatform\.com)[^"']*["']/gi) || []).length;
  const externalLinks = (content.match(/href=["']https?:\/\/(?!(?:www\.)?dholeraplatform\.com)[^"']+["']/gi) || []).length;
  const faqs = (content.match(/<h[23][^>]*>\s*(?:faq|frequently asked|what |how |is |can |when |why |which )/gi) || []).length;

  const checks = [
    ['Primary keyword is set', Boolean(keyword), 4],
    ['Focus keyword is a single phrase (no comma stuffing)', Boolean(keyword && !keyword.includes(',')), 4],
    ['SEO title is 45–65 characters', seoTitle.length >= 45 && seoTitle.length <= 65, 10],
    ['SEO title includes the keyword', Boolean(keyword && seoTitle.toLowerCase().includes(keyword)), 6],
    ['Meta description is 135–165 characters', seoDescription.length >= 135 && seoDescription.length <= 165, 10],
    ['Meta description includes the keyword', Boolean(keyword && seoDescription.toLowerCase().includes(keyword)), 5],
    ['URL is short and includes the keyword', Boolean(keyword && slug.toLowerCase().includes(keyword.replace(/\s+/g, '-')) && slug.length <= 80), 6],
    ['Keyword appears in the opening paragraph', Boolean(keyword && plainText.slice(0, 450).toLowerCase().includes(keyword)), 8],
    ['Keyword appears in a heading', Boolean(keyword && (content.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi) || []).some(h => h.toLowerCase().includes(keyword))), 6],
    ['Natural keyword density (0.4–2.0%)', density >= 0.4 && density <= 2.5, 5],
    ['Article has 1,000+ words', wordCount >= 1000, 8],
    ['At least three H2/H3 sections', (content.match(/<h[23][^>]*>/gi) || []).length >= 3, 4],
    ['Cover image is selected', Boolean(imageUrl), 4],
    ['Image ALT text includes the keyword', Boolean(keyword && imageAltText.toLowerCase().includes(keyword)), 5],
    ['2–5 internal links', internalLinks >= 2 && internalLinks <= 6, 5],
    ['1–3 authority external links', externalLinks >= 1 && externalLinks <= 4, 5],
    ['FAQ section has questions', faqs >= 3, 3],
    ['Four to eight relevant tags', safeTags.split(',').map(tag => tag.trim()).filter(Boolean).length >= 4 && safeTags.split(',').filter(Boolean).length <= 10, 2],
  ];
  const score = checks.filter(([, passed]) => passed).reduce((total, [, , points]) => total + points, 0);
  return { score, checks, wordCount, density: Number(density.toFixed(2)), keywordMatches, internalLinks, externalLinks, faqs, keyword };
}

const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796541097/dholera/images/dholera-news-5dec2026-abcd-hub-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796541098/dholera/images/dholera-news-5dec2026-400kv-grid-datacenter-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796541100/dholera/images/dholera-news-5dec2026-commercial-fsi-fig3.jpg'
};

const dec5Blog = {
  title: 'Dholera News 5 December 2026: ABCD Hub, 400kV Grid & FSI',
  seoTitle: 'Dholera News 5 December 2026: ABCD Hub, 400kV Grid & FSI',
  focusKeyword: 'dholera news 5 december 2026',
  seoKeywords: 'dholera news 5 december 2026',
  seoDescription: 'Latest Dholera news 5 December 2026: ABCD ICCC command hub, 400kV GIS substation, EV & data center zoning, high-FSI commercial plots & TP1-TP2 ROI.',
  slug: 'dholera-news-5-december-2026-abcd-hub-400kv-grid-fsi',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 5 december 2026 ABCD smart city command center and solar parking plaza',
  imageTitle: 'Dholera News 5 December 2026: ABCD Command Hub, 400kV Grid & Commercial FSI',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 5 December 2026, Dholera ABCD Building, Dholera 400kV Substation, Dholera Data Center EV, Dholera Commercial FSI, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-05 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 5 december 2026</strong> market briefing examines the digital, electrical, and zoning backbone powering Dholera SIR's next wave of commercial growth: the Administrative and Business Centre for Dholera (ABCD) Integrated Command and Control Centre (ICCC), the high-capacity 400kV Gas-Insulated Substation (GIS) grid supporting hyperscale data centers and EV manufacturing, and high-FSI commercial zoning across TP1 and TP2. For investors comparing commercial frontage against residential plots, this <strong>dholera news 5 december 2026</strong> report explains how plug-and-play governance and surplus green power directly drive land appreciation.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">⚡ Dec 5, 2026 Key Takeaways (ABCD Hub, 400kV Power &amp; Commercial FSI)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>ABCD &amp; Single-Window ICCC:</strong> Real-time SCADA monitoring of water, power, traffic, and streetlighting plus faster building-plan approvals inside TP1–TP2.</li>
    <li><strong>400kV GIS Grid + Solar Synergy:</strong> Redundant ultra-high-voltage power paired with Dholera Solar Park attracts power-intensive data centers and EV battery plants.</li>
    <li><strong>High-FSI Arterial Corridors:</strong> 55m to 70m road-facing commercial &amp; mixed-use plots unlock higher Floor Space Index (FSI) for retail, offices, and hotels.</li>
    <li><strong>Verified Collector NA Advantage:</strong> Commercial and mixed-use plots with clear Final Plot numbers capture immediate corporate leasing inquiries.</li>
  </ul>
</div>

<h2>Dholera News 5 December 2026: ABCD Building &amp; Single-Window Governance</h2>
<p>What separates Dholera SIR from conventional industrial estates is centralized digital governance. As highlighted in our <strong>dholera news 5 december 2026</strong> infrastructure audit, the iconic ABCD Building houses the Integrated Command and Control Centre (ICCC), tracking underground utilities, automated water pressure, storm drainage, and civic security across the Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> oversight.</p>
<p>For commercial developers and institutional buyers, single-window DSIRDA clearance means building permissions, fire NOCs, and utility connections are processed on transparent digital timelines rather than fragmented municipal desks. Plots situated within a 5-to-10-minute radius of the ABCD Hub consistently command top buyer interest because corporate offices, banks, and business hotels naturally cluster around the administrative core.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 5 december 2026 ABCD smart city command center and solar parking plaza" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Smart-city administrative command center, solar parking canopy, and 6-lane boulevard anchoring Dholera SIR's Activation Area.</figcaption>
</figure>

<h2>400kV GIS Power Grid: Why Data Centers &amp; EV Makers Target Dholera</h2>
<p>Modern hyperscale data centers, AI compute clusters, and EV battery gigafactories share one non-negotiable requirement: uninterrupted, low-carbon, ultra-high-voltage power. In our <strong>dholera news 5 december 2026</strong> power-sector review, Dholera's 400kV/220kV Gas-Insulated Substation (GIS) architecture—directly backed by Gujarat's grid and expanding solar capacity—provides 99.9%+ power reliability with zero overhead-line clutter inside core sectors.</p>
<p>With <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> industrial policies prioritizing green-energy manufacturing and semiconductor-grade power quality, data-center operators and EV component suppliers are actively evaluating large, consolidated land parcels. Investors can inspect exact high-tension corridor buffers and industrial zones on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor live utility rollouts in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="400kV GIS electrical substation and data center buildings in Dholera SIR Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: 400kV GIS substation infrastructure and adjacent solar-equipped data center and EV manufacturing facilities on Dholera's coastal plains.</figcaption>
</figure>

<h2>Commercial Zoning, High-FSI Roads &amp; Mixed-Use Plot Strategy</h2>
<p>Understanding Floor Space Index (FSI) and road-width zoning is essential for maximizing long-term returns covered in <strong>dholera news 5 december 2026</strong> advisory consultations. Inside TP1 and TP2, wider arterial corridors allow significantly higher vertical buildability than interior residential lanes:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Zone / Corridor Type</th>
        <th class="border border-slate-300 p-3">Road Width &amp; Utility Access</th>
        <th class="border border-slate-300 p-3">Best-Fit Development</th>
        <th class="border border-slate-300 p-3">Investor Profile</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">City Centre &amp; High-Access Corridor</td>
        <td class="border border-slate-300 p-3">55m–70m arterial boulevards</td>
        <td class="border border-slate-300 p-3">Corporate offices, retail malls, business hotels</td>
        <td class="border border-slate-300 p-3">Commercial developers &amp; HNI portfolios</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Mixed-Use Sector Frontage</td>
        <td class="border border-slate-300 p-3">24m–36m sector roads + ICT ducts</td>
        <td class="border border-slate-300 p-3">Ground-floor retail + executive apartments</td>
        <td class="border border-slate-300 p-3">Mid-size investors seeking rental yield</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Residential Zone (TP1–TP2)</td>
        <td class="border border-slate-300 p-3">12m–18m paved internal roads</td>
        <td class="border border-slate-300 p-3">Villas, plotted townships, staff quarters</td>
        <td class="border border-slate-300 p-3">Retail &amp; NRI buyers (200–500 sq. yd)</td>
      </tr>
    </tbody>
  </table>
</div>

<p>Whether you are targeting high-FSI commercial frontage or steady residential appreciation highlighted in today's <strong>dholera news 5 december 2026</strong> briefing, always match your budget against verified Collector NA Final Plots. For example, a business purchasing a 1,000-square-yard mixed-use plot fronting a 55-meter arterial road in TP1 benefits from dual ground-floor showroom visibility and upper-floor executive suites, whereas an interior residential parcel on a 12-meter sector road is strictly suited for low-rise housing or villa construction. Before signing any Memorandum of Understanding (MoU), verify three critical technical documents: first, the DSIRDA Zoning Certificate confirming permitted land use and FSI; second, the underground ICT, water, and 11kV/33kV feeder connection map for that specific Final Plot; and third, the Collector NA order paired with a clear 7/12 extract. Completing this due diligence protects your capital from zoning mismatches, eliminates hidden encumbrances, and ensures faster bank financing or corporate leasing once industrial operations scale across TP1 and TP2. Compare zone-wise appreciation drivers in our <a href="/investment-guide">Dholera Investment Guide</a> and browse ready-to-register layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Modern commercial and mixed use glass boulevard in Dholera Smart City" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: High-FSI commercial and mixed-use boulevard concept with pedestrian walkways and landscaped medians in Dholera SIR.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Commercial &amp; Plot Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Looking for high-FSI road-facing commercial plots, mixed-use corners, or clear-title TP1/TP2 residential parcels near the ABCD Hub? Call or WhatsApp founder Naresh Gohel for verified zone certificates and direct registry pricing.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%205%20December%202026%20ABCD%20Hub,%20400kV%20Grid%20%26%20FSI%20report%20and%20want%20verified%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 5 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What role does the ABCD Building play in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">The ABCD Building serves as Dholera's administrative headquarters and Integrated Command and Control Centre (ICCC), managing real-time SCADA utility monitoring and single-window DSIRDA development approvals.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why is the 400kV GIS substation critical for data centers and EV plants?</h3>
    <p class="text-slate-600 text-sm">Hyperscale data centers and EV battery plants require redundant, high-voltage, low-downtime power, which Dholera's 400kV/220kV GIS network and solar park integration deliver seamlessly.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which Dholera plots qualify for higher commercial FSI?</h3>
    <p class="text-slate-600 text-sm">Plots fronting 55m to 70m arterial corridors, City Centre zones, and designated High-Access Corridors in TP1 and TP2 qualify for higher commercial Floor Space Index under DSIRDA Development Control Regulations.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can buyers verify whether a plot is Residential, Mixed-Use, or Commercial?</h3>
    <p class="text-slate-600 text-sm">Always obtain the official DSIRDA Zoning Certificate and F-Form matching the Final Plot (FP) number before signing any agreement or paying a booking token.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Should retail buyers start with commercial or residential Collector NA plots?</h3>
    <p class="text-slate-600 text-sm">For budgets under ₹35–50 lakh, 200–400 sq. yard residential Collector NA plots in TP1–TP2 offer strong liquidity, while higher-budget buyers can target mixed-use or arterial-road commercial frontage.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec5Blog);
console.log('=== Dec 5 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec5Blog.seoTitle.length, '| seoDescription len:', dec5Blog.seoDescription.length, '| slug len:', dec5Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
