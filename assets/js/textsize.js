/* ==========================================================================
   SUKUN — Text size button ("Aa"), on every page.
   Makes the Quran, Hadith, Dua and Azkar text larger. Saved on this device.
   The saved size is applied before the page paints by a one-line script in <head>.
   ========================================================================== */
(function () {
  "use strict";
  const KEY = "sukun_text_size_v1";
  const NAMES = ["Normal", "Large", "Larger", "Largest"];

  function get() {
    let v = 0;
    try { v = parseInt(localStorage.getItem(KEY) || "0", 10) || 0; } catch (e) {}
    return v >= 0 && v < NAMES.length ? v : 0;
  }
  function apply(v) {
    if (v > 0) document.documentElement.setAttribute("data-ts", String(v));
    else document.documentElement.removeAttribute("data-ts");
    document.querySelectorAll(".ts-btn").forEach(b => {
      b.setAttribute("aria-label", `Text size: ${NAMES[v]}. Tap for ${NAMES[(v + 1) % NAMES.length]}.`);
      b.title = `Text size: ${NAMES[v]}`;
      const dots = b.querySelector(".ts-dots");
      if (dots) dots.textContent = "•".repeat(v + 1);
    });
  }
  function set(v) {
    try { if (v > 0) localStorage.setItem(KEY, String(v)); else localStorage.removeItem(KEY); } catch (e) {}
    apply(v);
    const t = document.getElementById("tsToast");
    if (t) { t.textContent = `Text size: ${NAMES[v]}`; t.classList.add("is-on"); clearTimeout(set.timer); set.timer = setTimeout(() => t.classList.remove("is-on"), 1400); }
  }
  function bind(b) {
    b.addEventListener("click", () => set((get() + 1) % NAMES.length));
    return b;
  }
  function button(extra) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ts-btn " + (extra || "");
    b.innerHTML = '<span class="ts-aa" aria-hidden="true">A<small>a</small></span><span class="ts-dots" aria-hidden="true"></span>';
    return bind(b);
  }

  window.SukunTextSize = { get, set, NAMES, KEY };

  function mount() {
    const nav = document.querySelector(".site-header .nav-actions");
    if (nav) nav.insertBefore(button("nav-btn"), nav.querySelector(".nav-saved-btn") || nav.firstChild);
    const modalRow = document.querySelector("#globalModal .modal-nav-header-row");
    if (modalRow) modalRow.insertBefore(button("ts-in-modal"), modalRow.querySelector(".modal-close"));
    const doc = document.querySelector(".doc-header");
    const fixed = doc && doc.querySelector(".ts-btn");
    if (fixed) bind(fixed);
    else if (doc) {
      const wrap = document.createElement("div");
      wrap.className = "doc-header-actions";
      const back = doc.querySelector(".doc-back");
      doc.appendChild(wrap);
      wrap.appendChild(button("ts-doc"));
      if (back) wrap.appendChild(back);
    }
    const toast = document.createElement("div");
    toast.id = "tsToast";
    toast.className = "ts-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
    apply(get());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
