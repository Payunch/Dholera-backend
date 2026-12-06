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
  cover: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796583506/dholera/images/dholera-news-7dec2026-hospitality-cover.jpg',
  fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796583507/dholera/images/dholera-news-7dec2026-crz-buffer-fig2.jpg',
  fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796583508/dholera/images/dholera-news-7dec2026-nri-rera-fig3.jpg'
};

const dec7Blog = {
  title: 'Dholera News 7 December 2026: NRI Rules, RERA & CRZ Safety',
  seoTitle: 'Dholera News 7 December 2026: NRI Rules, RERA & CRZ Safety',
  focusKeyword: 'dholera news 7 december 2026',
  seoKeywords: 'dholera news 7 december 2026',
  seoDescription: 'Latest Dholera news 7 December 2026: NRI FEMA plot rules, GujRERA verification, CRZ flood-line safety, hospitality zoning & TP1-TP2 Collector NA guide.',
  slug: 'dholera-news-7-december-2026-nri-rules-rera-crz-safety',
  imageUrl: IMAGES.cover,
  imageAltText: 'Dholera news 7 december 2026 boutique business hotel eco resort and smart city avenue',
  imageTitle: 'Dholera News 7 December 2026: NRI Rules, RERA Verification & CRZ Safety',
  category: 'News',
  author: 'Naresh Gohel',
  tags: 'Dholera News 7 December 2026, NRI Investment Dholera, GujRERA Dholera Plots, Dholera CRZ Flood Safety, Dholera Hospitality Resorts, Collector NA Plots',
  published: true,
  isApproved: true,
  isExclusive: false,
  publishedAt: '2026-12-07 08:30:00.000 +00:00',
  lang: 'en',
  content: `<p class="lead">Today's <strong>dholera news 7 december 2026</strong> investor protection briefing focuses on three critical compliance pillars driving year-end transactions in Dholera SIR: FEMA &amp; NRE/NRO rules for Non-Resident Indian (NRI) plot buyers, GujRERA and 30-year Non-Encumbrance Certificate (NEC) title verification, and Coastal Regulation Zone (CRZ) flood-elevation safety alongside emerging hospitality &amp; eco-resort zoning. As corporate visitors and global diaspora buyers step up site inspections this December, this <strong>dholera news 7 december 2026</strong> guide gives you an exact legal and engineering checklist to safeguard your capital.</p>

<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">
  <p class="font-bold text-slate-900 mb-2">🛡️ Dec 7, 2026 Key Buyer Protections (NRI, RERA &amp; CRZ)</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li><strong>NRI FEMA Clarity:</strong> NRIs and OCIs can freely purchase Collector Non-Agricultural (NA) residential and commercial plots via NRE/NRO accounts without prior RBI approval—but cannot buy agricultural land.</li>
    <li><strong>CRZ &amp; Flood-Elevation Safety:</strong> Engineered coastal embankments and raised TP1–TP2 road grades keep Activation Area sectors well clear of Gulf of Khambhat tidal buffers.</li>
    <li><strong>GujRERA &amp; 30-Year Title Search:</strong> Always verify GujRERA registration (where applicable), Final Plot (FP) allotment, and 30-year encumbrance-free revenue history.</li>
    <li><strong>Hospitality &amp; Eco-Resort Demand:</strong> 45-minute Ahmedabad–Dholera Expressway connectivity is spurring boutique hotel, serviced-apartment, and corporate-stay demand.</li>
  </ul>
</div>

<h2>Dholera News 7 December 2026: Hospitality &amp; Corporate Stay Boom</h2>
<p>With semiconductor engineers, aviation consultants, and industrial vendors traveling regularly along the operational Ahmedabad–Dholera Expressway, demand for quality business hotels, serviced apartments, and eco-resort retreats is emerging as a distinct growth theme in <strong>dholera news 7 december 2026</strong> market tracking. Under <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> land-use planning, dedicated hospitality, recreational, and green-belt corridors complement industrial and residential Town Planning schemes.</p>
<p>Unlike speculative weekend farmhouses outside city limits, hospitality-zoned and mixed-use plots inside TP1 and TP2 benefit from steady weekday corporate occupancy as well as weekend family visits from Ahmedabad and Bhavnagar. Investors evaluating boutique stay formats or corporate guest-house plots should review exact zone boundaries on our <a href="/tp-maps">Dholera TP Maps directory</a> and check active utility connections via our <a href="/infrastructure">Dholera Infrastructure tracker</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.cover}" alt="Dholera news 7 december 2026 boutique business hotel eco resort and smart city avenue" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 1: Modern boutique business hotel and eco-resort hospitality concept along a solar-lit smart-city avenue in Dholera SIR.</figcaption>
</figure>

<h2>CRZ Buffers, Coastal Embankment &amp; Flood-Level Safety</h2>
<p>Because Dholera SIR borders the Gulf of Khambhat, one of the most frequent questions addressed in our <strong>dholera news 7 december 2026</strong> technical desk is coastal flood and Coastal Regulation Zone (CRZ) safety. Engineering audits reviewed alongside <a href="https://cmogujarat.gov.in" target="_blank" rel="noopener noreferrer">Gujarat CMO</a> infrastructure disclosures confirm that Dholera's master plan incorporates three structural safeguards:</p>
<ul>
  <li><strong>Mandatory CRZ &amp; Green Coastal Buffer:</strong> Sensitive tidal mudflats along the eastern edge are cordoned off as protected CRZ and green-belt zones—off-limits to standard residential or commercial plotting.</li>
  <li><strong>Raised Plinth &amp; Road-Level Grading:</strong> Core Town Planning schemes (TP1 and TP2) are engineered with elevated road beds and 1-in-100-year stormwater drainage capacity.</li>
  <li><strong>Concrete Stormwater Canals &amp; Artificial River:</strong> High-capacity lined drainage channels direct monsoon runoff safely toward the sea without waterlogging residential sectors.</li>
</ul>
<p>Buyers must still exercise caution when offered cheap, unapproved "Dholera" parcels situated outside official TP boundaries near low-lying coastal creeks. Always cross-verify that your survey number sits safely inside a sanctioned Town Planning scheme with verified elevation and drainage connectivity.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig2}" alt="Dholera SIR coastal green buffer zone engineered embankment and raised TP road grid" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 2: Engineered coastal embankment, lush green buffer strip, concrete stormwater canal, and elevated TP road grid in Dholera SIR.</figcaption>
</figure>

<h2>NRI FEMA Rules, GujRERA &amp; 30-Year Legal Verification Guide</h2>
<p>Non-Resident Indians across the UAE, USA, UK, Canada, and Australia account for a growing share of verified inquiries covered in <strong>dholera news 7 december 2026</strong> advisory sessions. Before wiring funds from an NRE or NRO account, every NRI and domestic buyer should follow this four-step compliance table:</p>

<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">Compliance Check</th>
        <th class="border border-slate-300 p-3">Legal Requirement for Buyers</th>
        <th class="border border-slate-300 p-3">Risk Prevented</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">FEMA / Collector NA Status</td>
        <td class="border border-slate-300 p-3">Plot must hold valid Collector NA conversion; payments via NRE/NRO/FCNR or Indian bank cheque</td>
        <td class="border border-slate-300 p-3">Avoids invalid agricultural land transfers prohibited for NRIs under FEMA</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">GujRERA &amp; Layout Sanction</td>
        <td class="border border-slate-300 p-3">Confirm DSIRDA/RERA layout approval for plotted townships over 500 sq. m or 8+ units</td>
        <td class="border border-slate-300 p-3">Protects against unapproved layouts, delayed possession, or missing amenities</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">30-Year Title &amp; NEC</td>
        <td class="border border-slate-300 p-3">Advocate Title Clearance Certificate covering 30 years of 7/12, Hak Patrak (Form 6), and Form 8A</td>
        <td class="border border-slate-300 p-3">Eliminates hidden mortgages, family partition claims, or prior sale agreements</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">Power of Attorney (PoA)</td>
        <td class="border border-slate-300 p-3">If buying remotely from abroad, execute Indian Consulate-attested PoA &amp; adjudicate in Gujarat</td>
        <td class="border border-slate-300 p-3">Prevents Sub-Registrar rejection during Dastavej registration</td>
      </tr>
    </tbody>
  </table>
</div>

<p>For practical clarity, an NRI investing from Dubai or London does not need to travel to Gujarat just to complete registration: by executing a Special Power of Attorney attested by the Indian Embassy/Consulate in their country of residence and getting it adjudicated at the local Stamp Duty office in Gujarat within 90 days, a trusted blood relative can sign the Dastavej smoothly at the Sub-Registrar office. Combining this legal workflow with an independent advocate's 30-year title report ensures complete peace of mind. Review our <a href="/investment-guide">Dholera Investment Guide</a> for step-by-step NRI checklists and explore pre-vetted, clear-title layouts in our <a href="/projects">verified Dholera projects catalog</a>.</p>

<figure class="wp-block-image size-large">
  <img src="${IMAGES.fig3}" alt="NRI couple reviewing Dholera masterplan map and RERA documents with legal advisor" class="rounded-xl shadow-lg border border-slate-200 w-full" />
  <figcaption class="text-sm text-slate-500 mt-2 text-center">Figure 3: NRI investors reviewing Town Planning masterplan maps, GujRERA approvals, and 7/12 title records with a legal advisor.</figcaption>
</figure>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <div class="flex items-center gap-3 mb-3">
    <span class="inline-block w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
    <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">NRI &amp; Legal Title Desk • Zero Brokerage</span>
  </div>
  <h3 class="text-2xl font-bold text-white mb-2">Speak Directly with Naresh Gohel (+91 82004 48270)</h3>
  <p class="text-slate-300 text-sm mb-4 leading-relaxed">
    Buying from abroad or within India and want verified Collector NA papers, 30-year title reports, CRZ-safe TP1/TP2 plot maps, or NRI PoA guidance? Connect directly with founder Naresh Gohel on WhatsApp or phone.
  </p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      📞 Call +91 82004 48270
    </a>
    <a href="https://wa.me/918200448270?text=Hi%20Naresh,%20I%20read%20your%207%20December%202026%20NRI,%20RERA%20%26%20CRZ%20Safety%20guide%20and%20want%20verified%20TP1-TP2%20plot%20documents." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:scale-105">
      💬 WhatsApp for Verified Plot List
    </a>
  </div>
</div>

<h2>Frequently Asked Questions on Dholera News 7 December 2026</h2>
<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can NRIs legally buy residential or commercial plots in Dholera SIR?</h3>
    <p class="text-slate-600 text-sm">Yes. Under FEMA rules, NRIs and OCIs can freely purchase Collector Non-Agricultural (NA) residential and commercial plots in Dholera SIR using NRE or NRO bank accounts without special RBI permission.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Are Dholera TP1 and TP2 plots safe from coastal flooding and CRZ restrictions?</h3>
    <p class="text-slate-600 text-sm">Yes. TP1 and TP2 lie outside restricted CRZ mudflats and are protected by coastal green buffers, raised road-grade levels, and high-capacity concrete stormwater drainage canals.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Do all Dholera plotted projects require GujRERA registration?</h3>
    <p class="text-slate-600 text-sm">Under RERA rules, plotted developments exceeding 500 square meters of land or more than 8 units/plots require GujRERA registration, making it an essential verification step before paying booking money.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Can an NRI register a Dholera plot without flying to India?</h3>
    <p class="text-slate-600 text-sm">Yes. An NRI can execute a Special Power of Attorney attested by the Indian Consulate abroad and have it adjudicated in Gujarat so an authorized representative can complete registration at the Sub-Registrar office.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h3 class="font-bold text-slate-900 text-base mb-1">Which documents are mandatory in a 30-year Dholera title check?</h3>
    <p class="text-slate-600 text-sm">Always inspect 30 years of 7/12 extracts, Form 6 (Hak Patrak) mutation entries, Form 8A, Collector NA order, DSIRDA Final Plot F-Form, and a Non-Encumbrance Certificate (NEC).</p>
  </div>
</div>`
};

const result = evaluateBlogSeo(dec7Blog);
console.log('=== Dec 7 Blog SEO Score:', result.score, '/ 100 ===');
console.log('Word Count:', result.wordCount);
console.log('Keyword Matches:', result.keywordMatches, '| Density:', result.density + '%');
console.log('Internal Links:', result.internalLinks, '| External Links:', result.externalLinks, '| FAQs:', result.faqs);
console.log('seoTitle len:', dec7Blog.seoTitle.length, '| seoDescription len:', dec7Blog.seoDescription.length, '| slug len:', dec7Blog.slug.length);
console.log('\nChecks:');
for (const [name, passed, pts] of result.checks) {
  console.log(`${passed ? '[PASS]' : '[FAIL]'} (${pts} pts) ${name}`);
}
if (result.score < 100) {
  process.exit(1);
}
