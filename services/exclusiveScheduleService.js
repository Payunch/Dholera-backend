const { Op } = require('sequelize');
const { Update } = require('../models');
const { sendInvestorNotification } = require('./notificationService');
const { triggerFrontendRevalidate } = require('./revalidateService');

const EXCLUSIVE_SERIES_TAG_PREFIX = 'exclusive_day_';

const SEVEN_DAY_EXCLUSIVE_BRIEFINGS = [
  {
    day: 1,
    slug: 'exclusive-day-1-tp1-vs-tp2-activation-area-yields',
    title: 'App-Exclusive: TP1 vs TP2 Activation Area Ground Yields & Ready-Duct Corridors',
    category: 'Investment',
    imageUrl: '/uploads/images/1.1.jpg',
    seoDescription: 'Exclusive app briefing comparing TP1 and TP2 plug-and-play utility duct readiness, residential vs industrial plot appreciation, and 2026 entry zones.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 1):</strong> Inside Dholera Special Investment Region (SIR), the 22.5 sq km Activation Area spans key pockets of TP1 and TP2 where trunk infrastructure, storm-water drainage, potable water lines, and underground power ducts are already commissioned.</p>
      <img src="/uploads/images/1.1.jpg" alt="Dholera Activation Area Trunk Infrastructure" />
      <h2>1. Why Activation Area Plots Command Early Liquidity</h2>
      <p>Unlike peripheral greenfield zones awaiting sub-arterial road laying, plots inside and immediately adjoining the Activation Area benefit from direct proximity to the ABCD administrative hub, operational 6-lane internal avenues, and plug-and-play utility corridors.</p>
      <img src="/uploads/images/1.2.jpg" alt="Dholera TP1 TP2 Utility Ducts" />
      <h2>2. Entry Strategy: Clear NA/NOC &amp; Final Plot Demarcation</h2>
      <p>Always verify Final Plot (FP) numbers against the sanctioned Town Planning scheme map, confirm Collector NA conversion, and cross-check 7/12 extracts before token commitment.</p>
      <img src="/uploads/images/1.3.jpg" alt="Dholera SIR Master Plan Zones" />
    `.trim(),
  },
  {
    day: 2,
    slug: 'exclusive-day-2-tata-semiconductor-ancillary-demand',
    title: 'App-Exclusive: Tata Semiconductor Fab Ancillary Zone & Residential Spillover',
    category: 'Industrial',
    imageUrl: '/uploads/images/2.1.jpg',
    seoDescription: 'Exclusive analysis of supplier ecosystem demand around the Dholera Semiconductor Fab and which TP sectors capture engineering housing demand.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 2):</strong> Semiconductor fabrication campuses require an ecosystem of ultra-pure chemical suppliers, specialty gas logistics, cleanroom maintenance vendors, and precision warehousing within a 15-minute radius.</p>
      <img src="/uploads/images/2.1.jpg" alt="Dholera Semiconductor Industrial Hub" />
      <h2>1. Workforce &amp; Executive Housing Demand</h2>
      <p>As plant commissioning ramps up, mid-to-senior engineering teams drive sustained demand for gated residential plots and low-density township parcels along TP2 and TP4.</p>
      <img src="/uploads/images/2.2.jpg" alt="Dholera Industrial Supply Chain" />
      <h2>2. What Investors Should Verify</h2>
      <p>Focus on road-width frontage (18m, 24m, or 30m TP roads) and documented NA clearance rather than unverified peripheral agricultural parcels.</p>
      <img src="/uploads/images/2.4.jpg" alt="Dholera Smart City Industrial Corridor" />
    `.trim(),
  },
  {
    day: 3,
    slug: 'exclusive-day-3-ahmedabad-dholera-expressway-interchanges',
    title: 'App-Exclusive: Ahmedabad–Dholera Expressway Interchanges & Airport Access Map',
    category: 'Infrastructure',
    imageUrl: '/uploads/images/3.1.jpg',
    seoDescription: 'Exclusive corridor breakdown of the 109-km Ahmedabad-Dholera Expressway interchanges and direct connectivity to Dholera International Airport.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 3):</strong> The 109-km access-controlled Ahmedabad–Dholera Expressway compresses travel time from Sarkhej/Sardar Patel Ring Road to under 60 minutes, fundamentally repricing commuter and logistics land along its interchanges.</p>
      <img src="/uploads/images/3.1.jpg" alt="Ahmedabad Dholera Expressway Corridor" />
      <h2>1. Key Interchange Catchments</h2>
      <p>Interchanges linking directly to the Dholera International Airport cargo terminal and TP2 Central Business District act as natural commercial nodes for logistics parks, hospitality, and retail.</p>
      <img src="/uploads/images/3.2.jpg" alt="Expressway Interchange Connectivity" />
      <h2>2. Dual-Engine Growth: Road + Rail + Air</h2>
      <p>Combined with the Bhimnath–Dholera freight link and international airport runway works, multimodal connectivity is Dholera's strongest institutional moat.</p>
      <img src="/uploads/images/3.5.jpg" alt="Dholera Multimodal Transit" />
    `.trim(),
  },
  {
    day: 4,
    slug: 'exclusive-day-4-dholera-international-airport-cargo-impact',
    title: 'App-Exclusive: Dholera International Airport Cargo Terminal & Aviation Corridor',
    category: 'Infrastructure',
    imageUrl: '/uploads/images/5.1.jpg',
    seoDescription: 'Exclusive briefing on Dholera International Airport phase-1 runway, air-cargo logistics demand, and surrounding TP zone valuation.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 4):</strong> Positioned near Navagam, Dholera International Airport is engineered as a dual-runway greenfield hub designed to handle wide-body passenger aircraft and high-throughput electronics/pharma air cargo.</p>
      <img src="/uploads/images/5.1.jpg" alt="Dholera International Airport Runway" />
      <h2>1. Why Air Cargo Matters for Semiconductor &amp; EV Exports</h2>
      <p>High-value wafer components and precision electronics rely on bonded air-cargo corridors within minutes of the manufacturing floor.</p>
      <img src="/uploads/images/5.2.jpg" alt="Dholera Airport Aviation Hub" />
      <h2>2. Navagam &amp; North TP Proximity</h2>
      <p>Clear-title NA plots situated outside noise-funnel restrictions yet within 15–20 minutes of the terminal gate are seeing steady institutional interest.</p>
      <img src="/uploads/images/5.3.jpg" alt="Dholera Aviation Corridor Plots" />
    `.trim(),
  },
  {
    day: 5,
    slug: 'exclusive-day-5-residential-vs-commercial-tp-zoning-guide',
    title: 'App-Exclusive: Residential vs Commercial vs High-Access Corridor Zoning ROI',
    category: 'Investment',
    imageUrl: '/uploads/images/4.1.jpg',
    seoDescription: 'Exclusive GDCR zoning breakdown comparing FSI limits, permissible uses, and holding horizons across Dholera SIR zones.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 5):</strong> Under Dholera's General Development Control Regulations (GDCR), plot value is governed not just by location, but by zone classification and permitted Floor Space Index (FSI).</p>
      <img src="/uploads/images/4.1.jpg" alt="Dholera Residential vs Commercial Zoning" />
      <h2>1. High-Access Corridor &amp; City Centre</h2>
      <p>High-Access Corridors allow mixed-use commercial/residential development with higher FSI, making them ideal for long-term retail, co-living, and office assets.</p>
      <img src="/uploads/images/4.2.jpg" alt="Dholera Smart City Mixed Use Zone" />
      <h2>2. Residential TP Pockets</h2>
      <p>Pure residential zones offer lower ticket entry and steady appreciation as industrial employment scales across the SIR.</p>
      <img src="/uploads/images/4.3.jpg" alt="Dholera Residential Township Plots" />
    `.trim(),
  },
  {
    day: 6,
    slug: 'exclusive-day-6-knowledge-it-zone-smart-city-campus',
    title: 'App-Exclusive: Knowledge & IT Zone, Data Centers & Solar Power Advantage',
    category: 'Technology',
    imageUrl: '/uploads/images/6.1.jpg',
    seoDescription: 'Exclusive look at Dholera Knowledge & IT Zone, green solar power tariff advantages, and hyperscale data center readiness.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 6):</strong> Backed by one of India's largest utility-scale solar parks right inside Dholera SIR, the Knowledge &amp; IT Zone offers clean, reliable power and high-capacity fiber ducts tailored for AI data centers and R&amp;D campuses.</p>
      <img src="/uploads/images/6.1.jpg" alt="Dholera Knowledge and IT Zone" />
      <h2>1. Green Power + Underground ICT Ducts</h2>
      <p>Every arterial corridor includes dedicated optical-fiber trenches and redundant 400kV/220kV substation feeds, cutting campus setup timelines.</p>
      <img src="/uploads/images/6.2.jpg" alt="Dholera Solar Park and Power Grid" />
      <h2>2. Long-Term Tech Campus Appreciation</h2>
      <p>Institutional land buyers looking at 5–7 year horizons are prioritizing plots adjacent to Knowledge &amp; IT and Recreational pockets.</p>
      <img src="/uploads/images/6.3.jpg" alt="Dholera Smart City ICT Infrastructure" />
    `.trim(),
  },
  {
    day: 7,
    slug: 'exclusive-day-7-due-diligence-checklist-na-noc-712',
    title: 'App-Exclusive: 7-Point Due Diligence Checklist Before Buying Any Dholera Plot',
    category: 'Investment',
    imageUrl: '/uploads/images/7.1.jpg',
    seoDescription: 'Exclusive investor verification checklist covering 7/12 extract, NA order, Final Plot number, DSIRDA zoning, and RERA registration.',
    content: `
      <p><strong>App-Exclusive Briefing (Day 7):</strong> Before signing an allotment or sale deed in Dholera SIR, run every parcel through these seven mandatory legal and technical checks.</p>
      <img src="/uploads/images/7.1.jpg" alt="Dholera Plot Legal Verification" />
      <h2>1. Sanctioned TP Scheme &amp; Final Plot (FP)</h2>
      <p>Verify the exact Survey Number to Original Plot (OP) to Final Plot (FP) deduction under the Gujarat Town Planning Act so you know the net usable area.</p>
      <img src="/uploads/images/7.2.jpg" alt="Dholera TP Map Final Plot Check" />
      <h2>2. NA Order, RERA &amp; Encumbrance Check</h2>
      <p>Confirm Non-Agricultural (NA) approval, DSIRDA zone compliance, clear 7/12 title history, and GujRERA registration for plotted developments.</p>
      <img src="/uploads/images/7.4.jpg" alt="Dholera SIR Clear Title Plots" />
    `.trim(),
  },
];

