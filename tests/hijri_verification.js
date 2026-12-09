// Hijri date and Islamic dates: calendar maths, moon-sighting offset, home ribbon helper.
// Run: node tests/hijri_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const store = {};
const ctx = { console, Intl, Date, localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } } };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/hijri.js'), 'utf8'), ctx);
const H = ctx.SukunHijri;

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

// Known Umm al-Qura dates
const f = (y, m, d, o) => H.format(H.hijriFor(y, m, d, o || 0));
check('8 Dec 2026 = 28 Jumada al-Akhirah 1448 AH', f(2026, 12, 8) === '28 Jumada al-Akhirah 1448 AH', f(2026, 12, 8));
check('1 Jan 2026 = 12 Rajab 1447 AH', f(2026, 1, 1) === '12 Rajab 1447 AH', f(2026, 1, 1));
check('18 Feb 2026 = 1 Ramadan 1447 AH (Umm al-Qura)', f(2026, 2, 18) === '1 Ramadan 1447 AH', f(2026, 2, 18));
check('one day behind on 18 Feb 2026 = 29 Sha\'ban (Sha\'ban 1447 had 29 days)', f(2026, 2, 18, -1) === "29 Sha'ban 1447 AH", f(2026, 2, 18, -1));
check('one day ahead on 17 Feb 2026 = 1 Ramadan', f(2026, 2, 17, 1) === '1 Ramadan 1447 AH', f(2026, 2, 17, 1));
check('12 month names, Latin only', H.MONTHS.length === 12 && H.MONTHS.every(m => /^[A-Za-z' -]+$/.test(m)));

// Upcoming events from 8 Dec 2026
const up = H.upcoming(2026, 12, 8, 0, 6);
check('six coming dates, nearest first', up.length === 6 && up.every((e, i) => i === 0 || e.days > up[i - 1].days), up.map(e => e.days).join(','));
check('first coming date is Ramadan 1448', up[0].name === 'Ramadan begins' && up[0].hijriYear === 1448, up[0].name);
const ram = up[0];
check('Ramadan 1448 begins 8 Feb 2027 (Umm al-Qura)', ram.date.toISOString().slice(0, 10) === '2027-02-08', ram.date.toISOString());
const eid = up.find(e => e.name === 'Eid al-Fitr');
check('Eid al-Fitr 1448 after Ramadan', eid && eid.days > ram.days + 28 && eid.days <= ram.days + 30, eid && eid.days);
const behind = H.upcoming(2026, 12, 8, -1, 1)[0];
check('"one day behind" moves Ramadan a day later', behind.days === ram.days + 1, behind.days);
check('every event has a name and Hijri note', H.EVENTS.every(e => e.name && e.note && e.m >= 1 && e.m <= 12));
check('today counts as day 0', H.upcoming(2027, 2, 8, 0, 1)[0].days === 0);

// Offset storage
check('until chosen, the offset follows the region (this device: ' + Intl.DateTimeFormat().resolvedOptions().timeZone + ')', H.isAutoOffset() && H.getOffset() === H.regionOffset(Intl.DateTimeFormat().resolvedOptions().timeZone));
check('India starts 1 day behind Makkah', H.regionOffset('Asia/Kolkata') === -1 && H.regionOffset('Asia/Calcutta') === -1);
check('Gulf, Europe and America start the same as Makkah', ['Asia/Riyadh', 'Asia/Dubai', 'Europe/London', 'America/New_York', ''].every(z => H.regionOffset(z) === 0));
H.setOffset(-1);
check('offset -1 is saved', H.getOffset() === -1 && store.sukun_hijri_offset_v1 === '-1');
H.setOffset(5);
check('offset outside ±1 is saved as 0', H.getOffset() === 0);

// Home ribbon helper in main.js gives the same answer as hijri.js
const main = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const a = main.indexOf('const SUKUN_HIJRI_MONTHS'), b = main.indexOf('document.addEventListener("DOMContentLoaded"', a);
const ctx2 = { Intl, Date, localStorage: { getItem: () => '-1' } };
vm.createContext(ctx2);
vm.runInContext(main.slice(a, b) + ';this.T = sukunHijriToday;', ctx2);
check('home ribbon date matches hijri.js (with -1 offset)', ctx2.T(new Date(2026, 1, 18)) === "29 Sha'ban 1447 AH", ctx2.T(new Date(2026, 1, 18)));
check('home ribbon and hijri.js use the same month names', /"Jumada al-Akhirah"/.test(main.slice(a, b)) && main.slice(a, b).includes(JSON.stringify(H.MONTHS).slice(1, -1).replace(/,/g, ', ').slice(0, 30)));

// Wiring
const prayer = fs.readFileSync(path.join(root, 'prayer.html'), 'utf8');
check('prayer page has the Islamic dates card', ['hijriToday', 'hijriEvents', 'hijriOffset', 'hijriTitle'].every(id => prayer.includes(`id="${id}"`)));
check('prayer page loads hijri.js', /assets\/js\/hijri\.js/.test(prayer));
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('service worker saves hijri.js', sw.includes('"assets/js/hijri.js"'));
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('home page does not load hijri.js (ribbon code is tiny and inline)', !/hijri\.js/.test(index));

console.log(`\n${fail ? 'HIJRI CHECKS FAILED' : 'ALL HIJRI CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
