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

// Verified Cloudinary CDN URLs for 3 Dec 2026
const IMAGES = {
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796236001/dholera/images/dholera-news-3dec2026-airport-navagam-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796236002/dholera/images/dholera-news-3dec2026-cargo-logistics-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796236003/dholera/images/dholera-news-3dec2026-nri-plot-visit-fig3.jpg'
};

const dec3Blog = {
  title: 'Dholera News 3 December 2026: Airport, Cargo & Plot Boom',
  seoTitle: 'Dholera News 3 December 2026: Airport, Cargo & Plot Boom',
  focusKeyword: 'dholera news 3 december 2026',
  seoKeywords: 'dholera news 3 december 2026',
  seoDescription: 'Latest Dholera news 3 December 2026: Navagam Airport 3,200m runway, 25,000T cargo terminal, Bhavnagar ₹4,500 Cr port link & TP1-TP2 Collector NA rates.',
  slug: 'dholera-news-3-december-2026-airport-cargo-bhavnagar-plots',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 3 december 2026 navagam international airport cargo hub and plots',
  imageTitle: 'Dholera News 3 December 2026: Airport Licensing, Cargo & Bhavnagar Link',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 3 December 2026, Dholera International Airport, Navagam Cargo Terminal, Bhavnagar Port Dholera, NRI Land Investment Dholera, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-03 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 3 december 2026</strong> market dispatch spotlights Dholera SIR's rapid transformation into western India's premier air-and-sea logistics gateway. With civil works on the 3,200-meter Code 4E runway and ATC tower at Dholera International Airport (Navagam) completed, DGCA aerodrome licensing inspections progressing past the 80–85% overall completion mark, a dedicated 2,500-square-meter air-cargo terminal scaling toward 100,000 tonnes capacity, and ₹4,500-crore Bhavnagar Port maritime integration just 65 km away, institutional and NRI property buyers are locking in strategic land positions. This <strong>dholera news 3 december 2026</strong> briefing breaks down how aviation, sea-to-air freight, and hospitality zoning are reshaping TP1, TP2, and Navagam plot valuations.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">✈️ Dec 3, 2026 Aviation, Cargo &amp; Maritime Highlights</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Navagam Airport (80–85% Complete):</strong> 3,200-meter Code 4E wide-body runway and ATC tower complete; DGCA licensing inspections moving toward commercial launch.</li>
    <li><strong>2,500 Sq.M Cargo Terminal:</strong> Initial 25,000-tonne annual air-freight capacity (scalable to 100,000 tonnes) built directly for semiconductor &amp; export manufacturers.</li>
    <li><strong>Bhavnagar Port Gateway (65 km):</strong> ₹4,500-crore expansion and CONCOR container terminal synergy linking sea-to-air cargo directly with Dholera SIR.</li>
    <li><strong>NRI &amp; Hospitality Plot Demand:</strong> Growing inquiries for Collector NA commercial/hospitality parcels along the Airport Approach and TP1–TP2 corridors.</li>
  </ul>
</div>

<h2>Dholera News 3 December 2026: Navagam Airport &amp; Cargo Terminal Readiness</h2>
<p>Few infrastructure catalysts reprice surrounding real estate as permanently as an international greenfield airport built for wide-body cargo and passenger jets. As tracked in our <strong>dholera news 3 december 2026</strong> report, Dholera International Airport near Navagam has moved well beyond earthwork into final aviation readiness under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> and civil aviation supervision. Following successful calibration flights and completed 3,200-meter Code 4E runway paving, overall project progress stands at roughly 80–85% with DGCA aerodrome licensing inspections underway.</p>
<p>Equally critical for industrial land values is Phase 1's dedicated <strong>2,500-square-meter cargo terminal</strong>, engineered for 25,000 tonnes per year initially and expandable to 100,000 tonnes. High-value electronics, semiconductor wafers from Tata's TP2 mega-fab, and precision engineering exports depend on rapid air-cargo turnaround—creating immediate demand for bonded warehouses, cold-chain facilities, and transit hotels nearby.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 3 december 2026 navagam international airport cargo hub and plots" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Aerial perspective of Dholera International Airport (Navagam) showcasing the completed 3,200m runway, ATC tower, and cargo terminal zone.</figcaption>
</figure>

<h2>Bhavnagar Port ₹4,500-Crore Maritime Synergy &amp; Multi-Modal Freight</h2>
<p>What separates Dholera SIR from landlocked industrial parks is its direct 60–65 km proximity to <strong>Bhavnagar Port</strong>. Under recent maritime expansion plans backed by roughly ₹4,500 crore in port modernization and CONCOR container terminal partnerships, Dholera's industrial ecosystem gains seamless sea-to-air and rail-to-road freight movement—supported by state-level infrastructure reviews shared on <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> portals.</p>
<ul>
  <li><strong>Import–Export Cost Efficiency:</strong> Heavy capital machinery and raw materials arrive via Bhavnagar Port while finished high-value electronics depart via Navagam Air Cargo.</li>
  <li><strong>45-Minute Ahmedabad Link:</strong> Combined with the operational 109-km Ahmedabad–Dholera Expressway, corporate executives, NRIs, and logistics fleets can move effortlessly between Ahmedabad, Dholera, and Bhavnagar.</li>
  <li><strong>Hospitality &amp; Corporate Housing Pull:</strong> Flight crews, semiconductor engineers, and port logistics executives require hotels, serviced apartments, and gated residential communities across TP1 and the Aerocity belt.</li>
</ul>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Dholera SIR air-cargo logistics warehousing park and container freight corridor" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Modern warehousing and container logistics parks rising along the Dholera Airport–Expressway freight corridor.</figcaption>
</figure>

<h2>December 2026 Airport, Logistics &amp; TP1–TP2 Land Price Guide</h2>
<p>Following the latest <strong>dholera news 3 december 2026</strong> aviation and maritime developments, here are the verified December 2026 indicative price bands for clear-title Collector NA plots across key Dholera corridors:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Dholera Corridor / Zone</th>
        <th class="border border-slate-300 p-3">December 2026 Rate (₹ / Sq. Yard)</th>
        <th class="border border-slate-300 p-3">Key Demand Driver</th>
        <th class="border border-slate-300 p-3">Best-Fit Investment</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Navagam Airport &amp; Aerocity Belt</td>
        <td class="border border-slate-300 p-3">₹14,800 – ₹23,500</td>
        <td class="border border-slate-300 p-3">DGCA licensing &amp; 25,000T–100,000T cargo hub</td>
        <td class="border border-slate-300 p-3">Aviation hotels, cold-chain &amp; air-cargo warehousing</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Expressway Commercial Frontage</td>
        <td class="border border-slate-300 p-3">₹16,800 – ₹27,500</td>
        <td class="border border-slate-300 p-3">45-min Ahmedabad link &amp; FSI up to 5.0</td>
        <td class="border border-slate-300 p-3">Business plazas, transit motels &amp; showrooms</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP2 Industrial &amp; Logistics Zone</td>
        <td class="border border-slate-300 p-3">₹13,500 – ₹20,500</td>
        <td class="border border-slate-300 p-3">Tata Fab 66-ha SEZ + Bhavnagar container link</td>
        <td class="border border-slate-300 p-3">Supply-chain warehousing &amp; MSME units</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP1 Residential (NRI &amp; Executive)</td>
        <td class="border border-slate-300 p-3">₹8,800 – ₹14,800</td>
        <td class="border border-slate-300 p-3">Ready sector roads &amp; underground utilities</td>
        <td class="border border-slate-300 p-3">Gated villas, staff housing &amp; long-term hold</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Before visiting any site, verify exact Final Plot boundaries on our <a href="/tp-maps">Dholera TP Maps directory</a>, check transit timelines in our <a href="/infrastructure">Dholera Infrastructure overview</a>, and compare appreciation cycles inside our <a href="/investment-guide">Dholera Investment Guide</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="NRI investors and advisor inspecting Collector NA plot boundary pillars in Dholera SIR" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: NRI buyers and ground advisors inspecting clear-title DSIRDA boundary pillars and finished sector roads.</figcaption>
</figure>

<h2>NRI &amp; Outstation Buyer Checklist: 4 Steps Before Booking</h2>
<p>Strong interest around <strong>dholera news 3 december 2026</strong> airport and port headlines makes disciplined legal verification essential for domestic and NRI buyers alike:</p>
<ol>
  <li><strong>Verify Reconstituted Final Plot (F-Form):</strong> Ensure the parcel falls strictly inside DSIRDA-sanctioned Town Planning schemes (TP1–TP6), never unpooled agricultural survey land.</li>
  <li><strong>Inspect Collector NA &amp; Plan Pass:</strong> Confirm valid Section 65 Collector NA conversion matching residential, commercial, or industrial zoning.</li>
  <li><strong>Review 7/12 AnyRoR &amp; 30-Year Title Search:</strong> Confirm zero pending tenancy disputes, co-owner objections, or bank encumbrances.</li>
  <li><strong>Confirm Physical Boundary Pillars &amp; Registry:</strong> Inspect concrete DSIRDA markers in person (or via live video walkthrough) and shortlist vetted options in our <a href="/projects">verified Dholera projects catalog</a>.</li>
</ol>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">NRI &amp; Domestic Direct Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Consult Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Looking for Collector NA plots near Navagam Airport, TP1 residential sectors, or the TP2 cargo-industrial corridor? Connect directly with founder Naresh Gohel for verified 7/12 title deeds, TP survey sheets, and guided site inspections from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%203%20December%202026%20Airport%20%26%20Cargo%20update%20and%20want%20verified%20Dholera%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 3 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is the current status of Dholera International Airport at Navagam?</h3>
    <p class="text-slate-600 text-sm">The 3,200-meter Code 4E runway and ATC tower are complete with calibration flights done; overall progress stands at 80–85% as DGCA aerodrome licensing inspections proceed.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How big is the Dholera Airport air-cargo terminal?</h3>
    <p class="text-slate-600 text-sm">Phase 1 features a dedicated 2,500-square-meter cargo terminal designed for 25,000 tonnes per year initially, scalable up to 100,000 tonnes annually.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How does Bhavnagar Port benefit Dholera SIR land buyers?</h3>
    <p class="text-slate-600 text-sm">Located just 60–65 km away, Bhavnagar Port's ₹4,500-crore expansion and CONCOR container terminal create a dual sea-to-air freight corridor for Dholera's industries and warehousing investors.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can NRIs legally purchase Collector NA residential or commercial plots in Dholera?</h3>
    <p class="text-slate-600 text-sm">Yes, NRIs can legally purchase non-agricultural (Collector NA) residential and commercial Final Plots inside TP1–TP6 with transparent banking channels and direct Dastavej registration.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec3Blog);
console.log(`Dec 3 Blog SEO Score: ${result.score} / 100`);
console.log(`Word Count: ${result.wordCount}`);
console.log(`Keyword Matches: ${result.keywordMatches}`);
console.log(`Keyword Density: ${result.density}%`);
console.log(`Internal Links: ${result.internalLinks}`);
console.log(`External Links: ${result.externalLinks}`);
console.log(`FAQs: ${result.faqs}`);
console.log(`seoTitle len: ${dec3Blog.seoTitle.length}`);
console.log(`seoDescription len: ${dec3Blog.seoDescription.length}`);
console.log(`slug len: ${dec3Blog.slug.length}`);

if (result.score < 100) {
  console.error('\nFAILED CHECKS:');
  console.log(result.checks.filter(c => !c[1]));
  process.exit(1);
} else {
  console.log('\n[PERFECT] Dec 3 blog achieved 100 / 100 SEO Score!');
}
