// Reciter (Qari) choice and whole-Parah recitation: URL helpers, saved choice, no wrong Juz files,
// and (with --online) that every reciter's Surah and Ayah file really exists.
// Run: node tests/reciter_verification.js [--online]
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

// Pull the reciter block out of main.js and run it on its own.
const start = src.indexOf('const SUKUN_RECITERS');
const end = src.indexOf('function setReciter(');
check('reciter block found in main.js', start > 0 && end > start);
const store = {};
const ctx = {
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
  escapeHtml: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + '\nthis.R = { SUKUN_RECITERS, RECITER_KEY, getReciter, surahAudioUrl, ayahAudioUrl, reciterSelectHtml };', ctx);
const R = ctx.R;

check('7 reciters', R.SUKUN_RECITERS.length === 7, R.SUKUN_RECITERS.length);
check('ids are unique', new Set(R.SUKUN_RECITERS.map(r => r.id)).size === 7);
check('every reciter has a Latin name, an EveryAyah folder and an https mp3quran folder',
  R.SUKUN_RECITERS.every(r => /^[A-Za-z' .-]+$/.test(r.name) && /^[A-Za-z0-9_-]+$/.test(r.ayah) && /^https:\/\/cdn\.mp3quran\.net\/audio\/[a-z-]+\/r\d+\/$/.test(r.surah)));
check('default reciter is Mishary Alafasy', R.getReciter().id === 'alafasy');
check('Surah URL: Al-Kahf by Alafasy', R.surahAudioUrl(18) === 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/018.mp3', R.surahAudioUrl(18));
check('Ayah URL: 2:255 by Alafasy', R.ayahAudioUrl(2, 255) === 'https://everyayah.com/data/Alafasy_128kbps/002255.mp3', R.ayahAudioUrl(2, 255));
check('padded strings work too ("036","003")', R.ayahAudioUrl('036', '003') === 'https://everyayah.com/data/Alafasy_128kbps/036003.mp3');
store[R.RECITER_KEY] = 'husary';
check('saved choice is used', R.getReciter().id === 'husary' && R.surahAudioUrl(1) === 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/001.mp3');
check('select marks the saved reciter', /value="husary" selected/.test(R.reciterSelectHtml()) && (R.reciterSelectHtml().match(/<option/g) || []).length === 7);
store[R.RECITER_KEY] = 'nobody';
check('unknown saved value falls back to Alafasy', R.getReciter().id === 'alafasy');

// The old bug: a Surah-wise mp3quran file numbered by Juz (Parah 30 played Surah 30).
check('no mp3quran Juz-numbered files left', !/server8\.mp3quran\.net\/afs/.test(src));
check('drawer Parah button opens the reader and plays it', /openParahModal\(\$\{p\.juzNumber\}, true\)/.test(src));
check('drawer Surah button uses the chosen reciter', /playDrawerSurah\(\$\{Number\(s\.number\)\}/.test(src));
check('whole-Parah player uses per-Ayah files', /au\.src = ayahAudioUrl\(a\.surah\.number, a\.numberInSurah\)/.test(src));
check('closing the reader stops the Parah player', /function closeModal\(\)[\s\S]{0,600}stopParahPlayback\(\)/.test(src));
check('UI text is Latin script only (no Devanagari)', !/[ऀ-ॿ]/.test(src.slice(start, src.indexOf('function playDrawerSurahAudio('))));

async function online() {
  for (const r of R.SUKUN_RECITERS) {
    for (const u of [R.surahAudioUrl(112, r), R.ayahAudioUrl(112, 1, r)]) {
      let ok = false, info = '';
      try {
        const res = await fetch(u, { method: 'GET', headers: { Range: 'bytes=0-1' } });
        ok = res.status === 200 || res.status === 206;
        info = res.status + ' ' + (res.headers.get('content-type') || '');
        ok = ok && /audio|mpeg|octet/.test(info);
      } catch (e) { info = e.message; }
      check(`${r.name}: ${u.includes('everyayah') ? 'Ayah' : 'Surah'} file exists`, ok, u + ' → ' + info);
    }
  }
}

(async () => {
  if (process.argv.includes('--online')) await online();
  console.log(fail ? `\nRECITER CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL RECITER CHECKS PASSED — ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
