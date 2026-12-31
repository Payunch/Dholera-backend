const express = require('express');
const router = express.Router();
const { Lead, PdfView, PdfPurchase, PdfDocument, sequelize } = require('../models');
const { verifyToken } = require('./auth');
const { Op } = require('sequelize');

// GET aggregated business intelligence
router.get('/overview', verifyToken, async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));

    // 1. Lead Stats
    const totalLeads = await Lead.count();
    const newLeads30d = await Lead.count({ where: { createdAt: { [Op.gte]: thirtyDaysAgo } } });
    const returningVisitorsCount = await Lead.count({ where: { returning_visitor: true } });
    const returningVisitors = await Lead.findAll({
      where: { returning_visitor: true },
      attributes: ['id', 'name', 'phone', 'visit_count', 'score', 'timeSpent', 'updatedAt'],
      order: [['updatedAt', 'DESC']],
      limit: 15,
    });

    // 2. Revenue Stats (from the new Paywall)
    const totalRevenuePaise = await PdfPurchase.sum('amount', { where: { status: 'completed' } }) || 0;
    const totalRevenueINR = totalRevenuePaise / 100;
    const purchases30d = await PdfPurchase.count({ 
      where: { status: 'completed', updatedAt: { [Op.gte]: thirtyDaysAgo } } 
    });

    // 3. Document Engagement
    const totalPdfViews = await PdfView.count();
    
    // 4. Top Performing PDFs (by Revenue)
    const topPdfs = await PdfPurchase.findAll({
      where: { status: 'completed' },
      attributes: [
        'pdf_id',
        [sequelize.fn('COUNT', sequelize.col('pdf_id')), 'purchase_count'],
        [sequelize.fn('SUM', sequelize.col('amount')), 'total_revenue']
      ],
      group: ['pdf_id'],
      include: [{ model: PdfDocument, attributes: ['title'] }],
      order: [[sequelize.literal('total_revenue'), 'DESC']],
      limit: 5
    });

    res.json({
      summary: {
        totalLeads,
        newLeads30d,
        returningVisitorsCount,
        totalRevenueINR,
        purchases30d,
        totalPdfViews
      },
      returningVisitors,
      topPdfs: topPdfs.map(p => ({
        id: p.pdf_id,
        title: p.PdfDocument?.title || 'Unknown',
        sales: p.getDataValue('purchase_count'),
        revenue: p.getDataValue('total_revenue') / 100
      }))
    });
  } catch (err) {
    console.error('Analytics Error:', err);
    res.status(500).json({ error: 'Failed to fetch analytics overview' });
  }
});

// GET live OCI server health from local Jarvis agent (Admin-only, zero customer PII)
router.get('/server-health', verifyToken, async (req, res) => {
  const jarvisUrl = (process.env.JARVIS_OCI_HEALTH_URL || 'http://127.0.0.1:8000/api/watchdog/status').trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const resp = await fetch(jarvisUrl, { signal: controller.signal });
    if (!resp.ok) {
      return res.status(502).json({ status: 'unavailable', error: `Jarvis HTTP ${resp.status}` });
    }
    const data = await resp.json();
    return res.json({ status: 'ok', server: data });
  } catch (err) {
    return res.status(503).json({ status: 'unavailable', error: err.message });
  } finally {
    clearTimeout(timer);
  }
});

// GET recent Jarvis operational messages, reports, and alerts (Admin-only, zero customer PII)
router.get('/jarvis-messages', verifyToken, async (req, res) => {
  const limit = Math.max(1, Math.min(parseInt(req.query.limit, 10) || 40, 100));
  const baseMsgUrl = (process.env.JARVIS_OCI_MESSAGES_URL || 'http://127.0.0.1:8000/api/watchdog/messages').trim();
  const jarvisUrl = `${baseMsgUrl}?limit=${limit}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const resp = await fetch(jarvisUrl, { signal: controller.signal });
    if (!resp.ok) {
      return res.status(502).json({ status: 'unavailable', error: `Jarvis HTTP ${resp.status}`, messages: [] });
    }
    const data = await resp.json();
    return res.json({
      status: 'ok',
      count: data.count || (Array.isArray(data.messages) ? data.messages.length : 0),
      messages: Array.isArray(data.messages) ? data.messages : [],
    });
  } catch (err) {
    return res.status(503).json({ status: 'unavailable', error: err.message, messages: [] });
  } finally {
    clearTimeout(timer);
  }
});

module.exports = router;
