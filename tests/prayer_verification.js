// Prayer Times page: time parsing, next prayer, countdown, API URLs and the month data.
// Run: node tests/prayer_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, Intl, Date };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/prayer.js'), 'utf8'), ctx);
const P = ctx.SukunPrayer;

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

// ---- parsing and formatting
check('"05:12 (IST)" parses to 312', P.parseTime('05:12 (IST)') === 312);
check('"18:45" parses to 1125', P.parseTime('18:45') === 1125);
check('bad time is null', P.parseTime('25:99') === null && P.parseTime('') === null);
check('to12h 312 → 5:12 AM', P.to12h(312) === '5:12 AM', P.to12h(312));
check('to12h 0 → 12:00 AM', P.to12h(0) === '12:00 AM', P.to12h(0));
check('to12h 720 → 12:00 PM', P.to12h(720) === '12:00 PM', P.to12h(720));
check('to12h 1125 → 6:45 PM', P.to12h(1125) === '6:45 PM', P.to12h(1125));
check('countdown 3h 5m 9s', P.formatCountdown(3 * 3600 + 5 * 60 + 9) === '3h 05m 09s', P.formatCountdown(11109));
check('countdown under an hour', P.formatCountdown(65) === '01m 05s', P.formatCountdown(65));
check('countdown never negative', P.formatCountdown(-5) === '00m 00s');

// ---- next prayer
const today = { Fajr: '05:30', Sunrise: '06:50', Dhuhr: '12:30', Asr: '15:45', Maghrib: '18:10', Isha: '19:30' };
const tomorrow = { Fajr: '05:31', Sunrise: '06:51', Dhuhr: '12:30', Asr: '15:45', Maghrib: '18:10', Isha: '19:30' };
const at = (h, m, s = 0) => h * 3600 + m * 60 + s;
let n = P.nextPrayer(today, tomorrow, at(4, 0));
check('before Fajr → Fajr', n.name === 'Fajr' && !n.tomorrow && n.secondsLeft === 90 * 60, JSON.stringify(n));
n = P.nextPrayer(today, tomorrow, at(6, 0));
check('after Fajr → Dhuhr (Sunrise is not a prayer)', n.name === 'Dhuhr', JSON.stringify(n));
n = P.nextPrayer(today, tomorrow, at(12, 30));
check('exactly at Dhuhr → Asr', n.name === 'Asr', JSON.stringify(n));
n = P.nextPrayer(today, tomorrow, at(12, 29, 59));
check('one second before Dhuhr → Dhuhr, 1s left', n.name === 'Dhuhr' && n.secondsLeft === 1, JSON.stringify(n));
n = P.nextPrayer(today, tomorrow, at(21, 0));
check('after Isha → tomorrow Fajr', n.name === 'Fajr' && n.tomorrow && n.minutes === 331 && n.secondsLeft === at(3, 0) + at(5, 31), JSON.stringify(n));
check('after Isha with no tomorrow → null', P.nextPrayer(today, null, at(21, 0)) === null);

// ---- dates and time zones
check('dayKey matches AlAdhan "DD-MM-YYYY"', P.dayKey(2026, 12, 8) === '08-12-2026');
const nx = P.addDays(2026, 12, 31, 1);
check('31 Dec + 1 day → 1 Jan next year', nx.y === 2027 && nx.m === 1 && nx.d === 1, JSON.stringify(nx));
const fixed = new Date(Date.UTC(2026, 11, 8, 20, 0, 0)); // 20:00 UTC
const kol = P.zonedParts('Asia/Kolkata', fixed);
check('zonedParts: 20:00 UTC is 01:30 next day in Kolkata', kol.d === 9 && kol.sec === at(1, 30), JSON.stringify(kol));
const lon = P.zonedParts('Europe/London', fixed);
check('zonedParts: London stays on 8 Dec 20:00', lon.d === 8 && lon.sec === at(20, 0), JSON.stringify(lon));
const bad = P.zonedParts('Not/AZone', fixed);
check('zonedParts: bad time zone falls back to device clock', bad.y === fixed.getFullYear(), JSON.stringify(bad));

// ---- API URLs
const city = { address: 'Hyderabad, India', method: 1, school: 1 };
check('city URL uses calendarByAddress', P.monthUrl(city, 2026, 12) ===
  'https://api.aladhan.com/v1/calendarByAddress/2026/12?address=Hyderabad%2C%20India&method=1&school=1', P.monthUrl(city, 2026, 12));
const geo = { lat: 17.39, lng: 78.49, method: 3, school: 0 };
check('location URL uses latitude/longitude and Shafi school 0', P.monthUrl(geo, 2026, 1) ===
  'https://api.aladhan.com/v1/calendar/2026/1?latitude=17.39&longitude=78.49&method=3&school=0', P.monthUrl(geo, 2026, 1));
