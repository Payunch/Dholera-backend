const { GoogleGenerativeAI } = require('@google/generative-ai');
const {
  evaluateBlogSeo,
  makeSlug,
  normalizeFocusKeyword,
  stripHtml
} = require('./blogSeoScorer');

const stripCodeFences = (value = '') => value.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

function extractBalancedJsonObject(value = '') {
  const start = value.indexOf('{');
  if (start < 0) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < value.length; index += 1) {
    const character = value[index];
    if (escaped) { escaped = false; continue; }
    if (character === '\\' && inString) { escaped = true; continue; }
    if (character === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (character === '{') depth += 1;
    if (character === '}') {
      depth -= 1;
      if (depth === 0) return value.slice(start, index + 1);
    }
  }
  return null;
}

function parseJson(value) {
  const source = stripCodeFences(value);
  try { return JSON.parse(source); } catch (_) { /* extract an embedded response below */ }
  const object = extractBalancedJsonObject(source);
  if (!object) throw new Error('AI did not return a JSON object.');
  return JSON.parse(object);
}

function safeText(value, maxLength = 500) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function buildFallbackSeoTitle(seoTitle, title, primaryKeyword) {
  const explicit = safeText(seoTitle, 65);
  if (explicit) return explicit;
  const baseTitle = safeText(title, 65);
  if (baseTitle.length >= 45) return baseTitle;
  const suffix = baseTitle.toLowerCase().includes('dholera') ? ' | 2026 Guide' : ' | Dholera SIR Guide';
  const combined = `${baseTitle}${suffix}`.trim();
  if (combined.length <= 65) return combined;
  if (baseTitle) return baseTitle;
  return safeText(`${primaryKeyword} | Dholera SIR Guide`, 65) || 'Dholera SIR Infrastructure & Investment Guide';
}

function buildFallbackMetaDescription(seoDescription, content, title, primaryKeyword) {
  const explicit = safeText(seoDescription, 165);
  if (explicit) return explicit;

  const cleanBody = stripHtml(content);
  const seed = cleanBody || `${safeText(title, 90)} — verified Dholera SIR infrastructure, TP scheme updates, and buyer intelligence.`;
  if (seed.length <= 165) {
    if (seed.length >= 135) return seed;
    const extra = ` Explore ${primaryKeyword || 'Dholera SIR'} insights on DholeraPlatform.`;
    return `${seed}${extra}`.slice(0, 165).trim();
  }
  return `${seed.slice(0, 162).trim()}...`;
}

function buildFallbackTags(tags, primaryKeyword) {
  const parsed = String(tags || '')
    .split(',')
    .map(t => safeText(t, 60))
    .filter(Boolean)
    .slice(0, 8);
  if (parsed.length > 0) return parsed;
  const defaults = [primaryKeyword, 'Dholera SIR', 'Dholera Smart City', 'Dholera Investment']
    .map(t => safeText(t, 60))
    .filter(Boolean);
  return [...new Set(defaults)].slice(0, 8);
}

function buildDeterministicReviewResult({
  title,
  content,
  focusKeyword,
  seoKeywords,
  seoTitle,
  seoDescription,
  slug,
  imageAltText,
  imageTitle,
  tags,
  deterministic
}) {
  const primaryKeyword = normalizeFocusKeyword(focusKeyword || seoKeywords, title, tags) || 'Dholera SIR';
  const resolvedTitle = buildFallbackSeoTitle(seoTitle, title, primaryKeyword);
  const resolvedDescription = buildFallbackMetaDescription(seoDescription, content, title, primaryKeyword);
  const resolvedSlug = (
    makeSlug(safeText(slug, 120)).slice(0, 80).replace(/-+$/, '') ||
    makeSlug(safeText(title, 120)).slice(0, 80).replace(/-+$/, '') ||
    makeSlug(primaryKeyword).slice(0, 80).replace(/-+$/, '') ||
    'dholera-sir-update'
  );
  const resolvedAlt = safeText(imageAltText, 255) || `${primaryKeyword} - ${safeText(title, 140) || 'Dholera Smart City'}`.slice(0, 255);
  const resolvedImageTitle = safeText(imageTitle, 255) || safeText(title, 255) || resolvedTitle;
  const resolvedTags = buildFallbackTags(tags, primaryKeyword);

  return {
    estimatedScore: deterministic.score,
    primaryKeyword,
    seoTitle: resolvedTitle,
    metaDescription: resolvedDescription,
    slug: resolvedSlug,
    imageAltText: resolvedAlt,
    imageTitle: resolvedImageTitle,
    tags: resolvedTags,
    missingItems: deterministic.missingItems.slice(0, 5),
    improvements: deterministic.improvements.slice(0, 5),
    faqQuestions: deterministic.faqQuestions.slice(0, 4),
    deterministicScore: deterministic.score,
    checks: deterministic.checks,
    wordCount: deterministic.wordCount,
    density: deterministic.density,
    internalLinks: deterministic.internalLinks,
    externalLinks: deterministic.externalLinks,
    faqs: deterministic.faqs,
    aiEnhanced: false
  };
}

