/**
 * SUKUN (سُكُون) — Cloudflare Worker API Gateway
 * Features:
 * 1. Cloudflare Turnstile token validation + Short-lived HMAC session token
 * 2. Payload size cap (Max 10 KB, read from stream)
 * 3. Rate limiting (In-memory isolate burst counter + KV hourly buckets)
 * 4. Model lock (Server-side gemini-3.7-flash / gemini-3.5-flash-lite)
 * 5. Empathy first: gentle answers to deep pain (no crisis card)
 * 6. Scripture Quarantine (Redacts out-of-context Quran & Hadith citations)
 * 7. Hadith Reverse Proxy with 30-Day Edge Cache
 */

function getAllowedOrigin(request, env) {
  const PROD_ORIGIN = "https://kaif431.github.io";
  const reqOrigin = request.headers.get("Origin") || "";
  // Localhost is allowed in development mode OR when running locally (wrangler dev)
  // Check both ENVIRONMENT var and the fact that we're on localhost
  const isLocalhost = reqOrigin.startsWith("http://localhost:") || reqOrigin.startsWith("http://127.0.0.1:");
  const isDev = env && env.ENVIRONMENT === "development";
  if (isLocalhost && (isDev || env && env.LOCAL_DEV === "true")) {
    return reqOrigin;
  }
  return PROD_ORIGIN;
}

// Base64URL Decoders and Encoders (RFC 4648 compliant)
// Converts URL-safe '-' to '+' and '_' to '/' with required padding before passing to atob()
function base64UrlDecode(str) {
  if (!str) return "";
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4 !== 0) {
    b64 += "=";
  }
  return atob(b64);
}

