/**
 * SUKUN — PWA Install Prompt Verification (Static + Playwright 390px E2E)
 *
 * Usage: node tests/install_prompt_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "assets/js/install-prompt.js"), "utf8");
const srcNoComments = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");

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

// ---------------------------------------------------------------------------
// 1. Static & Policy Checks
// ---------------------------------------------------------------------------
const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/install-prompt.js")], {
  encoding: "utf8"
});
check("assets/js/install-prompt.js syntax valid", syn.status === 0, syn.stderr);
check("uses Ocean Teal (#087f8c and #0d5c75)", src.includes("#087f8c") && src.includes("#0d5c75"));
check("no gold colors in install-prompt.js", !/#d4af37|#f3cf7a|#c9a227|#b8860b|\bgold\b/i.test(srcNoComments));
check("handles beforeinstallprompt and appinstalled", src.includes("beforeinstallprompt") && src.includes("appinstalled"));
check("fires sukun-install-available event", src.includes("sukun-install-available"));
check("checks display-mode: standalone", src.includes("(display-mode: standalone)"));
check(
  "includes exact iOS instructions text",
  src.includes("Install Sukun: tap Share, then 'Add to Home Screen'")
);
check("respects prefers-reduced-motion", /prefers-reduced-motion:\s*reduce/.test(src));
check("no Devanagari Hindi", !/[\u0900-\u097F]/.test(src));
check("no secrets or tokens", !/AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,}/.test(src));

// ---------------------------------------------------------------------------
// 2. Playwright Browser Verification (390px viewport)
// ---------------------------------------------------------------------------
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

function startServer() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || "/").split("?")[0];
      const relPath = cleanUrl === "/" ? "index.html" : cleanUrl.replace(/^\/+/, "");
      const filePath = path.resolve(root, relPath);
      if (!filePath.startsWith(root) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

(async () => {
  const server = await startServer();
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;

  const pyScript = `
import json, sys
from playwright.sync_api import sync_playwright

base_url = sys.argv[1]
results = {"errors": []}

def abort_external(route):
    if route.request.url.startswith(base_url):
        route.continue_()
    else:
        route.abort()

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", headless=True)

    # ---- Scenario A: Android/Desktop Chrome beforeinstallprompt + appinstalled ----
    ctx_a = browser.new_context(viewport={"width": 390, "height": 844})
    page_a = ctx_a.new_page()
    page_a.route("**/*", abort_external)
    page_a.on("pageerror", lambda err: results["errors"].append("A:" + str(err)))
    page_a.goto(base_url + "index.html", wait_until="domcontentloaded")
    page_a.add_script_tag(url=base_url + "assets/js/install-prompt.js")
    page_a.wait_for_function("() => Boolean(window.SukunInstall && window.SukunInstall.stub === false)")

    results["a_init_available"] = page_a.evaluate("() => window.SukunInstall.available")
    res_a = page_a.evaluate("""async () => {
      const events = [];
      window.addEventListener('sukun-install-available', e => events.push(e.detail));

      const ev = new Event('beforeinstallprompt', { cancelable: true });
      let prompted = false;
      ev.prompt = async () => { prompted = true; };
      ev.userChoice = Promise.resolve({ outcome: 'accepted' });
      window.dispatchEvent(ev);

      const availAfterBip = window.SukunInstall.available;
      const prevented = ev.defaultPrevented;

      const btn = document.createElement('button');
      btn.id = 'agInstallBtn';
      btn.textContent = 'Install Sukun app';
      btn.addEventListener('click', () => { window.__p = window.SukunInstall.prompt(); });
      document.body.prepend(btn);
      btn.click();
      const out = await window.__p;
      const availAfterAccept = window.SukunInstall.available;

      // Test appinstalled hides availability on a fresh deferred event
      const ev2 = new Event('beforeinstallprompt', { cancelable: true });
      ev2.prompt = async () => {};
      window.dispatchEvent(ev2);
      window.dispatchEvent(new Event('appinstalled'));
      const availAfterAppInstalled = window.SukunInstall.available;

      return { events, availAfterBip, prevented, prompted, out, availAfterAccept, availAfterAppInstalled };
    }""")
    results["a"] = res_a
    ctx_a.close()

    # ---- Scenario B: iOS Safari bottom sheet at 390px + prefers-reduced-motion ----
    ios_ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
    ctx_b = browser.new_context(viewport={"width": 390, "height": 844}, user_agent=ios_ua, reduced_motion="reduce")
    page_b = ctx_b.new_page()
    page_b.route("**/*", abort_external)
    page_b.on("pageerror", lambda err: results["errors"].append("B:" + str(err)))
    page_b.add_init_script("""
      window.__iosAvailEvents = [];
      window.addEventListener('sukun-install-available', e => window.__iosAvailEvents.push(e.detail));
    """)
    page_b.goto(base_url + "index.html", wait_until="domcontentloaded")
    page_b.add_script_tag(url=base_url + "assets/js/install-prompt.js")
    page_b.wait_for_function("() => Boolean(window.SukunInstall && window.SukunInstall.stub === false)")

    results["b_available"] = page_b.evaluate("() => window.SukunInstall.available")
    results["b_events"] = page_b.evaluate("() => window.__iosAvailEvents")
    results["b_prompt_out"] = page_b.evaluate("async () => await window.SukunInstall.prompt()")

    sheet_info = page_b.evaluate("""() => {
      const s = document.getElementById('skInstallSheet');
      const r = s.getBoundingClientRect();
      const closeBtn = s.querySelector('.sk-inst-close');
      const br = closeBtn.getBoundingClientRect();
      const cs = getComputedStyle(s);
      return {
        visible: !s.hidden && r.width > 0 && r.height > 0,
        text: s.querySelector('.sk-inst-text').textContent,
        hasSvg: Boolean(s.querySelector('.sk-inst-ico svg')),
        left: r.left,
        right: r.right,
        overflow390: document.documentElement.scrollWidth > window.innerWidth,
        closeHeight: br.height,
        animName: cs.animationName
      };
    }""")
    results["b_sheet"] = sheet_info
    page_b.click("#skInstallSheet .sk-inst-close")
    results["b_hidden_after_close"] = page_b.evaluate("() => document.getElementById('skInstallSheet').hidden")
    ctx_b.close()

    # ---- Scenario C: Already installed (display-mode: standalone) ----
    ctx_c = browser.new_context(viewport={"width": 390, "height": 844}, user_agent=ios_ua)
    page_c = ctx_c.new_page()
    page_c.route("**/*", abort_external)
    page_c.on("pageerror", lambda err: results["errors"].append("C:" + str(err)))
    page_c.add_init_script("""
      const origMM = window.matchMedia.bind(window);
      window.matchMedia = function(q) {
        if (q === '(display-mode: standalone)') {
          return { matches: true, media: q, addEventListener: () => {}, removeEventListener: () => {} };
        }
        return origMM(q);
      };
    """)
    page_c.goto(base_url + "index.html", wait_until="domcontentloaded")
    page_c.add_script_tag(url=base_url + "assets/js/install-prompt.js")
    page_c.wait_for_function("() => Boolean(window.SukunInstall && window.SukunInstall.stub === false)")

    results["c_available"] = page_c.evaluate("() => window.SukunInstall.available")
    results["c_prompt_out"] = page_c.evaluate("async () => await window.SukunInstall.prompt()")
    results["c_no_sheet"] = page_c.evaluate("() => !document.getElementById('skInstallSheet')")
    ctx_c.close()

    browser.close()

