/* ==========================================================================
   SUKUN — Prayer Times page (prayer.html only; never loaded on the home page)
   Times come from the free AlAdhan API (https://aladhan.com/prayer-times-api).
   A whole month is fetched at once and kept on this device, so the page keeps
   working offline for the rest of the month. The location is stored only in
   localStorage and is sent only to AlAdhan to calculate the times.
   ========================================================================== */
(function () {
  "use strict";

  const SETTINGS_KEY = "sukun_prayer_settings_v1";
  const MONTH_PREFIX = "sukun_prayer_month_v1_";
  const API = "https://api.aladhan.com/v1/";
  const LOADING = "Loading prayer times…";
  const DAY_PRAYERS = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const SALAH = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const ARABIC = { Fajr: "الفجر", Sunrise: "الشروق", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  // [AlAdhan method id, label, short hint]
  const METHODS = [
    [1, "India (standard method)", "Hanafi standard used by most Indian masjids (Fajr and Isha at 18°)."],
    [3, "Muslim World League (Europe, Far East)", "Fajr at 18°, Isha at 17°."],
    [4, "Umm al-Qura (Saudi Arabia)", "The method used in Makkah: Isha 90 minutes after Maghrib."],
    [2, "ISNA (North America)", "Fajr and Isha at 15°."],
    [5, "Egypt", "Fajr at 19.5°, Isha at 17.5°."],
    [8, "Gulf Region (UAE, Qatar, Kuwait)", "Fajr at 19.5°, Isha 90 minutes after Maghrib."]
  ];
  const SCHOOL_LABEL = { 1: "Hanafi Asr", 0: "Shafi'i Asr" };

  // Sensible first choice from the device's time zone; a saved choice always wins.
  const SOUTH_ASIA = ["Asia/Kolkata", "Asia/Calcutta", "Asia/Karachi", "Asia/Dhaka", "Asia/Colombo", "Asia/Kathmandu", "Asia/Katmandu", "Asia/Thimphu"];
  function regionDefaults(timeZone) {
    const z = String(timeZone || "");
    if (SOUTH_ASIA.includes(z)) return { method: 1, school: 1 };
    if (z === "Asia/Riyadh") return { method: 4, school: 1 };
    if (["Asia/Dubai", "Asia/Qatar", "Asia/Kuwait", "Asia/Bahrain", "Asia/Muscat"].includes(z)) return { method: 8, school: 1 };
    if (z === "Africa/Cairo") return { method: 5, school: 1 };
    if (z.startsWith("America/")) return { method: 2, school: 1 };
    if (z.startsWith("Europe/")) return { method: 3, school: 1 };
    if (["Asia/Kuala_Lumpur", "Asia/Jakarta", "Asia/Singapore", "Asia/Brunei"].includes(z)) return { method: 3, school: 1 };
    return { method: 1, school: 1 };
  }
  function deviceZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; }
  }
  function settingsSummary(method, school) {
    const m = METHODS.find(x => x[0] === method) || METHODS[0];
    return `${m[1].replace(/ \((?!standard).*\)$/, "")} · ${SCHOOL_LABEL[school === 0 ? 0 : 1]}`;
  }

  // ---------- Pure helpers (also used by tests/prayer_verification.js) ----------

  // "05:12 (IST)" -> 312 minutes after midnight
  function parseTime(value) {
    const m = /(\d{1,2}):(\d{2})/.exec(String(value || ""));
    if (!m) return null;
    const h = +m[1], min = +m[2];
    if (h > 23 || min > 59) return null;
    return h * 60 + min;
  }

  function to12h(minutes) {
    if (minutes == null) return "--";
    const h = Math.floor(minutes / 60) % 24, m = minutes % 60;
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  }

  // Clock time in the prayer location's own time zone, so the countdown is right
  // even when the chosen city is in another country.
  function zonedParts(timeZone, date) {
    const d = date || new Date();
    try {
      const parts = {};
      new Intl.DateTimeFormat("en-GB", {
        timeZone: timeZone || undefined, hourCycle: "h23",
        year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit"
      }).formatToParts(d).forEach(p => { parts[p.type] = p.value; });
      return { y: +parts.year, m: +parts.month, d: +parts.day, sec: (+parts.hour % 24) * 3600 + +parts.minute * 60 + +parts.second };
    } catch (e) {
      return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), sec: d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() };
    }
  }

  function dayKey(y, m, d) {
    return `${String(d).padStart(2, "0")}-${String(m).padStart(2, "0")}-${y}`;
  }

  function addDays(y, m, d, n) {
    const t = new Date(Date.UTC(y, m - 1, d + n));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  // The next of the five daily prayers (Sunrise is shown but is not a prayer).
  function nextPrayer(today, tomorrow, nowSec) {
    for (const name of SALAH) {
      const t = parseTime(today && today[name]);
      if (t != null && t * 60 > nowSec) return { name, minutes: t, secondsLeft: t * 60 - nowSec, tomorrow: false };
    }
    const fajr = parseTime(tomorrow && tomorrow.Fajr);
    if (fajr == null) return null;
    return { name: "Fajr", minutes: fajr, secondsLeft: 86400 - nowSec + fajr * 60, tomorrow: true };
  }

  function formatCountdown(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const mm = String(m).padStart(2, "0"), ss = String(sec).padStart(2, "0");
    return h > 0 ? `${h}h ${mm}m ${ss}s` : `${mm}m ${ss}s`;
  }

  function monthUrl(settings, y, m) {
    const common = `method=${encodeURIComponent(settings.method)}&school=${settings.school === 0 ? 0 : 1}`;
    if (settings.lat != null && settings.lng != null) {
      return `${API}calendar/${y}/${m}?latitude=${settings.lat}&longitude=${settings.lng}&${common}`;
    }
    return `${API}calendarByAddress/${y}/${m}?address=${encodeURIComponent(settings.address || "")}&${common}`;
  }

  // Keep only what the page needs, so the month fits easily in localStorage.
  function slimMonth(json) {
    if (!json || json.code !== 200 || !Array.isArray(json.data) || !json.data.length) return null;
    const days = {};
    let tz = "";
    json.data.forEach(day => {
      const g = day.date && day.date.gregorian, h = day.date && day.date.hijri;
      if (!g || !day.timings) return;
      const t = {};
      DAY_PRAYERS.forEach(p => { t[p] = String(day.timings[p] || "").slice(0, 5); });
      days[g.date] = {
        t,
        hijri: h ? `${+h.day} ${h.month && h.month.en ? h.month.en : ""} ${h.year} AH` : "",
        weekday: g.weekday && g.weekday.en ? g.weekday.en : ""
      };
      tz = tz || (day.meta && day.meta.timezone) || "";
    });
    return Object.keys(days).length ? { tz, days } : null;
  }

  function settingsSignature(s) {
    const where = s.lat != null ? `${s.lat},${s.lng}` : String(s.address || "").trim().toLowerCase();
    return `${where}|${s.method}|${s.school}`;
  }

  window.SukunPrayer = { parseTime, to12h, zonedParts, dayKey, addDays, nextPrayer, formatCountdown, monthUrl, slimMonth, settingsSignature, SALAH, METHODS, regionDefaults, settingsSummary };

  if (typeof document === "undefined" || !document.getElementById("prayerApp")) return;

  // ---------- Storage ----------
  const REGION = regionDefaults(deviceZone());
  function loadSettings() {
    try {
      const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (s && (s.address || s.lat != null)) return { ...REGION, ...s };
    } catch (e) {}
    return null;
  }
  function saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function monthKey(s, y, m) { return MONTH_PREFIX + settingsSignature(s) + "|" + y + "-" + m; }
  function readMonth(s, y, m) {
    try { return JSON.parse(localStorage.getItem(monthKey(s, y, m)) || "null"); } catch (e) { return null; }
  }
  function writeMonth(s, y, m, data) {
    try {
      // Keep at most a few months on the device.
      const old = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(MONTH_PREFIX)) old.push(k);
      }
      old.sort().slice(0, Math.max(0, old.length - 3)).forEach(k => localStorage.removeItem(k));
      localStorage.setItem(monthKey(s, y, m), JSON.stringify(data));
    } catch (e) {}
  }

  async function getMonth(s, y, m) {
    const cached = readMonth(s, y, m);
    if (cached) return cached;
    const res = await fetch(monthUrl(s, y, m));
    const json = await res.json().catch(() => null);
    const slim = slimMonth(json);
    if (!slim) {
      const err = new Error("bad-response");
      err.notFound = !!(json && (json.code === 400 || json.code === 404));
      throw err;
    }
    writeMonth(s, y, m, slim);
    return slim;
  }

  // ---------- Page ----------
  const $ = id => document.getElementById(id);
  const els = {
    place: $("prayerPlace"), date: $("prayerDate"), hijri: $("prayerHijri"),
    nextName: $("prayerNextName"), nextAt: $("prayerNextAt"), countdown: $("prayerCountdown"),
    nextLive: $("prayerNextLive"),
    list: $("prayerList"), status: $("prayerStatus"), form: $("prayerForm"), city: $("prayerCity"),
    geo: $("prayerGeoBtn"), method: $("prayerMethod"), schoolHanafi: $("prayerSchoolHanafi"),
    methodHint: $("prayerMethodHint"), advSummary: $("prayerAdvSummary"), autoHint: $("prayerAutoHint"),
    schoolShafi: $("prayerSchoolShafi"), hero: $("prayerHero"), empty: $("prayerEmpty"), chips: $("prayerChips")
  };

  // Sukun follows the Hanafi madhab: Asr is always the Hanafi time, also for older saved settings.
  let settings = loadSettings();
  if (settings) settings.school = 1;
  let today = null, tomorrow = null, tz = "", shownKey = "", timer = 0, runId = 0;

  // Older saved settings have no "custom" flag: treat them as chosen when they differ from the region default.
  let customChosen = !!settings && (typeof settings.custom === "boolean" ? settings.custom : (settings.method !== REGION.method || settings.school !== REGION.school));
  METHODS.forEach(([id, label]) => {
    const o = document.createElement("option");
    o.value = id; o.textContent = label;
    els.method.appendChild(o);
  });

  function setStatus(text, isError) {
    els.status.textContent = text || "";
    els.status.classList.toggle("is-error", !!isError);
  }

  function syncControls() {
    const s = settings || REGION;
    els.method.value = String(s.method);
    els.schoolHanafi.checked = s.school !== 0;
    if (els.schoolShafi) els.schoolShafi.checked = false;
    showChoice();
    if (s.address && document.activeElement !== els.city) els.city.value = s.address;
  }

  function showChoice() {
    const method = +els.method.value || 1, school = 1;
    const m = METHODS.find(x => x[0] === method);
    if (els.methodHint) els.methodHint.textContent = m ? m[2] : "";
    if (els.advSummary) els.advSummary.textContent = settingsSummary(method, school);
    if (els.autoHint) els.autoHint.hidden = customChosen;
  }

  let lastPassed = -1;
  function renderList(nowSec, next) {
    const rows = DAY_PRAYERS.map(name => {
      const t = parseTime(today.t[name]);
      const isNext = next && !next.tomorrow && next.name === name;
      const passed = t != null && t * 60 <= nowSec && !isNext;
      const cls = ["prayer-row", isNext ? "is-next" : "", passed ? "is-passed" : "", name === "Sunrise" ? "is-sunrise" : ""].join(" ").trim();
      return `<li class="${cls}"><span class="prayer-row-name">${name === "Dhuhr" && today.weekday === "Friday" ? "Dhuhr (Jumu'ah)" : name}` +
        `<span class="prayer-row-ar" lang="ar" dir="rtl">${ARABIC[name]}</span></span>` +
        `<span class="prayer-row-time">${to12h(t)}</span></li>`;
    });
    els.list.innerHTML = rows.join("");
  }

  function tick() {
    if (!today) return;
    const now = zonedParts(tz);
    const key = dayKey(now.y, now.m, now.d);
    if (key !== shownKey) { refresh(); return; }
    const next = nextPrayer(today.t, tomorrow && tomorrow.t, now.sec);
    if (!next) { els.countdown.textContent = "--"; return; }
    const label = next.tomorrow ? "Fajr (tomorrow)" : next.name;
    // Sunrise passes without changing the next prayer, so also redraw when the number of passed rows changes.
    const passedNow = DAY_PRAYERS.filter(n => { const t = parseTime(today.t[n]); return t != null && t * 60 <= now.sec; }).length;
    if (passedNow !== lastPassed) { lastPassed = passedNow; renderList(now.sec, next); }
    if (els.nextName.textContent !== label) {
      els.nextName.textContent = label;
      els.nextAt.textContent = "at " + to12h(next.minutes);
      if (els.nextLive) {
        els.nextLive.textContent = `Next prayer for ${els.place.textContent || "your location"}: ${label} at ${to12h(next.minutes)}.`;
      }
      renderList(now.sec, next);
    }
    els.countdown.textContent = formatCountdown(next.secondsLeft);
  }

  async function refresh() {
    clearInterval(timer);
    syncControls();
    if (!settings) {
      els.hero.hidden = true; els.empty.hidden = false; els.list.innerHTML = "";
      return;
    }
    const run = ++runId;
    els.empty.hidden = true; els.hero.hidden = false;
    els.place.textContent = settings.label || settings.address || "Your location";
    setStatus(LOADING);
    try {
      // The month is fetched for the location's date; first guess with this device's clock.
      let now = zonedParts(tz || undefined);
      let month = await getMonth(settings, now.y, now.m);
      if (run !== runId) return;
      // Work in locals and only publish them once this is still the newest request, so a slower
      // answer for a city the reader already left can never overwrite the current one.
      const cityTz = month.tz || "";
      now = zonedParts(cityTz);
      if (!month.days[dayKey(now.y, now.m, now.d)]) month = await getMonth(settings, now.y, now.m);
      if (run !== runId) return;
      const key = dayKey(now.y, now.m, now.d);
      const dToday = month.days[key];
      if (!dToday) throw new Error("day-missing");
      const nx = addDays(now.y, now.m, now.d, 1);
      const nxKey = dayKey(nx.y, nx.m, nx.d);
      let dTomorrow = month.days[nxKey] || null;
      if (!dTomorrow) {
        try { dTomorrow = (await getMonth(settings, nx.y, nx.m)).days[nxKey] || null; } catch (e) { dTomorrow = null; }
      }
      if (run !== runId) return;
      tz = cityTz; today = dToday; tomorrow = dTomorrow;
      shownKey = key;
      const g = new Date(Date.UTC(now.y, now.m - 1, now.d));
      els.date.textContent = g.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      showHijri(now);
      els.nextName.textContent = "";
      if (els.status.textContent === LOADING) setStatus(""); // never clear a newer message
      tick();
      timer = setInterval(tick, 1000);
    } catch (e) {
      if (run !== runId) return;
      today = null;
      els.countdown.textContent = "--";
      els.nextName.textContent = "";
      els.nextAt.textContent = "";
      els.list.innerHTML = "";
      if (e && e.notFound) setStatus("We could not find that place. Please try a bigger nearby city, for example \"Mumbai, India\".", true);
      else if (!navigator.onLine) setStatus("You are offline. Prayer times for this place are not saved yet. Please connect once to load them.", true);
      else setStatus("Prayer times could not be loaded right now. Please try again in a moment.", true);
    }
  }

  function applySettings(next) {
    settings = { ...(settings || {}), method: +els.method.value || 1, school: 1, custom: customChosen, ...next };
    saveSettings(settings);
    tz = "";
    refresh();
  }

  els.form.addEventListener("submit", e => {
    e.preventDefault();
    const address = els.city.value.trim().replace(/\s+/g, " ");
    if (address.length < 2) { setStatus("Please type a city name, for example \"Hyderabad, India\".", true); return; }
    applySettings({ address, label: address, lat: null, lng: null });
  });

  els.chips.addEventListener("click", e => {
    const btn = e.target.closest("[data-city]");
    if (!btn) return;
    els.city.value = btn.dataset.city;
    applySettings({ address: btn.dataset.city, label: btn.dataset.city, lat: null, lng: null });
  });

  els.geo.addEventListener("click", () => {
    if (!navigator.geolocation) { setStatus("Your browser cannot share your location. Please type your city instead.", true); return; }
    setStatus("Asking your browser for your location…");
    navigator.geolocation.getCurrentPosition(pos => {
      // Two decimal places (about 1 km) is plenty for prayer times and keeps the exact spot private.
      const lat = Math.round(pos.coords.latitude * 100) / 100;
      const lng = Math.round(pos.coords.longitude * 100) / 100;
      els.city.value = "";
      applySettings({ lat, lng, address: "", label: "Your current location" });
    }, err => {
      setStatus(err && err.code === 1
        ? "Location permission was not given. You can type your city instead."
        : "Your location could not be found. Please type your city instead.", true);
    }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
  });

  function onChoice() { customChosen = true; showChoice(); if (settings) applySettings({}); }
  els.method.addEventListener("change", onChoice);
  [els.schoolHanafi, els.schoolShafi].forEach(r => r && r.addEventListener("change", onChoice));

  // The Hijri date follows the reader's moon-sighting setting (hijri.js) when it is loaded.
  let lastNow = null;
  function showHijri(now) {
    lastNow = now;
    const H = window.SukunHijri;
    // The Islamic day starts at Maghrib: after this city's Maghrib, show the next day's Hijri date.
    const mg = today && today.t ? parseTime(today.t.Maghrib) : null;
    const cur = zonedParts(tz);
    const after = mg != null && cur.y === now.y && cur.m === now.m && cur.d === now.d && cur.sec >= mg * 60;
    const g = after ? addDays(now.y, now.m, now.d, 1) : now;
    els.hijri.textContent = H ? H.format(H.hijriFor(g.y, g.m, g.d, H.getOffset())) : (today && today.hijri) || "";
    els.hijri.dataset.afterMaghrib = after ? "1" : "";
  }
  setInterval(() => { if (lastNow) showHijri(lastNow); }, 30000);
  document.addEventListener("sukun-hijri-change", () => { if (lastNow) showHijri(lastNow); });

  document.addEventListener("visibilitychange", () => { if (!document.hidden && today) tick(); });

  refresh();
})();
