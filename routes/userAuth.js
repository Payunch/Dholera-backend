const express = require('express');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const controller = require('../controllers/userAuthController');
const { requestBody, signupSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } = require('../utils/requestValidation');
const router = express.Router();

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const mime = String(file.mimetype || '').toLowerCase();
    const name = String(file.originalname || '').toLowerCase();
    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp'];
    if (
      allowedMimes.includes(mime) ||
      (mime === 'application/octet-stream' && allowedExts.some((ext) => name.endsWith(ext)))
    ) {
      return cb(null, true);
    }
    return cb(new Error('Only JPG, PNG, and WebP images are supported.'));
  },
});

const limitConfig = (prefix, fallbackWindowMs, fallbackMax) => ({
  windowMs: Number.parseInt(process.env[`${prefix}_WINDOW_MS`] || `${fallbackWindowMs}`, 10),
  max: Number.parseInt(process.env[`${prefix}_MAX`] || `${fallbackMax}`, 10),
});

const signupLimiter = rateLimit({
  ...limitConfig('USER_SIGNUP_LIMIT', 60 * 60 * 1000, 5),
  keyGenerator: (req) => `${req.ip}:${String(req.body?.email || req.body?.phone || '').toLowerCase()}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many signup attempts. Please try again later.' },
});

const loginLimiter = rateLimit({
  ...limitConfig('USER_LOGIN_LIMIT', 15 * 60 * 1000, 10),
  keyGenerator: (req) => `${req.ip}:${String(req.body?.identifier || '').toLowerCase()}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again later.' },
});

const resetLimiter = rateLimit({
  ...limitConfig('USER_RESET_LIMIT', 15 * 60 * 1000, 5),
  keyGenerator: (req) => `${req.ip}:${String(req.body?.email || '').toLowerCase()}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many reset requests. Please try again later.' },
});

router.post('/signup', signupLimiter, requestBody(signupSchema), controller.signup);
router.post('/login', loginLimiter, requestBody(loginSchema), controller.login);
router.post('/forgot-password', resetLimiter, requestBody(forgotPasswordSchema), controller.requestPasswordReset);
router.post('/reset-password', resetLimiter, requestBody(resetPasswordSchema), controller.resetPassword);
router.get('/me', controller.requireUser, controller.me);
router.get('/export-data', controller.requireUser, controller.exportMyData);
router.patch('/profile', controller.requireUser, controller.updateProfile);
router.put('/profile', controller.requireUser, controller.updateProfile);
router.post('/avatar', controller.requireUser, (req, res, next) => {
  avatarUpload.single('avatar')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Invalid image upload.' });
    }
    return next();
  });
}, controller.uploadAvatar);
router.get('/onboarding', controller.requireUser, controller.getOnboarding);
router.put('/onboarding', controller.requireUser, controller.updateOnboarding);
router.post('/fcm-token', controller.requireUser, controller.updateFcmToken);
router.patch('/consent', controller.requireUser, controller.updateConsent);
router.delete('/me', controller.requireUser, controller.deleteAccount);
router.delete('/delete-account', controller.requireUser, controller.deleteAccount);
module.exports = router;
