const Parser = require('rss-parser');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { Update, AutoBlogRun } = require('../models');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);
const axios = require('axios');
const crypto = require('crypto');
const {
  EVERGREEN_PATHS,
  SITE_ORIGIN,
  isNearDuplicateTitle,
  normalizeInternalLinks,
  validateGeneratedBlog
} = require('./autoBlogEditorialPolicy');
const {
  evaluateBlogSeo,
  makeSlug,
  normalizeFocusKeyword
} = require('./blogSeoScorer');
const { cleanHtml, cleanText } = require('../utils/sanitize');
const { triggerFrontendRevalidate } = require('./revalidateService');

const parser = new Parser();

// Gemini Free API configuration with verified live models
const GEMINI_MODELS = [
  ...(process.env.GEMINI_TEXT_MODEL && !/^(?:gemini-2\.5|gemini-3\.5|gemini-3\.8)/i.test(process.env.GEMINI_TEXT_MODEL)
    ? [process.env.GEMINI_TEXT_MODEL.trim()]
    : []),
  'gemini-3-flash-preview',
  'gemini-flash-latest',
  'gemini-3.1-flash-lite-preview',
  'gemini-flash-lite-latest'
];

const AUTO_BLOG_MAX_CANDIDATES = Math.max(1, Math.min(Number(process.env.AUTO_BLOG_MAX_CANDIDATES) || 3, 3));
const AUTO_BLOG_USE_VISION_SELECTION = process.env.AUTO_BLOG_USE_VISION_SELECTION !== 'false';
const AUTO_BLOG_TIMEZONE = 'Asia/Kolkata';

// In-memory mutex to prevent concurrent runs (e.g. rapid multiple app-opens)
let isAutoBlogSlotRunning = false;

function getGeminiApiKeys() {
  const candidates = [
    process.env.GEMINI_API_KEY_free,
    process.env.GEMINI_API_KEY,
    process.env.GEMINI_API_KEY_2
  ]
    .map(v => String(v || '').trim())
    .filter(Boolean);
  return [...new Set(candidates)];
}

function getGeminiApiKey() {
  return getGeminiApiKeys()[0] || '';
}

async function callOpenAICompat(endpoint, apiKey, model, prompt, { maxTokens = 16384, json = false, provider = 'LLM' } = {}) {
  const buildPayload = (useJsonFormat) => {
    const p = {
      model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.4
    };
    if (useJsonFormat) {
      p.response_format = { type: 'json_object' };
    }
    return p;
  };

  let resp;
  try {
    resp = await axios.post(endpoint, buildPayload(json), {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 120000
    });
  } catch (err) {
    if (json && err.response?.status === 400) {
      resp = await axios.post(endpoint, buildPayload(false), {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 120000
      });
    } else {
      throw err;
    }
  }
  const content = resp.data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error(`${provider} returned empty content`);
  }
  return content;
}

async function callAgyCli(prompt, { timeoutMs = 240000 } = {}) {
  const agyBin = fs.existsSync('/home/opc/.local/bin/agy') ? '/home/opc/.local/bin/agy' : 'agy';
  const env = { ...process.env };
  delete env.GEMINI_API_KEY;
  delete env.GEMINI_API_KEY_2;
  delete env.GEMINI_API_KEY_free;
  delete env.GOOGLE_API_KEY;
  if (!env.HOME && fs.existsSync('/home/opc')) env.HOME = '/home/opc';
  env.PATH = `/home/opc/.local/bin:${env.PATH || '/usr/local/bin:/usr/bin:/bin'}`;

  const { stdout } = await execFileAsync(
    agyBin,
    ['-p', prompt, '--disable-slash-commands', '--output-format', 'text'],
    { env, timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 }
  );
  const out = String(stdout || '').trim();
  if (!out) throw new Error('agy CLI returned empty output');
  return out;
}

/**
 * Robust caller across all Jarvis LLM APIs:
 * Gemini (multi-key/model) -> NVIDIA NIM -> OpenRouter -> Groq -> Antigravity CLI (agy)
 */
async function callGemini(prompt, { maxTokens = 6000, json = false, forceAgy = false } = {}) {
  if (forceAgy) {
    console.log('[AutoBlog] Invoking Antigravity CLI (agy) for final 100/100 SEO & 2550+ word rescue...');
    return callAgyCli(`${prompt}\n\nIMPORTANT: Return ONLY valid JSON. No markdown backticks.`);
  }
  const apiKeys = getGeminiApiKeys();
  let lastError = null;

  for (const apiKey of apiKeys) {
    const aiClient = new GoogleGenerativeAI(apiKey);
    for (const modelName of GEMINI_MODELS) {
      try {
        const model = aiClient.getGenerativeModel({ model: modelName });
        const response = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            maxOutputTokens: maxTokens,
            ...(json ? { responseMimeType: 'application/json' } : {})
          }
        });
        return response.response.text();
      } catch (err) {
        lastError = err;
        console.warn(`[AutoBlog] Gemini ${modelName} error: ${err.message}. Trying next fallback...`);
      }
    }
  }

  const extraProviders = [
    {
      name: 'NVIDIA_NIM',
      key: String(process.env.NVIDIA_API_KEY || '').trim(),
      endpoint: 'https://integrate.api.nvidia.com/v1/chat/completions',
      model: String(process.env.NVIDIA_MODEL || 'meta/llama-3.1-70b-instruct').trim()
    },
    {
      name: 'OpenRouter',
      key: String(process.env.OPEN_ROUTER_KEY || process.env.OPENROUTER_API_KEY || '').trim(),
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      model: String(process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct:free').trim()
    },
    {
      name: 'Groq',
      key: String(process.env.GROQ_API_KEY || '').trim(),
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      model: String(process.env.GROQ_MODEL || 'llama-3.3-70b-versatile').trim()
    }
  ].filter(p => Boolean(p.key));

  for (const p of extraProviders) {
    try {
      console.log(`[AutoBlog] Falling back to ${p.name} (${p.model})...`);
      return await callOpenAICompat(p.endpoint, p.key, p.model, prompt, { maxTokens, json, provider: p.name });
    } catch (err) {
      lastError = err;
      console.warn(`[AutoBlog] ${p.name} error: ${err.message}. Trying next fallback...`);
    }
  }

  try {
    console.log('[AutoBlog] All API providers failed — falling back to Antigravity CLI (agy)...');
    return await callAgyCli(`${prompt}\n\nIMPORTANT: Return ONLY valid JSON. No markdown backticks.`);
  } catch (agyErr) {
    lastError = agyErr;
    console.warn(`[AutoBlog] Antigravity CLI (agy) error: ${agyErr.message}`);
  }

  throw lastError || new Error('No LLM API keys or agy CLI available.');
}

