/**
 * SUKUN — Kids Corner Verification (Unit + Playwright 390px & 1440px)
 * Usage: node tests/kids_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "kids.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/kids.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/kids.js"), "utf8");
const duasData = fs.readFileSync(path.join(root, "assets/js/duas-data.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/kids.js")], { encoding: "utf8" });
check("assets/js/kids.js syntax valid", syn.status === 0, syn.stderr);

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(duasData, ctx);
vm.runInContext(js, ctx);
const K = ctx.window.SukunKids;
const validIds = new Set(ctx.window.SukunOccasionDuas.flatMap(g => g.duas.map(d => d.id)));
const missingDuas = K.KID_DUA_IDS.filter(id => !validIds.has(id));

check("28 Arabic letters & 6 Kalimas defined", K.LETTERS.length === 28 && K.KALIMAS.length === 6);
check("all 8 kid Duas reuse existing duas-data.js IDs", K.KID_DUA_IDS.length === 8 && missingDuas.length === 0, JSON.stringify(missingDuas));
check("marks 6 Kalimas as traditional South Asian compilation", html.includes("traditional South Asian compilation") && js.includes("Traditional South Asian compilation"));
check("6 short Surahs link to reader rather than copying Surah text", K.SHORT_SURAHS.length === 6 && !js.includes("قُلْ هُوَ اللَّهُ"));
check("full OG/canonical tags & Hanafi scholar note", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && html.includes("Hanafi method · Ask your local scholar for details"));
check("no gold, no Devanagari Hindi, no secrets", !/#d4af37|#f3cf7a|#c9a227/i.test(css) && !/[\u0900-\u097F]/.test(all) && !/AIza[0-9A-Za-z_-]{20,}/.test(all));

const MIME = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json; charset=utf-8" };
function startServer() {
  return new Promise(resolve => {
    const s = http.createServer((req, res) => {
      const clean = (req.url || "/").split("?")[0].replace(/^\/+/, "") || "index.html";
      const fp = path.resolve(root, clean);
      if (!fp.startsWith(root) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" });
      fs.createReadStream(fp).pipe(res);
    });
    s.listen(0, "127.0.0.1", () => resolve(s));
  });
}

(async () => {
  const server = await startServer();
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;
  const pyScript = `
import json, sys
from playwright.sync_api import sync_playwright
base_url = sys.argv[1]
res = {"errors": []}
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    for w in (390, 1440):
        ctx = b.new_context(viewport={"width": w, "height": 844})
        pg = ctx.new_page()
        pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base_url) else r.abort())
        pg.on("pageerror", lambda e: res["errors"].append(f"{w}:{e}"))
        pg.add_init_script("""
          Object.defineProperty(window, 'speechSynthesis', {
            configurable: true,
            value: {
              getVoices: () => [{ lang: 'ar-SA', name: 'MockAr' }],
              speak: (u) => { window.__spokenLetter = u.text; if (u.onend) u.onend(); },
              cancel: () => {},
              addEventListener: () => {}
            }
          });
          window.SpeechSynthesisUtterance = function(t){ this.text = t; };
        """)
        pg.goto(base_url + "kids.html", wait_until="domcontentloaded")
        pg.wait_for_selector(".kids-letter-card")
        pg.click(".kids-letter-card")
        info = pg.evaluate("""() => ({
          letters: document.querySelectorAll('.kids-letter-card').length,
          kalimas: document.querySelectorAll('#kidsKalimaGrid .kids-card').length,
          surahs: document.querySelectorAll('.kids-surah-link').length,
          duas: document.querySelectorAll('#kidsDuaGrid .kids-card').length,
          spoken: Boolean(window.__spokenLetter),
          overflow: document.documentElement.scrollWidth > window.innerWidth
        })""")
        res[str(w)] = info
        ctx.close()
    b.close()
print(json.dumps(res))
`;
  try {
    const out = await new Promise((resolve, reject) => {
      execFile("python", ["-c", pyScript, baseUrl], { encoding: "utf8" }, (err, stdout, stderr) => {
        if (err) reject(new Error((stderr || "") + "\n" + err.message));
        else resolve(stdout);
      });
    });
    const r = JSON.parse(out.trim().split("\n").pop());
    for (const w of ["390", "1440"]) {
      const info = r[w];
      check(`at ${w}px renders 28 letters, 6 Kalimas, 6 Surah links, 8 Duas, voice tap & zero overflow`, info.letters === 28 && info.kalimas === 6 && info.surahs === 6 && info.duas === 8 && info.spoken && !info.overflow, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "KIDS CHECKS FAILED" : "ALL KIDS CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
