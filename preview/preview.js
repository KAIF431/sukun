/* ==========================================================================
   SUKUN — Home design previews (preview/home-a|b|c.html only; not linked, not cached)
   Fills the same content as the live home: today's Masnoon Dua, the Hadith of the Day,
   Continue reading + My Hasanat (this device), the next prayer (if a city is saved)
   and the 99 Names sphere. Text comes only from the site's own verified data files.
   ========================================================================== */
(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const dayNumber = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  const pick = (list, d) => list[((dayNumber(d) % list.length) + list.length) % list.length];
  const set = (sel, v) => $$(sel).forEach(el => { el.textContent = v; });

  function addScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.body.appendChild(s); });
  }
  function addCss(href) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.appendChild(l); }

  // ---- Daily Masnoon Dua ----
  let duaIdx = 0;
  function showDua(d) {
    set("[data-dua-title]", d.title);
    set("[data-dua-ar]", d.arabic);
    set("[data-dua-roman]", d.roman);
    set("[data-dua-en]", d.english);
    set("[data-dua-ref]", d.reference);
  }
  if (window.SukunPreviewDuas && window.SukunPreviewDuas.length) {
    const L = window.SukunPreviewDuas;
    duaIdx = L.indexOf(pick(L, new Date()));
    showDua(L[duaIdx]);
    $$("[data-dua-next]").forEach(b => b.addEventListener("click", () => { duaIdx = (duaIdx + 1) % L.length; showDua(L[duaIdx]); }));
  }

  // ---- Hadith of the Day ----
  addScript("assets/js/daily-hadith-data.js?v=1").then(() => {
    const h = pick(window.SukunDailyHadith || [], new Date());
    if (!h) return;
    set("[data-hadith-topic]", h.topic || "");
    set("[data-hadith-en]", h.english);
    set("[data-hadith-ref]", h.reference);
  }).catch(() => {});

  // ---- Continue reading + My Hasanat ----
  let store = null;
  try { store = JSON.parse(localStorage.getItem("sukun_reading_v1") || "null"); } catch (e) {}
  const now = new Date();
  const todayKey = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  const total = store && +store.total || 0, today = store && store.days && +store.days[todayKey] || 0;
  set("[data-has-total]", "+" + total.toLocaleString());
  set("[data-has-today]", "+" + today.toLocaleString());
  const ctx = store && store.last && store.contexts && store.contexts[store.last];
  if (ctx) {
    set("[data-cont-title]", ctx.title || "Continue reading");
    set("[data-cont-sub]", ctx.lastLabel ? "Stopped at " + ctx.lastLabel : "Not started yet");
    set("[data-cont-btn]", "Continue");
  }

  // ---- Greeting and next prayer (design C) ----
  const hr = now.getHours();
  set("[data-greet]", hr < 5 ? "Peaceful night" : hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : hr < 20 ? "Good evening" : "Peaceful night");
  if (window.SukunFooter && window.SukunFooter.hijriToday) set("[data-hijri]", window.SukunFooter.hijriToday());
  else document.addEventListener("DOMContentLoaded", () => { if (window.SukunFooter) set("[data-hijri]", window.SukunFooter.hijriToday()); });
  (function nextPrayer() {
    const el = $("[data-next-prayer]");
    if (!el) return;
    const pad = n => String(n).padStart(2, "0");
    const want = `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}`;
    let day = null;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.indexOf("sukun_prayer_month_v1_") !== 0) continue;
        const m = JSON.parse(localStorage.getItem(k) || "null");
        if (m && m.days && m.days[want]) { day = m.days[want]; break; }
      }
    } catch (e) {}
    if (!day) return;
    const mins = hr * 60 + now.getMinutes();
    const order = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    for (const p of order) {
      const t = /^(\d{1,2}):(\d{2})/.exec(day.t[p] || "");
      if (!t) continue;
      const at = +t[1] * 60 + +t[2];
      if (at > mins) {
        const h12 = ((+t[1] + 11) % 12) + 1, ap = +t[1] < 12 ? "am" : "pm";
        const left = at - mins;
        el.innerHTML = `<strong>${p}</strong> at ${h12}:${t[2]} ${ap} <span>· in ${left >= 60 ? Math.floor(left / 60) + " h " : ""}${left % 60} min</span>`;
        return;
      }
    }
    el.innerHTML = "<strong>Fajr</strong> <span>· tomorrow</span>";
  })();

  // ---- Search (preview only: goes to the live home) ----
  $$("form[data-search]").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); location.href = "./"; }));

  // ---- 99 Names sphere, loaded near view ----
  const host = $("#previewSphere");
  if (host && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      if (!entries.some(x => x.isIntersecting)) return;
      io.disconnect();
      addCss("assets/css/asma3d.css?v=1");
      addScript("assets/js/asma-data.js?v=1").then(() => addScript("assets/js/asma3d.js?v=4")).then(() => {
        let saved = new Set();
        try { saved = new Set(JSON.parse(localStorage.getItem("sukun_asma_saved_v1") || "[]")); } catch (e) {}
        host.innerHTML = "";
        window.SukunAsma3D.mount(host, { names: window.SukunAsmaData.names, esc, isSaved: n => saved.has(n), open: n => { location.href = "asma.html#" + n; } });
      }).catch(() => { host.innerHTML = '<p class="pv-muted">The sphere could not load. <a href="asma.html">Open 99 Names</a></p>'; });
    }, { rootMargin: "300px 0px" });
    io.observe(host);
  }
})();
