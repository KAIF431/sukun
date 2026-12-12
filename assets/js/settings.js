/* ==========================================================================
   SUKUN — Settings sheet (opened from the menu): Simple mode, Reminders, Backup.
   Simple mode: bigger text, bigger buttons, no moving decoration. Saved on the device.
   Reminders: Sukun has no server, so reminders are added to the phone's own
   calendar (an .ics file with daily or weekly repeats and an alert). They then
   work even when Sukun is closed or offline. Loaded only when Settings is opened.
   ========================================================================== */
(function () {
  "use strict";
  if (window.SukunSettings) return;
  const SIMPLE_KEY = "sukun_simple_v1";
  const DARK_KEY = "sukun_dark_v1";
  const REM_KEY = "sukun_reminders_v1";
  const SITE = "https://kaif431.github.io/sukun/";

  // [id, title, default time, repeat, page, description]
  const REMINDERS = [
    ["azkar-morning", "Morning Azkar", "06:30", "DAILY", "azkar.html", "Time for the morning Azkar. Open Sukun: " + SITE + "azkar.html"],
    ["azkar-evening", "Evening Azkar", "17:30", "DAILY", "azkar.html", "Time for the evening Azkar. Open Sukun: " + SITE + "azkar.html"],
    ["quran-daily", "Daily Quran reading", "21:00", "DAILY", "khatam.html", "Read today's portion of the Quran. Open Sukun: " + SITE + "khatam.html"],
    ["kahf-friday", "Surah Al-Kahf (Friday)", "10:00", "WEEKLY;BYDAY=FR", "index.html#quran", "It is Friday: read Surah Al-Kahf. Open Sukun: " + SITE + "#read=18:1"]
  ];

  function isSimple() { try { return localStorage.getItem(SIMPLE_KEY) === "1"; } catch (e) { return false; } }
  function setSimple(on) {
    document.documentElement.classList.toggle("sk-simple", on);
    try { on ? localStorage.setItem(SIMPLE_KEY, "1") : localStorage.removeItem(SIMPLE_KEY); } catch (e) {}
  }
  // Night mode: the same teal, on a dark page (easier on the eyes at night). Saved on the device.
  function isDark() { try { return localStorage.getItem(DARK_KEY) === "1"; } catch (e) { return false; } }
  function setDark(on) {
    document.documentElement.classList.toggle("sk-dark", on);
    try { on ? localStorage.setItem(DARK_KEY, "1") : localStorage.removeItem(DARK_KEY); } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", on ? "#0b2229" : "#087f8c");
  }
  function loadRem() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(REM_KEY) || "{}") || {}; } catch (e) {}
    const out = {};
    for (const [id, , t] of REMINDERS) {
      const v = s[id] || {};
      out[id] = { on: s[id] ? !!v.on : true, time: /^\d{2}:\d{2}$/.test(v.time || "") ? v.time : t };
    }
    return out;
  }
  function saveRem(r) { try { localStorage.setItem(REM_KEY, JSON.stringify(r)); } catch (e) {} }

  // ---------- Calendar file ----------
  const pad = n => String(n).padStart(2, "0");
  function icsText(rem, now) {
    now = now || new Date();
    const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sukun//Reminders//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Sukun reminders"];
    for (const [id, title, , rule, , desc] of REMINDERS) {
      const r = rem[id];
      if (!r || !r.on) continue;
      const [hh, mm] = r.time.split(":").map(Number);
      // First occurrence: today, or the next Friday for the weekly one (floating local time).
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (rule.includes("BYDAY=FR")) while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
      const start = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hh)}${pad(mm)}00`;
      const end = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hh)}${pad(Math.min(mm + 15, 59))}00`;
      lines.push("BEGIN:VEVENT", `UID:sukun-${id}@kaif431.github.io`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, `DTEND:${end}`,
        `RRULE:FREQ=${rule}`, `SUMMARY:${title} · Sukun`, `DESCRIPTION:${desc.replace(/,/g, "\\,").replace(/;/g, "\\;")}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
  }
  function downloadIcs(rem) {
    const blob = new Blob([icsText(rem)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "sukun-reminders.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // ---------- Backup & Restore ----------
  // Everything Sukun keeps is in this browser only. A backup is one .json file with the reader's own
  // progress and settings; secrets, sign-in data and caches are never included or restored.
  const SKIP = /(api_key|password|session|auth|registered_users|token|_cache_|prayer_month)/i;
  function backupKeys() {
    const out = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^sukun_/.test(k) && !SKIP.test(k)) out.push(k); } } catch (e) {}
    return out.sort();
  }
  function backupData() {
    const data = {};
    backupKeys().forEach(k => { try { data[k] = localStorage.getItem(k); } catch (e) {} });
    return { app: "sukun", kind: "backup", version: 1, exported: new Date().toISOString(), data };
  }
  function downloadBackup() {
    const b = backupData();
    const n = Object.keys(b.data).length;
    const d = new Date();
    const name = `sukun-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
    const blob = new Blob([JSON.stringify(b, null, 1)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return { n, name };
  }
  // Returns the items to restore, or an error message in plain words.
  function checkBackup(text) {
    let b;
    try { b = JSON.parse(text); } catch (e) { return { error: "This file is not a Sukun backup." }; }
    if (!b || b.app !== "sukun" || b.kind !== "backup" || !b.data || typeof b.data !== "object") return { error: "This file is not a Sukun backup." };
    // A value must be valid JSON, or a short plain flag such as "1" or "-1".
    const okValue = v => {
      try { JSON.parse(v); return true; } catch (e) {}
      return v.length <= 64 && !/[<>]/.test(v);
    };
    const all = Object.entries(b.data);
    const items = all.filter(([k, v]) => /^sukun_[a-z0-9_]+$/i.test(k) && !SKIP.test(k) && typeof v === "string" && v.length < 1500000 && okValue(v));
    const skipped = all.length - items.length;
    if (!items.length) return { error: skipped ? `This backup has nothing valid to restore. ${skipped} ${skipped === 1 ? "item was" : "items were"} skipped because ${skipped === 1 ? "it was" : "they were"} not valid.` : "This backup has nothing to restore." };
    return { items, skipped, exported: b.exported || "" };
  }
  // Writes every item, or none: if one write fails, the earlier values are put back. Returns -1 on failure.
  function restoreItems(items) {
    const old = [];
    try {
      items.forEach(([k, v]) => { old.push([k, localStorage.getItem(k)]); localStorage.setItem(k, v); });
    } catch (e) {
      old.reverse().forEach(([k, v]) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (err) {} });
      return -1;
    }
    return items.length;
  }

  // ---------- Sheet ----------
  let root = null, lastFocus = null;
  function build() {
    const rem = loadRem();
    root = document.createElement("div");
    root.className = "sk-menu sk-settings"; root.id = "skSettings"; root.hidden = true;
    root.innerHTML = `
      <div class="sk-menu-backdrop" data-close></div>
      <div class="sk-menu-sheet" role="dialog" aria-modal="true" aria-labelledby="skSettingsTitle">
        <div class="sk-menu-head">
          <h2 class="sk-settings-title" id="skSettingsTitle">Settings</h2>
          <button type="button" class="sk-menu-close" data-close aria-label="Close settings"><svg class="sk-menu-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </div>
        <div class="sk-menu-body">
          <section class="sk-set-block">
            <label class="sk-switch-row">
              <span><strong>Simple mode</strong><small>Bigger text and buttons, no moving decoration. Easier to read.</small></span>
              <input type="checkbox" id="skSimple" role="switch" ${isSimple() ? "checked" : ""}>
            </label>
            <label class="sk-switch-row">
              <span><strong>Night mode</strong><small>A dark page in the same teal, easier on the eyes at night.</small></span>
              <input type="checkbox" id="skDark" role="switch" ${isDark() ? "checked" : ""}>
            </label>
          </section>
          <section class="sk-set-block">
            <h3 class="sk-menu-group">Reminders</h3>
            <p class="sk-set-note">Choose your reminders and times, then add them to your phone's calendar. The calendar alerts you every day, even when Sukun is closed or offline.</p>
            <ul class="sk-rem-list">
              ${REMINDERS.map(([id, title, , rule]) => `
                <li class="sk-rem-row">
                  <label class="sk-rem-check"><input type="checkbox" data-rem="${id}" ${rem[id].on ? "checked" : ""}> <span>${title}<small>${rule.startsWith("WEEKLY") ? "Every Friday" : "Every day"}</small></span></label>
                  <input type="time" class="sk-rem-time" data-time="${id}" value="${rem[id].time}" aria-label="${title} time">
                </li>`).join("")}
            </ul>
            <button type="button" class="sk-set-btn" id="skAddCal">Add to my calendar</button>
            <p class="sk-set-note sk-set-small" id="skCalMsg" role="status"></p>
          </section>
          <section class="sk-set-block">
            <h3 class="sk-menu-group">Backup &amp; Restore</h3>
            <p class="sk-set-note">Your saved Ayahs, Duas, Khatam, Hasanat, routine and settings stay on this device only. Save a backup file to move them to a new phone or keep them safe.</p>
            <div class="sk-set-row">
              <button type="button" class="sk-set-btn" id="skBackup">Save backup file</button>
              <button type="button" class="sk-set-btn sk-set-btn-ghost" id="skRestore">Restore from file</button>
              <input type="file" id="skRestoreFile" accept=".json,application/json" hidden>
            </div>
            <p class="sk-set-note sk-set-small" id="skBackupMsg" role="status"></p>
          </section>
        </div>
      </div>`;
    document.body.appendChild(root);
    root.addEventListener("click", e => { if (e.target.closest("[data-close]")) close(); });
    root.querySelector("#skSimple").addEventListener("change", e => setSimple(e.target.checked));
    root.querySelector("#skDark").addEventListener("change", e => setDark(e.target.checked));
    const read = () => {
      const r = {};
      root.querySelectorAll("[data-rem]").forEach(c => { r[c.dataset.rem] = { on: c.checked, time: root.querySelector(`[data-time="${c.dataset.rem}"]`).value || "06:30" }; });
      return r;
    };
    root.addEventListener("change", e => { if (e.target.matches("[data-rem], [data-time]")) saveRem(read()); });
    root.querySelector("#skAddCal").addEventListener("click", () => {
      const r = read(); saveRem(r);
      const n = Object.values(r).filter(x => x.on).length;
      const msg = root.querySelector("#skCalMsg");
      if (!n) { msg.textContent = "Please choose at least one reminder."; return; }
      downloadIcs(r);
      msg.textContent = `Your ${n === 1 ? "reminder is" : n + " reminders are"} saved as "sukun-reminders.ics". Open it and tap "Add" to put ${n === 1 ? "it" : "them"} in your calendar.`;
    });
    const bMsg = root.querySelector("#skBackupMsg");
    root.querySelector("#skBackup").addEventListener("click", () => {
      const r = downloadBackup();
      bMsg.textContent = r.n ? `Saved "${r.name}" (${r.n} items). Keep it somewhere safe, such as your email or Google Drive.` : "There is nothing to back up yet.";
    });
    root.querySelector("#skRestore").addEventListener("click", () => root.querySelector("#skRestoreFile").click());
    root.querySelector("#skRestoreFile").addEventListener("change", e => {
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!f) return;
      if (f.size > 5000000) { bMsg.textContent = "This file is too large to be a Sukun backup."; return; }
      const fr = new FileReader();
      fr.onload = () => {
        const c = checkBackup(String(fr.result || ""));
        if (c.error) { bMsg.textContent = c.error; return; }
        const when = c.exported ? new Date(c.exported) : null;
        const date = when && !isNaN(when) ? ` from ${when.toLocaleDateString()}` : "";
        const skip = c.skipped ? ` ${c.skipped} ${c.skipped === 1 ? "item was" : "items were"} skipped because ${c.skipped === 1 ? "it was" : "they were"} not valid.` : "";
        if (!window.confirm(`Restore ${c.items.length} items${date}? Your current progress for these items on this device will be replaced.${skip}`)) { bMsg.textContent = "Nothing was changed."; return; }
        const n = restoreItems(c.items);
        if (n < 0) { bMsg.textContent = "The backup could not be restored, so nothing was changed. This device may be out of storage space."; return; }
        bMsg.textContent = `Restored ${n} items.${skip} Reloading…`;
        setTimeout(() => location.reload(), 900);
      };
      fr.onerror = () => { bMsg.textContent = "The file could not be read."; };
      fr.readAsText(f);
    });
    document.addEventListener("keydown", e => {
      if (!root || !isOpen) return;
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      const f = [...root.querySelectorAll("button, input:not([hidden]), a[href]")].filter(x => !x.disabled);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }
  let scrollY = 0, isOpen = false, hideTimer = 0;
  function open() {
    if (!root) build();
    if (isOpen) return;
    isOpen = true;
    clearTimeout(hideTimer); hideTimer = 0;
    lastFocus = document.activeElement; scrollY = window.scrollY;
    root.hidden = false;
    document.documentElement.classList.add("sk-menu-open"); document.body.style.top = `-${scrollY}px`;
    requestAnimationFrame(() => { root.classList.add("is-open"); root.querySelector("#skSimple").focus({ preventScroll: true }); });
  }
  function close() {
    if (!root || !isOpen) return;
    isOpen = false;
    root.classList.remove("is-open");
    document.documentElement.classList.remove("sk-menu-open"); document.body.style.top = ""; window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { hideTimer = 0; if (!isOpen) root.hidden = true; }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240);
    // The opener may sit inside the menu sheet, which is hidden by now: fall back to the menu button.
    const t = lastFocus && lastFocus !== document.body && lastFocus.isConnected && !lastFocus.closest("[hidden]") ? lastFocus : document.getElementById("mobileMenuBtn");
    if (t && t.focus) t.focus({ preventScroll: true });
  }

  window.SukunSettings = { open, close, icsText, isSimple, setSimple, REMINDERS, backupData, checkBackup, restoreItems };
})();
