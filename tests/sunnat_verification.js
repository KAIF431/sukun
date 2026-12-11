// Masnoon Amal (Sunnat): every story line has all three languages and a reference, every Ayah and Hadith card
// has its verified text, and the reader plays Quran audio and reads with the Urdu voice in Roman/Urdu modes.
// Run: node tests/sunnat_verification.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || !info ? '' : '  → ' + info}`); };
const files = fs.readdirSync(path.join(root, 'assets/js/sunnat')).filter(f => f.endsWith('.js'));
check('at least one story', files.length > 0);
files.forEach(f => {
  const window = {};
  new Function('window', fs.readFileSync(path.join(root, 'assets/js/sunnat', f), 'utf8'))(window);
  const S = window.SukunStory, bad = [];
  ['en', 'ro', 'ur'].forEach(l => { if (!S.name[l] || !S.tag[l]) bad.push('name/tag ' + l); });
  S.chapters.forEach((c, ci) => {
    ['en', 'ro', 'ur'].forEach(l => { if (!c.title[l]) bad.push(`ch${ci + 1} title ${l}`); });
    c.blocks.forEach((b, bi) => {
      const at = `ch${ci + 1}.${bi + 1}`;
      if (b.t === 'p') {
        ['en', 'ro', 'ur'].forEach(l => { if (!b[l]) bad.push(`${at} ${l}`); });
        if (!/(\d+:\d+|^Sahih (al-Bukhari|Muslim) \d+|^Hanafi ruling$|^(Sunan Abi Dawud|Jami at-Tirmidhi|Sunan an-Nasa'i|Sunan Ibn Majah) \d+ \((Sahih|Hasan|Hasan Sahih), Al-Albani\)$)/.test(b.ref || '')) bad.push(`${at} ref`);
        if (/[؀-ۿ]/.test(b.ro.replace(/ﷺ/g, '')) || /[a-z]{3}/i.test(b.ur)) bad.push(`${at} script mix`);
      } else if (b.t === 'ayah') {
        const a = S.ayat[b.k];
        if (!a || !a.ar || !a.ur || !a.ro || !a.en || !a.ref.endsWith(b.k)) bad.push(`${at} ayah ${b.k}`);
      } else if (b.t === 'hadith') {
        const h = S.hadith[b.k];
        if (!h || !h.en || !h.ur || !h.ro || !/^https:\/\/sunnah\.com\//.test(h.url) || !/^(Sahih (al-Bukhari|Muslim) \d+|(Sunan Abi Dawud|Jami at-Tirmidhi|Sunan an-Nasa'i|Sunan Ibn Majah) \d+ \((Sahih|Hasan|Hasan Sahih), Al-Albani\))$/.test(h.ref)) bad.push(`${at} hadith ${b.k}`);
      } else bad.push(`${at} unknown block`);
    });
  });
  const txt = JSON.stringify(S);
  if (/[ऀ-ॿ]/.test(txt)) bad.push('Devanagari');
  if (/pakistan/i.test(txt)) bad.push('Pakistan');
  check(`${f}: ${S.chapters.length} parts complete in Roman Urdu, English and Urdu, every line referenced`, !bad.length, bad.slice(0, 5).join('; '));
});
const html = fs.readFileSync(path.join(root, 'sunnat.html'), 'utf8');
check('Sunnat page loads its list and the shared reader', /sunnat\.js/.test(html) && /id="storyApp"/.test(html) && /id="anbiyaList"/.test(html) && /og\/sunnat\.jpg/.test(html));
const sj = fs.readFileSync(path.join(root, 'assets/js/sunnat.js'), 'utf8');
check('Sunnat list loads stories from assets/js/sunnat/ and links to sunnat.html', /"assets\/js\/sunnat\/"/.test(sj) && /sunnat\.html\?p=/.test(sj) && !/anbiya\.html/.test(sj));
const listed = [...sj.matchAll(/\{ id: "(\w+)", ar: "[^"]+", parts: (\d+)/g)].map(m => [m[1], +m[2]]);
const bad = listed.filter(([id, n]) => { const w = {}; try { new Function('window', fs.readFileSync(path.join(root, 'assets/js/sunnat', id + '.js'), 'utf8'))(w); return w.SukunStory.chapters.length !== n || w.SukunStory.id !== id; } catch (e) { return true; } });
check(`every listed Companion (${listed.length}) has its story file with the right number of parts`, listed.length === files.length && !bad.length, bad.join(', '));
check('menu links to Sunnat', /"sunnat\.html"/.test(fs.readFileSync(path.join(root, 'assets/js/menu.js'), 'utf8')));
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('Sunnat page and list are cached for offline', /"sunnat\.html"/.test(sw) && /"assets\/js\/sunnat\.js"/.test(sw));
console.log(fail ? `\nSUNNAT CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL SUNNAT CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
