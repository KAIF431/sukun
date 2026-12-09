// Hifz repeat: the order of plays for "each Ayah" and "whole range", and its wiring in the reader.
// Run: node tests/hifz_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'assets/js/main.js'), 'utf8');
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

const a = src.indexOf('function hifzSequence('), b = src.indexOf('function hifzUi(');
check('hifzSequence found in main.js', a > 0 && b > a);
const ctx = {}; vm.createContext(ctx);
vm.runInContext(src.slice(a, b) + '\nthis.seq = hifzSequence;', ctx);
const J = x => JSON.stringify(x);
check('one Ayah 3 times', J(ctx.seq(5, 5, 3, 'each')) === J([[5, 1], [5, 2], [5, 3]]));
check('each Ayah twice, then the next', J(ctx.seq(1, 3, 2, 'each')) === J([[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]]));
check('whole range twice', J(ctx.seq(1, 3, 2, 'range')) === J([[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2]]));
check('From and To the wrong way round still works', J(ctx.seq(4, 2, 1, 'each')) === J([[2, 1], [3, 1], [4, 1]]));
check('"Until I stop" plays the range once per round', J(ctx.seq(1, 2, 0, 'range')) === J([[1, 1], [2, 1]]));

check('the Hifz box is in both Surah readers', (src.match(/\$\{hifzBoxHtml\(/g) || []).length === 2);
check('the Hifz box is not in the Parah reader', !/hifzBoxHtml\(parah/.test(src));
check('uses the chosen Qari per Ayah', /au\.src = ayahAudioUrl\(h\.surah, ayah\)/.test(src));
check('closing the reader stops Hifz', /function closeModal\(\)[\s\S]{0,900}stopHifz\(\)/.test(src));
check('playing one Ayah pauses Hifz', /function playSingleAyahAudio[\s\S]{0,1200}hifzPlayer\.playing/.test(src));
check('changing the Qari continues Hifz with the new voice', /function setReciter[\s\S]{0,1200}hifzPlayer\.playing\) \{ clearTimeout\(hifzPlayer\.timer\); playHifzStep\(\)/.test(src));
check('UI text is Latin script only (no Devanagari)', !/[\u0900-\u097F]/.test(src.slice(src.indexOf('const hifzPlayer'), src.indexOf('function playDrawerSurah('))));

console.log(fail ? `\nHIFZ CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL HIFZ CHECKS PASSED — ${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
