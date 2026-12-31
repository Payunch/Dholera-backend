const express = require('express');
const router = express.Router();
const { Setting } = require('../models');
const { verifyToken } = require('./auth');
const { logAuditEvent } = require('../services/auditLogger');
const { cleanText } = require('../utils/sanitize');

const parseInteger = (value, fallback) => {
  const parsed = Number.parseInt(String(value ?? '').trim(), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const autoBlogService = require('../services/autoBlogService');

// Public app release info for APK distribution and forced-update checks.
// Supports ?target=user (default) or ?target=admin for separate User & Admin APKs.
router.get('/app-info', async (req, res) => {
  try {
    // When a user opens the mobile app, trigger auto-blog catch-up if today's slot is pending
    setImmediate(() => {
      autoBlogService.checkAndRunDailySlot({ trigger: 'app_open' }).catch(err => {
        console.warn('[AutoBlog] App-open trigger catch-up error:', err.message);
      });
    });

    const target = String(req.query.target || 'user').trim().toLowerCase() === 'admin' ? 'admin' : 'user';
    const settings = await Setting.findAll({
      where: { category: 'app_release' }
    });

    const userConfig = {
      apkUrl: process.env.APP_APK_URL || 'https://api.dholeraplatform.com/downloads/dholera.apk',
      requiredBuildNumber: parseInteger(process.env.APP_REQUIRED_BUILD_NUMBER, 8),
      latestBuildNumber: parseInteger(process.env.APP_LATEST_BUILD_NUMBER, 8),
      releaseNotes: process.env.APP_RELEASE_NOTES || '',
      updateTitle: process.env.APP_UPDATE_TITLE || 'Update Required',
      updateMessage: process.env.APP_UPDATE_MESSAGE || 'A newer APK is available. Please update to continue.',
      forceUpdate: String(process.env.APP_FORCE_UPDATE || 'true') === 'true'
    };

    const adminConfig = {
      apkUrl: process.env.ADMIN_APP_APK_URL || 'https://api.dholeraplatform.com/downloads/dholera-admin.apk',
      requiredBuildNumber: parseInteger(process.env.ADMIN_APP_REQUIRED_BUILD_NUMBER, userConfig.requiredBuildNumber),
      latestBuildNumber: parseInteger(process.env.ADMIN_APP_LATEST_BUILD_NUMBER, userConfig.latestBuildNumber),
      releaseNotes: process.env.ADMIN_APP_RELEASE_NOTES || userConfig.releaseNotes,
      updateTitle: process.env.ADMIN_APP_UPDATE_TITLE || 'Admin App Update Required',
      updateMessage: process.env.ADMIN_APP_UPDATE_MESSAGE || 'A newer Dholera Admin APK is available. Please update to continue.',
      forceUpdate: String(process.env.ADMIN_APP_FORCE_UPDATE || 'true') === 'true'
    };

    for (const setting of settings) {
      if (setting.key === 'apkUrl') userConfig.apkUrl = setting.value || userConfig.apkUrl;
      if (setting.key === 'requiredBuildNumber') userConfig.requiredBuildNumber = parseInteger(setting.value, userConfig.requiredBuildNumber);
      if (setting.key === 'latestBuildNumber') userConfig.latestBuildNumber = parseInteger(setting.value, userConfig.latestBuildNumber);
      if (setting.key === 'releaseNotes') userConfig.releaseNotes = setting.value || userConfig.releaseNotes;
      if (setting.key === 'updateTitle') userConfig.updateTitle = setting.value || userConfig.updateTitle;
      if (setting.key === 'updateMessage') userConfig.updateMessage = setting.value || userConfig.updateMessage;
      if (setting.key === 'forceUpdate') userConfig.forceUpdate = String(setting.value).toLowerCase() === 'true';

      if (setting.key === 'adminApkUrl') adminConfig.apkUrl = setting.value || adminConfig.apkUrl;
      if (setting.key === 'adminRequiredBuildNumber') adminConfig.requiredBuildNumber = parseInteger(setting.value, adminConfig.requiredBuildNumber);
      if (setting.key === 'adminLatestBuildNumber') adminConfig.latestBuildNumber = parseInteger(setting.value, adminConfig.latestBuildNumber);
      if (setting.key === 'adminReleaseNotes') adminConfig.releaseNotes = setting.value || adminConfig.releaseNotes;
      if (setting.key === 'adminUpdateTitle') adminConfig.updateTitle = setting.value || adminConfig.updateTitle;
      if (setting.key === 'adminUpdateMessage') adminConfig.updateMessage = setting.value || adminConfig.updateMessage;
      if (setting.key === 'adminForceUpdate') adminConfig.forceUpdate = String(setting.value).toLowerCase() === 'true';
    }

    const activeConfig = target === 'admin' ? adminConfig : userConfig;
    return res.json({
      success: true,
      target,
      ...activeConfig
    });
  } catch (err) {
    console.error('[settings.getAppInfo]', err);
    return res.status(500).json({ error: 'Unable to load app info right now.' });
  }
});

// GET all business settings
router.get('/', verifyToken, async (req, res) => {
  try {
    const settings = await Setting.findAll({
      where: { category: 'business_details' }
    });
    
    // Convert array to object for easier frontend use
    const config = {};
    settings.forEach(s => {
      config[s.key] = s.value;
    });
    
    res.json(config);
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

// POST update settings
router.post('/', verifyToken, async (req, res) => {
  try {
    const updates = req.body; // { key: value, ... }
    
    for (const [key, value] of Object.entries(updates)) {
      const cleanValue = cleanText(String(value), 500);
      
      const [setting, created] = await Setting.findOrCreate({
        where: { key },
        defaults: { value: cleanValue, category: 'business_details' }
      });
      
      if (!created) {
        await setting.update({ value: cleanValue });
      }
    }

    await logAuditEvent({
      eventType: 'settings.updated',
      actorType: 'admin',
      actorId: req.user?.role || 'admin',
      success: true,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      details: { keys: Object.keys(updates) }
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Unable to complete this action right now.' });
  }
});

module.exports = router;

