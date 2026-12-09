/**
 * SUKUN — Ramadan Mode Verification (Unit + Playwright 390px & 1440px E2E)
 * Usage: node tests/ramadan_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "ramadan.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/ramadan.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/ramadan.js"), "utf8");
const mainJs = fs.readFileSync(path.join(root, "assets/js/main.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

for (const f of ["assets/js/ramadan.js", "assets/js/main.js"]) {
  const syn = spawnSync(process.execPath, ["--check", path.join(root, f)], { encoding: "utf8" });
  check(`${f} syntax valid`, syn.status === 0, syn.stderr);
}
check("full OG/canonical tags on ramadan.html", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && /name="twitter:card"/.test(html));
check("home banner helper in main.js", /sukunRamadanBannerText/.test(mainJs) && /Ramadan, day/.test(mainJs) && /Ramadan begins in/.test(mainJs));
check("includes Abu Dawood 2357 & Tirmidhi 3513 references", js.includes("2357") && js.includes("3513"));
check("uses Ocean Teal and Amiri Quran with zero gold", css.includes("#087f8c") && css.includes("Amiri Quran") && !/#d4af37|#f3cf7a|#c9a227|\bgold\b/i.test(css.replace(/\/\*[\s\S]*?\*\//g, "")));
check("no Devanagari Hindi and no secrets", !/[\u0900-\u097F]/.test(all) && !/AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}/.test(all));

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

def make_aladhan_mock(url):
    import re
    m = re.search(r"/calendar(?:ByAddress)?/(\\d{4})/(\\d{1,2})", url)
    y, mo = (int(m.group(1)), int(m.group(2))) if m else (2027, 2)
    days = []
    for d in range(1, 32):
        dd = f"{d:02d}-{mo:02d}-{y}"
        days.append({
            "date": {"gregorian": {"date": dd, "weekday": {"en": "Mon"}}, "hijri": {"day": str(d), "month": {"en": "Ramadan"}, "year": "1448"}},
            "timings": {"Fajr": "05:10 (IST)", "Sunrise": "06:32 (IST)", "Dhuhr": "12:25 (IST)", "Asr": "15:44 (IST)", "Maghrib": "18:18 (IST)", "Isha": "19:35 (IST)"},
            "meta": {"timezone": "Asia/Kolkata"}
        })
    return json.dumps({"code": 200, "data": days})

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)

    # Check Home ribbon outside & during Ramadan
    ctx_h = b.new_context(viewport={"width": 1440, "height": 900})  # the countdown is desktop-only; phones keep the date
    pg_h = ctx_h.new_page()
    pg_h.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base_url) else r.abort())
    pg_h.on("pageerror", lambda e: res["errors"].append("H1:" + str(e)))
    pg_h.goto(base_url + "index.html", wait_until="domcontentloaded")
    pg_h.wait_for_selector(".ribbon-ramadan")
    res["home_normal"] = pg_h.text_content(".ribbon-ramadan")
    # Also test sukunRamadanBannerText inside Ramadan (2027-02-15 is inside Ramadan 1448)
    res["home_in_ramadan"] = pg_h.evaluate("() => sukunRamadanBannerText(new Date(Date.UTC(2027, 1, 15)))")
    ctx_h.close()

    for w in (390, 1440):
        ctx = b.new_context(viewport={"width": w, "height": 844})
        pg = ctx.new_page()
        def handle_route(r):
            u = r.request.url
            if u.startswith(base_url):
                r.continue_()
            elif "api.aladhan.com" in u:
                r.fulfill(status=200, content_type="application/json", body=make_aladhan_mock(u))
            else:
                r.abort()
        pg.route("**/*", handle_route)
        pg.on("pageerror", lambda e: res["errors"].append(f"{w}:" + str(e)))
        pg.goto(base_url + "ramadan.html", wait_until="domcontentloaded")
        pg.wait_for_selector("#ramTableBody tr")
        pg.click('.ram-day-btn[data-day="1"]')
        pg.click('.ram-day-btn[data-day="5"]')
        info = pg.evaluate("""() => ({
          sehri: document.getElementById('ramSehriTime').textContent,
          iftar: document.getElementById('ramIftarTime').textContent,
          countdown: document.getElementById('ramCountdown').textContent,
          tableRows: document.querySelectorAll('#ramTableBody tr').length,
          duas: document.querySelectorAll('.ram-dua-card').length,
          trackerText: document.getElementById('ramTrackerCount').textContent,
          savedDays: JSON.parse(localStorage.getItem('sukun_ramadan_tracker_v1') || '[]'),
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
    check("home ribbon renders Ramadan countdown outside Ramadan", /^Ramadan begins in \d+ day/.test(r.home_normal), r.home_normal);
    check('home banner renders "Ramadan, day N" during Ramadan', /^Ramadan, day \d{1,2}$/.test(r.home_in_ramadan), r.home_in_ramadan);
    for (const w of ["390", "1440"]) {
      const info = r[w];
      check(`at ${w}px renders Sehri/Iftar, 30-day table, 2 verified Duas, zero overflow`, info.sehri.includes("5:10") && info.iftar.includes("6:18") && info.tableRows === 30 && info.duas === 2 && !info.overflow, JSON.stringify(info));
      check(`at ${w}px saves fasting tracker in localStorage`, info.trackerText === "2 / 30 days fasted" && JSON.stringify((info.savedDays && info.savedDays.days) || info.savedDays) === "[1,5]" && info.savedDays.year > 1400, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "RAMADAN CHECKS FAILED" : "ALL RAMADAN CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
