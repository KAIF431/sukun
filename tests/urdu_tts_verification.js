// Listen in Urdu: buttons under Urdu translations, read only by an Urdu voice.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${n}`); };
const js = fs.readFileSync(path.join(root, "assets/js/main.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/polish.css"), "utf8");
check("helper makes a tts-ur button", /function urduSayBtnHtml\(\)[\s\S]{0,200}class="ur-say-btn tts-ur"/.test(js));
check("all three Quran Urdu blocks get the button", (js.match(/ayah-urdu-text">\$\{[^}]+\}\)?<\/div>\$\{urduSayBtnHtml\(\)\}/g) || []).length === 3);
check("Daily Dua and search result Urdu get the button", ["resultUrdu", "dailyDuaUrdu"].every(id => new RegExp(`id="${id}"[\\s\\S]*?</p>\\s*<button type="button" class="ur-say-btn tts-ur"`).test(html)));
check("text is spoken only through speakInVoice with Urdu", /function sayUrduNear[\s\S]{0,700}speakInVoice\(text, "ur", btn\)/.test(js));
check("hidden when the device has no Urdu voice", /body:not\(\.has-ur-voice\) \.tts-ur \{ display: none !important; \}/.test(css));
check("UI words are plain English", /Listen in Urdu/.test(js) && !/[ऀ-ॿ]/.test(js.slice(js.indexOf("function urduSayBtnHtml"), js.indexOf("function playHadithUrdu"))));
check("privacy page mentions reading the Quran's Urdu aloud", /Urdu translation of the Quran/.test(fs.readFileSync(path.join(root, "privacy.html"), "utf8")));
console.log(`\n${fail ? "URDU TTS CHECK FAILED" : "ALL URDU TTS CHECKS PASSED"} (${pass}/${pass + fail})`);
process.exitCode = fail ? 1 : 0;
