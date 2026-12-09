/**
 * SUKUN — Quran Word Search Verification (Unit + Playwright 390px E2E)
 * Usage: node tests/qsearch_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(root, "assets/css/quran-search.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/quran-search.js"), "utf8");
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const mainJs = fs.readFileSync(path.join(root, "assets/js/main.js"), "utf8");

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

for (const f of ["assets/js/quran-search.js", "assets/js/main.js"]) {
  const syn = spawnSync(process.execPath, ["--check", path.join(root, f)], { encoding: "utf8" });
  check(`${f} syntax valid`, syn.status === 0, syn.stderr);
}
check("quran-search.js NOT loaded up front in index.html", !/quran-search\.js/.test(indexHtml));
check("drawer has Search in Quran tab", indexHtml.includes("drawerTabQsearch") && mainJs.includes("openQuranWordSearch"));
check("uses alquran.cloud en.sahih & ur.jalandhry and PAGE_SIZE=50", js.includes("api.alquran.cloud/v1/search/") && js.includes("en.sahih") && js.includes("ur.jalandhry") && /PAGE_SIZE\s*=\s*50/.test(js));
check("no gold, no Devanagari Hindi, no secrets", !/#d4af37|#f3cf7a|#c9a227/i.test(css) && !/[\u0900-\u097F]/.test(css + js) && !/AIza[0-9A-Za-z_-]{20,}/.test(js));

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

mock_matches = [
    {"number": i + 1, "text": f"Indeed Allah shows mercy to His servants ({i + 1}).", "surah": {"number": 36, "englishName": "Yaseen"}, "numberInSurah": (i % 80) + 1}
    for i in range(65)
]

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    ctx = b.new_context(viewport={"width": 390, "height": 844}, service_workers="block")
    pg = ctx.new_page()
    reqs = []
    pg.on("request", lambda r: reqs.append(r.url))
    pg.on("pageerror", lambda e: res["errors"].append(str(e)))
    def route_handler(r):
        u = r.request.url
        if u.startswith(base_url): r.continue_()
        elif "api.alquran.cloud/v1/search/" in u:
            r.fulfill(status=200, content_type="application/json", body=json.dumps({"code": 200, "data": {"count": len(mock_matches), "matches": mock_matches}}))
        else:
            r.abort()
    pg.route("**/*", route_handler)
    pg.goto(base_url + "index.html", wait_until="domcontentloaded")
    res["not_loaded_init"] = not any("quran-search.js" in u for u in reqs)

    pg.evaluate("() => openQuranDrawer('qsearch')")
    pg.wait_for_function("() => Boolean(window.SukunQuranSearch)")
    res["loaded_on_tab"] = sum(1 for u in reqs if "quran-search.js" in u) == 1

    pg.fill("#drawerFilterInput", "mercy")
    pg.wait_for_selector(".qs-item")
    info = pg.evaluate("""() => ({
      itemsPage1: document.querySelectorAll('.qs-item').length,
      meta: document.querySelector('.qs-meta').textContent,
      marks: document.querySelectorAll('.qs-mark').length,
      hasPager: Boolean(document.querySelector('.qs-pager')),
      overflow: document.documentElement.scrollWidth > window.innerWidth
    })""")
    pg.click(".qs-pager-btn:not(:disabled)")
    info["itemsPage2"] = pg.evaluate("() => document.querySelectorAll('.qs-item').length")

    # Tapping a result opens the reader modal
    pg.click(".qs-item")
    pg.wait_for_selector("#contentModal.active, #contentModal[style*='flex'], .quran-ayah-card")
    info["openedReader"] = pg.evaluate("() => Boolean(document.querySelector('.quran-ayah-card'))")

    # Check Urdu edition selection
    info["urEd"] = pg.evaluate("() => window.SukunQuranSearch.detectEdition('رحمت')")
    res["info"] = info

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
    check("quran-search.js NOT loaded on initial page load", r.not_loaded_init === true);
    check("quran-search.js lazy-loaded when Search in Quran opened", r.loaded_on_tab === true);
    check("paginates 50 on page 1 and 15 on page 2 with highlights & count", r.info.itemsPage1 === 50 && r.info.itemsPage2 === 15 && r.info.marks >= 50 && r.info.meta.includes("65") && !r.info.overflow, JSON.stringify(r.info));
    check("tapping result opens Quran reader at Ayah", r.info.openedReader === true);
    check("detects ur.jalandhry for Urdu query", r.info.urEd === "ur.jalandhry");
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "QSEARCH CHECKS FAILED" : "ALL QSEARCH CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
