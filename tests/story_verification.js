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
        if (!/^(Al-|Ta-Ha|Sahih )/.test(b.ref || '')) bad.push(`${at} ref`);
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
const html = fs.readFileSync(path.join(root, 'preview/anbiya-adam/index.html'), 'utf8');
check('preview page is noindex and loads the story', /name="robots" content="noindex"/.test(html) && /stories\/adam\.js/.test(html) && /story\.js/.test(html));
console.log(fail ? `\nSTORY CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL STORY CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
