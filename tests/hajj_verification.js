/**
 * SUKUN — Hajj & Umrah Guide Verification (Unit + Playwright 390px & 1440px)
 * Usage: node tests/hajj_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "hajj.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/hajj.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/hajj.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/hajj.js")], { encoding: "utf8" });
check("assets/js/hajj.js syntax valid", syn.status === 0, syn.stderr);
check("full OG/canonical tags on hajj.html", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("attributes Hanafi method & ask scholar", html.includes("Hanafi method") && html.includes("Ask your local scholar for details"));
check("includes Bukhari 1549 & Tirmidhi 3585 references", js.includes("1549") && js.includes("3585") && js.includes("2:158") && js.includes("2:201"));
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
        pg.goto(base_url + "hajj.html", wait_until="domcontentloaded")
        pg.wait_for_selector(".hajj-card")
        umrah_cnt = pg.evaluate("() => document.querySelectorAll('.hajj-card').length")
        pg.click(".hajj-check-btn")
        umrah_prog = pg.text_content("#hajjProgressText")
        pg.click('.hajj-tab[data-tab="hajj"]')
        hajj_cnt = pg.evaluate("() => document.querySelectorAll('.hajj-card').length")
        overflow = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        saved = pg.evaluate("() => JSON.parse(localStorage.getItem('sukun_hajj_checklist_v1') || '[]')")
        res[str(w)] = {"umrah": umrah_cnt, "umrahProg": umrah_prog, "hajj": hajj_cnt, "overflow": overflow, "saved": saved}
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
      check(`at ${w}px renders 5 Umrah steps, 6 Hajj days (8-13), checklist persisted, zero overflow`, info.umrah === 5 && info.hajj === 6 && info.umrahProg === "1 / 5 steps ticked" && info.saved.includes("umrah-ihram") && !info.overflow, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "HAJJ CHECKS FAILED" : "ALL HAJJ CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
