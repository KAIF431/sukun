/* ==========================================================================
   SUKUN — Search the Quran by word (lazy-loaded on "Search in Quran" tab)
   Uses alquran.cloud: en.sahih for English words, ur.jalandhry for Urdu words.
   ========================================================================== */
(function () {
  "use strict";

  const PAGE_SIZE = 50;
  const DEBOUNCE_MS = 350;
  const CACHE = new Map();

  let debounceTimer = null;
  let activeSeq = 0;
  let state = { query: "", edition: "en.sahih", matches: [], page: 0 };

  function detectEdition(query) {
    return /[\u0600-\u06FF\u0750-\u077F]/.test(query || "") ? "ur.jalandhry" : "en.sahih";
  }

  function buildSearchUrl(word, edition) {
    return `https://api.alquran.cloud/v1/search/${encodeURIComponent(word)}/all/${encodeURIComponent(edition)}`;
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function appendHighlighted(parent, text, query) {
    const str = String(text || "");
    const q = String(query || "").trim();
    if (!q) {
      parent.textContent = str;
      return;
    }
    const re = new RegExp("(" + escapeRegExp(q) + ")", "gi");
    let last = 0;
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) parent.appendChild(document.createTextNode(str.slice(last, m.index)));
      const mark = document.createElement("mark");
      mark.className = "qs-mark";
      mark.textContent = m[0];
      parent.appendChild(mark);
      last = re.lastIndex;
      if (m[0].length === 0) break;
    }
    if (last < str.length) parent.appendChild(document.createTextNode(str.slice(last)));
  }

  function render() {
    const box = document.getElementById("drawerQsearchResults");
    if (!box) return;
    box.innerHTML = "";

    if (!state.query) {
      const p = document.createElement("p");
      p.className = "qs-status";
      p.textContent = "Type at least 2 characters in English or Urdu to search across all 6,236 Ayahs.";
      box.appendChild(p);
      return;
    }

    const total = state.matches.length;
    if (total === 0) {
      const p = document.createElement("p");
      p.className = "qs-status";
      p.textContent = state.edition === "en.sahih"
        ? `No Ayahs found for "${state.query}". Search uses the English and Urdu translations, so try an English word (like mercy or patience) or type in Urdu.`
        : `No Ayahs found for "${state.query}".`;
      box.appendChild(p);
      return;
    }

    const start = state.page * PAGE_SIZE;
    const end = Math.min(total, start + PAGE_SIZE);
    const slice = state.matches.slice(start, end);

    const meta = document.createElement("div");
    meta.className = "qs-meta";
    const countSpan = document.createElement("span");
    countSpan.textContent = total > PAGE_SIZE
      ? `Showing ${start + 1}–${end} of ${total} results`
      : `${total} result${total === 1 ? "" : "s"}`;
    const srcSpan = document.createElement("span");
    srcSpan.textContent = state.edition === "ur.jalandhry" ? "Urdu (Jalandhry)" : "English (Saheeh Intl.)";
    meta.appendChild(countSpan);
    meta.appendChild(srcSpan);
    box.appendChild(meta);

    const list = document.createElement("div");
    list.className = "qs-list";
    const isUrdu = state.edition === "ur.jalandhry";

    slice.forEach(item => {
      const surahNum = item.surah && item.surah.number ? item.surah.number : 1;
      const surahName = item.surah && item.surah.englishName ? item.surah.englishName : `Surah ${surahNum}`;
      const ayahNum = item.numberInSurah || 1;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qs-item";
      btn.dataset.surah = String(surahNum);
      btn.dataset.ayah = String(ayahNum);

      const ref = document.createElement("span");
      ref.className = "qs-item-ref";
      ref.textContent = `${surahName} (${surahNum}:${ayahNum})`;

      const txt = document.createElement("span");
      txt.className = "qs-item-text" + (isUrdu ? " is-urdu" : "");
      appendHighlighted(txt, item.text || "", state.query);

      btn.appendChild(ref);
      btn.appendChild(txt);
      btn.addEventListener("click", function () {
        if (typeof window.closeQuranDrawer === "function") window.closeQuranDrawer();
        if (typeof window.openSavedAyah === "function") window.openSavedAyah(surahNum, ayahNum);
      });
      list.appendChild(btn);
    });
    box.appendChild(list);

    if (total > PAGE_SIZE) {
      const totalPages = Math.ceil(total / PAGE_SIZE);
      const pager = document.createElement("div");
      pager.className = "qs-pager";

      const prev = document.createElement("button");
      prev.type = "button";
      prev.className = "qs-pager-btn";
      prev.textContent = "← Previous 50";
      prev.disabled = state.page === 0;
      prev.addEventListener("click", function () {
        state.page = Math.max(0, state.page - 1);
        render();
        focusPager(".qs-pager-btn:first-of-type");
      });

      const pageInfo = document.createElement("span");
      pageInfo.textContent = `Page ${state.page + 1} of ${totalPages}`;

      const next = document.createElement("button");
      next.type = "button";
      next.className = "qs-pager-btn";
      next.textContent = "Next 50 →";
      next.disabled = state.page >= totalPages - 1;
      next.addEventListener("click", function () {
        state.page = Math.min(totalPages - 1, state.page + 1);
        render();
        focusPager(".qs-pager-btn:last-of-type");
      });

      pager.appendChild(prev);
      pager.appendChild(pageInfo);
      pager.appendChild(next);
      box.appendChild(pager);
    }
  }

  function focusPager(selector) {
    const box = document.getElementById("drawerQsearchResults");
    if (!box) return;
    let target = box.querySelector(selector);
    if (!target || target.disabled) target = box.querySelector(".qs-pager-btn:not([disabled])");
    if (target && typeof target.focus === "function") target.focus();
  }

  async function runSearch(rawQuery) {
    const q = String(rawQuery || "").trim();
    const box = document.getElementById("drawerQsearchResults");
    if (q.length < 2) {
      ++activeSeq;
      state = { query: "", edition: "en.sahih", matches: [], page: 0 };
      render();
      return;
    }

    const edition = detectEdition(q);
    const cacheKey = `${edition}:${q.toLowerCase()}`;
    const seq = ++activeSeq;

    if (CACHE.has(cacheKey)) {
      state = { query: q, edition, matches: CACHE.get(cacheKey), page: 0 };
      render();
      return;
    }

    if (box) {
      box.innerHTML = "";
      const p = document.createElement("p");
      p.className = "qs-status";
      p.textContent = `Searching Quran for "${q}"…`;
      box.appendChild(p);
    }

    try {
      const res = await fetch(buildSearchUrl(q, edition));
      if (res.status === 404) {
        CACHE.set(cacheKey, []);
        if (seq === activeSeq) {
          state = { query: q, edition, matches: [], page: 0 };
          render();
        }
        return;
      }
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      const matches = (json && json.data && Array.isArray(json.data.matches)) ? json.data.matches : [];
      CACHE.set(cacheKey, matches);
      if (seq === activeSeq) {
        state = { query: q, edition, matches, page: 0 };
        render();
      }
    } catch (e) {
      if (seq === activeSeq && box) {
        box.innerHTML = "";
        const p = document.createElement("p");
        p.className = "qs-status";
        p.textContent = "Could not search the Quran right now. Check your connection and try again.";
        box.appendChild(p);
      }
    }
  }

  function onQuery(rawQuery) {
    clearTimeout(debounceTimer);
    const q = String(rawQuery || "").trim();
    if (!q || q.length < 2) {
      runSearch(q);
      return;
    }
    debounceTimer = setTimeout(() => runSearch(q), DEBOUNCE_MS);
  }

  window.SukunQuranSearch = {
    PAGE_SIZE,
    DEBOUNCE_MS,
    detectEdition,
    buildSearchUrl,
    onQuery,
    runSearch
  };
})();
