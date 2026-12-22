const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { verifyToken } = require('./auth');
const { WhatsAppLog, Lead } = require('../models');
const { sendTemplateMessage, logWhatsAppActivity, normalizePhone } = require('../services/whatsapp');

// Send single template message (non-blocking graceful failure on Meta API error)
router.post('/send', verifyToken, async (req, res) => {
  try {
    const { leadId, templateName, languageCode, parameters } = req.body || {};
    if (!leadId || !templateName) {
      return res.status(400).json({ error: 'leadId and templateName are required.' });
    }

    const lead = await Lead.findByPk(leadId);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    const result = await sendTemplateMessage({
      phone: lead.phone,
      templateName,
      languageCode: languageCode || 'en_US',
      parameters: Array.isArray(parameters) ? parameters : []
    });

    await logWhatsAppActivity({
      leadId: lead.id,
      messageSent: result.sent,
      messageType: 'template',
      templateName,
      status: result.status,
      provider: result.provider,
      recipientPhone: result.recipientPhone || normalizePhone(lead.phone),
      httpStatus: result.httpStatus,
      errorCode: result.errorCode,
      errorMessage: result.error,
      providerMessageId: result.messageId,
      responsePayload: result.responsePayload,
    });

    return res.status(200).json({
      success: Boolean(result.sent),
      ...result,
    });
  } catch (err) {
    console.error('[WhatsAppRoute.send]', err);
    return res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// Future API: Send bulk messages
router.post('/bulk', verifyToken, async (req, res) => {
  res.status(501).json({ error: 'Bulk API not yet implemented. Use manual bulk for now.' });
});

// GET WhatsApp stats for analytics
router.get('/stats', verifyToken, async (req, res) => {
  try {
    const [totalClicks, totalSent, totalFailed, totalSkipped, leadsContacted, conversionsAfterWhatsApp, recentFailures] = await Promise.all([
      WhatsAppLog.count({ where: { message_sent: true } }),
      WhatsAppLog.count({ where: { status: 'sent' } }),
      WhatsAppLog.count({ where: { status: 'failed' } }),
      WhatsAppLog.count({ where: { status: 'skipped' } }),
      Lead.count({
        where: {
          whatsapp_sent_count: { [Op.gt]: 0 }
        }
      }),
      Lead.count({
        where: {
          status: 'Converted',
          whatsapp_sent_count: { [Op.gt]: 0 }
        }
      }),
      WhatsAppLog.findAll({
        where: { status: { [Op.in]: ['failed', 'skipped'] } },
        include: [{ model: Lead, attributes: ['id', 'name', 'phone'] }],
        order: [['createdAt', 'DESC']],
        limit: 20,
      }),
    ]);

    res.json({
      totalClicks,
      totalSent,
      totalFailed,
      totalSkipped,
      leadsContacted,
      conversionsAfterWhatsApp,
      responseRate: 'Manual tracking required',
      recentFailures,
    });
  } catch (err) {
    console.error('[WhatsAppRoute.stats]', err);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// GET WhatsApp logs for analytics
router.get('/logs', verifyToken, async (req, res) => {
  try {
    const logs = await WhatsAppLog.findAll({
      include: [{ model: Lead, attributes: ['name', 'phone'] }],
      order: [['createdAt', 'DESC']],
      limit: 100
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

module.exports = router;
