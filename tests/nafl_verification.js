/**
 * SUKUN — Nafl, Tarawih & Eid Guide Verification (tests/nafl_verification.js)
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "nafl.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/nafl.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/nafl.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0;
let failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/nafl.js")], { encoding: "utf8" });
check("assets/js/nafl.js syntax valid", syn.status === 0, syn.stderr);
check("full OG/canonical meta tags on nafl.html", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("Hanafi method only, no other-school alternatives, Eid basis Abu Dawood 1153", html.includes("Hanafi") && !/other schools/i.test(html + js) && !js.includes("1149") && js.includes("Abi Dawood 1153") && js.includes("Muslim 720"));
check("reuses Istikhara Dua (Bukhari 1166) dynamically from duas-data.js without retyping Arabic",
  html.includes("duas-data.js") && js.includes('reuseDuaId: "dua-guidance"') && !/[\u0600-\u06FF]/.test(js)
);
check("Ocean Teal, zero gold, no Hindi, no secrets",
  css.includes("#087f8c") &&
  !/#d4af37|#f3cf7a|#c9a227|\bgold\b/i.test(css.replace(/\/\*[\s\S]*?\*\//g, "")) &&
  !/[\u0900-\u097F]/.test(all) &&
  !/AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}/.test(all)
);

const MIME = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json; charset=utf-8" };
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
  const py = `
import json, sys
from playwright.sync_api import sync_playwright
base_url = sys.argv[1]
out = {"errors": []}
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    for w in (390, 1440):
        ctx = b.new_context(viewport={"width": w, "height": 900})
        pg = ctx.new_page()
        pg.on("pageerror", lambda err: out["errors"].append(str(err)))
        pg.goto(base_url + "nafl.html", wait_until="networkidle")
        text = pg.text_content("#naflList")
        istikhara_ar = pg.text_content("#istikharaDuaBox .nafl-ar")
        expected_ar = pg.evaluate("() => (window.SukunOccasionDuas||[]).flatMap(g=>g.duas||[]).find(d=>d.id==='dua-guidance')?.arabic || ''")
        overflow = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        out[str(w)] = {
            "cards": pg.locator(".nafl-card").count(),
            "has_all": all(k in text for k in ["Tahajjud", "Duha & Ishraq", "Salatul Istikhara", "Tarawih", "Eid Prayer"]),
            "exact_dua": bool(expected_ar) and istikhara_ar == expected_ar,
            "overflow": overflow
        }
        ctx.close()
    b.close()
print(json.dumps(out))
`;
  execFile("python", ["-c", py, baseUrl], { maxBuffer: 2 * 1024 * 1024 }, (err, stdout, stderr) => {
    server.close();
    if (err) { console.error(stderr || err.message); process.exit(1); }
    const res = JSON.parse(stdout.trim());
    for (const w of ["390", "1440"]) {
      const d = res[w];
      check(`at ${w}px renders all 5 prayers, exact Bukhari 1166 Dua & zero overflow`,
        d && d.cards === 5 && d.has_all && d.exact_dua && !d.overflow,
        JSON.stringify(d)
      );
    }
    check("zero uncaught page errors", res.errors.length === 0, res.errors.join("; "));
    console.log(`\nALL NAFL CHECKS ${failed ? "FAILED" : "PASSED"} — ${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
  });
})();
