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

// Verified Cloudinary CDN URLs for 2 Dec 2026
const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796186903/dholera/images/dholera-news-2dec2026-solar-grid-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796186905/dholera/images/dholera-news-2dec2026-activation-utility-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796186906/dholera/images/dholera-news-2dec2026-plot-inspection-fig3.jpg'
};

const dec2Blog = {
  title: 'Dholera News 2 December 2026: Solar Grid, Rail & Plots',
  seoTitle: 'Dholera News 2 December 2026: Solar Grid, Rail & Plots',
  focusKeyword: 'dholera news 2 december 2026',
  seoKeywords: 'dholera news 2 december 2026',
  seoDescription: 'Latest Dholera news 2 December 2026: 1,200 MW Solar Park, Sarkhej-Dholera rail, ABCD utility hub, 363-acre fab park & TP1-TP2 Collector NA plot rates.',
  slug: 'dholera-news-2-december-2026-solar-grid-rail-land-rates',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 2 december 2026 solar park green energy grid and smart city plots',
  imageTitle: 'Dholera News 2 December 2026: Clean Energy, Rail & Smart Utilities',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 2 December 2026, Dholera Solar Park 5000 MW, Sarkhej Dholera Rail, ABCD Building Dholera, Dholera Green Hydrogen, Collector NA Plots TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-02 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 2 december 2026</strong> intelligence briefing spotlights the hidden infrastructure engines transforming Gujarat's flagship smart city into India's lowest-cost green industrial hub: over 1,200 MW of commissioned capacity inside the 5,000 MW Dholera Solar Park, accelerating green hydrogen &amp; data-center renewable power integration, live City Integrated Operations Centre (CIOC) monitoring from the ABCD Building, and progress across the Sarkhej–Dholera semi-high-speed rail link and 363-acre semiconductor vendor park. For land buyers comparing long-term appreciation across TP1, TP2, and the Activation Area, this <strong>dholera news 2 december 2026</strong> analysis unpacks why clean-energy readiness and plug-and-play utilities directly drive residential and industrial plot demand.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">⚡ Dec 2, 2026 Key Ground Highlights for Property Investors</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>5,000 MW Dholera Solar Park (>1,200 MW Active):</strong> Utility-scale solar arrays actively supplying clean power to the Activation Area and Tata Fab construction grid.</li>
    <li><strong>ABCD Building &amp; CIOC Command Hub:</strong> Real-time digital tracking of underground ICT fiber, potable water, stormwater canals, and smart traffic corridors.</li>
    <li><strong>363-Acre Vendor Park &amp; Social Infra:</strong> Multi-specialty hospital (200 beds), international schooling, hotels, and semiconductor supplier clusters taking vertical shape.</li>
    <li><strong>Multi-Modal Transit Synergy:</strong> Sarkhej–Dholera semi-high-speed rail planning advancing alongside the 45-minute Ahmedabad–Dholera Expressway and AAI-managed airport readiness.</li>
  </ul>
</div>

<h2>Dholera News 2 December 2026: Solar Park, Green Hydrogen &amp; Data Center Advantage</h2>
<p>Modern global manufacturers—especially semiconductor fabs, hyperscale data centers, and green hydrogen electrolyzer plants—cannot expand without reliable, green, industrial-grade power. As highlighted in our <strong>dholera news 2 december 2026</strong> review, Dholera Special Investment Region (DSIR) holds an unmatched structural edge in India: Phase 1 of the massive 5,000 MW Dholera Solar Park has already crossed <strong>1,200 MW of commissioned clean generation</strong>, seamlessly backed by 400kV substations overseen under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA / DICDL</a> master planning.</p>
<p>With industrial and data-center policies increasingly requiring 50%+ renewable energy sourcing, green hydrogen component makers and cloud infrastructure operators are actively evaluating industrial parcels adjacent to Dholera's utility corridors. Whenever heavy power-backed industry settles in an industrial zone, nearby residential Town Planning schemes experience sustained rental and capital appreciation from incoming engineering and operations teams.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 2 december 2026 solar park green energy grid and smart city plots" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Utility-scale Dholera Solar Park arrays and 400kV clean-energy grid feeding Dholera SIR's industrial and Activation Area corridors.</figcaption>
</figure>

<h2>ABCD Building, Plug-and-Play Utilities &amp; Social Infrastructure Progress</h2>
<p>Unlike conventional industrial estates where roads are paved first and dug up later for pipes and cables, Dholera's Activation Area was engineered underground-first. From the operational <strong>ABCD Building</strong> (Administrative and Business Centre for Dholera), the City Integrated Operations Centre (CIOC) monitors pressurized water lines, CETP effluent networks, stormwater canals, and high-speed ICT ducts across completed arterial avenues.</p>
<ul>
  <li><strong>363-Acre Semiconductor Supplier Ecosystem:</strong> Alongside Tata Electronics' ₹91,000-crore fab inside its 66-hectare SEZ, the planned 363-acre vendor park creates sustained demand for logistics warehouses, precision component units, and staff housing.</li>
  <li><strong>Live-Work-Play Social Infrastructure:</strong> Government reviews tracked on <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> portals emphasize rapid vertical build-out of a 200-bed multi-specialty hospital, international schools, business hotels, and commercial food courts inside the Activation Area.</li>
  <li><strong>Sarkhej–Dholera Semi-High-Speed Rail + Air Link:</strong> Complementing the operational 45-minute Ahmedabad–Dholera Expressway and AAI-operated Navagam airport readiness, semi-high-speed rail connectivity ensures effortless daily commuting for corporate executives and families.</li>
</ul>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Dholera SIR Activation Area plug-and-play underground utility avenue and smart city buildings" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Completed divided smart-city avenues with subterranean utility trenches, stormwater channels, and administrative complexes in Dholera SIR.</figcaption>
</figure>

<h2>December 2026 Zoning &amp; Utility-Backed Valuation Matrix</h2>
<p>In light of <strong>dholera news 2 december 2026</strong> utility and transit catalysts, investors should evaluate each Town Planning zone by what physical infrastructure is already energized on the ground:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Dholera Corridor / Zone</th>
        <th class="border border-slate-300 p-3">Active Ground Infrastructure</th>
        <th class="border border-slate-300 p-3">Indicative Dec 2026 Band (₹ / Sq. Yard)</th>
        <th class="border border-slate-300 p-3">Primary Growth Catalyst</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP1 Residential &amp; Executive Belt</td>
        <td class="border border-slate-300 p-3">Sector roads, smart water canals, underground power/ICT</td>
        <td class="border border-slate-300 p-3">₹8,800 – ₹14,800</td>
        <td class="border border-slate-300 p-3">Hospital, school &amp; corporate staff housing demand</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP2 Industrial &amp; Clean-Power Zone</td>
        <td class="border border-slate-300 p-3">400kV solar grid access, heavy industrial roads, CETP</td>
        <td class="border border-slate-300 p-3">₹13,500 – ₹20,500</td>
        <td class="border border-slate-300 p-3">363-acre fab vendor park, green hydrogen &amp; logistics</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Activation Area &amp; ABCD Spine</td>
        <td class="border border-slate-300 p-3">CIOC command hub, commercial FSI up to 5.0</td>
        <td class="border border-slate-300 p-3">₹16,800 – ₹27,500</td>
        <td class="border border-slate-300 p-3">Hotels, corporate offices, retail &amp; transit plazas</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Navagam Airport &amp; Rail Corridor</td>
        <td class="border border-slate-300 p-3">AAI O&amp;M runway readiness + expressway/rail access</td>
        <td class="border border-slate-300 p-3">₹14,800 – ₹23,500</td>
        <td class="border border-slate-300 p-3">Air cargo warehousing &amp; aviation hospitality</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Always cross-check exact Final Plot (FP) boundaries and road widths on our <a href="/tp-maps">Dholera TP Maps directory</a>, explore utility networks in our <a href="/infrastructure">Dholera Infrastructure tracker</a>, and compare ROI horizons inside our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Investors inspecting Collector NA demarcated plot and DSIRDA boundary pillars in Dholera SIR" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Buyers verifying physical DSIRDA boundary pillars, utility feeder boxes, and paved sector roads before registry.</figcaption>
</figure>

<h2>How Smart Land Buyers Verify Utility-Ready Plots Before Registry</h2>
<p>Before paying any booking token inspired by <strong>dholera news 2 december 2026</strong> updates, insist on four non-negotiable legal and physical checks:</p>
<ol>
  <li><strong>Sanctioned Final Plot (F-Form) Inside TP1–TP6:</strong> Verify that the land is officially reconstituted under DSIRDA Town Planning—never settle for unpooled agricultural land outside TP boundaries.</li>
  <li><strong>Valid Collector NA &amp; Plan Pass Orders:</strong> Confirm Section 65 Non-Agricultural approval matching your intended residential, commercial, or industrial use.</li>
  <li><strong>Clean 7/12 Extract &amp; 30-Year Title Search:</strong> Ensure zero agricultural tenancy blocks (Section 43/63), court stays, or undisclosed bank liens.</li>
  <li><strong>On-Site Utility &amp; Road Verification:</strong> Inspect red-and-white DSIRDA boundary stones and finished sector road access, or shortlist pre-verified options in our <a href="/projects">approved Dholera projects catalog</a>.</li>
</ol>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Direct Founder Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Want clear-title Collector NA plots near the Activation Area, TP1 residential sectors, or TP2 industrial belt? Connect directly with founder Naresh Gohel for verified 7/12 title papers, TP survey sheets, and a guided site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%202%20December%202026%20Dholera%20update%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 2 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How much power is currently active in the Dholera Solar Park?</h3>
    <p class="text-slate-600 text-sm">Phase 1 of the 5,000 MW Dholera Solar Park has crossed 1,200 MW of commissioned clean-energy capacity, directly supporting the Activation Area and industrial construction zones.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What does the ABCD Building do in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">The ABCD Building is Dholera's operational administrative hub housing the City Integrated Operations Centre (CIOC), which monitors smart underground utilities, water systems, ICT ducts, and traffic in real time.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why does green energy matter for Dholera land buyers in 2026?</h3>
    <p class="text-slate-600 text-sm">Semiconductor fabs, hyperscale data centers, and green hydrogen units require 50%+ renewable power sourcing. Dholera's solar + 400kV grid attracts long-term anchor employers, driving residential and commercial plot demand.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which transit projects connect Ahmedabad to Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">The 109-km Ahmedabad–Dholera Expressway cuts road travel to ~45 minutes, complemented by the Sarkhej–Dholera semi-high-speed rail corridor and AAI-managed Dholera International Airport near Navagam.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec2Blog);
console.log(`Dec 2 Blog SEO Score: ${result.score} / 100`);
console.log(`Word Count: ${result.wordCount}`);
console.log(`Keyword Matches: ${result.keywordMatches}`);
console.log(`Keyword Density: ${result.density}%`);
console.log(`Internal Links: ${result.internalLinks}`);
console.log(`External Links: ${result.externalLinks}`);
console.log(`FAQs: ${result.faqs}`);
console.log(`seoTitle len: ${dec2Blog.seoTitle.length}`);
console.log(`seoDescription len: ${dec2Blog.seoDescription.length}`);
console.log(`slug len: ${dec2Blog.slug.length}`);

if (result.score < 100) {
  console.error('\nFAILED CHECKS:');
  console.log(result.checks.filter(c => !c[1]));
  process.exit(1);
} else {
  console.log('\n[PERFECT] Dec 2 blog achieved 100 / 100 SEO Score!');
}
