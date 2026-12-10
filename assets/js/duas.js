/* ==========================================================================
   SUKUN — Duas for every occasion (duas.html only)
   Data: assets/js/duas-data.js, generated from the verified Duas in main.js.
   ========================================================================== */
(function () {
  "use strict";
  const GROUPS = window.SukunOccasionDuas || [];
  const LANG_KEY = "sukun_duas_lang_v1";
  const $ = id => document.getElementById(id);
  const list = $("duasList"), chips = $("duasChips"), search = $("duasSearch"), empty = $("duasEmpty");
  if (!list || !GROUPS.length) return;

  let group = "all";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9؀-ۿ\s]/g, " ").replace(/\s+/g, " ").trim();
  const all = GROUPS.flatMap(g => g.duas.map(d => Object.assign({ group: g.id, groupTitle: g.title }, d)));
  all.forEach(d => { d.haystack = norm([d.title, d.ur, d.roman, d.en, d.groupTitle, d.reference].join(" ")); });

  // ---------- Chips ----------
  chips.innerHTML = [`<button type="button" class="duas-chip" data-group="all" aria-pressed="true">All <span>${all.length}</span></button>`]
    .concat(GROUPS.map(g => `<button type="button" class="duas-chip" data-group="${esc(g.id)}" aria-pressed="false">${esc(g.title)} <span>${g.duas.length}</span></button>`))
    .join("");
  chips.addEventListener("click", e => {
    const b = e.target.closest("[data-group]");
    if (!b) return;
    group = b.dataset.group;
    chips.querySelectorAll("[data-group]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });

  // ---------- Listen in Urdu (only with a real Urdu voice; never an English or Hindi voice) ----------
  const urVoice = () => ("speechSynthesis" in window) ? (speechSynthesis.getVoices().find(v => /^ur([-_]|$)/i.test(v.lang)) || null) : null;
  const markVoice = () => document.body.classList.toggle("has-ur-voice", !!urVoice());
  if ("speechSynthesis" in window) { markVoice(); try { speechSynthesis.addEventListener("voiceschanged", markVoice); } catch (e) {} }
  let sayBtn = null;
  function sayUrdu(text, btn) {
    const v = urVoice();
    const again = sayBtn === btn;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (sayBtn) sayBtn.classList.remove("is-speaking");
    sayBtn = null;
    if (!v || again) return;
    const parts = String(text).split(/(?<=[۔.!?؟])\s+/).filter(Boolean);
    sayBtn = btn; btn.classList.add("is-speaking");
    parts.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c); u.voice = v; u.lang = v.lang; u.rate = 0.95;
      if (i === parts.length - 1) u.onend = u.onerror = () => { if (sayBtn === btn) { btn.classList.remove("is-speaking"); sayBtn = null; } };
      speechSynthesis.speak(u);
    });
  }

  // ---------- Meaning language ----------
  function setLang(lang) {
    if (!["en", "ur", "both"].includes(lang)) lang = "en";
    list.dataset.lang = lang;
    document.querySelectorAll(".duas-lang-btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }
  document.querySelectorAll(".duas-lang-btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved = "en";
  try { saved = localStorage.getItem(LANG_KEY) || "en"; } catch (e) {}
  setLang(saved);

  // ---------- Cards ----------
  function cardHtml(d) {
    return `<article class="dua-card" id="${esc(d.id)}" data-group="${esc(d.group)}">
      <header class="dua-card-head">
        <div class="dua-card-names">
          <h3 class="dua-card-title">${esc(d.title)}</h3>
          <p class="dua-card-ur">${esc(d.ur)}</p>
        </div>
        <span class="dua-card-tag">${esc(d.groupTitle)}</span>
      </header>
      <p class="dua-ar" lang="ar" dir="rtl">${esc(d.arabic)}</p>
      <p class="dua-tr">${esc(d.roman)}</p>
      <p class="dua-en">${esc(d.en)}</p>
      <p class="dua-urdu" lang="ur" dir="rtl">${esc(d.urdu)}</p>
      ${d.urdu ? `<button type="button" class="dua-btn dua-say-ur" data-act="say-ur" data-id="${esc(d.id)}" aria-label="Listen to the Urdu meaning"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Listen in Urdu</button>` : ""}
      <footer class="dua-card-foot">
        <p class="dua-ref"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><span>${esc(d.reference)}</span></p>
        <div class="dua-actions">
          <button type="button" class="dua-btn" data-act="copy" data-id="${esc(d.id)}">Copy</button>
          <button type="button" class="dua-btn dua-btn-share" data-act="share" data-id="${esc(d.id)}">Share</button>
        </div>
      </footer>
    </article>`;
  }

  function render() {
    const q = norm(search.value);
    const words = q ? q.split(" ") : [];
    const match = d => (group === "all" || d.group === group) && words.every(w => d.haystack.includes(w));
    let shown = 0;
    list.innerHTML = GROUPS.map(g => {
      const items = all.filter(d => d.group === g.id && match(d));
      shown += items.length;
      if (!items.length) return "";
      return `<section class="duas-group" aria-labelledby="g-${esc(g.id)}"><h2 class="duas-group-title" id="g-${esc(g.id)}">${esc(g.title)}</h2>${items.map(cardHtml).join("")}</section>`;
    }).join("");
    empty.hidden = shown > 0;
  }
  let t = 0;
  search.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 120); });

  // ---------- Copy / Share ----------
  function shareText(d) {
    const meaning = list.dataset.lang === "ur" ? d.urdu : d.en;
    return `${d.title} (${d.ur})\n\n${d.arabic}\n\n${d.roman}\n\n${meaning}\n\n${d.reference}\n\nFrom Sukun: ${location.origin}${location.pathname}#${d.id}`;
  }
  function toast(msg) {
    let el = $("duasToast");
    if (!el) { el = document.createElement("p"); el.id = "duasToast"; el.className = "duas-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove(); return ok;
  }
  list.addEventListener("click", async e => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const d = all.find(x => x.id === b.dataset.id);
    if (!d) return;
    if (b.dataset.act === "say-ur") { sayUrdu(d.urdu, b); return; }
    const text = shareText(d);
    if (b.dataset.act === "copy") { toast(await copy(text) ? "Dua copied." : "Could not copy on this device."); return; }
    const ur = list.dataset.lang === "ur";
    if (window.SukunShare && window.SukunShare.open) {
      window.SukunShare.open({ type: "dua", title: `${d.title} (${d.ur})`, arabic: d.arabic, translation: ur ? d.urdu : d.en, transliteration: d.roman, reference: d.reference, url: `${location.origin}${location.pathname}#${d.id}` });
      return;
    }
    if (navigator.share) { try { await navigator.share({ title: d.title, text }); return; } catch (err) { if (err && err.name === "AbortError") return; } }
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  render();

  // ---------- Open a Dua from a link such as duas.html#dua-safar ----------
  function openFromHash() {
    let id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; } // a broken link like #dua-%E0
    if (!/^dua-[a-z0-9-]+$/.test(id)) return;
    if (!document.getElementById(id)) {
      group = "all"; search.value = "";
      chips.querySelectorAll("[data-group]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.group === "all")));
      render();
    }
    const card = document.getElementById(id);
    if (!card) return;
    card.scrollIntoView({ block: "center" });
    card.classList.add("is-linked");
    setTimeout(() => card.classList.remove("is-linked"), 2600);
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  window.SukunDuasPage = { render, all };
})();
