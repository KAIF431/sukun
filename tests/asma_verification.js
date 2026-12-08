// 99 Names page: the data is complete and checked, search works, page is wired in lightly.
// Run: node tests/asma_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/asma-data.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/asma.js'), 'utf8'), ctx);
const D = ctx.SukunAsmaData, A = ctx.SukunAsma, N = D.names;

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

// ---- data
check('99 Names numbered 1 to 99 in order', N.length === 99 && N.every((n, i) => n.n === i + 1));
check('source is the owner repo pinned to a commit', /KAIF431\/asma-ul-husna\/tree\/[0-9a-f]{40}$/.test(D.source), D.source);
const incomplete = N.filter(n => !/[ء-ي]/.test(n.ar) || !n.tr || !n.en || !/[؀-ۿ]/.test(n.ur) || !n.exEn || !n.exUr || !D.categories[n.cat]);
check('every Name has Arabic, transliteration, English, Urdu, explanation and category', incomplete.length === 0, incomplete.map(n => n.n).join(','));
check('no Devanagari anywhere', !/[ऀ-ॿ]/.test(JSON.stringify(D)));
check('no unsourced "fazilat" claims carried over', !/fazilat|exams|investments/i.test(JSON.stringify(D)));
// Order of Jami' at-Tirmidhi 3507 (letters only), with Al-Ahad as in the common printed list
const TIRMIDHI = ['الرحمن','الرحيم','الملك','القدوس','السلام','المؤمن','المهيمن','العزيز','الجبار','المتكبر','الخالق','البارئ','المصور','الغفار','القهار',
  'الوهاب','الرزاق','الفتاح','العليم','القابض','الباسط','الخافض','الرافع','المعز','المذل','السميع','البصير','الحكم','العدل','اللطيف','الخبير','الحليم',
  'العظيم','الغفور','الشكور','العلى','الكبير','الحفيظ','المقيت','الحسيب','الجليل','الكريم','الرقيب','المجيب','الواسع','الحكيم','الودود','المجيد',
  'الباعث','الشهيد','الحق','الوكيل','القوى','المتين','الولى','الحميد','المحصى','المبدئ','المعيد','المحيى','المميت','الحى','القيوم','الواجد',
  'الماجد','الواحد','الاحد','الصمد','القادر','المقتدر','المقدم','المؤخر','الاول','الاخر','الظاهر','الباطن','الوالى','المتعالى','البر','التواب',
  'المنتقم','العفو','الروف','مالك الملك','ذو الجلال والاكرام','المقسط','الجامع','الغنى','المغنى','المانع','الضار','النافع','النور','الهادى',
  'البديع','الباقى','الوارث','الرشيد','الصبور'];
const key = s => A.bareArabic(s).replace(/[ءأؤئ]/g, '').replace(/[يى]/g, 'ى').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
const wrong = N.filter((n, i) => key(n.ar) !== key(TIRMIDHI[i])).map(n => `${n.n}:${key(n.ar)}≠${key(TIRMIDHI[n.n - 1])}`);
check('all 99 Arabic Names match the Tirmidhi 3507 order', wrong.length === 0, wrong.slice(0, 5).join(' | '));
const refs = N.flatMap(n => n.refs);
check('Quran references look like "Surah s:a"', refs.length > 100 && refs.every(r => /^[A-Za-z'\-\s]+ \d+:\d+(-\d+)?$/.test(r.label) && r.s >= 1 && r.s <= 114), refs.length);
check('Ar-Rahman refers to Al-Fatihah 1:1', N[0].refs.some(r => r.label === 'Al-Faatiha 1:1' || /1:1$/.test(r.label)), JSON.stringify(N[0].refs));
check('Ar-Rashid keeps no unproven Quran reference', N[97].refs.length === 0, JSON.stringify(N[97].refs));

// ---- search
const find = q => A.filterNames(N, q, 'all').map(n => n.n);
check('search "33" → Name 33', JSON.stringify(find('33')) === '[33]', find('33'));
check('search "rahman" finds Ar-Rahman', find('rahman').includes(1), find('rahman'));
check('search "Al-Malik" finds Name 3', find('Al-Malik').includes(3), find('Al-Malik'));
check('search "malik" finds Name 3 and 84', find('malik').includes(3) && find('malik').includes(84), find('malik'));
check('search "merciful" finds Ar-Rahim', find('merciful').includes(2), find('merciful'));
check('search Arabic without marks "الرحيم"', find('الرحيم').includes(2), find('الرحيم'));
check('search Urdu "بادشاہ" finds Al-Malik', find('بادشاہ').includes(3), find('بادشاہ'));
check('empty search shows all 99', find('').length === 99);
check('nonsense search shows none', find('zzzqqq').length === 0);
check('category filter "forgiveness"', A.filterNames(N, '', 'forgiveness').length === N.filter(n => n.cat === 'forgiveness').length && A.filterNames(N, '', 'forgiveness').length > 0);

// ---- page and site wiring
const html = fs.readFileSync(path.join(root, 'asma.html'), 'utf8');
['asmaApp', 'asmaGrid', 'asmaSearch', 'asmaChips', 'asmaCount', 'asmaDialog', 'asmaDialogBody', 'asmaClose']
  .forEach(id => check(`asma.html has #${id}`, html.includes(`id="${id}"`)));
check('page does not load Three.js or other heavy libraries', !/three(\.min)?\.js|cdn\./i.test(html));
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('home page links to asma.html', index.includes('href="asma.html"'));
check('home page does not load the 99 Names scripts', !/asma(-data)?\.js/.test(index));
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('service worker saves the 99 Names page for offline', ['"asma.html"', '"assets/js/asma.js"', '"assets/js/asma-data.js"'].every(f => sw.includes(f)));
const js = fs.readFileSync(path.join(root, 'assets/js/asma.js'), 'utf8');
check('Listen only uses an Arabic voice', /\^ar\(\[-_\]\|\$\)/.test(js));

console.log(`\n${fail ? 'ASMA CHECKS FAILED' : 'ALL ASMA CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
