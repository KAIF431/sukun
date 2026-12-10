// Sukun — the Hijri date changes at Maghrib, not at midnight (maghrib.js + hijri.js).
// Run: node tests/maghrib_verification.js
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
function check(name, ok, info) {
  if (ok) { pass++; console.log("PASS  " + name); }
  else { fail++; console.log("FAIL  " + name + (info !== undefined ? "  → " + JSON.stringify(info) : "")); }
}

function makeEnv(store) {
  const data = Object.assign({}, store || {});
  const localStorage = {
    getItem: k => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: k => { delete data[k]; },
    key: i => Object.keys(data)[i] || null,
    get length() { return Object.keys(data).length; }
  };
  const ctx = { localStorage, Intl, Date, Math, JSON, String, Number, Object, Array, isFinite, parseInt, setTimeout, clearTimeout,
    document: { addEventListener() {}, getElementById: () => null, hidden: false } };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/maghrib.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/hijri.js"), "utf8"), ctx);
  return ctx;
}

// A saved Prayer Times month with Maghrib at 17:40 on 9 December 2026.
const month = { tz: "Asia/Kolkata", days: { "09-12-2026": { t: { Fajr: "05:30", Sunrise: "06:50", Dhuhr: "12:15", Asr: "15:20", Maghrib: "17:40", Isha: "19:00" } } } };
const saved = { "sukun_prayer_month_v1_mumbai|1|1|2026-12": JSON.stringify(month), "sukun_hijri_offset_v1": "0" };

{
  const w = makeEnv(saved);
  const before = w.SukunMaghrib.hijriDay(new Date(2026, 11, 9, 17, 39));
  const after = w.SukunMaghrib.hijriDay(new Date(2026, 11, 9, 17, 40));
  check("saved city: Maghrib time comes from the saved month", before.from === "saved" && before.maghrib === 17 * 60 + 40, before);
  check("1 minute before Maghrib: still today's Islamic day", !before.afterMaghrib && before.d === 9, before);
  check("at Maghrib: the Islamic day moves to the next date", after.afterMaghrib && after.d === 10 && after.m === 12, after);
  const hb = w.SukunHijri.todayParts(new Date(2026, 11, 9, 17, 39), 0), ha = w.SukunHijri.todayParts(new Date(2026, 11, 9, 17, 41), 0);
  check("Hijri date goes up by one day at Maghrib", (ha.d === hb.d + 1 && ha.m === hb.m) || (ha.d === 1 && ha.m !== hb.m), { hb, ha });
  check("after midnight the date stays the same as after Maghrib", JSON.stringify(w.SukunHijri.todayParts(new Date(2026, 11, 10, 0, 30), 0)) === JSON.stringify(ha));
  const off = w.SukunHijri.todayParts(new Date(2026, 11, 9, 18, 0), -1);
  check("the moon-sighting offset still applies after Maghrib", JSON.stringify(off) === JSON.stringify(hb), { off, hb });
  const end = w.SukunMaghrib.hijriDay(new Date(2026, 11, 31, 19, 0));
  check("after Maghrib on 31 December the day rolls into the next year", end.y === 2027 && end.m === 1 && end.d === 1, end);
  check("refresh timer points at today's Maghrib", Math.abs(w.SukunMaghrib.msUntilChange(new Date(2026, 11, 9, 17, 0)) - 40 * 60000) < 2000);
}

{
  const w = makeEnv({ sukun_prayer_settings_v1: JSON.stringify({ lat: 19.076, lng: 72.8777 }) });
  // Mumbai sunset on 9 December is about 18:02 IST.
  const v = w.SukunMaghrib.sunsetMinutes(19.076, 72.8777, 2026, 12, 9, 330);
  check("sunset worked out for Mumbai is about 18:02", Math.abs(v - (18 * 60 + 2)) <= 4, v);
  const l = w.SukunMaghrib.sunsetMinutes(51.5074, -0.1278, 2026, 6, 21, 60);
  check("sunset worked out for London in June is about 21:21", Math.abs(l - (21 * 60 + 21)) <= 4, l);
  const m = w.SukunMaghrib.maghribFor(2026, 12, 9, 330);
  check("saved coordinates are used when no month is saved", m.from === "city", m);
}

{
  const w = makeEnv({});
  const m = w.SukunMaghrib.maghribFor(2026, 12, 9, -new Date(2026, 11, 9).getTimezoneOffset());
  check("with nothing saved there is still a Maghrib time (zone or 18:00)", m.min > 15 * 60 && m.min < 22 * 60, m);
  check("polar night has no sunset (falls back safely)", w.SukunMaghrib.sunsetMinutes(78, 15, 2026, 12, 21, 60) === null);
}

// Wiring
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith(".html") && /footer\.js/.test(read(f)));
check("every page with the footer loads maghrib.js before it", pages.length > 20 && pages.every(f => { const s = read(f); return s.indexOf("maghrib.js") > -1 && s.indexOf("maghrib.js") < s.indexOf("footer.js"); }), pages.filter(f => !/maghrib\.js/.test(read(f))));
check("hijri.js pages load maghrib.js first", ["prayer.html", "calendar.html", "ramadan.html"].every(f => read(f).indexOf("maghrib.js") < read(f).indexOf("hijri.js")));
check("footer, ribbon, Ramadan, calendar and prayer use the Maghrib rule",
  /SukunMaghrib\.hijriDay/.test(read("assets/js/footer.js")) && /sukunHijriDay\(d\)/.test(read("assets/js/main.js")) &&
  /SukunMaghrib\.hijriDay/.test(read("assets/js/ramadan.js")) && /todayParts/.test(read("assets/js/calendar.js")) && /parseTime\(today\.t\.Maghrib\)/.test(read("assets/js/prayer.js")));
check("kept for offline use", /"assets\/js\/maghrib\.js"/.test(read("sw.js")));

console.log(fail ? `MAGHRIB CHECKS FAILED — ${pass} passed, ${fail} failed` : `ALL MAGHRIB CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
