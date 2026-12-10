/* ==========================================================================
   SUKUN — Hijri date and Islamic dates (used by prayer.html)
   Uses the browser's own Umm al-Qura calendar (Intl), so it works offline.
   Local moon sighting can differ by a day, so the reader can shift it by ±1 day;
   that choice is saved on the device and also used by the home page date.
   ========================================================================== */
(function () {
  "use strict";

  const OFFSET_KEY = "sukun_hijri_offset_v1";
  const MONTHS = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
    "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul Qa'dah", "Dhul Hijjah"];
  const EVENTS = [
    { m: 1, d: 1, name: "Islamic New Year", note: "1 Muharram" },
    { m: 1, d: 10, name: "Day of Ashura", note: "10 Muharram" },
    { m: 9, d: 1, name: "Ramadan begins", note: "1 Ramadan" },
    { m: 9, d: 21, name: "Last ten days of Ramadan", note: "from 21 Ramadan" },
    { m: 10, d: 1, name: "Eid al-Fitr", note: "1 Shawwal" },
    { m: 12, d: 1, name: "First ten days of Dhul Hijjah", note: "from 1 Dhul Hijjah" },
    { m: 12, d: 9, name: "Day of Arafah", note: "9 Dhul Hijjah" },
    { m: 12, d: 10, name: "Eid al-Adha", note: "10 Dhul Hijjah" }
  ];
  const DAY = 86400000;

  let fmt = null;
  function hijriParts(date) {
    if (!fmt) fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" });
    const p = {};
    fmt.formatToParts(date).forEach(x => { p[x.type] = x.value; });
    return { d: +p.day, m: +p.month, y: parseInt(p.year, 10) };
  }

  // Hijri date for a local calendar day, shifted by the reader's moon-sighting offset.
  function hijriFor(y, m, d, offset) {
    return hijriParts(new Date(Date.UTC(y, m - 1, d) + (offset || 0) * DAY));
  }

  function format(h) {
    return `${h.d} ${MONTHS[h.m - 1]} ${h.y} AH`;
  }

  // The next Islamic dates from a local day, nearest first.
  function upcoming(y, m, d, offset, count) {
    const start = Date.UTC(y, m - 1, d), out = [];
    for (let i = 0; i < 400 && out.length < (count || 6); i++) {
      const t = new Date(start + i * DAY);
      const h = hijriParts(new Date(t.getTime() + (offset || 0) * DAY));
      const ev = EVENTS.find(e => e.m === h.m && e.d === h.d);
      if (ev) out.push({ ...ev, days: i, hijriYear: h.y, date: t });
    }
    return out;
  }

  // Until the reader chooses, South Asia starts one day behind Makkah (where the moon is
  // usually seen a day later); everywhere else starts the same as Makkah.
  const BEHIND_ZONES = ["Asia/Kolkata", "Asia/Calcutta", "Asia/Karachi", "Asia/Dhaka", "Asia/Colombo", "Asia/Kathmandu", "Asia/Katmandu", "Asia/Thimphu"];
  function regionOffset(timeZone) { return BEHIND_ZONES.includes(String(timeZone || "")) ? -1 : 0; }
  function deviceZone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } }
  function isAutoOffset() { try { return localStorage.getItem(OFFSET_KEY) === null; } catch (e) { return true; } }
  function getOffset() {
    try {
      const raw = localStorage.getItem(OFFSET_KEY);
      if (raw === null) return regionOffset(deviceZone());
      const v = +raw; return v === 1 || v === -1 ? v : 0;
    } catch (e) { return 0; }
  }
  function setOffset(v) {
    try { localStorage.setItem(OFFSET_KEY, String(v === 1 || v === -1 ? v : 0)); } catch (e) {}
  }

  // Today's Hijri date. The Islamic day starts at Maghrib, so after Maghrib this is the next day's date
  // (maghrib.js finds the time; without it, the calendar day is used).
  function todayParts(now, offset) {
    const t = now || new Date();
    const g = window.SukunMaghrib ? window.SukunMaghrib.hijriDay(t) : { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
    return hijriFor(g.y, g.m, g.d, typeof offset === "number" ? offset : getOffset());
  }

  window.SukunHijri = { todayParts, MONTHS, EVENTS, hijriParts, hijriFor, format, upcoming, getOffset, setOffset, OFFSET_KEY, regionOffset, isAutoOffset };

  if (typeof document === "undefined" || !document.getElementById("hijriEvents")) return;

  const list = document.getElementById("hijriEvents");
  const today = document.getElementById("hijriToday");
  const select = document.getElementById("hijriOffset");

  function render() {
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate(), off = getOffset();
    today.textContent = format(todayParts(now, off));
    select.value = String(off);
    const auto = document.getElementById("hijriAuto");
    if (auto) auto.hidden = !isAutoOffset();
    list.innerHTML = upcoming(y, m, d, off, 6).map(e => {
      const when = e.date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      const left = e.days === 0 ? "Today" : e.days === 1 ? "Tomorrow" : `In ${e.days} days`;
      return `<li class="hijri-row"><span class="hijri-name">${e.name}<span class="hijri-note">${e.note} ${e.hijriYear} AH</span></span>` +
        `<span class="hijri-when"><span class="hijri-left">${left}</span>${when}</span></li>`;
    }).join("");
  }

  select.addEventListener("change", () => {
    setOffset(+select.value);
    render();
    document.dispatchEvent(new Event("sukun-hijri-change"));
  });
  render();
  if (window.SukunMaghrib) window.SukunMaghrib.onChange(render);
})();
