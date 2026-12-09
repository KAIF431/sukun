/**
 * SUKUN — Janaza Guide Verification (Static + Playwright 390px & 1440px)
 * Usage: node tests/janaza_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "janaza.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/janaza.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/janaza.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/janaza.js")], { encoding: "utf8" });
check("assets/js/janaza.js syntax valid", syn.status === 0, syn.stderr);
check("full OG/canonical tags on janaza.html", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("notes Hanafi method and ask scholar", html.includes("Hanafi method · Ask your local scholar for details"));
check("includes Muslim 963, Abu Dawood 3213, Bukhari 1284", js.includes("963") && js.includes("3213") && js.includes("1284") && js.includes("3370"));
check("has printable CSS rules", /@media print/.test(css));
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
        pg.goto(base_url + "janaza.html", wait_until="domcontentloaded")
        pg.wait_for_selector(".jan-recite")
        info = pg.evaluate("""() => ({
          recites: document.querySelectorAll('.jan-recite').length,
          cards: document.querySelectorAll('.jan-card').length,
          hasMuslim963: document.body.textContent.includes('Sahih Muslim 963'),
          hasAD3213: document.body.textContent.includes('Sunan Abi Dawood 3213'),
          hasB1284: document.body.textContent.includes('Sahih al-Bukhari 1284'),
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
      check(`at ${w}px renders 5 sections, 8 verified recitations, zero overflow`, info.cards === 5 && info.recites === 8 && info.hasMuslim963 && info.hasAD3213 && info.hasB1284 && !info.overflow, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "JANAZA CHECKS FAILED" : "ALL JANAZA CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
