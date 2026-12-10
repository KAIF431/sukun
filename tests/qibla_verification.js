// Qibla direction: bearing maths against AlAdhan's published Qibla API, compass reading,
// turn hints, city search parsing, and page wiring.
// Run: node tests/qibla_verification.js [--online]
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

const ctx = { Math, Number, String, JSON, console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(read('assets/js/qibla.js'), ctx);
const Q = ctx.SukunQibla;

// Reference values from api.aladhan.com/v1/qibla/{lat}/{lng} (fetched 8 Dec 2026).
const REF = [
  ['Mumbai', 19.07, 72.88, 280.08126829658283],
  ['London', 51.5074, -0.1278, 118.98724251452296],
  ['New York', 40.7128, -74.006, 58.481712034206865],
  ['Sydney', -33.87, 151.21, 277.4985809287526]
];
REF.forEach(([n, la, lo, want]) => {
  const got = Q.qiblaBearing(la, lo);
  check(`${n}: Qibla ${want.toFixed(2)}° (AlAdhan)`, Math.abs(got - want) < 0.05, got);
});
check('bearing is always 0–360', [[-80, -170], [80, 170], [0, 0], [21.5, 39]].every(([a, b]) => { const x = Q.qiblaBearing(a, b); return x >= 0 && x < 360; }));
check('Madinah faces south (about 176°)', Math.abs(Q.qiblaBearing(24.4672, 39.6111) - 176) < 3, Q.qiblaBearing(24.4672, 39.6111));
check('London to Makkah is about 4,790 km', Math.abs(Q.distanceKm(51.5074, -0.1278) - 4790) < 20, Q.distanceKm(51.5074, -0.1278));
check('at the Kaaba the distance is 0', Q.distanceKm(Q.KAABA.lat, Q.KAABA.lng) < 0.001);
check('compass names', Q.compassName(0) === 'North' && Q.compassName(280) === 'West' && Q.compassName(292) === 'West-North-West' && Q.compassName(119) === 'East-South-East' && Q.compassName(359) === 'North');

// Compass readings
check('iPhone heading is used as is', Q.headingFromEvent({ webkitCompassHeading: 42 }, 0) === 42);
check('Android absolute alpha 90 means facing West (270°)', Q.headingFromEvent({ absolute: true, alpha: 90 }, 0) === 270);
check('a reading without true North is ignored', Q.headingFromEvent({ absolute: false, alpha: 90 }, 0) === null && Q.headingFromEvent({}, 0) === null);
check('landscape screen turns the heading', Q.headingFromEvent({ webkitCompassHeading: 350 }, 90) === 80);
check('facing within 5° says "facing the Qibla"', Q.turnHint(277, 280).facing && /facing the Qibla/.test(Q.turnHint(283, 280).text));
check('turn right when the Qibla is clockwise', Q.turnHint(250, 280).text === 'Turn right 30°');
check('turn left across North', Q.turnHint(10, 350).text === 'Turn left 20°');
check('smoothing does not jump across 0°', (() => { const s = Q.smoothAngle(358, 2, 0.5); return s < 1 || s > 359; })(), Q.smoothAngle(358, 2, 0.5));

// City search
check('"Hyderabad, India" is split into city and country', JSON.stringify(Q.parseCityQuery(' Hyderabad , India ')) === JSON.stringify({ name: 'Hyderabad', country: 'india' }));
const sample = { results: [
  { name: 'Hyderabad', admin1: 'Telangana', country: 'India', country_code: 'IN', latitude: 17.38405, longitude: 78.45636 },
  { name: 'Hyderabad', admin1: 'Sindh', country: 'Pakistan', country_code: 'PK', latitude: 25.39689, longitude: 68.37718 }
] };
const inIndia = Q.placesFrom(sample, 'india');
check('country picks the right Hyderabad', inIndia.length === 1 && /Telangana/.test(inIndia[0].name));
check('location is rounded to 2 decimals (about 1 km)', inIndia[0].lat === 17.38 && inIndia[0].lng === 78.46);
check('without a country all matches are offered', Q.placesFrom(sample, '').length === 2);
check('"UAE" matches the country code AE', Q.placesFrom({ results: [{ name: 'Dubai', country: 'United Arab Emirates', country_code: 'AE', latitude: 25.2, longitude: 55.3 }] }, 'uae').length === 1);
check('empty or broken answers give no places', Q.placesFrom(null, '').length === 0 && Q.placesFrom({ results: [{ name: 'x' }] }, '').length === 0);

// Page wiring
const html = read('qibla.html'), home = read('index.html'), sw = read('sw.js'), priv = read('privacy.html'), js = read('assets/js/qibla.js');
check('qibla.html loads only its own script (plus the shared site scripts)', (html.replace(/<script src="[^"]*(share-stub|install-prompt|menu|maghrib|footer)\.js\?v=\d+" defer><\/script>/g, '').match(/<script /g) || []).length === 1 && /qibla\.js\?v=\d+" defer/.test(html));
check('home links to Qibla (footer, menu Explore)', (home.match(/href="qibla\.html"/g) || []).length === 1 && /"qibla\.html"/.test(read('assets/js/menu.js')));
check('home does not load the Qibla script', !/qibla\.js/.test(home));
check('Qibla page is kept for offline use', /"qibla\.html"/.test(sw) && /"assets\/js\/qibla\.js"/.test(sw));
check('privacy page lists Open-Meteo and the Qibla city', /Open-Meteo/.test(priv) && /<strong>Qibla<\/strong>/.test(priv));
check('only the city name is sent for search (no coordinates)', /geocoding-api\.open-meteo\.com\/v1\/search\?name=\$\{encodeURIComponent\(name\)\}/.test(js) && !/open-meteo[^`]*lat/.test(js));
check('UI text is Latin script only (no Devanagari)', !/[ऀ-ॿ]/.test(html + js));

async function online() {
  const pts = [[24.86, 67.01], [23.81, 90.41], [-6.2, 106.85], [33.99, -118.25], [55.75, 37.62]];
  for (const [la, lo] of pts) {
    try {
      const j = await (await fetch(`https://api.aladhan.com/v1/qibla/${la}/${lo}`)).json();
      const got = Q.qiblaBearing(la, lo);
      check(`online: ${la},${lo} matches AlAdhan (${j.data.direction.toFixed(2)}°)`, Math.abs(got - j.data.direction) < 0.05, got);
    } catch (e) { check(`online: AlAdhan reachable for ${la},${lo}`, false, e.message); }
  }
  try {
    const j = await (await fetch('https://geocoding-api.open-meteo.com/v1/search?name=Lahore&count=5&language=en&format=json')).json();
    const p = Q.placesFrom(j, 'pakistan')[0];
    check('online: Open-Meteo finds Lahore, Pakistan', p && Math.abs(p.lat - 31.55) < 0.2 && Math.abs(p.lng - 74.34) < 0.2, JSON.stringify(p));
  } catch (e) { check('online: Open-Meteo reachable', false, e.message); }
}

(async () => {
  if (process.argv.includes('--online')) await online();
  console.log(fail ? `\nQIBLA CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL QIBLA CHECKS PASSED — ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
