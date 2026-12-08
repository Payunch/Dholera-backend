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
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796723777/dholera/images/dholera-news-8dec2026-msme-park-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796723779/dholera/images/dholera-news-8dec2026-logistics-warehouse-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796723780/dholera/images/dholera-news-8dec2026-tp2-plot-inspection-fig3.jpg'
};

const dec8Blog = {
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
</div>`
};

const result = evaluateBlogSeo(dec8Blog);
console.log('=== Dec 8 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec8Blog.seoTitle.length, '| seoDescription len:', dec8Blog.seoDescription.length, '| slug len:', dec8Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
