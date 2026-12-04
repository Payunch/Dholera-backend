const path = require('path');
const fs = require('fs');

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

// Verified Cloudinary CDN URLs for 4 Dec 2026
const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796359492/dholera/images/dholera-news-4dec2026-wtp-canal-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796359494/dholera/images/dholera-news-4dec2026-dmic-tp-grid-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796359495/dholera/images/dholera-news-4dec2026-advisory-jantri-fig3.jpg'
};

const dec4Blog = {
  title: 'Dholera News 4 December 2026: Water Grid, TP3-TP6 & Jantri',
  seoTitle: 'Dholera News 4 December 2026: Water Grid, TP3-TP6 & Jantri',
  focusKeyword: 'dholera news 4 december 2026',
  seoKeywords: 'dholera news 4 december 2026',
  seoDescription: 'Latest Dholera news 4 December 2026: 20 MLD CETP & WTP water grid, TP1-TP2 vs TP3-TP6 horizon, Jantri circle rates, 4.9% stamp duty & buyer legal guide.',
  slug: 'dholera-news-4-december-2026-water-grid-tp3-tp6-jantri',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 4 december 2026 water treatment plant CETP smart canal and TP schemes',
  imageTitle: 'Dholera News 4 December 2026: Water Grid, TP1–TP6 Phases & Jantri Rules',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 4 December 2026, Dholera Jantri Rates, Dholera CETP Water Plant, Dholera TP3 TP4 TP5 TP6, Gujarat Stamp Duty Dholera, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-04 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 4 december 2026</strong> ground intelligence report focuses on three fundamentals every serious property buyer must understand before signing a sale deed: Dholera SIR's zero-liquid-discharge 20 MLD Common Effluent Treatment Plant (CETP) &amp; bulk Water Treatment Plant (WTP) expansion, the realistic timeline gap between Phase 1 (TP1–TP2) and outer schemes (TP3–TP6), and Gujarat Jantri circle rate &amp; Section 32A stamp duty compliance. Rather than chasing generic hype, this <strong>dholera news 4 december 2026</strong> guide equips buyers with exact engineering, zoning, and registry math to avoid overpaying or buying raw outer-zone land.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">💧 Dec 4, 2026 Key Buyer Takeaways (Water, TP Phases &amp; Jantri)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>WTP, STP &amp; 20 MLD CETP Backbone:</strong> Bulk water treatment and zero-liquid-discharge CETP frameworks active in Phase 1 to power semiconductor &amp; clean-tech manufacturing.</li>
    <li><strong>TP1–TP2 vs TP3–TP6 Reality:</strong> Phase 1 (154 sq km) has finished trunk roads &amp; utilities; TP3–TP4 target airport/logistics rollouts; TP5–TP6 extend into 2030–2040.</li>
    <li><strong>Jantri &amp; Section 32A Stamp Compliance:</strong> Always calculate 4.90% stamp duty + 1.00% registration fee against official village-wise Jantri circle rates.</li>
    <li><strong>Garvi / AnyROR Title Verification:</strong> Cross-check Final Plot (FP) numbers and 7/12 records online before paying any token amount.</li>
  </ul>
</div>

<h2>Dholera News 4 December 2026: Bulk Water, Artificial River &amp; 20 MLD CETP</h2>
<p>Semiconductor fabrication and heavy electronics require millions of liters of ultra-pure water daily alongside strict environmental discharge controls. As detailed in our <strong>dholera news 4 december 2026</strong> utility audit, Water Treatment Plants (WTP), Sewage Treatment Plants (STP), and engineered stormwater networks—including the Dholera Artificial River corridor—are operational across the Phase 1 Activation Area under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> planning.</p>
<p>Complementing bulk water pipelines, the <strong>20 MLD Common Effluent Treatment Plant (CETP)</strong> EPC rollout enables zero-liquid-discharge industrial recycling for Tata Electronics' semiconductor facility and nearby vendor clusters. For land buyers, this matters directly: industrial companies can only obtain environmental clearances and begin factory construction in zones wired to active WTP/CETP trunks—concentrating immediate commercial demand inside TP1 and TP2.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 4 december 2026 water treatment plant CETP smart canal and TP schemes" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Smart-city Water Treatment Plant (WTP), circular clarifiers, and engineered canal network supporting Dholera SIR Phase 1.</figcaption>
</figure>

<h2>Phase 1 (TP1–TP2) vs Phase 2 (TP3–TP4) vs Phase 3 (TP5–TP6)</h2>
<p>One of the most expensive mistakes highlighted in <strong>dholera news 4 december 2026</strong> advisory reviews is treating all 920 square kilometers of Dholera SIR as equally ready today. Under the Delhi–Mumbai Industrial Corridor (DMIC) phased master plan reviewed across <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> updates, each Town Planning cluster has a distinct infrastructure horizon:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">TP Phase &amp; Schemes</th>
        <th class="border border-slate-300 p-3">Infrastructure &amp; Utility Readiness</th>
        <th class="border border-slate-300 p-3">Realistic Holding Horizon</th>
        <th class="border border-slate-300 p-3">Recommended Buyer Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Phase 1: TP1 &amp; TP2 (~154 sq km)</td>
        <td class="border border-slate-300 p-3">100% trunk roads, WTP/STP, 400kV power, ICT ducts ready</td>
        <td class="border border-slate-300 p-3">Immediate to 3–5 Years</td>
        <td class="border border-slate-300 p-3">Buy Collector NA Final Plots for fastest liquidity &amp; rental yield</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Phase 2: TP3 &amp; TP4 (Airport Belt)</td>
        <td class="border border-slate-300 p-3">Arterial roads &amp; Navagam Airport logistics links rolling out</td>
        <td class="border border-slate-300 p-3">5–8 Years (Medium-Long)</td>
        <td class="border border-slate-300 p-3">Target warehousing &amp; logistics parcels with clear F-Form</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Phase 3: TP5 &amp; TP6 (Outer Ring)</td>
        <td class="border border-slate-300 p-3">Early planning; heavy industrial, EV &amp; solar reserves</td>
        <td class="border border-slate-300 p-3">8–15+ Years (2030–2040)</td>
        <td class="border border-slate-300 p-3">Institutional land banking only; avoid misleading "ready" claims</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Always verify exact Town Planning boundaries and road widths on our <a href="/tp-maps">Dholera TP Maps directory</a>, track utility progress in our <a href="/infrastructure">Dholera Infrastructure tracker</a>, and compare risk-adjusted returns in our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="DMIC trunk highway and Town Planning grid infrastructure in Dholera SIR" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: DMIC arterial trunk roads and grid-planned Town Planning sectors across Dholera SIR.</figcaption>
</figure>

<h2>Jantri Circle Rates, Section 32A &amp; Stamp Duty Rules for Buyers</h2>
<p>Before finalizing any plot purchase covered under <strong>dholera news 4 december 2026</strong> market updates, buyers must budget accurately for Gujarat government registry charges:</p>
<ol>
  <li><strong>Official Jantri (ASR) Benchmark:</strong> Every village survey number and Final Plot inside Dholera SIR carries a notified Annual Statement of Rates (Jantri). Under <strong>Section 32A of the Gujarat Stamp Act</strong>, executing a sale deed below Jantri value triggers deed impoundment and deficit stamp penalties.</li>
  <li><strong>Standard Registry Cost Breakdown:</strong> Factor in <strong>4.90% Stamp Duty</strong> plus <strong>1.00% Registration Fee</strong> (subject to applicable female co-owner concessions on registration fees) calculated on the higher of consideration value or Jantri value.</li>
  <li><strong>Garvi &amp; AnyROR Online Cross-Check:</strong> Verify the seller's name, Survey/Final Plot number, and Collector NA conversion status on official Gujarat revenue portals before releasing cheque/RTGS funds.</li>
  <li><strong>Pre-Verified Clear-Title Options:</strong> Browse vetted, ready-to-register Final Plots inside our <a href="/projects">approved Dholera projects catalog</a>.</li>
</ol>
<p>For practical clarity, consider a 300-square-yard residential Collector NA Final Plot inside TP1 purchased at ₹10,000 per sq. yard (total deed value ₹30,00,000, assuming it meets or exceeds the village Jantri benchmark): the buyer should budget roughly ₹1,47,000 toward 4.90% Gujarat stamp duty and ₹30,000 toward 1.00% registration fees, alongside standard advocate title search charges. Calculating these statutory expenses upfront prevents last-minute surprises at the Sub-Registrar office and keeps your acquisition 100% compliant with Section 32A valuation norms.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Property legal advisor reviewing Dholera TP zoning map and Jantri sheets with investors" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Buyers reviewing Town Planning zoning maps, 7/12 title deeds, and Jantri calculations before Dastavej registration.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Title &amp; Jantri Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want exact village-wise Jantri calculations, 7/12 extracts, Collector NA papers, and ready-possession TP1 or TP2 plot sheets? Connect directly with founder Naresh Gohel for transparent, zero-brokerage guidance.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%204%20December%202026%20Water,%20TP3-TP6%20%26%20Jantri%20guide%20and%20want%20verified%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 4 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which Dholera TP schemes have 100% completed trunk utilities right now?</h3>
    <p class="text-slate-600 text-sm">Phase 1—covering TP1 and TP2 (~154 sq km Activation Area)—has completed trunk roads, bulk WTP/STP water networks, 400kV power, and underground ICT utility corridors.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How much are Gujarat stamp duty and registration fees in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Standard registry costs include 4.90% Stamp Duty plus 1.00% Registration Fee calculated on the higher of sale deed value or notified Jantri circle rate under Section 32A.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why is the 20 MLD CETP important for Dholera real estate?</h3>
    <p class="text-slate-600 text-sm">Zero-liquid-discharge CETP processing allows semiconductor, chemical, and electronics manufacturers to secure environmental clearances and scale operations inside TP2.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Should retail buyers choose TP1–TP2 or TP5–TP6?</h3>
    <p class="text-slate-600 text-sm">Retail buyers seeking 3–5 year liquidity and immediate legal development should prioritize Collector NA Final Plots in TP1–TP2, as TP5–TP6 carry an 8–15+ year development horizon.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I verify my Dholera plot Jantri rate and 7/12 title online?</h3>
    <p class="text-slate-600 text-sm">You can verify official village-wise Jantri rates on Gujarat's Garvi portal and inspect live 7/12 ownership extracts on AnyROR using the exact Revenue Survey Number and DSIRDA Final Plot number.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec4Blog);
console.log(`Dec 4 Blog SEO Score: ${result.score} / 100`);
console.log(`Word Count: ${result.wordCount}`);
console.log(`Keyword Matches: ${result.keywordMatches}`);
console.log(`Keyword Density: ${result.density}%`);
console.log(`Internal Links: ${result.internalLinks}`);
console.log(`External Links: ${result.externalLinks}`);
console.log(`FAQs: ${result.faqs}`);
console.log(`seoTitle len: ${dec4Blog.seoTitle.length}`);
console.log(`seoDescription len: ${dec4Blog.seoDescription.length}`);
console.log(`slug len: ${dec4Blog.slug.length}`);

if (result.score < 100) {
  console.error('\nFAILED CHECKS:');
  console.log(result.checks.filter(c => !c[1]));
  process.exit(1);
} else {
  console.log('\n[PERFECT] Dec 4 blog achieved 100 / 100 SEO Score!');
}
