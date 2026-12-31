const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { z } = require('zod');
const { Lead, Update, PdfDocument, ExperimentEvent, WhatsAppClick, sequelize } = require('../models');
const { verifyToken } = require('./auth');
const { Op } = require('sequelize');
const ExcelJS = require('exceljs');
const { computeAbSignificance } = require('../utils/abStats');
const { cleanText, cleanPathFragment } = require('../utils/sanitize');

const abEventLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many experiment events.' }
});

const abEventSchema = z.object({
  experiment_name: z.string().trim().min(1).max(80).regex(/^[a-z0-9_]+$/i),
  variant: z.enum(['A', 'B']),
  event_type: z.enum(['exposure', 'conversion']),
  traffic_segment: z.enum(['organic', 'paid', 'social', 'direct']).optional().default('direct'),
  goal_name: z.string().trim().max(80).optional().default(''),
  page_path: z.string().trim().max(160).optional().default(''),
  visitor_key: z.string().trim().max(80).optional().default(''),
});

const EXPERIMENT_REGISTRY = [
  {
    name: 'hero_cta_copy_v1',
    title: 'Homepage Hero CTA Copy',
    page: '/',
    variantALabel: 'Control (A): "Consult Land Advisor"',
    variantBLabel: 'Variation (B): "Get Free TP1–TP6 Price Map"',
    goal: 'Site Visit / Advisor Lead Submission',
  },
  {
    name: 'landing_form_friction_v1',
    title: 'PPC Landing Page Form Friction',
    page: '/landing',
    variantALabel: 'Control (A): 4-Field Qualification Form',
    variantBLabel: 'Variation (B): 2-Field Friction-Reduced Form',
    goal: 'Verified Landing Lead Submission',
  },
];

// POST track a WhatsApp button click (Public, non-blocking)
const whatsappClickSchema = z.object({
  source: z.string().trim().max(100).optional().default('website'),
  page_path: z.string().trim().max(180).optional().default('/'),
  label: z.string().trim().max(140).optional().default('WhatsApp'),
  href: z.string().trim().max(300).optional().default(''),
});

function getIstDateKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

router.post('/whatsapp-click', abEventLimiter, async (req, res) => {
  try {
    const parsed = whatsappClickSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid WhatsApp click payload.' });
    }
    const { source, page_path, label, href } = parsed.data;
    const click_date = getIstDateKey();

    await WhatsAppClick.create({
      click_date,
      source: cleanText(source, 100) || 'website',
      page_path: cleanPathFragment(page_path, 180) || '/',
      label: cleanText(label, 140) || 'WhatsApp',
      href: cleanText(href, 300) || '',
    });

    return res.status(201).json({ success: true, click_date });
  } catch (err) {
    console.error('[Analytics WhatsApp Click] Error:', err);
    return res.status(500).json({ error: 'Failed to record WhatsApp click.' });
  }
});

// GET date-wise WhatsApp button click summary (Admin)
router.get('/whatsapp-clicks/daily', verifyToken, async (req, res) => {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days || '30', 10) || 30, 1), 365);
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    const rows = await WhatsAppClick.findAll({
      where: { createdAt: { [Op.gte]: cutoff } },
      order: [['click_date', 'DESC'], ['createdAt', 'DESC']],
      raw: true,
    });

    const dailyMap = new Map();
    for (const row of rows) {
      const dateKey = row.click_date || getIstDateKey(new Date(row.createdAt));
      if (!dailyMap.has(dateKey)) {
        dailyMap.set(dateKey, {
          date: dateKey,
          clicks: 0,
          sourceCounts: {},
          pageCounts: {},
        });
      }
      const bucket = dailyMap.get(dateKey);
      bucket.clicks += 1;
      const src = row.source || 'website';
      const pg = row.page_path || '/';
      bucket.sourceCounts[src] = (bucket.sourceCounts[src] || 0) + 1;
      bucket.pageCounts[pg] = (bucket.pageCounts[pg] || 0) + 1;
    }

    const daily = Array.from(dailyMap.values())
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((d) => {
        const topSource = Object.entries(d.sourceCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'website';
        const topPage = Object.entries(d.pageCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '/';
        return {
          date: d.date,
          clicks: d.clicks,
          topSource,
          topPage,
          sources: d.sourceCounts,
        };
      });

    const todayKey = getIstDateKey();
    const todayClicks = daily.find((d) => d.date === todayKey)?.clicks || 0;
    const totalClicks = rows.length;

    return res.json({
      success: true,
      days,
      todayClicks,
      totalClicks,
      daily,
    });
  } catch (err) {
    console.error('[Analytics WhatsApp Daily] Error:', err);
    return res.status(500).json({ error: 'Failed to load WhatsApp daily clicks.' });
  }
});

