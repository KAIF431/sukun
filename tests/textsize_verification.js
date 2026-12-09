// Text size button: every page loads it, applies the saved size before paint, and the SW caches it.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${n}`); };
const pages = ["index.html", "about.html", "privacy.html", "404.html", "prayer.html", "azkar.html", "asma.html", "qibla.html", "khatam.html"];
for (const p of pages) {
  const s = fs.readFileSync(path.join(root, p), "utf8");
  const head = s.slice(0, s.indexOf("</head>"));
  check(`${p}: saved size applied in <head>`, head.includes('localStorage.getItem("sukun_text_size_v1")') && head.includes('setAttribute("data-ts"'));
  check(`${p}: loads textsize.js deferred`, /<script src="assets\/js\/textsize\.js\?v=\d+" defer><\/script>/.test(s));
}
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
check("service worker caches textsize.js", sw.includes('"assets/js/textsize.js"'));
const css = fs.readFileSync(path.join(root, "assets/css/polish.css"), "utf8");
check("CSS has the three larger sizes", [1, 2, 3].every(n => css.includes(`html[data-ts="${n}"]`)));
check("Ayah, Hadith, Azkar and 99 Names text are covered", [".ayah-arabic-text", ".hd-arabic", ".azkar-ar", ".asma-d-ar", ".arabic-display"].every(c => css.includes(c)));
const js = fs.readFileSync(path.join(root, "assets/js/textsize.js"), "utf8");
check("UI words are plain English", /"Normal", "Large", "Larger", "Largest"/.test(js) && !/[\u0900-\u097F]/.test(js));
check("nothing is sent anywhere (no fetch)", !/fetch\(|XMLHttpRequest/.test(js));
console.log(`\n${fail ? "TEXT SIZE CHECK FAILED" : "ALL TEXT SIZE CHECKS PASSED"} (${pass}/${pass + fail})`);
process.exitCode = fail ? 1 : 0;
