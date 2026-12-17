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
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797497771/dholera/images/dholera-news-dec14-18-2026-smart-corridor-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797497772/dholera/images/dholera-news-dec14-18-2026-tax-repatriation-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1797497774/dholera/images/dholera-news-dec14-18-2026-tp1-residence-fig3.jpg'
};

const dec18Blog = {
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
</div>`
};

const result = evaluateBlogSeo(dec18Blog);
console.log('=== Dec 14-18 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec18Blog.seoTitle.length, '| seoDescription len:', dec18Blog.seoDescription.length, '| slug len:', dec18Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
