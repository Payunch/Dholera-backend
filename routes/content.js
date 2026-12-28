const express = require('express');
const { z } = require('zod');
const router = express.Router();
const { Project, TpMap, Portal } = require('../models');
const { verifyToken } = require('./auth');

const nullableTrimmedString = (max) => z.string().trim().max(max).optional().nullable();

const projectBaseSchema = z.object({
  slug: z.string().trim().min(1).max(160).regex(/^[a-z0-9-]+$/i, 'slug must be alphanumeric with hyphens'),
  name: z.string().trim().min(1).max(200),
  category: z.enum(['Residential', 'Commercial', 'Industrial']),
  taglineKey: z.string().trim().min(1).max(200),
  descKey: z.string().trim().min(1).max(200),
  plotSizes: nullableTrimmedString(500),
  offering: nullableTrimmedString(500),
  roadWidth: nullableTrimmedString(150),
  zoning: nullableTrimmedString(150),
  status: nullableTrimmedString(120),
  reraApproved: z.boolean().optional(),
  mapUrl: nullableTrimmedString(1000),
  whatsappText: nullableTrimmedString(1000),
  location: nullableTrimmedString(250),
  image: nullableTrimmedString(500),
  verificationStatus: z.enum(['unverified', 'pending', 'verified']).optional(),
  lastVerifiedAt: z.union([z.string().datetime(), z.date()]).optional().nullable(),
  lastPriceUpdatedAt: z.union([z.string().datetime(), z.date()]).optional().nullable(),
  tpZone: nullableTrimmedString(120),
  priceMin: z.number().int().nonnegative().optional().nullable(),
  priceMax: z.number().int().nonnegative().optional().nullable(),
  naStatus: nullableTrimmedString(200),
  formFStatus: nullableTrimmedString(200),
  reraStatus: nullableTrimmedString(200),
  projectUrl: nullableTrimmedString(500),
  whatsappNumber: nullableTrimmedString(30),
  developer: nullableTrimmedString(200),
  surveyNumbers: nullableTrimmedString(200),
  totalPlannedPlots: z.number().int().nonnegative().optional().nullable(),
  plotSizeCategories: z.string().max(10000).optional().nullable(),
  naPermissions: z.string().max(10000).optional().nullable(),
  verificationEvidence: z.string().max(20000).optional().nullable(),
  portal_id: z.number().int().positive().optional().nullable()
}).strict();

const projectUpdateSchema = projectBaseSchema.partial().strict().refine(
  (obj) => Object.keys(obj).length > 0,
  { message: 'At least one valid project field is required' }
);

const tpMapBaseSchema = z.object({
  tp_id: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  area: z.string().trim().min(1).max(200),
  focus: z.string().trim().min(1).max(500),
  badges: z.array(z.object({
    text: z.string().trim().min(1).max(80),
    type: z.string().trim().min(1).max(40)
  }).strict()).max(20).optional().nullable()
}).strict();

const tpMapUpdateSchema = tpMapBaseSchema.partial().strict().refine(
  (obj) => Object.keys(obj).length > 0,
  { message: 'At least one valid TP map field is required' }
);

const parsePositiveId = (raw) => {
  const id = Number.parseInt(raw, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const publicCache = (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  next();
};

// --- PROJECTS ---

// GET all projects
router.get('/projects', publicCache, async (req, res) => {
  try {
    const where = {};
    if (req.query.verifiedOnly === 'true') {
      where.verificationStatus = 'verified';
    }
    const projects = await Project.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// GET single project by slug
router.get('/projects/:slug', publicCache, async (req, res) => {
  try {
    const project = await Project.findOne({ where: { slug: req.params.slug } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// POST create project (Admin)
router.post('/projects', verifyToken, async (req, res) => {
  try {
    const parsed = projectBaseSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid project payload' });
    }
    const project = await Project.create(parsed.data);
    res.status(201).json({ success: true, project });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// PUT update project (Admin)
router.put('/projects/:id', verifyToken, async (req, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid project ID' });
    const parsed = projectUpdateSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid project update payload' });
    }
    const project = await Project.findByPk(id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    await project.update(parsed.data);
    res.json({ success: true, project });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// DELETE project (Admin)
router.delete('/projects/:id', verifyToken, async (req, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid project ID' });
    const project = await Project.findByPk(id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    await project.destroy();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// --- TP MAPS ---

// GET all TP Maps
router.get('/tp-maps', publicCache, async (req, res) => {
  try {
    const maps = await TpMap.findAll({ order: [['tp_id', 'ASC']] });
    res.json(maps);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// POST create TP Map (Admin)
router.post('/tp-maps', verifyToken, async (req, res) => {
  try {
    const parsed = tpMapBaseSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid TP map payload' });
    }
    const map = await TpMap.create(parsed.data);
    res.status(201).json({ success: true, map });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// PUT update TP Map (Admin)
router.put('/tp-maps/:id', verifyToken, async (req, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid TP map ID' });
    const parsed = tpMapUpdateSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid TP map update payload' });
    }
    const map = await TpMap.findByPk(id);
    if (!map) return res.status(404).json({ error: 'Map not found' });
    await map.update(parsed.data);
    res.json({ success: true, map });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// DELETE TP Map (Admin)
router.delete('/tp-maps/:id', verifyToken, async (req, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid TP map ID' });
    const map = await TpMap.findByPk(id);
    if (!map) return res.status(404).json({ error: 'Map not found' });
    await map.destroy();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// --- PORTALS ---

// GET all Portals
router.get('/portals', publicCache, async (req, res) => {
  try {
    const portals = await Portal.findAll({ order: [['id', 'ASC']] });
    res.json(portals);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

module.exports = router;

