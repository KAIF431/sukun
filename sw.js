/* ==========================================================================
   SUKUN — Offline Service Worker (PWA)
   Registered from main.js as "sw.js" with scope "./", which is /sukun/ on
   GitHub Pages (https://kaif431.github.io/sukun/).

   Strategies:
   - HTML pages and JS files ........ network-first (fresh when online, cached copy offline)
   - CSS, icons, images, manifest ... stale-while-revalidate
   - Scripture JSON (Quran, Hadith) . cache-first (scripture text never changes)
   - /api/chat (AI companion) ....... NEVER intercepted or cached
   - /api/wbw/ (word-by-word pages) . not intercepted: main.js keeps its own
                                      sukun-wbw-v1 cache with a 7-day TTL and page cap
   - Anything else (audio, Turnstile,
     other APIs) .................... not intercepted
   ========================================================================== */

const SW_VERSION = "6.44.1";
const SHELL_CACHE = "sukun-shell-v77";
const SCRIPTURE_CACHE = "sukun-scripture-v1";
const SCRIPTURE_MAX_ENTRIES = 400;
const NETWORK_TIMEOUT_MS = 4000;

// App shell, relative to the service worker's own folder (/sukun/).
const SHELL_FILES = [
  "./",
  "index.html",
  "about.html",
  "privacy.html",
  "prayer.html",
  "azkar.html",
  "asma.html",
  "anbiya.html",
  "sahaba.html",
  "sunnat.html",
  "adab.html",
  "qibla.html",
  "khatam.html",
  "namaz.html",
  "ramadan.html",
  "zakat.html",
  "hajj.html",
  "routine.html",
  "janaza.html",
  "kids.html",
  "calendar.html",
  "names-quiz.html",
  "jumuah.html",
  "nafl.html",
  "tajweed.html",
  "duas.html",
  "assets/css/style.css",
  "assets/css/polish.css",
  "assets/js/surah-registry.js",
  "assets/js/surahs.js",
  "assets/js/main.js",
  "assets/js/urdu-roman-dict.js",
  "assets/js/urdu-roman-dict-2.js",
  "assets/js/anbiya.js",
  "assets/js/sahaba.js",
  "assets/js/sunnat.js",
  "assets/js/adab.js",
  "assets/js/story.js",
  "assets/css/story.css",
  "assets/js/prayer.js",
  "assets/js/hijri.js",
  "assets/js/maghrib.js",
  "assets/js/azkar.js",
  "assets/js/azkar-data.js",
  "assets/js/asma.js",
  "assets/css/asma.css",
  "assets/js/asma-data.js",
  "assets/js/asma3d.js",
  "assets/css/asma3d.css",
  "assets/js/qibla.js",
  "assets/js/khatam.js",
  "assets/js/khatam-data.js",
  "assets/js/duas.js",
  "assets/js/duas-data.js",
  "assets/css/duas.css",
  "assets/js/hadith-of-day.js",
  "assets/js/sunnah-of-day.js",
  "assets/js/daily-hadith-data.js",
  "assets/js/today-dua.js",
  "assets/js/menu.js",
  "assets/js/report.js",
  "assets/js/share-stub.js",
  "assets/js/share-card.js",
  "assets/js/install-prompt.js",
  "assets/js/settings.js",
  "manifest.webmanifest",
  "assets/icons/icon-192.png?v=3",
  "assets/icons/logo-tile.svg?v=2",
  "assets/js/footer.js",
  "assets/js/tafsir.js",
  "assets/css/tafsir.css",
  "assets/js/namaz.js",
  "assets/css/namaz.css",
  "assets/js/ramadan.js",
  "assets/css/ramadan.css",
  "assets/js/zakat.js",
  "assets/css/zakat.css",
  "assets/js/hajj.js",
  "assets/css/hajj.css",
  "assets/js/routine.js",
  "assets/css/routine.css",
  "assets/js/janaza.js",
  "assets/css/janaza.css",
  "assets/js/kids.js",
  "assets/css/kids.css",
  "assets/js/calendar.js",
  "assets/css/calendar.css",
  "assets/js/names-quiz.js",
  "assets/css/names-quiz.css",
  "assets/js/jumuah.js",
  "assets/css/jumuah.css",
  "assets/js/nafl.js",
  "assets/css/nafl.css",
  "assets/js/tajweed.js",
  "assets/css/tajweed.css",
  "assets/js/quran-search.js",
  "assets/css/quran-search.css",
  "assets/icons/icon-512.png?v=3",
  // Story modules (Anbiya, Sahaba, Sunnat, Adab) pre-cached explicitly for browser Service Worker compatibility
  "assets/js/stories/adam.js", "assets/js/stories/alyasa.js", "assets/js/stories/ayyub.js",
  "assets/js/stories/dawud.js", "assets/js/stories/harun.js", "assets/js/stories/hood.js",
  "assets/js/stories/ibrahim.js", "assets/js/stories/idris.js", "assets/js/stories/ilyas.js",
  "assets/js/stories/isa.js", "assets/js/stories/ishaq.js", "assets/js/stories/ismail.js",
  "assets/js/stories/lut.js", "assets/js/stories/muhammad.js", "assets/js/stories/musa.js",
  "assets/js/stories/nooh.js", "assets/js/stories/saleh.js", "assets/js/stories/shuaib.js",
  "assets/js/stories/sulaiman.js", "assets/js/stories/yaqub.js", "assets/js/stories/yunus.js",
  "assets/js/stories/yusuf.js", "assets/js/stories/zakariya.js",
  "assets/js/sahaba/abubakr.js", "assets/js/sahaba/abuhurairah.js", "assets/js/sahaba/aishah.js",
  "assets/js/sahaba/ali.js", "assets/js/sahaba/bilal.js", "assets/js/sahaba/fatimah.js",
  "assets/js/sahaba/hamza.js", "assets/js/sahaba/ibnabbas.js", "assets/js/sahaba/khadijah.js",
  "assets/js/sahaba/khalid.js", "assets/js/sahaba/umar.js", "assets/js/sahaba/usman.js",
  "assets/js/sunnat/bathroom.js", "assets/js/sunnat/ghar.js", "assets/js/sunnat/jaagna.js",
  "assets/js/sunnat/khana.js", "assets/js/sunnat/libaas.js", "assets/js/sunnat/majlis.js",
  "assets/js/sunnat/masjid.js", "assets/js/sunnat/nikalna.js", "assets/js/sunnat/raat.js",
  "assets/js/sunnat/safai.js", "assets/js/sunnat/salaam.js", "assets/js/sunnat/sona.js",
  "assets/js/sunnat/wuzu.js",
  "assets/js/adab/ghussa.js", "assets/js/adab/haya.js", "assets/js/adab/padosi.js",
  "assets/js/adab/rahm.js", "assets/js/adab/sach.js", "assets/js/adab/waalidain.js",
  "assets/js/adab/zabaan.js",
  "assets/audio/adam/part-1-ro.mp3"
];

