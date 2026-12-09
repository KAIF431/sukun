/**
 * SUKUN — WhatsApp Image Share Card Verification (Static + Playwright 390px E2E)
 *
 * Usage: node tests/share_card_verification.js
 */
const assert = require("assert");
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const cardSrc = fs.readFileSync(path.join(root, "assets/js/share-card.js"), "utf8");
const stubSrc = fs.readFileSync(path.join(root, "assets/js/share-stub.js"), "utf8");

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
for (const rel of ["assets/js/share-card.js", "assets/js/share-stub.js"]) {
  const res = spawnSync(process.execPath, ["--check", path.join(root, rel)], { encoding: "utf8" });
  check(`${rel} syntax valid`, res.status === 0, res.stderr);
}

const combined = cardSrc + "\n" + stubSrc;
check("uses Ocean Teal (#087f8c and #0d5c75)", cardSrc.includes("#087f8c") && cardSrc.includes("#0d5c75"));
check("uses light background (#f0f7fb / #ffffff)", cardSrc.includes("#f0f7fb") && cardSrc.includes("#ffffff"));
const cardNoComments = cardSrc.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
check("no gold colors in share card", !/#d4af37|#f3cf7a|#c9a227|#b8860b|\bgold\b/i.test(cardNoComments));
check("1080x1350 dimensions defined", /WIDTH\s*=\s*1080/.test(cardSrc) && /HEIGHT\s*=\s*1350/.test(cardSrc));
check("waits for document.fonts.ready", /document\.fonts\.ready/.test(cardSrc));
check("renders Arabic in Amiri Quran", /Amiri Quran/.test(cardSrc));
check("uses navigator.share({ files }) with download fallback", /navigator\.share/.test(cardSrc) && /files\s*:/.test(cardSrc));
check("stub lazy-loads share-card.js on tap", /share-card\.js/.test(stubSrc) && !/<script[^>]*share-card/.test(fs.readFileSync(path.join(root, "index.html"), "utf8")));
check("no Devanagari Hindi in share files", !/[\u0900-\u097F]/.test(combined));
check("no secrets or tokens in share files", !/AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,}/.test(combined));

// ---------------------------------------------------------------------------
// 2. Playwright Browser Verification (390px viewport, real <canvas> & PNG)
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
      let relPath = cleanUrl === "/" ? "index.html" : cleanUrl.replace(/^\/+/, "");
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
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/`;

  const pyScript = `
import json, sys
from playwright.sync_api import sync_playwright

