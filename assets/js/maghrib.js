/* ==========================================================================
   SUKUN — The Islamic day starts at Maghrib (every page)
   After Maghrib the Hijri date shown anywhere on Sukun is the next day's.
   Maghrib comes, in this order, from:
     1. the Prayer Times page's saved month for today (exact time for the saved city),
     2. sunset worked out from the saved city's coordinates,
     3. sunset for the middle of the device's time zone,
     4. 18:00 on the device clock.
   The reader's moon-sighting offset (hijri.js) is applied on top by each caller.
   ========================================================================== */
(function () {
  "use strict";
  if (window.SukunMaghrib) return;

  const SETTINGS_KEY = "sukun_prayer_settings_v1";
  const MONTH_PREFIX = "sukun_prayer_month_v1_";
  const DAY = 86400000;
  // Rough middle of common time zones, only used when no city is saved.
  const ZONES = {
    "Asia/Kolkata": [22.5, 79], "Asia/Calcutta": [22.5, 79], "Asia/Karachi": [28, 68.5], "Asia/Dhaka": [23.8, 90.4],
    "Asia/Colombo": [7.3, 80.6], "Asia/Kathmandu": [27.7, 85.3], "Asia/Katmandu": [27.7, 85.3], "Asia/Thimphu": [27.5, 89.6],
    "Asia/Riyadh": [24.7, 46.7], "Asia/Dubai": [25.2, 55.3], "Asia/Qatar": [25.3, 51.5], "Asia/Kuwait": [29.4, 47.9],
    "Asia/Bahrain": [26.2, 50.6], "Asia/Muscat": [23.6, 58.4], "Asia/Jakarta": [-6.2, 106.8], "Asia/Kuala_Lumpur": [3.1, 101.7],
    "Asia/Singapore": [1.35, 103.8], "Asia/Istanbul": [41, 29], "Europe/Istanbul": [41, 29], "Africa/Cairo": [30, 31.2],
    "Europe/London": [52.5, -1.5], "Europe/Paris": [46.6, 2.4], "Europe/Berlin": [51.2, 10.4], "America/New_York": [40.7, -74],
    "America/Chicago": [41.9, -87.6], "America/Denver": [39.7, -105], "America/Los_Angeles": [34.1, -118.2],
    "America/Toronto": [43.7, -79.4], "Australia/Sydney": [-33.9, 151.2], "Africa/Lagos": [6.5, 3.4], "Africa/Nairobi": [-1.3, 36.8]
  };

  function deviceZone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Sunset in minutes after local midnight (NOAA solar equations, standard 0.833° refraction).
  function sunsetMinutes(lat, lng, y, m, d, tzOffsetMin) {
    const rad = Math.PI / 180;
    const n = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / DAY);
    const g = 2 * Math.PI / 365 * (n - 1);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g)
      + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const cosH = Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl);
    if (cosH < -1 || cosH > 1) return null; // polar day or night
    const ha = Math.acos(cosH) / rad;
    return Math.round(720 - 4 * (lng - ha) - eq + tzOffsetMin);
  }

  function readJson(key) { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; } }

  // Maghrib for the local day y-m-d, in minutes after midnight, and where the time came from.
  function maghribFor(y, m, d, tzOffsetMin) {
    const s = readJson(SETTINGS_KEY);
    try {
      const want = `${pad(d)}-${pad(m)}-${y}`, tail = `|${y}-${m}`;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.indexOf(MONTH_PREFIX) !== 0 || k.slice(-tail.length) !== tail) continue;
        const month = readJson(k), day = month && month.days && month.days[want];
        const t = day && day.t && /^(\d{1,2}):(\d{2})/.exec(day.t.Maghrib || "");
        if (t) return { min: +t[1] * 60 + +t[2], from: "saved" };
      }
    } catch (e) {}
    if (s && s.lat != null && s.lng != null && isFinite(+s.lat) && isFinite(+s.lng)) {
      const v = sunsetMinutes(+s.lat, +s.lng, y, m, d, tzOffsetMin);
      if (v != null) return { min: v, from: "city" };
    }
    const z = ZONES[deviceZone()];
    if (z) {
      const v = sunsetMinutes(z[0], z[1], y, m, d, tzOffsetMin);
      if (v != null) return { min: v, from: "zone" };
    }
    return { min: 18 * 60, from: "default" };
  }

  // The local calendar day whose Hijri date is current: today, or tomorrow once Maghrib has come.
  function hijriDay(now) {
    const t = now || new Date();
    const y = t.getFullYear(), m = t.getMonth() + 1, d = t.getDate();
    const mg = maghribFor(y, m, d, -t.getTimezoneOffset());
    const minutes = t.getHours() * 60 + t.getMinutes();
    const after = minutes >= mg.min;
    const day = after ? new Date(y, m - 1, d + 1) : t;
    return { y: day.getFullYear(), m: day.getMonth() + 1, d: day.getDate(), afterMaghrib: after, maghrib: mg.min, from: mg.from };
  }

  // Milliseconds until the shown Hijri date next changes (Maghrib today, or the next local midnight + its Maghrib).
  function msUntilChange(now) {
    const t = now || new Date();
    const h = hijriDay(t);
    if (!h.afterMaghrib) {
      const at = new Date(t.getFullYear(), t.getMonth(), t.getDate(), 0, h.maghrib, 0, 0);
      return Math.max(1000, at - t + 1000);
    }
    const tomorrow = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
    const mg = maghribFor(tomorrow.getFullYear(), tomorrow.getMonth() + 1, tomorrow.getDate(), -tomorrow.getTimezoneOffset());
    return Math.max(1000, new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 0, mg.min, 0, 0) - t + 1000);
  }

  // Run fn now-ish and again each time the Hijri date changes while the page stays open.
  function onChange(fn) {
    let timer = 0;
    const arm = () => {
      clearTimeout(timer);
      // Timers can sleep with the device; cap the wait so a woken phone catches up within a few minutes.
      timer = setTimeout(() => { fn(); arm(); }, Math.min(msUntilChange(), 5 * 60000));
    };
    arm();
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { fn(); arm(); } });
  }

  window.SukunMaghrib = { sunsetMinutes, maghribFor, hijriDay, msUntilChange, onChange };
})();
