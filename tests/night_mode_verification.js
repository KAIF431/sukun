// Night mode: a switch in Settings, saved on the device, applied before the page paints on every page,
// teal kept by invert + hue turn, photos/footer/teal heroes turned back. Run: node tests/night_mode_verification.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (n, ok, info) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || !info ? '' : '  → ' + info}`); };
const pages = fs.readdirSync(root).filter(f => f.endsWith('.html')).concat(['preview/anbiya-adam/index.html']);
const miss = pages.filter(f => !fs.readFileSync(path.join(root, f), 'utf8').includes("getItem('sukun_dark_v1')==='1')document.documentElement.classList.add('sk-dark')"));
check(`every page (${pages.length}) turns night mode on before it paints`, !miss.length, miss.join(', '));
const st = fs.readFileSync(path.join(root, 'assets/js/settings.js'), 'utf8');
check('Settings has a Night mode switch', /id="skDark"/.test(st) && /Night mode/.test(st));
check('switch saves sukun_dark_v1 and sets the class', /DARK_KEY = "sukun_dark_v1"/.test(st) && /classList\.toggle\("sk-dark", on\)/.test(st));
const css = fs.readFileSync(path.join(root, 'assets/css/polish.css'), 'utf8');
check('page is darkened with teal kept', /html\.sk-dark \{ filter: invert\(\.9\) hue-rotate\(180deg\)/.test(css));
['img', '.sk-footer', '.home-sky', '.duas-hero', '.prayer-hero'].forEach(s => check(`${s} keeps its own colours`, css.includes(s + ',') || css.includes(s + ')'), ''));
console.log(fail ? `\nNIGHT MODE CHECKS FAILED — ${pass} passed, ${fail} failed` : `\nALL NIGHT MODE CHECKS PASSED — ${pass} passed, 0 failed`);
process.exit(fail ? 1 : 0);
