/**
 * SUKUN — Shared menu, Settings (Simple mode, Reminders) and the SukunShare hook.
 * Usage: node tests/menu_settings_verification.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, info) {
  if (ok) { pass++; console.log('PASS ', name); }
  else { fail++; console.log('FAIL ', name, info === undefined ? '' : JSON.stringify(info).slice(0, 400)); }
}
const PAGES = ['index.html', 'about.html', 'asma.html', 'azkar.html', 'duas.html', 'khatam.html', 'prayer.html', 'privacy.html', 'qibla.html', 'namaz.html', 'ramadan.html', 'zakat.html', 'hajj.html', 'routine.html', 'janaza.html', 'kids.html', 'calendar.html', 'names-quiz.html'];

// ---------- Menu ----------
const menu = read('assets/js/menu.js');
const groups = menu.match(/const GROUPS = (\[[\s\S]*?\n  \]);/);
const G = (0, eval)(groups[1]);
check('menu has 4 groups: Explore, Learn, Daily, Sukun', G.map(g => g[0]).join() === 'Explore,Learn,Daily,Sukun');
const titles = G.flatMap(g => g[1].map(r => r[0]));
check('Explore: Quran, Parahs, Hadith, Tasbih, Prayer Times, Azkar, Duas, Qibla, Khatam, 99 Names, Anbiya, Sahaba', G[0][1].map(r => r[0]).join() === 'Quran,Parahs,Hadith,Tasbih,Prayer Times,Azkar,Duas,Qibla,Khatam,99 Names,Anbiya,Sahaba');
check('Learn: 99 Names practice, How to pray, Hajj & Umrah, Janaza guide, Kids corner, Tajweed basics', G[1][1].map(r => r[0]).join() === '99 Names practice,How to pray,Hajj & Umrah,Janaza guide,Kids corner,Tajweed basics');
check("Daily: Islamic calendar, Jumu'ah checklist, Nafl prayers, Daily routine, Sunnahs of daily life, Character and manners, Ramadan, Zakat", G[2][1].map(r => r[0]).join() === "Islamic calendar,Jumu'ah checklist,Nafl prayers,Daily routine,Sunnahs of daily life,Character and manners,Ramadan,Zakat");
check('Sukun: Saved, Settings, About, Privacy, Contact', G[3][1].map(r => r[0]).join() === 'Saved,Settings,About,Privacy,Contact');
const subs = Object.fromEntries(G.flatMap(g => g[1].map(r => [r[0], r[1]])));
check('clean subtitles', subs.Quran === '114 Surahs' && subs.Parahs === '30 Juz' && subs.Hadith === '4 Books' && subs.Tasbih === 'Dhikr counter' && subs['Prayer Times'] === 'Next prayer countdown' && subs.Azkar === 'Morning & evening' && subs.Duas === 'For every occasion' && subs.Qibla === 'Direction to Makkah' && subs.Khatam === 'Daily reading plan' && subs['99 Names'] === 'Asma-ul-Husna');
check('old copy is gone everywhere', !/Voice Search &amp; Prophetic Remedies|Neki Tracker|Haptic Counter/.test(PAGES.map(read).join('') + menu));
check('every menu icon is drawn', G.every(g => g[1].every(r => new RegExp('\\b' + r[2] + ': \'').test(menu))));
check('menu: Esc, backdrop and X close it; focus kept inside; scroll locked', /e\.key === "Escape"/.test(menu) && /data-close/.test(menu) && /e\.key !== "Tab"/.test(menu) && /sk-menu-open/.test(menu));
check('current page is marked', /aria-current="page"/.test(menu));
check('every page loads the share hook, install hook, menu and footer in order (Maghrib rule loads before the footer)', PAGES.every(p => /share-stub\.js\?v=\d+" defer><\/script>\s*<script src="assets\/js\/install-prompt\.js\?v=\d+" defer><\/script>\s*<script src="assets\/js\/menu\.js\?v=\d+" defer><\/script>\s*(?:<script src="assets\/js\/maghrib\.js\?v=\d+" defer><\/script>\s*)?<script src="assets\/js\/footer\.js\?v=\d+" defer>/.test(read(p))));
check('old home drawer markup removed', !/id="mobileNavDrawer"/.test(read('index.html')));
const css = read('assets/css/polish.css');
check('sheet is full height, safe-area aware, with its own scrolling', /height: 100dvh/.test(css) && /env\(safe-area-inset-top\)/.test(css) && /\.sk-menu-body \{[^}]*overflow-y: auto/.test(css));
check('rows are 52-56px, sentence case, normal UI font', /\.sk-menu-row \{[^}]*min-height: 54px/.test(css) && /\.sk-menu-title \{[^}]*text-transform: none/.test(css));
check('reduced motion respected', /prefers-reduced-motion: reduce\) \{ \.sk-menu-sheet/.test(css));

// ---------- Settings ----------
const settings = read('assets/js/settings.js');
const store = {};
const ctx = { window: {}, document: { documentElement: { classList: { toggle(c, on) { store.cls = on; } } } }, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } } };
vm.createContext(ctx); vm.runInContext(settings, ctx);
const S = ctx.window.SukunSettings;
S.setSimple(true);
check('Simple mode turns on and is saved', store.cls === true && store.sukun_simple_v1 === '1' && S.isSimple());
S.setSimple(false);
check('Simple mode turns off', store.cls === false && !store.sukun_simple_v1);
check('every page applies Simple mode before first paint', PAGES.every(p => read(p).includes("localStorage.getItem('sukun_simple_v1')==='1')document.documentElement.classList.add('sk-simple')")));
const ics = S.icsText({ 'azkar-morning': { on: true, time: '06:30' }, 'azkar-evening': { on: false, time: '17:30' }, 'quran-daily': { on: true, time: '21:00' }, 'kahf-friday': { on: true, time: '10:00' } }, new Date(2026, 11, 9, 12));
check('calendar file is valid with 3 chosen reminders', /^BEGIN:VCALENDAR\r\n/.test(ics) && /END:VCALENDAR\r\n$/.test(ics) && (ics.match(/BEGIN:VEVENT/g) || []).length === 3);
check('morning Azkar repeats daily at 06:30 with an alert', /DTSTART:20261209T063000\r\nDTEND:20261209T064500\r\nRRULE:FREQ=DAILY/.test(ics) && /BEGIN:VALARM/.test(ics));
check('Surah Al-Kahf repeats every Friday (first: Fri 11 Dec 2026)', /DTSTART:20261211T100000[\s\S]{0,80}RRULE:FREQ=WEEKLY;BYDAY=FR/.test(ics));
check('evening Azkar left out when switched off', !/Evening Azkar/.test(ics));
check('reminders need no server and send nothing', !/fetch\(|XMLHttpRequest|sendBeacon/.test(settings));
check('footer Settings link on every page', PAGES.every(p => read(p).includes('<a href="#settings" data-settings>Settings</a>')));

// ---------- Share hook ----------
const stub = read('assets/js/share-stub.js');
// The stub lazy-loads the image card; here the load fails (as when offline), so it falls back to text.
const sctx = { window: {}, location: { href: 'https://x/sukun/duas.html#a' }, navigator: {}, URL, setTimeout,
  document: { currentScript: null, head: { appendChild: el => setTimeout(() => el.onerror && el.onerror(), 0) }, createElement: () => ({}) } };
let opened = '';
sctx.window.open = u => { opened = u; };
sctx.open = sctx.window.open;
vm.createContext(sctx); vm.runInContext(stub, sctx);
check('SukunShare.open exists with the agreed signature', typeof sctx.window.SukunShare.open === 'function');
(async () => {
await sctx.window.SukunShare.open({ type: 'dua', arabic: 'ع', translation: 'T', reference: 'R' });
check('offline, without a share sheet it opens WhatsApp with the text', /^https:\/\/wa\.me\/\?text=/.test(opened) && decodeURIComponent(opened).includes('R'));
const main = read('assets/js/main.js');
check('Ayah cards (Surah and Parah) and the Daily Dua call SukunShare', (main.match(/onclick="shareAyahCard\(this,/g) || []).length === 2 && /window\.SukunShare\.open\(\{ type: "ayah"/.test(main) && /window\.SukunShare\.open\(\{ type: "dua"/.test(main));
check('Duas page, Hadith of the day and Today\'s Dua call SukunShare', /SukunShare\.open\(\{ type: "dua"/.test(read('assets/js/duas.js')) && /SukunShare\.open\(\{ type: "hadith"/.test(read('assets/js/hadith-of-day.js')) && /SukunShare\.open\(\{ type: "dua"/.test(read('assets/js/today-dua.js')));

// ---------- Speed ----------
check('fonts no longer chained through @import in style.css', !/@import/.test(read('assets/css/style.css')));
check('every page preconnects to the font hosts', PAGES.every(p => /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/.test(read(p))));
const sw = read('sw.js');
check('offline: menu, share hook and settings in the shell', ['"assets/js/menu.js"', '"assets/js/share-stub.js"', '"assets/js/settings.js"'].every(x => sw.includes(x)));
check('no Devanagari', !/[ऀ-ॿ]/.test(menu + settings + stub));

console.log(`\n${fail ? 'MENU/SETTINGS CHECKS FAILED' : 'ALL MENU/SETTINGS CHECKS PASSED'} — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
})();