base_url = sys.argv[1]
results = {}

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", headless=True)
    context = browser.new_context(viewport={"width": 390, "height": 844}, accept_downloads=True)
    page = context.new_page()

    # Keep test offline-safe and fast: abort third-party font/analytics/CDN requests cleanly
    def route_handler(route):
        if route.request.url.startswith(base_url):
            route.continue_()
        else:
            route.abort()
    page.route("**/*", route_handler)

    requested_urls = []
    page_errors = []
    page.on("request", lambda req: requested_urls.append(req.url))
    page.on("pageerror", lambda err: page_errors.append(str(err)))

    # Install lightweight spies before scripts run
    page.add_init_script("""
      window.__shareSpy = { canvaSizes: [], fillTexts: [], fontsAccessed: false };
      const origCreate = document.createElement.bind(document);
      document.createElement = function(tag) {
        const el = origCreate(tag);
        if (String(tag).toLowerCase() === 'canvas') {
          const origGetCtx = el.getContext.bind(el);
          el.getContext = function(type) {
            const ctx = origGetCtx(type);
            if (type === '2d' && ctx && !ctx.__spied) {
              ctx.__spied = true;
              const origFill = ctx.fillText.bind(ctx);
              ctx.fillText = function(text, x, y) {
                window.__shareSpy.fillTexts.push({ text: String(text), font: ctx.font, fillStyle: ctx.fillStyle, dir: ctx.direction });
                return origFill(text, x, y);
              };
            }
            window.__shareSpy.canvaSizes.push({ w: el.width, h: el.height });
            return ctx;
          };
        }
        return el;
      };
      if (document.fonts && document.fonts.ready) {
        const origReady = document.fonts.ready;
        Object.defineProperty(document.fonts, 'ready', {
          get() { window.__shareSpy.fontsAccessed = true; return origReady; }
        });
      }
      // Force download fallback in Scenario A
      try { Object.defineProperty(navigator, 'share', { configurable: true, value: undefined }); } catch (e) {}
      try { Object.defineProperty(navigator, 'canShare', { configurable: true, value: undefined }); } catch (e) {}
    """)

    page.goto(base_url + "index.html", wait_until="domcontentloaded")
    results["not_loaded_on_init"] = not any("share-card.js" in u for u in requested_urls)

    # Ensure share-stub.js is mounted if not yet included on index.html
    has_stub = page.evaluate("() => Boolean(window.SukunShare && window.SukunShare.open)")
    if not has_stub:
        page.add_script_tag(url=base_url + "assets/js/share-stub.js")
        page.wait_for_function("() => Boolean(window.SukunShare && window.SukunShare.open)")

    results["still_not_loaded_with_stub"] = not any("share-card.js" in u for u in requested_urls)

    # Mount a real Share button and tap it (Scenario A: Ayah PNG download)
    ayah_data = {
        "type": "ayah",
        "arabic": "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
        "translation": "Verily, in the remembrance of Allah do hearts find rest.",
        "reference": "Surah Ar-Ra'd 13:28"
    }
    page.evaluate("""(data) => {
      const btn = document.createElement('button');
      btn.id = 'agTestShareBtn';
      btn.type = 'button';
      btn.textContent = 'Share';
      btn.addEventListener('click', () => { window.__lastShareResult = window.SukunShare.open(data); });
      document.body.prepend(btn);
    }""", ayah_data)

    with page.expect_download() as dl_info:
        page.click("#agTestShareBtn")
    dl = dl_info.value
    dl_bytes = open(dl.path(), "rb").read()
    results["download_filename"] = dl.suggested_filename
    results["download_is_png"] = dl_bytes[:8] == b"\\x89PNG\\r\\n\\x1a\\n"
    results["download_size"] = len(dl_bytes)

    share_res_a = page.evaluate("async () => await window.__lastShareResult")
    results["share_res_a"] = share_res_a
    results["card_requests_after_tap"] = sum(1 for u in requested_urls if "share-card.js" in u)
    results["stub_replaced"] = page.evaluate("() => window.SukunShare && window.SukunShare.stub === false")
    results["overflow_390px"] = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")

    spy = page.evaluate("() => ({ spy: window.__shareSpy, size: window.SukunShare.SIZE })")
    results["canvas_size"] = spy["size"]
    results["fonts_accessed"] = spy["spy"]["fontsAccessed"]
    fill_texts = spy["spy"]["fillTexts"]
    all_drawn = " ".join(x["text"] for x in fill_texts)
    results["drawn_arabic_exact"] = all(tok in all_drawn for tok in ayah_data["arabic"].split())
    results["drawn_translation_exact"] = all(tok in all_drawn for tok in ayah_data["translation"].split())
    results["drawn_reference_exact"] = ayah_data["reference"] in all_drawn
    results["drawn_brand_and_url"] = ("Sukun" in all_drawn) and ("https://kaif431.github.io/sukun/" in all_drawn)
    results["arabic_font_amiri_quran"] = any("Amiri Quran" in x["font"] and "ٱللَّهِ" in x["text"] for x in fill_texts)

    # Scenario B: navigator.share({ files }) supported + empty Arabic (Hadith) + no duplicate script fetch
    hadith_data = {
        "type": "hadith",
        "arabic": "",
        "translation": "The best among you are those who have the best manners and character.",
        "reference": "Sahih al-Bukhari 6029"
    }
    res_b = page.evaluate("""async (data) => {
      window.__sharedPayload = null;
      Object.defineProperty(navigator, 'canShare', {
        configurable: true,
        value: (arg) => Boolean(arg && Array.isArray(arg.files) && arg.files.length === 1)
      });
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async (arg) => {
          const f = arg.files && arg.files[0];
          const head = f ? Array.from(new Uint8Array(await f.slice(0, 4).arrayBuffer())) : [];
          window.__sharedPayload = { title: arg.title, fileCount: arg.files.length, mime: f.type, name: f.name, size: f.size, head };
        }
      });
      const out = await window.SukunShare.open(data);
      return { out, payload: window.__sharedPayload };
    }""", hadith_data)

    results["share_res_b"] = res_b
    results["card_requests_after_second_tap"] = sum(1 for u in requested_urls if "share-card.js" in u)
    results["page_errors"] = page_errors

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

    check("share-card.js is NOT loaded on initial page load", r.not_loaded_on_init === true);
    check("share-card.js is STILL NOT loaded with share-stub.js mounted", r.still_not_loaded_with_stub === true);
    check("share-card.js loads only when Share is tapped (once)", r.card_requests_after_tap === 1 && r.card_requests_after_second_tap === 1, JSON.stringify({ t1: r.card_requests_after_tap, t2: r.card_requests_after_second_tap }));
    check("window.SukunShare replaces stub after load", r.stub_replaced === true);
    check("waits for document.fonts.ready before drawing", r.fonts_accessed === true);
    check("canvas renders at 1080x1350", r.canvas_size && r.canvas_size.width === 1080 && r.canvas_size.height === 1350, JSON.stringify(r.canvas_size));
    check("Arabic uses Amiri Quran font", r.arabic_font_amiri_quran === true);
    check("Arabic, translation and reference drawn unmodified", r.drawn_arabic_exact && r.drawn_translation_exact && r.drawn_reference_exact);
    check("bottom shows Sukun + site URL", r.drawn_brand_and_url === true);
    check("downloads valid PNG when navigator.share is unavailable", r.share_res_a === "downloaded" && r.download_is_png && r.download_size > 5000 && r.download_filename.endsWith(".png"), JSON.stringify({ res: r.share_res_a, fn: r.download_filename, size: r.download_size }));
    check("uses navigator.share({ files }) with PNG File when supported", r.share_res_b && r.share_res_b.out === "shared" && r.share_res_b.payload.mime === "image/png" && JSON.stringify(r.share_res_b.payload.head) === "[137,80,78,71]", JSON.stringify(r.share_res_b));
    check("works cleanly at 390px viewport with zero horizontal overflow", r.overflow_390px === false);
    check("zero uncaught page errors", Array.isArray(r.page_errors) && r.page_errors.length === 0, JSON.stringify(r.page_errors));
  } finally {
    server.close();
  }

  console.log(`\n${failed ? "SHARE CARD CHECKS FAILED" : "ALL SHARE CARD CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
