// Home ribbon: a short line before Islamic days (Ashura, Eids, Arafah, Dhul Hijjah, New Year), from 10 days before.
// Run: node tests/islamic_days_verification.js
const fs = require('fs'), path = require('path');
const main = fs.readFileSync(path.join(__dirname, '..', 'assets/js/main.js'), 'utf8');
const a = main.indexOf('function sukunHijriDay('), b = main.indexOf('function sukunRamadanBannerText(');
const store = {};
const ctx = new Function('localStorage', 'window', main.slice(a, b) + '\nreturn sukunIslamicDayText;');
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok ? '' : '  → ' + JSON.stringify(info)}`); };
const fn = ctx({ getItem: k => (k in store ? store[k] : null) }, {});
store.sukun_hijri_offset_v1 = '0'; // same as Makkah (Umm al-Qura) for a fixed test
const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', timeZone: 'UTC' });
const hij = d => { const p = {}; fmt.formatToParts(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))).forEach(x => p[x.type] = x.value); return [+p.month, +p.day]; };
// Walk a year and find the civil days that are 10 Muharram, 9 Dhul Hijjah and 1 Shawwal
const found = {};
for (let i = 0; i < 400; i++) { const d = new Date(2026, 11, 10 + i); const [m, dd] = hij(d); const k = m + '-' + dd; if (!found[k]) found[k] = d; }
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
check('Ashura day itself', fn(shift(found['1-10'], 0)) === 'Today is Day of Ashura', fn(shift(found['1-10'], 0)));
check('Ashura 3 days before', fn(shift(found['1-10'], -3)) === 'Day of Ashura is in 3 days', fn(shift(found['1-10'], -3)));
check('Arafah tomorrow', fn(shift(found['12-9'], -1)) === 'Day of Arafah is tomorrow', fn(shift(found['12-9'], -1)));
check('Eid al-Fitr 10 days before', fn(shift(found['10-1'], -10)) === 'Eid al-Fitr is in 10 days', fn(shift(found['10-1'], -10)));
check('no line on an ordinary day (15 Rabi al-Awwal)', fn(shift(found['3-15'], 0)) === '', fn(shift(found['3-15'], 0)));
check('ribbon adds the line and links to the calendar', /ribbon-islamic-day[\s\S]{0,80}calendar\.html/.test(main));
console.log(fail ? `\nISLAMIC DAYS CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL ISLAMIC DAYS CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
