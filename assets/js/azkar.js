/* ==========================================================================
   SUKUN — Morning & Evening Azkar page (azkar.html only)
   Data: assets/js/azkar-data.js (Hisn al-Muslim; see its "about" and "source").
   Counts are kept per day on this device only.
   ========================================================================== */
(function () {
  "use strict";

  const STATE_KEY = "sukun_azkar_progress_v1";
  const PREFS_KEY = "sukun_azkar_prefs_v1";

  // ---------- Pure helpers (also used by tests/azkar_verification.js) ----------
  function itemsFor(items, tab) {
    return items.filter(i => i.when === "both" || i.when === tab);
  }

  // Morning Azkar are read after Fajr and evening ones after Asr, so before 3 PM
  // the page opens on Morning and from 3 PM on Evening.
  function defaultTab(hour) {
    return hour >= 4 && hour < 15 ? "morning" : "evening";
  }

  function localDay(d) {
    const x = d || new Date();
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  }

  // A saved state from another day starts fresh.
  function freshState(saved, today) {
    if (saved && saved.day === today && saved.morning && saved.evening) return saved;
    return { day: today, morning: {}, evening: {} };
  }

  function countLabel(n) {
    return n === 1 ? "Read once" : `Read ${n} times`;
  }

  window.SukunAzkar = { itemsFor, defaultTab, localDay, freshState, countLabel };

  if (typeof document === "undefined" || !document.getElementById("azkarApp")) return;

  const data = window.SukunAzkarData;
  const $ = id => document.getElementById(id);
  const els = {
    list: $("azkarList"), tabs: document.querySelectorAll(".azkar-tab"), progressText: $("azkarProgressText"),
    bar: $("azkarProgressBar"), reset: $("azkarReset"), done: $("azkarDone"), showTr: $("azkarShowTr"), showEn: $("azkarShowEn"),
    live: $("azkarLiveStatus")
  };
  function announce(msg) {
    if (els.live && msg) els.live.textContent = msg;
  }
  if (!data || !Array.isArray(data.items)) {
    els.list.innerHTML = '<p class="azkar-error">The Azkar could not be loaded. Please reload the page.</p>';
    return;
  }

  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k) || "null") || fallback; } catch (e) { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let state = freshState(read(STATE_KEY, null), localDay());
  const prefs = { tr: true, en: true, ...read(PREFS_KEY, {}) };
  const fromHash = location.hash.replace("#", "");
  let tab = fromHash === "morning" || fromHash === "evening" ? fromHash : defaultTab(new Date().getHours());

  function applyPrefs() {
    els.showTr.checked = !!prefs.tr;
    els.showEn.checked = !!prefs.en;
    document.body.classList.toggle("azkar-hide-tr", !prefs.tr);
    document.body.classList.toggle("azkar-hide-en", !prefs.en);
  }

  function cardHtml(item, index) {
    const done = Math.min(state[tab][item.id] || 0, item.count);
    const finished = done >= item.count;
    const details = (item.virtue ? `<p><strong>Virtue:</strong> ${esc(item.virtue)}</p>` : "") +
      `<p><strong>Source:</strong> ${esc(item.source)}</p>`;
    return `<article class="azkar-card${finished ? " is-done" : ""}" id="zikr-${item.id}" data-id="${item.id}">
  <div class="azkar-card-top">
    <span class="azkar-num">${index + 1}</span>
    <span class="azkar-times">${esc(item.countText || countLabel(item.count))}</span>
    ${item.quran ? `<span class="azkar-quran">${esc(item.quran)}</span>` : ""}
  </div>
  ${item.pre ? `<p class="azkar-pre" lang="ar" dir="rtl">${esc(item.pre)}</p>` : ""}
  <p class="azkar-ar" lang="ar" dir="rtl">${esc(item.ar)}</p>
  ${item.tr ? `<p class="azkar-tr">${esc(item.tr)}</p>` : ""}
  <p class="azkar-en">${esc(item.en)}</p>
  <details class="azkar-more"><summary>${item.virtue ? "Virtue and source" : "Source"}</summary>${details}</details>
  <button type="button" class="azkar-count" data-id="${item.id}" aria-label="Count one recitation">
    <span class="azkar-count-label">${finished ? "Completed" : "Tap after each recitation"}</span>
    <span class="azkar-count-num"><span class="azkar-count-done">${done}</span> / ${item.count}</span>
  </button>
</article>`;
  }

  function updateProgress() {
    const list = itemsFor(data.items, tab);
    const finished = list.filter(i => (state[tab][i.id] || 0) >= i.count).length;
    els.progressText.textContent = `${finished} of ${list.length} completed`;
    els.bar.style.width = `${Math.round((finished / list.length) * 100)}%`;
    els.bar.parentElement.setAttribute("aria-valuenow", String(finished));
    els.bar.parentElement.setAttribute("aria-valuemax", String(list.length));
    els.done.hidden = finished !== list.length;
    els.done.textContent = finished === list.length
      ? `Alhamdulillah — all ${tab} Azkar are completed for today.` : "";
  }

  function render() {
    els.tabs.forEach(b => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    els.list.innerHTML = itemsFor(data.items, tab).map(cardHtml).join("");
    updateProgress();
  }

  function count(id) {
    const item = data.items.find(i => i.id === id);
    if (!item) return;
    // A new day may have started while the page was open.
    const today = localDay();
    if (state.day !== today) { state = freshState(null, today); render(); }
    const now = state[tab][id] || 0;
    if (now >= item.count) return;
    state[tab][id] = now + 1;
    write(STATE_KEY, state);
    const card = document.getElementById("zikr-" + id);
    card.querySelector(".azkar-count-done").textContent = String(now + 1);
    if (navigator.vibrate) { try { navigator.vibrate(now + 1 >= item.count ? [20, 60, 20] : 12); } catch (e) {} }
    if (now + 1 >= item.count) {
      card.classList.add("is-done");
      card.querySelector(".azkar-count-label").textContent = "Completed";
      updateProgress();
      announce(`Completed zikr ${now + 1} of ${item.count}. ${els.progressText.textContent}.`);
      // Bring the next unfinished one into view.
      const next = [...els.list.querySelectorAll(".azkar-card:not(.is-done)")].find(c => c.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_PRECEDING);
      if (next) setTimeout(() => next.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
    } else {
      announce(`${now + 1} of ${item.count}`);
    }
  }

  els.list.addEventListener("click", e => {
    const btn = e.target.closest(".azkar-count");
    if (btn) count(+btn.dataset.id);
  });
  const tabArr = [...els.tabs];
  tabArr.forEach((b, idx) => {
    b.addEventListener("click", () => {
      tab = b.dataset.tab;
      history.replaceState(null, "", "#" + tab);
      render();
      announce(`Showing ${tab} Azkar, ${itemsFor(data.items, tab).length} items.`);
    });
    b.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const nextTab = tabArr[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabArr.length) % tabArr.length];
      if (nextTab) { nextTab.focus(); nextTab.click(); }
    });
  });
  els.reset.addEventListener("click", () => {
    if (!confirm(`Start the ${tab} Azkar again from zero?`)) return;
    state[tab] = {};
    write(STATE_KEY, state);
    render();
    announce(`${tab} Azkar counter reset to zero.`);
  });
  els.showTr.addEventListener("change", () => { prefs.tr = els.showTr.checked; write(PREFS_KEY, prefs); applyPrefs(); });
  els.showEn.addEventListener("change", () => { prefs.en = els.showEn.checked; write(PREFS_KEY, prefs); applyPrefs(); });

  applyPrefs();
  render();
})();
