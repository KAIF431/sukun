/**
 * SUKUN — Keyboard, Screen Reader & WCAG AA Audit (feat/ag-a11y)
 * Checks calendar.html, names-quiz.html, janaza.html, kids.html at 390px & 1440px.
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
      if (!fp.startsWith(root) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404);
        res.end();
        return;
      }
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
      const bg = parseRgb(getComputedStyle(cur).backgroundColor);
      if (bg && bg[3] > 0) layers.push(bg);
      cur = cur.parentElement;
    }
    let base = [255,255,255,1];
    for (let i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base);
    return base;
  }
  const fails = [];
  for (const el of document.querySelectorAll('main p, main h1, main h2, main h3, main li, main span, main a, main button, main label, main select')) {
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
    if (cr < min) fails.append ? fails.append(1) : fails.push({cls: el.className, text: el.textContent.trim().slice(0,30), cr: Number(cr.toFixed(2))});
  }
  return fails;
}"""

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)

    # 1. Tab focus + WCAG AA contrast + 390px/1440px overflow on all 4 pages
    for pg_name in ("calendar.html", "names-quiz.html", "janaza.html", "kids.html"):
        for w in (390, 1440):
            ctx = b.new_context(viewport={"width": w, "height": 900})
            page = ctx.new_page()
            page.on("pageerror", lambda err, n=pg_name: results["errors"].append(f"{n}: {err}"))
            page.goto(base_url + pg_name, wait_until="networkidle")
            overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            ok(f"{pg_name} at {w}px zero horizontal overflow", not overflow)
            if w == 1440:
                fails = page.evaluate(contrast_fn)
                ok(f"{pg_name} WCAG AA contrast passes", len(fails) == 0, str(fails))
                main_seen = 0
                missing_ring = []
                for _ in range(45):
                    page.keyboard.press("Tab")
                    info = page.evaluate("""() => {
                      const el = document.activeElement;
                      if (!el || el === document.body) return null;
                      const st = getComputedStyle(el);
                      const hasOutline = st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) >= 2;
                      const hasShadow = st.boxShadow !== 'none';
                      return { inMain: Boolean(el.closest('main')), tag: el.tagName, cls: el.className, ok: hasOutline || hasShadow };
                    }""")
                    if info:
                        if info["inMain"]:
                            main_seen += 1
                        if not info["ok"]:
                            missing_ring.append(info)
                ok(f"{pg_name} Tab reaches interactive controls with visible focus ring", main_seen >= 1 and len(missing_ring) == 0, f"seen={main_seen}, missing={missing_ring}")
            ctx.close()

    # 2. Calendar keyboard-only navigation + live announcement
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto(base_url + "calendar.html", wait_until="networkidle")
    init_title = page.text_content("#calMonthTitle")
    page.focus("#calNext")
    page.keyboard.press("Enter")
    after_next = page.text_content("#calMonthTitle")
    live_next = page.text_content("#calLiveStatus")
    ok("Calendar Next works via keyboard and announces month change", after_next != init_title and (after_next in live_next), f"{init_title} -> {after_next} | live={live_next}")
    page.focus("#calPrev")
    page.keyboard.press("Space")
    after_prev = page.text_content("#calMonthTitle")
    live_prev = page.text_content("#calLiveStatus")
    ok("Calendar Prev works via Space and announces month back", after_prev == init_title and (init_title in live_prev))
    ctx.close()

    # 3. Names Quiz keyboard-only flow + focus preservation + live announcement
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto(base_url + "names-quiz.html", wait_until="networkidle")
    page.focus(".nq-opt")
    page.keyboard.press("Enter")
    active_after_ans = page.evaluate("() => document.activeElement && document.activeElement.id")
    fb_text = page.text_content("#nqFeedbackText")
    live_fb = page.text_content("#nqLiveStatus")
    ok("Quiz keyboard answer announces feedback cleanly", len(fb_text) > 5 and ("Correct!" in live_fb or "Incorrect." in live_fb), f"live={live_fb}")
    ok("Quiz moves focus to Next Name button instead of dropping to body", active_after_ans == "nqNextBtn", f"active={active_after_ans}")
    page.keyboard.press("Enter")
    active_after_next = page.evaluate("() => document.activeElement && document.activeElement.className")
    hud_q2 = page.text_content(".nq-hud")
    ok("Quiz Enter on Next advances to Q2 and keeps keyboard focus", "Question 2" in hud_q2 and "nq-opt" in (active_after_next or ""), f"hud={hud_q2}, active={active_after_next}")
    page.focus('.nq-mode-btn[data-mode="flashcards"]')
    page.keyboard.press("Enter")
    page.focus("#nqFlashFlip")
    page.keyboard.press("Enter")
    flip_active = page.evaluate("() => document.activeElement && document.activeElement.id")
    flip_live = page.text_content("#nqLiveStatus")
    ok("Flashcard flip via keyboard preserves focus and announces meaning", flip_active == "nqFlashFlip" and ":" in flip_live, f"active={flip_active}, live={flip_live}")
    ctx.close()

    b.close()

print(json.dumps(results))
`;

  execFile("python", ["-c", py, baseUrl], { maxBuffer: 4 * 1024 * 1024 }, (err, stdout, stderr) => {
    server.close();
    if (err) {
      console.error("Runner error:", stderr || err.message);
      process.exit(1);
    }
    const res = JSON.parse(stdout.trim());
    let passed = 0;
    let failed = 0;
    for (const c of res.checks) {
      if (c.ok) {
        passed++;
        console.log("PASS ", c.name);
      } else {
        failed++;
        console.log("FAIL ", c.name, c.detail ? "-> " + c.detail : "");
      }
    }
    if (res.errors.length) {
      failed++;
      console.log("FAIL  uncaught page errors ->", res.errors.join("; "));
    } else {
      passed++;
      console.log("PASS  zero uncaught page errors");
    }
    console.log(`\nALL A11Y CHECKS ${failed ? "FAILED" : "PASSED"} — ${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
  });
})();
