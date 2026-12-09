/* ==========================================================================
   SUKUN — On-Demand Ayah Tafsir Viewer
   Fetches from spa5k/tafsir_api (MIT Licence) via jsDelivr CDN on tap only.
   ========================================================================== */
(function () {
  "use strict";

  const CDN_BASE = "https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.2.3/tafsir/";
  const EDITIONS = {
    en: {
      key: "en",
      label: "English (Ibn Kathir)",
      slug: "en-tafisr-ibn-kathir",
      fallbacks: [],
      source: "Tafsir Ibn Kathir (English) · Source: spa5k/tafsir_api (MIT Licence, via QUL / Tarteel)"
    },
    ur: {
      key: "ur",
      label: "Urdu (Ibn Kathir · اردو)",
      slug: "ur-tafseer-ibn-e-kaseer",
      fallbacks: ["tafseer-ibn-e-kaseer-urdu"],
      source: "Tafsir Ibn Kathir (Urdu) · Source: spa5k/tafsir_api (MIT Licence, via Quran.com)"
    }
  };

  const cache = new Map();
  let activeLang = "en";
  let activeSurah = 1;
  let activeAyah = 1;
  let lastTrigger = null;

  function buildUrl(slug, surah, ayah) {
    return `${CDN_BASE}${encodeURIComponent(slug)}/${Number(surah)}/${Number(ayah)}.json`;
  }

  async function fetchEdition(langKey, surah, ayah) {
    const ed = EDITIONS[langKey] || EDITIONS.en;
    const cacheKey = `${ed.key}:${surah}:${ayah}`;
    if (cache.has(cacheKey)) return cache.get(cacheKey);

    const slugs = [ed.slug].concat(ed.fallbacks || []);
    let lastErr = null;
    for (let i = 0; i < slugs.length; i++) {
      try {
        const res = await fetch(buildUrl(slugs[i], surah, ayah));
        if (!res.ok) throw new Error("HTTP " + res.status);
        const json = await res.json();
        const text = json && typeof json.text === "string" ? json.text.trim() : "";
        if (!text) throw new Error("Empty tafsir");
        const record = { text, source: ed.source, slug: slugs[i] };
        cache.set(cacheKey, record);
        return record;
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error("Could not load Tafsir");
  }

  function ensureModal() {
    let backdrop = document.getElementById("skTafsirModal");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "skTafsirModal";
    backdrop.className = "sk-tafsir-backdrop";
    backdrop.hidden = true;

    const dialog = document.createElement("div");
    dialog.className = "sk-tafsir-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "skTafsirTitle");

    const head = document.createElement("div");
    head.className = "sk-tafsir-head";
    const title = document.createElement("h2");
    title.id = "skTafsirTitle";
    title.className = "sk-tafsir-title";
    title.textContent = "Tafsir Ibn Kathir";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "sk-tafsir-close";
    closeBtn.setAttribute("aria-label", "Close Tafsir panel");
    closeBtn.textContent = "Close";
    head.appendChild(title);
    head.appendChild(closeBtn);

    const tabs = document.createElement("div");
    tabs.className = "sk-tafsir-tabs";
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", "Tafsir language");
    ["en", "ur"].forEach(k => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sk-tafsir-tab";
      b.dataset.tafsirLang = k;
      b.setAttribute("aria-pressed", String(k === activeLang));
      b.textContent = EDITIONS[k].label;
      tabs.appendChild(b);
    });

    const body = document.createElement("div");
    body.id = "skTafsirBody";
    body.className = "sk-tafsir-body";

    const foot = document.createElement("div");
    foot.id = "skTafsirFoot";
    foot.className = "sk-tafsir-foot";
    foot.textContent = EDITIONS.en.source;

    dialog.appendChild(head);
    dialog.appendChild(tabs);
    dialog.appendChild(body);
    dialog.appendChild(foot);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) close();
    });
    tabs.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-tafsir-lang]");
      if (!btn) return;
      activeLang = btn.dataset.tafsirLang === "ur" ? "ur" : "en";
      tabs.querySelectorAll("[data-tafsir-lang]").forEach(x => {
        x.setAttribute("aria-pressed", String(x.dataset.tafsirLang === activeLang));
      });
      loadCurrent();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !backdrop.hidden) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        close();
      }
    }, { capture: true });

    return backdrop;
  }

  function renderText(text, isUrdu, sourceText) {
    const body = document.getElementById("skTafsirBody");
    const foot = document.getElementById("skTafsirFoot");
    if (!body) return;
    body.classList.toggle("is-urdu", Boolean(isUrdu));
    body.innerHTML = "";
    const parts = String(text || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
    if (!parts.length) {
      const p = document.createElement("p");
      p.className = "sk-tafsir-para";
      p.textContent = "No Tafsir entry was found for this Ayah.";
      body.appendChild(p);
    } else {
      parts.forEach(chunk => {
        const p = document.createElement("p");
        p.className = "sk-tafsir-para";
        p.textContent = chunk;
        body.appendChild(p);
      });
    }
    if (foot) foot.textContent = sourceText || "";
  }

  function renderError() {
    const body = document.getElementById("skTafsirBody");
    const foot = document.getElementById("skTafsirFoot");
    if (!body) return;
    body.classList.remove("is-urdu");
    body.innerHTML = "";
    const p = document.createElement("p");
    p.className = "sk-tafsir-status";
    p.textContent = navigator.onLine === false
      ? "You appear to be offline. Connect to the internet to load Tafsir for this Ayah."
      : "Could not load Tafsir right now. Please check your connection and try again.";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "sk-tafsir-retry";
    retry.textContent = "Try again";
    retry.addEventListener("click", loadCurrent);
    body.appendChild(p);
    body.appendChild(retry);
    if (foot) foot.textContent = (EDITIONS[activeLang] || EDITIONS.en).source;
  }

  async function loadCurrent() {
    const s = activeSurah, a = activeAyah, lang = activeLang;
    const body = document.getElementById("skTafsirBody");
    const title = document.getElementById("skTafsirTitle");
    const foot = document.getElementById("skTafsirFoot");
    if (title) title.textContent = `Tafsir Ibn Kathir — Surah ${s}, Ayah ${a}`;
    if (foot) foot.textContent = (EDITIONS[lang] || EDITIONS.en).source;
    if (body) {
      body.classList.toggle("is-urdu", lang === "ur");
      body.innerHTML = "";
      const p = document.createElement("p");
      p.className = "sk-tafsir-status";
      p.textContent = "Loading Tafsir…";
      body.appendChild(p);
    }
    try {
      const rec = await fetchEdition(lang, s, a);
      if (activeSurah === s && activeAyah === a && activeLang === lang) {
        renderText(rec.text, lang === "ur", rec.source);
      }
    } catch (e) {
      if (activeSurah === s && activeAyah === a && activeLang === lang) {
        renderError();
      }
    }
  }

  function close() {
    const backdrop = document.getElementById("skTafsirModal");
    if (backdrop) backdrop.hidden = true;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      try { lastTrigger.focus({ preventScroll: true }); } catch (e) {}
    }
    lastTrigger = null;
  }

  function open(surahNum, ayahNum) {
    activeSurah = Number(surahNum) || 1;
    activeAyah = Number(ayahNum) || 1;
    lastTrigger = document.activeElement;
    const backdrop = ensureModal();
    backdrop.hidden = false;
    loadCurrent();
    const closeBtn = backdrop.querySelector(".sk-tafsir-close");
    if (closeBtn) {
      try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  window.SukunTafsir = { open, close, fetchEdition, buildUrl, EDITIONS };
})();
