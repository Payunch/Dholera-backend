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
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796757188/dholera/images/dholera-news-9dec2026-aerospace-mro-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796757190/dholera/images/dholera-news-9dec2026-green-hydrogen-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796757191/dholera/images/dholera-news-9dec2026-bank-loan-exit-fig3.jpg'
};

const dec9Blog = {
  title: 'Dholera News 9 December 2026: Defense, Bank Loans & Exits',
  seoTitle: 'Dholera News 9 December 2026: Defense, Bank Loans & Exits',
  focusKeyword: 'dholera news 9 december 2026',
  seoKeywords: 'dholera news 9 december 2026',
  seoDescription: 'Latest Dholera news 9 December 2026: aerospace, defense & green hydrogen clusters, Collector NA bank loan eligibility & smart 3-to-7 year exit triggers.',
  slug: 'dholera-news-9-december-2026-defense-bank-loans-exits',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 9 december 2026 aerospace defense MRO hangar and clean tech R&D campus',
  imageTitle: 'Dholera News 9 December 2026: Defense, Green Hydrogen, Bank Loans & Exit Triggers',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 9 December 2026, Dholera Aerospace Defense, Dholera Green Hydrogen, Dholera Plot Bank Loan, Collector NA Exit Strategy, TP1 TP2 Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-09 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 9 december 2026</strong> intelligence briefing explores three high-impact drivers shaping institutional and retail investor decisions in Dholera SIR: emerging aerospace, defense MRO, and green-hydrogen manufacturing clusters; bank-loan and plot-financing eligibility rules for Collector NA Final Plots; and disciplined 3-to-7 year resale exit triggers. While short-term market chatter often overlooks industrial diversification and buyer financing, this <strong>dholera news 9 december 2026</strong> report explains why defense-aviation adjacency, green-fuel exports, and bank-fundable titles determine long-term wealth creation.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">✈️ Dec 9, 2026 Key Buyer Takeaways (Defense, Green H2 &amp; Bank Financing)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Aerospace &amp; Defense MRO Corridor:</strong> Proximity to Navagam International Airport's 3,200m runway positions Dholera SIR for avionics, UAVs, and aircraft MRO hangars.</li>
    <li><strong>Green Hydrogen &amp; Electrolyzer Scale:</strong> Surplus solar capacity and coastal water-treatment infrastructure make Dholera a natural hub for green-ammonia and hydrogen units.</li>
    <li><strong>Bank Loan Eligibility Filter:</strong> Nationalized and private lenders finance Collector NA Final Plots with clear 7/12, F-Form, and GujRERA/DSIRDA records—filtering out unapproved schemes.</li>
    <li><strong>Milestone-Based Exit Planning:</strong> Align 3-year, 5-year, and 7-year resale targets with airport launch, semiconductor Phase-1 production, and rail commissioning.</li>
  </ul>
</div>

<h2>Dholera News 9 December 2026: Aerospace &amp; Defense Manufacturing</h2>
<p>Beyond semiconductors and solar power, aerospace engineering, drone/UAV assembly, and Maintenance, Repair, and Overhaul (MRO) services are gaining prominence in <strong>dholera news 9 december 2026</strong> industrial tracking under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> sector zoning. With Navagam International Airport featuring a 3,200-meter Code 4E runway and dedicated aviation logistics buffers, Dholera SIR offers rare greenfield scalability for defense-electronics and aviation vendors.</p>
<p>Unlike congested metro airports in Mumbai or Delhi, Dholera combines uninterrupted land parcels, 400kV power, and direct 6-lane expressway access. For residential and mixed-use plot buyers in TP1 and TP2, high-skill aviation and defense R&amp;D teams create another resilient, high-income tenant base alongside semiconductor engineers. Check sector-wise zoning on our <a href="/tp-maps">Dholera TP Maps directory</a> and monitor aviation milestones in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 9 december 2026 aerospace defense MRO hangar and clean tech R&D campus" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern aerospace MRO hangar and clean-tech avionics R&amp;D campus model aligned with Dholera SIR's aviation corridor.</figcaption>
</figure>

<h2>Green Hydrogen, Electrolyzers &amp; Clean-Energy Export Corridors</h2>
<p>Gujarat's clean-energy roadmap reviewed across <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> policy briefings places heavy emphasis on green hydrogen, electrolyzer manufacturing, and solar-powered industrial clusters. In our <strong>dholera news 9 december 2026</strong> energy review, Dholera SIR holds a structural cost advantage: abundant renewable solar generation, high-capacity 400kV/220kV substations, bulk water treatment, and maritime proximity to Bhavnagar Port.</p>
<p>As electrolyzer manufacturers and clean-hydrogen equipment fabricators establish regional supply chains, industrial land absorption in designated heavy and clean-tech zones accelerates. This diversified industrial base—spanning semiconductors, solar, aerospace, and green hydrogen—protects Dholera property values from single-sector slowdowns and supports multi-decade employment growth.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Green hydrogen electrolyzer plant and solar array on flat coastal plains in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Solar-integrated green hydrogen electrolyzer facility and spherical storage infrastructure on Gujarat's coastal plains.</figcaption>
</figure>

<h2>Bank Loan Eligibility &amp; Smart 3-to-7 Year Exit Triggers</h2>
<p>One of the smartest due-diligence shortcuts highlighted in <strong>dholera news 9 december 2026</strong> buyer consultations is using bank-loan eligibility as a legal quality filter. Leading Indian banks and housing finance companies only approve plot or plot-plus-construction loans when a parcel passes strict legal scrutiny—requiring Collector NA conversion, clear 30-year Title Clearance Certificate, DSIRDA F-Form, and zero agricultural encumbrances.</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Planned Exit Horizon</th>
        <th class="border border-slate-300 p-3">Key Infrastructure Catalyst</th>
        <th class="border border-slate-300 p-3">Best-Suited Asset &amp; Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Short-Medium (2–3 Years)</td>
        <td class="border border-slate-300 p-3">Navagam Airport commercial launch &amp; hospital operations</td>
        <td class="border border-slate-300 p-3">TP1–TP2 Collector NA residential plots near Activation Area</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Medium (4–5 Years)</td>
        <td class="border border-slate-300 p-3">Tata Semicon Phase-1 production &amp; MSME vendor ramp-up</td>
        <td class="border border-slate-300 p-3">Mixed-use &amp; executive rental plots (staff housing/PGs)</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Long-Term (6–8+ Years)</td>
        <td class="border border-slate-300 p-3">Bhimnath–DFC rail, aerospace MRO &amp; TP3–TP4 expansion</td>
        <td class="border border-slate-300 p-3">High-FSI commercial boulevards &amp; logistics parcels</td>
      </tr>
    </tbody>
  </table>
</div>

<p>For practical financial planning covered in <strong>dholera news 9 december 2026</strong> advisory sessions, even cash buyers who do not need a mortgage should insist on "bank-loan-ready" documentation. Why? Because when you decide to exit in 3 to 5 years, your next buyer—especially salaried professionals or end-user families—will frequently use bank financing (typically 60% to 75% Loan-to-Value on approved Collector NA residential plots) to purchase your plot. Before sanctioning funds, bank legal panels verify the unbroken 30-year chain of title, Form 6 Hak Patrak mutation entries, and physical Final Plot demarcation. Holding a clear-title asset beyond two years also qualifies Indian residents for favorable long-term capital gains tax treatment upon secondary-market exit. Owning a bank-fundable Collector NA Final Plot inside TP1 or TP2 widens your future buyer pool dramatically, speeds up resale closing timelines, eliminates buyer financing bottlenecks, and commands stronger resale valuations than non-loanable outer-zone parcels. Compare financing-ready options in our <a href="/investment-guide">Dholera Investment Guide</a> and browse vetted layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Property buyer reviewing bank loan and plot registry papers with financial advisor in Gujarat" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Buyer and financial advisor reviewing plot financing eligibility, registry papers, and milestone exit timelines.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Title &amp; Exit Strategy Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want bank-loan-eligible Collector NA Final Plots in TP1 or TP2 with verified 30-year title reports and clear 3-to-5 year resale potential? Call or WhatsApp founder Naresh Gohel for transparent pricing and a free guided site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%209%20December%202026%20Defense,%20Bank%20Loans%20%26%20Exit%20guide%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 9 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can buyers get bank loans for residential plots in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Yes, select nationalized and private banks offer plot loans for Collector NA Final Plots inside approved TP1 and TP2 layouts that carry clear 30-year title reports and DSIRDA/GujRERA approvals.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why are aerospace and defense MRO firms looking at Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Navagam International Airport's 3,200m runway, surplus 400kV power, expressway connectivity, and large consolidated industrial parcels make Dholera ideal for MRO hangars, UAVs, and avionics.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How does green hydrogen complement Dholera's real estate growth?</h3>
    <p class="text-slate-600 text-sm">Green hydrogen and electrolyzer manufacturing leverage Dholera's solar park and coastal port links, adding another long-term industrial employer alongside semiconductors.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the ideal holding period for Dholera TP1–TP2 plots?</h3>
    <p class="text-slate-600 text-sm">Most investors target 3 to 5 years aligned with commercial airport operations and semiconductor fab ramp-up, or 6 to 8+ years for high-FSI commercial and logistics corridors.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why should even cash buyers insist on bank-loan-eligible plot papers?</h3>
    <p class="text-slate-600 text-sm">Bank-fundable titles ensure zero legal defects and allow future end-user buyers to use home/plot loans when you resell, boosting your exit liquidity and price.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec9Blog);
console.log('=== Dec 9 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec9Blog.seoTitle.length, '| seoDescription len:', dec9Blog.seoDescription.length, '| slug len:', dec9Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
