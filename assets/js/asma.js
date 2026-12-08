/* ==========================================================================
   SUKUN — 99 Names of Allah page (asma.html only)
   Data: assets/js/asma-data.js (from Sukun's own Asma-ul-Husna project; see "about").
   ========================================================================== */
(function () {
  "use strict";

  // ---------- Pure helpers (also used by tests/asma_verification.js) ----------
  function bareArabic(s) {
    return String(s || "").replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "").replace(/[ٱأإآ]/g, "ا");
  }
  function simplify(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['’`-]/g, "").replace(/\s+/g, " ").trim();
  }
  // Match by number, Arabic (with or without vowel marks), transliteration (with or without
  // "Al-"/"Ar-" etc.), English or Urdu meaning.
  function matches(name, query) {
    const q = String(query || "").trim();
    if (!q) return true;
    if (/^\d+$/.test(q)) return name.n === +q;
    const qa = bareArabic(q);
    if (/[؀-ۿ]/.test(q)) return bareArabic(name.ar).includes(qa) || name.ur.includes(q);
    const qs = simplify(q);
    const tr = simplify(name.tr), trCore = tr.replace(/^(a[lnrtszd]|as|ash|ad|adh|at|az|an|ar)\s*/, "");
    return tr.includes(qs) || trCore.startsWith(qs.replace(/^(a[lnrtszd]|as|ash|ad|adh|at|az|an|ar)\s*/, "")) || simplify(name.en).includes(qs);
  }
  function filterNames(names, query, cat) {
    return names.filter(n => (!cat || cat === "all" || n.cat === cat) && matches(n, query));
  }

  window.SukunAsma = { bareArabic, simplify, matches, filterNames };

  if (typeof document === "undefined" || !document.getElementById("asmaApp")) return;

  const data = window.SukunAsmaData;
  const $ = id => document.getElementById(id);
  const grid = $("asmaGrid"), search = $("asmaSearch"), chips = $("asmaChips"), count = $("asmaCount");
  const dialog = $("asmaDialog"), body = $("asmaDialogBody");
  if (!data || !Array.isArray(data.names)) {
    grid.innerHTML = '<p class="azkar-error">The Names could not be loaded. Please reload the page.</p>';
    return;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let cat = "all";

  chips.innerHTML = [["all", "All 99"], ...Object.entries(data.categories)]
    .map(([k, v]) => `<button type="button" data-cat="${k}" class="${k === "all" ? "is-active" : ""}" aria-pressed="${k === "all"}">${esc(v)}</button>`).join("");

  function render() {
    const list = filterNames(data.names, search.value, cat);
    count.textContent = list.length === 99 ? "" : `${list.length} of 99 Names`;
    grid.innerHTML = list.length ? list.map(n => `<button type="button" class="asma-card" data-n="${n.n}" aria-label="${n.n}. ${esc(n.tr)} — ${esc(n.en)}">
  <span class="asma-no">${n.n}</span>
  <span class="asma-ar" lang="ar" dir="rtl">${esc(n.ar)}</span>
  <span class="asma-tr">${esc(n.tr)}</span>
  <span class="asma-en">${esc(n.en)}</span>
  <span class="asma-ur" lang="ur" dir="rtl">${esc(n.ur)}</span>
</button>`).join("") : '<p class="asma-empty">No Name matches your search.</p>';
  }

  // Arabic pronunciation uses the device's own Arabic voice. Without one, no button is shown,
  // so a Name is never read aloud by an English voice.
  function arabicVoice() {
    if (!("speechSynthesis" in window)) return null;
    return speechSynthesis.getVoices().find(v => /^ar([-_]|$)/i.test(v.lang)) || null;
  }

  function open(nNum) {
    const n = data.names.find(x => x.n === nNum);
    if (!n) return;
    const voice = arabicVoice();
    body.innerHTML = `<p class="asma-d-no">Name ${n.n} of 99 · ${esc(data.categories[n.cat])}</p>
  <p class="asma-d-ar" lang="ar" dir="rtl">${esc(n.ar)}</p>
  <h2 class="asma-d-tr" id="asmaDialogTitle">${esc(n.tr)}</h2>
  <p class="asma-d-en">${esc(n.en)}</p>
  <p class="asma-d-ur" lang="ur" dir="rtl">${esc(n.ur)}</p>
  ${voice ? `<button type="button" class="prayer-geo asma-listen" data-say="${n.n}">Listen (Arabic)</button>` : ""}
  <div class="asma-d-ex"><p>${esc(n.exEn)}</p><p lang="ur" dir="rtl">${esc(n.exUr)}</p></div>
  ${n.refs.length ? `<p class="asma-d-refs"><strong>In the Quran:</strong> ${n.refs.map(r => esc(r.label)).join(" · ")}</p>` : ""}
  <p class="asma-d-src">From the list of 99 Names in Jami' at-Tirmidhi 3507.</p>
  <div class="asma-d-nav">
    <button type="button" class="azkar-reset" data-go="${n.n === 1 ? 99 : n.n - 1}">← Previous</button>
    <button type="button" class="azkar-reset" data-go="${n.n === 99 ? 1 : n.n + 1}">Next →</button>
  </div>`;
    if (!dialog.open) dialog.showModal();
    history.replaceState(null, "", "#" + n.n);
  }

  grid.addEventListener("click", e => {
    const c = e.target.closest(".asma-card");
    if (c) open(+c.dataset.n);
  });
  body.addEventListener("click", e => {
    const go = e.target.closest("[data-go]");
    if (go) { open(+go.dataset.go); return; }
    const say = e.target.closest("[data-say]");
    if (say) {
      const n = data.names.find(x => x.n === +say.dataset.say), voice = arabicVoice();
      if (!n || !voice) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(n.ar);
      u.voice = voice; u.lang = voice.lang; u.rate = 0.8;
      speechSynthesis.speak(u);
    }
  });
  $("asmaClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    history.replaceState(null, "", location.pathname + location.search);
  });
  search.addEventListener("input", render);
  chips.addEventListener("click", e => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    cat = b.dataset.cat;
    chips.querySelectorAll("button").forEach(x => {
      const on = x === b;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-pressed", on ? "true" : "false");
    });
    render();
  });
  // Voices load late on some browsers; refresh an open card once they arrive.
  if ("speechSynthesis" in window && speechSynthesis.addEventListener) {
    speechSynthesis.addEventListener("voiceschanged", () => {
      const m = /^#(\d+)$/.exec(location.hash);
      if (dialog.open && m) open(+m[1]);
    });
  }

  // A link such as asma.html#33 opens that Name, also when only the hash changes.
  function openFromHash() {
    const m = /^#(\d{1,2})$/.exec(location.hash);
    if (m && +m[1] >= 1 && +m[1] <= 99) open(+m[1]);
  }
  window.addEventListener("hashchange", openFromHash);

  render();
  openFromHash();
})();
