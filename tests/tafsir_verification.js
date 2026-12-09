/**
 * SUKUN — On-Demand Ayah Tafsir Verification (Static + Playwright 390px E2E)
 * Usage: node tests/tafsir_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(root, "assets/css/tafsir.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/tafsir.js"), "utf8");
const mainJs = fs.readFileSync(path.join(root, "assets/js/main.js"), "utf8");
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

for (const f of ["assets/js/tafsir.js", "assets/js/main.js"]) {
  const syn = spawnSync(process.execPath, ["--check", path.join(root, f)], { encoding: "utf8" });
  check(`${f} syntax valid`, syn.status === 0, syn.stderr);
}
check("tafsir.js is NOT loaded in index.html up front", !/tafsir\.js/.test(indexHtml));
check("all 3 Ayah card renderers include Tafsir button", (mainJs.match(/ayahTafsirButtonHtml\(/g) || []).length >= 4);
check("uses spa5k/tafsir_api MIT source URL", js.includes("https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.2.3/tafsir/") && js.includes("en-tafisr-ibn-kathir") && js.includes("ur-tafseer-ibn-e-kaseer") && js.includes("MIT"));
check("no gold colors in tafsir CSS, no Hindi, no secrets", !/#d4af37|#f3cf7a|#c9a227/i.test(css) && !/[\u0900-\u097F]/.test(css + js) && !/AIza[0-9A-Za-z_-]{20,}/.test(js));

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
    ctx = b.new_context(viewport={"width": 390, "height": 844}, service_workers="block")  # page.route cannot see SW fetches
    pg = ctx.new_page()
    reqs = []
    pg.on("request", lambda r: reqs.append(r.url))
    pg.on("pageerror", lambda e: res["errors"].append(str(e)))
    fail_mode = {"fail": False}
    def route_handler(r):
        u = r.request.url
        if u.startswith(base_url): r.continue_()
        elif "tafsir_api" in u:
            if fail_mode["fail"]:
                r.abort()
            elif "ur-tafseer" in u:
                r.fulfill(status=200, content_type="application/json", body=json.dumps({"text": "تفسیر ابن کثیر اردو نمونہ", "surah": 36, "ayah": 1}))
            else:
                r.fulfill(status=200, content_type="application/json", body=json.dumps({"text": "Tafsir Ibn Kathir English sample commentary.", "surah": 36, "ayah": 1}))
        else:
            r.abort()
    pg.route("**/*", route_handler)
    pg.goto(base_url + "index.html", wait_until="domcontentloaded")
    res["not_loaded_init"] = not any("tafsir.js" in u for u in reqs)

    # Open static Surah Yaseen in Quran modal and tap Tafsir
    pg.evaluate("() => openModal('surah-yaseen')")
    pg.wait_for_selector('.ayah-tafsir-btn')
    pg.click('.ayah-tafsir-btn')
    pg.wait_for_selector('#skTafsirModal:not([hidden])')
    pg.wait_for_function("() => document.getElementById('skTafsirBody').textContent.includes('Tafsir Ibn Kathir English sample')")
    res["loaded_on_tap"] = sum(1 for u in reqs if "tafsir.js" in u) == 1
    res["en_source"] = pg.text_content("#skTafsirFoot")
    res["overflow_390"] = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")

    # Switch to Urdu tab
    pg.click('[data-tafsir-lang="ur"]')
    pg.wait_for_function("() => document.getElementById('skTafsirBody').textContent.includes('تفسیر ابن کثیر')")
    res["ur_loaded"] = True
    res["ur_rtl"] = pg.evaluate("() => document.getElementById('skTafsirBody').classList.contains('is-urdu')")

    # Test error handling cleanly for uncached Ayah when network aborts
    fail_mode["fail"] = True
    pg.click(".sk-tafsir-close")
    pg.click('.ayah-tafsir-btn[data-tafsir-ayah="36:2"]')
    pg.wait_for_selector(".sk-tafsir-retry")
    res["error_handled"] = pg.text_content(".sk-tafsir-status")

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
    check("tafsir.js is NOT loaded on initial page load", r.not_loaded_init === true);
    check("tafsir.js loads on demand when Tafsir button is tapped", r.loaded_on_tap === true);
    check("renders English Ibn Kathir with source name & zero overflow at 390px", r.en_source.includes("spa5k/tafsir_api") && !r.overflow_390);
    check("loads Urdu Tafsir with RTL class when Urdu tab tapped", r.ur_loaded && r.ur_rtl);
    check("shows friendly retry message on network/offline error", /offline|Could not load Tafsir/i.test(r.error_handled), r.error_handled);
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "TAFSIR CHECKS FAILED" : "ALL TAFSIR CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
