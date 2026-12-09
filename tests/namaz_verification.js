/**
 * SUKUN — How to Pray Salah (namaz.html) Verification
 * Usage: node tests/namaz_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "namaz.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/namaz.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/namaz.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0;
let failed = 0;
function check(name, ok, detail) {
  if (ok) {
    passed++;
    console.log("PASS ", name);
  } else {
    failed++;
    console.log("FAIL ", name, detail ? "-> " + detail : "");
  }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/namaz.js")], { encoding: "utf8" });
check("assets/js/namaz.js syntax valid", syn.status === 0, syn.stderr);
check("full OG and canonical meta tags present", /property="og:title"/.test(html) && /property="og:description"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("notes Hanafi method and scholar advice", html.includes("Hanafi method") && html.includes("Ask your local scholar for details"));
check("uses Ocean Teal and Amiri Quran with zero gold", css.includes("#087f8c") && css.includes("Amiri Quran") && !/#d4af37|#f3cf7a|#c9a227|\bgold\b/i.test(css.replace(/\/\*[\s\S]*?\*\//g, "")));
check("respects prefers-reduced-motion", /prefers-reduced-motion:\s*reduce/.test(css));
check("no Devanagari Hindi and no secrets", !/[\u0900-\u097F]/.test(all) && !/AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}/.test(all));

const MIME = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".webmanifest": "application/manifest+json; charset=utf-8" };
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
        page = ctx.new_page()
        page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base_url) else r.abort())
        page.on("pageerror", lambda e: res["errors"].append(f"{w}:{e}"))
        page.add_init_script("""
          Object.defineProperty(window, 'speechSynthesis', {
            configurable: true,
            value: {
              getVoices: () => [{ lang: 'ar-SA', name: 'MockArabic' }],
              speak: (u) => { window.__spoken = u.text; if (u.onend) u.onend(); },
              cancel: () => {},
              addEventListener: () => {}
            }
          });
          window.SpeechSynthesisUtterance = function(t){ this.text = t; };
        """)
        page.goto(base_url + "namaz.html", wait_until="domcontentloaded")
        page.wait_for_selector(".namaz-step")
        info = page.evaluate("""() => ({
          steps: document.querySelectorAll('.namaz-step').length,
          svgs: document.querySelectorAll('.namaz-posture svg').length,
          refs: document.querySelectorAll('.namaz-ref').length,
          rows: document.querySelectorAll('#namazRakatBody tr').length,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          wideEls: Array.from(document.querySelectorAll('*')).filter(el => el.getBoundingClientRect().right > window.innerWidth + 1).slice(0, 6).map(el => el.tagName + '.' + el.className + ':' + Math.round(el.getBoundingClientRect().right)),
          hasAlFatiha: document.body.textContent.includes('Surah Al-Fatihah 1:1-7'),
          hasDurood: document.body.textContent.includes('Sahih al-Bukhari 3370')
        })""")
        page.click(".namaz-listen-btn")
        info["spoken"] = page.evaluate("() => Boolean(window.__spoken)")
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
      check(`at ${w}px renders 10 steps, 10 SVGs, 5 prayer rakats, zero overflow`, info.steps === 10 && info.svgs === 10 && info.rows === 5 && !info.overflow, JSON.stringify(info));
      check(`at ${w}px includes verified references & Arabic audio trigger`, info.hasAlFatiha && info.hasDurood && info.refs >= 12 && info.spoken, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "NAMAZ CHECKS FAILED" : "ALL NAMAZ CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
