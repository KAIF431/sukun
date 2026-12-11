// Stories of the Prophets: every story line has all three languages and a reference, every Ayah and Hadith card
// has its verified text, and the reader plays Quran audio and reads with the Urdu voice in Roman/Urdu modes.
// Run: node tests/story_verification.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || !info ? '' : '  → ' + info}`); };
const files = fs.readdirSync(path.join(root, 'assets/js/stories')).filter(f => f.endsWith('.js'));
check('at least one story', files.length > 0);
files.forEach(f => {
  const window = {};
  new Function('window', fs.readFileSync(path.join(root, 'assets/js/stories', f), 'utf8'))(window);
  const S = window.SukunStory, bad = [];
  ['en', 'ro', 'ur'].forEach(l => { if (!S.name[l] || !S.tag[l]) bad.push('name/tag ' + l); });
  S.chapters.forEach((c, ci) => {
    ['en', 'ro', 'ur'].forEach(l => { if (!c.title[l]) bad.push(`ch${ci + 1} title ${l}`); });
    c.blocks.forEach((b, bi) => {
      const at = `ch${ci + 1}.${bi + 1}`;
      if (b.t === 'p') {
        ['en', 'ro', 'ur'].forEach(l => { if (!b[l]) bad.push(`${at} ${l}`); });
        if (!/(\d+:\d+|^Sahih (al-Bukhari|Muslim) \d+)/.test(b.ref || '')) bad.push(`${at} ref`);
        if (/[؀-ۿ]/.test(b.ro.replace(/ﷺ/g, '')) || /[a-z]{3}/i.test(b.ur)) bad.push(`${at} script mix`);
      } else if (b.t === 'ayah') {
        const a = S.ayat[b.k];
        if (!a || !a.ar || !a.ur || !a.ro || !a.en || !a.ref.endsWith(b.k)) bad.push(`${at} ayah ${b.k}`);
      } else if (b.t === 'hadith') {
        const h = S.hadith[b.k];
        if (!h || !h.en || !h.ur || !h.ro || !/^https:\/\/sunnah\.com\//.test(h.url) || !/^Sahih (al-Bukhari|Muslim) \d+/.test(h.ref)) bad.push(`${at} hadith ${b.k}`);
      } else bad.push(`${at} unknown block`);
    });
  });
  const txt = JSON.stringify(S);
  if (/[ऀ-ॿ]/.test(txt)) bad.push('Devanagari');
  if (/pakistan/i.test(txt)) bad.push('Pakistan');
  check(`${f}: ${S.chapters.length} parts complete in Roman Urdu, English and Urdu, every line referenced`, !bad.length, bad.slice(0, 5).join('; '));
});
const js = fs.readFileSync(path.join(root, 'assets/js/story.js'), 'utf8');
check('Ayah cards play recitation from EveryAyah', /everyayah\.com\/data\//.test(js));
check('Roman Urdu and Urdu are read by the Urdu voice from the Urdu text', /voiceLang = lang === "en" \? "en" : "ur"/.test(js) && /lang === "en" \? b\.en : b\.ur/.test(js));
check('no Urdu voice → a clear note, never an English voice for Urdu', /stNoVoice/.test(js) && /\^ur\(\[-_\]\|\$\)/.test(js));
const html = fs.readFileSync(path.join(root, 'anbiya.html'), 'utf8');
check('Anbiya page loads the list and reader', /anbiya\.js/.test(html) && /id="storyApp"/.test(html) && /id="anbiyaList"/.test(html));
const an = fs.readFileSync(path.join(root, 'assets/js/anbiya.js'), 'utf8');
const listed = [...an.matchAll(/\{ id: "(\w+)", ar: "[^"]+", parts: (\d+)/g)].map(m => [m[1], +m[2]]);
const bad = listed.filter(([id, n]) => { const w = {}; try { new Function('window', fs.readFileSync(path.join(root, 'assets/js/stories', id + '.js'), 'utf8'))(w); return w.SukunStory.chapters.length !== n || w.SukunStory.id !== id; } catch (e) { return true; } });
check(`every listed prophet (${listed.length}) has its story file with the right number of parts`, listed.length === files.length && !bad.length, bad.join(', '));
{ const sod = fs.readFileSync(path.join(root, 'assets/js/sunnah-of-day.js'), 'utf8');
  const home = [...sod.matchAll(/\["([a-z]+)", "[^"]+", (\d+)\]/g)].map(m => [m[1], +m[2]]);
  check('home Anbiya card lists the same prophets and parts as the Anbiya page', JSON.stringify(home) === JSON.stringify(listed), home);
  check('home page has the Anbiya card under the Sunnah of the day', /id="sotdCard"[^\n]*\n\s*<aside[^>]*id="anbiyaHome"/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8'))); }
check('menu links to Anbiya', /"anbiya\.html"/.test(fs.readFileSync(path.join(root, 'assets/js/menu.js'), 'utf8')));
check('old preview link sends readers to the new page', /anbiya\.html\?p=adam/.test(fs.readFileSync(path.join(root, 'preview/anbiya-adam/index.html'), 'utf8')));
console.log(fail ? `\nSTORY CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL STORY CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
