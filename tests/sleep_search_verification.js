// Sleep searches ("neend na aane ki dua", insomnia, ...) must show the sleep Dua, never Dua-e-Yunus (anxiety),
// and must not be sent to the AI (a strong phrase match answers locally). Run: node tests/sleep_search_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const main = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const kStart = main.search(/(const|let|var) MasterKnowledge = \[/);
const kEnd = main.indexOf('\n];', kStart) + 3;
const fStart = main.indexOf('function findBestDuaMatch(');
const fEnd = main.indexOf('\n}\n', fStart) + 3;
if (kStart < 0 || fStart < 0 || fEnd < fStart) { console.error('search code not found in main.js'); process.exit(1); }
const ctx = { console, localStorage: { getItem: () => null } };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(main.slice(kStart, kEnd).replace(/^(const|let) /, 'var ') + '\n' + main.slice(fStart, fEnd) + '\nthis.find = findBestDuaMatch;', ctx);

let pass = 0, fail = 0;
const check = (name, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  → ' + JSON.stringify(info)}`); };
['neend na aane ki dua', 'neend nahi aati', 'neend nahi aa rahi dua', 'so nahi pata', 'insomnia dua', 'sleepless night', "I can't sleep",
 'raat ko bechaini', 'bechaini raat', 'neend ki dua', 'sone se pehle ki dua'].forEach(q => {
  const r = ctx.find(q);
  check(`"${q}" → the sleep Dua, answered locally`, r && r.match && r.match.id === 'dua-sone-ki' && r.score >= 150, r && { id: r.match && r.match.id, score: r.score });
});
const sleep = ctx.MasterKnowledge.find(d => d.id === 'dua-sone-ki');
check('sleep note does not mention anxiety', !/anxiety/i.test(sleep.counsel || ''), sleep.counsel);
check('sleep note cites Bukhari 2311, 5017, 3705 and Muslim 2727', ['2311', '5017', '3705', '2727'].every(n => (sleep.counsel || '').includes(n)));
check('anxiety search still finds Dua-e-Yunus', (ctx.find('ghabrahat ki dua').match || {}).id === 'dua-ghabrahat');
check('search flow answers strong matches locally before the AI', /strongLocal[\s\S]{0,400}displaySearchResult\(localResult\.match[\s\S]{0,600}if \(hasAi\)/.test(main));
console.log(fail ? `\nSLEEP SEARCH CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL SLEEP SEARCH CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
