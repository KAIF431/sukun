/**
 * SUKUN — PR 4 Verification Suite
 * 1. Roman Urdu (Matlab) engine: dictionary words, positional ی / ہ / یٰ rules, honorific phrases
 * 2. Service Worker routing: network-first HTML/JS, cache-first scripture JSON, /api/chat never cached
 * 3. closeModal() stops word-by-word audio
 * 4. PWA wiring: manifest, icons, registration with "./" scope
 *
 * Run: node tests/pr4_pwa_verification.js
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const mainJs = fs.readFileSync(path.join(root, "assets/js/main.js"), "utf8");
const swJs = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

let passed = 0;
let failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log(`  PASS  ${name}`); }
  else { failed++; console.log(`  FAIL  ${name}${detail ? `\n        ${detail}` : ""}`); }
}

// ---------------------------------------------------------------------------
// 1. Roman Urdu engine (loaded straight from main.js)
// ---------------------------------------------------------------------------
console.log("\n[SUITE 1] Roman Urdu (Matlab) engine");
const start = mainJs.indexOf("const SukunUrduDictionary");
const end = mainJs.indexOf("// TRANSLATION LANGUAGE SELECTOR CONTROLLER");
if (start < 0 || end < 0) { console.error("Could not find the Roman Urdu engine in main.js"); process.exit(1); }
const engineCode = mainJs.slice(start, end).replace(/\/\/ =+\s*$/, "");
const toRoman = new Function(engineCode + "\nreturn transliterateUrduToHinglish;")();

const wordCases = [
  ["بیان", "bayan"], ["انہوں", "unhon"], ["کہ", "ke"], ["کہتے", "kehte"], ["فرمایا", "farmaya"],
  ["روایت", "riwayat"], ["رسول", "Rasool"], ["نبی", "Nabi"], ["مجھ", "mujh"], ["مجھے", "mujhe"],
  ["ابن", "ibn"], ["ابی", "Abi"], ["جنہیں", "jinhen"],
  // یٰ is a long "a", not "ee"
  ["موسیٰ", "Musa"], ["عیسیٰ", "Isa"], ["یحییٰ", "Yahya"], ["تعالیٰ", "Ta'ala"],
  // Positional rules on words that are NOT in the dictionary
  ["سفیر", "safeer"],      // ی between consonants → ee
  ["حمیدی", "hameedi"],    // final ی → i
  ["نیا", "naya"],         // ی before a vowel letter → y
  ["آیت", "ayat"],         // dictionary keeps "ayat"
  ["شکایت", "shakayat"],   // ی after alif → ya
  ["شہر", "shehr"],        // ہ before a consonant → eh
  ["رہنا", "rehna"],
  ["علقمہ", "alqama"],     // final ہ after a consonant → a; three consonants get a short "a" (not "lqmh"/"alqma")
  ["راہ", "rah"],          // final ہ after alif stays h
  ["وقاص", "waqas"],       // initial و before a consonant → wa
  ["خوابیدہ", "khwabeeda"] // خوا is khwa
];
wordCases.forEach(([urdu, expected]) => {
  const got = toRoman(urdu);
  check(`${urdu} → ${expected}`, got.toLowerCase() === expected.toLowerCase(), `got "${got}"`);
});

const sanad = "ہم سے عبداللہ بن زبیر حمیدی نے بیان کیا، انہوں نے کہا کہ مجھے محمد بن ابراہیم تیمی نے خبر دی، انہوں نے کہا کہ میں نے رسول اللہ ﷺ سے سنا، آپ ﷺ فرما رہے تھے کہ تمام اعمال کا دارومدار نیتوں پر ہے۔";
const sanadOut = toRoman(sanad);
console.log(`        sample: ${sanadOut}`);
["bayan kiya", "unhon ne kaha ke", "mujhe Muhammad bin Ibrahim", "khabar di", "maine Rasoolullah", "farma rahe the", "niyyaton par hai"]
  .forEach(fragment => check(`sanad reads "${fragment}"`, sanadOut.includes(fragment), sanadOut));
check("sanad has no blanket 'ee' artefacts (beean / anhoon / mjhe)", !/beean|anhoon|\bmjhe\b|\bkh\b/.test(sanadOut), sanadOut);

const honorific = toRoman("ابوہریرہ رضی اللہ عنہ سے روایت ہے کہ نبی کریم صلی اللہ علیہ وسلم نے فرمایا");
check("رضی اللہ عنہ → radiyallahu anhu (no stray 'Allah')", honorific.includes("radiyallahu anhu") && !honorific.includes("radiyallahu Allah"), honorific);
check("صلی اللہ علیہ وسلم → sallallahu alayhi wa sallam", honorific.includes("sallallahu alayhi wa sallam"), honorific);
check("Abu Hurairah ... Nabi Kareem", honorific.startsWith("Abu Hurairah") && honorific.includes("Nabi Kareem"), honorific);
check("Arabic-script forms (ي ك ه) are normalised", toRoman("كيا اللّٰه") === "Kya Allah", toRoman("كيا اللّٰه"));
check("empty / non-string input returns empty string", toRoman("") === "" && toRoman(null) === "" && toRoman(5) === "");

// ---------------------------------------------------------------------------
// 2. Service Worker routing (sw.js evaluated with a stub worker scope)
// ---------------------------------------------------------------------------
console.log("\n[SUITE 2] Service Worker routing");
const listeners = {};
const swSelf = {
  location: new URL("https://kaif431.github.io/sukun/sw.js"),
  addEventListener: (type, fn) => { listeners[type] = fn; },
  skipWaiting: () => Promise.resolve(),
  clients: { claim: () => Promise.resolve() }
};
const sandbox = { self: swSelf, URL, Request: function () {}, Response: function () {}, caches: {}, fetch: () => {}, setTimeout, clearTimeout, console };
vm.createContext(sandbox);
vm.runInContext(swJs, sandbox);
const route = swSelf.sukunRouteFor;
check("sw.js exposes sukunRouteFor", typeof route === "function");
check("sw.js registers install / activate / fetch", ["install", "activate", "fetch"].every(t => typeof listeners[t] === "function"));

const W = "https://sukun-gateway.kaifofficial4.workers.dev";
const S = "https://kaif431.github.io/sukun/";
const routeCases = [
  [S, "GET", "navigate", "network-first"],
  [S + "index.html", "GET", "navigate", "network-first"],
  [S + "about.html", "GET", "navigate", "network-first"],
  [S + "privacy.html", "GET", "navigate", "network-first"],
  [S + "assets/js/main.js?v=3.6", "GET", "no-cors", "network-first"],
  [S + "assets/js/surahs.js?v=3.5", "GET", "no-cors", "network-first"],
  [S + "assets/css/style.css?v=3.5", "GET", "no-cors", "stale-while-revalidate"],
  [S + "assets/icons/icon-192.png", "GET", "no-cors", "stale-while-revalidate"],
  [S + "sw.js", "GET", "same-origin", "bypass"],
  ["https://kaif431.github.io/other-repo/index.html", "GET", "navigate", "bypass"],
  [W + "/api/hadith/urd-bukhari/sections/1.json", "GET", "cors", "cache-first"],
  [W + "/api/wbw/chapter/1/1", "GET", "cors", "bypass"],
  [W + "/api/wbw/juz/30/2", "GET", "cors", "bypass"],
  ["http://localhost:8787/api/wbw/chapter/2/1", "GET", "cors", "bypass"],
  ["https://api.alquran.cloud/v1/surah/36/editions/quran-uthmani,ur.jalandhry,en.sahih", "GET", "cors", "cache-first"],
  ["https://api.alquran.cloud/v1/juz/30/quran-uthmani", "GET", "cors", "cache-first"],
  ["https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/eng-muslim/1.json", "GET", "cors", "cache-first"],
  [W + "/api/chat", "POST", "cors", "bypass"],
  [W + "/api/chat", "GET", "cors", "bypass"],
  [W + "/api/chat?x=1", "GET", "cors", "bypass"],
  [S + "api/chat", "GET", "cors", "bypass"],
  ["http://localhost:8787/api/chat", "GET", "cors", "bypass"],
  ["https://audio.qurancdn.com/wbw/001_001_001.mp3", "GET", "no-cors", "bypass"],
  ["https://challenges.cloudflare.com/turnstile/v0/api.js", "GET", "no-cors", "bypass"]
];
routeCases.forEach(([url, method, mode, expected]) => {
  const got = route(url, method, mode, S);
  check(`${method} ${url.replace(W, "<worker>").replace(S, "/sukun/")} → ${expected}`, got === expected, `got "${got}"`);
});
check("scope defaults to the sw.js folder (/sukun/)", route(S + "index.html", "GET", "navigate") === "network-first" && route("https://kaif431.github.io/index.html", "GET", "navigate") === "bypass");
check("/api/chat is never passed to caches in sw.js source", !/caches[\s\S]{0,80}api\/chat/.test(swJs));

// ---------------------------------------------------------------------------
// 3. closeModal() stops word-by-word audio
// ---------------------------------------------------------------------------
console.log("\n[SUITE 3] closeModal()");
const closeModalSrc = (mainJs.match(/function closeModal\(\) \{[\s\S]*?\n\}/) || [""])[0];
check("closeModal() found", !!closeModalSrc);
check("closeModal() pauses wbwAudioObj", /wbwAudioObj\.pause\(\)/.test(closeModalSrc));
check("closeModal() clears wbwAudioObj", /wbwAudioObj = null/.test(closeModalSrc));

// ---------------------------------------------------------------------------
// 4. PWA wiring
// ---------------------------------------------------------------------------
console.log("\n[SUITE 4] PWA wiring");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
check("index.html links manifest.webmanifest", /<link rel="manifest" href="manifest.webmanifest">/.test(indexHtml));
check("index.html sets theme-color", /<meta name="theme-color"/.test(indexHtml));
check("manifest start_url and scope are relative (→ /sukun/)", manifest.start_url === "./" && manifest.scope === "./");
check("manifest display is standalone", manifest.display === "standalone");
["192x192", "512x512"].forEach(size => {
  const icon = manifest.icons.find(i => i.sizes === size && i.purpose === "any");
  const file = icon && path.join(root, icon.src.split("?")[0]);
  check(`manifest has a ${size} PNG icon on disk`, !!icon && fs.existsSync(file) && fs.readFileSync(file).slice(1, 4).toString() === "PNG");
});
check("main.js registers sw.js with scope './'", /serviceWorker\.register\("sw\.js", \{ scope: "\.\/" \}\)/.test(mainJs));
check("index.html cache-busts main.js (?v=)", /assets\/js\/main\.js\?v=\d/.test(indexHtml));
const shellFiles = (swJs.match(/const SHELL_FILES = \[([\s\S]*?)\];/) || [, ""])[1].match(/"([^"]+)"/g).map(s => s.slice(1, -1));
check("every pre-cached shell file exists", shellFiles.every(f => f === "./" || fs.existsSync(path.join(root, f.split("?")[0]))), shellFiles.join(", "));

console.log(`\n${failed === 0 ? "ALL PR 4 CHECKS PASSED" : "PR 4 CHECKS FAILED"} — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
