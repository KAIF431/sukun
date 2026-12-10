// The big Urdu→Roman word list (urdu-roman-dict-2.js): real words from the six Hadith books and the Quran,
// Latin letters only, loaded with the base list, and used by the reader. Run: node tests/urdu_roman_dict_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || !info ? '' : '  → ' + info}`); };
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/urdu-roman-dict.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/urdu-roman-dict-2.js'), 'utf8'), ctx);
const D2 = ctx.SukunUrduRomanExtra2, keys = Object.keys(D2);
check('second list has at least 11,000 words', keys.length >= 11000, keys.length);
const badV = keys.filter(k => !/^[A-Za-z' \-]+$/.test(D2[k]));
check('every Roman spelling is Latin letters only', !badV.length, badV.slice(0, 5).join(', '));
const badK = keys.filter(k => !/^[؀-ۿ]+$/.test(k));
check('every key is one Urdu-script word', !badK.length, badK.slice(0, 5).join(', '));
const main = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const s = main.indexOf('const SukunUrduDictionary'), e = main.indexOf('// TRANSLATION LANGUAGE SELECTOR');
vm.runInContext(main.slice(s, e) + '\nensureUrduRomanDict(); this.T = transliterateUrduToHinglish;', ctx);
const t = ctx.T('مروہ اور منیٰ میں ابوطلحہ نے کوڑے');
check('reader uses both lists (Marwah, Mina, Abu Talha, kode)', /Marwah aur Mina mein Abu Talha ne kode/.test(t), t);
check('main.js loads both word lists', /urdu-roman-dict\.js"\], \["SukunUrduRomanExtra2", "assets\/js\/urdu-roman-dict-2\.js"/.test(main));
check('service worker caches the second list', /"assets\/js\/urdu-roman-dict-2\.js"/.test(fs.readFileSync(path.join(root, 'sw.js'), 'utf8')));
console.log(fail ? `\nURDU ROMAN DICTIONARY CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL URDU ROMAN DICTIONARY CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
