/* ==========================================================================
   SUKUN — Share hook (every page).
   The Share buttons on Ayah, Dua and Hadith cards call:
     window.SukunShare.open({ type, arabic, translation, reference, title, url })
       type:        "ayah" | "dua" | "hadith"
       arabic:      Arabic text (may be empty for a Hadith)
       translation: the meaning shown to the reader (English or Urdu)
       reference:   e.g. "Surah Al-Baqarah 2:255", "Sahih al-Bukhari 6114"
       title, url:  optional
   Lazy-loads assets/js/share-card.js only when Share is tapped, and falls back
   to plain-text sharing (phone share sheet or WhatsApp) if loading fails.
   ========================================================================== */
(function () {
  "use strict";
  if (window.SukunShare && window.SukunShare.open && !window.SukunShare.stub) return;

  const currentSrc = document.currentScript && document.currentScript.src;
  const CARD_SRC = currentSrc
    ? new URL("share-card.js?v=1", currentSrc).href
    : "assets/js/share-card.js?v=1";

  let cardLoadPromise = null;

  function loadCardScript() {
    if (window.SukunShare && window.SukunShare.open && !window.SukunShare.stub) {
      return Promise.resolve();
    }
    if (cardLoadPromise) return cardLoadPromise;
    cardLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = CARD_SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        cardLoadPromise = null;
        reject(new Error("Could not load share-card.js"));
      };
      (document.head || document.documentElement).appendChild(s);
    });
    return cardLoadPromise;
  }

  function textOf(d) {
    d = d || {};
    const parts = [];
    if (d.title) parts.push(d.title);
    if (d.arabic) parts.push(d.arabic);
    if (d.translation) parts.push(d.translation);
    if (d.reference) parts.push(d.reference);
    parts.push("From Sukun: " + (d.url || location.href.split("#")[0]));
    return parts.join("\n\n");
  }

  async function shareTextFallback(d) {
    const text = textOf(d);
    if (navigator.share) {
      try {
        await navigator.share({ title: d.title || "Sukun", text });
        return "shared";
      } catch (e) {
        if (e && e.name === "AbortError") return "cancelled";
      }
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
    return "whatsapp";
  }

  async function open(d) {
    d = d || {};
    try {
      await loadCardScript();
      if (window.SukunShare && window.SukunShare.open && !window.SukunShare.stub) {
        return await window.SukunShare.open(d);
      }
    } catch (e) {
      // Offline or uncached script: fall back to plain-text sharing.
    }
    return shareTextFallback(d);
  }

  window.SukunShare = { open, textOf, stub: true };
})();
