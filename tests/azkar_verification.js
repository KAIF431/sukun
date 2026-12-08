// Morning & Evening Azkar: data is complete and sourced, helpers behave, page is wired in lightly.
// Run: node tests/azkar_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, Date };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/azkar-data.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/azkar.js'), 'utf8'), ctx);
const D = ctx.SukunAzkarData, A = ctx.SukunAzkar;

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

// ---- data
const items = D.items;
check('33 Azkar in the data', items.length === 33, items.length);
check('source is the pinned MIT dataset commit', /Seen-Arabic\/Morning-And-Evening-Adhkar-DB\/tree\/[0-9a-f]{40}$/.test(D.source), D.source);
check('ids are unique', new Set(items.map(i => i.id)).size === items.length);
const bad = items.filter(i => !['both', 'morning', 'evening'].includes(i.when) || !Number.isInteger(i.count) || i.count < 1 ||
  !/[ء-ي]/.test(i.ar) || !i.en || !i.source || /[ऀ-ॿ]/.test(i.ar + i.en + i.tr + i.virtue + i.source));
check('every item has time, count, Arabic, English and a source (no Devanagari)', bad.length === 0, bad.map(i => i.id).join(','));
check('English and transliteration have no Arabic letters mixed in', items.every(i => !/[ء-ي]/.test(i.en + i.tr)),
  items.filter(i => /[ء-ي]/.test(i.en + i.tr)).map(i => i.id).join(','));
const morning = A.itemsFor(items, 'morning'), evening = A.itemsFor(items, 'evening');
check('25 morning Azkar, 23 evening Azkar', morning.length === 25 && evening.length === 23, [morning.length, evening.length]);

// Known references from Hisn al-Muslim (golden checks)
const ref = (id, re) => { const it = items.find(i => i.id === id); check(`item ${id} source mentions ${re}`, !!it && re.test(it.source), it && it.source); };
ref(7, /2723/);      // Asbahna wa asbahal-mulku lillah — Muslim 2723
ref(11, /6306/);     // Sayyid al-Istighfar — Bukhari 6306
ref(20, /5088/);     // Bismillahil-ladhi la yadurru — Abu Dawud 5088
ref(31, /2726/);     // Subhanallahi wa bihamdihi 'adada khalqihi — Muslim 2726
ref(34, /2692/);     // Subhanallahi wa bihamdihi x100 — Muslim 2692
ref(3, /4008/);      // Last two Ayahs of Al-Baqarah — Bukhari 4008
const sayyid = items.find(i => i.id === 11);
// Compare letters only: the order of combining marks can differ between sources.
const bare = t => String(t).replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "").replace(/[ٱأإآ]/g, "ا").replace(/\s+/g, " ");
check('Sayyid al-Istighfar Arabic starts correctly', bare(sayyid.ar).startsWith('اللهم انت ربي لا اله الا انت'), bare(sayyid.ar).slice(0, 40));
const quran = items.filter(i => i.quran);
check('5 Quranic items with references', quran.length === 5 && quran.map(i => i.quran).join('|') ===
  'Al-Baqarah 2:255|Al-Baqarah 2:285-286|Surah Al-Ikhlas (112)|Surah Al-Falaq (113)|Surah An-Nas (114)', quran.map(i => i.quran).join('|'));
check('Quranic items use Uthmani text with Ayah numbers', quran.every(i => /﴿[٠-٩]+﴾/.test(i.ar) && /ٱ/.test(i.ar)));
check('Ayat al-Kursi text', bare(items.find(i => i.id === 2).ar).startsWith('الله لا اله الا هو الحى القيوم'), bare(items.find(i => i.id === 2).ar).slice(0, 40));
check('Surahs show Bismillah on its own line', quran.filter(i => /Surah/.test(i.quran)).every(i => /^بِسْمِ/.test(i.pre) && !/^بِسْمِ/.test(i.ar)));
check('evening-only item is Al-Baqarah 285-286', items.find(i => i.id === 3).when === 'evening');

// ---- helpers
check('5 AM opens Morning', A.defaultTab(5) === 'morning');
check('2 PM opens Morning', A.defaultTab(14) === 'morning');
check('3 PM opens Evening', A.defaultTab(15) === 'evening');
check('11 PM opens Evening', A.defaultTab(23) === 'evening');
check('2 AM opens Evening (after Isha, before Fajr)', A.defaultTab(2) === 'evening');
check('local day format', A.localDay(new Date(2026, 11, 8, 23, 59)) === '2026-12-08');
const s1 = { day: '2026-12-08', morning: { 7: 1 }, evening: {} };
check('same day keeps counts', A.freshState(s1, '2026-12-08') === s1);
const s2 = A.freshState(s1, '2026-12-09');
check('new day starts fresh', s2.day === '2026-12-09' && Object.keys(s2.morning).length === 0);
check('broken saved state starts fresh', A.freshState({ day: '2026-12-08' }, '2026-12-08').morning !== undefined);
check('count labels', A.countLabel(1) === 'Read once' && A.countLabel(3) === 'Read 3 times');

// ---- page and site wiring
const html = fs.readFileSync(path.join(root, 'azkar.html'), 'utf8');
['azkarApp', 'azkarList', 'azkarProgressText', 'azkarProgressBar', 'azkarReset', 'azkarDone', 'azkarShowTr', 'azkarShowEn']
  .forEach(id => check(`azkar.html has #${id}`, html.includes(`id="${id}"`)));
check('azkar.html credits Hisn al-Muslim and the MIT dataset', /Hisn al-Muslim/.test(html) && /MIT licence/.test(html));
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('home page links to azkar.html', index.includes('href="azkar.html"'));
check('home page does not load the Azkar scripts', !/azkar(-data)?\.js/.test(index));
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('service worker saves the Azkar page for offline', ['"azkar.html"', '"assets/js/azkar.js"', '"assets/js/azkar-data.js"'].every(f => sw.includes(f)));

console.log(`\n${fail ? 'AZKAR CHECKS FAILED' : 'ALL AZKAR CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
