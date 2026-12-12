// Khatam planner: page map data, daily portions, catching up after a missed day, page/Ayah
// ranges, and page wiring.
// Run: node tests/khatam_verification.js [--online]
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

const ctx = { Math, JSON, Date, String, Number, console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(read('assets/js/khatam-data.js'), ctx);
vm.runInContext(read('assets/js/khatam.js'), ctx);
const D = ctx.SukunKhatamData, K = ctx.SukunKhatam;

// Data
check('604 pages, 114 Surahs, 30 Juz', D.pages.length === 604 && D.surahs.length === 114 && D.juzPages.length === 30);
check('page 1 is Al-Fatihah 1:1, page 2 is Al-Baqarah 2:1', JSON.stringify(D.pages[0]) === '[1,1]' && JSON.stringify(D.pages[1]) === '[2,1]');
check('pages run in Quran order', D.pages.every((p, i) => i === 0 || p[0] > D.pages[i - 1][0] || (p[0] === D.pages[i - 1][0] && p[1] > D.pages[i - 1][1])));
check('Ayah counts add up to 6236', D.surahs.reduce((a, s) => a + s[1], 0) === 6236);
check('Juz start pages of the Madani Mushaf', D.juzPages.join(',') === '1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582');
check('last page starts with Al-Ikhlas 112:1', JSON.stringify(D.pages[603]) === '[112,1]');

// Ranges
check('page 2 ends at Al-Baqarah 2:5', JSON.stringify(K.pageEnd(D, 2)) === '[2,5]');
check('page 1 ends at the end of Al-Fatihah', JSON.stringify(K.pageEnd(D, 1)) === '[1,7]');
check('page 604 ends at An-Nas 114:6', JSON.stringify(K.pageEnd(D, 604)) === '[114,6]');
check('Juz of a page', K.juzOfPage(D, 1) === 1 && K.juzOfPage(D, 21) === 1 && K.juzOfPage(D, 22) === 2 && K.juzOfPage(D, 604) === 30);
check('reference text', K.refText(D, [2, 142]) === 'Al-Baqara 2:142');

// Dates
check('days between dates (also across months)', K.daysBetween('2026-12-08', '2027-01-07') === 30 && K.daysBetween('2026-03-28', '2026-03-30') === 2);

// A 30-day plan
let plan = K.newPlan('2026-12-08', 30, 1);
let s = K.planStatus(plan, '2026-12-08');
check('day 1 of 30: pages 1–21 (604 / 30 rounded up)', s.day === 1 && s.from === 1 && s.to === 21 && s.count === 21, JSON.stringify(s));
check('nothing read yet: 0%', s.percent === 0 && !s.doneToday && !s.finished);
plan = K.markDone(plan, '2026-12-08', s.to);
s = K.planStatus(plan, '2026-12-08');
check('after "Done", today stays pages 1–21 and is marked done', s.doneToday && s.from === 1 && s.to === 21 && s.readPages === 21);
s = K.planStatus(plan, '2026-12-09');
check('day 2 continues at page 22', s.day === 2 && s.from === 22 && s.to === 42 && !s.doneToday, JSON.stringify(s));
check('on track on day 2', s.behind === 0 && s.ahead === 0, JSON.stringify(s));
// Miss day 2 and day 3
s = K.planStatus(plan, '2026-12-11');
check('after missing 2 days the rest is spread out (583 pages / 27 days = 22)', s.day === 4 && s.from === 22 && s.count === 22 && s.behind > 30, JSON.stringify(s));
// Read more than planned
plan = K.setLastPage(plan, 150);
s = K.planStatus(plan, '2026-12-11');
check('reading ahead shows "ahead" and today starts after page 150', s.from === 151 && s.ahead > 0, JSON.stringify(s));
{ // Saving "read up to page 10" on day 1 keeps today's portion (1-21), not 11-30
  const p0 = K.newPlan('2026-12-08', 30, 1);
  const p1 = K.setLastPage(p0, 10, '2026-12-08');
  const s1 = K.planStatus(p1, '2026-12-08');
  check("saving a page during the day does not move today's target", s1.from === 1 && s1.to === 21, JSON.stringify(s1));
}
check('the last page can not go beyond 604 or before the start', K.setLastPage(plan, 999).lastPage === 604 && K.setLastPage(plan, -5).lastPage === 0);
// Past the end date
s = K.planStatus(plan, '2027-01-20');
check('after the planned days all remaining pages are due and it says so', s.overdue && s.to === 604 && s.from === 151);
const ext = K.extendPlan(plan, '2027-01-20', 7);
s = K.planStatus(ext, '2027-01-20');
check('"Add 7 more days" spreads the rest over 7 days', !s.overdue && s.remainingDays === 7 && s.count === Math.ceil(454 / 7), JSON.stringify(s));
// Finish
plan = K.markDone(plan, '2027-01-20', 604);
s = K.planStatus(plan, '2027-01-20');
check('reading to page 604 completes the Khatam (100%)', s.finished && s.percent === 100);
// Starting part-way
const mid = K.newPlan('2026-12-08', 10, 302);
s = K.planStatus(mid, '2026-12-08');
check('plan from Juz 16 (page 302) over 10 days: 31 pages a day', s.from === 302 && s.count === 31 && s.planPages === 303, JSON.stringify(s));
check('bad input is kept in range', K.newPlan('2026-12-08', 0, 900).fromPage === 604 && K.newPlan('2026-12-08', 9999, 1).days === 365);

// Wiring
const html = read('khatam.html'), home = read('index.html'), sw = read('sw.js'), main = read('assets/js/main.js'), js = read('assets/js/khatam.js');
check('khatam.html loads only its own two scripts (plus the shared site scripts)', (html.replace(/<script src="[^"]*(share-stub|install-prompt|menu|maghrib|footer)\.js\?v=\d+" defer><\/script>/g, '').match(/<script /g) || []).length === 2 && /khatam-data\.js\?v=\d+" defer/.test(html) && /khatam\.js\?v=\d+" defer/.test(html));
check('home links to the Khatam planner (footer, menu Explore)', (home.match(/href="khatam\.html"/g) || []).length === 1 && /"khatam\.html"/.test(read('assets/js/menu.js')) && !/khatam\.js/.test(home));
check('kept for offline use', /"khatam\.html"/.test(sw) && /"assets\/js\/khatam\.js"/.test(sw) && /"assets\/js\/khatam-data\.js"/.test(sw));
check('"Read now" opens the Surah at the Ayah on the home page', /href = `index\.html#read=\$\{a\[0\]\}:\$\{a\[1\]\}`/.test(js) && /\^#read=\(\\d\{1,3\}\):\(\\d\{1,3\}\)\$/.test(main));
check('privacy page lists the Khatam plan', /Khatam plan/.test(read('privacy.html')));
check('UI text is Latin script only (no Devanagari)', !/[ऀ-ॿ]/.test(html + js));

async function online() {
  try {
    const j = (await (await fetch('https://api.alquran.cloud/v1/meta')).json()).data;
    const same = j.pages.references.every((r, i) => D.pages[i][0] === r.surah && D.pages[i][1] === r.ayah);
    check('online: page map matches api.alquran.cloud', same && j.pages.references.length === 604);
  } catch (e) { check('online: api.alquran.cloud reachable', false, e.message); }
}

(async () => {
  if (process.argv.includes('--online')) await online();
  console.log(fail ? `\nKHATAM CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL KHATAM CHECKS PASSED — ${pass} passed, ${fail} failed`);
  process.exitCode = fail ? 1 : 0;
})();