// POST A/B experiment exposure or conversion event (Public, deduplicated)
router.post('/ab-event', abEventLimiter, async (req, res) => {
  try {
    const parsed = abEventSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid experiment payload.' });
    }

    const { experiment_name, variant, event_type, traffic_segment, goal_name, page_path, visitor_key } = parsed.data;
    const safeVisitorKey = cleanText(visitor_key, 80);

    if (safeVisitorKey) {
      const existing = await ExperimentEvent.findOne({
        where: {
          experiment_name,
          event_type,
          visitor_key: safeVisitorKey,
        },
        attributes: ['id']
      });
      if (existing) {
        return res.status(200).json({ ok: true, deduplicated: true });
      }
    }

    await ExperimentEvent.create({
      experiment_name,
      variant,
      event_type,
      traffic_segment,
      goal_name: cleanText(goal_name, 80) || null,
      page_path: cleanPathFragment(page_path, 160) || null,
      visitor_key: safeVisitorKey || null,
    });

    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error('[Analytics AB Event] Error:', err.message);
    return res.status(500).json({ error: 'Failed to record experiment event.' });
  }
});

// GET aggregated A/B test results with Z-test significance & traffic segmentation (Admin)
router.get('/ab-results', verifyToken, async (req, res) => {
  try {
    const rows = await ExperimentEvent.findAll({
      attributes: [
        'experiment_name',
        'variant',
        'event_type',
        'traffic_segment',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['experiment_name', 'variant', 'event_type', 'traffic_segment'],
      raw: true
    });

    const buckets = new Map();
    const ensureBucket = (name) => {
      if (!buckets.has(name)) {
        buckets.set(name, {
          overall: { A: { exposure: 0, conversion: 0 }, B: { exposure: 0, conversion: 0 } },
          segments: {
            paid: { A: { exposure: 0, conversion: 0 }, B: { exposure: 0, conversion: 0 } },
            organic: { A: { exposure: 0, conversion: 0 }, B: { exposure: 0, conversion: 0 } },
            social: { A: { exposure: 0, conversion: 0 }, B: { exposure: 0, conversion: 0 } },
            direct: { A: { exposure: 0, conversion: 0 }, B: { exposure: 0, conversion: 0 } },
          }
        });
      }
      return buckets.get(name);
    };

    for (const exp of EXPERIMENT_REGISTRY) {
      ensureBucket(exp.name);
    }

    for (const row of rows) {
      const expName = row.experiment_name;
      const variant = row.variant === 'B' ? 'B' : 'A';
      const eventType = row.event_type === 'conversion' ? 'conversion' : 'exposure';
      const segment = ['paid', 'organic', 'social', 'direct'].includes(row.traffic_segment) ? row.traffic_segment : 'direct';
      const count = Number.parseInt(row.count || 0, 10) || 0;

      const bucket = ensureBucket(expName);
      bucket.overall[variant][eventType] += count;
      bucket.segments[segment][variant][eventType] += count;
    }

    const registryMap = new Map(EXPERIMENT_REGISTRY.map((e) => [e.name, e]));
    const experiments = Array.from(buckets.entries()).map(([name, bucket]) => {
      const meta = registryMap.get(name) || {
        name,
        title: name,
        page: '/',
        variantALabel: 'Control (A)',
        variantBLabel: 'Variation (B)',
        goal: 'Conversion',
      };

      const overall = computeAbSignificance(
        bucket.overall.A.exposure,
        bucket.overall.A.conversion,
        bucket.overall.B.exposure,
        bucket.overall.B.conversion
      );

      const segments = Object.entries(bucket.segments).map(([segment, data]) => ({
        segment,
        ...computeAbSignificance(data.A.exposure, data.A.conversion, data.B.exposure, data.B.conversion, 30),
      }));

      return {
        ...meta,
        overall,
        segments,
      };
    });

    return res.json({ success: true, experiments });
  } catch (err) {
    console.error('[Analytics AB Results] Error:', err);
    return res.status(500).json({ error: 'Failed to load A/B experiment results.' });
  }
});

// POST dummy track route to stop 404s
router.post('/track', (req, res) => {
  res.status(204).end();
});

// GET analytics data summary (Admin)
router.get('/', verifyToken, async (req, res) => {
  try {
    console.log('[Analytics] Fetching summary data...');
    
    // 1. Total Leads
    const totalLeads = await Lead.count().catch(err => {
      console.error('[Analytics] Error counting leads:', err.message);
      return 0;
    });

    // 2. Leads this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const leadsThisMonth = await Lead.count({
      where: {
        createdAt: { [Op.gte]: startOfMonth }
      }
    }).catch(err => {
      console.error('[Analytics] Error counting monthly leads:', err.message);
      return 0;
    });

    // 3. Total Updates
    const totalUpdates = await Update.count().catch(err => {
      console.error('[Analytics] Error counting updates:', err.message);
      return 0;
    });

    // 4. Total Visitors (Session tracking removed)
    let totalVisitors = 0;

    console.log(`[Analytics] Success: leads=${totalLeads}, monthly=${leadsThisMonth}, updates=${totalUpdates}, visitors=${totalVisitors}`);

    res.json({
      success: true,
      analytics: {
        totalLeads,
        leadsThisMonth,
        totalUpdates,
        totalVisitors
      }
    });
  } catch (err) {
    console.error('[Analytics] Fatal Error:', err);
    res.status(500).json({ error: 'Failed to generate analytics summary' });
  }
});

