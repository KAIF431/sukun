/**
 * SUKUN — Zakat Calculator Verification (Unit + Playwright 390px & 1440px E2E)
 * Usage: node tests/zakat_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "zakat.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/zakat.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/zakat.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/zakat.js")], { encoding: "utf8" });
check("assets/js/zakat.js syntax valid", syn.status === 0, syn.stderr);

// Unit checks on SukunZakat calculation math
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(js, ctx);
const Z = ctx.window.SukunZakat;

const rAbove = Z.calculateZakat({
  nisab: "silver",
  cash: 50000,
  goldGrams: 10,
  goldPrice: 7000,
  silverGrams: 100,
  silverPrice: 100,
  stock: 20000,
  owed: 5000,
  debts: 15000
});
// Gross = 50000 + 70000 + 10000 + 20000 + 5000 = 155000; Net = 140000; Silver Nisab = 61236; 2.5% = 3500
check("silver Nisab above threshold calculates 2.5% accurately", rAbove.net === 140000 && rAbove.nisabThreshold === 61236 && rAbove.aboveNisab && rAbove.zakatDue === 3500, JSON.stringify(rAbove));

const rBelow = Z.calculateZakat({ nisab: "gold", cash: 100000, goldPrice: 7000 });
// Gold Nisab = 87.48 * 7000 = 612360 > 100000
check("below gold Nisab owes 0 Zakat", !rBelow.aboveNisab && rBelow.zakatDue === 0, JSON.stringify(rBelow));

check("full OG/meta tags on zakat.html", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("scholar disclaimer and Hanafi Nisab note present", html.includes("This is a guide; ask a scholar for your case") && html.includes("Hanafi method"));
check("no gold colors in CSS, no Devanagari Hindi, no secrets", !/#d4af37|#f3cf7a|#c9a227/i.test(css) && !/[\u0900-\u097F]/.test(all) && !/AIza[0-9A-Za-z_-]{20,}/.test(all));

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
        ext_reqs = []
        def route_handler(r):
            u = r.request.url
            if u.startswith(base_url): r.continue_()
            else:
                if "fonts.g" not in u: ext_reqs.append(u)
                r.abort()
        pg.route("**/*", route_handler)
        pg.on("pageerror", lambda e: res["errors"].append(f"{w}:{e}"))
        pg.goto(base_url + "zakat.html", wait_until="domcontentloaded")
        pg.fill("#zk-cash", "100000")
        pg.fill("#zk-silverPrice", "100")
        info = pg.evaluate("""() => ({
          net: document.getElementById('zkOutNet').textContent,
          due: document.getElementById('zkOutDue').textContent,
          saved: JSON.parse(localStorage.getItem('sukun_zakat_v1') || '{}').cash,
          overflow: document.documentElement.scrollWidth > window.innerWidth
        })""")
        info["ext_reqs"] = ext_reqs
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
      check(`at ${w}px calculates INR Zakat, saves localStorage, zero external sends, zero overflow`, info.due.includes("2,500.00") && info.saved === "100000" && info.ext_reqs.length === 0 && !info.overflow, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "ZAKAT CHECKS FAILED" : "ALL ZAKAT CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
