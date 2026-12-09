/**
 * SUKUN — Site Health Verification (tests/site_health_verification.js)
 * Checks every page in sitemap.xml at 390px:
 * - Internal links & assets (href/src) resolve cleanly (no 404)
 * - title, meta description, og:title, og:image, canonical
 * - Every <img> has an alt attribute
 * - Zero console/page errors on load at 390px
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile } = require("child_process");

const root = path.join(__dirname, "..");
const sitemapXml = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const locMatches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].trim());
const SITE_PREFIX = "https://kaif431.github.io/sukun/";
const pages = locMatches.map(u => {
  const rel = u.startsWith(SITE_PREFIX) ? u.slice(SITE_PREFIX.length) : u;
  return rel || "index.html";
});

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

function startServer() {
  return new Promise(resolve => {
    const s = http.createServer((req, res) => {
      const clean = (req.url || "/").split("?")[0].replace(/^\/+/, "") || "index.html";
      const fp = path.resolve(root, clean);
      if (!fp.startsWith(root) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      res.writeHead(200, { "Content-Type": MIME[path.extname(fp).toLowerCase()] || "application/octet-stream" });
      fs.createReadStream(fp).pipe(res);
    });
    s.listen(0, "127.0.0.1", () => resolve(s));
  });
}

(async () => {
  const server = await startServer();
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;

  const py = `
import json, sys, urllib.request, urllib.error, urllib.parse
from playwright.sync_api import sync_playwright

base_url = sys.argv[1]
pages = json.loads(sys.argv[2])
checked_urls = {}

def check_local_url(url):
    if url in checked_urls:
        return checked_urls[url]
    try:
        req = urllib.request.Request(url, method="GET")
        with urllib.request.urlopen(req, timeout=5) as resp:
            checked_urls[url] = resp.status
    except urllib.error.HTTPError as e:
        checked_urls[url] = e.code
    except Exception:
        checked_urls[url] = 0
    return checked_urls[url]

failures = []
details = []

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    for rel in pages:
        url = urllib.parse.urljoin(base_url, rel)
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        pg = ctx.new_page()
        console_errs = []
        page_errs = []
        failed_404s = []

        pg.on("console", lambda msg: console_errs.append(msg.text) if msg.type == "error" else None)
        pg.on("pageerror", lambda err: page_errs.append(str(err)))
        pg.on("response", lambda resp: failed_404s.append(f"{resp.status} {resp.url}") if resp.url.startswith(base_url) and resp.status >= 400 else None)

        status = 0
        try:
            resp = pg.goto(url, wait_until="domcontentloaded", timeout=15000)
            status = resp.status if resp else 0
            pg.wait_for_timeout(450)
        except Exception as e:
            failures.append(f"[{rel}] Failed to load page: {e}")
            ctx.close()
            continue

        if status >= 400 or status == 0:
            failures.append(f"[{rel}] Page returned HTTP {status}")

        meta = pg.evaluate("""() => {
          const title = (document.title || '').trim();
          const desc = (document.querySelector('meta[name="description"]')?.getAttribute('content') || '').trim();
          const ogTitle = (document.querySelector('meta[property="og:title"]')?.getAttribute('content') || '').trim();
          const ogImage = (document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '').trim();
          const canonical = (document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '').trim();
          const missingAltImgs = [...document.querySelectorAll('img')]
            .filter(i => !i.hasAttribute('alt'))
            .map(i => i.getAttribute('src') || i.outerHTML.slice(0, 60));
          const refs = [];
          document.querySelectorAll('a[href], link[href], script[src], img[src], source[src]').forEach(el => {
            const attr = el.hasAttribute('href') ? 'href' : 'src';
            const raw = (el.getAttribute(attr) || '').trim();
            if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:') || raw.startsWith('data:')) return;
            refs.push({ tag: el.tagName.toLowerCase(), attr, raw, abs: new URL(raw, location.href).href });
          });
          return { title, desc, ogTitle, ogImage, canonical, missingAltImgs, refs };
        }""")

        if not meta["title"]:
            failures.append(f"[{rel}] Missing <title>")
        if not meta["desc"]:
            failures.append(f"[{rel}] Missing <meta name='description'>")
        if not meta["ogTitle"]:
            failures.append(f"[{rel}] Missing <meta property='og:title'>")
        if not meta["ogImage"]:
            failures.append(f"[{rel}] Missing <meta property='og:image'>")
        if not meta["canonical"]:
            failures.append(f"[{rel}] Missing <link rel='canonical'>")
        if meta["missingAltImgs"]:
            failures.append(f"[{rel}] <img> missing alt attribute: {', '.join(meta['missingAltImgs'])}")

        # Check og:image if pointing to kaif431.github.io/sukun/
        site_prefix = "https://kaif431.github.io/sukun/"
        if meta["ogImage"].startswith(site_prefix):
            og_rel = meta["ogImage"][len(site_prefix):].split("?")[0]
            og_local = urllib.parse.urljoin(base_url, og_rel)
            st = check_local_url(og_local)
            if st != 200:
                failures.append(f"[{rel}] og:image asset resolves to HTTP {st}: {og_rel}")

        # Check all internal refs
        bad_refs = []
        seen_local = set()
        for r in meta["refs"]:
            abs_u = r["abs"]
            if abs_u.startswith(site_prefix):
                abs_u = urllib.parse.urljoin(base_url, abs_u[len(site_prefix):])
            if not abs_u.startswith(base_url):
                continue
            clean_u = abs_u.split("#")[0]
            if clean_u in seen_local:
                continue
            seen_local.add(clean_u)
            st = check_local_url(clean_u)
            if st != 200:
                bad_refs.append(f"{r['tag']}[{r['attr']}={r['raw']}] -> HTTP {st}")
        if bad_refs:
            failures.append(f"[{rel}] Broken internal links/assets: {'; '.join(bad_refs)}")

        if failed_404s:
            failures.append(f"[{rel}] Runtime HTTP >=400 requests: {'; '.join(failed_404s)}")
        if console_errs or page_errs:
            failures.append(f"[{rel}] Console/page errors at 390px: {'; '.join(console_errs + page_errs)}")

        details.append({"page": rel, "status": status})
        ctx.close()
    b.close()

print(json.dumps({"pagesCount": len(pages), "failures": failures, "details": details}))
`;

  execFile("python", ["-c", py, baseUrl, JSON.stringify(pages)], { maxBuffer: 8 * 1024 * 1024 }, (err, stdout, stderr) => {
    server.close();
    if (err) {
      console.error("Runner error:", stderr || err.message);
      process.exit(1);
    }
    const res = JSON.parse(stdout.trim());
    console.log(`Checked ${res.pagesCount} pages from sitemap.xml.`);
    if (res.failures.length === 0) {
      console.log("ALL SITE HEALTH CHECKS PASSED — 0 failures");
      process.exit(0);
    } else {
      console.log(`SITE HEALTH CHECKS FOUND ${res.failures.length} FAILURE(S):`);
      res.failures.forEach(f => console.log("FAIL ", f));
      process.exit(1);
    }
  });
})();
