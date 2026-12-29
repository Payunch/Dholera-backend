const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { Op } = require('sequelize');
const { PdfPurchase, PdfDocument, Lead } = require('../models');
const { verifyToken } = require('./auth');

const extractLeadToken = (req) => {
  const raw = req.headers['authorization'] || req.headers['x-lead-token'] || '';
  if (raw.toLowerCase().startsWith('bearer ')) {
    return raw.slice(7).trim();
  }
  return raw.trim();
};

/**
 * POST /api/payment/request-manual
 * Payload: { pdfIds: [], type: 'view' | 'download' }
 * Creates pending purchase records and returns a temp transaction ID.
 */
router.post('/request-manual', async (req, res) => {
  try {
    const { pdfIds, type } = req.body;
    const cleanToken = extractLeadToken(req);

    if (!pdfIds || !Array.isArray(pdfIds) || pdfIds.length === 0) {
      return res.status(400).json({ error: 'No PDFs selected' });
    }

    const lead = cleanToken ? await Lead.findOne({ where: { lead_token: cleanToken } }) : null;
    if (!lead) return res.status(401).json({ error: 'Unauthorized' });

    // Calculate price: View = 150, Download = 300, capped at 499 for all
    let totalAmount = 0;
    if (pdfIds.includes(0) || pdfIds.includes('0')) {
      totalAmount = 499;
    } else {
      const pricePerPdf = type === 'download' ? 300 : 150;
      totalAmount = pdfIds.length * pricePerPdf;
      if (totalAmount > 499) {
        totalAmount = 499;
      }
    }

    const tempTxnId = `TEMP_${crypto.randomBytes(8).toString('hex').toUpperCase()}`;
    const finalPdfIds = (totalAmount === 499) ? [0] : pdfIds;

    const purchases = [];
    for (const pdfId of finalPdfIds) {
      const existing = await PdfPurchase.findOne({
        where: { lead_id: lead.id, pdf_id: pdfId, status: { [Op.in]: ['pending', 'awaiting_approval', 'completed'] } }
      });
      if (existing) {
        if (existing.status === 'completed') continue;
        await existing.destroy();
      }

      purchases.push({
        lead_id: lead.id,
        pdf_id: pdfId,
        amount: totalAmount * 100, // stored in paise
        currency: 'INR',
        transaction_id: tempTxnId,
        status: 'pending',
        type: type || 'view'
      });
    }

    if (purchases.length === 0) {
      return res.json({ success: true, message: 'All selected PDFs are already unlocked.', alreadyUnlocked: true });
    }

    await PdfPurchase.bulkCreate(purchases);

    res.json({
      success: true,
      transaction_id: tempTxnId,
      amount: totalAmount,
      currency: 'INR'
    });
  } catch (err) {
    console.error('Request Manual Payment Error:', err);
    res.status(500).json({ error: 'Failed to request payment' });
  }
});

/**
 * POST /api/payment/verify-utr
 * Payload: { transaction_id: String, utr: String }
 * Submits the UTR for verification.
 */
router.post('/verify-utr', async (req, res) => {
  try {
    const cleanToken = extractLeadToken(req);
    const lead = cleanToken ? await Lead.findOne({ where: { lead_token: cleanToken } }) : null;
    if (!lead) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { transaction_id, utr } = req.body;
    if (!transaction_id || !utr) {
      return res.status(400).json({ error: 'Transaction ID and UTR are required' });
    }

    if (!/^\d{10,14}$/.test(utr)) {
      return res.status(400).json({ error: 'Invalid UTR format. Must be 10-14 digits.' });
    }

    const purchases = await PdfPurchase.findAll({
      where: { transaction_id, lead_id: lead.id }
    });
    if (purchases.length === 0) {
      return res.status(404).json({ error: 'Payment request not found or expired.' });
    }

    const existingTxn = await PdfPurchase.findOne({ where: { transaction_id: utr } });
    if (existingTxn) {
      return res.status(400).json({ error: 'This UTR / Transaction ID has already been submitted.' });
    }

    await PdfPurchase.update({
      transaction_id: utr,
      status: 'awaiting_approval'
    }, {
      where: { transaction_id }
    });

    const io = req.app.get('io');
    if (io) {
      io.to('admin_alerts').emit('new_pending_approval');
    }

    res.json({ success: true, message: 'UTR submitted for verification. Access will be granted shortly.' });
  } catch (err) {
    console.error('Verify UTR Error:', err);
    res.status(500).json({ error: 'Failed to submit UTR' });
  }
});

/**
 * GET /api/payment/admin/pending
 * Returns pending and completed manual payments for admin display.
 */
router.get('/admin/pending', verifyToken, async (req, res) => {
  try {
    const pendingPurchases = await PdfPurchase.findAll({
      include: [
        { model: Lead, attributes: ['id', 'name', 'phone'] },
        { model: PdfDocument, attributes: ['id', 'title'] }
      ],
      order: [['updatedAt', 'DESC']]
    });

    const grouped = {};
    pendingPurchases.forEach(p => {
      const txnId = p.transaction_id || 'unknown';
      if (!grouped[txnId]) {
        grouped[txnId] = {
          id: p.id,
          transaction_id: txnId,
          utr: txnId,
          amount: p.amount,
          status: p.status === 'pending' ? 'awaiting_approval' : p.status,
          updatedAt: p.updatedAt,
          lead: p.Lead ? { id: p.Lead.id, name: p.Lead.name, phone: p.Lead.phone } : { id: p.lead_id, name: 'Guest', phone: '' },
          items: []
        };
      }
      grouped[txnId].items.push(p.pdf_id === 0 ? 'ALL MAPS / PRO ACCESS' : (p.PdfDocument ? p.PdfDocument.title : `PDF ID ${p.pdf_id}`));
    });

    res.json(Object.values(grouped));
  } catch (err) {
    console.error('Fetch pending approvals error:', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

/**
 * GET /api/payment/admin/count-pending
 * Returns pending count.
 */
router.get('/admin/count-pending', verifyToken, async (req, res) => {
  try {
    const count = await PdfPurchase.count({
      where: { status: 'awaiting_approval' },
      distinct: true,
      col: 'transaction_id'
    });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

/**
 * POST /api/payment/admin/approve/:txnId
 * Approves a transaction.
 */
router.post('/admin/approve/:txnId', verifyToken, async (req, res) => {
  try {
    const { txnId } = req.params;
    const purchases = await PdfPurchase.findAll({ where: { transaction_id: txnId } });
    if (purchases.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    await PdfPurchase.update({ status: 'completed' }, { where: { transaction_id: txnId } });

    const hasPro = purchases.some(p => p.pdf_id === 0);
    if (hasPro) {
      const leadId = purchases[0].lead_id;
      await Lead.update({ is_pro: true }, { where: { id: leadId } });
    }

    const firstPurchase = purchases[0];
    const lead = await Lead.findByPk(firstPurchase.lead_id);
    const io = req.app.get('io');
    if (io && lead) {
      io.to(`lead_${lead.lead_token}`).emit('payment_approved');
    }

    res.json({ success: true, message: 'Payment approved and access granted.' });
  } catch (err) {
    console.error('Approve payment error:', err);
    res.status(500).json({ error: 'Failed to approve payment' });
  }
});

module.exports = router;

