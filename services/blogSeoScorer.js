const OWNED_DOMAIN_REGEX = /^https?:\/\/(?:www\.)?dholeraplatform\.com(?:[\/?#]|$)/i;
const INTERROGATIVE_PREFIX_REGEX = /^(?:(?:q\d*[:.)-]|\d+[.)])\s*)?(?:what|how|is|can|when|why|which|where|who|do|does|will|are|should)\b/i;

function stripHtml(value = '') {
  return String(value || '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function makeSlug(value = '') {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Normalizes a focus keyword into a single cohesive phrase without comma stuffing.
 */
function normalizeFocusKeyword(rawFocusKeyword = '', fallbackTitle = '', fallbackTags = '') {
  const candidates = [rawFocusKeyword, fallbackTags, fallbackTitle]
    .map(v => String(v || '').trim())
    .filter(Boolean);

  for (const candidate of candidates) {
    const firstPhrase = candidate.split(',')[0].replace(/\s+/g, ' ').trim();
    if (firstPhrase) {
      return firstPhrase.slice(0, 120);
    }
  }
  return '';
}

function containsKeyword(text = '', keyword = '') {
  const safeText = String(text || '').toLowerCase();
  const safeKeyword = String(keyword || '').trim().toLowerCase();
  if (!safeText || !safeKeyword) return false;
  if (safeText.includes(safeKeyword)) return true;

  const significantWords = safeKeyword.split(/\s+/).filter(w => w.length > 3);
  if (significantWords.length >= 2) {
    return significantWords.every(w => safeText.includes(w));
  }
  if (significantWords.length === 1) {
    return safeText.includes(significantWords[0]);
  }
  return false;
}

function countLinks(html = '') {
  const anchorMatches = [...String(html || '').matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)];
  let internalLinks = 0;
  let externalLinks = 0;

  for (const match of anchorMatches) {
    const href = (match[1] || '').trim();
    if (!href) continue;

    if (href.startsWith('/') && !href.startsWith('//')) {
      internalLinks += 1;
    } else if (OWNED_DOMAIN_REGEX.test(href)) {
      internalLinks += 1;
    } else if (/^https?:\/\//i.test(href)) {
      externalLinks += 1;
    }
  }

  return { internalLinks, externalLinks };
}

function extractFaqQuestions(html = '') {
  const headingMatches = [...String(html || '').matchAll(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  const questions = [];

  for (const match of headingMatches) {
    const tag = `h${match[1]}`;
    const text = stripHtml(match[2]).trim();
    if (!text) continue;

    const isInterrogative = INTERROGATIVE_PREFIX_REGEX.test(text);
    const endsWithQuestionMark = /\?\s*$/.test(text);

    if (isInterrogative || (tag === 'h3' && endsWithQuestionMark) || (tag === 'h2' && endsWithQuestionMark)) {
      questions.push(text);
    }
  }

  // Also support <details class="faq-accordion-item"><summary>...</summary>
  if (questions.length === 0) {
    const summaryMatches = [...String(html || '').matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)];
    for (const match of summaryMatches) {
      const text = stripHtml(match[1]).trim();
      if (text && (INTERROGATIVE_PREFIX_REGEX.test(text) || /\?\s*$/.test(text))) {
        questions.push(text);
      }
    }
  }

  return questions;
}

/**
 * Deterministic 100-point 18-rule blog SEO evaluator aligned with
 * Dholera-frontend/src/features/admin/utils/seoScore.js and BLOGANTIGRAVITY.TXT.
 */
const VALID_SOURCE_STATUSES = new Set([
  'verified',
  'secondary',
  'developer',
  'market_asking',
  'unverified',
]);

function hasMajorNumericalClaims(cleanText = '') {
  return /(?:₹\s?\d[\d,]*(?:\.\d+)?|\d+(?:\.\d+)?\s*%|\d+\s*MW|\d[\d,]*\s*(?:crore|lakh|km|sq\.?\s*yd|acre))/i.test(cleanText);
}

function validateSourceRegister(sourceRegister = [], cleanText = '') {
  const entries = Array.isArray(sourceRegister) ? sourceRegister : [];
  const blockers = [];
  const warnings = [];
  const hasClaims = hasMajorNumericalClaims(cleanText);

  if (hasClaims && entries.length === 0) {
    blockers.push({
      code: 'missing_source_register',
      message: 'Missing structured sourceRegister for numerical/infrastructure claims.'
    });
    return { valid: false, blockers, warnings, verifiedCount: 0 };
  }

  let verifiedCount = 0;
  const nowMs = Date.now();
  const maxAgeMs = 180 * 24 * 60 * 60 * 1000;

  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i] || {};
    const status = String(entry.status || '').trim().toLowerCase();
    const url = String(entry.sourceUrl || '').trim();
    const hasValidUrl = /^https?:\/\/.+/i.test(url);

    if (!entry.claim || !entry.sourceName || !hasValidUrl) {
      blockers.push({
        code: 'incomplete_source_entry',
        message: `Source entry #${i + 1} is missing claim, sourceName, or valid sourceUrl.`
      });
      continue;
    }

    if (!VALID_SOURCE_STATUSES.has(status) || status === 'unverified') {
      blockers.push({
        code: 'unverified_source_claim',
        message: `Source claim "${String(entry.claim).slice(0, 60)}" is unverified.`
      });
      continue;
    }

    if (entry.publishedDate) {
      const pubMs = new Date(entry.publishedDate).getTime();
      if (!Number.isNaN(pubMs) && (nowMs - pubMs) > maxAgeMs) {
        warnings.push({
          code: 'stale_source_date',
          message: `Source for "${String(entry.claim).slice(0, 50)}" is older than 180 days (${entry.publishedDate}).`
        });
      }
    }

    verifiedCount += 1;
  }

  return {
    valid: blockers.length === 0,
    blockers,
    warnings,
    verifiedCount
  };
}

