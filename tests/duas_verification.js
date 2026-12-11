/**
 * SUKUN — "Duas for every occasion" page (duas.html).
 * The page data must be an exact copy of the verified Duas in main.js (no text written by hand).
 * Usage: node tests/duas_verification.js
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

const builder = require(path.join(root, 'tools/build-duas-data.js'));
const fileNow = read('assets/js/duas-data.js');
check('duas-data.js is up to date with main.js (run: node tools/build-duas-data.js)', fileNow.split('\r\n').join('\n') === builder.fileText(builder.build()));

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fileNow, ctx);
const groups = ctx.window.SukunOccasionDuas;
const duas = groups.flatMap(g => g.duas);
const master = new Map((0, eval)(read('assets/js/main.js').match(/const MasterKnowledge = (\[[\s\S]*?\n\]);/)[1]).map(d => [d.id, d]));

check('9 occasions, 44 Duas', groups.length === 9 && duas.length === 44, { groups: groups.length, duas: duas.length });
check('no Dua appears twice', new Set(duas.map(d => d.id)).size === duas.length && new Set(duas.map(d => d.arabic)).size === duas.length);
const textDiff = duas.filter(d => { const m = master.get(d.id); return !m || m.arabic !== d.arabic || m.roman !== d.roman || m.translationEnglish !== d.en || m.translationUrdu !== d.urdu; });
check('Arabic, transliteration and meanings are exact copies of the verified Duas', textDiff.length === 0, textDiff.map(d => d.id));
check('the fasting intention (no marfu\' Hadith wording) is left out', !duas.some(d => d.id === 'dua-roza-rakhna'));
check('every Dua shows a Quran or Hadith reference', duas.every(d => /Surah|Bukhari|Muslim|Dawood|Tirmidhi|Nasa'i|Majah|Ahmad|Malik|Hibban|Hakim|Shama'il|Hisnul|Mishkat/.test(d.reference)), duas.filter(d => !d.reference).map(d => d.id));
check('references are shown without raw links', duas.every(d => !/https?:/.test(d.reference)));
check('no AI-style "lesson" or story text is shown', !/lesson|waqia|Guarantees/i.test(fileNow));
check('each Dua has a short English title and a Roman Urdu name', duas.every(d => d.title && d.title.length <= 40 && d.ur && /^[A-Za-z' -]+$/.test(d.ur)));
const allText = read('duas.html') + read('assets/js/duas.js') + fileNow;
check('no Devanagari and no country names in the page', !/[ऀ-ॿ]/.test(allText) && !/pakistan/i.test(allText));

const html = read('duas.html');
check('page loads its own CSS and scripts only', /duas\.css\?v=\d/.test(html) && /duas-data\.js\?v=\d/.test(html) && /duas\.js\?v=\d/.test(html) && !/main\.js/.test(html));
check('page has search, occasion chips and the meaning switch', /id="duasSearch"/.test(html) && /id="duasChips"/.test(html) && /data-lang="ur"/.test(html));
const sw = read('sw.js');
check('works offline (in the service worker shell)', ['"duas.html"', '"assets/js/duas.js"', '"assets/js/duas-data.js"', '"assets/css/duas.css"'].every(x => sw.includes(x)));
const pages = ['index.html', 'about.html', 'asma.html', 'azkar.html', 'duas.html', 'khatam.html', 'prayer.html', 'privacy.html', 'qibla.html'];
check('every footer links to Duas', pages.every(p => read(p).includes('<li><a href="duas.html">Duas</a></li>')) && read('404.html').includes('/sukun/duas.html'));
const index = read('index.html');
check('menu Explore has Duas (the home page keeps no shortcut cards)', !/class="quick-card"/.test(index) && /\["Duas", "For every occasion", "hands", "duas.html"\]/.test(read('assets/js/menu.js')));
check('Share opens the device share sheet or WhatsApp', /navigator\.share/.test(read('assets/js/duas.js')) && /https:\/\/wa\.me\/\?text=/.test(read('assets/js/duas.js')));

console.log(`\n${fail ? 'DUAS CHECKS FAILED' : 'ALL DUAS CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
