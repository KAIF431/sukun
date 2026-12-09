/**
 * SUKUN — My Hasanat: lifetime total, today, "since" date and Reset.
 * Usage: node tests/hasanat_verification.js
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, info) {
  if (ok) { pass++; console.log('PASS ', name); }
  else { fail++; console.log('FAIL ', name, info === undefined ? '' : JSON.stringify(info)); }
}
function fn(name) {
  const m = js.match(new RegExp('function ' + name + '\\([\\s\\S]*?\\n\\}'));
  if (!m) throw new Error('missing ' + name);
  return m[0];
}

// Load the pure helpers with a fake storage.
let stored = null;
const localStorage = { getItem: () => stored, setItem: (k, v) => { stored = v; } };
const readingTodayKey = () => '2026-12-09';
eval(fn('loadReadingStore').replace('function loadReadingStore', 'var loadReadingStore = function'));
eval(fn('hasanatSince').replace('function hasanatSince', 'var hasanatSince = function'));
eval(fn('formatHasanatSince').replace('function formatHasanatSince', 'var formatHasanatSince = function'));

check('new visitor: no "since" date yet', hasanatSince({ total: 0, days: {}, contexts: {} }) === null);
check('saved date wins', hasanatSince({ total: 10, since: '2026-10-01', days: { '2026-09-01': 5 }, contexts: {} }) === '2026-10-01');
check('older saves: earliest saved day', hasanatSince({ total: 10, days: { '2026-12-01': 5, '2026-11-02': 5 }, contexts: {} }) === '2026-11-02');
check('older saves: earliest Surah/Parah visit counts too', hasanatSince({ total: 10, days: { '2026-12-01': 5 }, contexts: { a: { updatedAt: new Date(2026, 9, 5, 12).getTime() } } }) === '2026-10-05');
check('date reads well', formatHasanatSince('2026-11-02') === '2 Nov 2026', formatHasanatSince('2026-11-02'));
stored = JSON.stringify({ contexts: {}, total: 5, days: {}, since: 'bad' });
check('a broken saved date is ignored', loadReadingStore().since === null);

check('first Hasanat saves the start date', /if \(!store\.since\) store\.since = hasanatSince\(store\) \|\| readingTodayKey\(\);\s*store\.total \+= hasanat;/.test(js));
const reset = fn('resetHasanat');
check('Reset asks first, with the exact wording', reset.includes('confirm("Reset your total Hasanat count? This can\'t be undone.'));
check('Reset clears total, days and date', /store\.total = 0;\s*store\.days = \{\};\s*store\.since = null;/.test(reset));
check('Reset touches only the reading store (no other keys)', !/localStorage\.(removeItem|clear)|AYAH_BOOKMARKS_KEY|sukun_khatam/.test(reset));
check('Reset keeps the place you stopped (lastAyah / last)', !/lastAyah|store\.last\s*=/.test(reset));
check('home card: "My Hasanat", total, today, since, Reset, note', /My Hasanat[\s\S]*my-hasanat-reset[\s\S]*in total[\s\S]*since[\s\S]*today[\s\S]*10 Hasanat per letter \(Tirmidhi 2910\)\. The true reward is with Allah\./.test(fn('renderContinueReadingCard')));
check('reader pill shows this Surah/Parah and the total', /floatingHasanatLabel[\s\S]*floatingHasanatTotal/.test(fn('showFloatingHasanatWidget')) && /"This Parah" : "This Surah"/.test(js));
check('reader banner shows the lifetime total', /Your total Hasanat/.test(fn('ensureBannerTotalStat')));
check('count-up respects reduced motion', /prefers-reduced-motion: reduce/.test(fn('setHasanatCount')));
check('Hifz repeat counts each Ayah quietly, once', /countHifzAyah\(h\.surah, ayah\)/.test(js) && /markAyahRead\(ayah, Number\(m\[1\]\), "", true\)/.test(fn('countHifzAyah')));
check('Ayah Listen counts each Ayah when it ends (also when it carries on to the next)', /audio\.onended = goNext;/.test(js) && /markAyahRead\(key, hasanat, label, auto\);/.test(fn('playSingleAyahAudio')));

console.log(`\n${fail ? 'HASANAT CHECKS FAILED' : 'ALL HASANAT CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
