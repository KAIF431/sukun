/* ==========================================================================
   SUKUN — Hadith of the day (home page). The data file (verified Sahih Hadith,
   copied by tools/build-daily-hadith.js) loads only when the section nears the screen.
   ========================================================================== */
(function () {
  "use strict";
  const card = document.getElementById("hotdCard");
  if (!card) return;
  const LANG_KEY = "sukun_hotd_lang_v1";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Same Hadith for the whole local day, a new one each day.
  function dayNumber(d) {
    d = d || new Date();
    return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  }
  function pick(list, d) { return list[((dayNumber(d) % list.length) + list.length) % list.length]; }

  function shareText(h, lang) {
    const body = lang === "ur" ? h.urdu : h.english;
    return `Hadith of the day: ${h.topic}\n\n${body}\n\n${h.reference}\n\nFrom Sukun: ${location.origin}${location.pathname}#hadith-of-the-day`;
  }
  function toast(msg) {
    if (typeof window.showToast === "function") { window.showToast(msg); return; }
  }

  function render(h) {
    let lang = "en";
    try { lang = localStorage.getItem(LANG_KEY) === "ur" ? "ur" : "en"; } catch (e) {}
    card.dataset.state = "ready";
    card.dataset.lang = lang;
    card.innerHTML = `
      <div class="hotd-top">
        <span class="hotd-topic">${esc(h.topic)}</span>
        <div class="hotd-lang" role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="${lang === "en"}">English</button>
          <button type="button" data-lang="ur" aria-pressed="${lang === "ur"}" lang="ur">اردو</button>
        </div>
      </div>
      <p class="hotd-text hotd-en">${esc(h.english)}</p>
      <p class="hotd-text hotd-ur" lang="ur" dir="rtl">${esc(h.urdu)}</p>
      <details class="hotd-ar"><summary>Read in Arabic</summary><p lang="ar" dir="rtl">${esc(h.arabic)}</p></details>
      <div class="hotd-foot">
        <p class="hotd-ref"><svg class="ico" aria-hidden="true"><use href="#i-hadith"/></svg><span>${esc(h.reference)} · Sahih</span></p>
        <div class="hotd-actions">
          <button type="button" class="hotd-btn" data-act="audio" aria-label="Listen in Arabic"><svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg></button>
          <button type="button" class="hotd-btn" data-act="copy">Copy</button>
          <button type="button" class="hotd-btn hotd-btn-share" data-act="share">Share</button>
        </div>
      </div>`;
    card.addEventListener("click", async e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.lang) {
        card.dataset.lang = b.dataset.lang;
        card.querySelectorAll("[data-lang]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        try { localStorage.setItem(LANG_KEY, b.dataset.lang); } catch (err) {}
        return;
      }
      if (b.dataset.act === "audio") {
        const audioPath = `assets/audio/hotd/${h.id}.mp3`;
        let audioObj = card._audioObj;
        if (audioObj) {
          audioObj.pause();
          card._audioObj = null;
          b.classList.remove("speaking");
          return;
        }
        audioObj = new Audio(audioPath);
        card._audioObj = audioObj;
        b.classList.add("speaking");
        audioObj.play().catch(() => {
          b.classList.remove("speaking");
          if (typeof window.speakInVoice === "function" && h.arabic) {
            window.speakInVoice(h.arabic, "ar", b);
          } else {
            toast("Could not play audio.");
          }
        });
        audioObj.onended = () => {
          b.classList.remove("speaking");
          card._audioObj = null;
        };
        audioObj.onerror = () => {
          b.classList.remove("speaking");
          card._audioObj = null;
          if (typeof window.speakInVoice === "function" && h.arabic) {
            window.speakInVoice(h.arabic, "ar", b);
          }
        };
        return;
      }
      const text = shareText(h, card.dataset.lang);
      if (b.dataset.act === "copy") {
        try { await navigator.clipboard.writeText(text); toast("Hadith copied."); } catch (err) { toast("Could not copy on this device."); }
        return;
      }
      if (b.dataset.act === "share" && window.SukunShare && window.SukunShare.open) {
        const ur = card.dataset.lang === "ur";
        window.SukunShare.open({ type: "hadith", title: "Hadith of the day: " + h.topic, arabic: "", translation: ur ? h.urdu : h.english, reference: h.reference + " · Sahih", url: location.origin + location.pathname + "#hadith-of-the-day" });
        return;
      }
      if (b.dataset.act === "share") {
        if (navigator.share) { try { await navigator.share({ title: "Hadith of the day", text }); return; } catch (err) { if (err && err.name === "AbortError") return; } }
        window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
  }

  function fail() {
    card.dataset.state = "error";
    card.innerHTML = `<p class="hotd-error">Today's Hadith could not load. Please check your connection and refresh.</p>`;
  }

  let started = false;
  function load() {
    if (started) return; started = true;
    if (window.SukunDailyHadith) { render(pick(window.SukunDailyHadith)); return; }
    const s = document.createElement("script");
    s.src = "assets/js/daily-hadith-data.js?v=1";
    s.onload = () => (window.SukunDailyHadith && window.SukunDailyHadith.length ? render(pick(window.SukunDailyHadith)) : fail());
    s.onerror = fail;
    document.head.appendChild(s);
  }
  if ("IntersectionObserver" in window && location.hash !== "#hadith-of-the-day") {
    const io = new IntersectionObserver(entries => { if (entries.some(x => x.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "600px 0px" });
    io.observe(card);
  } else {
    load();
  }
  window.SukunHadithOfDay = { pick, dayNumber, load };
})();
