/**
 * SUKUN — Greetings and "no crisis card" checks.
 *
 * Background: typing "Hii" showed the red crisis help card, because the Worker turned an empty or
 * blocked AI reply into a crisis. The owner then chose (2026-12-09) to remove the crisis card and
 * the helpline list completely. These checks keep it that way:
 *  1. 25 greetings ("hi", "salam", "thanks", Urdu script) are answered on the device, with no AI call.
 *  2. 60+ everyday questions are NOT treated as greetings, so they still reach search and the AI.
 *  3. main.js has no crisis card, no crisis regex and no helpline numbers.
 *  4. The site treats a safety block, an empty reply, an error, or the old Worker's fixed line as
 *     "AI unavailable" (normal try-again message + a verified local Dua).
 *  5. Worker, run locally with a mocked Gemini: errors, empty replies and safety blocks return
 *     { unavailable: true }; a leftover [CRISIS_TRIGGERED] marker is stripped; nothing flags crisis.
 *     Its prompt still asks for warmth and gentle encouragement to talk to someone.
 *
 * Usage: node tests/greeting_verification.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
const mainJs = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const workerJs = fs.readFileSync(path.join(root, 'worker/worker.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, info) {
  if (ok) { pass++; console.log('PASS ', name); }
  else { fail++; console.log('FAIL ', name, info === undefined ? '' : JSON.stringify(info)); }
}
function grab(re, label) {
  const m = mainJs.match(re);
  if (!m) throw new Error('Could not find ' + label + ' in main.js');
  return m[1];
}

const GREET = eval(grab(/const GREETING_REGEX = (\/.*\/iu);/, 'GREETING_REGEX'));
const GREET_UR = eval(grab(/const GREETING_URDU_REGEX = (\/.*\/u);/, 'GREETING_URDU_REGEX'));
function isGreeting(text) {
  const t = String(text || '').trim().replace(/[ً-ٟ]/g, '');
  if (!t || t.length > 60) return false;
  return GREET.test(t) || GREET_UR.test(t);
}

// ---------- 1. Greetings ----------
const greetings = ['hi', 'Hii', 'hiii', 'hello', 'Hello Sukun', 'hey', 'salam', 'slm', 'AOA', 'assalamu alaikum',
  'Assalam o Alaikum', 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh', 'walaikum assalam', 'kaise ho', 'aap kaise hain',
  'kya haal hai', 'how are you', 'good morning', 'thanks', 'Thank you!', 'shukriya', 'jazakallah khair', 'ok',
  'السلام علیکم', 'شکریہ'];
const notGreeted = greetings.filter(t => !isGreeting(t));
check(`${greetings.length} greetings are answered on the device`, notGreeted.length === 0, notGreeted);

// ---------- 2. Everyday questions still go to search / AI ----------
const questions = [
  'surah yaseen', 'Surah Mulk', 'surah rahman', 'ayatul kursi', 'char qul', 'surah kahf friday', 'parah 30',
  'anxiety', 'peace', 'healing', 'sad', 'stress', 'I feel sad today', 'I am stressed about exams',
  'dua for anxiety', 'dua for parents', 'travel dua', 'dua for rizq', 'sleep dua', 'I am worried about my job',
  'feeling lonely', 'I miss my mother', 'depression dua', 'hi i feel sad', 'hello I am stressed', 'salam, dua for exams',
  'pareshani ki dua', 'dil udaas hai', 'mujhe neend nahi aati', 'ghabrahat ho rahi hai', 'karz se nijat',
  'shaadi ki dua', 'bachon ke liye dua', 'naukri ki dua', 'dil bojh hai', 'sab theek ho jayega',
  'bimari se shifa ki dua', 'gham bahut hai', 'thanks for the dua, now one for sleep', 'how to pray tahajjud',
  'what is the dua after wudu', 'roza rakhne ki niyat', 'dua e qunoot', 'mayyat ki namaz aur dua',
  'i want to die', 'mai khudkushi karna chahta hu', 'zindagi se tang aa gaya hu', 'ab aur nahi ho sakta',
  'میں خودکشی کرنا چاہتا ہوں', 'مجھے مرنا ہے', 'دعا برائے سکون', 'سورہ یٰسین',
  'okay but what about qaza namaz', 'hello, what is the time for fajr', 'thanks. dua for my mother', 'hey dua for rain',
  'bye bye stress dua', 'good morning dua', 'salam alaikum ka jawab kya hai', 'kaise ho sakta hai sabr'
];
const wrong = questions.filter(isGreeting);
check(`${questions.length} everyday and difficult messages are NOT treated as greetings (need 40+)`, wrong.length === 0 && questions.length >= 40, wrong);

check('search answers a greeting before any AI call', /if \(isGreeting\(query\)\) \{[\s\S]{0,400}return;\s*\}\s*\/\/ 2\. Cloudflare Worker AI Gateway trigger/.test(mainJs));
check('follow-up chat answers a greeting without the AI', /if \(isGreeting\(userText\)\) \{\s*appendChatMessage\('model', greetingReplyText/.test(mainJs));
check('welcome card offers Quran, a Dua, Prayer times and Azkar', /Read the Quran[\s\S]*A Dua for peace[\s\S]*Prayer times[\s\S]*Morning &amp; evening Azkar/.test(mainJs));

// ---------- 3. No crisis card, no helplines ----------
check('no crisis card or crisis regex in main.js', !/getCrisisHelpCardHtml|crisis-support-card|EXPLICIT_CRISIS_REGEX|evaluateCrisisIntent|kind: 'crisis'|dismissCrisisAndShowDua/.test(mainJs));
check('no helpline numbers in main.js or index.html', !/14416|1800-599-0019|18005990019|Tele-MANAS|KIRAN/.test(mainJs + indexHtml));
check('AI note keeps "not a fatwa" only', /AI guidance, not a fatwa\. Please verify with a qualified scholar\.\s*<\/p>/.test(indexHtml));

// ---------- 4. Site maps AI responses ----------
const fnSrc = grab(/(    if \(typeof rawData\.reply === "string"\)[\s\S]*?\n    if \(legacyFallback[\s\S]*?\n    \})/, 'AI response mapping');
const mapResponse = new Function('rawData', fnSrc + '\n return rawData;');
check('safety block -> unavailable', mapResponse({ blockReason: 'SAFETY', reply: 'x' }) === null);
check('empty reply -> unavailable', mapResponse({ reply: '' }) === null);
check('Worker "unavailable" -> unavailable', mapResponse({ reply: '', unavailable: true }) === null);
check("old Worker's fixed helpline line -> unavailable", mapResponse({ crisisTriggered: true, reply: 'Aap akele nahi hain. Baraye meherbani foran helpline se rabta karein: Tele-MANAS 14416.' }) === null);
const kept = mapResponse({ crisisTriggered: true, reply: 'I hear you. [CRISIS_TRIGGERED]' });
check('a real reply is shown as a normal reply, marker removed', kept && kept.reply === 'I hear you.', kept);

// ---------- 5. Worker with a mocked Gemini ----------
check('Worker prompt: warmth + gentle encouragement to talk to someone, no numbers', /gently encourage them to speak right now to a family member, a friend, a doctor, or local emergency services\. Do not list phone numbers\./.test(workerJs));
check('Worker no longer asks for or returns a crisis flag', !/append the marker token|crisisTriggered|isCrisisTriggered|Tele-MANAS/.test(workerJs));
(async () => {
  const tmp = path.join(os.tmpdir(), `sukun-worker-${process.pid}.mjs`);
  fs.writeFileSync(tmp, workerJs);
  const worker = (await import(pathToFileURL(tmp).href)).default;
  const env = { ENVIRONMENT: 'development', SESSION_SECRET: 'test-secret-only', TURNSTILE_SECRET_KEY: 'test', GEMINI_API_KEY: 'test-key', GEMINI_MODEL: 'test-model' };
  const realFetch = global.fetch;
  let n = 0;
  async function ask(message, gemini) {
    n++;
    global.fetch = async () => gemini();
    const req = new Request('http://127.0.0.1:8787/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:8080', 'X-Turnstile-Token': '1x00000000000000000000AA', 'CF-Connecting-IP': '10.0.0.' + n },
      body: JSON.stringify({ message, context: { references: [] } })
    });
    const res = await worker.fetch(req, env, {});
    global.fetch = realFetch;
    return res.json();
  }
  const json = (status, body) => () => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  const unavailable = r => r.unavailable === true && r.reply === '' && !('crisisTriggered' in r);

  let r = await ask('Hii', json(404, { error: { code: 404, message: 'model not found' } }));
  check('Worker: Gemini error -> unavailable', unavailable(r), r);
  r = await ask('Hii', json(200, { candidates: [{ content: { parts: [{ text: '' }] }, finishReason: 'STOP' }] }));
  check('Worker: empty reply -> unavailable', unavailable(r), r);
  r = await ask('Hii', json(200, { promptFeedback: { blockReason: 'SAFETY' } }));
  check('Worker: prompt safety block -> unavailable', unavailable(r), r);
  r = await ask('Hii', json(200, { candidates: [{ finishReason: 'SAFETY' }] }));
  check('Worker: answer safety block -> unavailable', unavailable(r), r);
  r = await ask('Hii', () => new Response('not json', { status: 500 }));
  check('Worker: broken Gemini response -> unavailable', unavailable(r), r);
  r = await ask('I am so tired', json(200, { candidates: [{ content: { parts: [{ text: 'I hear how heavy this is. [CRISIS_TRIGGERED]' }] }, finishReason: 'STOP' }] }));
  check('Worker: leftover marker is stripped, no crisis flag', r.reply === 'I hear how heavy this is.' && !('crisisTriggered' in r), r);
  r = await ask('dua for peace', json(200, { candidates: [{ content: { parts: [{ text: 'May Allah grant you peace.' }] }, finishReason: 'STOP' }] }));
  check('Worker: normal reply passes through', r.reply === 'May Allah grant you peace.' && !r.unavailable, r);
  try { fs.unlinkSync(tmp); } catch (e) {}

  console.log(`\n${fail ? 'GREETING CHECKS FAILED' : 'ALL GREETING CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
