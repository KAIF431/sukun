// Search must never show an unrelated Dua (e.g. Dua-e-Yunus for "rajab ki dua"). Common searches land on the
// right verified Dua, or on an honest "no exact match" card with guide pages. Run: node tests/search_nomatch_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const main = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const cut = (startRe, endStr) => { const a = main.search(startRe); const b = main.indexOf(endStr, a) + endStr.length; if (a < 0 || b < a) throw new Error('not found: ' + startRe); return main.slice(a, b); };
const code = [
  cut(/(const|let|var) MasterKnowledge = \[/, '\n];'),
  cut(/function findBestDuaMatch\(/, '\n}\n'),
  cut(/const LOCAL_MATCH_MIN = /, ';'),
  cut(/const SEARCH_PAGES = \[/, '\n];'),
  cut(/function hasConfidentMatch\(/, '\n}\n')
].join('\n').replace(/^(const|let) /gm, 'var ');
const ctx = { console, localStorage: { getItem: () => null } }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(code + '\nthis.decide = q => { const r = findBestDuaMatch(q); return hasConfidentMatch(q, r) ? r.match.id : (SEARCH_PAGES.find(p => p[0].test(q.toLowerCase())) || [0, "none"])[1]; };', ctx);

let pass = 0, fail = 0;
const check = (name, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  → ' + JSON.stringify(info)}`); };
const EXPECT = {
  'rajab ki dua': 'dua-rajab', 'shaban ki dua': 'dua-rajab', 'chand dekhne ki dua': 'dua-naya-chand', 'ramadan ka chand': 'dua-naya-chand',
  'shab e qadr': 'dua-laylatul-qadr', 'laylatul qadr ki dua': 'dua-laylatul-qadr', 'sneeze': 'dua-chheenk', 'chheenk aane par': 'dua-chheenk',
  'roza kholne ki dua': 'dua-roza-kholna', 'sehri ki dua': 'dua-roza-rakhna', 'imtihan ki dua': 'dua-knowledge', 'exam': 'dua-knowledge',
  'naukri ki dua': 'dua-rizq', 'qarz ki dua': 'dua-karz', 'bimari ki dua': 'dua-shifa', 'bukhar': 'dua-shifa', 'safar ki dua': 'dua-safar',
  'gaadi mein baithne ki dua': 'dua-safar', 'barish ki dua': 'dua-barish', 'ghussa': 'dua-gussa', 'nazar ki dua': 'dua-nazar-evil',
  'maut ki khabar': 'dua-musibat-loss', 'qabristan ki dua': 'dua-qabrastan', 'bachon ke liye dua': 'dua-nikah', 'astaghfar': 'dua-maghfirat',
  'ghabrahat ki dua': 'dua-ghabrahat', 'neend nahi aati': 'dua-sone-ki',
  'shab e barat': 'calendar.html', 'eid ki dua': 'calendar.html', 'janaza ki dua': 'janaza.html', 'mayyat ke liye dua': 'janaza.html',
  'tahajjud': 'nafl.html', 'witr': 'nafl.html', 'talbiyah': 'hajj.html', 'hajj ki dua': 'hajj.html', 'what is zakat': 'zakat.html',
  'namaz ka tarika': 'namaz.html', 'ayatul kursi': 'azkar.html', 'darood': 'azkar.html',
  'aqeeqa': 'none', 'bazaar ki dua': 'none', 'toofan': 'none', 'xyz random words': 'none'
};
for (const [q, want] of Object.entries(EXPECT)) { const got = ctx.decide(q); check(`"${q}" → ${want}`, got === want, got); }
check('no search ever falls back to Dua-e-Yunus', !/getFallbackDua\(\)/.test(main));
const rajab = ctx.MasterKnowledge.find(d => d.id === 'dua-rajab');
check('Rajab Dua is labelled weak (Da\'if) with its source', /Mishkat al-Masabih \(1369\)/.test(rajab.reference) && /weak \(Da'if\)/.test(rajab.reference));
check('weak references are never called "Authentic"', /weak\\b\|da'\?if[\s\S]{0,40}Weak Hadith/.test(main));
check('no-match card says so honestly', /No exact match for/.test(main));
console.log(fail ? `\nSEARCH NO-MATCH CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL SEARCH NO-MATCH CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
