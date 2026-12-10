/**
 * Live Production Verification Test for https://kaif431.github.io/sukun/
 *
 * Matches the cleaned UI (Dec 2026):
 * - No permanent helpline line under the search box (removed on purpose).
 * - No crisis card and no helpline list (removed on purpose, 2026-12-09); greetings get a local welcome.
 * - Turnstile runs in invisible mode (set in the Cloudflare dashboard), so the
 *   HTML must NOT carry data-size="invisible" (not a valid data-size value).
 *
 * Run: node tests/test_live_production_site.js   (exit code 1 if any check fails)
 */

const SITE = "https://kaif431.github.io/sukun/";
const WORKER = "https://sukun-gateway.kaifofficial4.workers.dev";
const ORIGIN = "https://kaif431.github.io";

const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? "  (" + detail + ")" : ""}`);
}

async function verifyLiveProduction() {
  console.log("================================================================================");
  console.log("LIVE PRODUCTION VERIFICATION: " + SITE);
  console.log("================================================================================");

  // 1. Live HTML
  console.log("\n[CHECK 1] Live HTML (index.html):");
  const siteRes = await fetch(SITE + "?cache_bust=" + Date.now(), { cache: "no-store" });
  const siteHtml = await siteRes.text();
  check("index.html returns HTTP 200", siteRes.status === 200, `HTTP ${siteRes.status}`);
  // Batch 19: main.js loads Turnstile on first use of search, not with the page.
  const mainJs = await (await fetch(SITE + "assets/js/main.js?cache_bust=" + Date.now(), { cache: "no-store" })).text();
  check("Turnstile script is loaded on first search use", mainJs.includes("challenges.cloudflare.com/turnstile/v0/api.js"));
  check("Turnstile site key is present", siteHtml.includes("0x4AAAAAAF7VYPGNCj2rvvdN"));
  check("No invalid data-size=\"invisible\" attribute", !siteHtml.includes('data-size="invisible"'));
  check("Old permanent helpline line under search is gone", !siteHtml.includes("Pareshan hain?"));
  check("Old Hinglish privacy line is gone", !siteHtml.includes("AI sawal Google AI ko bheja jata hai"));
  check("AI disclaimer note is inside the AI chat card", /class="ai-disclaimer-note"/.test(siteHtml) && siteHtml.includes("not a fatwa"));
  check("Footer links to the Privacy page (Gemini use is explained there and on About)", siteHtml.includes("privacy.html"));

  // 2. Live main.js
  console.log("\n[CHECK 2] Live main.js:");
  const jsRes = await fetch(SITE + "assets/js/main.js?cache_bust=" + Date.now(), { cache: "no-store" });
  const jsCode = await jsRes.text();
  check("Worker endpoint is configured", jsCode.includes(WORKER));
  check("No crisis card or helpline list in main.js", !/getCrisisHelpCardHtml|crisis-support-card|14416|1800-599-0019/.test(jsCode));
  check("Greetings get a local welcome", jsCode.includes("function isGreeting(") && jsCode.includes("sk-welcome"));
  check("Hadith requests go through the Worker proxy", jsCode.includes("/api/hadith/") && jsCode.includes("fetchHadithJson("));

  // 3. Greetings never reach the AI
  console.log("\n[CHECK 3] Greetings are answered on the device:");
  const greetMatch = jsCode.match(/const GREETING_REGEX = (\/.*\/iu);/);
  check("GREETING_REGEX found in main.js", !!greetMatch);
  if (greetMatch) {
    const GREETING_REGEX = eval(greetMatch[1]);
    check('"Hii" is a greeting', GREETING_REGEX.test("Hii"));
    check('"surah yaseen" is not a greeting', !GREETING_REGEX.test("surah yaseen"));
  }

  // 4. Worker origin lock
  console.log("\n[CHECK 4] Live Worker Origin Security:");
  const workerRes = await fetch(WORKER + "/api/chat", {
    method: "POST",
    headers: { "Origin": ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ message: "safar ki dua" })
  });
  const allowOrigin = workerRes.headers.get("Access-Control-Allow-Origin");
  let code = "";
  try { code = (await workerRes.json()).code; } catch (e) {}
  check("Chat without Turnstile token is rejected (403)", workerRes.status === 403, `HTTP ${workerRes.status}, code ${code}`);
  check("CORS is locked to " + ORIGIN, allowOrigin === ORIGIN, `got ${allowOrigin}`);

  // 5. Worker Hadith proxy lock-down (needs the updated worker.js deployed with `wrangler deploy`)
  console.log("\n[CHECK 5] Live Worker Hadith Proxy:");
  const okRes = await fetch(WORKER + "/api/hadith/eng-bukhari/1.json", { headers: { "Origin": ORIGIN } });
  check("Allowed hadith path returns 200", okRes.status === 200, `HTTP ${okRes.status}`);
  const badRes = await fetch(WORKER + "/api/hadith/info.json", { headers: { "Origin": ORIGIN } });
  check("Non-whitelisted path is blocked (404)", badRes.status === 404, `HTTP ${badRes.status}`);

  // 6. Worker Word-by-Word proxy (needs PR 3 worker.js deployed with `wrangler deploy`)
  console.log("\n[CHECK 6] Live Worker Word-by-Word Proxy:");
  const wbwRes = await fetch(WORKER + "/api/wbw/chapter/1/1", { headers: { "Origin": ORIGIN } });
  let wbwBody = null;
  try { wbwBody = await wbwRes.json(); } catch (e) {}
  const firstWord = wbwBody && wbwBody.verses && wbwBody.verses[0] && wbwBody.verses[0].words && wbwBody.verses[0].words[0];
  check("Al-Fatihah word-by-word returns 7 Ayahs", wbwRes.status === 200 && wbwBody && wbwBody.verses.length === 7, `HTTP ${wbwRes.status}`);
  check("Words carry Arabic, Urdu meaning and audio path", !!(firstWord && firstWord.text_uthmani && firstWord.translation && /^wbw\//.test(firstWord.audio_url || "")), firstWord ? JSON.stringify(firstWord).slice(0, 120) : "no words");
  const wbwBad = await fetch(WORKER + "/api/wbw/chapter/115/1", { headers: { "Origin": ORIGIN } });
  check("Out-of-range Surah is blocked (404)", wbwBad.status === 404, `HTTP ${wbwBad.status}`);

  const failed = results.filter(r => !r.pass).length;
  console.log("================================================================================");
  console.log(`${results.length - failed}/${results.length} checks passed`);
  console.log("================================================================================");
  process.exitCode = failed ? 1 : 0;
}

verifyLiveProduction().catch(err => {
  console.error("Live verification crashed:", err);
  process.exitCode = 1;
});