async function reviewBlogForSeo({
  title = '',
  content = '',
  category = '',
  focusKeyword = '',
  seoKeywords = '',
  seoTitle = '',
  seoDescription = '',
  slug = '',
  imageUrl = '',
  imageAltText = '',
  imageTitle = '',
  tags = '',
  mode = ''
} = {}) {
  const normalizedFocusKeyword = normalizeFocusKeyword(focusKeyword || seoKeywords, '', '');
  const deterministic = evaluateBlogSeo({
    title,
    content,
    focusKeyword: focusKeyword || seoKeywords || normalizedFocusKeyword,
    seoKeywords,
    seoTitle,
    seoDescription,
    slug,
    imageUrl,
    imageAltText,
    tags
  });

  const fallbackResult = buildDeterministicReviewResult({
    title,
    content,
    focusKeyword: focusKeyword || seoKeywords,
    seoKeywords,
    seoTitle,
    seoDescription,
    slug,
    imageAltText,
    imageTitle,
    tags,
    deterministic
  });

  const requestedMode = String(mode || '').trim().toLowerCase();
  if (requestedMode === 'deterministic') {
    return fallbackResult;
  }

  // The interactive admin review deliberately uses the free key only. It must
  // never fall back to GEMINI_API_KEY, which is reserved for auto-blog jobs.
  const geminiApiKey = process.env.GEMINI_API_KEY_free || '';
  if (!geminiApiKey) {
    if (requestedMode === 'ai_only') {
      const err = new Error('Free Gemini SEO-review key is not configured on the server.');
      err.status = 503;
      throw err;
    }
    return fallbackResult;
  }

  const ai = new GoogleGenerativeAI(geminiApiKey);
  const model = ai.getGenerativeModel({ model: process.env.GEMINI_TEXT_MODEL || 'gemini-3.5-flash' });
  const prompt = `You are a careful SEO editor for DholeraPlatform.com, an India-focused Dholera SIR information and real-estate portal.
Review the blog below against our 18-rule on-page SEO checklist. Do not invent facts, prices, project approvals, timelines, or links. Do not make guaranteed-return claims.
Give specific improvements that help the editor reach 95-100/100 on the 18-rule checklist.

Return only valid JSON with exactly this shape:
{
  "estimatedScore": 0,
  "primaryKeyword": "",
  "seoTitle": "",
  "metaDescription": "",
  "slug": "",
  "imageAltText": "",
  "imageTitle": "",
  "tags": [""],
  "missingItems": [""],
  "improvements": [""],
  "faqQuestions": [""]
}

Rules:
- primaryKeyword: single cohesive phrase (NO commas)
- seoTitle: 45-65 characters including primaryKeyword
- metaDescription: 135-165 characters including primaryKeyword
- slug: lowercase hyphen-separated (3-80 chars) including primaryKeyword
- tags: 4-8 relevant tags
- imageAltText: must naturally include primaryKeyword
- Return at most 5 missingItems, 5 improvements, and 4 FAQ questions. Keep every missingItem and improvement under 120 characters.

Deterministic 18-rule audit summary:
Score: ${deterministic.score}/100 | Words: ${deterministic.wordCount} | Density: ${deterministic.density}% | Internal Links: ${deterministic.internalLinks} | External Links: ${deterministic.externalLinks} | FAQs: ${deterministic.faqs}
Failing rules: ${deterministic.missingItems.join('; ') || 'None'}

Current values:
Title: ${safeText(title, 255)}
Category: ${safeText(category, 100)}
Focus keyword: ${safeText(focusKeyword || seoKeywords, 160)}
SEO title: ${safeText(seoTitle, 255)}
Meta description: ${safeText(seoDescription, 400)}
Slug: ${safeText(slug, 120)}
Image ALT: ${safeText(imageAltText, 255)}
Tags: ${safeText(tags, 400)}
Article HTML/Markdown:
${safeText(content, 45000)}`;

  let result;
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const retryInstruction = attempt === 0 ? '' : '\n\nYour prior response could not be parsed. Return one valid JSON object only—no Markdown, comments, or prose.';
      const response = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: `${prompt}${retryInstruction}` }] }],
        generationConfig: { responseMimeType: 'application/json', maxOutputTokens: 4096, temperature: 0.2 }
      });
      const rawResponse = response.response.text();
      try {
        result = parseJson(rawResponse);
      } catch (parseError) {
        const candidate = response.response.candidates?.[0];
        console.warn('[SeoReview] Gemini returned unusable JSON response:', {
          attempt: attempt + 1,
          finishReason: candidate?.finishReason || 'unknown',
          blocked: Boolean(response.response.promptFeedback?.blockReason),
          preview: rawResponse.slice(0, 500)
        });
        throw parseError;
      }
      break;
    } catch (error) {
      lastError = error;
    }
  }

  if (!result) {
    if (requestedMode === 'ai_only') {
      throw lastError || new Error('AI review did not return a usable result.');
    }
    console.warn('[SeoReview] Falling back to deterministic 18-rule review:', lastError?.message || 'Unknown error');
    return fallbackResult;
  }

  const aiPrimaryKeyword = normalizeFocusKeyword(result.primaryKeyword, '', '') || fallbackResult.primaryKeyword;
  const aiTags = Array.isArray(result.tags)
    ? result.tags.map(tag => safeText(tag, 60)).filter(Boolean).slice(0, 8)
    : [];
  const aiMissing = Array.isArray(result.missingItems)
    ? result.missingItems.map(item => safeText(item, 240)).filter(Boolean).slice(0, 8)
    : [];
  const aiImprovements = Array.isArray(result.improvements)
    ? result.improvements.map(item => safeText(item, 240)).filter(Boolean).slice(0, 8)
    : [];
  const aiFaqs = Array.isArray(result.faqQuestions)
    ? result.faqQuestions.map(item => safeText(item, 180)).filter(Boolean).slice(0, 4)
    : [];

  return {
    estimatedScore: Math.round(Math.max(0, Math.min(100, Number(result.estimatedScore) || deterministic.score))),
    primaryKeyword: aiPrimaryKeyword,
    seoTitle: safeText(result.seoTitle, 65) || fallbackResult.seoTitle,
    metaDescription: safeText(result.metaDescription, 165) || fallbackResult.metaDescription,
    slug: makeSlug(safeText(result.slug, 120)).slice(0, 80).replace(/-+$/, '') || fallbackResult.slug,
    imageAltText: safeText(result.imageAltText, 255) || fallbackResult.imageAltText,
    imageTitle: safeText(result.imageTitle, 255) || fallbackResult.imageTitle,
    tags: aiTags.length > 0 ? aiTags : fallbackResult.tags,
    missingItems: aiMissing.length > 0 ? aiMissing : fallbackResult.missingItems,
    improvements: aiImprovements.length > 0 ? aiImprovements : fallbackResult.improvements,
    faqQuestions: aiFaqs.length > 0 ? aiFaqs : fallbackResult.faqQuestions,
    deterministicScore: deterministic.score,
    checks: deterministic.checks,
    wordCount: deterministic.wordCount,
    density: deterministic.density,
    internalLinks: deterministic.internalLinks,
    externalLinks: deterministic.externalLinks,
    faqs: deterministic.faqs,
    aiEnhanced: true
  };
}

