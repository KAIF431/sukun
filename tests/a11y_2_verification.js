/**
 * SUKUN — Accessibility Audit Verification (feat/ag-a11y-2)
 * Checks prayer.html, qibla.html, azkar.html, asma.html at 390px & 1440px.
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile } = require("child_process");

const root = path.join(__dirname, "..");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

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
results = {"checks": [], "errors": []}
def ok(name, cond, detail=""):
    results["checks"].append({"name": name, "ok": bool(cond), "detail": detail})

contrast_fn = """() => {
  function parseRgb(str) {
    const m = (str || '').match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
  }
  function blend(fg, bg) {
    const a = fg[3];
    return [fg[0]*a + bg[0]*(1-a), fg[1]*a + bg[1]*(1-a), fg[2]*a + bg[2]*(1-a), 1];
  }
  function lum(rgb) {
    const c = rgb.slice(0,3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
  }
  function ratio(c1, c2) {
    const l1 = lum(c1), l2 = lum(c2);
    return (Math.max(l1,l2) + 0.05) / (Math.min(l1,l2) + 0.05);
  }
  function effBg(el) {
    let cur = el, layers = [];
    while (cur && cur.nodeType === 1) {
      const st = getComputedStyle(cur);
      const bg = parseRgb(st.backgroundColor);
      if (bg && bg[3] > 0) layers.push(bg);
      else if (cur.classList && (cur.classList.contains('asma-hero') || cur.classList.contains('prayer-hero'))) {
        // Dark teal gradient card (#087f8c darkest stop used here)
        layers.push([8, 127, 140, 1]);
      }
      cur = cur.parentElement;
    }
    let base = [255,255,255,1];
    for (let i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base);
    return base;
  }
  const fails = [];
  for (const el of document.querySelectorAll('main p, main h1, main h2, main h3, main li, main span, main a, main button, main label, main select, main dt, main dd, main small')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const st = getComputedStyle(el);
    if (st.visibility === 'hidden' || st.display === 'none') continue;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 0)) continue;
    const fg = parseRgb(st.color), bg = effBg(el);
    if (!fg || !bg) continue;
    const cr = ratio(fg[3] < 1 ? blend(fg, bg) : fg, bg);
    const fs = parseFloat(st.fontSize), fw = parseInt(st.fontWeight, 10) || 400;
    const min = (fs >= 24 || (fs >= 18.66 && fw >= 700)) ? 3.0 : 4.5;
    if (cr < min) fails.push({cls: el.className, text: el.textContent.trim().slice(0,30), cr: Number(cr.toFixed(2)), fg: st.color, bg: bg.slice(0,3).map(Math.round)});
  }
  return fails;
}"""

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)

    # 1. Focus rings, WCAG AA contrast & overflow across all 4 pages
    for pg_name in ("prayer.html", "qibla.html", "azkar.html", "asma.html"):
        for w in (390, 1440):
            ctx = b.new_context(viewport={"width": w, "height": 900})
            pg = ctx.new_page()
            pg.on("pageerror", lambda err, n=pg_name: results["errors"].append(f"{n}: {err}"))
            pg.goto(base_url + pg_name, wait_until="networkidle")
            if pg_name == "asma.html":
                pg.click("[data-view=list]")
                pg.wait_for_timeout(120)
            ov = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            ok(f"{pg_name} at {w}px zero horizontal overflow", not ov)
            if w == 1440:
                fails = pg.evaluate(contrast_fn)
                ok(f"{pg_name} WCAG AA contrast passes", len(fails) == 0, str(fails[:5]))
                seen_main = 0
                missing_ring = []
                for _ in range(55):
                    pg.keyboard.press("Tab")
                    info = pg.evaluate("""() => {
                      const el = document.activeElement;
                      if (!el || el === document.body) return null;
                      const st = getComputedStyle(el);
                      const ov = st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) >= 2;
                      const sv = st.boxShadow !== 'none';
                      return { inMain: Boolean(el.closest('main')), tag: el.tagName, cls: el.className, id: el.id, ok: ov || sv };
                    }""")
                    if info:
                        if info["inMain"]: seen_main += 1
                        if not info["ok"]: missing_ring.append(info)
                ok(f"{pg_name} Tab reaches interactive controls with visible focus ring", seen_main >= 5 and len(missing_ring) == 0, f"seen={seen_main}, missing={missing_ring[:4]}")
            ctx.close()

    # 2. Prayer next-prayer live region test + contrast when loaded (mocked month in localStorage)
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    pg = ctx.new_page()
    pg.add_init_script("""
      const d = new Date();
      const tom = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      const key = String(d.getDate()).padStart(2,'0') + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + d.getFullYear();
      const key2 = String(tom.getDate()).padStart(2,'0') + '-' + String(tom.getMonth()+1).padStart(2,'0') + '-' + tom.getFullYear();
      const t = { Fajr:'04:30', Sunrise:'05:50', Dhuhr:'12:15', Asr:'15:45', Maghrib:'18:10', Isha:'23:55' };
      const dayObj = { t, hijri:'10 Rajab 1448 AH', weekday:'Wednesday' };
      const settings = { address:'Hyderabad, India', label:'Hyderabad, India', method:1, school:1, custom:true };
      localStorage.setItem('sukun_prayer_settings_v1', JSON.stringify(settings));
      const mKey1 = 'sukun_prayer_month_v1_hyderabad, india|1|1|' + d.getFullYear() + '-' + (d.getMonth()+1);
      const mKey2 = 'sukun_prayer_month_v1_hyderabad, india|1|1|' + tom.getFullYear() + '-' + (tom.getMonth()+1);
      localStorage.setItem(mKey1, JSON.stringify({ tz: Intl.DateTimeFormat().resolvedOptions().timeZone, days: { [key]: dayObj, [key2]: dayObj } }));
      if (mKey2 !== mKey1) localStorage.setItem(mKey2, JSON.stringify({ tz: Intl.DateTimeFormat().resolvedOptions().timeZone, days: { [key2]: dayObj } }));
    """)
    pg.goto(base_url + "prayer.html", wait_until="networkidle")
    live_p = pg.text_content("#prayerNextLive")
    fails_p = pg.evaluate(contrast_fn)
    ok("prayer.html announces next prayer in live region", "Next prayer for Hyderabad, India:" in live_p, f"live={live_p}")
    ok("prayer.html WCAG AA contrast passes with prayer hero and timetable visible", len(fails_p) == 0, str(fails_p[:5]))
    ctx.close()

    # 3. Qibla keyboard & direction live announcement test + contrast when loaded
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    pg = ctx.new_page()
    pg.add_init_script("""
      localStorage.setItem('sukun_qibla_place_v1', JSON.stringify({ name: 'Hyderabad, India', lat: 17.39, lng: 78.49 }));
    """)
    pg.goto(base_url + "qibla.html", wait_until="networkidle")
    live_q = pg.text_content("#qiblaLiveStatus")
    fails_q = pg.evaluate(contrast_fn)
    ok("qibla.html announces direction & distance in live region", "Qibla for Hyderabad, India:" in live_q and "from North" in live_q, f"live={live_q}")
    ok("qibla.html WCAG AA contrast passes with result card visible", len(fails_q) == 0, str(fails_q[:5]))
    ctx.close()

    # 4. Azkar keyboard tab switch + counter live announcement
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    pg = ctx.new_page()
    pg.goto(base_url + "azkar.html#morning", wait_until="networkidle")
    pg.focus(".azkar-tab[data-tab='morning']")
    pg.keyboard.press("ArrowRight")
    ev_pressed = pg.get_attribute(".azkar-tab[data-tab='evening']", "aria-selected")
    live_tab = pg.text_content("#azkarLiveStatus")
    ok("azkar.html ArrowRight switches tabs via keyboard & announces", ev_pressed == "true" and "evening Azkar" in live_tab, f"live={live_tab}")
    pg.focus(".azkar-count")
    pg.keyboard.press("Enter")
    live_cnt = pg.text_content("#azkarLiveStatus")
    ok("azkar.html Enter on counter increments & announces progress", "1 of" in live_cnt or "Completed zikr" in live_cnt, f"live={live_cnt}")
    ctx.close()

    # 5. Asma keyboard List + Save + Dialog Prev/Next focus preservation & live announcement
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    pg = ctx.new_page()
    pg.goto(base_url + "asma.html", wait_until="networkidle")
    pg.focus("[data-view='list']")
    pg.keyboard.press("Enter")
    pg.focus(".asma-heart")
    pg.keyboard.press("Enter")
    live_save = pg.text_content("#asmaLiveStatus")
    ok("asma.html ♥ Save works via keyboard and announces", "saved." in live_save, f"live={live_save}")
    pg.focus(".asma-open")
    pg.keyboard.press("Enter")
    pg.wait_for_selector("#asmaDialog[open]")
    pg.focus("[data-nav='next']")
    pg.keyboard.press("Enter")
    next_title = pg.text_content("#asmaDialogTitle")
    active_nav = pg.evaluate("() => document.activeElement && document.activeElement.getAttribute('data-nav')")
    live_nav = pg.text_content("#asmaLiveStatus")
    ok("asma.html dialog Next preserves focus and announces Name #2", next_title != "Ar-Rahman" and active_nav == "next" and "number 2 of 99" in live_nav, f"title={next_title}, nav={active_nav}, live={live_nav}")
    ctx.close()

    b.close()

print(json.dumps(results))
`;

  execFile("python", ["-c", py, baseUrl], { maxBuffer: 4 * 1024 * 1024 }, (err, stdout, stderr) => {
    server.close();
    if (err) { console.error(stderr || err.message); process.exit(1); }
    const res = JSON.parse(stdout.trim());
    let passed = 0, failed = 0;
    for (const c of res.checks) {
      if (c.ok) { passed++; console.log("PASS ", c.name); }
      else { failed++; console.log("FAIL ", c.name, c.detail ? "-> " + c.detail : ""); }
    }
    if (res.errors.length) { failed++; console.log("FAIL  uncaught page errors ->", res.errors.join("; ")); }
    else { passed++; console.log("PASS  zero uncaught page errors"); }
    console.log(`\nALL A11Y-2 CHECKS ${failed ? "FAILED" : "PASSED"} — ${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
  });
})();