const SCOPE_URL = new URL("./", self.location.href);

// Decide how a request is handled. Pure function so tests can call it directly.
// Returns "bypass" | "network-first" | "cache-first" | "stale-while-revalidate".
function sukunRouteFor(urlString, method, mode, scopeHref) {
  if ((method || "GET").toUpperCase() !== "GET") return "bypass";

  let url;
  try { url = new URL(urlString); } catch (e) { return "bypass"; }
  if (url.protocol !== "https:" && url.protocol !== "http:") return "bypass";

  const path = url.pathname;

  // The AI companion must always be live, on any host. Never cache it.
  if (/\/api\/chat(\/|$)/i.test(path)) return "bypass";

  const scope = new URL(scopeHref || SCOPE_URL.href);
  if (url.origin === scope.origin) {
    if (!path.startsWith(scope.pathname)) return "bypass";
    if (/\/sw\.js$/i.test(path)) return "bypass";
    if (mode === "navigate" || path.endsWith("/") || /\.html?$/i.test(path)) return "network-first";
    // Scripts and styles always come from the network when online (the cache is only the offline
    // copy), so a new page can never be paired with an older stylesheet or script.
    if (/\.(m?js|css)$/i.test(path)) return "network-first";
    if (/\.(png|jpe?g|webp|gif|svg|ico|webmanifest|woff2?|mp3)$/i.test(path)) return "stale-while-revalidate";
    return "bypass";
  }

  // Word-by-word pages are cached by main.js itself (sukun-wbw-v1: 7-day TTL, page cap,
  // pruning). A second copy here would ignore that TTL and cap, so leave them alone.
  if (/^\/api\/wbw\//i.test(path)) return "bypass";
  // Hadith book JSON served through the Sukun Worker.
  if (/^\/api\/hadith\//i.test(path)) return "cache-first";
  // Quran text + translations (alquran.cloud).
  if (url.hostname === "api.alquran.cloud" && path.startsWith("/v1/")) return "cache-first";
  // Direct Hadith source, used only when the Worker is unreachable.
  if (url.hostname === "raw.githubusercontent.com" && path.startsWith("/fawazahmed0/hadith-api/")) return "cache-first";
  // Tafsir Ibn Kathir (spa5k/tafsir_api, MIT), pinned to a release so the text never changes;
  // only Ayahs a reader opened are kept, so they also open offline.
  if (url.hostname === "cdn.jsdelivr.net" && /^\/gh\/spa5k\/tafsir_api@v\d+\.\d+\.\d+\/tafsir\//.test(path)) return "cache-first";

  return "bypass";
}

// Shell files are stored without their query string (?v=3.6), so a version bump
// never leaves stale duplicates behind and offline lookups still find the file.
function shellKey(urlString) {
  const url = new URL(urlString);
  return url.origin + url.pathname;
}

function isCacheable(response) {
  return !!response && response.ok && (response.type === "basic" || response.type === "cors" || response.type === "default");
}

function offlineResponse() {
  return new Response(
    "<!DOCTYPE html><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
    "<title>Sukun — Offline</title><body style=\"font-family:system-ui,sans-serif;background:#f0f7fb;color:#1e354a;" +
    "display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px\">" +
    "<div><h1 style=\"color:#087f8c\">You are offline</h1><p>Sukun could not reach the internet and this page is not saved yet.</p>" +
    "<p>Please reconnect and try again.</p></div></body>",
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      value => { clearTimeout(timer); resolve(value); },
      error => { clearTimeout(timer); reject(error); }
    );
  });
}

async function networkFirst(event) {
  const request = event.request;
  const cache = await caches.open(SHELL_CACHE);
  const key = shellKey(request.url);

  const network = fetch(request, { cache: "no-cache" }).then(response => {
    if (isCacheable(response)) {
      const copy = response.clone();
      event.waitUntil(cache.put(key, copy).catch(() => {}));
    }
    return response;
  });
  // Keep the worker alive until the network copy is saved, even if the cache answered first.
  event.waitUntil(network.then(() => {}, () => {}));

  try {
    return await withTimeout(network, NETWORK_TIMEOUT_MS);
  } catch (e) {
    const cached = (await cache.match(key, { ignoreSearch: true })) ||
      (request.mode === "navigate" ? await cache.match(shellKey(new URL("index.html", SCOPE_URL).href)) : undefined) ||
      (request.mode === "navigate" ? await cache.match(shellKey(SCOPE_URL.href)) : undefined);
    if (cached) return cached;
    try {
      return await network;
    } catch (err) {
      if (request.mode === "navigate") return offlineResponse();
      throw err;
    }
  }
}

async function staleWhileRevalidate(event) {
  const request = event.request;
  const cache = await caches.open(SHELL_CACHE);
  const key = shellKey(request.url);
  const cached = await cache.match(key, { ignoreSearch: true });

  const network = fetch(request).then(response => {
    if (isCacheable(response)) {
      const copy = response.clone();
      return cache.put(key, copy).catch(() => {}).then(() => response);
    }
    return response;
  });

  if (cached) {
    event.waitUntil(network.then(() => {}, () => {}));
    return cached;
  }
  return network;
}

async function trimCache(cacheName, maxEntries) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys(); // oldest first
    for (let i = 0; i < keys.length - maxEntries; i++) {
      await cache.delete(keys[i]);
    }
  } catch (e) {}
}

