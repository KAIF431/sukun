/* ==========================================================================
   SUKUN — "Today's Dua" card on the Azkar page. Uses the verified Duas from
   duas-data.js (same list as duas.html); one Dua per local day.
   ========================================================================== */
(function () {
  "use strict";
  const box = document.getElementById("todayDua");
  const list = (window.SukunOccasionDuas || []).flatMap(g => g.duas);
  if (!box || !list.length) return;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  // Offset by 7 so the Azkar page and the home "Daily Masnoon Dua" rarely show the same one.
  const dua = list[(day + 7) % list.length];
  box.innerHTML = `
    <div class="today-dua-head">
      <span class="today-dua-kicker">Today's Dua</span>
      <a class="today-dua-more" href="duas.html#${esc(dua.id)}">All Duas for every occasion →</a>
    </div>
    <h2 class="today-dua-title">${esc(dua.title)} <span>${esc(dua.ur)}</span></h2>
    <p class="today-dua-ar" lang="ar" dir="rtl">${esc(dua.arabic)}</p>
    <p class="today-dua-tr">${esc(dua.roman)}</p>
    <p class="today-dua-en">${esc(dua.en)}</p>
    <div class="today-dua-foot"><p class="today-dua-ref">${esc(dua.reference)}</p><button type="button" class="today-dua-share">Share</button></div>`;
  box.querySelector(".today-dua-share").addEventListener("click", () => {
    const url = location.origin + location.pathname.replace(/[^/]*$/, "") + "duas.html#" + dua.id;
    if (window.SukunShare) window.SukunShare.open({ type: "dua", title: `${dua.title} (${dua.ur})`, arabic: dua.arabic, translation: dua.en, transliteration: dua.roman, reference: dua.reference, url });
  });
  box.hidden = false;
  window.SukunTodayDua = dua;
})();
