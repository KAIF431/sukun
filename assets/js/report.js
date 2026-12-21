/* ==========================================================================
   SUKUN — "Report a mistake" on Ayah, Hadith and Dua cards.
   A quiet link on each card opens a short form; "Send by email" opens the
   reader's own email app with the exact reference, page and text id filled in.
   No server, no account, nothing stored.
   ========================================================================== */
(function () {
  "use strict";

  const EMAIL = "sukunislaamic431@gmail.com"; // the same address as the contact form on the home page

  // Each kind of card: how to find it and how to read its reference.
  const KINDS = [
    {
      sel: ".quran-ayah-card",
      kind: "Ayah",
      info(card) {
        const save = card.querySelector(".ayah-save-btn[data-ayah-id]");
        const id = save ? save.dataset.ayahId : "";
        const badge = card.querySelector(".ayah-badge");
        return { ref: id ? `Quran ${id}` : (badge ? badge.textContent.trim() : "Quran Ayah"), id: id ? "ayah-" + id : "", text: card.querySelector(".ayah-arabic-text") };
      }
    },
    {
      sel: ".hd-item",
      kind: "Hadith",
      info(card) {
        const ref = card.querySelector(".hd-ref");
        return { ref: ref ? ref.textContent.trim() : "Hadith", id: card.id || "", text: card.querySelector(".hd-arabic") };
      }
    },
    {
      sel: ".dua-card",
      kind: "Dua",
      info(card) {
        const t = card.querySelector(".dua-card-title"), r = card.querySelector(".dua-ref");
        return { ref: [t && t.textContent.trim(), r && r.textContent.trim()].filter(Boolean).join(" · ") || "Dua", id: card.id || "", text: card.querySelector(".dua-ar") };
      }
    },
    {
      sel: ".daily-dua-card",
      kind: "Dua",
      info() {
        const t = document.getElementById("dailyDuaTitle"), r = document.getElementById("dailyDuaRef");
        return { ref: [t && t.textContent.trim(), r && r.textContent.trim()].filter(Boolean).join(" · ") || "Dua of the day", id: "daily-dua", text: document.getElementById("dailyDuaArabic") };
      }
    }
  ];

  const PROBLEMS = ["Arabic text", "Translation", "Reference or source", "Audio", "Something else"];

  function addButtons(root) {
    KINDS.forEach(k => {
      (root.querySelectorAll ? root : document).querySelectorAll(k.sel).forEach(card => {
        if (card.querySelector(":scope > .report-btn")) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "report-btn";
        b.textContent = "Report a mistake";
        b.addEventListener("click", e => { e.stopPropagation(); openForm(k, card); });
        card.appendChild(b);
      });
    });
  }

  // The email the reader's app opens: exact reference, text id, page and the first words of the text.
  function mailLink(d, what, note) {
    const page = location.origin + location.pathname + location.hash;
    const subject = `Sukun: mistake in ${d.kind} (${d.ref})`;
    const body = [
      `What looks wrong: ${what}`,
      note ? `Details: ${note}` : "",
      "",
      `${d.kind}: ${d.ref}`,
      d.id ? `Text id: ${d.id}` : "",
      `Page: ${page}`,
      d.excerpt ? `Text begins: ${d.excerpt}` : ""
    ].filter((l, i) => l || i === 2).join("\n");
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  let dialog = null;
  function getDialog() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "report-dialog";
    dialog.setAttribute("aria-labelledby", "reportTitle");
    dialog.innerHTML = `
      <form method="dialog" class="report-form">
        <h2 id="reportTitle" class="report-title">Report a mistake</h2>
        <p class="report-ref" id="reportRef"></p>
        <fieldset class="report-what">
          <legend>What looks wrong?</legend>
          ${PROBLEMS.map((p, i) => `<label><input type="radio" name="reportWhat" value="${p}"${i === 0 ? " checked" : ""}> ${p}</label>`).join("")}
        </fieldset>
        <label class="report-note-label" for="reportNote">Details (optional)</label>
        <textarea id="reportNote" class="report-note" rows="3" maxlength="600" placeholder="For example: the word in the second line, or the correct reference"></textarea>
        <p class="report-hint">This opens your email app with the details filled in. Nothing is sent until you press Send there.</p>
        <div class="report-actions">
          <button type="button" class="report-cancel" value="cancel">Cancel</button>
          <button type="submit" class="report-send" value="send">Send by email</button>
        </div>
      </form>`;
    document.body.appendChild(dialog);
    dialog.querySelector(".report-cancel").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    dialog.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      const d = dialog._data || {};
      const what = (dialog.querySelector('input[name="reportWhat"]:checked') || {}).value || "Something else";
      const note = dialog.querySelector("#reportNote").value.trim();
      location.href = mailLink(d, what, note);
      dialog.close();
    });
    return dialog;
  }

  function openForm(k, card) {
    const info = k.info(card);
    const d = getDialog();
    const excerpt = info.text ? info.text.textContent.replace(/\s+/g, " ").trim().slice(0, 80) : "";
    d._data = { kind: k.kind, ref: info.ref, id: info.id, excerpt };
    d.querySelector("#reportRef").textContent = `${k.kind}: ${info.ref}`;
    d.querySelector("#reportNote").value = "";
    const first = d.querySelector('input[name="reportWhat"]');
    if (first) first.checked = true;
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }

  window.SukunReport = { addButtons, KINDS, EMAIL, mailLink };

  function start() {
    addButtons(document);
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; addButtons(document); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
