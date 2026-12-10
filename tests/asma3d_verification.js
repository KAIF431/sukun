// 99 Names 3D view: the sphere, card placement, and that the page stays light.
// Run: node tests/asma3d_verification.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + info}`); };

const ctx = { Math, console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(read('assets/js/asma3d.js'), ctx); // no document: only the pure maths runs
const A = ctx.SukunAsma3D;
check('3D module exposes the sphere maths', A && typeof A.sphere === 'function' && typeof A.cardTransform === 'function');
check('only the sphere is left (no other shapes)', !('shapes' in A) && !('LABELS' in A) && !/crescent|helix|vortex|"ring"|dome|data-shape/i.test(read('assets/js/asma3d.js')));

const S = A.sphere(99);
check('the sphere places all 99 Names', S.length === 99);
check('every place is a real number', S.every(p => [p.x, p.y, p.z, ...p.dir].every(Number.isFinite)));
check('every card faces a direction of length 1', S.every(p => Math.abs(Math.hypot(...p.dir) - 1) < 1e-9));
const r = S.map(p => Math.hypot(p.x, p.y, p.z));
check('all Names at the same distance from the centre', Math.max(...r) - Math.min(...r) < 1e-6);
check('cards face outward', S.every(p => (p.x * p.dir[0] + p.y * p.dir[1] + p.z * p.dir[2]) > 0));
const minGap = pts => { let m = Infinity; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) m = Math.min(m, Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y, pts[i].z - pts[j].z)); return m; };
check('no two Names in the same place', minGap(S) * A.UNIT > A.CARD_W * 0.8, minGap(S) * A.UNIT);
const nn = S.map((p, i) => Math.min(...S.filter((_, j) => j !== i).map(q => Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z))));
check('even spacing: no big holes (nearest-neighbour gaps within 1.5x of each other)', Math.max(...nn) / Math.min(...nn) < 1.5, Math.max(...nn) / Math.min(...nn));

const t = A.cardTransform({ x: 100, y: 200, z: -300, dir: [0, 0, 1] });
check('card transform: y is flipped for the screen, facing forward', /^translate3d\(52\.0px, -104\.0px, -156\.0px\) rotateY\(0\.0000rad\) rotateX\(-?0\.0000rad\)$/.test(t), t);
const side = A.cardTransform({ x: 0, y: 0, z: 0, dir: [1, 0, 0] });
check('card facing right turns 90 degrees', /rotateY\(1\.5708rad\)/.test(side), side);

// The page stays light and part of Sukun
const html = read('asma.html'), home = read('index.html'), js = read('assets/js/asma.js'), sw = read('sw.js'), css = read('assets/css/asma.css');
check('asma.html has the 3D / List switch', /data-view="3d"/.test(html) && /data-view="list"/.test(html) && /id="asma3d"/.test(html));
check('no 3D library anywhere (no three.js, no tween.js, no CDN)', ![html, js, read('assets/js/asma3d.js')].some(s => /three(\.min)?\.js|tween|cdnjs|jsdelivr/i.test(s)));
check('asma.html does not load the 3D code up front', !/<script[^>]+asma3d/.test(html));
check('asma.js loads the 3D code only when 3D is opened', /s\.src = "assets\/js\/asma3d\.js\?v=\d+"/.test(js));
check('home loads the sphere only on demand (no asma3d script or styles in its HTML; main.js adds them near view)', !/<script[^>]+asma3d|<link[^>]+asma3d|asma\.css/.test(home) && /addScript\("assets\/js\/asma3d\.js\?v=\d+"\)/.test(read('assets/js/main.js')) && /IntersectionObserver/.test(read('assets/js/main.js')));
check('asma.css is loaded only by asma.html', /assets\/css\/asma\.css\?v=\d+/.test(html) && ['about.html', 'privacy.html', 'prayer.html', 'azkar.html', 'qibla.html', 'khatam.html', '404.html'].every(p => !/asma\.css/.test(read(p))));
check('3D code and styles are kept for offline use', /"assets\/js\/asma3d\.js"/.test(sw) && /"assets\/css\/asma\.css"/.test(sw));
check('every screen, phones too, starts with the sphere', /setView\(savedView\(\) \|\| "3d", false\)/.test(js));
check('reduced motion turns off the spin', /prefers-reduced-motion: reduce/.test(read('assets/js/asma3d.js')) && /prefers-reduced-motion: reduce/.test(css));
check('same light Sukun theme: no gold, no dark navy or night background', !/#(d4af37|c9a227|ffd700|0b1426|030712|04161f|0a2a36)/i.test(css) && !/gold(?!-)/i.test(css.replace(/var\(--gold-[a-z-]+\)/g, '')));
check('UI text is Latin script only (no Devanagari)', !/[ऀ-ॿ]/.test(read('assets/js/asma3d.js') + js));
check('List cards have a heart; Saved chip and Name of the day exist', /class="asma-heart/.test(js) && /data-cat="saved"/.test(js) && /id="asmaToday"/.test(html) && /function nameOfDay/.test(js));
check('no Tasbeeh counter on this page (Sukun already has the Tasbih)', !/tasbih|tasbeeh/i.test(js + read('assets/css/asma.css')));

console.log(fail ? `
ASMA 3D CHECKS FAILED — ${pass} passed, ${fail} failed` : `
ALL ASMA 3D CHECKS PASSED — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
