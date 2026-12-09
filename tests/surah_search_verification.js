// Surah search: names, spelling variants, Urdu/Arabic names and numbers must open the right Surah
// (and everyday words must not). Run: node tests/surah_search_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const main = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const start = main.indexOf('// ---------- Surah search: all 114 names');
const end = main.indexOf('async function executeSearch(');
if (start < 0 || end < start) { console.error('Surah search block not found in main.js'); process.exit(1); }

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/surah-registry.js'), 'utf8'), ctx);
vm.runInContext(main.slice(start, end) + '\nthis.detectSurahInQuery = detectSurahInQuery;', ctx);
const detect = q => ctx.detectSurahInQuery(q);
const idOf = n => (ctx.SukunAllSurahsIndex.find(s => s.number === n) || {}).id;

let pass = 0, fail = 0;
const expect = (q, want) => {
  const got = detect(q);
  const ok = got === want;
  ok ? pass++ : fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${JSON.stringify(q)} → ${got}${ok ? '' : `  (expected ${want})`}`);
};

// Bundled Surahs (open from local data)
['surah kahaf', 'Surah Kahf', 'surah al kahf', 'Surah Al-Kahf', 'kahaf', 'kehf', 'surah kehf padhni hai', 'surah 18', 'Surah no. 18', '18 surah', 'سورۃ الکہف', 'سورة الكهف']
  .forEach(q => expect(q, 'surah-kahf'));
// Every common spelling of the word Surah
['sureh kahf', 'sure kahaf', 'sura al kahf', 'surat al-kahf', 'suratul kahf', 'Surah-e Kahf', 'soorat kahf', 'sorah kahf', 'sooreh kahf', 'سورت الکہف']
  .forEach(q => expect(q, 'surah-kahf'));
['sure mulk', 'SUREH YASEEN'].forEach((q, i) => expect(q, ['surah-mulk', 'surah-yaseen'][i]));
expect('sure', null); expect('i am not sure', null);
['surah yaseen', 'Surah Yasin', 'yaseen', 'Ya-Sin', 'yaaseen', 'surah ya seen', 'surah 36', 'سورہ یس', 'Surah Yaseen']
  .forEach(q => expect(q, 'surah-yaseen'));
['surah rahman', 'surah rehman', 'Ar-Rahman', 'rehman', 'surah 55', 'سورۃ الرحمن'].forEach(q => expect(q, 'surah-rahman'));
['surah waqia', 'surah waqiah', 'Al-Waqiah', 'waqia', 'surah 56'].forEach(q => expect(q, 'surah-waqiah'));
['surah mulk', 'Al-Mulk', 'mulk', 'tabarak', 'surah 67', 'سورۃ الملک'].forEach(q => expect(q, 'surah-mulk'));
['ayatul kursi', 'Ayat al Kursi', 'kursi', 'آیت الکرسی'].forEach(q => expect(q, 'ayatul-kursi'));

// Other Surahs open by their registry id
expect('surah fatiha', idOf(1));
expect('Al-Fatihah', idOf(1));
expect('surah baqarah', idOf(2));
expect('surah 2', idOf(2));
expect('surah ikhlas', idOf(112));
expect('ikhlas', idOf(112));
expect('surah falaq', idOf(113));
expect('surah naas', idOf(114));
expect('surah an-nas', idOf(114));
expect('surah nisa', idOf(4));
expect('surah muzammil', idOf(73));
expect('surah kausar', idOf(108));
expect('surah fajr', idOf(89));
expect('surah noor', idOf(24));
expect('surah 114', idOf(114));
expect('سورۃ الفاتحہ', idOf(1));

// Not a Surah request
['peace', 'anxiety', 'travel', 'healing', 'fajr', 'noor', 'dua for exams', 'ghar se bahar nikalne ki dua', 'surah 115', 'surah 0', 'surah', 'I feel sad and alone', 'qadr', 'muhammad']
  .forEach(q => expect(q, null));

// Every one of the 114 registry names resolves to its own Surah
ctx.SukunAllSurahsIndex.forEach(s => {
  const want = ({ 18: 'surah-kahf', 36: 'surah-yaseen', 55: 'surah-rahman', 56: 'surah-waqiah', 67: 'surah-mulk' })[s.number] || s.id;
  const got = detect('Surah ' + s.name);
  if (got === want) pass++; else { fail++; console.log(`FAIL  "Surah ${s.name}" → ${got} (expected ${want})`); }
});
console.log(`  (checked "Surah <name>" for all ${ctx.SukunAllSurahsIndex.length} Surahs)`);

console.log(`\n${fail ? 'SURAH SEARCH CHECKS FAILED' : 'ALL SURAH SEARCH CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