async function cacheFirst(event) {
  const request = event.request;
  const cache = await caches.open(SCRIPTURE_CACHE);
  const cached = await cache.match(request.url);
  if (cached) return cached;

  const response = await fetch(request);
  if (isCacheable(response)) {
    const copy = response.clone();
    event.waitUntil(
      cache.put(request.url, copy)
        .then(() => trimCache(SCRIPTURE_CACHE, SCRIPTURE_MAX_ENTRIES))
        .catch(() => {})
    );
  }
  return response;
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // Add files one by one so a single missing file never blocks installation.
    await Promise.all(SHELL_FILES.map(async file => {
      try {
        const url = new URL(file, SCOPE_URL).href;
        const response = await fetch(new Request(url, { cache: "reload" }));
        if (isCacheable(response)) await cache.put(shellKey(url), response);
      } catch (e) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name =>
        (name.startsWith("sukun-shell-") && name !== SHELL_CACHE) ||
        (name.startsWith("sukun-scripture-") && name !== SCRIPTURE_CACHE))
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const route = sukunRouteFor(request.url, request.method, request.mode);
  if (route === "bypass") return; // let the browser handle it normally

  if (route === "network-first") event.respondWith(networkFirst(event));
  else if (route === "stale-while-revalidate") event.respondWith(staleWhileRevalidate(event));
  else if (route === "cache-first") event.respondWith(cacheFirst(event));
});

// Exposed for the PR 4 verification test (tests/pr4_pwa_verification.js).
self.sukunRouteFor = sukunRouteFor;
self.SUKUN_SW_VERSION = SW_VERSION;
