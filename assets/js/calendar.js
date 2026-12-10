/* ==========================================================================
   SUKUN — Islamic Calendar (calendar.html)
   Uses ONLY window.SukunHijri from assets/js/hijri.js for all Hijri dates.
   ========================================================================== */
(function () {
  "use strict";

  // Verified major annual Islamic days shown below the month grid.
  const KEY_EVENTS = [
    { m: 1, d: 10, name: "Day of Ashura", tag: "10 Muharram" },
    { m: 9, d: 1, name: "1 Ramadan (Ramadan begins)", tag: "1 Ramadan" },
    { m: 10, d: 1, name: "Eid al-Fitr", tag: "1 Shawwal" },
    { m: 12, d: 9, name: "Day of Arafah", tag: "9 Dhul Hijjah" },
    { m: 12, d: 10, name: "Eid al-Adha", tag: "10 Dhul Hijjah" }
  ];

  // Short Hijri month names for phone cells (same order as SukunHijri.MONTHS).
  const HIJRI_SHORT = ["Muharram", "Safar", "Rabi I", "Rabi II", "Jumada I", "Jumada II", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul Q.", "Dhul H."];

  const GREG_MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function findKeyEvent(h) {
    if (!h) return null;
    return KEY_EVENTS.find(e => e.m === h.m && e.d === h.d) || null;
  }

  function getMonthData(year, month, offset) {
    const H = window.SukunHijri;
    if (!H) return { year, month, daysInMonth: 0, startWeekday: 0, cells: [], events: [], hijriSpan: "" };
    const off = typeof offset === "number" ? offset : H.getOffset();
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const startWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    const cells = [];
    const events = [];

    for (let d = 1; d <= daysInMonth; d++) {
      const h = H.hijriFor(year, month, d, off);
      const mName = H.MONTHS[h.m - 1] || "";
      const keyEv = findKeyEvent(h);
      const cell = {
        gDay: d,
        hijri: h,
        hijriLabel: `${h.d} ${mName}`,
        keyEvent: keyEv
      };
      cells.push(cell);
      if (keyEv) {
        events.push({
          gDay: d,
          dateText: `${d} ${GREG_MONTHS[month - 1]} ${year}`,
          hijriText: `${h.d} ${mName} ${h.y} AH`,
          name: keyEv.name
        });
      }
    }

    const first = cells[0].hijri;
    const last = cells[cells.length - 1].hijri;
    const m1 = H.MONTHS[first.m - 1] || "";
    const m2 = H.MONTHS[last.m - 1] || "";
    const hijriSpan =
      first.m === last.m && first.y === last.y
        ? `${m1} ${first.y} AH`
        : first.y === last.y
          ? `${m1} – ${m2} ${first.y} AH`
          : `${m1} ${first.y} AH – ${m2} ${last.y} AH`;

    return { year, month, daysInMonth, startWeekday, cells, events, hijriSpan };
  }

  function keyEventsInMonth(year, month, offset) {
    return getMonthData(year, month, offset).events;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  const now = new Date();
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth() + 1;

  function announceStatus(titleText, hijriSpan) {
    const el = document.getElementById("calLiveStatus");
    if (!el) return;
    el.textContent = "Showing " + titleText + ", " + hijriSpan + ".";
  }

  function render(announce) {
    const H = window.SukunHijri;
    const grid = document.getElementById("calGrid");
    if (!grid || !H) return;

    const today = new Date();
    const ty = today.getFullYear(), tm = today.getMonth() + 1, td = today.getDate();
    const off = H.getOffset();

    const todayEl = document.getElementById("calTodayLine");
    if (todayEl) {
      const th = H.todayParts ? H.todayParts(today, off) : H.hijriFor(ty, tm, td, off);
      todayEl.innerHTML = `Today: <strong>${td} ${GREG_MONTHS[tm - 1]} ${ty}</strong> · <strong>${esc(H.format(th))}</strong>`;
    }

    const sel = document.getElementById("calOffset");
    if (sel) sel.value = String(off);

    const data = getMonthData(viewYear, viewMonth, off);
    const titleEl = document.getElementById("calMonthTitle");
    const spanEl = document.getElementById("calHijriSpan");
    const monthTitle = `${GREG_MONTHS[viewMonth - 1]} ${viewYear}`;
    if (titleEl) titleEl.textContent = monthTitle;
    if (spanEl) spanEl.textContent = data.hijriSpan;
    if (announce) announceStatus(monthTitle, data.hijriSpan);

    const cellsHtml = [];
    for (let i = 0; i < data.startWeekday; i++) {
      cellsHtml.push('<div class="cal-cell is-empty" aria-hidden="true"></div>');
    }
    data.cells.forEach(c => {
      const isToday = viewYear === ty && viewMonth === tm && c.gDay === td;
      const cls = ["cal-cell"];
      if (isToday) cls.push("is-today");
      if (c.keyEvent) cls.push("is-key");
      // A new Hijri month (or the first cell) shows its month name on phones too.
      const hStart = c.hijri.d === 1 || c.gDay === 1;
      if (hStart) cls.push("is-hstart");
      cellsHtml.push(
        `<div class="${cls.join(" ")}"${isToday ? ' aria-current="date"' : ""} data-gday="${c.gDay}" data-h="${esc(c.hijriLabel)}">` +
          `<span class="cal-gday">${c.gDay}</span>` +
          `<span class="cal-hday">${esc(c.hijriLabel)}${c.keyEvent ? `<span class="cal-event-dot"> · ${esc(c.keyEvent.tag)}</span>` : ""}</span>` +
          `<span class="cal-hday-short" aria-hidden="true"><span class="cal-hnum">${c.hijri.d}</span>${hStart ? `<span class="cal-hmon">${esc(HIJRI_SHORT[c.hijri.m - 1] || "")}</span>` : ""}</span>` +
        `</div>`
      );
    });
    grid.innerHTML = cellsHtml.join("");

    const evList = document.getElementById("calMonthEvents");
    if (evList) {
      if (data.events.length) {
        evList.innerHTML = data.events
          .map(
            e => `<li class="cal-event-row"><span class="cal-event-name">${esc(e.name)}</span><span class="cal-event-date">${esc(e.dateText)} · ${esc(e.hijriText)}</span></li>`
          )
          .join("");
      } else {
        evList.innerHTML = `<li class="cal-event-row"><span class="cal-event-name">No major key Islamic dates fall in ${esc(GREG_MONTHS[viewMonth - 1])} ${viewYear}.</span></li>`;
      }
    }
  }

  function goMonth(delta) {
    viewMonth += delta;
    if (viewMonth < 1) {
      viewMonth = 12;
      viewYear -= 1;
    } else if (viewMonth > 12) {
      viewMonth = 1;
      viewYear += 1;
    }
    render(true);
  }

  function goToday() {
    const t = new Date();
    viewYear = t.getFullYear();
    viewMonth = t.getMonth() + 1;
    render(true);
  }

  function init() {
    const prev = document.getElementById("calPrev");
    const next = document.getElementById("calNext");
    const tod = document.getElementById("calToday");
    const sel = document.getElementById("calOffset");
    if (prev) prev.addEventListener("click", () => goMonth(-1));
    if (next) next.addEventListener("click", () => goMonth(1));
    if (tod) tod.addEventListener("click", goToday);
    if (sel) {
      sel.addEventListener("change", () => {
        if (window.SukunHijri) window.SukunHijri.setOffset(+sel.value);
        render(true);
      });
    }
    render(false);
  }

  window.SukunCalendar = {
    KEY_EVENTS,
    getMonthData,
    keyEventsInMonth,
    goMonth,
    goToday,
    setView: function (y, m) {
      viewYear = y;
      viewMonth = m;
      render();
    }
  };

  if (typeof document !== "undefined" && document.getElementById("calGrid")) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