check('URL is always https AlAdhan', /^https:\/\/api\.aladhan\.com\/v1\//.test(P.monthUrl({ address: '<x>', method: 1, school: 1 }, 2026, 1)));
check('settings signature changes with school', P.settingsSignature(city) !== P.settingsSignature({ ...city, school: 0 }));

// ---- month data
const sample = {
  code: 200, data: [
    { timings: { Fajr: '05:20 (IST)', Sunrise: '06:41 (IST)', Dhuhr: '12:14 (IST)', Asr: '16:12 (IST)', Maghrib: '17:47 (IST)', Isha: '19:03 (IST)', Imsak: '05:10 (IST)' },
      date: { gregorian: { date: '08-12-2026', weekday: { en: 'Tuesday' } }, hijri: { day: '28', month: { en: 'Jumādá al-ākhirah' }, year: '1448' } },
      meta: { timezone: 'Asia/Kolkata' } }
  ]
};
const slim = P.slimMonth(sample);
check('slimMonth keeps the time zone', slim && slim.tz === 'Asia/Kolkata');
check('slimMonth strips "(IST)"', slim && slim.days['08-12-2026'].t.Asr === '16:12', slim && JSON.stringify(slim.days['08-12-2026'].t));
check('slimMonth keeps only the six times', slim && Object.keys(slim.days['08-12-2026'].t).join() === 'Fajr,Sunrise,Dhuhr,Asr,Maghrib,Isha');
check('slimMonth Hijri text', slim && slim.days['08-12-2026'].hijri === '28 Jumādá al-ākhirah 1448 AH', slim && slim.days['08-12-2026'].hijri);
check('slimMonth rejects an error reply', P.slimMonth({ code: 400, data: 'Unable to geocode address.' }) === null);

// ---- page and site wiring
const html = fs.readFileSync(path.join(root, 'prayer.html'), 'utf8');
['prayerApp', 'prayerPlace', 'prayerDate', 'prayerHijri', 'prayerNextName', 'prayerNextAt', 'prayerCountdown', 'prayerList', 'prayerStatus',
  'prayerForm', 'prayerCity', 'prayerGeoBtn', 'prayerMethod', 'prayerSchoolHanafi', 'prayerHero', 'prayerEmpty', 'prayerChips']
  .forEach(id => check(`prayer.html has #${id}`, html.includes(`id="${id}"`)));
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('home page links to prayer.html', index.includes('href="prayer.html"'));
check('home page does not load prayer.js (keeps it light)', !index.includes('prayer.js'));
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('service worker saves prayer.html and prayer.js for offline', sw.includes('"prayer.html"') && sw.includes('"assets/js/prayer.js"'));
const js = fs.readFileSync(path.join(root, 'assets/js/prayer.js'), 'utf8');
check('no Devanagari in prayer page', !/[ऀ-ॿ]/.test(html + js));
check('location is rounded before it is sent', /Math\.round\(pos\.coords\.latitude \* 100\) \/ 100/.test(js));

// Clear choices for normal users
check('first method is "India (standard method)" (AlAdhan method 1, unchanged maths)', P.METHODS[0][0] === 1 && P.METHODS[0][1] === 'India (standard method)' && /most Indian masjids/.test(P.METHODS[0][2]));
check('every method has a region hint and a short explanation', P.METHODS.length === 6 && P.METHODS.every(m => m[1] && m[2]));
check('India: India method + Hanafi Asr', JSON.stringify(P.regionDefaults('Asia/Kolkata')) === '{"method":1,"school":1}');
check('Saudi Arabia: Umm al-Qura + Hanafi Asr', JSON.stringify(P.regionDefaults('Asia/Riyadh')) === '{"method":4,"school":1}');
check('Hanafi Asr in every region', ['Asia/Dubai','Africa/Cairo','Asia/Jakarta','Europe/London','America/Chicago',''].every(z => P.regionDefaults(z).school === 1));
check('UAE: Gulf Region', P.regionDefaults('Asia/Dubai').method === 8);
check('North America: ISNA; Europe: Muslim World League', P.regionDefaults('America/Chicago').method === 2 && P.regionDefaults('Europe/London').method === 3);
check('unknown time zone falls back to the India method', P.regionDefaults('').method === 1);
check('summary line reads well', P.settingsSummary(1, 1) === 'India (standard method) · Hanafi Asr' && P.settingsSummary(4, 0) === "Umm al-Qura · Shafi'i Asr", P.settingsSummary(1, 1));
const phtml = fs.readFileSync(path.join(root, 'prayer.html'), 'utf8'), qhtml = fs.readFileSync(path.join(root, 'qibla.html'), 'utf8');
check('Asr is Hanafi only (no other-school option)', /id="prayerSchoolHanafi"/.test(phtml) && !/prayerSchoolShafi/.test(phtml));
check('settings sit in a "Calculation settings" disclosure with a summary', /<details class="prayer-advanced"/.test(phtml) && /id="prayerAdvSummary"/.test(phtml));
check('moon sighting labels', /1 day behind Makkah \(India\)/.test(phtml) && />Same as Makkah</.test(phtml) && /Ramadan and Eid dates depend on local moon sighting\. Please confirm with your local masjid\./.test(phtml));
const chips = h => [...h.matchAll(/data-city="([^"]+)">([^<]+)</g)].map(m => m[2]).join(',');
check('Prayer city chips: Mumbai … Makkah', chips(phtml) === 'Mumbai,Delhi,Hyderabad,Lucknow,Kolkata,Bengaluru,Dubai,Makkah', chips(phtml));
check('Qibla city chips match', chips(qhtml) === 'Mumbai,Delhi,Hyderabad,Lucknow,Kolkata,Bengaluru,Dubai,Makkah', chips(qhtml));
check('no "Pakistan" in the page text', ![phtml, qhtml, js].some(s => /pakistan/i.test(s.replace(/Asia\/Karachi/g, ''))));

console.log(`\n${fail ? 'PRAYER CHECKS FAILED' : 'ALL PRAYER CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