function evaluateTranslationParity(englishWordCount = 0, { content_gu = '', content_hi = '' } = {}) {
  const minRequiredWords = Math.round(englishWordCount * 0.6);
  const issues = [];

  const checkLang = (lang, html) => {
    const raw = String(html || '').trim();
    if (!raw) return;
    const text = stripHtml(raw);
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    if (englishWordCount >= 100 && words.length < minRequiredWords) {
      issues.push({
        lang,
        wordCount: words.length,
        minRequiredWords,
        reason: `${lang.toUpperCase()} translation has ${words.length} words (minimum 60% rule requires ${minRequiredWords}).`
      });
    }
  };

  checkLang('gu', content_gu);
  checkLang('hi', content_hi);

  return {
    minRequiredWords,
    translationBlocked: issues.length > 0,
    issues
  };
}

function detectImageCaptionIssues(html = '', imageAltText = '') {
  const blockers = [];
  const warnings = [];
  const rawHtml = String(html || '');

  if (!String(imageAltText || '').trim()) {
    warnings.push({
      code: 'missing_image_alt',
      message: 'Cover image ALT text is missing.'
    });
  }

  const figcaptions = [...rawHtml.matchAll(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/gi)]
    .map((m) => stripHtml(m[1]).trim())
    .filter(Boolean);

  const hasAiGeneratedImages = /auto-?generated|conceptual|ai[- ]generated|dholera_news_/i.test(rawHtml);
  if (hasAiGeneratedImages) {
    for (const caption of figcaptions) {
      const claimsActualSitePhoto = /\b(?:actual|live|real|site\s+photo|on-site\s+photograph)\b/i.test(caption);
      const disclosesConcept = /\b(?:conceptual|illustration|illustrative|artist|render)\b/i.test(caption);
      if (claimsActualSitePhoto && !disclosesConcept) {
        blockers.push({
          code: 'misleading_image_caption',
          message: `Caption "${caption.slice(0, 60)}" presents a conceptual render as an actual site photo.`
        });
      }
    }
  }

  return { blockers, warnings };
}

