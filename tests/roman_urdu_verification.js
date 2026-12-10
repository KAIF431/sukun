// Roman Urdu: Hadith and Quran translations must read cleanly (no broken words, no Urdu left over,
// names and common words spelled the usual way). Only spelling is converted, never meaning.
// Run: node tests/roman_urdu_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const main = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const start = main.indexOf('const SukunUrduDictionary');
const end = main.indexOf('// TRANSLATION LANGUAGE SELECTOR');
if (start < 0 || end < start) { console.error('Roman Urdu block not found in main.js'); process.exit(1); }

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/urdu-roman-dict.js'), 'utf8'), ctx); vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/urdu-roman-dict-2.js'), 'utf8'), ctx);
vm.runInContext(main.slice(start, end) + `
ensureUrduRomanDict();
this.T = transliterateUrduToHinglish; this.C = cleanHadithUrdu;
this.D = SukunUrduDictionary; this.R = romanizeUrduToken;`, ctx);
const roman = u => ctx.T(ctx.C(u));
const sample = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/urdu-sample.json'), 'utf8'));

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

// ---- Golden: Sahih al-Bukhari 1 (the example the owner reported)
const b1 = roman(sample.bukhari.find(h => h.n === 1).urdu);
const mustHave = ['Hum ko Humaidi ne', 'Yahya bin Saeed Ansari', 'Muhammad bin Ibrahim Taimi se haasil hui', 'Alqamah bin Waqqas Laisi',
  'janab Rasoolullah sallallahu alayhi wa sallam', 'Umar bin Khattab radiyallahu anhu', "tamaam a'maal ka daromadar niyyat par hai",
  'hijrat (tark watan)', 'daulat dunya haasil karne', 'shaadi ki gharaz ho'];
mustHave.forEach(p => check(`Bukhari 1 has "${p}"`, b1.includes(p), b1.slice(0, 200)));
['Ko hameedi', 'jin ab', 'hajrt', 'hasl', 'teemi', 'alqma', 'leesi', 'watn', 'gharz'].forEach(bad =>
  check(`Bukhari 1 has no "${bad}"`, !b1.toLowerCase().includes(bad.toLowerCase())));

// ---- Golden: a few more Hadith
const golden = [
  ['bukhari', 2, ['sawal kiya tha ke ya Rasoolullah', 'ghanti ki si aawaz', 'kaifiyat']],
  ['bukhari', 3, ['Waraqah bin Naufal', 'Khadijah radiyallahu anha', 'Jibraeel alayhis salaam']],
  ['tirmidhi', 1, ['Abdullah bin Umar radiyallahu anhuma se riwayat hai', 'namaz baghair wudhu ke qubool nahi']],
  ['abudawud', 1, ['Mughirah bin Shuba radiyallahu anhu', 'qaza-e haajat', 'tashreef le jate the']],
];
for (const [book, n, phrases] of golden) {
  const h = sample[book].find(x => x.n === n);
  if (!h) { check(`${book} ${n} present in sample`, false); continue; }
  const r = roman(h.urdu);
  phrases.forEach(p => check(`${book} ${n} has "${p}"`, r.includes(p), r.slice(0, 160)));
}
const muslimFirst = roman(sample.muslim[0].urdu);
check('Muslim sample reads "Rasoolullah"', /Rasoolullah/.test(muslimFirst + roman(sample.muslim[1].urdu)));

// ---- Quran: opening letters and key ayahs do not regress
const q = k => ctx.T(sample.quran[k]);
const quranGolden = {
  '2:1': 'Alif Laam Meem', '3:1': 'Alif Laam Meem', '36:1': 'Ya Seen', '20:1': 'Ta Ha', '19:1': 'Kaaf Ha Ya Ain Saad',
  '40:1': 'Ha Meem', '42:2': 'Ain Seen Qaaf'
};
for (const [k, want] of Object.entries(quranGolden)) check(`Quran ${k} → "${want}"`, q(k) === want, q(k));
check('Quran 50:1 starts "Qaaf."', q('50:1').startsWith('Qaaf. '), q('50:1'));
check('Quran 68:1 starts "Noon."', q('68:1').startsWith('Noon. '), q('68:1'));
check('Quran 1:1 reads cleanly', q('1:1') === 'Shuru Allah ka naam le kar jo bara meharbaan nihayat rahm wala hai', q('1:1'));
check('Quran 2:2 uses "Khuda" and "shak"', /Khuda/.test(q('2:2')) && /shak nahi/.test(q('2:2')), q('2:2'));
check('Quran 67:2 "paida kiya taake"', q('67:2').includes('paida kiya taake'), q('67:2'));
check('Quran 112:1 "zaat paak jis ka naam"', q('112:1').includes('zaat paak jis ka naam'), q('112:1'));
check('Quran 114:1 "maangta hoon"', q('114:1').includes('maangta hoon'), q('114:1'));