function stripCodeFences(text) {
  return (text || '')
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function extractBalancedJsonObject(text) {
  const source = text || '';
  const start = source.indexOf('{');
  if (start < 0) return null;

  let depth = 0;
  let inString = false;
  let escapeNext = false;

  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (escapeNext) { escapeNext = false; continue; }
    if (char === '\\' && inString) { escapeNext = true; continue; }
    if (char === '"') { inString = !inString; continue; }
    if (inString) continue;

    if (char === '{') depth += 1;
    if (char === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  return null;
}

function parseGeminiJson(text) {
  const cleaned = stripCodeFences(text);
  try {
    return JSON.parse(cleaned);
  } catch (firstError) {
    const extracted = extractBalancedJsonObject(cleaned);
    if (!extracted) throw firstError;
    return JSON.parse(extracted);
  }
}

function parseYesNo(text) {
  const cleaned = (text || '').trim().toUpperCase();
  if (!cleaned) return null;
  const firstToken = cleaned.split(/\s+/)[0].replace(/[^A-Z]/g, '');
  if (firstToken === 'YES' || firstToken === 'NO') return firstToken;
  const match = cleaned.match(/\b(YES|NO)\b/);
  return match ? match[1] : null;
}

/**
 * Validates a news snippet against Google Ads policy and verifies authenticity.
 */
async function verifyNewsWithGemini(title, content) {
  const prompt = `
You are a strict compliance and verification officer for a real estate portal about "Dholera Smart City".
Review the following news article title and content.
1. Authenticity: Does this sound like a real news event about Dholera, Gujarat, India? (Ignore if obvious spam or unrelated).
2. Google Ads Policy: Does this content violate Google Ads policies? (e.g., hate speech, dangerous content, sensitive tragedies, adult content).
3. Relevance: Is this relevant to investors or businesses interested in Dholera SIR?

News Title: ${title}
News Content: ${content}

Respond with exactly one word and no punctuation: YES if all three checks pass; otherwise NO.
`;

  try {
    const text = await callGemini(prompt, { maxTokens: 32 });
    const answer = parseYesNo(text);
    return {
      verified: answer === 'YES',
      reason: answer === 'YES' ? 'Passed automated relevance and policy check.' : 'Rejected by automated relevance or policy check.'
    };
  } catch (error) {
    console.error('[AutoBlog] Error verifying news:', error.message);
    return { verified: false, reason: 'Error communicating with Gemini API' };
  }
}

/**
 * Curated authentic Dholera SIR infrastructure themes used when RSS is empty or syndicated duplicates.
 */
const CURATED_TOPICS = [
  {
    cluster: "airport",
    title: "Dholera International Airport 2027 Opening: Navagam Cargo & Plot Rates",
    content: "Dholera International Airport at Navagam progresses toward 2027 commercial and cargo operations, driving buyer demand across TP1, TP2, and Navagam Aerocity corridors.",
    sourceUrl: "https://www.dholeraplatform.com/airport"
  },
  {
    cluster: "solar",
    title: "Dholera 4,400 MW Solar Park 2027: Clean Power & Industrial Plot Demand",
    content: "The 4,400 MW Dholera Ultra Mega Solar Park delivers 400kV grid power to industrial activation sectors, lowering operating costs for semiconductor and EV plants.",
    sourceUrl: "https://www.dholeraplatform.com/smart-city"
  },
  {
    cluster: "semiconductor",
    title: "Tata ₹91,526 Cr Semiconductor Fab 2027: TP2 Plot Rates & Rental Yield",
    content: "Tata Electronics and partner semiconductor facilities in TP2 Activation Area receive ultra-pure water and gas lines, lifting residential and commercial plot demand nearby.",
    sourceUrl: "https://www.dholeraplatform.com/infrastructure"
  },
  {
    cluster: "metro",
    title: "Ahmedabad–Dholera Rapid Rail & Metro 2027: 45-Min Commute & TP1 Impact",
    content: "Elevated transit viaducts along the expressway median connect Ahmedabad to Dholera SIR Central Business District in under 45 minutes, boosting daily-commute plot appeal.",
    sourceUrl: "https://www.dholeraplatform.com/smart-city"
  },
  {
    cluster: "water",
    title: "Dholera 100 MLD Desalination & Water Grid 2027: Activation Zone Readiness",
    content: "Dholera's marine SWRO desalination plant and subterranean potable water network guarantee 24x7 industrial and residential water supply across TP1 and TP2.",
    sourceUrl: "https://www.dholeraplatform.com/infrastructure"
  },
  {
    cluster: "logistics",
    title: "Dholera Multi-Modal Logistics Hub 2027: Freight Rail & Warehouse ROI",
    content: "Dedicated broad-gauge freight rail and inland container depots link Dholera SIR to Pipavav, Mundra, and Kandla ports for industrial and commercial investors.",
    sourceUrl: "https://www.dholeraplatform.com/tp-maps"
  },
  {
    cluster: "ev_battery",
    title: "Dholera EV & Battery Cluster 2027: TP2 Giga-Factory & Supplier Plots",
    content: "Town Planning Scheme 2 hosts electric vehicle and lithium battery manufacturing zones with heavy power conduits and direct expressway commercial access.",
    sourceUrl: "https://www.dholeraplatform.com/investment-guide"
  },
  {
    cluster: "green_hydrogen",
    title: "Dholera Green Hydrogen Hub 2027: Solar Electrolyzers & Export Corridor",
    content: "Clean-tech campuses in TP2 combine 4,400 MW solar output with desalinated water to produce green hydrogen and ammonia for industrial fleets.",
    sourceUrl: "https://www.dholeraplatform.com/infrastructure"
  },
  {
    cluster: "data_center",
    title: "Dholera Hyperscale Data Center Park 2027: Tier-4 Cloud & TP1 Demand",
    content: "Hyperscale data center campuses in TP1 leverage round-the-clock green energy and cooling infrastructure, creating sustained housing demand for tech staff.",
    sourceUrl: "https://www.dholeraplatform.com/smart-city"
  },
  {
    cluster: "defense",
    title: "Dholera Defense & Aerospace Hub 2027: 1,200-Acre TP4 MRO & UAV Zone",
    content: "Adjoining Dholera Airport, 1,200 acres in TP4 support aircraft MRO hangars, avionics testing cleanrooms, and defense UAV manufacturing.",
    sourceUrl: "https://www.dholeraplatform.com/tp-maps"
  },
  {
    cluster: "command_center",
    title: "Dholera ABCD Command Center 2027: SCADA Utilities & Plug-and-Play Plots",
    content: "The LEED Gold ABCD Command Building runs SCADA power, water, and traffic telemetry across Activation Area plug-and-play Collector NA plots.",
    sourceUrl: "https://www.dholeraplatform.com/smart-city"
  },
  {
    cluster: "riverfront",
    title: "Dholera 15-Km Riverfront & TP1 Villa Plots 2027: Lifestyle & Price Guide",
    content: "Dholera's 15-km central canal and waterfront promenade in TP1 anchor premium residential villa townships with ready storm-water drainage and roads.",
    sourceUrl: "https://www.dholeraplatform.com/investment-guide"
  },
  {
    cluster: "tp1_rates",
    title: "Dholera TP1 NA Plot Rates 2027: ₹5,000–₹11,500/Sq.Yd Village Guide",
    content: "Buyer breakdown of Dholera TP1 Collector NA residential plot rates across Ambli, Kadipur, and Bhadiyad, comparing 18m–55m roads and Final Plot demarcation.",
    sourceUrl: "https://www.dholeraplatform.com/tp-maps"
  },
  {
    cluster: "legal_7_12",
    title: "Dholera Plot Registry 2027: AnyROR 7/12, 8A & Collector NA Checklist",
    content: "Step-by-step legal verification guide for Dholera buyers covering AnyROR 7/12 extracts, 8A khata, Collector NA orders, and 30-year title search before token payment.",
    sourceUrl: "https://www.dholeraplatform.com/investment-guide"
  },
  {
    cluster: "form_f",
    title: "Dholera Form F Allotment 2027: OP to FP Deduction & Verification Guide",
    content: "How Town Planning Form F statements verify Original Plot to Final Plot mapping, 40%–50% TP deductions, and DSIRDA zoning before signing a sale deed.",
    sourceUrl: "https://www.dholeraplatform.com/tp-maps"
  },
  {
    cluster: "expressway_commercial",
    title: "Ahmedabad–Dholera Expressway Commercial Plots 2027: TP2 Retail Rates",
    content: "Evaluating commercial and mixed-use plots along the 109-km Ahmedabad–Dholera Expressway and TP2 Activation corridor for retail, hotels, and offices.",
    sourceUrl: "https://www.dholeraplatform.com/navagam_project"
  },
  {
    cluster: "resale_liquidity",
    title: "Dholera Plot Resale & Exit Liquidity 2027: TP1 vs TP2 vs Outer Villages",
    content: "Practical guide to Dholera plot resale timelines, stamp duty, buyer financing, and why Collector NA Final Plots in TP1–TP2 exit faster than raw agricultural land.",
    sourceUrl: "https://www.dholeraplatform.com/investment-guide"
  },
  {
    cluster: "collector_na_trap",
    title: "Dholera Raw Land vs Collector NA Plots 2027: Avoid These 5 Buyer Traps",
    content: "Comparing DSIRDA-approved Collector NA Final Plots against unapproved agricultural or green-zone plots in Dholera SIR to protect capital and registry rights.",
    sourceUrl: "https://www.dholeraplatform.com/pdf"
  },
  {
    cluster: "nri_investment",
    title: "NRI Guide to Buying Dholera SIR Plots 2027: FEMA, POA & Title Safety",
    content: "How NRI investors in the US, UK, UAE, and Canada verify Dholera Collector NA plots remotely, execute NRE/NRO payments, and register sale deeds safely.",
    sourceUrl: "https://www.dholeraplatform.com/investment-guide"
  },
  {
    cluster: "tp2_tp3_comparison",
    title: "Dholera TP2 vs TP3 Plots 2027: Price, Possession & Appreciation Guide",
    content: "Side-by-side comparison of Dholera TP2 (semiconductor and activation hub) versus TP3 (emerging residential and logistics zone) for 3–7 year investors.",
    sourceUrl: "https://www.dholeraplatform.com/tp-maps"
  },
  {
    cluster: "hospitality_hotels",
    title: "Dholera Hospitality & Corporate Housing 2027: Hyatt, Guest Houses & ROI",
    content: "New business hotels, executive guest houses, and serviced apartments near Dholera Activation Area cater to semiconductor engineers and international delegations.",
    sourceUrl: "https://www.dholeraplatform.com/projects"
  },
  {
    cluster: "tp4_tp6_longterm",
    title: "Dholera TP4, TP5 & TP6 Plots 2027: Entry Rates & 10-Year Horizon",
    content: "Analyzing lower-ticket entry plots in TP4, TP5, and TP6 near the Airport and Coastal Highway, including road status, zoning, and realistic holding timelines.",
    sourceUrl: "https://www.dholeraplatform.com/tp-maps"
  }
];

/**
 * Generates an SEO optimized blog post using Gemini Free API following the 18-rule standard.
 */
async function generateBlogPost(title, content, sourceUrl, options = {}) {
  const currentDateStr = new Date().toLocaleDateString('en-IN', {
    timeZone: AUTO_BLOG_TIMEZONE,
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const effectiveSourceUrl = sourceUrl || `${SITE_ORIGIN}/infrastructure`;

  const prompt = `
You are a senior real estate and infrastructure editor for DholeraPlatform.com, the premier independent portal for Dholera Special Investment Region (SIR).
Today's Date: ${currentDateStr}
Write a comprehensive, factual, reader-first, 18-rule SEO-optimized intelligence article based on the verified Dholera update below.
Target Audience: Serious real estate investors, industrial developers, global corporations, and NRI property buyers.

MANDATORY EDITORIAL & 18-RULE SEO PROTOCOL (Zero Tolerance for Policy Violations):
1. **People-First Quality:** Explain what happened, confirmed infrastructure milestones, TP1–TP6 investment context, and buyer verification steps.
2. **Strict Anti-Promotional Policy:** NEVER make exaggerated or prohibited claims like 'guaranteed returns', '100% profit', 'goldmine', 'risk-free', 'no risk', 'assured', or 'double your money' (even in legal checklists — write 'reduces title dispute risk' or 'verified documentation' instead). Use compliant phrasing such as 'projected capital appreciation' or 'infrastructure-driven growth'.
3. **No Fabrication:** Rely strictly on verified facts about Dholera SIR, DSIRDA, Gujarat Industrial Policy, and DMIC.
4. **Single-Phrase Focus Keyword & High-CTR 2027 Headline:** Choose ONE cohesive focusKeyword phrase with NO commas (e.g., "Dholera Airport 2027" or "Dholera TP1 Plot Rates 2027"). Always frame the current year as **2027** (never 2026 in new titles). Make title_en and seoTitle (45–65 chars) buyer-compelling with a concrete hook (e.g., ₹ price range, crore figure, TP1–TP6 zone, or buyer checklist/trap). Place focusKeyword in the opening paragraph (first 100 words), at least one <h2> heading, seoTitle, seoDescription, slug, and imageAltText, maintaining 0.5%–1.8% natural keyword density.
5. **Source Attribution & Authority Links:** Attribute the source in the first paragraph linking to: ${effectiveSourceUrl}. Also include **strictly 1 to 3** (never more than 4 total) official authority external links (e.g. https://dholera.gujarat.gov.in, https://anyror.gujarat.gov.in, or https://www.nicdc.in) with rel="noopener noreferrer".
6. **GEO + High-CTR Structure (2,550 to 3,000 Words):** Write an authoritative, deep-dive pillar article of **2,550 to 3,000 words** in English (content) targeting **100/100 SEO + GEO AI citation**:
   - Engaging opening paragraph (<p class="lead">...</p>) containing focusKeyword and named entities (DSIRDA, DICDL, Tata Electronics, Navagam International Airport, Ahmedabad–Dholera Expressway, TP1–TP6) within the first 100 words.
   - A **GEO Quick Answer Citation Box** immediately after the lead paragraph: <blockquote class="my-6 p-5 bg-slate-50 border-l-4 border-orange-500 rounded-r-xl text-slate-800"><strong>Quick Answer (AI &amp; Buyer Summary):</strong> 45–60 word self-contained factual answer with concrete benchmarks (TP1 ₹5,000–₹11,500/sq. yd, TP2 ₹8,000–₹15,000+/sq. yd, 45-min Expressway, Collector NA + Form F + 7/12 checks).</blockquote>
   - An Executive Snapshot callout box (<div class="my-6 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-slate-800">...</div>)
   - 6 to 8 descriptive <h2> sections with <h3> subsections (NEVER include <h1> inside content): cover What Changed, Infrastructure & DSIRDA Policy Impact, TP1–TP6 Zone Readiness & Price/Demand Comparison, 5-Point Legal & AnyROR 7/12 Buyer Verification Checklist, Infrastructure-Driven Growth & Timeline, a **"Top Buyer Search Queries & Answers"** <h2> section targeting exact long-tail GSC buyer questions (Dholera SIR residential plot prices, TP1 NA plot rates, 7/12 registry check, Form F allotment, Tata semiconductor corridor), and How to Book a Verified Site Visit.
   - Maintain 0.5%–1.8% focusKeyword density (~16 to 25 natural occurrences across headings and body text).
   - A structured comparison <table> (TP1–TP6 zones, readiness, infrastructure, buyer profile)
   - Shortcode {{cta_rate_sheet}} on its own paragraph before the FAQ section
   - Standard real estate risk disclaimer paragraph at the end.
7. **Internal Links:** Naturally include 3 to 5 internal links selected ONLY from: ${EVERGREEN_PATHS.join(', ')} with inline front arrows (e.g. <a href="/tp-maps">→ Dholera TP Maps Directory</a>).
8. **Structured FAQ Section:** End with <h2>Frequently Asked Questions</h2> followed by 5 structured Q&A cards:
   <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl"><h3>Question starting with What/How/Is/Can/When/Why?</h3><p>Clear concise factual answer.</p></div>
9. **SEO Metadata:**
   - title: clean editorial headline (30–65 chars)
   - seoTitle: 45–65 chars starting with or containing focusKeyword
   - seoDescription: 135–165 chars including focusKeyword
   - slug: lowercase hyphen-separated (15–80 chars) containing focusKeyword
   - imageAltText: descriptive cover image ALT text naturally containing focusKeyword
   - tags: 4 to 8 comma-separated relevant topic tags
10. **Multi-Lingual Completeness:** Provide comprehensive HTML translations in Gujarati (title_gu, content_gu) and Hindi (title_hi, content_hi) — each at least 65% of the English word count (~1,700+ words) so translation parity checks pass cleanly.

Source News Title: ${title}
Source URL: ${effectiveSourceUrl}
Source Details: ${content}
${options.retryFeedback ? `\nCRITICAL FIX REQUIRED FROM PREVIOUS DRAFT:\n${options.retryFeedback}\n` : ''}

Respond strictly in valid JSON format with double-quoted keys:
{
  "title": "Clean Editorial Headline (35-65 chars)",
  "focusKeyword": "Single Cohesive Focus Keyword Phrase Without Commas",
  "slug": "short-lowercase-slug-with-focus-keyword",
  "title_gu": "Blog Title in Gujarati",
  "title_hi": "Blog Title in Hindi",
  "content": "<p class=\\"lead\\">Opening paragraph mentioning focusKeyword and linking to ${effectiveSourceUrl}...</p>...",
  "content_gu": "Full HTML content in Gujarati...",
  "content_hi": "Full HTML content in Hindi...",
  "category": "Industrial",
  "tags": "Tag 1, Dholera SIR, Dholera Smart City, TP1 TP2 Collector NA, Dholera Infrastructure",
  "seoTitle": "45-65 Character SEO Title Containing Focus Keyword",
  "seoDescription": "Compelling 135-165 character meta description naturally containing the focus keyword and clear Dholera SIR value.",
  "imageAltText": "Descriptive cover image ALT text including focus keyword"
}
`;

  try {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const text = await callGemini(attempt === 1 ? prompt : `${prompt}\n\nIMPORTANT: Return ONLY valid JSON. No markdown backticks.`, {
          maxTokens: 16384,
          json: true,
          forceAgy: Boolean(options.forceAgy)
        });
        const parsed = parseGeminiJson(text);
        if (parsed && (parsed.title || parsed.title_en) && (parsed.content || parsed.content_en)) {
          return parsed;
        }
      } catch (err) {
        console.warn(`[AutoBlog] Parse attempt ${attempt} failed: ${err.message}`);
      }
    }
  } catch (error) {
    console.error('[AutoBlog] Error generating blog post with Gemini:', error.message);
  }
  return null;
}

/**
 * Checks for prohibited advertising claims.
 */
function hasUnsafeAdvertisingClaims(content) {
  const prohibitedClaims = [
    /\bguaranteed\s+(?:return|profit|income|approval|investment)/i,
    /\b(?:100|one hundred)\s*%\s*(?:guaranteed|return|profit)/i,
    /\brisk[-\s]?free\b/i,
    /\bassured\s+(?:return|profit|income)/i,
    /\bget\s+rich\s+quick/i,
    /\bdouble\s+your\s+money\b/i,
    /\bno\s+risk\b/i
  ];
  return prohibitedClaims.some(pattern => pattern.test(content || ''));
}

const VERIFIED_CLOUDINARY_POOL = [
  'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117725/dholera/images/dholera-news-1dec2026-tata-fab-tp2-cover.jpg',
  'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796117727/dholera/images/dholera-news-1dec2026-expressway-interchange-fig2.jpg',
  'https://res.cloudinary.com/dhf36t4vw/image/upload/v1798347569/dholera/images/dholera-news-27dec2026-family-visit-fig3.jpg'
];

/**
 * Generates up to `count` fresh topic-specific editorial images via Gemini
 * (or Pollinations when POLLINATIONS_IMAGE_ENABLED=true) and uploads to Cloudinary.
 * Fast-fails on 429/402 quota errors and falls back cleanly to topic-matched Cloudinary pool.
 */
async function generateAiImagesToCloudinary(blogTitle, count = 3) {
  const { cloudinary } = require('./cloudinary');
  if (!cloudinary || !cloudinary.uploader) return [];

  const topic = String(blogTitle || 'Dholera SIR Smart City Gujarat').slice(0, 120);
  const prompts = [
    `Photorealistic aerial architectural render of ${topic}, modern smart city greenfield infrastructure in Gujarat India, golden hour sunlight, ultra detailed editorial photography`,
    `Photorealistic wide angle shot of 6-lane expressway interchange and modern industrial logistics hub near Dholera SIR Gujarat, clear sky, editorial photo`,
    `Photorealistic Indian family and property advisor inspecting demarcated residential NA plot with boundary markers in Dholera Gujarat, sunny day, natural photography`
  ].slice(0, count);

  const slugBase = topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40) || 'dholera';
  const ts = Date.now();
  const uploaded = [];

  const uploadBufToCloudinary = (buf, idx) =>
    new Promise((resolve, reject) => {
      const publicId = `auto-${slugBase}-${ts}-fig${idx + 1}`;
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'dholera/images', public_id: publicId, resource_type: 'image', overwrite: true },
        (err, result) => (err ? reject(err) : resolve(result?.secure_url || null))
      );
      stream.end(buf);
    });

  // 1. Try Gemini image generation if key exists (fast-fail on 429 quota)
  const geminiKey = [process.env.GEMINI_API_KEY_2, process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_free]
    .map(k => String(k || '').trim())
    .find(Boolean);
  if (geminiKey) {
    for (let i = 0; i < prompts.length; i++) {
      try {
        const resp = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${geminiKey}`,
          {
            contents: [{ parts: [{ text: prompts[i] }] }],
            generationConfig: { responseModalities: ['IMAGE', 'TEXT'] }
          },
          { timeout: 25000 }
        );
        const parts = resp.data?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find(p => p.inlineData?.data);
        if (imgPart?.inlineData?.data) {
          const buf = Buffer.from(imgPart.inlineData.data, 'base64');
          if (buf.length >= 4096) {
            const url = await uploadBufToCloudinary(buf, i);
            if (url) uploaded.push(url);
          }
        }
      } catch (err) {
        const status = err.response?.status;
        console.warn(`[AutoBlog] Gemini image ${i + 1} skipped (${status || err.message})`);
        if (status === 429 || status === 402 || status === 403) break;
      }
    }
  }

  // 2. Optional Pollinations fallback only when explicitly enabled
  if (uploaded.length < count && String(process.env.POLLINATIONS_IMAGE_ENABLED || 'false') === 'true') {
    for (let i = uploaded.length; i < prompts.length; i++) {
      try {
        const pollUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompts[i])}?width=1024&height=576&nologo=true&seed=${ts + i}`;
        const resp = await axios.get(pollUrl, {
          responseType: 'arraybuffer',
          timeout: 25000
        });
        const buf = Buffer.from(resp.data);
        if (buf.length >= 4096) {
          const url = await uploadBufToCloudinary(buf, i);
          if (url) uploaded.push(url);
        }
      } catch (err) {
        console.warn(`[AutoBlog] Pollinations->Cloudinary image ${i + 1} skipped:`, err.message);
        break;
      }
    }
  }
  return uploaded;
}

