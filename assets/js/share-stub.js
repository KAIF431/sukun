/* ==========================================================================
   SUKUN — Share hook (every page).
   The Share buttons on Ayah, Dua and Hadith cards call:
     window.SukunShare.open({ type, arabic, translation, reference, title, url })
       type:        "ayah" | "dua" | "hadith"
       arabic:      Arabic text (may be empty for a Hadith)
       translation: the meaning shown to the reader (English or Urdu)
       reference:   e.g. "Surah Al-Baqarah 2:255", "Sahih al-Bukhari 6114"
       title, url:  optional
   This stub shares plain text (phone share sheet, or WhatsApp on desktop).
   A richer share (for example an image card) can replace window.SukunShare
   with the same open() signature; the callers do not change.
   ========================================================================== */
(function () {
  "use strict";
  if (window.SukunShare && window.SukunShare.open) return;

  function textOf(d) {
    const parts = [];
    if (d.title) parts.push(d.title);
    if (d.arabic) parts.push(d.arabic);
    if (d.translation) parts.push(d.translation);
    if (d.reference) parts.push(d.reference);
    parts.push("From Sukun: " + (d.url || location.href.split("#")[0]));
    return parts.join("\n\n");
  }

  async function open(d) {
    d = d || {};
    const text = textOf(d);
    if (navigator.share) {
      try { await navigator.share({ title: d.title || "Sukun", text }); return "shared"; }
      catch (e) { if (e && e.name === "AbortError") return "cancelled"; }
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
    return "whatsapp";
  }

  window.SukunShare = { open, textOf, stub: true };
})();
