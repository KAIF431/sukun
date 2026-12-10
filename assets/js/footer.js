/* ==========================================================================
   SUKUN — Footer (every page): today's Hijri date, "Install Sukun app",
   "Share Sukun with family", "Back to top", and link groups that fold into
   accordions on phones. The footer reads fine without this script.
   ========================================================================== */
(function () {
  "use strict";

  const SITE_URL = "https://kaif431.github.io/sukun/";
  const MONTHS = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
    "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul Qa'dah", "Dhul Hijjah"];
  const BEHIND_ZONES = ["Asia/Kolkata", "Asia/Calcutta", "Asia/Karachi", "Asia/Dhaka", "Asia/Colombo", "Asia/Kathmandu", "Asia/Katmandu", "Asia/Thimphu"];

  // Same rule as the home ribbon and the Prayer Times page: the reader's saved
  // moon-sighting offset, or one day behind Makkah in South Asia until they choose.
  function hijriToday(now) {
    const d = now || new Date();
    // The Islamic day starts at Maghrib (maghrib.js), so after Maghrib this shows the next day's date.
    const g = typeof window !== "undefined" && window.SukunMaghrib ? window.SukunMaghrib.hijriDay(d) : { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
    let offset = 0;
    try {
      const raw = localStorage.getItem("sukun_hijri_offset_v1");
      if (raw === null) {
        const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (BEHIND_ZONES.includes(zone)) offset = -1;
      } else if (+raw === 1 || +raw === -1) offset = +raw;
    } catch (e) {}
    try {
      const p = {};
      new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" })
        .formatToParts(new Date(Date.UTC(g.y, g.m - 1, g.d) + offset * 86400000))
        .forEach(x => { p[x.type] = x.value; });
      const m = +p.month;
      if (!m || !MONTHS[m - 1]) return "";
      return `${+p.day} ${MONTHS[m - 1]} ${parseInt(p.year, 10)} AH`;
    } catch (e) {
      return "";
    }
  }

  // Offline support on every page: register the service worker at the site root, found from this script's own address.
  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || "";
  if ("serviceWorker" in navigator && SCRIPT_SRC) {
    window.addEventListener("load", () => {
      try {
        const base = SCRIPT_SRC.replace(/assets\/js\/footer\.js.*$/, "");
        if (base === SCRIPT_SRC) return;
        const scope = new URL(base, location.href).pathname;
        navigator.serviceWorker.register(scope + "sw.js", { scope }).catch(() => {});
      } catch (e) {}
    });
  }

  function toast(footer, msg) {
    let t = footer.querySelector(".sk-foot-toast");
    if (!t) {
      t = document.createElement("p");
      t.className = "sk-foot-toast";
      t.setAttribute("role", "status");
      footer.querySelector(".sk-footer-actions").after(t);
    }
    t.textContent = msg;
  }

  async function shareSite(footer) {
    const data = {
      title: "Sukun",
      text: "Sukun: the Quran, Hadith and authentic Duas in one calm place. Free, with no ads.",
      url: SITE_URL
    };
    let shareFailed = false;
    if (navigator.share) {
      try { await navigator.share(data); return; }
      catch (e) { if (e && e.name === "AbortError") return; shareFailed = true; }
    }
    try {
      await navigator.clipboard.writeText(SITE_URL);
      toast(footer, shareFailed ? "Sharing is not available here. Link copied." : "Link copied. Paste it in WhatsApp for your family.");
    } catch (e) {
      // A pop-up opened after an await is blocked, so offer a link the reader can tap instead.
      toast(footer, "Sharing is not available here. ");
      const t = footer.querySelector(".sk-foot-toast");
      const a = document.createElement("a");
      a.href = "https://wa.me/?text=" + encodeURIComponent(data.text + " " + SITE_URL);
      a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Share on WhatsApp";
      if (t) t.appendChild(a);
    }
  }

  function syncInstall(btn) {
    const I = window.SukunInstall;
    btn.hidden = !(I && I.available);
  }

  // If an older service worker served an older polish.css with this newer page, reload once
  // (the new service worker has taken over by then, so the reload gets matching files).
  const CSS_BUILD = "25";
  function checkCssBuild() {
    try {
      const b = getComputedStyle(document.documentElement).getPropertyValue("--sk-build").trim();
      if (b === CSS_BUILD) { sessionStorage.removeItem("sukun_css_reload"); return; }
      const tries = +(sessionStorage.getItem("sukun_css_reload") || 0);
      if (tries >= 2) return;
      sessionStorage.setItem("sukun_css_reload", String(tries + 1));
      let done = false;
      const go = () => { if (!done) { done = true; location.reload(); } };
      const sw = navigator.serviceWorker;
      if (sw && sw.controller) {
        sw.addEventListener("controllerchange", go, { once: true });
        sw.getRegistration().then(r => { if (r) r.update().catch(() => {}); }).catch(() => {});
        setTimeout(go, 6000);
      } else go();
    } catch (e) {}
  }

  function init() {
    checkCssBuild();
    const footer = document.querySelector(".sk-footer");
    if (!footer) return;

    const hijri = footer.querySelector("[data-hijri]");
    const showHijri = () => { const text = hijriToday(); if (hijri && text) { hijri.textContent = text; hijri.hidden = false; } };
    showHijri();
    if (hijri && window.SukunMaghrib) window.SukunMaghrib.onChange(showHijri);

    const share = footer.querySelector("[data-share-site]");
    if (share) share.addEventListener("click", () => shareSite(footer));

    const install = footer.querySelector("[data-install]");
    if (install) {
      install.addEventListener("click", () => {
        if (window.SukunInstall && typeof window.SukunInstall.prompt === "function") window.SukunInstall.prompt();
      });
      syncInstall(install);
      // The install script may learn it can offer an install after this runs.
      ["sukun-install-available", "beforeinstallprompt", "appinstalled"].forEach(ev =>
        window.addEventListener(ev, () => setTimeout(() => syncInstall(install), 0)));
    }

    const top = footer.querySelector("[data-totop]");
    if (top) {
      top.addEventListener("click", () => {
        const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
        const target = document.querySelector(".brand-logo, a, button");
        if (target) setTimeout(() => target.focus({ preventScroll: true }), reduce ? 0 : 400);
      });
    }

    // Phones: link groups fold into accordions. Wider screens: always open.
    const groups = [...footer.querySelectorAll("details.sk-footer-col")];
    if (groups.length && window.matchMedia) {
      const mq = matchMedia("(max-width: 640px)");
      const apply = () => groups.forEach(g => { g.open = !mq.matches; });
      apply();
      if (mq.addEventListener) mq.addEventListener("change", apply);
      groups.forEach(g => g.querySelector("summary").addEventListener("click", e => { if (!mq.matches) e.preventDefault(); }));
    }
  }

  window.SukunFooter = { hijriToday };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