print(json.dumps(results))
`;

  try {
    const out = await new Promise((resolve, reject) => {
      execFile("python", ["-c", pyScript, baseUrl], { encoding: "utf8" }, (err, stdout, stderr) => {
        if (err) reject(new Error((stderr || "") + "\n" + err.message));
        else resolve(stdout);
      });
    });
    const r = JSON.parse(out.trim().split("\n").pop());

    check("Chrome starts with available=false before beforeinstallprompt", r.a_init_available === false);
    check(
      "beforeinstallprompt captured (preventDefault), available=true, event fired",
      r.a.prevented && r.a.availAfterBip === true && r.a.events.some(e => e.available === true)
    );
    check(
      "tapping prompt() invokes deferred event.prompt(), accepts, resets available=false",
      r.a.prompted && r.a.out === "accepted" && r.a.availAfterAccept === false
    );
    check("appinstalled sets available=false and notifies listeners", r.a.availAfterAppInstalled === false);

    check("iOS Safari exposes available=true and fires sukun-install-available", r.b_available === true && r.b_events.some(e => e.available === true));
    check(
      "iOS bottom sheet renders exact guidance text + share SVG icon",
      r.b_sheet.visible &&
        r.b_sheet.text === "Install Sukun: tap Share, then 'Add to Home Screen'" &&
        r.b_sheet.hasSvg
    );
    check(
      "iOS bottom sheet fits 390px cleanly with >=44px target and zero overflow",
      r.b_sheet.left >= 0 && r.b_sheet.right <= 390 && !r.b_sheet.overflow390 && r.b_sheet.closeHeight >= 44,
      JSON.stringify(r.b_sheet)
    );
    check("iOS bottom sheet disables animation under prefers-reduced-motion", r.b_sheet.animName === "none", r.b_sheet.animName);
    check("iOS bottom sheet closes cleanly on Got it tap", r.b_hidden_after_close === true);

    check("standalone display-mode reports available=false and skips sheet", r.c_available === false && r.c_prompt_out === "installed" && r.c_no_sheet === true);
    check("zero uncaught page errors across all scenarios", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }

  console.log(`\n${failed ? "INSTALL PROMPT CHECKS FAILED" : "ALL INSTALL PROMPT CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
