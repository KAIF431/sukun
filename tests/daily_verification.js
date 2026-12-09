/**
 * SUKUN — Hadith of the day (home) and Today's Dua (Azkar page).
 * Usage: node tests/daily_verification.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, info) {
  if (ok) { pass++; console.log('PASS ', name); }
  else { fail++; console.log('FAIL ', name, info === undefined ? '' : JSON.stringify(info).slice(0, 400)); }
}

// ---------- Data ----------
const data = read('assets/js/daily-hadith-data.js');
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(data, ctx);
const list = ctx.window.SukunDailyHadith;
const { PICKS } = require(path.join(root, 'tools/build-daily-hadith.js'));
check('32 Hadith, one per pick in the build tool', Array.isArray(list) && list.length === 32 && list.length === PICKS.length);
check('only Sahih al-Bukhari and Sahih Muslim', list.every(h => h.book === 'Sahih al-Bukhari' || h.book === 'Sahih Muslim'));
check('every Hadith has Arabic, English, Urdu, topic and reference', list.every(h => h.arabic && h.english && h.urdu && h.topic && h.reference));
check('each English text contains the words it was picked for', PICKS.every(([b, n, , , must]) => (list.find(h => h.id === `${b}-${n}`) || {}).english.includes(must)));
check('Muslim references use Book/Hadith numbers', list.filter(h => h.book === 'Sahih Muslim').every(h => /^Sahih Muslim, Book \d+, Hadith \d+$/.test(h.reference)));
check('Bukhari references use the common numbering', list.filter(h => h.book === 'Sahih al-Bukhari').every(h => h.reference === `Sahih al-Bukhari ${h.num}`));
check('no repeats', new Set(list.map(h => h.id)).size === list.length);
check('short enough for a home card (English under 600 characters)', list.every(h => h.english.length < 600), list.filter(h => h.english.length >= 600).map(h => h.id));

// ---------- Day pick ----------
const js = read('assets/js/hadith-of-day.js');
const fakeCard = { dataset: {}, innerHTML: '', addEventListener() {} };
const win = { SukunDailyHadith: list, localStorage: { getItem: () => null, setItem() {} } };
const sandbox = { window: win, document: { getElementById: id => (id === 'hotdCard' ? fakeCard : null), head: { appendChild() {} }, createElement: () => ({}) }, localStorage: win.localStorage, location: { hash: '', origin: 'x', pathname: '/' }, navigator: {} };

vm.createContext(sandbox); vm.runInContext(js, sandbox);
const api = win.SukunHadithOfDay;
const a = api.pick(list, new Date(2026, 11, 9, 0, 5)), b = api.pick(list, new Date(2026, 11, 9, 23, 55)), c = api.pick(list, new Date(2026, 11, 10, 0, 5));
check('same Hadith all day, a new one the next day', a === b && a !== c);
const seen = new Set(); for (let i = 0; i < 32; i++) seen.add(api.pick(list, new Date(2026, 0, 1 + i)).id);
check('every Hadith appears once in 32 days', seen.size === 32);
check('renders without the data request when data is ready (no observer)', fakeCard.dataset.state === 'ready' && /hotd-en/.test(fakeCard.innerHTML) && /· Sahih/.test(fakeCard.innerHTML));

// ---------- Pages ----------
const index = read('index.html');
check('home has the "Hadith of the Day" section with a reserved card', /id="hadith-of-the-day"/.test(index) && /id="hotdCard"[^>]*data-state="loading"/.test(index));
check('home loads only the small script; data is loaded on demand', /hadith-of-day\.js\?v=\d[^"]*" defer/.test(index) && !/daily-hadith-data\.js/.test(index));
const azkar = read('azkar.html');
check('Azkar page has a "Today\'s Dua" card and loads the verified Duas', /id="todayDua"/.test(azkar) && /duas-data\.js\?v=\d/.test(azkar) && /today-dua\.js\?v=\d/.test(azkar));
const td = read('assets/js/today-dua.js');
check('Today\'s Dua links to the full Duas page', /duas\.html#/.test(td));
const sw = read('sw.js');
check('offline: new scripts are in the service worker shell', ['"assets/js/hadith-of-day.js"', '"assets/js/daily-hadith-data.js"', '"assets/js/today-dua.js"'].every(x => sw.includes(x)));
const all = js + td + data;
check('no Devanagari', !/[ऀ-ॿ]/.test(all));

console.log(`\n${fail ? 'DAILY CHECKS FAILED' : 'ALL DAILY CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