// GET platform-level business insights (Admin)
router.get('/platform-insights', verifyToken, async (req, res) => {
  try {
    const { PdfPurchase, PdfDocument, PdfView, Lead } = require('../models');

    // 1. Total Revenue (Completed)
    const revenueResult = await PdfPurchase.sum('amount', { where: { status: 'completed' } });
    const totalRevenue = (revenueResult || 0) / 100;

    // 2. Conversion: Total Leads vs Purchases
    const totalLeads = await Lead.count();
    const uniqueBuyers = await PdfPurchase.count({
      distinct: true,
      col: 'lead_id',
      where: { status: 'completed' }
    });
    const conversionRate = totalLeads > 0 ? (uniqueBuyers / totalLeads) * 100 : 0;

    // 3. Top Documents (by Views)
    const topViews = await PdfView.findAll({
      attributes: [
        'pdf_id',
        [sequelize.fn('COUNT', sequelize.col('PdfView.id')), 'viewCount']
      ],
      group: ['pdf_id'],
      include: [{ model: PdfDocument, attributes: ['title'] }],
      order: [[sequelize.literal('viewCount'), 'DESC']],
      limit: 5
    });

    // 4. Top Documents (by Purchase)
    const topPurchases = await PdfPurchase.findAll({
      where: { status: 'completed', pdf_id: { [Op.ne]: 0 } },
      attributes: [
        'pdf_id',
        [sequelize.fn('COUNT', sequelize.col('PdfPurchase.id')), 'buyCount']
      ],
      group: ['pdf_id'],
      include: [{ model: PdfDocument, attributes: ['title'] }],
      order: [[sequelize.literal('buyCount'), 'DESC']],
      limit: 5
    });

    // 5. Pro Members
    const proCount = await Lead.count({ where: { is_pro: true } });

    res.json({
      success: true,
      data: {
        totalRevenue,
        conversionRate: conversionRate.toFixed(1),
        uniqueBuyers,
        proCount,
        topViews: topViews.map(v => ({ title: v.PdfDocument?.title || 'Unknown', count: v.get('viewCount') })),
        topPurchases: topPurchases.map(p => ({ title: p.PdfDocument?.title || 'Unknown', count: p.get('buyCount') }))
      }
    });

  } catch (err) {
    console.error('[Platform Insights Error]:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// GET detailed analytics data (Admin)
router.get('/detailed', verifyToken, async (req, res) => {
  try {
    const { start, end } = req.query;
    if (!start || !end) {
      return res.status(400).json({ error: 'Start and end dates are required.' });
    }

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return res.status(400).json({ error: 'Invalid start or end date format.' });
    }

    endDate.setHours(23, 59, 59, 999);

    // Fetch records in range
    const [leads, updates] = await Promise.all([
      Lead.findAll({
        where: { createdAt: { [Op.between]: [startDate, endDate] } },
        attributes: ['createdAt']
      }),
      Update.findAll({
        where: { createdAt: { [Op.between]: [startDate, endDate] } },
        attributes: ['createdAt']
      })
    ]);
    const visitors = []; // Session tracking removed

    // Grouping helper
    const groupByDate = (items) => {
      return items.reduce((acc, item) => {
        const dateStr = new Date(item.createdAt).toISOString().split('T')[0];
        acc[dateStr] = (acc[dateStr] || 0) + 1;
        return acc;
      }, {});
    };

    // Unique visitors per day
    const visitorsByDate = visitors.reduce((acc, item) => {
      const dateStr = new Date(item.createdAt).toISOString().split('T')[0];
      if (!acc[dateStr]) acc[dateStr] = new Set();
      acc[dateStr].add(item.browserFingerprint);
      return acc;
    }, {});

    const groupedLeads = groupByDate(leads);
    const groupedUpdates = groupByDate(updates);

    // Build daily metrics array filling in missing dates
    const dailyMetrics = [];
    const currentDate = new Date(startDate);
    let totalLeads = 0;
    let totalUpdates = 0;
    let totalVisitors = 0;

    while (currentDate <= endDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const dayLeads = groupedLeads[dateStr] || 0;
      const dayUpdates = groupedUpdates[dateStr] || 0;
      const dayVisitors = visitorsByDate[dateStr]?.size || 0;

      totalLeads += dayLeads;
      totalUpdates += dayUpdates;
      totalVisitors += dayVisitors;

      dailyMetrics.push({
        date: dateStr,
        leads: dayLeads,
        updates: dayUpdates,
        visitors: dayVisitors
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }

    // Top days by activity (weighted score: leads*3 + visitors)
    const topDays = [...dailyMetrics]
      .sort((a, b) => (b.leads * 3 + b.visitors) - (a.leads * 3 + a.visitors))
      .slice(0, 5);

    // Calculate trend vs previous period
    const startMs = startDate.getTime();
    const endMs = endDate.getTime();
    const periodLengthMs = endMs - startMs + 1; // +1 to include the full range

    const prevPeriodStart = new Date(startMs - periodLengthMs);
    const prevPeriodEnd = new Date(startMs - 1);

    const prevLeadsCount = await Lead.count({
      where: { createdAt: { [Op.between]: [prevPeriodStart, prevPeriodEnd] } }
    });

    let leadTrend = 0;
    if (prevLeadsCount > 0) {
      leadTrend = parseFloat((((totalLeads - prevLeadsCount) / prevLeadsCount) * 100).toFixed(1));
    } else if (totalLeads > 0) {
      leadTrend = 100.0; // 100% growth if starting from 0
    }

    res.json({
      success: true,
      analytics: {
        totalLeads,
        totalUpdates,
        totalVisitors,
        leadTrend,
        dailyMetrics,
        topDays
      }
    });
  } catch (err) {
    console.error('[Analytics Detailed] Fatal Error:', err);
    res.status(500).json({ error: 'Failed to generate detailed analytics' });
  }
});

// GET campaign analytics based on full UTM attribution (Admin)
router.get('/campaigns', verifyToken, async (req, res) => {
  try {
    const leads = await Lead.findAll({
      attributes: [
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'first_touch_source',
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalVisitors'],
        [sequelize.fn('SUM', sequelize.literal("CASE WHEN verified = 1 THEN 1 ELSE 0 END")), 'verifiedLeads']
      ],
      group: ['utm_source', 'utm_medium', 'utm_campaign', 'first_touch_source'],
      order: [[sequelize.literal('totalVisitors'), 'DESC']]
    });

    const firstTouchCounts = {};
    const campaigns = leads.map(lead => {
      const total = parseInt(lead.get('totalVisitors') || 0, 10);
      const verified = parseInt(lead.get('verifiedLeads') || 0, 10);
      const conversionRate = total > 0 ? ((verified / total) * 100).toFixed(1) : 0;
      const source = lead.utm_source || 'organic';
      const medium = lead.utm_medium || 'none';
      const campaignName = lead.utm_campaign || '';
      const firstTouch = lead.first_touch_source || source;

      firstTouchCounts[firstTouch] = (firstTouchCounts[firstTouch] || 0) + total;

      return {
        campaign: campaignName ? `${source} / ${medium} (${campaignName})` : source,
        utm_source: source,
        utm_medium: medium,
        utm_campaign: campaignName,
        first_touch_source: firstTouch,
        visitors: total,
        verifiedLeads: verified,
        conversionRate: parseFloat(conversionRate)
      };
    });

    const firstTouchAttribution = Object.entries(firstTouchCounts)
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count);

    res.json({ success: true, campaigns, firstTouchAttribution });
  } catch (err) {
    console.error('[Analytics Campaigns] Error:', err);
    res.status(500).json({ error: 'Failed to generate campaign analytics' });
  }
});


// GET separate export for Blogs/Updates
router.get('/export/updates', verifyToken, async (req, res) => {
  try {
    const updates = await Update.findAll({ order: [['createdAt', 'DESC']] });
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Blogs');
    
    sheet.columns = [
      { header: 'Title', key: 'title', width: 30 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Content', key: 'content', width: 50 },
      { header: 'Created At', key: 'createdAt', width: 25 }
    ];

    updates.forEach(u => sheet.addRow({
      title: u.title,
      category: u.category,
      content: u.content,
      createdAt: u.createdAt.toLocaleString()
    }));

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=blogs_export.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// GET separate export for PDFs
router.get('/export/pdfs', verifyToken, async (req, res) => {
  try {
    const pdfs = await PdfDocument.findAll({ order: [['createdAt', 'DESC']] });
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Documents');
    
    sheet.columns = [
      { header: 'Title', key: 'title', width: 30 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Protected', key: 'is_protected', width: 12 },
      { header: 'URL', key: 'url', width: 40 }
    ];

    pdfs.forEach(p => sheet.addRow({
      title: p.title,
      category: p.category,
      is_protected: p.is_protected ? 'Yes' : 'No',
      url: p.url
    }));

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=pdfs_export.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

module.exports = router;