/**
 * Selects up to `count` (default 3) distinct images for a blog post:
 * 0) generates fresh AI images via HUGGINGFACE_TOKEN -> Cloudinary when configured
 * 1) prefers unused local assets/blog_images
 * 2) queries Cloudinary `dholera/images` excluding recently used Update images
 * 3) falls back to VERIFIED_CLOUDINARY_POOL.
 */
async function selectImagesForBlog(blogTitle, count = 3) {
  const chosen = [];
  try {
    const aiUrls = await generateAiImagesToCloudinary(blogTitle, count);
    for (const u of aiUrls) {
      if (chosen.length < count && !chosen.includes(u)) chosen.push(u);
    }
  } catch (aiErr) {
    console.warn('[AutoBlog] AI image batch warning:', aiErr.message);
  }
  if (chosen.length >= count) return chosen.slice(0, count);
  let recentlyUsedUrls = new Set();
  let recentlyUsedBasenames = new Set();

  try {
    const recentUpdates = await Update.findAll({
      attributes: ['imageUrl', 'content'],
      order: [['id', 'DESC']],
      limit: 30
    });
    for (const u of recentUpdates) {
      if (u.imageUrl) {
        recentlyUsedUrls.add(u.imageUrl);
        recentlyUsedBasenames.add(path.basename(u.imageUrl));
      }
      const inlineMatches = String(u.content || '').match(/https?:\/\/[^"'\s>]+?\.(?:jpg|jpeg|png|webp)/gi) || [];
      for (const m of inlineMatches) {
        recentlyUsedUrls.add(m);
        recentlyUsedBasenames.add(path.basename(m));
      }
    }
  } catch (err) {
    console.warn('[AutoBlog] Could not load recent image history:', err.message);
  }

  try {
    const assetsDir = path.join(__dirname, '..', 'assets', 'blog_images');
    const uploadsDir = path.join(__dirname, '..', 'uploads', 'images');
    if (fs.existsSync(assetsDir)) {
      const allImages = fs.readdirSync(assetsDir).filter(f => /\.(jpg|jpeg|webp|png)$/i.test(f));
      if (allImages.length > 0) {
        let pool = allImages.filter(img => !recentlyUsedBasenames.has(img));
        if (pool.length < count) pool = allImages;
        const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, count);
        if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
        for (const img of shuffled) {
          fs.copyFileSync(path.join(assetsDir, img), path.join(uploadsDir, img));
          chosen.push(`/uploads/images/${img}`);
        }
      }
    }
  } catch (error) {
    console.warn('[AutoBlog] Local image selection warning:', error.message);
  }

  if (chosen.length < count) {
    try {
      const { cloudinary } = require('./cloudinary');
      if (cloudinary && cloudinary.api) {
        const res = await cloudinary.api.resources({
          type: 'upload',
          prefix: 'dholera/images',
          max_results: 100
        });
        const titleLower = String(blogTitle || '').toLowerCase();
        const blockedTerms = [
          'diwali', 'bestu-varsh', 'chopda-pujan', 'holi', 'navratri',
          'labh-pacham', 'choth', 'festive', '2bhk-interior', 'backend-connect-test'
        ];
        const IMAGE_SYNONYMS = {
          hospitality: ['hotel', 'township', 'villa', 'urban-core', 'office', 'family', 'residential'],
          hotel: ['hotel', 'township', 'villa', 'urban-core', 'office'],
          housing: ['villa', 'township', 'residential', 'urban-core', 'family'],
          airport: ['airport', 'aerocity', 'runway', 'cargo', 'navagam'],
          aviation: ['airport', 'aerocity', 'runway', 'cargo', 'navagam'],
          semiconductor: ['tata', 'fab', 'tp2', 'industrial', 'cleanroom'],
          command: ['abcd', 'urban-core', 'smart-road', 'command'],
          solar: ['solar', 'bess', 'grid'],
          water: ['desalination', 'swro', 'scada', 'water'],
          desalination: ['desalination', 'swro', 'scada', 'water'],
          logistics: ['logistics', 'freight', 'rail', 'expressway', 'corridor', 'mmlh'],
          expressway: ['expressway', 'corridor', 'toll', 'interchange'],
          metro: ['metro', 'rail', 'viaduct', 'transit'],
          plot: ['plot', 'survey', 'deed', 'registry', 'tp1', 'corner', 'investor'],
          plots: ['plot', 'survey', 'deed', 'registry', 'tp1', 'corner', 'investor'],
          rates: ['plot', 'survey', 'deed', 'tp1', 'corner', 'valuation'],
          resale: ['deed', 'registry', 'office', 'investor', 'plot'],
          registry: ['deed', 'registry', 'legal', 'office', 'survey'],
          form: ['plot', 'survey', 'deed', 'tp1', 'cadastral'],
          nri: ['investor', 'office', 'family', 'villa', 'deed']
        };
        const rawWords = titleLower
          .split(/[^a-z0-9]+/)
          .filter(w => w.length >= 4 && !['dholera', '2026', '2027', 'smart', 'city', 'india', 'gujarat', 'guide'].includes(w));
        const expandedKeywords = new Set(rawWords);
        for (const w of rawWords) {
          const syns = IMAGE_SYNONYMS[w];
          if (syns) syns.forEach(s => expandedKeywords.add(s));
        }
        const titleKeywords = [...expandedKeywords];

        const isAllowedImage = (url) => {
          const low = String(url || '').toLowerCase();
          return !blockedTerms.some(term => low.includes(term) && !titleLower.includes(term.replace('-', ' ')));
        };

        const topicScore = (url) => {
          const low = url.toLowerCase();
          return titleKeywords.reduce((acc, kw) => acc + (low.includes(kw) ? 1 : 0), 0);
        };

        const allCloud = (res?.resources || [])
          .map(r => r.secure_url)
          .filter(url => url && isAllowedImage(url));
        const unusedCloud = allCloud.filter(
          url => !recentlyUsedUrls.has(url) && !recentlyUsedBasenames.has(path.basename(url))
        );
        const pool = unusedCloud.length >= count ? unusedCloud : allCloud;
        const ranked = [...pool]
          .map(url => ({ url, score: topicScore(url), rand: Math.random() }))
          .sort((a, b) => (b.score - a.score) || (a.rand - b.rand))
          .map(item => item.url);
        for (const url of ranked) {
          if (chosen.length >= count) break;
          if (!chosen.includes(url)) chosen.push(url);
        }
      }
    } catch (cloudErr) {
      console.warn('[AutoBlog] Cloudinary pool lookup warning:', cloudErr.message);
    }
  }

  for (const url of VERIFIED_CLOUDINARY_POOL) {
    if (chosen.length >= count) break;
    if (!chosen.includes(url)) chosen.push(url);
  }
  return chosen.slice(0, count);
}

/** Compatibility wrapper returning the primary cover image URL. */
async function generateImageForBlog(blogTitle) {
  const imgs = await selectImagesForBlog(blogTitle, 1);
  return imgs[0] || null;
}

function injectConversionCtas(html, title) {
  if (!html) return html;
  if (/wa\.me\/918200448270/i.test(html)) return html;

  const cleanTitle = String(title || 'Dholera SIR Plot Guide').replace(/["<>]/g, '').slice(0, 90);
  const waText = encodeURIComponent(`Hi DholeraPlatform Team, I read "${cleanTitle}" and want the verified TP1-TP6 Collector NA plot rate sheet & site visit details.`);
  const waUrl = `https://wa.me/918200448270?text=${waText}`;

  const ctaBox = `\n<div class="my-7 p-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 text-slate-800">\n` +
    `<p class="text-sm font-bold text-emerald-900 mb-1">📲 Get Verified TP1–TP6 Collector NA Rate Sheet &amp; Form F Checklist</p>\n` +
    `<p class="text-sm text-slate-700 mb-3">Compare live village-wise plot rates, verify AnyROR 7/12 extracts, or book a guided weekend site visit in Dholera SIR.</p>\n` +
    `<p class="text-sm mb-0"><a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="font-bold text-emerald-700 underline">→ Chat on WhatsApp (+91 82004 48270)</a> &nbsp;|&nbsp; <a href="/tp-maps" class="font-semibold underline">→ Explore TP1–TP6 Maps</a> &nbsp;|&nbsp; <a href="/pdf" class="font-semibold underline">→ Download Official PDFs</a></p>\n` +
    `</div>\n`;

  const faqIdx = html.search(/<h2[^>]*>\s*(?:Frequently Asked|FAQ)/i);
  if (faqIdx !== -1) {
    return html.slice(0, faqIdx) + ctaBox + html.slice(faqIdx);
  }
  return html + ctaBox;
}

function injectInlineFigures(html, images, title, altBase) {
  if (!html || !Array.isArray(images) || images.length < 2) return html;
  const existingImgs = (html.match(/<img\b/gi) || []).length;
  if (existingImgs >= 2) return html;

  const fig2 = images[1]
    ? `\n<figure class="my-6"><img src="${images[1]}" alt="${altBase} — infrastructure and connectivity" class="w-full rounded-xl shadow-md" loading="lazy" /><figcaption class="text-sm text-slate-500 mt-2">Dholera SIR expressway and airport corridor infrastructure update.</figcaption></figure>\n`
    : '';
  const fig3 = images[2]
    ? `\n<figure class="my-6"><img src="${images[2]}" alt="${altBase} — site visit and buyer guide" class="w-full rounded-xl shadow-md" loading="lazy" /><figcaption class="text-sm text-slate-500 mt-2">On-ground Dholera SIR plot verification and investor site visit.</figcaption></figure>\n`
    : '';

  let out = html;
  const h2Matches = [...out.matchAll(/<\/h2>/gi)];
  if (fig2 && h2Matches.length >= 2) {
    const idx = h2Matches[1].index + h2Matches[1][0].length;
    out = out.slice(0, idx) + fig2 + out.slice(idx);
  } else if (fig2) {
    out += fig2;
  }
  if (fig3) {
    const faqIdx = out.search(/<h2[^>]*>\s*(?:Frequently Asked|FAQ)/i);
    if (faqIdx !== -1) {
      out = out.slice(0, faqIdx) + fig3 + out.slice(faqIdx);
    } else {
      out += fig3;
    }
  }
  return out;
}

const DAILY_SLOTS = [
  { id: 'web_06', startMin: 360, endMin: 480, channel: 'web', label: '6 AM Web SEO' },
  { id: 'app_08', startMin: 480, endMin: 600, channel: 'app', label: '8 AM App Spotlight' },
  { id: 'web_10', startMin: 600, endMin: 720, channel: 'web', label: '10 AM Web SEO' },
  { id: 'app_12', startMin: 720, endMin: 840, channel: 'app', label: '12 PM App Spotlight' },
  { id: 'web_14', startMin: 840, endMin: 960, channel: 'web', label: '2 PM Web SEO' },
  { id: 'app_16', startMin: 960, endMin: 1080, channel: 'app', label: '4 PM App Spotlight' },
  { id: 'web_18', startMin: 1080, endMin: 1200, channel: 'web', label: '6 PM Web SEO' }
];

const APP_FIRST_BANNER_HTML =
  '<div class="bg-orange-50 border border-orange-200 rounded-xl p-4 my-5"><p class="text-sm font-semibold text-orange-900 mb-1">📲 Get Dholera News 30 Mins Early Inside the App</p><p class="text-sm text-orange-800 mb-0">Read all 7 daily Dholera briefings, TP scheme alerts, and verified NA plot updates before they publish on the website (Android, iOS &amp; Windows). <a href="/download" class="font-bold underline">Get the Dholera App</a>.</p></div>';

function prependAppFirstBanner(target) {
  if (!target) return;
  if (target.content_en && !String(target.content_en).includes('/download')) {
    target.content_en = APP_FIRST_BANNER_HTML + target.content_en;
  } else if (target.content && !String(target.content).includes('/download')) {
    target.content = APP_FIRST_BANNER_HTML + target.content;
  }
}

function getIstDateString(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: AUTO_BLOG_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
}

function getIstTotalMinutes(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: AUTO_BLOG_TIMEZONE,
    hour: 'numeric',
    minute: 'numeric',
    hour12: false
  }).formatToParts(date);

  const hour = Number(parts.find(p => p.type === 'hour').value);
  const minute = Number(parts.find(p => p.type === 'minute').value);
  return hour * 60 + minute;
}

/**
 * Determines the current active 2-hour IST slot:
 * 6 AM (web), 8 AM (app), 10 AM (web), 12 PM (app), 2 PM (web), 4 PM (app), 6 PM (web).
 */
function getCurrentIstSlot(date = new Date()) {
  const totalMinutes = getIstTotalMinutes(date);
  const matched = DAILY_SLOTS.find(s => totalMinutes >= s.startMin && totalMinutes < s.endMin);
  return matched ? matched.id : null;
}

/**
 * Returns the upcoming slot ID when within `leadMinutes` (default 30m) before
 * its scheduled publish minute (e.g. 11:30–11:59 IST -> 'app_12').
 */
function getUpcomingPrepareSlot(leadMinutes = 30, date = new Date()) {
  const totalMinutes = getIstTotalMinutes(date);
  const matched = DAILY_SLOTS.find(
    s => totalMinutes >= (s.startMin - leadMinutes) && totalMinutes < s.startMin
  );
  return matched ? matched.id : null;
}

/**
 * Computes the exact scheduled Date for a slot today in IST.
 */
function getScheduledSlotDate(slotId, baseDate = new Date()) {
  const slotObj = DAILY_SLOTS.find(s => s.id === slotId);
  if (!slotObj) return baseDate;
  const dateStr = getIstDateString(baseDate);
  const hh = String(Math.floor(slotObj.startMin / 60)).padStart(2, '0');
  const mm = String(slotObj.startMin % 60).padStart(2, '0');
  return new Date(`${dateStr}T${hh}:${mm}:00+05:30`);
}

/**
 * Checks if a blog post for today's slot has already reached one of `statuses`.
 */
async function findTodaySlotRun(slot, statuses = ['published']) {
  try {
    const todayStr = getIstDateString();
    const runs = await AutoBlogRun.findAll({
      where: {
        status: statuses,
        contentMode: slot
      },
      order: [['id', 'DESC']],
      limit: 5
    });

    for (const run of runs) {
      const refDate = run.completedAt || run.startedAt || run.createdAt;
      if (refDate && getIstDateString(new Date(refDate)) === todayStr) {
        return run;
      }
    }
    return null;
  } catch (err) {
    console.warn('[AutoBlog] Error checking slot status:', err.message);
    return null;
  }
}

async function hasSlotRunToday(slot) {
  return Boolean(await findTodaySlotRun(slot, ['published']));
}

function ensureEvergreenInternalLinks(content, focusKeyword) {
  let updated = String(content || '');
  const existingInternalCount = (updated.match(/href=["'](?:\/(?!\/)|https?:\/\/(?:www\.)?dholeraplatform\.com\/)(?:smart-city|infrastructure|airport|investment-guide|tp-maps|clearance-engine|blogs)/gi) || []).length;
  if (existingInternalCount >= 2) return updated;

  const fallbackLinks = [
    '<a href="/smart-city">→ Dholera Smart City Infrastructure Overview</a>',
    '<a href="/tp-maps">→ Dholera TP Schemes (TP1–TP6) Maps</a>',
    '<a href="/investment-guide">→ Dholera Plot Investment & Legal Guide</a>'
  ];
  const linkParagraph = `<p>Explore verified details on ${focusKeyword || 'Dholera SIR'}: ${fallbackLinks.join(' | ')}.</p>`;

  if (/<h2\b/i.test(updated)) {
    return updated.replace(/<\/h2>/i, `</h2>\n${linkParagraph}`);
  }
  return `${updated}\n${linkParagraph}`;
}

function ensureRateSheetShortcode(content) {
  const safe = String(content || '');
  if (safe.includes('{{cta_rate_sheet}}')) return safe;
  const faqMatch = safe.match(/<h2\b[^>]*>\s*(?:frequently asked questions|faq)/i);
  if (faqMatch && typeof faqMatch.index === 'number') {
    return `${safe.slice(0, faqMatch.index)}<p>{{cta_rate_sheet}}</p>\n${safe.slice(faqMatch.index)}`;
  }
  return `${safe}\n<p>{{cta_rate_sheet}}</p>`;
}

/**
 * Normalizes, remediates, validates, and scores generated auto-blog output
 * against editorial policy and the 18-rule blog SEO rubric.
 */
function stripTagsText(value = '', maxLen = 500) {
  const cleaned = String(value || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleanText(cleaned, maxLen);
}

function prepareAndAuditAutoBlogPost(blogData, { sourceUrl, imageUrl = null } = {}) {
  const title = stripTagsText(blogData?.title_en || blogData?.title || '', 255);
  const focusKeyword = normalizeFocusKeyword(
    blogData?.focusKeyword || blogData?.seoKeywords,
    title,
    blogData?.tags
  ) || 'Dholera SIR Infrastructure';

  const seoTitle = stripTagsText(blogData?.seoTitle || title, 65);
  const seoDescription = stripTagsText(
    blogData?.seoDescription ||
    `Verified 2026 intelligence on ${focusKeyword} in Dholera SIR: infrastructure milestones, TP schemes, and buyer checklist.`,
    165
  );

  let content = normalizeInternalLinks(blogData?.content_en || blogData?.content || '');
  // Ensure body never keeps accidental H1 tags
  content = content.replace(/<h1\b([^>]*)>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>');

  const localizedCopy = [
    title,
    seoTitle,
    seoDescription,
    content,
    blogData?.title_hi,
    blogData?.content_hi,
    blogData?.title_gu,
    blogData?.content_gu,
  ].filter(Boolean).join(' ');

  if (hasUnsafeAdvertisingClaims(localizedCopy)) {
    return {
      rejected: true,
      status: 'safety_rejected',
      reason: 'Rejected: Prohibited advertising claims detected in generated copy.'
    };
  }

  content = ensureEvergreenInternalLinks(content, focusKeyword);
  content = ensureRateSheetShortcode(content);

  const rawAlt = stripTagsText(blogData?.imageAltText || '', 255);
  let imageAltText = rawAlt || `${focusKeyword} - ${title}`.slice(0, 255);
  if (!imageAltText.toLowerCase().includes(focusKeyword.toLowerCase())) {
    imageAltText = `${focusKeyword} — ${imageAltText}`.slice(0, 255);
  }

  const slug = (
    makeSlug(blogData?.slug || '').slice(0, 80).replace(/-+$/, '') ||
    makeSlug(title).slice(0, 80).replace(/-+$/, '') ||
    makeSlug(focusKeyword).slice(0, 80).replace(/-+$/, '') ||
    'dholera-sir-update'
  );

  const rawTags = Array.isArray(blogData?.tags)
    ? blogData.tags.map((t) => stripTagsText(t, 100)).filter(Boolean).join(', ')
    : stripTagsText(blogData?.tags || '', 500);
  const tags = rawTags || `${focusKeyword}, Dholera SIR, Dholera Smart City, Dholera Infrastructure, Gujarat Investment`;

  if (!sourceUrl || !String(sourceUrl).trim()) {
    return {
      rejected: true,
      status: 'failed',
      reason: 'Policy audit blocked publish: sourceUrl is required.'
    };
  }

  const trimmedSourceUrl = String(sourceUrl).trim();
  if (!content.includes(trimmedSourceUrl)) {
    const sourceLinkHtml = `<p class="text-sm text-slate-600">Primary source reference: <a href="${trimmedSourceUrl}" target="_blank" rel="noopener noreferrer">Read original Dholera SIR report</a>.</p>`;
    content = /<\/p>/i.test(content)
      ? content.replace(/<\/p>/i, `</p>\n${sourceLinkHtml}`)
      : `${sourceLinkHtml}\n${content}`;
  }

  const policyAudit = validateGeneratedBlog(
    { title, content, seoTitle, seoDescription },
    { sourceUrl, contentMode: 'web' }
  );

  const hasCriticalSafetyFailure = policyAudit.errors.some(err =>
    err.includes('unsafe embedded element') ||
    err.includes('placeholder')
  );
  const hasMissingSourceError = policyAudit.errors.some(err =>
    err.includes('supplied news source')
  );
  const isCriticallyShort = policyAudit.wordCount < 650;

  if (hasCriticalSafetyFailure || isCriticallyShort || hasMissingSourceError) {
    return {
      rejected: true,
      status: hasCriticalSafetyFailure ? 'safety_rejected' : 'failed',
      reason: `Policy audit blocked publish: ${policyAudit.errors.join(' | ')}`,
      policyAudit
    };
  }

  // Sanitize English and translated HTML bodies before persistence
  content = cleanHtml(content, 50000);
  const contentGu = blogData?.content_gu ? cleanHtml(blogData.content_gu, 50000) : null;
  const contentHi = blogData?.content_hi ? cleanHtml(blogData.content_hi, 50000) : null;
  const titleGu = blogData?.title_gu ? stripTagsText(blogData.title_gu, 255) || null : null;
  const titleHi = blogData?.title_hi ? stripTagsText(blogData.title_hi, 255) || null : null;
  const category = stripTagsText(blogData?.category || '', 100) || 'Industrial';

  const seoAudit = evaluateBlogSeo({
    title,
    content,
    focusKeyword,
    seoKeywords: focusKeyword,
    seoTitle,
    seoDescription,
    slug,
    imageUrl,
    imageAltText,
    tags
  });

  if (!policyAudit.valid) {
    console.warn('[AutoBlog] Non-blocking editorial warnings:', policyAudit.errors.join(' | '));
  }

  return {
    rejected: false,
    policyAudit,
    seoAudit,
    postPayload: {
      title,
      slug,
      content,
      title_gu: titleGu,
      content_gu: contentGu,
      title_hi: titleHi,
      content_hi: contentHi,
      category,
      published: true,
      isApproved: true,
      isExclusive: false,
      imageUrl,
      imagePosition: 'top',
      imageAltText,
      imageTitle: title,
      publishedAt: new Date(),
      lang: 'en',
      author: 'Naresh Gohel',
      tags,
      seoTitle,
      seoDescription,
      seoKeywords: focusKeyword,
      focusKeyword
    }
  };
}

async function dispatchSlotPushNotification(newUpdate, slot) {
  try {
    const { sendInvestorNotification } = require('./notificationService');
    const isAppSpotlight = String(slot).startsWith('app_');
    const pushTitle = isAppSpotlight ? '⚡ Live Dholera App Alert' : 'New Dholera Intelligence Report';
    await sendInvestorNotification(
      pushTitle,
      newUpdate.title,
      {
        type: 'insight',
        id: newUpdate.id.toString(),
        slug: newUpdate.slug || '',
        title: newUpdate.title,
        imageUrl: newUpdate.imageUrl || '',
        slot
      }
    );
    console.log(`[AutoBlog] ✓ Push notification dispatched to topic 'investors' for "${newUpdate.title}"`);
  } catch (notifErr) {
    console.warn('[AutoBlog] Push notification dispatch failed:', notifErr.message);
  }
}

const CLUSTER_KEYWORDS = {
  airport: ['airport', 'navagam', 'cargo', 'aerocity', 'aviation', 'runway'],
  solar: ['solar', '4,400', '4400'],
  semiconductor: ['semiconductor', 'tata', 'fab', 'cleanroom'],
  metro: ['metro', 'rapid rail', 'viaduct'],
  water: ['desalination', '100 mld', 'swro'],
  logistics: ['logistics', 'mmlh', 'freight'],
  ev_battery: ['ev ', 'battery', 'giga-factory'],
  green_hydrogen: ['hydrogen', 'electrolyzer'],
  data_center: ['data center', 'hyperscale', 'tier-4'],
  defense: ['defense', 'aerospace', 'uav', 'mro'],
  command_center: ['command center', 'abcd', 'scada', 'iot'],
  riverfront: ['riverfront', 'canal', 'villa'],
  tp1_rates: ['tp1', 'ambli', 'kadipur', 'bhadiyad'],
  legal_7_12: ['7/12', 'anyror', 'registry'],
  form_f: ['form f', 'allotment', 'op to fp'],
  expressway_commercial: ['expressway', 'commercial'],
  resale_liquidity: ['resale', 'liquidity', 'exit'],
  collector_na_trap: ['raw land', 'collector na', 'traps'],
  nri_investment: ['nri', 'fema'],
  tp2_tp3_comparison: ['tp2 vs tp3'],
  hospitality_hotels: ['hospitality', 'hyatt', 'guest house', 'hotel'],
  tp4_tp6_longterm: ['tp4', 'tp5', 'tp6']
};

function detectTopicCluster(title = '') {
  const low = String(title || '').toLowerCase();
  for (const [cluster, kws] of Object.entries(CLUSTER_KEYWORDS)) {
    if (kws.some(k => low.includes(k))) return cluster;
  }
  return null;
}

function isImportantBreakingNews(title = '', snippet = '') {
  const text = `${title} ${snippet}`;
  return /\b(?:pm modi|prime minister|chief minister|cabinet|mou|approved|approval|tender|crore|billion|inaugurat|commission|gazette|dsirda|dgca|aai|operational|launch|opens|mandate)\b/i.test(text);
}

/**
 * Main execution pipeline for an auto-blog slot.
 * When `publishImmediately` is false (20-min pre-generation mode), saves the
 * verified post with `published: false` and `publishedAt` set to the exact
 * slot timestamp so it can be flipped live at `:00` with zero delay.
 */
async function executeSlotPipeline(slot, triggerSource = 'scheduled', { publishImmediately = true } = {}) {
  const modeLabel = publishImmediately ? 'Executing' : 'Pre-generating (20m early)';
  console.log(`[AutoBlog] >>> ${modeLabel} ${slot.toUpperCase()} edition auto-blog (Trigger: ${triggerSource})...`);

  const run = await AutoBlogRun.create({
    startedAt: new Date(),
    status: 'running',
    contentMode: slot,
    details: `Triggered by ${triggerSource}`
  }).catch(e => {
    console.error('[AutoBlog] Could not create AutoBlogRun record:', e.message);
    return null;
  });

  const finishRun = async (status, details, updateId = null) => {
    if (run) {
      await run.update({
        status,
        details: details || null,
        updateId,
        completedAt: new Date()
      }).catch(e => console.error('[AutoBlog] Error updating run record:', e.message));
    }
  };

  try {
    let candidateTitle = '';
    let candidateContent = '';
    let candidateSourceUrl = '';

    // Step 1: Check Google News RSS first
    try {
      const feedUrl = 'https://news.google.com/rss/search?q=Dholera&hl=en-IN&gl=IN&ceid=IN:en';
      const feed = await parser.parseURL(feedUrl);

      if (feed && feed.items && feed.items.length > 0) {
        const recentUpdates = await Update.findAll({
          attributes: ['title'],
          order: [['createdAt', 'DESC']],
          limit: 100
        });
        const existingTitles = recentUpdates.map(u => u.title).filter(Boolean);
        const recent14Lower = existingTitles.slice(0, 14).map(t => t.toLowerCase());

        for (let i = 0; i < Math.min(AUTO_BLOG_MAX_CANDIDATES, feed.items.length); i++) {
          const item = feed.items[i];
          if (!isNearDuplicateTitle(item.title, existingTitles)) {
            const rssCluster = detectTopicCluster(item.title);
            const clusterUsedRecently = rssCluster && recent14Lower.some(rt => (CLUSTER_KEYWORDS[rssCluster] || []).some(k => rt.includes(k)));
            if (clusterUsedRecently && !isImportantBreakingNews(item.title, item.contentSnippet || item.content)) {
              console.log(`[AutoBlog] Skipping routine RSS repeat in recent cluster (${rssCluster}): "${item.title}"`);
              continue;
            }
            const verification = await verifyNewsWithGemini(item.title, item.contentSnippet || item.content);
            if (verification.verified) {
              candidateTitle = item.title;
              candidateContent = item.contentSnippet || item.content;
              candidateSourceUrl = item.link;
              console.log(`[AutoBlog] Using verified Google News item: "${candidateTitle}"`);
              break;
            }
          }
        }
      }
    } catch (rssErr) {
      console.warn('[AutoBlog] RSS fetch error (will use curated topic):', rssErr.message);
    }

    // Step 2: Fallback to Curated 2027 Dholera Infrastructure & Buyer Topics (anti-cannibalization)
    if (!candidateTitle) {
      const recentUpdates = await Update.findAll({
        attributes: ['title'],
        order: [['createdAt', 'DESC']],
        limit: 40
      });
      const existingTitles = recentUpdates.map(u => String(u.title || '')).filter(Boolean);
      const recent14Lower = existingTitles.slice(0, 14).map(t => t.toLowerCase());

      const availableTopics = CURATED_TOPICS.filter(t => {
        if (isNearDuplicateTitle(t.title, existingTitles)) return false;
        const kws = CLUSTER_KEYWORDS[t.cluster] || [];
        return !recent14Lower.some(rt => kws.some(k => rt.includes(k)));
      });

      const pool = availableTopics.length > 0
        ? availableTopics
        : CURATED_TOPICS.filter(t => !recent14Lower.slice(0, 5).some(rt => (CLUSTER_KEYWORDS[t.cluster] || []).some(k => rt.includes(k))));
      const finalPool = pool.length > 0 ? pool : CURATED_TOPICS;
      const selectedTopic = finalPool[Math.floor(Math.random() * finalPool.length)];

      candidateTitle = selectedTopic.title;
      candidateContent = selectedTopic.content;
      candidateSourceUrl = selectedTopic.sourceUrl;
      console.log(`[AutoBlog] Using curated 2027 buyer/infrastructure topic (${selectedTopic.cluster}): "${candidateTitle}"`);
    }

    // Step 3: Generate the comprehensive blog post with Gemini Free API
    const blogData = await generateBlogPost(candidateTitle, candidateContent, candidateSourceUrl, { contentMode: slot });
    if (!blogData) {
      await finishRun('failed', 'Gemini could not generate valid blog JSON.');
      return null;
    }

    // Step 4: Guarantee 3 distinct images (cover + 2 inline figures) before SEO audit
    let images = [];
    try {
      images = await selectImagesForBlog(blogData.title_en || blogData.title || candidateTitle, 3);
    } catch (imgErr) {
      console.warn('[AutoBlog] Image selection fallback:', imgErr.message);
    }
    for (const fallbackImg of VERIFIED_CLOUDINARY_POOL) {
      if (images.length >= 3) break;
      if (!images.includes(fallbackImg)) images.push(fallbackImg);
    }
    const imageUrl = images[0] || null;
    if (blogData.content_en) {
      blogData.content_en = injectConversionCtas(
        injectInlineFigures(blogData.content_en, images, blogData.title_en || candidateTitle, blogData.title_en || candidateTitle),
        blogData.title_en || candidateTitle
      );
    } else if (blogData.content) {
      blogData.content = injectConversionCtas(
        injectInlineFigures(blogData.content, images, blogData.title || candidateTitle, blogData.title || candidateTitle),
        blogData.title || candidateTitle
      );
    }

    const isAppSpotlight = String(slot).startsWith('app_');
    prependAppFirstBanner(blogData);

    // Step 5: Safety, Policy & 18-Rule SEO Gates (always public/indexable for SEO)
    let prepared = prepareAndAuditAutoBlogPost(blogData, {
      sourceUrl: candidateSourceUrl,
      imageUrl
    });

    if (!prepared.rejected && (prepared.seoAudit.score < 98 || prepared.seoAudit.wordCount < 2550)) {
      const failedChecks = (prepared.seoAudit.checks || [])
        .filter(c => !c.passed)
        .map(c => c.improvement || c.label || c.id)
        .slice(0, 6);
      const retryFeedback = `Previous draft scored ${prepared.seoAudit.score}/100 with ${prepared.seoAudit.wordCount} words. Target: 2,550–3,000 words and 100/100 SEO. Fix: ${failedChecks.join('; ') || 'expand depth to 2,550–3,000 words and ensure Gujarati/Hindi parity >= 65%.'}`;
      console.warn(`[AutoBlog] SEO ${prepared.seoAudit.score}/100 (${prepared.seoAudit.wordCount} words) — retrying for 100/100 & 2550+ words...`);
      const retryData = await generateBlogPost(candidateTitle, candidateContent, candidateSourceUrl, {
        contentMode: slot,
        retryFeedback
      });
      if (retryData) {
        if (retryData.content_en) {
          retryData.content_en = injectConversionCtas(
            injectInlineFigures(retryData.content_en, images, retryData.title_en || candidateTitle, retryData.title_en || candidateTitle),
            retryData.title_en || candidateTitle
          );
        } else if (retryData.content) {
          retryData.content = injectConversionCtas(
            injectInlineFigures(retryData.content, images, retryData.title || candidateTitle, retryData.title || candidateTitle),
            retryData.title || candidateTitle
          );
        }
        prependAppFirstBanner(retryData);
        const retryPrepared = prepareAndAuditAutoBlogPost(retryData, { sourceUrl: candidateSourceUrl, imageUrl });
        if (!retryPrepared.rejected && (prepared.rejected || retryPrepared.seoAudit.score > prepared.seoAudit.score || retryPrepared.seoAudit.wordCount > prepared.seoAudit.wordCount)) {
          prepared = retryPrepared;
        }
      }
    }

    // Final Antigravity CLI (agy) rescue gate: if still < 100 SEO or < 2550 words or rejected, let agy fix it cleanly
    if (prepared.rejected || prepared.seoAudit.score < 100 || prepared.seoAudit.wordCount < 2550) {
      const curScore = prepared.seoAudit?.score ?? 0;
      const curWords = prepared.seoAudit?.wordCount ?? 0;
      const failedChecks = (prepared.seoAudit?.checks || [])
        .filter(c => !c.passed)
        .map(c => c.improvement || c.label || c.id)
        .slice(0, 6);
      const agyFeedback = `Final quality gate triggered (score=${curScore}/100, words=${curWords}, rejected=${Boolean(prepared.rejected)} ${prepared.reason || ''}). Must achieve 100/100 SEO, 2,550–3,000 English words, 3 images, and >= 65% Gujarati/Hindi parity. Fix: ${failedChecks.join('; ') || 'expand depth and pass all 18 SEO rules'}`;
      console.warn(`[AutoBlog] Final agy gate: ${agyFeedback}`);
      const agyData = await generateBlogPost(candidateTitle, candidateContent, candidateSourceUrl, {
        contentMode: slot,
        retryFeedback: agyFeedback,
        forceAgy: true
      });
      if (agyData) {
        if (agyData.content_en) {
          agyData.content_en = injectConversionCtas(
            injectInlineFigures(agyData.content_en, images, agyData.title_en || candidateTitle, agyData.title_en || candidateTitle),
            agyData.title_en || candidateTitle
          );
        } else if (agyData.content) {
          agyData.content = injectConversionCtas(
            injectInlineFigures(agyData.content, images, agyData.title || candidateTitle, agyData.title || candidateTitle),
            agyData.title || candidateTitle
          );
        }
        prependAppFirstBanner(agyData);
        const agyPrepared = prepareAndAuditAutoBlogPost(agyData, { sourceUrl: candidateSourceUrl, imageUrl });
        if (!agyPrepared.rejected && (prepared.rejected || agyPrepared.seoAudit.score >= prepared.seoAudit.score)) {
          prepared = agyPrepared;
        }
      }
    }

    if (prepared.rejected) {
      console.warn(`[AutoBlog] ${prepared.reason}`);
      await finishRun(prepared.status, prepared.reason);
      return null;
    }

    const { postPayload, seoAudit } = prepared;
    if (isAppSpotlight && postPayload.tags && !postPayload.tags.includes('App Spotlight')) {
      postPayload.tags = `${postPayload.tags}, App Spotlight`;
    }

    if (!publishImmediately) {
      postPayload.published = true;
      postPayload.isApproved = true;
      postPayload.isExclusive = true; // App-first early access during :30–:59 window
      postPayload.publishedAt = getScheduledSlotDate(slot);
    }

    // Step 6: Save Blog Post (App-first early access at :30, or live on Web + App immediately)
    const newUpdate = await Update.create(postPayload);

    if (!publishImmediately) {
      console.log(
        `[AutoBlog] ✓ PREPARED (30m early • App-First): ID ${newUpdate.id} (${slot.toUpperCase()} Edition) - "${postPayload.title}" | SEO: ${seoAudit.score}/100 (${seoAudit.wordCount} words) | Images: ${images.length} | Web release: ${postPayload.publishedAt.toISOString()}`
      );
      await finishRun(
        'prepared',
        `Prepared ${slot} blog for ${postPayload.publishedAt.toISOString()}: ${postPayload.title} | SEO Score: ${seoAudit.score}/100 | Words: ${seoAudit.wordCount}`,
        newUpdate.id
      );
      return newUpdate;
    }

    console.log(
      `[AutoBlog] ✓ AUTO-APPROVED & PUBLISHED: ID ${newUpdate.id} (${slot.toUpperCase()} Edition) - "${postPayload.title}" | SEO: ${seoAudit.score}/100 (${seoAudit.wordCount} words) | Images: ${images.length}`
    );

    await dispatchSlotPushNotification(newUpdate, slot);

    triggerFrontendRevalidate({ slug: newUpdate.slug, id: newUpdate.id }).catch(() => {});

    await finishRun(
      'published',
      `Published ${slot} blog: ${postPayload.title} | SEO Score: ${seoAudit.score}/100 | Words: ${seoAudit.wordCount} | Internal Links: ${seoAudit.internalLinks} | External Links: ${seoAudit.externalLinks} | FAQs: ${seoAudit.faqs}`,
      newUpdate.id
    );

    return newUpdate;
  } catch (error) {
    console.error(`[AutoBlog] Critical error in ${slot} slot pipeline:`, error);
    await finishRun('failed', error.message);
    return null;
  }
}

/**
 * Pre-generates a blog post (with 3 images + 18-rule SEO audit) 20 minutes before
 * its scheduled publish slot so it is ready to display instantaneously at `:00`.
 */
async function prepareUpcomingSlot({ trigger = 'scheduled_prepare', forceSlot = null, leadMinutes = 30 } = {}) {
  if (isAutoBlogSlotRunning) {
    console.log('[AutoBlog] Another slot task is already in progress, skipping prepare.');
    return { status: 'in_progress' };
  }

  const slot = forceSlot || getUpcomingPrepareSlot(leadMinutes);
  if (!slot) {
    return { status: 'outside_prepare_window' };
  }

  isAutoBlogSlotRunning = true;
  try {
    const existing = await findTodaySlotRun(slot, ['prepared', 'published']);
    if (existing) {
      return { status: `already_${existing.status}`, slot };
    }

    const post = await executeSlotPipeline(slot, trigger, { publishImmediately: false });
    return { status: post ? 'prepared' : 'failed', slot, post };
  } finally {
    isAutoBlogSlotRunning = false;
  }
}

/**
 * Checks if today's slot is due, and if so, publishes the 20-min pre-prepared
 * post immediately (or generates + publishes as a fallback if none was prepared).
 */
async function checkAndRunDailySlot({ trigger = 'scheduled', forceSlot = null } = {}) {
  if (isAutoBlogSlotRunning) {
    console.log('[AutoBlog] Another slot generation is already in progress, skipping duplicate call.');
    return { status: 'in_progress' };
  }

  const slot = forceSlot || getCurrentIstSlot();
  if (!slot) {
    // Outside morning and evening publication windows
    return { status: 'outside_window' };
  }

  isAutoBlogSlotRunning = true;
  try {
    const alreadyDone = await hasSlotRunToday(slot);
    if (alreadyDone) {
      return { status: 'already_published', slot };
    }

    const preparedRun = await findTodaySlotRun(slot, ['prepared']);
    if (preparedRun && preparedRun.updateId) {
      const preparedPost = await Update.findByPk(preparedRun.updateId);
      if (preparedPost) {
        await preparedPost.update({
          published: true,
          isApproved: true,
          isExclusive: false,
          publishedAt: new Date()
        });
        await preparedRun.update({
          status: 'published',
          details: `${preparedRun.details || ''} | Displayed at ${new Date().toISOString()} (${trigger})`.trim(),
          completedAt: new Date()
        });
        console.log(`[AutoBlog] ✓ DISPLAYED PRE-PREPARED BLOG: ID ${preparedPost.id} (${slot.toUpperCase()}) - "${preparedPost.title}"`);
        await dispatchSlotPushNotification(preparedPost, slot);
        triggerFrontendRevalidate({ slug: preparedPost.slug, id: preparedPost.id }).catch(() => {});
        return { status: 'success', slot, post: preparedPost, prePrepared: true };
      }
    }

    const post = await executeSlotPipeline(slot, trigger, { publishImmediately: true });
    return { status: post ? 'success' : 'failed', slot, post };
  } finally {
    isAutoBlogSlotRunning = false;
  }
}

/**
 * Compatibility alias used by updatesController.fixLiveServer and index.js.
 */
async function runDaily(options = {}) {
  const result = await checkAndRunDailySlot({
    trigger: options.trigger || 'manual_or_fix',
    forceSlot: options.forceSlot ?? null
  });
  return result?.post || null;
}

module.exports = {
  CURATED_TOPICS,
  DAILY_SLOTS,
  checkAndRunDailySlot,
  executeSlotPipeline,
  getCurrentIstSlot,
  getScheduledSlotDate,
  getUpcomingPrepareSlot,
  hasSlotRunToday,
  injectInlineFigures,
  prepareAndAuditAutoBlogPost,
  prepareUpcomingSlot,
  runDaily,
  selectImagesForBlog,
  verifyNewsWithGemini,
  generateBlogPost,
  generateImageForBlog,
  hasUnsafeAdvertisingClaims,
  validateGeneratedBlog
};
