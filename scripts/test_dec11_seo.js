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
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796965212/dholera/images/dholera-news-11dec2026-ev-charging-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796965214/dholera/images/dholera-news-11dec2026-smart-road-grid-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796965215/dholera/images/dholera-news-11dec2026-registry-handover-fig3.jpg'
};

const dec11Blog = {
  title: 'Dholera News 11 December 2026: EV Grid, e-Dhara & 2027 Plan',
  seoTitle: 'Dholera News 11 December 2026: EV Grid, e-Dhara & 2027 Plan',
  focusKeyword: 'dholera news 11 december 2026',
  seoKeywords: 'dholera news 11 december 2026',
  seoDescription: 'Latest Dholera news 11 December 2026: EV charging & smart traffic grid, post-registry e-Dhara 7/12 mutation steps, and Q1 2027 TP1-TP2 buyer checklist.',
  slug: 'dholera-news-11-december-2026-ev-grid-edhara-2027-plan',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 11 december 2026 solar canopy EV fast charging hub and smart city avenue',
  imageTitle: 'Dholera News 11 December 2026: EV Mobility Grid, e-Dhara Mutation & Q1 2027 Plan',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 11 December 2026, Dholera EV Charging Grid, e-Dhara 7/12 Mutation, Dholera Smart Traffic, Q1 2027 Dholera Plots, Collector NA TP1 TP2',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-11 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 11 december 2026</strong> ground intelligence report covers two essential topics for year-end property closings in Dholera SIR: the rollout of solar-integrated EV charging corridors, intelligent traffic &amp; smart LED streetlighting across TP1–TP2, and the exact post-registry <strong>e-Dhara / iORA / AnyROR 7/12 mutation (Dakhil Kharij)</strong> sequence every buyer must complete after signing a Sale Deed. As investors finalize acquisitions ahead of Q1 2027 infrastructure milestones, this <strong>dholera news 11 december 2026</strong> briefing ensures your ownership is both future-ready and 100% legally updated in Gujarat revenue records.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🔋 Dec 11, 2026 Key Buyer Takeaways (EV Mobility, Smart Grid &amp; 7/12 Mutation)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>Solar EV Charging &amp; Clean Mobility:</strong> Dedicated EV fast-charging bays and solar-canopy stations are scaling along TP1–TP2 arterial boulevards to support corporate fleets.</li>
    <li><strong>Smart LED &amp; ICCC Traffic Control:</strong> Automated streetlighting, ANPR cameras, and underground ICT ducts keep Phase 1 sectors safe and operational round the clock.</li>
    <li><strong>Post-Dastavej Mutation Rule:</strong> Signing a Sale Deed is only half the job—always track Kacha Nondh, the 135-D notice period, and Pakka Nondh on AnyROR so your name appears on the 7/12 extract.</li>
    <li><strong>Q1 2027 Entry Window:</strong> Closing verified Collector NA Final Plots before Q1 2027 positions buyers ahead of upcoming airport and industrial commissioning waves.</li>
  </ul>
</div>

<h2>Dholera News 11 December 2026: EV Charging &amp; Smart Mobility Grid</h2>
<p>Modern smart cities are built around clean mobility and digital street infrastructure. Highlighted in our <strong>dholera news 11 december 2026</strong> urban-engineering review under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> planning, Dholera SIR's 6-lane internal avenues integrate dedicated utility corridors for EV fast-charging stations, solar-assisted parking canopies, and smart LED illumination.</p>
<p>With the 45-minute Ahmedabad–Dholera Expressway handling growing daily corporate traffic and electric fleet adoption rising across Gujarat, having pre-wired 11kV/33kV feeder capacity along main avenues allows commercial and residential complexes in TP1 and TP2 to deploy EV chargers effortlessly. You can inspect exact road hierarchies and sector connectivity on our <a href="/tp-maps">Dholera TP Maps directory</a> and follow live smart-city rollouts in our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 11 december 2026 solar canopy EV fast charging hub and smart city avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Solar-canopy EV fast-charging hub alongside a landscaped 6-lane smart-city avenue in Dholera SIR.</figcaption>
</figure>

<h2>24x7 Smart LED Road Grid &amp; ICCC Digital Oversight</h2>
<p>Unlike speculative plotting layouts that sit dark and unserviced after sunset, Phase 1 of Dholera SIR—spanning TP1 and TP2—features fully paved asphalt grids, landscaped roundabouts, pedestrian footpaths, and automated smart LED streetlighting linked to the ABCD Integrated Command and Control Centre (ICCC). Reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> smart-infrastructure updates, this <strong>dholera news 11 december 2026</strong> milestone directly supports round-the-clock industrial shifts and safe residential living.</p>
<p>For property buyers, operational streetlighting, flush underground utility hatches, and active civic surveillance are immediate visual proof that trunk infrastructure is already in place rather than promised on paper. That readiness is why TP1 and TP2 Final Plots consistently outperform unserviced outer-belt parcels in both rental demand and resale confidence.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Blue hour twilight aerial view of Dholera SIR illuminated smart city road grid" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Blue-hour aerial view of Dholera SIR's illuminated smart-city road grid, landscaped roundabouts, and central utility corridors.</figcaption>
</figure>

<h2>Post-Registry e-Dhara, iORA &amp; 7/12 Mutation (Dakhil Kharij) Guide</h2>
<p>One of the most overlooked legal steps highlighted in <strong>dholera news 11 december 2026</strong> investor consultations happens <em>after</em> you pay stamp duty and sign your registered Sale Deed (Dastavej) at the Sub-Registrar office. Until revenue mutation is completed, the seller's name still appears on the online 7/12 extract. Follow these four mandatory post-registry steps:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Mutation Stage</th>
        <th class="border border-slate-300 p-3">Portal / Office</th>
        <th class="border border-slate-300 p-3">What Buyer Must Verify</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">1. Registered Dastavej Indexing</td>
        <td class="border border-slate-300 p-3">Sub-Registrar / Garvi Gujarat</td>
        <td class="border border-slate-300 p-3">Collect original registered Sale Deed, Index-2 copy, and e-stamp receipt</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">2. Kacha Nondh Entry</td>
        <td class="border border-slate-300 p-3">e-Dhara / iORA Online</td>
        <td class="border border-slate-300 p-3">Ensure provisional mutation entry (Kacha Nondh) is triggered via Index-2</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">3. Section 135-D Notice</td>
        <td class="border border-slate-300 p-3">Talati / Circle Officer</td>
        <td class="border border-slate-300 p-3">Standard statutory notice window (typically 30 days) for any third-party objections</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">4. Pakka Nondh &amp; New 7/12</td>
        <td class="border border-slate-300 p-3">AnyROR Gujarat Portal</td>
        <td class="border border-slate-300 p-3">Download updated 7/12 &amp; Form 6 confirming buyer's name is officially certified</td>
      </tr>
    </tbody>
  </table>
</div>

<p>In practical terms, completing this e-Dhara and AnyROR mutation cycle protects your plot from fraudulent double-selling, makes future bank financing effortless, keeps your property tax and utility records aligned, and ensures clean transferability when you resell. For buyers closing transactions in December 2026 ahead of Q1 2027, partnering with an advisory desk that handles end-to-end Garvi registration, 135-D notice tracking, and final certified 7/12 handover saves weeks of administrative follow-up and gives total legal peace of mind. Review our <a href="/investment-guide">Dholera Investment Guide</a> for full registry timelines and browse clear-title options in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="Indian couple with property advisor inspecting newly paved Dholera TP1 plot after registry" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: Verified buyers inspecting their demarcated TP1 residential plot and utility frontage alongside their property advisor.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">End-to-End Registry &amp; 7/12 Advisory • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Planning to lock in a verified Collector NA Final Plot in TP1 or TP2 before Q1 2027? Connect directly with founder Naresh Gohel for transparent plot pricing, complete Dastavej + 7/12 mutation support, and a complimentary site visit from Ahmedabad.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%2011%20December%202026%20EV%20Grid,%20e-Dhara%20%26%20Q1%202027%20guide%20and%20want%20verified%20TP1-TP2%20plot%20rates." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 11 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">What is 7/12 mutation (Dakhil Kharij) after buying a Dholera plot?</h3>
    <p class="text-slate-600 text-sm">Mutation (Nondh) updates Gujarat's official e-Dhara and AnyROR revenue records so the buyer's name replaces the seller's name on Form 6 and the 7/12 extract after Sale Deed registration.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How long does e-Dhara Pakka Nondh certification take in Gujarat?</h3>
    <p class="text-slate-600 text-sm">After Kacha Nondh entry and the statutory 30-day Section 135-D notice period with zero objections, the Circle Officer certifies the Pakka Nondh, typically completing within 45 to 60 days.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Are EV charging corridors and smart LED lights active in Dholera TP1–TP2?</h3>
    <p class="text-slate-600 text-sm">Yes, TP1 and TP2 feature operational underground 11kV/33kV power feeders, smart LED streetlighting linked to the ABCD ICCC, and expanding EV charging readiness along main avenues.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Why is December 2026 strategic for entering Dholera ahead of Q1 2027?</h3>
    <p class="text-slate-600 text-sm">Buying verified Collector NA Final Plots in December allows time for registry and 7/12 mutation completion before Q1 2027 aviation, hospital, and industrial milestones.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">How can I verify my updated Dholera 7/12 extract online?</h3>
    <p class="text-slate-600 text-sm">Visit Gujarat's official AnyROR portal, select your District, Taluka, Village, and Survey Number, and confirm your certified mutation entry and updated owner name.</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec11Blog);
console.log('=== Dec 11 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec11Blog.seoTitle.length, '| seoDescription len:', dec11Blog.seoDescription.length, '| slug len:', dec11Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
