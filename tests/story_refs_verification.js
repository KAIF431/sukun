// Story references: every line in the Anbiya, Sahaba, Masnoon Amal and Akhlaq readers carries a reference in a valid
// format, every Surah:Ayah exists in the Quran, the cited Ayah or Hadith is shown as a card in the same story,
// and every Hadith card links to its own number on sunnah.com.
// Run: node tests/story_refs_verification.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || !info ? '' : '  → ' + info}`); };
// Number of ayat in each Surah (1..114).
const AYAT = [0,7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
check('ayah table has 114 Surahs and 6236 ayat', AYAT.length === 115 && AYAT.reduce((a, b) => a + b) === 6236);
const COL = { 'Sahih al-Bukhari': 'bukhari', 'Sahih Muslim': 'muslim', 'Sunan Abi Dawud': 'abudawud', 'Jami at-Tirmidhi': 'tirmidhi', "Sunan an-Nasa'i": 'nasai', 'Sunan Ibn Majah': 'ibnmajah' };
const HAD = /^(Sahih al-Bukhari|Sahih Muslim) (\d+)$|^(Sunan Abi Dawud|Jami at-Tirmidhi|Sunan an-Nasa'i|Sunan Ibn Majah) (\d+) \((Sahih|Hasan|Hasan Sahih), Al-Albani\)$/;
const AYA = /^(?:[A-Z][A-Za-z' -]*[a-z'] )?(\d{1,3}):(\d{1,3})(-(\d{1,3}))?$/;
let total = 0;
['stories', 'sahaba', 'sunnat', 'adab'].forEach(folder => {
  const dir = path.join(root, 'assets/js', folder);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  check(`${folder}: has stories`, files.length > 0);
  files.forEach(f => {
    const window = {};
    new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(window);
    const S = window.SukunStory, bad = [];
    const cards = new Set(S.chapters.flatMap(c => c.blocks.filter(b => b.t !== 'p').map(b => b.k)));
    S.chapters.forEach((c, ci) => c.blocks.forEach((b, bi) => {
      const at = `ch${ci + 1}.${bi + 1}`;
      if (b.t !== 'p') return;
      total++;
      const ref = (b.ref || '').trim();
      if (!ref) return bad.push(`${at} no reference`);
      if (ref === 'Hanafi ruling') return;
      // Parts are split on ", " or "; " outside brackets; a bare number continues the Hadith collection before it.
      let lastCol = null;
      ref.split(/[,;] (?![^(]*\))/).forEach((part, pi) => {
        if (pi && lastCol && /^\d+$/.test(part)) { if (!cards.has(lastCol + ':' + part)) bad.push(`${at} "${part}" has no Hadith card`); return; }
        const h = part.match(HAD), a = part.match(AYA);
        if (a && !pi && !/^[A-Z]/.test(part)) return bad.push(`${at} "${part}" needs the Surah name`);
        if (h) {
          lastCol = COL[h[1] || h[3]];
          const k = lastCol + ':' + (h[2] || h[4]);
          if (!cards.has(k)) bad.push(`${at} "${part}" has no Hadith card`);
        } else if (a) {
          lastCol = null;
          const s = +a[1], from = +a[2], to = a[4] ? +a[4] : from;
          if (s < 1 || s > 114 || from < 1 || to < from || to > AYAT[s]) return bad.push(`${at} "${part}" is not a real ayah`);
          let shown = false; for (let x = from; x <= to; x++) if (cards.has(s + ':' + x)) shown = true;
          if (!shown) bad.push(`${at} "${part}" has no Ayah card`);
        } else bad.push(`${at} bad format "${part}"`);
      });
    }));
    Object.entries(S.hadith || {}).forEach(([k, h]) => {
      const [col, n] = k.split(':');
      if (h.url !== `https://sunnah.com/${col}:${n}`) bad.push(`hadith ${k} url ${h.url}`);
      const m = (h.ref || '').match(HAD);
      if (!m || COL[m[1] || m[3]] !== col || (m[2] || m[4]) !== n) bad.push(`hadith ${k} ref "${h.ref}"`);
    });
    Object.entries(S.ayat || {}).forEach(([k, a]) => {
      const [s, n] = k.split(':').map(Number);
      if (!(s >= 1 && s <= 114 && n >= 1 && n <= AYAT[s]) || !(a.ref || '').endsWith(' ' + k)) bad.push(`ayah ${k} ref "${a.ref}"`);
    });
    check(`${folder}/${f}: every reference valid`, !bad.length, bad.slice(0, 4).join('; '));
  });
});
check('more than 300 referenced lines checked', total > 300, total);
console.log(`\n${fail ? 'SOME STORY REFERENCE CHECKS FAILED' : 'ALL STORY REFERENCE CHECKS PASSED'} — ${pass} passed, ${fail} failed (${total} lines)`);
process.exit(fail ? 1 : 0);
