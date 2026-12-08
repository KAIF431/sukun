// 99 Names 3D view: shape maths, card placement, and that the page stays light.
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
check('3D module exposes the shape maths', A && typeof A.shapes === 'function' && typeof A.cardTransform === 'function');

const S = A.shapes(99);
const names = ['sphere', 'crescent', 'ring', 'dome', 'helix', 'vortex', 'table', 'grid'];
check('the 8 shapes of the original', names.every(n => Array.isArray(S[n])) && Object.keys(S).length === 8);
check('every shape places all 99 Names', names.every(n => S[n].length === 99));
check('every place is a real number', names.every(n => S[n].every(p => [p.x, p.y, p.z, ...p.dir].every(Number.isFinite))));
check('every card faces a direction of length 1', names.every(n => S[n].every(p => Math.abs(Math.hypot(...p.dir) - 1) < 1e-9)));
check('every shape has a label and a camera view', names.every(n => A.LABELS[n] && A.VIEWS[n]));

const r = S.sphere.map(p => Math.hypot(p.x, p.y, p.z));
check('sphere: all Names at the same distance from the centre', Math.max(...r) - Math.min(...r) < 1e-6);
check('sphere: cards face outward', S.sphere.every(p => (p.x * p.dir[0] + p.y * p.dir[1] + p.z * p.dir[2]) > 0));
const minGap = pts => { let m = Infinity; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) m = Math.min(m, Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y, pts[i].z - pts[j].z)); return m; };
check('sphere: no two Names in the same place', minGap(S.sphere) * A.UNIT > A.CARD_W * 0.8, minGap(S.sphere) * A.UNIT);
const tbl = S.table;
const dxs = [...new Set(tbl.map(p => Math.round(p.x)))].sort((a, b) => a - b), dys = [...new Set(tbl.map(p => Math.round(p.y)))].sort((a, b) => a - b);
check('table: cards side by side without overlapping', (dxs[1] - dxs[0]) * A.UNIT >= A.CARD_W && (dys[1] - dys[0]) * A.UNIT >= A.CARD_H, [(dxs[1] - dxs[0]) * A.UNIT, (dys[1] - dys[0]) * A.UNIT]);
check('table: flat and centred', tbl.every(p => p.z === 0) && Math.abs(Math.min(...tbl.map(p => p.x)) + Math.max(...tbl.map(p => p.x))) < 1);
check('crescent is a "C": thick middle on the left, thin tips to the right', (() => {
  const mid = S.crescent[49], tip = S.crescent[0];
  return mid.x < tip.x && Math.abs(mid.y) < 60;
})());
check('table and crescent stay still (no spin)', A.VIEWS.table.still && A.VIEWS.crescent.still && !A.VIEWS.sphere.still);

const t = A.cardTransform({ x: 100, y: 200, z: -300, dir: [0, 0, 1] });
check('card transform: y is flipped for the screen, facing forward', /^translate3d\(52\.0px, -104\.0px, -156\.0px\) rotateY\(0\.0000rad\) rotateX\(-?0\.0000rad\)$/.test(t), t);
const side = A.cardTransform({ x: 0, y: 0, z: 0, dir: [1, 0, 0] });
check('card facing right turns 90 degrees', /rotateY\(1\.5708rad\)/.test(side), side);

// The page stays light
const html = read('asma.html'), home = read('index.html'), js = read('assets/js/asma.js'), sw = read('sw.js');
check('asma.html has the 3D / List switch', /data-view="3d"/.test(html) && /data-view="list"/.test(html) && /id="asma3d"/.test(html));
check('no 3D library anywhere (no three.js, no tween.js, no CDN)', ![html, js, read('assets/js/asma3d.js')].some(s => /three(\.min)?\.js|tween|cdnjs|jsdelivr/i.test(s)));
check('asma.html does not load the 3D code up front', !/<script[^>]+asma3d/.test(html));
check('asma.js loads the 3D code only when 3D is opened', /s\.src = "assets\/js\/asma3d\.js\?v=\d+"/.test(js));
check('home page never mentions the 3D code', !/asma3d/.test(home));
check('3D code is kept for offline use', /"assets\/js\/asma3d\.js"/.test(sw));
check('phones start with the List', /window\.innerWidth >= 768 \? "3d" : "list"/.test(js));
check('reduced motion turns off the spin', /prefers-reduced-motion: reduce/.test(read('assets/js/asma3d.js')));
check('no gold and no dark navy in the 3D styles', (() => {
  const css = read('assets/css/polish.css'); const i = css.indexOf('99 Names: 3D / List'); const part = css.slice(i);
  return i > 0 && !/#(d4af37|c9a227|ffd700|0b1426|030712)/i.test(part) && !/gold(?!-)/i.test(part.replace(/var\(--gold-[a-z-]+\)/g, ''));
})());
check('UI text is Latin script only (no Devanagari)', !/[ऀ-ॿ]/.test(read('assets/js/asma3d.js') + js));

console.log(fail ? `\nASMA 3D CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL ASMA 3D CHECKS PASSED — ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
