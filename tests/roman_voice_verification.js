// Roman Urdu text gets "Listen in Urdu": the Urdu voice reads the matching Urdu-script text, never the Latin letters.
// Run: node tests/roman_voice_verification.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}`); };
const js = rd('assets/js/main.js'), html = rd('index.html');
check('all three Quran Roman Urdu blocks have the Urdu voice button', (js.match(/roman-matlab-text">[^\n]*<\/p>\s*<\/div>\$\{[^}]*urduSayBtnHtml\(\)/g) || []).length === 3);
check('Hadith Roman Urdu has the Urdu voice button', /hd-roman">\$\{escapeHtml\(roman\)\}<\/p>\$\{urduSayBtnHtml\(\)\}/.test(js));
check('search result and Daily Dua Roman Urdu have the button', /id="resultHinglish"[^>]*><\/p>\s*<button[^>]*sayUrduNear/.test(html) && /id="dailyDuaHinglish"[\s\S]*?<\/p>\s*<button[^>]*sayUrduNear/.test(html));
check('the button reads Urdu-script text found next to the Roman block', /function sayUrduNear[\s\S]{0,500}\.ayah-urdu-text, \.translation-urdu, \.hd-urdu[\s\S]{0,120}box\.parentElement[\s\S]{0,400}speakInVoice\(text, "ur", btn\)/.test(js));
const dj = rd('assets/js/duas.js'), dc = rd('assets/css/duas.css');
check('Duas page: Listen in Urdu reads d.urdu with an Urdu voice only', /sayUrdu\(d\.urdu, b\)/.test(dj) && /\^ur\(\[-_\]\|\$\)/.test(dj));
check('Duas page: hidden without an Urdu voice or when only English is shown', /body:not\(\.has-ur-voice\) \.dua-say-ur/.test(dc) && /data-lang="en"\] \.dua-say-ur/.test(dc));
console.log(fail ? `\nROMAN VOICE CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL ROMAN VOICE CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
