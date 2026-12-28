const { z } = require('zod');

const normalizeIndianPhoneInput = (value) => {
  const digits = String(value ?? '').replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  return digits;
};

const emailSchema = z.string().trim().toLowerCase().email().max(255);
const phoneSchema = z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.');
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,72}$/;
const strongPasswordSchema = z.string()
  .refine((v) => v === v.trim(), 'Password cannot start or end with spaces.')
  .refine(
    (v) => strongPasswordRegex.test(v),
    'Password must be 8–72 characters with uppercase, lowercase, number, and special character.'
  );
const sixDigitOtpSchema = z.string().trim().regex(/^\d{6}$/, 'OTP must be exactly 6 digits.');

const attributionFields = {
  utm_source: z.string().trim().max(80).optional().default(''),
  utm_medium: z.string().trim().max(120).optional().default(''),
  utm_campaign: z.string().trim().max(160).optional().default(''),
  utm_content: z.string().trim().max(160).optional().default(''),
  utm_term: z.string().trim().max(160).optional().default(''),
  gclid: z.string().trim().max(255).optional().default(''),
  first_touch_source: z.string().trim().max(120).optional().default(''),
};

const isStrictTrue = (v) => v === true || v === 'true' || v === 1 || v === '1';
const parseOptionalBoolean = (fallback) => (v) => {
  if (v === undefined || v === null || v === '') return fallback;
  if (v === false || v === 'false' || v === 0 || v === '0') return false;
  if (v === true || v === 'true' || v === 1 || v === '1') return true;
  return Boolean(v);
};

const signupSchema = z.preprocess((raw) => {
  if (!raw || typeof raw !== 'object') return raw;
  const acceptedTerms = raw.acceptedTerms ?? raw.accepted_terms;
  const acceptedPrivacy = raw.acceptedPrivacy ?? raw.accepted_privacy;
  return {
    ...raw,
    phone: normalizeIndianPhoneInput(raw.phone),
    acceptedTerms: isStrictTrue(acceptedTerms),
    acceptedPrivacy: isStrictTrue(acceptedPrivacy),
    data_improvement_consent: parseOptionalBoolean(true)(raw.data_improvement_consent),
  };
}, z.object({
  name: z.string().trim().min(1, 'Enter your full name.').max(120),
  phone: phoneSchema,
  email: emailSchema,
  password: strongPasswordSchema,
  acceptedTerms: z.boolean().refine((v) => v === true, 'Accept the Terms & Conditions.'),
  acceptedPrivacy: z.boolean().refine((v) => v === true, 'Accept the Privacy Policy.'),
  data_improvement_consent: z.boolean().optional().default(true),
  preferred_language: z.string().trim().max(10).optional().default('en'),
  preferred_theme: z.string().trim().max(20).optional().default('light'),
  source: z.string().trim().max(80).optional().default('App Signup'),
  investor_preferences: z.union([z.string().max(4000), z.record(z.string(), z.any())]).optional(),
  ...attributionFields,
}));

const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your email or mobile number.').max(255),
  password: z.string().min(4, 'Enter your password.').max(72),
});

const forgotPasswordSchema = z.object({
  email: emailSchema,
});

const resetPasswordSchema = z.object({
  email: emailSchema,
  otp: sixDigitOtpSchema,
  password: strongPasswordSchema,
});

const leadNameSchema = z.string().trim().min(1, 'Name is required.').max(120);
const leadPhoneSchema = z.preprocess(
  (value) => normalizeIndianPhoneInput(value),
  z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid mobile number.')
);

const onboardLeadSchema = z.object({
  name: leadNameSchema.optional(),
  phone: leadPhoneSchema,
  source: z.string().trim().max(80).optional().default(''),
  browserFingerprint: z.string().trim().max(120).optional().default(''),
  sessionId: z.string().trim().max(100).optional().default(''),
  preferred_language: z.string().trim().max(5).optional().default('en'),
  budget: z.string().trim().max(64).optional().default(''),
  preferredZone: z.string().trim().max(80).optional().default(''),
  plotSize: z.string().trim().max(64).optional().default(''),
  blogSlug: z.string().trim().max(160).optional().default(''),
  projectSlug: z.string().trim().max(160).optional().default(''),
  plotCategory: z.string().trim().max(120).optional().default(''),
  projectId: z.union([z.number().int().positive(), z.string().trim().max(64)]).optional().nullable(),
  consentAccepted: z.boolean().optional(),
  ...attributionFields,
});

const verifyOtpSchema = z.object({
  name: leadNameSchema.optional(),
  phone: leadPhoneSchema,
  firebaseToken: z.string().trim().max(5000).optional().default(''),
  browserFingerprint: z.string().trim().max(120).optional().default(''),
  sessionId: z.string().trim().max(100).optional().default(''),
  preferred_language: z.string().trim().max(5).optional().default('en'),
  ...attributionFields,
});

const trackReturningSchema = z.object({
  page: z.string().trim().min(1).max(120),
  timeSpent: z.coerce.number().int().min(0).max(60).optional().default(5),
});

const updateProfileSchema = z.object({
  name: leadNameSchema.optional(),
});

const createLeadSchema = z.object({
  name: leadNameSchema,
  source: z.string().trim().max(80).optional().default(''),
  email: z.string().trim().max(255).optional().default(''),
  notes: z.string().trim().max(2000).optional().default(''),
  sessionId: z.string().trim().max(100).optional().default(''),
  phone: leadPhoneSchema,
  preferred_language: z.string().trim().max(5).optional().default('en'),
  ...attributionFields,
  utm_source: z.string().trim().max(80).optional().default('organic'),
});

const requestBody = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return res.status(400).json({ error: issue?.message || 'Invalid request.' });
  }
  req.body = parsed.data;
  return next();
};

module.exports = {
  signupSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  onboardLeadSchema,
  verifyOtpSchema,
  trackReturningSchema,
  updateProfileSchema,
  createLeadSchema,
  requestBody,
};