// ---- Word rules
check('"جناب" is one word', ctx.R('جناب') === 'janab');
check('"امام" is one word', ctx.R('امام') === 'Imam');
check('"کاتب" is not split', !/ /.test(ctx.R('کاتب')));
check('joined "کاحکم" splits', ctx.R('کاحکم') === 'ka hukm', ctx.R('کاحکم'));
check('compound "کردیا" → "kar diya"', ctx.R('کردیا') === 'kar diya', ctx.R('کردیا'));
check('compound "ہوگئے" → "ho gaye"', ctx.R('ہوگئے') === 'ho gaye', ctx.R('ہوگئے'));
check('stray space "رسو ل اللہ" mends', ctx.T('رسو ل اللہ ﷺ نے فرمایا').startsWith('Rasoolullah'), ctx.T('رسو ل اللہ ﷺ نے فرمایا'));
check('footnote marks are dropped', !/[؎۱۲]/.test(ctx.T('یہ حدیث صحیح ہے۱؎۔')), ctx.T('یہ حدیث صحیح ہے۱؎۔'));
check('"کیا" after a word is "kiya"', ctx.T('اس نے سوال کیا').endsWith('sawal kiya'), ctx.T('اس نے سوال کیا'));
check('"کیا" opening a question is "kya"', ctx.T('کیا تم جانتے ہو؟').startsWith('Kya'), ctx.T('کیا تم جانتے ہو؟'));

// ---- Whole sample (50 Hadith from each of the 4 books): nothing broken
let words = 0, fallback = 0, urduLeft = 0, broken = [];
for (const book of ['bukhari', 'muslim', 'tirmidhi', 'abudawud']) {
  for (const h of sample[book]) {
    const r = roman(h.urdu);
    if (/[؀-ۿ]/.test(r)) urduLeft++;
    for (const tok of r.split(/[^A-Za-z'-]+/).filter(Boolean)) {
      // a "word" with no vowel at all (except short particles) is a broken transliteration
      if (tok.length >= 4 && !/[aeiouy]/i.test(tok)) broken.push(tok);
    }
    const ws = h.urdu.replace(/[ً-ٟ‌ٴ]/g, '').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/ه/g, 'ہ').replace(/[أإ]/g, 'ا')
      .split(/[^ء-غف-يٰ-ۓ]+/).filter(Boolean);
    for (const w0 of ws) {
      const w = w0.replace(/ٰ/g, '');
      words++;
      if (!ctx.D[w] && !/ /.test(ctx.R(w, w0))) fallback++;
    }
  }
}
const rate = 100 * fallback / words;
console.log(`  sample: ${words} Urdu words, ${fallback} spelled by letter rules (${rate.toFixed(2)}%), ${broken.length} vowel-less tokens`);
check('no Urdu letters left in any Roman Hadith', urduLeft === 0, `${urduLeft} Hadith`);
check('under 3% of words fall back to letter rules', rate < 3, rate.toFixed(2) + '%');
check('no vowel-less broken words', broken.length === 0, broken.slice(0, 15).join(', '));
check('dictionary has 3000+ checked words', Object.keys(ctx.SukunUrduRomanExtra).length >= 3000, Object.keys(ctx.SukunUrduRomanExtra).length);
check('dictionary values are Latin text only', Object.values(ctx.SukunUrduRomanExtra).every(v => /^[A-Za-z' -]+$/.test(v)),
  Object.entries(ctx.SukunUrduRomanExtra).filter(([, v]) => !/^[A-Za-z' -]+$/.test(v)).slice(0, 5).join(' | '));

console.log(`\n${fail ? 'ROMAN URDU CHECKS FAILED' : 'ALL ROMAN URDU CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
