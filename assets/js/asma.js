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


  // Name of the day: the same Name for everyone on a given calendar day, 1 to 99 in turn.
  function nameOfDay(date) {
    const d = date || new Date();
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return ((day % 99) + 99) % 99 + 1;
  }

  window.SukunAsma = { bareArabic, simplify, matches, filterNames, nameOfDay };
  const api = window.SukunAsma;

  if (typeof document === "undefined" || !document.getElementById("asmaApp")) return;

  const data = window.SukunAsmaData;
  const $ = id => document.getElementById(id);
  const grid = $("asmaGrid"), search = $("asmaSearch"), chips = $("asmaChips"), count = $("asmaCount");
  const live = $("asmaLiveStatus");
  const dialog = $("asmaDialog"), body = $("asmaDialogBody");
  function announce(msg) { if (live && msg) live.textContent = msg; }
  if (!data || !Array.isArray(data.names)) {
    grid.innerHTML = '<p class="azkar-error">The Names could not be loaded. Please reload the page.</p>';
    return;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let cat = "all";

  // ---------- Saved Names (this device only) ----------
  const SAVED_KEY = "sukun_asma_saved_v1";
  function readJson(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } }
  function writeJson(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  const savedRaw = readJson(SAVED_KEY, []);
  let saved = new Set((Array.isArray(savedRaw) ? savedRaw : []).filter(n => n >= 1 && n <= 99));
  const isSaved = n => saved.has(n);
  function toggleSaved(n) {
    if (saved.has(n)) saved.delete(n); else saved.add(n);
    writeJson(SAVED_KEY, [...saved].sort((a, b) => a - b));
    updateSavedChip();
    if (engine) engine.markSaved();
    const item = data.names.find(x => x.n === n);
    if (item) announce(saved.has(n) ? `${item.tr} saved.` : `${item.tr} removed from Saved.`);
  }

  function currentList() {
    if (cat === "saved") return filterNames(data.names, search.value, "all").filter(n => saved.has(n.n));
    return filterNames(data.names, search.value, cat);
  }

  // ---------- 3D / List view ----------
  // The sphere (3D) is the default on every screen; the List button stays for anyone who prefers it
  // (the choice is remembered). The 3D code is downloaded only when the 3D view is opened.
  const VIEW_KEY = "sukun_asma_view_v1";
  const viewBox = $("asmaView"), host3d = $("asma3d");
  let view = "list", engine = null, loading3d = null;
  function savedView() { try { return localStorage.getItem(VIEW_KEY); } catch (e) { return null; } }
  function load3d() {
    if (window.SukunAsma3D && window.SukunAsma3D.mount) return Promise.resolve();
    if (!loading3d) {
      loading3d = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "assets/js/asma3d.js?v=6";
        s.onload = resolve;
        s.onerror = () => { loading3d = null; reject(new Error("3D could not load")); };
        document.head.appendChild(s);
      });
    }
    return loading3d;
  }
  function setView(v, remember) {
    view = v === "3d" ? "3d" : "list";
    if (remember) { try { localStorage.setItem(VIEW_KEY, view); } catch (e) {} }
    viewBox.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === view ? "true" : "false"));
    grid.hidden = view === "3d";
    host3d.hidden = view !== "3d";
    if (view === "3d" && !engine) {
      host3d.innerHTML = '<p class="asma3d-hint">Loading the 3D view…</p>';
      load3d().then(() => {
        if (engine) return;
        engine = window.SukunAsma3D.mount(host3d, { names: data.names, esc, open, isSaved });
        applyFilter3d();
      }).catch(() => {
        host3d.innerHTML = '<p class="azkar-error">The 3D view could not be loaded. Showing the list instead.</p>';
        grid.hidden = false;
      });
    }
  }
  function applyFilter3d() {
    if (!engine) return;
    const list = currentList();
    engine.filter(new Set(list.map(n => n.n)), !!search.value.trim() || cat !== "all");
  }
  viewBox.addEventListener("click", e => {
    const b = e.target.closest("[data-view]");
    if (b) {
      setView(b.dataset.view, true);
      announce(b.dataset.view === "3d" ? "Showing 3D sphere view." : "Showing 99 Names list view.");
    }
  });

  // ---------- Filter chips ----------
  chips.innerHTML = [["all", "All 99"], ...Object.entries(data.categories)]
    .map(([k, v]) => `<button type="button" data-cat="${k}" class="cat-${k}${k === "all" ? " is-active" : ""}" aria-pressed="${k === "all"}">${k === "all" ? "" : '<span class="asma-dot" aria-hidden="true"></span>'}${esc(v)}</button>`).join("")
    + `<button type="button" data-cat="saved" class="asma-saved-chip" aria-pressed="false"><span aria-hidden="true">♥</span> Saved <span class="asma-saved-n" id="asmaSavedN"></span></button>`;
  function updateSavedChip() {
    const el = $("asmaSavedN");
    if (el) el.textContent = saved.size ? `(${saved.size})` : "";
    if (cat === "saved") render();
    grid.querySelectorAll(".asma-heart").forEach(h => {
      const on = saved.has(+h.dataset.heart);
      h.classList.toggle("is-on", on);
      h.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function heartHtml(n) {
    const on = saved.has(n.n);
    return `<button type="button" class="asma-heart${on ? " is-on" : ""}" data-heart="${n.n}" aria-pressed="${on}" aria-label="Save ${esc(n.tr)}">♥</button>`;
  }

  function render() {
    const list = currentList();
    count.textContent = list.length === 99 ? "" : `${list.length} of 99 Names`;
    const empty = cat === "saved" && !search.value.trim()
      ? '<p class="asma-empty">No saved Names yet. Tap the ♥ on a Name to keep it here.</p>'
      : '<p class="asma-empty">No Name matches your search.</p>';
    grid.innerHTML = list.length ? list.map(n => `<article class="asma-card cat-${esc(n.cat)}">
  <div class="asma-card-top"><span class="asma-no">#${n.n}</span>${heartHtml(n)}</div>
  <button type="button" class="asma-open" data-n="${n.n}" aria-label="${n.n}. ${esc(n.tr)} — ${esc(n.en)}">
    <span class="asma-ar" lang="ar" dir="rtl">${esc(n.ar)}</span>
    <span class="asma-tr">${esc(n.tr)}</span>
    <span class="asma-ur" lang="ur" dir="rtl">${esc(n.ur)}</span>
    <span class="asma-en">${esc(n.en)}</span>
  </button>
  <span class="asma-cat"><span class="asma-dot" aria-hidden="true"></span>${esc(data.categories[n.cat] || "")}</span>
</article>`).join("") : empty;
    applyFilter3d();
  }

  // Arabic pronunciation uses the device's own Arabic voice. Without one, no button is shown,
  // so a Name is never read aloud by an English voice.
  function arabicVoice() {
    if (!("speechSynthesis" in window)) return null;
    return speechSynthesis.getVoices().find(v => /^ar([-_]|$)/i.test(v.lang)) || null;
  }

  function open(nNum, label, focusSelector) {
    const n = data.names.find(x => x.n === nNum);
    if (!n) return;
    const voice = arabicVoice(), on = saved.has(n.n);
    body.className = "cat-" + n.cat;
    body.innerHTML = `<div class="asma-d-head">
    <span class="asma-d-no">${label ? esc(label) + " · " : ""}#${n.n} of 99</span>
    <span class="asma-cat"><span class="asma-dot" aria-hidden="true"></span>${esc(data.categories[n.cat] || "")}</span>
  </div>
  <p class="asma-d-ar" lang="ar" dir="rtl">${esc(n.ar)}</p>
  <h2 class="asma-d-tr" id="asmaDialogTitle">${esc(n.tr)}</h2>
  <div class="asma-d-actions">
    <button type="button" class="asma-d-btn asma-heart${on ? " is-on" : ""}" data-heart="${n.n}" aria-pressed="${on}"><span aria-hidden="true">♥</span> ${on ? "Saved" : "Save"}</button>
    ${voice ? `<button type="button" class="asma-d-btn asma-listen" data-say="${n.n}">Listen (Arabic)</button>` : ""}
  </div>
  <div class="asma-d-scrollable">
    <section class="asma-d-box">
      <h3>Meaning</h3>
      <p class="asma-d-ur" lang="ur" dir="rtl">${esc(n.ur)}</p>
      <p class="asma-d-en">${esc(n.en)}</p>
    </section>
    <section class="asma-d-box asma-d-ex">
      <h3>Explanation</h3>
      <p>${esc(n.exEn)}</p>
      <p lang="ur" dir="rtl">${esc(n.exUr)}</p>
    </section>
    ${n.refs.length ? `<section class="asma-d-box asma-d-refs"><h3>In the Quran</h3><p>${n.refs.map(r => esc(r.label)).join(" · ")}</p></section>` : ""}
    <p class="asma-d-src">From the list of 99 Names in Jami' at-Tirmidhi 3507.</p>
  </div>
  <div class="asma-d-nav">
    <button type="button" class="asma-d-btn" data-nav="prev" data-go="${n.n === 1 ? 99 : n.n - 1}">← Previous</button>
    <button type="button" class="asma-d-btn" data-nav="next" data-go="${n.n === 99 ? 1 : n.n + 1}">Next →</button>
  </div>`;
    if (!dialog.open) dialog.showModal();
    if (focusSelector) {
      const f = body.querySelector(focusSelector);
      if (f) f.focus({ preventScroll: true });
    }
    announce(`${n.tr}, number ${n.n} of 99: ${n.en}.`);
    history.replaceState(null, "", "#" + n.n);
  }

  grid.addEventListener("click", e => {
    const h = e.target.closest("[data-heart]");
    if (h) { toggleSaved(+h.dataset.heart); return; }
    const c = e.target.closest(".asma-open");
    if (c) open(+c.dataset.n);
  });
  body.addEventListener("click", e => {
    const go = e.target.closest("[data-go]");
    if (go) { open(+go.dataset.go, null, `[data-nav="${go.dataset.nav}"]`); return; }
    const h = e.target.closest("[data-heart]");
    if (h) {
      const n = +h.dataset.heart;
      toggleSaved(n);
      const on = saved.has(n);
      h.classList.toggle("is-on", on);
      h.setAttribute("aria-pressed", on ? "true" : "false");
      h.innerHTML = `<span aria-hidden="true">♥</span> ${on ? "Saved" : "Save"}`;
      return;
    }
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
  const today = $("asmaToday");
  if (today) {
    const n = data.names.find(x => x.n === nameOfDay());
    const lbl = today.querySelector("[data-today-name]");
    if (lbl && n) lbl.textContent = n.tr;
    today.addEventListener("click", () => open(nameOfDay(), "Name of the day"));
  }
  // Voices load late on some browsers; refresh an open card once they arrive.
  if ("speechSynthesis" in window && speechSynthesis.addEventListener) {
    speechSynthesis.addEventListener("voiceschanged", () => {
      const m = /^#(\d+)$/.exec(location.hash);
      if (dialog.open && m && !body.querySelector(".asma-listen")) open(+m[1]);
    });
  }

  // A link such as asma.html#33 opens that Name, also when only the hash changes.
  function openFromHash() {
    const m = /^#(\d{1,2})$/.exec(location.hash);
    if (m && +m[1] >= 1 && +m[1] <= 99) open(+m[1]);
  }
  window.addEventListener("hashchange", openFromHash);

  api.setView = v => setView(v, true);
  api.open = n => open(n);
  render();
  updateSavedChip();
  setView(savedView() || "3d", false);
  openFromHash();
})();