async function verifyManualBlogWithGeminiFree(title, content) {
  const geminiApiKey = process.env.GEMINI_API_KEY_free || '';
  if (!geminiApiKey) throw new Error('Free Gemini SEO-review key is not configured on the server.');

  const prompt = `
You are a strict compliance and verification officer for a real estate portal about "Dholera Smart City".
Review the following article title and content.
1. Authenticity: Does this sound like a real news event, article, or update about Dholera, Gujarat, India? (Ignore it if it sounds like obvious spam or unrelated).
2. Google Ads Policy: Does this content violate Google Ads policies? (e.g., hate speech, dangerous content, sensitive events like tragedies, adult content).
3. Relevance: Is this relevant to investors or people interested in Dholera?

Article Title: ${title}
Article Content: ${safeText(content, 5000)}

Respond with exactly one word and no punctuation: YES if all three checks pass; otherwise NO.
`;

  try {
    const ai = new GoogleGenerativeAI(geminiApiKey);
    const model = ai.getGenerativeModel({ model: process.env.GEMINI_TEXT_MODEL || 'gemini-3.5-flash' });
    const response = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 32 }
    });
    
    const text = response.response.text().trim().toUpperCase();
    return { verified: text === 'YES' };
  } catch (err) {
    console.error('[verifyManualBlogWithGeminiFree] Error:', err);
    // Safe harbor: if AI verification fails, block the publish
    return { verified: false };
  }
}

module.exports = { reviewBlogForSeo, verifyManualBlogWithGeminiFree };
