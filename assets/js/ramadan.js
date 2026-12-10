/* ==========================================================================
   SUKUN — Ramadan Mode (ramadan.html)
   Reuses SukunHijri (moon-sighting offset) and SukunPrayer (AlAdhan cache).
   ========================================================================== */
(function () {
  "use strict";

  const SETTINGS_KEY = "sukun_prayer_settings_v1";
  const MONTH_PREFIX = "sukun_prayer_month_v1_";
  const TRACKER_KEY = "sukun_ramadan_tracker_v1";
  const DAY_MS = 86400000;

  const RAMADAN_DUAS = [
    {
      id: "iftar",
      title: "Dua for Breaking the Fast (Iftar)",
      arabic: "ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
      roman: "Dhahabaz-zama'u, wab-tallatil-'urooqu, wa thabatal-ajru in shaa' Allaah.",
      english: "The thirst has vanished, the veins are moistened, and the divine reward is established, if Allah wills.",
      reference: "Sunan Abi Dawood 2357 (Hasan)"
    },
    {
      id: "laylatul-qadr",
      title: "Dua for Laylatul Qadr",
      arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
      roman: "Allaahumma innaka 'Afuwwun Kareemun tuhibbul-'afwa fa'fu 'annee.",
      english: "O Allah, indeed You are Pardoning, Generous, You love pardon, so pardon me.",
      reference: "Jami' at-Tirmidhi 3513 (Hasan Sahih)"
    }
  ];

  function getRamadanStatus(now, offsetOverride) {
    const H = window.SukunHijri;
    const d = now || new Date();
    // The Islamic day starts at Maghrib: after Maghrib, count from the next day (the first night of Ramadan is its eve).
    const g = typeof window !== "undefined" && window.SukunMaghrib ? window.SukunMaghrib.hijriDay(d) : { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
    const y = g.y, m = g.m, day = g.d;
    const off = typeof offsetOverride === "number" ? offsetOverride : (H ? H.getOffset() : 0);
    if (!H) return { inRamadan: false, label: "Ramadan", daysUntil: null, startUtcMs: null, dayNum: null };

    const cur = H.hijriFor(y, m, day, off);
    const todayUtc = Date.UTC(y, m - 1, day);
    if (cur.m === 9) {
      return {
        inRamadan: true,
        dayNum: cur.d,
        hijriYear: cur.y,
        daysUntil: 0,
        startUtcMs: todayUtc - (cur.d - 1) * DAY_MS,
        label: `Ramadan, day ${cur.d}`
      };
    }
    const list = H.upcoming(y, m, day, off, 12);
    const nextRam = list.find(e => e.m === 9 && e.d === 1);
    if (!nextRam) return { inRamadan: false, label: "Ramadan", daysUntil: null, startUtcMs: null, dayNum: null };
    const startUtcMs = todayUtc + nextRam.days * DAY_MS;
    const label = nextRam.days === 1 ? "Ramadan begins in 1 day" : `Ramadan begins in ${nextRam.days} days`;
    return {
      inRamadan: false,
      dayNum: null,
      hijriYear: nextRam.hijriYear,
      daysUntil: nextRam.days,
      startUtcMs,
      label
    };
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // The fasting tracker belongs to one Ramadan (by Hijri year), so last year's ticks do not carry over.
  function trackerYear() {
    try { return getRamadanStatus(new Date()).hijriYear || null; } catch (e) { return null; }
  }
  function loadTracker() {
    try {
      const raw = JSON.parse(localStorage.getItem(TRACKER_KEY) || "[]");
      let arr = raw;
      if (raw && !Array.isArray(raw)) {
        const yr = trackerYear();
        arr = raw.year && yr && raw.year !== yr ? [] : raw.days;
      }
      return Array.isArray(arr) ? arr.filter(n => n >= 1 && n <= 30) : [];
    } catch (e) {
      return [];
    }
  }
  function saveTracker(days) {
    try { localStorage.setItem(TRACKER_KEY, JSON.stringify({ year: trackerYear(), days })); } catch (e) {}
  }

  function loadSettings() {
    const P = window.SukunPrayer;
    const def = P ? P.regionDefaults(Intl.DateTimeFormat().resolvedOptions().timeZone) : { method: 1, school: 1 };
    try {
      const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (s && (s.address || s.lat != null)) return Object.assign({}, def, s);
    } catch (e) {}
    return Object.assign({ address: "Delhi, India", label: "Delhi, India" }, def);
  }
  function saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
  }

  async function loadMonth(settings, y, m) {
    const P = window.SukunPrayer;
    if (!P) return null;
    const key = MONTH_PREFIX + P.settingsSignature(settings) + "|" + y + "-" + m;
    try {
      const cached = JSON.parse(localStorage.getItem(key) || "null");
      if (cached && cached.days) return cached;
    } catch (e) {}
    const res = await fetch(P.monthUrl(settings, y, m));
    const json = await res.json();
    const slim = P.slimMonth(json);
    if (slim) {
      try { localStorage.setItem(key, JSON.stringify(slim)); } catch (e) {}
    }
    return slim;
  }

  function computeCountdown(todayTimes, tomorrowTimes, nowSec) {
    const P = window.SukunPrayer;
    if (!P || !todayTimes) return { targetName: "--", timeText: "--", leftText: "--" };
    const fajr = P.parseTime(todayTimes.Fajr);
    const maghrib = P.parseTime(todayTimes.Maghrib);
    if (fajr != null && nowSec < fajr * 60) {
      return {
        targetName: "Sehri ends (Fajr)",
        timeText: P.to12h(fajr),
        leftText: P.formatCountdown(fajr * 60 - nowSec)
      };
    }
    if (maghrib != null && nowSec < maghrib * 60) {
      return {
        targetName: "Iftar (Maghrib)",
        timeText: P.to12h(maghrib),
        leftText: P.formatCountdown(maghrib * 60 - nowSec)
      };
    }
    const nextFajr = P.parseTime(tomorrowTimes && tomorrowTimes.Fajr);
    if (nextFajr != null) {
      return {
        targetName: "Tomorrow's Sehri (Fajr)",
        timeText: P.to12h(nextFajr),
        leftText: P.formatCountdown(86400 - nowSec + nextFajr * 60)
      };
    }
    return { targetName: "Iftar (Maghrib)", timeText: P.to12h(maghrib), leftText: "--" };
  }

  window.SukunRamadan = { getRamadanStatus, RAMADAN_DUAS, computeCountdown };

  if (typeof document === "undefined" || !document.getElementById("ramadanApp")) return;

  let settings = loadSettings();
  let tz = "";
  let todayDay = null;
  let tomorrowDay = null;
  let timer = null;
  let loadedKey = "";   // the city's date the Sehri/Iftar cards were built for
  let runId = 0;        // newest refreshTimes() call; older ones stop after each await

  function setStatusText(msg) {
    const el = document.getElementById("ramCityStatus");
    if (el) el.textContent = msg;
  }

  function tickCountdown() {
    const P = window.SukunPrayer;
    if (!P || !todayDay) return;
    const z = P.zonedParts(tz, new Date());
    // Page left open past midnight: load the new day's times instead of counting down to yesterday's.
    if (loadedKey && P.dayKey(z.y, z.m, z.d) !== loadedKey) { loadedKey = ""; refreshTimes(); return; }
    const c = computeCountdown(todayDay.t, tomorrowDay && tomorrowDay.t, z.sec);
    const nameEl = document.getElementById("ramNextEvent");
    const leftEl = document.getElementById("ramCountdown");
    if (nameEl) nameEl.textContent = c.targetName;
    if (leftEl) leftEl.textContent = c.leftText;
  }

  async function refreshTimes() {
    const P = window.SukunPrayer;
    if (!P) return;
    const run = ++runId;
    const status = getRamadanStatus(new Date());
    const statusEl = document.getElementById("ramStatusText");
    if (statusEl) statusEl.textContent = status.label + (status.hijriYear ? ` (${status.hijriYear} AH)` : "");

    const cityInput = document.getElementById("ramCityInput");
    if (cityInput && !cityInput.value && settings.address) cityInput.value = settings.address;
    setStatusText("Loading prayer times for " + (settings.label || settings.address) + "…");

    try {
      const now = new Date();
      let y = now.getFullYear(), m = now.getMonth() + 1;
      let curMonth = await loadMonth(settings, y, m);
      if (run !== runId) return;
      if (!curMonth) {
        setStatusText("Could not load prayer times for that city. Try another city name.");
        return;
      }
      const cityTz = curMonth.tz || "";
      const zp = P.zonedParts(cityTz, now);
      // The city's date can be in another month than this device's date (e.g. London vs India near midnight).
      if (zp.y !== y || zp.m !== m) {
        y = zp.y; m = zp.m;
        curMonth = (await loadMonth(settings, y, m)) || curMonth;
        if (run !== runId) return;
      }
      const tKey = P.dayKey(zp.y, zp.m, zp.d);
      const tom = P.addDays(zp.y, zp.m, zp.d, 1);
      const tomMonth = tom.m === m && tom.y === y ? curMonth : await loadMonth(settings, tom.y, tom.m);
      if (run !== runId) return;
      tz = cityTz;
      loadedKey = tKey;
      todayDay = curMonth.days[tKey] || null;
      tomorrowDay = (tomMonth && tomMonth.days[P.dayKey(tom.y, tom.m, tom.d)]) || null;

      const sehriEl = document.getElementById("ramSehriTime");
      const iftarEl = document.getElementById("ramIftarTime");
      if (sehriEl) sehriEl.textContent = todayDay ? P.to12h(P.parseTime(todayDay.t.Fajr)) : "--";
      if (iftarEl) iftarEl.textContent = todayDay ? P.to12h(P.parseTime(todayDay.t.Maghrib)) : "--";
      tickCountdown();
      clearInterval(timer);
      timer = setInterval(tickCountdown, 1000);

      // Build 30-day timetable starting at Ramadan 1
      const tbody = document.getElementById("ramTableBody");
      if (tbody && status.startUtcMs) {
        const monthsCache = {};
        monthsCache[`${y}-${m}`] = curMonth;
        const rows = [];
        for (let i = 0; i < 30; i++) {
          const dt = new Date(status.startUtcMs + i * DAY_MS);
          const gy = dt.getUTCFullYear(), gm = dt.getUTCMonth() + 1, gd = dt.getUTCDate();
          const mk = `${gy}-${gm}`;
          if (!monthsCache[mk]) {
            monthsCache[mk] = await loadMonth(settings, gy, gm).catch(() => null);
            if (run !== runId) return;
          }
          const mObj = monthsCache[mk];
          const dayObj = mObj && mObj.days[P.dayKey(gy, gm, gd)];
          const isToday = zp.y === gy && zp.m === gm && zp.d === gd;
          const dateLabel = dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
          rows.push(
            `<tr class="${isToday ? "is-today" : ""}"><td>Day ${i + 1}</td><td>${esc(dateLabel)}</td><td>${esc(dayObj ? P.to12h(P.parseTime(dayObj.t.Fajr)) : "--")}</td><td>${esc(dayObj ? P.to12h(P.parseTime(dayObj.t.Maghrib)) : "--")}</td></tr>`
          );
        }
        tbody.innerHTML = rows.join("");
      }
      setStatusText("Showing times for " + (settings.label || settings.address) + ".");
    } catch (err) {
      if (run !== runId) return;
      setStatusText("Offline or network error — cached days are shown when available.");
    }
  }

  function renderDuas() {
    const wrap = document.getElementById("ramDuasWrap");
    if (!wrap) return;
    wrap.innerHTML = RAMADAN_DUAS.map(
      d => `
      <article class="ram-dua-card">
        <h2>${esc(d.title)}</h2>
        <p class="ram-ar" lang="ar" dir="rtl">${esc(d.arabic)}</p>
        <p class="ram-roman">${esc(d.roman)}</p>
        <p class="ram-en">${esc(d.english)}</p>
        <p class="ram-ref">Source: ${esc(d.reference)}</p>
        <button type="button" class="ram-btn-ghost ram-share-dua" data-id="${esc(d.id)}">Share Dua</button>
      </article>`
    ).join("");

    wrap.addEventListener("click", function (e) {
      const btn = e.target.closest(".ram-share-dua");
      if (!btn) return;
      const d = RAMADAN_DUAS.find(x => x.id === btn.dataset.id);
      if (d && window.SukunShare && window.SukunShare.open) {
        window.SukunShare.open({
          type: "dua",
          title: d.title,
          arabic: d.arabic,
          translation: d.english,
          reference: d.reference
        });
      }
    });
  }

  function renderTracker() {
    const grid = document.getElementById("ramTrackerGrid");
    const countEl = document.getElementById("ramTrackerCount");
    if (!grid) return;
    const saved = new Set(loadTracker());
    if (countEl) countEl.textContent = `${saved.size} / 30 days fasted`;
    const html = [];
    for (let i = 1; i <= 30; i++) {
      const on = saved.has(i);
      html.push(
        `<button type="button" class="ram-day-btn" data-day="${i}" aria-pressed="${on}" aria-label="Ramadan Day ${i}${on ? ", completed" : ""}"><span>Day ${i}</span><span>${on ? "✓" : "○"}</span></button>`
      );
    }
    grid.innerHTML = html.join("");
  }

  function init() {
    renderDuas();
    renderTracker();

    const grid = document.getElementById("ramTrackerGrid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        const b = e.target.closest(".ram-day-btn");
        if (!b) return;
        const dayNum = +b.dataset.day;
        const set = new Set(loadTracker());
        if (set.has(dayNum)) set.delete(dayNum);
        else set.add(dayNum);
        saveTracker(Array.from(set).sort((a, b2) => a - b2));
        renderTracker();
      });
    }

    const resetBtn = document.getElementById("ramTrackerReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        saveTracker([]);
        renderTracker();
      });
    }

    const form = document.getElementById("ramCityForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const val = (document.getElementById("ramCityInput").value || "").trim();
        if (!val) return;
        settings = Object.assign({}, settings, { address: val, label: val, lat: null, lng: null });
        saveSettings(settings);
        refreshTimes();
      });
    }

    const chips = document.getElementById("ramCityChips");
    if (chips) {
      chips.addEventListener("click", function (e) {
        const b = e.target.closest("button[data-city]");
        if (!b) return;
        const c = b.dataset.city;
        document.getElementById("ramCityInput").value = c;
        settings = Object.assign({}, settings, { address: c, label: c, lat: null, lng: null });
        saveSettings(settings);
        refreshTimes();
      });
    }

    refreshTimes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