async function seedExclusiveScheduleIfEmpty() {
  try {
    let created = 0;
    for (const item of SEVEN_DAY_EXCLUSIVE_BRIEFINGS) {
      const dayTag = `${EXCLUSIVE_SERIES_TAG_PREFIX}${item.day}`;
      const existing = await Update.findOne({
        where: {
          [Op.or]: [
            { slug: item.slug },
            { tags: dayTag },
          ],
        },
      });
      if (existing) continue;

      const isDayOne = item.day === 1;
      const scheduledAt = new Date(Date.now() + (item.day - 1) * 86400000);
      await Update.create({
        title: item.title,
        slug: item.slug,
        content: item.content,
        category: item.category,
        imageUrl: item.imageUrl,
        imagePosition: 'top',
        published: isDayOne,
        isApproved: true,
        isExclusive: true,
        publishedAt: scheduledAt,
        lang: 'en',
        author: 'Dholera Growth Desk',
        tags: dayTag,
        seoTitle: item.title,
        seoDescription: item.seoDescription,
      });
      created++;
    }
    if (created > 0) {
      console.log(`[ExclusiveSchedule] Seeded ${created} exclusive briefing(s) (Day 1 live; Days 2-7 queued for 8:00 AM IST).`);
    }
  } catch (err) {
    console.error('[ExclusiveSchedule] Failed to seed 7-day exclusive briefings:', err.message);
  }
}

