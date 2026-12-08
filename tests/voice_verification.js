// Read aloud: text is spoken only by a voice of its own language (Arabic → Arabic, Urdu → Urdu),
// never by an English voice; long text is split; pressing again stops.
// Run: node tests/voice_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

const start = src.indexOf('function sukunVoiceFor(');
const end = src.indexOf('function playDuaAudio(');
check('voice helper block found', start > 0 && end > start);

function makeEnv(voices) {
  const spoken = [];
  const classes = new Set();
  const synth = {
    getVoices: () => voices,
    speak: u => spoken.push(u),
    cancel: () => { spoken.cancelled = (spoken.cancelled || 0) + 1; },
    addEventListener: () => {}
  };
  const mkBtn = () => { const c = new Set(); return { classList: { add: x => c.add(x), remove: x => c.delete(x), contains: x => c.has(x) } }; };
  const ctx = {
    console, RegExp, String,
    SpeechSynthesisUtterance: function (t) { this.text = t; },
    document: {
      body: { classList: { toggle: (c, on) => (on ? classes.add(c) : classes.delete(c)) } },
      addEventListener: () => {}
    }
  };
  ctx.window = ctx; ctx.window.speechSynthesis = synth;
  vm.createContext(ctx);
  vm.runInContext(src.slice(start, end), ctx);
  return { ctx, spoken, classes, mkBtn };
}

const EN = { lang: 'en-US', name: 'English', localService: true };
const AR = { lang: 'ar-SA', name: 'Arabic', localService: true };
const UR = { lang: 'ur-PK', name: 'Urdu', localService: true };
const URN = { lang: 'ur_PK', name: 'Urdu online', localService: false };

// Only English on the device
{
  const { ctx, spoken, classes } = makeEnv([EN]);
  ctx.updateVoiceFlags();
  check('English only: Arabic and Urdu buttons stay hidden', !classes.has('has-ar-voice') && !classes.has('has-ur-voice'));
  check('English only: Arabic text is not spoken', ctx.speakInVoice('قال رسول الله', 'ar') === false && spoken.length === 0);
  check('English only: Urdu text is not spoken', ctx.speakInVoice('رسول اللہ نے فرمایا', 'ur') === false && spoken.length === 0);
}
// Arabic + Urdu voices
{
  const { ctx, spoken, classes, mkBtn } = makeEnv([EN, URN, AR, UR]);
  ctx.updateVoiceFlags();
  check('Arabic and Urdu voices: both buttons shown', classes.has('has-ar-voice') && classes.has('has-ur-voice'));
  check('Arabic picks the Arabic voice', ctx.sukunVoiceFor('ar') === AR);
  check('Urdu prefers the on-device Urdu voice', ctx.sukunVoiceFor('ur') === UR);
  check('"ur_PK" style codes count as Urdu', makeEnv([URN]).ctx.sukunVoiceFor('ur') === URN);
  check('"en-UR" or "eu" never count as Urdu', makeEnv([{ lang: 'eu-ES' }, { lang: 'en-UR' }]).ctx.sukunVoiceFor('ur') === null);
  const btn = mkBtn();
  check('Urdu text is spoken', ctx.speakInVoice('رسول اللہ صلی اللہ علیہ وسلم نے فرمایا۔ اعمال کا دارومدار نیتوں پر ہے۔', 'ur', btn) === true);
  check('every piece uses the Urdu voice, never English', spoken.length >= 2 && spoken.every(u => u.voice === UR && u.lang === 'ur-PK'), spoken.map(u => u.lang).join());
  check('button shows it is speaking', btn.classList.contains('speaking'));
  spoken.length = 0;
  check('pressing the same button again stops', ctx.speakInVoice('کچھ اور', 'ur', btn) === true && spoken.length === 0 && !btn.classList.contains('speaking'));
  const btn2 = mkBtn();
  ctx.speakInVoice('إنما الأعمال بالنيات', 'ar', btn2);
  check('Arabic is spoken with the Arabic voice, slower', spoken.length === 1 && spoken[0].voice === AR && spoken[0].rate < 0.9);
  spoken[spoken.length - 1].onend();
  check('speaking mark clears when done', !btn2.classList.contains('speaking'));
}
// Splitting long text
{
  const { ctx } = makeEnv([AR]);
  const long = ('یہ ایک لمبا جملہ ہے جو بار بار دہرایا جا رہا ہے ').repeat(20);
  const parts = ctx.splitSpeechText(long);
  check('long text is split into pieces of 220 characters or less', parts.length > 2 && parts.every(p => p.length <= 220), parts.map(p => p.length).join());
  check('nothing is lost when splitting', parts.join(' ').replace(/\s+/g, ' ') === long.replace(/\s+/g, ' ').trim());
  check('Urdu full stop splits sentences', ctx.splitSpeechText('پہلا جملہ۔ دوسرا جملہ۔').length === 2);
  check('empty text speaks nothing', ctx.splitSpeechText('  ').length === 0);
}

// Wiring in main.js / index.html
const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'assets/css/polish.css'), 'utf8');
check('Hadith has an Arabic and an Urdu listen button', /class="hd-voice-btn tts-ar" onclick="playHadithAudio/.test(src) && /class="hd-voice-btn tts-ur" onclick="playHadithUrdu/.test(src));
check('Dua listen buttons are Arabic-only', (idx.match(/playDuaAudio\('(daily|result)'\)" class="[^"]*tts-ar/g) || []).length === 2);
check('CSS hides buttons when the voice is missing', /body:not\(\.has-ar-voice\) \.tts-ar/.test(css) && /body:not\(\.has-ur-voice\) \.tts-ur/.test(css));
check('no other place creates a speech utterance', (src.match(/new SpeechSynthesisUtterance/g) || []).length === 1);
check('no "ar-SA" forced on another voice', !/utterance\.lang = "ar-SA"/.test(src));

console.log(fail ? `\nVOICE CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL VOICE CHECKS PASSED — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
