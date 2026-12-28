const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { ClearanceModel, Lead, AppUser } = require('../models');
const { sendAdminNotification } = require('../services/notificationService');
const { verifyToken } = require('./auth');
const { verifyAccessToken, getTokenFromRequest } = require('../services/adminSecurity');

const JWT_SECRET = process.env.JWT_SECRET;

const extractToken = (authHeader = '') => {
  if (!authHeader) return '';
  if (authHeader.toLowerCase().startsWith('bearer ')) return authHeader.slice(7).trim();
  return authHeader.trim();
};

async function resolveClearanceActor(req) {
  let isAdmin = Boolean(req.session?.isAdmin);
  let authorizedLead = null;
  const bearer = extractToken(req.headers['authorization']);
  const adminToken = getTokenFromRequest(req, 'admin_access_token');
  const hasAuthToken = Boolean(bearer || adminToken);

  if (!isAdmin && adminToken) {
    try {
      const payload = verifyAccessToken(adminToken);
      if (payload?.sub && payload?.role === 'admin') {
        isAdmin = true;
      }
    } catch (_) {}
  }

  if (!isAdmin) {
    if (bearer && JWT_SECRET) {
      try {
        const userPayload = jwt.verify(bearer, JWT_SECRET);
        if (userPayload?.role === 'user' && userPayload?.sub) {
          const appUser = await AppUser.findByPk(userPayload.sub);
          if (appUser) {
            authorizedLead = await Lead.findOne({ where: { user_id: appUser.id } });
          }
        }
      } catch (_) {}
    }

    if (!authorizedLead && bearer) {
      authorizedLead = await Lead.findOne({ where: { lead_token: bearer, verified: true } });
    }

    if (!authorizedLead && !hasAuthToken && req.session?.leadId) {
      authorizedLead = await Lead.findByPk(req.session.leadId);
    }
  }

  return { isAdmin, authorizedLead, hasAuthToken };
}

// POST /api/clearance/save - Save a new clearance model
router.post('/save', async (req, res) => {
  try {
    const { projectName, modelType, configurationData, LeadId, status } = req.body || {};

    if (!modelType || !configurationData) {
      return res.status(400).json({ error: 'modelType and configurationData are required' });
    }

    const { isAdmin, authorizedLead, hasAuthToken } = await resolveClearanceActor(req);

    if (hasAuthToken && !isAdmin && !authorizedLead) {
      return res.status(401).json({ error: 'Invalid or expired authorization token' });
    }

    let resolvedLeadId = null;
    if (isAdmin) {
      if (LeadId !== undefined && LeadId !== null && LeadId !== '') {
        const parsedLeadId = Number.parseInt(LeadId, 10);
        if (!Number.isInteger(parsedLeadId) || parsedLeadId <= 0) {
          return res.status(400).json({ error: 'Invalid LeadId' });
        }
        resolvedLeadId = parsedLeadId;
      }
    } else if (authorizedLead) {
      if (LeadId !== undefined && LeadId !== null && LeadId !== '') {
        const requestedLeadId = Number.parseInt(LeadId, 10);
        if (requestedLeadId !== authorizedLead.id) {
          return res.status(403).json({ error: 'Cannot save clearance model for another lead.' });
        }
      }
      resolvedLeadId = authorizedLead.id;
    } else if (LeadId !== undefined && LeadId !== null && LeadId !== '') {
      return res.status(401).json({ error: 'Authentication required to associate a clearance model with a lead.' });
    }

    const clearance = await ClearanceModel.create({
      projectName,
      modelType,
      configurationData,
      LeadId: resolvedLeadId,
      status: status || 'Draft',
    });

    // Notify admin
    sendAdminNotification(
      'New Fee Calculation Saved',
      `A user has saved a ${modelType} calculation for "${projectName || 'Unnamed Project'}".`,
      { type: 'clearance_saved', id: clearance.id.toString() }
    );

    res.status(201).json({ message: 'Clearance model saved successfully', data: clearance });
  } catch (error) {
    console.error('Error saving clearance model:', error);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// GET /api/clearance/my-models - Retrieve models for the authenticated Lead/User or Admin
router.get('/my-models', async (req, res) => {
  try {
    const { isAdmin, authorizedLead } = await resolveClearanceActor(req);

    if (!isAdmin && !authorizedLead) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const whereClause = {};
    if (isAdmin) {
      if (req.query.leadId !== undefined && req.query.leadId !== '') {
        const parsedLeadId = Number.parseInt(req.query.leadId, 10);
        if (!Number.isInteger(parsedLeadId) || parsedLeadId <= 0) {
          return res.status(400).json({ error: 'Invalid leadId' });
        }
        whereClause.LeadId = parsedLeadId;
      }
    } else {
      // Never trust req.query.leadId for non-admin callers
      whereClause.LeadId = authorizedLead.id;
    }

    const models = await ClearanceModel.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({ data: models });
  } catch (error) {
    console.error('Error fetching clearance models:', error);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// GET /api/clearance/:id - Retrieve a specific model (Admin or owning User/Lead only)
router.get('/:id', async (req, res) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(404).json({ error: 'Clearance model not found' });
    }

    const { isAdmin, authorizedLead } = await resolveClearanceActor(req);
    if (!isAdmin && !authorizedLead) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const model = await ClearanceModel.findByPk(id);
    if (!model) {
      return res.status(404).json({ error: 'Clearance model not found' });
    }

    if (!isAdmin && (!model.LeadId || model.LeadId !== authorizedLead.id)) {
      return res.status(404).json({ error: 'Clearance model not found' });
    }

    res.status(200).json({ data: model });
  } catch (error) {
    console.error('Error fetching clearance model:', error);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// PATCH /api/clearance/:id - Update a specific model (Admin only)
router.patch('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, projectName, configurationData } = req.body;
    const model = await ClearanceModel.findByPk(id);

    if (!model) {
      return res.status(404).json({ error: 'Clearance model not found' });
    }

    await model.update({
      status: status !== undefined ? status : model.status,
      projectName: projectName !== undefined ? projectName : model.projectName,
      configurationData: configurationData !== undefined ? configurationData : model.configurationData,
    });

    res.status(200).json({ message: 'Clearance model updated', data: model });
  } catch (error) {
    console.error('Error updating clearance model:', error);
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

module.exports = router;