async function publishNextExclusiveMorning() {
  try {
    await seedExclusiveScheduleIfEmpty();

    const queued = await Update.findAll({
      where: {
        isExclusive: true,
        published: false,
        tags: { [Op.like]: `${EXCLUSIVE_SERIES_TAG_PREFIX}%` },
      },
      order: [['id', 'ASC']],
    });

    if (!queued.length) {
      console.log('[ExclusiveSchedule] All 7 scheduled exclusive briefings are already published.');
      return null;
    }

    queued.sort((a, b) => {
      const dayA = parseInt(String(a.tags || '').replace(EXCLUSIVE_SERIES_TAG_PREFIX, ''), 10) || 99;
      const dayB = parseInt(String(b.tags || '').replace(EXCLUSIVE_SERIES_TAG_PREFIX, ''), 10) || 99;
      return dayA - dayB;
    });

    const nextPost = queued[0];
    nextPost.published = true;
    nextPost.isApproved = true;
    nextPost.publishedAt = new Date();
    await nextPost.save();

    triggerFrontendRevalidate({ slug: nextPost.slug, id: nextPost.id }).catch(() => {});

    await sendInvestorNotification(
      'Exclusive Morning Briefing',
      nextPost.title,
      {
        type: 'insight',
        id: String(nextPost.id),
        slug: String(nextPost.slug || ''),
        title: String(nextPost.title || ''),
        imageUrl: String(nextPost.imageUrl || ''),
        url: nextPost.slug ? `https://www.dholeraplatform.com/blogs/${nextPost.slug}` : 'https://www.dholeraplatform.com/blogs',
        exclusive: 'true',
      }
    );

    console.log(`[ExclusiveSchedule] Published ${nextPost.tags} (id=${nextPost.id}) and sent 8:00 AM notification.`);
    return nextPost;
  } catch (err) {
    console.error('[ExclusiveSchedule] 8:00 AM publish failed:', err.message);
    return null;
  }
}

module.exports = {
  SEVEN_DAY_EXCLUSIVE_BRIEFINGS,
  seedExclusiveScheduleIfEmpty,
  publishNextExclusiveMorning,
};
