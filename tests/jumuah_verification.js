/**
 * SUKUN — Jumu'ah Checklist Verification (tests/jumuah_verification.js)
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "jumuah.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/jumuah.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/jumuah.js"), "utf8");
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

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/jumuah.js")], { encoding: "utf8" });
check("assets/js/jumuah.js syntax valid", syn.status === 0, syn.stderr);
check("full OG/canonical meta tags on jumuah.html", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("Kahf item cites only the Friday narration (no 3614 / 4323)", !js.includes("3614") && !js.includes("4323") && js.includes("Sahih al-Jami' 6470"));
check("Surah Al-Kahf button links to index.html#read=18:1", html.includes('href="index.html#read=18:1"') && html.includes("Read Surah Al-Kahf"));
check("Ocean Teal, zero gold, no Hindi, no secrets, no new CDN",
  css.includes("#087f8c") &&
  !/#d4af37|#f3cf7a|#c9a227|\bgold\b/i.test(css.replace(/\/\*[\s\S]*?\*\//g, "")) &&
  !/[\u0900-\u097F]/.test(all) &&
  !/AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}/.test(all)
);

// Unit test Friday-reset localStorage logic
const store = {};
const sandbox = {
  window: {},
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); }
  }
};
vm.runInNewContext(js, sandbox);
const api = sandbox.window.SukunJumuah;
const thu = new Date(2026, 11, 10, 14, 0, 0); // Thu 10 Dec 2026
const fri = new Date(2026, 11, 11, 8, 0, 0);  // Fri 11 Dec 2026
const nextFri = new Date(2026, 11, 18, 8, 0, 0); // Fri 18 Dec 2026
const keyThu = api.currentFridayKey(thu);
const keyFri = api.currentFridayKey(fri);
const keyNextFri = api.currentFridayKey(nextFri);
api.saveState({ fridayKey: keyFri, done: { ghusl: true } });
const reloadedSameWeek = api.loadState(new Date(2026, 11, 13, 12, 0, 0));
const reloadedNextFri = api.loadState(nextFri);
check("checklist resets cleanly each Friday",
  keyThu === "2026-12-04" &&
  keyFri === "2026-12-11" &&
  keyNextFri === "2026-12-18" &&
  reloadedSameWeek.done.ghusl === true &&
  !reloadedNextFri.done.ghusl,
  `thu=${keyThu}, fri=${keyFri}, next=${keyNextFri}`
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
        pg.goto(base_url + "jumuah.html", wait_until="networkidle")
        pg.click("#jum-cb-ghusl")
        pg.click("#jum-cb-durood")
        prog = pg.text_content("#jumProgressText")
        pg.reload(wait_until="networkidle")
        persisted = pg.is_checked("#jum-cb-ghusl") and pg.is_checked("#jum-cb-durood")
        kahf_href = pg.get_attribute("#jumKahfBtn", "href")
        overflow = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        pg.click("#jumResetBtn")
        after_reset = pg.text_content("#jumProgressText")
        out[str(w)] = {
            "count": pg.locator(".jum-item").count(),
            "prog": prog,
            "persisted": persisted,
            "kahf": kahf_href,
            "after_reset": after_reset,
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
      check(`at ${w}px renders 8 Jumu'ah items, persists ticks, resets, links index.html#read=18:1 & zero overflow`,
        d && d.count === 8 && d.prog === "2 of 8 completed" && d.persisted && d.kahf === "index.html#read=18:1" && d.after_reset === "0 of 8 completed" && !d.overflow,
        JSON.stringify(d)
      );
    }
    check("zero uncaught page errors", res.errors.length === 0, res.errors.join("; "));
    console.log(`\nALL JUMUAH CHECKS ${failed ? "FAILED" : "PASSED"} — ${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
  });
})();