function base64UrlEncode(str) {
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Normalizes Eastern Arabic & Urdu/Persian digits to standard Western Arabic numerals
function normalizeArabicNumerals(str) {
  if (!str) return "";
  return str
    .replace(/[٠۰]/g, '0').replace(/[١۱]/g, '1').replace(/[٢۲]/g, '2')
    .replace(/[٣۳]/g, '3').replace(/[٤۴]/g, '4').replace(/[٥۵]/g, '5')
    .replace(/[٦۶]/g, '6').replace(/[٧۷]/g, '7').replace(/[٨۸]/g, '8')
    .replace(/[٩۹]/g, '9');
}

// Disambiguates time (e.g. 10:30 am, meeting 12:45), ratios (16:9), and scores (3:1) from Quran Ayah coordinates (1:1 to 114:6)
// Handles edge cases: ranges ("2:255-257"), extra spaces ("2 : 255"), Arabic-Indic digits, invalid bounds (2:300, 115:1), and Hadith citations
function extractScriptureReferences(text) {
  const refs = [];
  if (!text) return refs;

  const normalizedText = normalizeArabicNumerals(text);

  // 1. Ayah coordinates (Surah 1-114, Ayah 1-286) with optional whitespace and ranges
  const ayahPattern = /(?:\b(ayah|surah|quran|verse|aayat)\s+)?(?:\(|\b)([1-9]|[1-9]\d|10\d|11[0-4])\s*:\s*([1-9]|[1-9]\d|[12]\d{2})(?:\s*-\s*([1-9]|[1-9]\d|[12]\d{2}))?(?:\)|\b)/gi;
  let m;
  while ((m = ayahPattern.exec(normalizedText)) !== null) {
    const hasScripturePrefix = Boolean(m[1]);
    const surah = parseInt(m[2], 10);
    const startAyah = parseInt(m[3], 10);
    const endAyah = m[4] ? parseInt(m[4], 10) : null;

    const startIdx = Math.max(0, m.index - 30);
    const endIdx = Math.min(normalizedText.length, m.index + m[0].length + 30);
    const window = normalizedText.substring(startIdx, endIdx).toLowerCase();

    const isNonScripture = !hasScripturePrefix && (
      /\b(?:at|around|by|meeting|call|tomorrow|yesterday|today|alarm|schedule|scheduled|starts?|ends?|time)\s*(?:is|at|for)?\s*\d+\s*:\s*\d+/i.test(window) ||
      /\d+\s*:\s*\d+\s*(?:am|pm|baje|hrs|hours|morning|afternoon|evening|night|o'clock)\b/i.test(window) ||
      /\b(?:aspect\s+ratio|aspect|ratio|resolution|dimension|scale|proportions?)\s*(?:of|is)?\s*\d+\s*:\s*\d+/i.test(window) ||
      /\d+\s*:\s*\d+\s*(?:aspect\s+ratio|aspect|ratio|resolution|dimension|scale)/i.test(window) ||
      /\b(?:score|won|lost|beat|result|lead|match|game|final)\s*(?:is|was|of)?\s*\d+\s*:\s*\d+/i.test(window) ||
      /\d+\s*:\s*\d+\s*(?:score|lead|win|loss)/i.test(window)
    );

    if (!isNonScripture && surah >= 1 && surah <= 114 && startAyah >= 1 && startAyah <= 286) {
      if (endAyah && endAyah >= startAyah && endAyah <= 286) {
        refs.push(`${surah}:${startAyah}-${endAyah}`);
      } else {
        refs.push(`${surah}:${startAyah}`);
      }
    }
  }

  // 2. Named Surah patterns (English & Urdu script, supporting Urdu/Arabic numerals)
  const namedSurahPattern = /(?:Surah|Surat|سورة|سورۃ)\s+([A-Za-z'-]+|[\u0600-\u06FF]+)\s*(?:Ayah|Aayat|Verse|آیت)?\s*([0-9]+)/gi;
  while ((m = namedSurahPattern.exec(normalizedText)) !== null) {
    refs.push(m[0].trim());
  }

  // 3. Hadith book citations (Sahih Bukhari, Muslim, Tirmidhi, Abu Dawood, etc.)
  const hadithPattern = /\b(?:Sahih\s+)?(?:Bukhari|Muslim|Tirmidhi|Abu Dawood|Ibn Majah|Nasai|بخاري|مسلم|ترمذي|أبو داود)\s*#?\s*([0-9]+)/gi;
  while ((m = hadithPattern.exec(normalizedText)) !== null) {
    refs.push(m[0].trim());
  }

  return refs;
}

// Sanitizes AI response text against unverified or hallucinated scripture citations
// 1. Colloquial numbers, time (10:30 am, meeting 12:45), ratios (aspect ratio 16:9), and scores (score 3:1) are safely preserved.
// 2. Out-of-range / fabricated coordinates (2:300, 115:1) are BLOCKED and REDACTED immediately.
// 3. In-range Quran / Hadith citations not present in allowedReferences are replaced with [Reference removed: verified nahi].
// Hadith and Tafsir book names the model must not cite from memory. A sentence that names one
// of these books is dropped unless that book is in the verified references sent with the request.
const HADITH_BOOK_PATTERNS = [
  /\bbukh[aā]r[iī]\b/i, /\bsahih\s+muslim\b/i, /\bmuslim\s*\(\s*\d/i, /\btirmi?dh?[iī]\b/i, /\btirmizi\b/i,
  /\bab[iuū]\s*d[aā]w[uoū]*d\b/i, /\bsunan\b/i, /\bnas[aā]'?[iī]\b/i, /\bibn\s*m[aā]jah?\b/i,
  /\bmuwatt?a\b/i, /\bmusnad\b/i, /\bmishkat\b/i, /\briy[aā]d\s*(?:us|as)?[-\s]*s[aā]lih[iī]n\b/i,
  /\bbaihaqi\b|\bbayhaqi\b/i, /\bdarimi\b/i, /\btabarani\b/i, /\bhakim\b/i, /\bibn\s*hibban\b/i
];

function scrubUnverifiedBookNames(replyText, allowedReferences = []) {
  if (!replyText) return "";
  const allowed = (allowedReferences || []).join(" ");
  const isAllowed = re => re.test(allowed);
  const sentences = replyText.split(/(?<=[.!?\n])\s+/);
  let dropped = false;
  const kept = sentences.filter(s => {
    const bad = HADITH_BOOK_PATTERNS.some(re => re.test(s) && !isAllowed(re));
    if (bad) dropped = true;
    return !bad;
  });
  let out = kept.join(" ").replace(/\s{2,}/g, " ").trim();
  if (dropped && !/scholar|aalim|alim/i.test(out)) {
    out += (out ? " " : "") + "For details and references, please verify with a qualified scholar.";
  }
  return out;
}

function sanitizeScriptureInReply(replyText, allowedReferences = []) {
  if (!replyText) return "";

  const normalized = normalizeArabicNumerals(replyText);
  let sanitized = replyText;

  // 1. Coordinate pattern: \d+:\d+(-\d+)?
  const coordPattern = /(?:\b(ayah|surah|quran|verse|aayat)\s+)?(?:\(|\b)(\d+)\s*:\s*(\d+)(?:\s*-\s*(\d+))?(?:\)|\b)/gi;
  let m;
  const matches = [];
  while ((m = coordPattern.exec(normalized)) !== null) {
    matches.push({
      fullMatch: m[0],
      hasPrefix: Boolean(m[1]),
      surah: parseInt(m[2], 10),
      startAyah: parseInt(m[3], 10),
      endAyah: m[4] ? parseInt(m[4], 10) : null,
      index: m.index,
      length: m[0].length
    });
  }

  // Iterate in reverse order so replacements do not misalign indices
  for (let i = matches.length - 1; i >= 0; i--) {
    const item = matches[i];
    const startIdx = Math.max(0, item.index - 30);
    const endIdx = Math.min(normalized.length, item.index + item.length + 30);
    const window = normalized.substring(startIdx, endIdx).toLowerCase();

    const isNonScripture = !item.hasPrefix && (
      /\b(?:at|around|by|meeting|call|tomorrow|yesterday|today|alarm|schedule|scheduled|starts?|ends?|time)\s*(?:is|at|for)?\s*\d+\s*:\s*\d+/i.test(window) ||
      /\d+\s*:\s*\d+\s*(?:am|pm|baje|hrs|hours|morning|afternoon|evening|night|o'clock)\b/i.test(window) ||
      /\b(?:aspect\s+ratio|aspect|ratio|resolution|dimension|scale|proportions?)\s*(?:of|is)?\s*\d+\s*:\s*\d+/i.test(window) ||
      /\d+\s*:\s*\d+\s*(?:aspect\s+ratio|aspect|ratio|resolution|dimension|scale)/i.test(window) ||
      /\b(?:score|won|lost|beat|result|lead|match|game|final)\s*(?:is|was|of)?\s*\d+\s*:\s*\d+/i.test(window) ||
      /\d+\s*:\s*\d+\s*(?:score|lead|win|loss)/i.test(window)
    );

    if (isNonScripture) {
      continue; // Legitimate clock time, ratio, or score preserved
    }

    const isValidQuran = item.surah >= 1 && item.surah <= 114 && item.startAyah >= 1 && item.startAyah <= 286 &&
                         (!item.endAyah || (item.endAyah >= item.startAyah && item.endAyah <= 286));

    if (!isValidQuran) {
      // OUT-OF-RANGE / FABRICATED CITATION: BLOCK & REDACT
      sanitized = sanitized.substring(0, item.index) + "[Fabricated / Out-of-Range Citation Blocked]" + sanitized.substring(item.index + item.length);
    } else {
      // IN-RANGE CITATION: Verify against allowedReferences
      const coordStr = `${item.surah}:${item.startAyah}${item.endAyah ? '-' + item.endAyah : ''}`;
      const isAllowed = allowedReferences.some(ar => String(ar).toLowerCase().includes(coordStr.toLowerCase()));
      if (!isAllowed) {
        sanitized = sanitized.substring(0, item.index) + "[Reference removed: verified nahi]" + sanitized.substring(item.index + item.length);
      }
    }
  }

  // 2. Hadith book citations (Sahih Bukhari, Muslim, Tirmidhi, Abu Dawood, etc.)
  const hadithPattern = /\b(?:Sahih\s+)?(?:Bukhari|Muslim|Tirmidhi|Abu Dawood|Ibn Majah|Nasai|بخاري|مسلم|ترمذي|أبو داود)\s*#?\s*([0-9]+)/gi;
  const hadithMatches = [];
  while ((m = hadithPattern.exec(sanitized)) !== null) {
    hadithMatches.push({
      fullMatch: m[0],
      number: m[1],
      index: m.index,
      length: m[0].length
    });
  }

  for (let i = hadithMatches.length - 1; i >= 0; i--) {
    const item = hadithMatches[i];
    const isAllowed = allowedReferences.some(ar => {
      const arNorm = String(ar).toLowerCase().replace(/sahih\s+/g, '').replace(/[\s#]+/g, ' ').trim();
      const matchNorm = item.fullMatch.toLowerCase().replace(/sahih\s+/g, '').replace(/[\s#]+/g, ' ').trim();
      return arNorm.includes(matchNorm) || matchNorm.includes(arNorm);
    });
    if (!isAllowed) {
      sanitized = sanitized.substring(0, item.index) + "[Reference removed: verified nahi]" + sanitized.substring(item.index + item.length);
    }
  }

  return sanitized;
}

// In-Memory Burst Rate Limiter (No KV cost for normal traffic)
// Note: Per-isolate burst guard. Primary DDoS & brute-force protection is Cloudflare Turnstile + Google Daily Quota Cap.
const inMemoryIpHits = new Map();
function checkBurstRateLimit(ip) {
  const now = Date.now();
  const record = inMemoryIpHits.get(ip) || { count: 0, resetAt: now + 60000 };
  if (now > record.resetAt) {
    record.count = 1;
    record.resetAt = now + 60000;
  } else {
    record.count++;
  }
  inMemoryIpHits.set(ip, record);
  return record.count <= 25; // Max 25 calls per minute per IP
}

// HMAC-SHA256 Signed Short-Lived Session Token (Base64URL Compliant & Constant-Time Verification)
async function verifySessionToken(token, secret) {
  try {
    const [payloadB64, sigB64] = token.split(".");
    if (!payloadB64 || !sigB64) return false;
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    // Constant-time signature verification via Web Crypto API (BoringSSL/OpenSSL in V8 workerd)
    const rawSig = base64UrlDecode(sigB64);
    const isValid = await crypto.subtle.verify(
      "HMAC",
      key,
      Uint8Array.from(rawSig, c => c.charCodeAt(0)),
      encoder.encode(payloadB64)
    );
    if (!isValid) return false;

    // Payload expiry check
    const payload = JSON.parse(base64UrlDecode(payloadB64));
    if (typeof payload.exp !== "number" || Date.now() > payload.exp) return false;
    return true;
  } catch (e) {
    return false;
  }
}

async function createSessionToken(secret) {
  const encoder = new TextEncoder();
  const payload = JSON.stringify({
    iss: "sukun-gateway",
    iat: Date.now(),
    exp: Date.now() + 30 * 60 * 1000 // 30 minutes validity
  });
  const payloadB64 = base64UrlEncode(payload);
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadB64));
  const sigB64 = base64UrlEncode(String.fromCharCode(...new Uint8Array(sig)));
  return `${payloadB64}.${sigB64}`;
}

// ==========================================================================
// Word-by-Word (Quran.com / Quran Foundation) proxy: /api/wbw/chapter/{1-114}/{page}
// and /api/wbw/juz/{1-30}/{page}. 50 Ayahs per page.
// - If QF_CLIENT_ID + QF_CLIENT_SECRET Worker secrets are set, uses the Quran Foundation
//   Content API (OAuth2 client credentials). Otherwise, or if it fails, uses the legacy
//   api.quran.com/api/v4 (deprecated 2026-12-01, still online, no sunset date yet).
// - Quran Foundation developer terms: content may not be cached longer than 1 week, and the
//   Quran text must not be modified. We only drop unused fields; word text is passed as-is.
// ==========================================================================
const WBW_PATH_REGEX = /^(chapter|juz)\/(\d{1,3})\/(\d{1,2})$/;
const WBW_PER_PAGE = 50;
const WBW_CACHE_SECONDS = 604800; // 7 days (QF terms: max 1 week)
const QF_CONTENT_BASE = "https://apis.quran.foundation/content/api/v4";
const QF_OAUTH_URL = "https://oauth2.quran.foundation/oauth2/token";
const LEGACY_QURAN_BASE = "https://api.quran.com/api/v4";
let qfTokenCache = { token: null, expiresAt: 0 };

async function getQuranFoundationToken(env) {
  if (!env.QF_CLIENT_ID || !env.QF_CLIENT_SECRET) return null;
  const now = Date.now();
  if (qfTokenCache.token && now < qfTokenCache.expiresAt - 60000) return qfTokenCache.token;
  const res = await fetch(QF_OAUTH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Authorization": "Basic " + btoa(`${env.QF_CLIENT_ID}:${env.QF_CLIENT_SECRET}`)
    },
    body: "grant_type=client_credentials&scope=content"
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data.access_token) return null;
  qfTokenCache = { token: data.access_token, expiresAt: now + (Number(data.expires_in) || 3600) * 1000 };
  return qfTokenCache.token;
}

function buildWbwQuery(kind, num, page) {
  const route = kind === "chapter" ? `verses/by_chapter/${num}` : `verses/by_juz/${num}`;
  const params = new URLSearchParams({
    language: "ur",
    words: "true",
    word_fields: "text_uthmani",
    per_page: String(WBW_PER_PAGE),
    page: String(page)
  });
  return `${route}?${params.toString()}`;
}

// Keep only what the reader needs (smaller payload for phones). Word text is not altered.
function trimWbwPayload(data) {
  const verses = (data && Array.isArray(data.verses)) ? data.verses : [];
  return {
    verses: verses.map(v => ({
      verse_key: v.verse_key,
      words: (Array.isArray(v.words) ? v.words : []).map(w => ({
        position: w.position,
        char_type_name: w.char_type_name,
        text_uthmani: w.text_uthmani || w.text || "",
        translation: w.translation && w.translation.text ? w.translation.text : "",
        transliteration: w.transliteration && w.transliteration.text ? w.transliteration.text : "",
        audio_url: w.audio_url || null
      }))
    })),
    pagination: data && data.pagination ? {
      current_page: data.pagination.current_page,
      next_page: data.pagination.next_page,
      total_pages: data.pagination.total_pages,
      total_records: data.pagination.total_records,
      per_page: data.pagination.per_page
    } : null,
    source: null
  };
}

async function fetchWbwUpstream(env, query) {
  try {
    const token = await getQuranFoundationToken(env);
    if (token) {
      const res = await fetch(`${QF_CONTENT_BASE}/${query}`, {
        headers: { "x-auth-token": token, "x-client-id": env.QF_CLIENT_ID, "Accept": "application/json" }
      });
      if (res.ok) {
        const out = trimWbwPayload(await res.json());
        out.source = "Quran Foundation Content API";
        return out;
      }
    }
  } catch (e) {
    // fall through to the legacy API
  }
  try {
    const legacy = await fetch(`${LEGACY_QURAN_BASE}/${query}`, { headers: { "Accept": "application/json" } });
    if (!legacy.ok) return null;
    const out = trimWbwPayload(await legacy.json());
    out.source = "Quran.com API v4";
    return out;
  } catch (e) {
    return null;
  }
}

async function handleWbwRequest(request, env, url, allowedOrigin, ctx) {
  const jsonHeaders = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": allowedOrigin
  };
  const pathSuffix = url.pathname.replace("/api/wbw/", "");
  const m = WBW_PATH_REGEX.exec(pathSuffix);
  const kind = m && m[1];
  const num = m ? Number(m[2]) : 0;
  const page = m ? Number(m[3]) : 0;
  const maxNum = kind === "chapter" ? 114 : 30;
  if (request.method !== "GET" || !m || num < 1 || num > maxNum || page < 1 || page > 20) {
    return new Response(JSON.stringify({ error: "Not Found" }), { status: 404, headers: jsonHeaders });
  }

  // Edge cache keyed on the clean path only (no query string), max 7 days.
  const cache = caches.default;
  const cacheKey = new Request(`https://sukun-wbw-cache.internal/${kind}/${num}/${page}`);
  const cached = await cache.match(cacheKey);
  if (cached) {
    return new Response(cached.body, {
      status: 200,
      headers: { ...jsonHeaders, "Cache-Control": `public, max-age=${WBW_CACHE_SECONDS}`, "X-Sukun-Cache": "HIT" }
    });
  }

  const clientIp = request.headers.get("CF-Connecting-IP") || "127.0.0.1";
  if (!checkBurstRateLimit(clientIp)) {
    return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait a moment." }), { status: 429, headers: jsonHeaders });
  }

  const payload = await fetchWbwUpstream(env, buildWbwQuery(kind, num, page));
  if (!payload || payload.verses.length === 0) {
    return new Response(JSON.stringify({ error: "Word-by-word data unavailable" }), { status: 502, headers: jsonHeaders });
  }
  const body = JSON.stringify(payload);
  const toCache = new Response(body, {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": `public, s-maxage=${WBW_CACHE_SECONDS}` }
  });
  if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(cacheKey, toCache));
  else await cache.put(cacheKey, toCache);
  return new Response(body, {
    status: 200,
    headers: { ...jsonHeaders, "Cache-Control": `public, max-age=${WBW_CACHE_SECONDS}`, "X-Sukun-Cache": "MISS" }
  });
}

// Allowed hadith-api paths for the /api/hadith/ proxy (see fetchHadithJson in assets/js/main.js)
const HADITH_PROXY_PATH_REGEX = /^[a-z]{3}-[a-z0-9]+\/(sections\/)?\d+\.json$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const allowedOrigin = getAllowedOrigin(request, env);

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": allowedOrigin,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Turnstile-Token"
        }
      });
    }

    // 0. Word-by-Word Proxy (Quran Foundation / Quran.com), 7-day edge cache
    if (url.pathname.startsWith("/api/wbw/")) {
      return handleWbwRequest(request, env, url, allowedOrigin, ctx);
    }

    // 1. Hadith Reverse Proxy with 30-Day Edge Cache
    if (url.pathname.startsWith("/api/hadith/")) {
      const pathSuffix = url.pathname.replace("/api/hadith/", "");
      // Locked-down proxy: GET only, and only hadith-api edition files such as
      // "ara-bukhari/sections/12.json" or "eng-muslim/123.json". Everything else is a 404.
      if (request.method !== "GET" || !HADITH_PROXY_PATH_REGEX.test(pathSuffix)) {
        return new Response(JSON.stringify({ error: "Not Found" }), {
          status: 404,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": allowedOrigin
          }
        });
      }
      const targetUrl = `https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/${pathSuffix}`;
      let cacheResponse;
      try {
        // Cache only successful answers for 30 days; never keep upstream errors at the edge.
        cacheResponse = await fetch(targetUrl, {
          headers: { "User-Agent": "Sukun-App" },
          cf: { cacheTtlByStatus: { "200-299": 2592000, "404": 60, "500-599": 0 }, cacheEverything: true }
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: "Hadith data unavailable" }), {
          status: 502,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": allowedOrigin,
            "Cache-Control": "no-store"
          }
        });
      }
      return new Response(cacheResponse.body, {
        status: cacheResponse.status,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": allowedOrigin,
          "Cache-Control": cacheResponse.ok ? "public, max-age=2592000, s-maxage=2592000" : "no-store"
        }
      });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method Not Allowed" }), { status: 405 });
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "127.0.0.1";

    // 2. Burst Rate Limit Check
    if (!checkBurstRateLimit(clientIp)) {
      return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait a moment." }), {
        status: 429,
        headers: { "Access-Control-Allow-Origin": allowedOrigin }
      });
    }

    // 3. Request Size Cap (Strict 10 KB Check: declared length first, then counted bytes on the stream)
    const tooLarge = () => new Response(JSON.stringify({ error: "Payload exceeds 10KB cap" }), {
      status: 413,
      headers: { "Access-Control-Allow-Origin": allowedOrigin }
    });
    const declaredLength = Number(request.headers.get("Content-Length"));
    if (declaredLength > 10240) return tooLarge();
    let rawBody = "";
    if (request.body) {
      const reader = request.body.getReader();
      const decoder = new TextDecoder();
      let bytes = 0;
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > 10240) {
            try { await reader.cancel(); } catch (e) {}
            return tooLarge();
          }
          rawBody += decoder.decode(value, { stream: true });
        }
        rawBody += decoder.decode();
      } catch (e) {
        return new Response(JSON.stringify({ error: "Invalid JSON format" }), {
          status: 400,
          headers: { "Access-Control-Allow-Origin": allowedOrigin }
        });
      }
    }

    let parsedBody;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON format" }), {
        status: 400,
        headers: { "Access-Control-Allow-Origin": allowedOrigin }
      });
    }
    // The body must be a plain object with a non-empty "message" string (bounded by the 10 KB cap above).
    if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody) ||
        typeof parsedBody.message !== "string" || !parsedBody.message.trim()) {
      return new Response(JSON.stringify({ error: "Please send a message." }), {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": allowedOrigin }
      });
    }

    // 4. Session & Turnstile Authentication
    const sessionSecret = env.SESSION_SECRET;
    if (!sessionSecret) {
      return new Response(JSON.stringify({ error: "Server configuration missing SESSION_SECRET" }), {
        status: 500,
        headers: { "Access-Control-Allow-Origin": allowedOrigin }
      });
    }

    let authHeader = request.headers.get("Authorization") || "";
    let isSessionValid = false;
    if (authHeader.startsWith("Bearer ")) {
      isSessionValid = await verifySessionToken(authHeader.slice(7), sessionSecret);
    }

    // If no valid session, verify Turnstile token
    let newSessionToken = null;
    if (!isSessionValid) {
      const turnstileSecret = env.TURNSTILE_SECRET_KEY;
      if (!turnstileSecret) {
        return new Response(JSON.stringify({ error: "Server configuration missing TURNSTILE_SECRET_KEY" }), {
          status: 500,
          headers: { "Access-Control-Allow-Origin": allowedOrigin }
        });
      }

      const turnstileToken = request.headers.get("X-Turnstile-Token") || parsedBody.turnstileToken;
      if (turnstileToken) {
        const isLocalDev = env && (env.ENVIRONMENT === "development" || env.LOCAL_DEV === "true");
        if (turnstileToken === "1x00000000000000000000AA" && isLocalDev && (allowedOrigin.startsWith("http://localhost:") || allowedOrigin.startsWith("http://127.0.0.1:"))) {
          isSessionValid = true;
          newSessionToken = await createSessionToken(sessionSecret);
        } else {
          let turnstileOutcome;
          try {
            const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: `secret=${encodeURIComponent(turnstileSecret)}&response=${encodeURIComponent(turnstileToken)}&remoteip=${encodeURIComponent(clientIp)}`
            });
            turnstileOutcome = await verifyRes.json();
          } catch (e) {
            // Verification service unreachable: "AI unavailable", so the site shows its normal "please try again" message.
            return new Response(JSON.stringify({ reply: "", unavailable: true, sessionToken: null }), {
              status: 200,
              headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": allowedOrigin }
            });
          }
          if (turnstileOutcome && turnstileOutcome.success) {
            isSessionValid = true;
            newSessionToken = await createSessionToken(sessionSecret);
          }
        }
      }
    }

    if (!isSessionValid) {
      return new Response(JSON.stringify({ error: "Turnstile verification required", code: "TURNSTILE_REQUIRED" }), {
        status: 403,
        headers: { "Access-Control-Allow-Origin": allowedOrigin }
      });
    }

    // 5. Build Grounded Prompt with Server-Side Model Lock
    const userMessage = (parsedBody.message || "").trim();
    const providedContext = parsedBody.context || {};
    const allowedReferences = Array.isArray(providedContext.references) ? providedContext.references : [];

    const activeModel = env.GEMINI_MODEL || "gemini-3.7-flash";
    const geminiKeys = Array.from(new Set(
      [env.GEMINI_API_KEY, env.GEMINI_API_KEY_2, env.GEMINI_API_KEY_3]
        .concat(String(env.GEMINI_API_KEYS || "").split(","))
        .map(k => (k || "").trim())
        .filter(Boolean)
    ));
    const groqKey = (env.GROQ_API_KEY || "").trim();
    const nvidiaKey = (env.NVIDIA_API_KEY || "").trim();
    if (!geminiKeys.length && !groqKey && !nvidiaKey) {
      return new Response(JSON.stringify({ error: "Server AI configuration error" }), {
        status: 500,
        headers: { "Access-Control-Allow-Origin": allowedOrigin }
      });
    }

    const systemInstruction = `You are Sukun AI Companion.
RULES:
1. EMPATHY FIRST: If the user expresses profound grief or despair, or says they want to end their life or harm themselves: answer with deep warmth and compassion, stay with their pain, offer the Dua in the CONTEXT as comfort, and gently encourage them to speak right now to a family member, a friend, a doctor, or local emergency services. Do not list phone numbers. Never lecture or judge.
2. STRICT SCRIPTURE QUARANTINE: NEVER recite, fabricate, or quote any Quranic verses or Hadiths from your memory. Only discuss and reflect upon the scripture provided in the CONTEXT.
3. FATWA FORBIDDEN: Do not deliver halal/haram rulings. For fiqh questions, advise consulting a qualified Islamic scholar.
4. TONE: Dignified, gentle, respectful Roman Urdu or English. No informal pet names.
5. NO REFERENCES FROM MEMORY: Never name a Hadith book (Bukhari, Muslim, Tirmidhi, Abu Dawood, Nasai, Ibn Majah or any other), a Hadith number, or a verse number unless it appears in CONTEXT.references. If more evidence would help, say "please verify with a qualified scholar".
6. FORMAT: Plain sentences in 2 short paragraphs at most. No headings, no markdown, and do not end with a colon.`;

    const groundedUserPrompt = `CONTEXT (Verified Scripture): ${JSON.stringify(providedContext)}\n\nUSER QUERY: ${userMessage}\n\nTask: Provide comforting spiritual reflection based STRICTLY on the provided context.`;
    const geminiPayload = {
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: "user", parts: [{ text: groundedUserPrompt }] }],
      generationConfig: { temperature: 0.25, maxOutputTokens: 600 }
    };

    const jsonHeaders = { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": allowedOrigin };
    const geminiModels = Array.from(new Set([activeModel, "gemini-3.5-flash-lite", "gemini-2.5-flash"]));
    let replyText = "";
    let blockReason = null;

    // Try Gemini keys & models with graceful 429/outage failover
    outerGemini:
    for (const model of geminiModels) {
      for (const gKey of geminiKeys) {
        try {
          const gRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${gKey}`,
            { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(geminiPayload) }
          );
          const aiData = await gRes.json().catch(() => null);
          if (!gRes.ok || !aiData || aiData.error) continue;
          const candidate = aiData.candidates?.[0];
          const pBlock = aiData.promptFeedback?.blockReason || (candidate?.finishReason === "SAFETY" ? "SAFETY" : null);
          if (pBlock) {
            blockReason = pBlock;
            break outerGemini;
          }
          const txt = candidate?.content?.parts?.[0]?.text || "";
          if (txt.trim()) {
            replyText = txt;
            break outerGemini;
          }
        } catch (e) {
          // Try next Gemini key/model
        }
      }
    }

    // Optional OpenAI-compatible backup providers (Groq / NVIDIA) if Gemini keys are rate-limited
    if (!replyText && !blockReason) {
      const fallbacks = [];
      if (groqKey) fallbacks.push({ url: "https://api.groq.com/openai/v1/chat/completions", key: groqKey, model: env.GROQ_MODEL || "llama-3.3-70b-versatile" });
      if (nvidiaKey) fallbacks.push({ url: "https://integrate.api.nvidia.com/v1/chat/completions", key: nvidiaKey, model: env.NVIDIA_MODEL || "meta/llama-3.3-70b-instruct" });
      for (const fb of fallbacks) {
        try {
          const fRes = await fetch(fb.url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${fb.key}` },
            body: JSON.stringify({
              model: fb.model,
              messages: [{ role: "system", content: systemInstruction }, { role: "user", content: groundedUserPrompt }],
              temperature: 0.25,
              max_tokens: 600
            })
          });
          const fData = await fRes.json().catch(() => null);
          const fTxt = fData?.choices?.[0]?.message?.content || "";
          if (fRes.ok && fTxt.trim()) {
            replyText = fTxt;
            break;
          }
        } catch (e) {}
      }
    }

    if (!replyText && !blockReason) {
      return new Response(JSON.stringify({ reply: "", unavailable: true, sessionToken: newSessionToken }), { status: 200, headers: jsonHeaders });
    }

    // 6. No crisis card any more (owner decision, 2026-12-09). The system prompt asks the model to answer
    // deep pain with warmth and gentle encouragement to talk to someone. A safety block or an empty reply
    // is "unavailable", so the site shows its normal "please try again" message and a verified local Dua.
    replyText = replyText.replace(/\[CRISIS_TRIGGERED\]/g, "").trim();

    if (!replyText || blockReason) {
      return new Response(JSON.stringify({ reply: "", unavailable: true, blockReason, sessionToken: newSessionToken }), { status: 200, headers: jsonHeaders });
    }

    // 7. Scripture Reference Quarantine & Out-of-Range Scrubbing
    replyText = sanitizeScriptureInReply(replyText, allowedReferences);
    replyText = scrubUnverifiedBookNames(replyText, allowedReferences);

    const responsePayload = {
      reply: replyText,
      blockReason: null,
      sessionToken: newSessionToken
    };

    return new Response(JSON.stringify(responsePayload), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": allowedOrigin
      }
    });
  }
};