function evaluateBlogSeo({
  title = '',
  content = '',
  focusKeyword = '',
  seoKeywords = '',
  seoTitle = '',
  seoDescription = '',
  slug = '',
  imageUrl = '',
  imageAltText = '',
  tags = '',
  sourceRegister = null,
  author = '',
  publishedAt = null,
  content_gu = '',
  content_hi = '',
  existingSlugs = []
} = {}) {
  const safeTitle = String(title || '').trim();
  const safeContent = String(content || '').trim();
  const rawFocusInput = (
    focusKeyword !== undefined && focusKeyword !== null && String(focusKeyword).trim() !== ''
      ? String(focusKeyword)
      : String(seoKeywords || '')
  ).trim();
  const safeSeoTitle = String(seoTitle || safeTitle || '').trim();
  const safeSeoDescription = String(seoDescription || '').trim();
  const safeSlug = String(slug || '').trim().toLowerCase();
  const safeImageUrl = String(imageUrl || '').trim();
  const safeImageAltText = String(imageAltText || '').trim();
  const safeTags = String(tags || '').trim();

  const tagList = safeTags.split(',').map(t => t.trim()).filter(Boolean);
  const rawKeywords = (rawFocusInput || safeTags).split(',').map(k => k.trim()).filter(Boolean);
  const keyword = (rawKeywords[0] || '').trim().toLowerCase();

  const cleanContent = stripHtml(safeContent);
  const words = cleanContent ? cleanContent.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const headingMatches = safeContent.match(/<h[23]\b[^>]*>[\s\S]*?<\/h[23]>/gi) || [];
  const headingText = headingMatches.map(h => stripHtml(h)).join(' ').toLowerCase();
  const headingCount = headingMatches.length;

  let keywordMatches = 0;
  if (keyword) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    keywordMatches = (cleanContent.toLowerCase().match(new RegExp(escaped, 'g')) || []).length;
  }
  const density = wordCount > 0 ? (keywordMatches / wordCount) * 100 : 0;

  const { internalLinks, externalLinks } = countLinks(safeContent);
  const faqQuestions = extractFaqQuestions(safeContent);
  const faqs = faqQuestions.length;

  const kwSlug = makeSlug(keyword);
  const slugWords = kwSlug.split('-').filter(w => w.length > 3);
  const slugHasKeyword = Boolean(keyword) && (
    (kwSlug && safeSlug.includes(kwSlug)) ||
    (slugWords.length >= 2
      ? slugWords.every(w => safeSlug.includes(w))
      : slugWords.some(w => safeSlug.includes(w)))
  );

  const rawChecks = [
    {
      id: 'primary_keyword',
      label: 'Primary keyword is set',
      passed: Boolean(keyword),
      maxPoints: 4,
      improvement: 'Set a clear primary focus keyword phrase for the article.'
    },
    {
      id: 'single_phrase_keyword',
      label: 'Focus keyword is a single phrase (no comma stuffing)',
      passed: Boolean(rawFocusInput) && !rawFocusInput.includes(','),
      maxPoints: 4,
      improvement: 'Keep focus keyword to a single cohesive phrase without commas.'
    },
    {
      id: 'seo_title_length',
      label: 'SEO title is 45–65 characters',
      passed: safeSeoTitle.length >= 45 && safeSeoTitle.length <= 65,
      maxPoints: 10,
      improvement: `Adjust SEO title from ${safeSeoTitle.length} to 45–65 characters.`
    },
    {
      id: 'seo_title_keyword',
      label: 'SEO title includes the keyword',
      passed: containsKeyword(safeSeoTitle, keyword),
      maxPoints: 6,
      improvement: 'Include the focus keyword naturally in the SEO title.'
    },
    {
      id: 'meta_description_length',
      label: 'Meta description is 135–165 characters',
      passed: safeSeoDescription.length >= 135 && safeSeoDescription.length <= 165,
      maxPoints: 10,
      improvement: `Adjust meta description from ${safeSeoDescription.length} to 135–165 characters.`
    },
    {
      id: 'meta_description_keyword',
      label: 'Meta description includes the keyword',
      passed: containsKeyword(safeSeoDescription, keyword),
      maxPoints: 5,
      improvement: 'Include the focus keyword in the meta description.'
    },
    {
      id: 'slug_keyword',
      label: 'URL is short and includes the keyword',
      passed: safeSlug.length >= 3 && safeSlug.length <= 80 && slugHasKeyword,
      maxPoints: 6,
      improvement: 'Use a clean 3–80 character URL slug containing the focus keyword.'
    },
    {
      id: 'opening_keyword',
      label: 'Keyword appears in the opening paragraph',
      passed: containsKeyword(cleanContent.slice(0, 450), keyword),
      maxPoints: 8,
      improvement: 'Include the focus keyword within the opening paragraph.'
    },
    {
      id: 'heading_keyword',
      label: 'Keyword appears in a heading',
      passed: containsKeyword(headingText, keyword),
      maxPoints: 6,
      improvement: 'Add the focus keyword to at least one H2 or H3 subheading.'
    },
    {
      id: 'keyword_density',
      label: 'Natural keyword density (0.4–2.5%)',
      passed: density >= 0.4 && density <= 2.5,
      maxPoints: 5,
      improvement: `Keep keyword density within 0.4%–2.5% (currently ${density.toFixed(2)}%).`
    },
    {
      id: 'word_count',
      label: 'Article has 1,000+ words',
      passed: wordCount >= 1000,
      maxPoints: 8,
      improvement: `Expand article depth to 1,000+ words (currently ${wordCount} words).`
    },
    {
      id: 'heading_sections',
      label: 'At least three H2/H3 sections',
      passed: headingCount >= 3,
      maxPoints: 4,
      improvement: 'Organize the content into at least 3 H2/H3 headings.'
    },
    {
      id: 'cover_image',
      label: 'Cover image is selected',
      passed: Boolean(safeImageUrl),
      maxPoints: 4,
      improvement: 'Select a cover image for the article.'
    },
    {
      id: 'image_alt_keyword',
      label: 'Image ALT text includes the keyword',
      passed: Boolean(safeImageAltText) && containsKeyword(safeImageAltText, keyword),
      maxPoints: 5,
      improvement: 'Include the focus keyword in the cover image ALT text.'
    },
    {
      id: 'internal_links',
      label: '2–6 internal links',
      passed: internalLinks >= 2 && internalLinks <= 6,
      maxPoints: 5,
      improvement: `Add 2–6 internal DholeraPlatform links (currently ${internalLinks}).`
    },
    {
      id: 'external_links',
      label: '1–4 authority external links',
      passed: externalLinks >= 1 && externalLinks <= 4,
      maxPoints: 5,
      improvement: `Add 1–4 authority external links (currently ${externalLinks}).`
    },
    {
      id: 'faq_questions',
      label: 'FAQ section has >= 3 questions',
      passed: faqs >= 3,
      maxPoints: 3,
      improvement: `Add at least 3 FAQ questions in H2/H3 headings (currently ${faqs}).`
    },
    {
      id: 'tags_count',
      label: 'Four to eight relevant tags',
      passed: tagList.length >= 4 && tagList.length <= 10,
      maxPoints: 2,
      improvement: `Include 4–8 comma-separated tags (currently ${tagList.length}).`
    }
  ];

  const checks = rawChecks.map(({ id, label, passed, maxPoints }) => ({
    id,
    label,
    passed,
    points: passed ? maxPoints : 0,
    maxPoints
  }));

  const score = checks.reduce((total, item) => total + item.points, 0);
  const failed = rawChecks.filter(c => !c.passed);
  const missingItems = failed.map(c => c.label.slice(0, 120));
  const improvements = failed.map(c => c.improvement.slice(0, 120));

  const blockers = [];
  const warnings = [];

  const isDateSpecificKeyword = /\b\d{1,2}\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+20\d{2}\b/i.test(keyword);
  if (isDateSpecificKeyword && keywordMatches > 6) {
    warnings.push({
      code: 'date_keyword_repetition',
      message: `Exact date keyword "${keyword}" repeated ${keywordMatches} times (>6 threshold).`
    });
  } else if (density > 1.5) {
    warnings.push({
      code: 'high_keyword_density',
      message: `Keyword density is ${density.toFixed(2)}% (>1.5% review threshold).`
    });
  }

  if (!String(author || '').trim()) {
    warnings.push({
      code: 'missing_author',
      message: 'Article author is missing.'
    });
  }

  if (publishedAt !== undefined && publishedAt !== null && String(publishedAt).trim() === '') {
    warnings.push({
      code: 'missing_date',
      message: 'Article publish date is missing.'
    });
  }

  if (Array.isArray(existingSlugs) && safeSlug && existingSlugs.includes(safeSlug)) {
    warnings.push({
      code: 'duplicate_article_intent',
      message: `Slug "${safeSlug}" already exists in archive; review for duplicate intent.`
    });
  }

  const captionAudit = detectImageCaptionIssues(safeContent, safeImageAltText);
  blockers.push(...captionAudit.blockers);
  warnings.push(...captionAudit.warnings);

  const sourceAudit = sourceRegister !== null
    ? validateSourceRegister(sourceRegister, cleanContent)
    : { valid: true, blockers: [], warnings: [], verifiedCount: 0 };
  blockers.push(...sourceAudit.blockers);
  warnings.push(...sourceAudit.warnings);

  const translationAudit = evaluateTranslationParity(wordCount, { content_gu, content_hi });
  if (translationAudit.translationBlocked) {
    warnings.push({
      code: 'incomplete_translation',
      message: translationAudit.issues.map((i) => i.reason).join(' ')
    });
  }

  const decisionStatus = blockers.length > 0
    ? 'block'
    : (warnings.length > 0 ? 'review' : 'pass');

  return {
    score,
    checks,
    wordCount,
    density: Number(density.toFixed(2)),
    keywordMatches,
    internalLinks,
    externalLinks,
    faqs,
    faqQuestions,
    keyword,
    missingItems,
    improvements,
    qualityDecision: {
      status: decisionStatus,
      blockers,
      warnings,
      translationBlocked: translationAudit.translationBlocked,
      translationIssues: translationAudit.issues,
      sourceVerifiedCount: sourceAudit.verifiedCount
    }
  };
}

module.exports = {
  OWNED_DOMAIN_REGEX,
  containsKeyword,
  countLinks,
  detectImageCaptionIssues,
  evaluateBlogSeo,
  evaluateTranslationParity,
  extractFaqQuestions,
  hasMajorNumericalClaims,
  makeSlug,
  normalizeFocusKeyword,
  stripHtml,
  validateSourceRegister
};
