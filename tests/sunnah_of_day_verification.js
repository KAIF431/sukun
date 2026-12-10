// Sunnah of the day: every item has English, Roman Urdu and Urdu, and a Sahih reference that links to sunnah.com.
// Run: node tests/sunnah_of_day_verification.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(root, 'assets/js/sunnah-of-day.js'), 'utf8');
const a = js.indexOf('const S = ['), b = js.indexOf('\n  ];', a) + 5;
const list = new Function(js.slice(a, b) + '\nreturn S;')();
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || !info ? '' : '  → ' + info}`); };
check('at least 28 Sunnahs (one a day, about a month before repeating)', list.length >= 28, list.length);
const bad = list.filter(s => !s.en || !s.ro || !s.ur || !/^Sahih (al-Bukhari|Muslim) \d+[a-z]?$/.test(s.ref) || !/^(bukhari|muslim):\d+[a-z]?$/.test(s.id) || !s.ref.endsWith(s.id.split(':')[1]) || /[؀-ۿ]/.test(s.ro.replace(/ﷺ/g, '')) || /[a-z]{3}/i.test(s.ur));
check('each has en / Roman / Urdu and a matching Sahih reference', !bad.length, bad.map(b => b.ref).join(', '));
check('ids are unique', new Set(list.map(s => s.id)).size === list.length);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('home has the card and loads the script', /id="sotdCard"/.test(html) && /sunnah-of-day\.js/.test(html));
check('Listen in Urdu reads the Urdu text with the Urdu voice only', /speakInVoice\(s\.ur, "ur", btn\)/.test(js) && /tts-ur/.test(js));
console.log(fail ? `\nSUNNAH OF THE DAY CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL SUNNAH OF THE DAY CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
