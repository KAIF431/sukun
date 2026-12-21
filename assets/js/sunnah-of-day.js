/* ==========================================================================
   SUKUN — Sunnah of the day (home page, under Hadith of the Day).
   One small Sunnah per local day. Each line only describes what the Hadith named under it
   says (checked on sunnah.com); the link opens the full Hadith.
   ========================================================================== */
(function () {
  "use strict";
  const box = document.getElementById("sotdCard");
  if (!box) return;
  const S = [
    { en: "Say Bismillah, and eat with your right hand from what is in front of you.", ro: "Bismillah padh kar, daayen haath se, apne saamne se khaaiye.", ur: "بسم اللہ پڑھ کر، دائیں ہاتھ سے، اپنے سامنے سے کھائیے۔", ref: "Sahih al-Bukhari 5376", id: "bukhari:5376" },
    { en: "Drink in three breaths, as the Prophet ﷺ did.", ro: "Paani teen saans mein piyiye, jaise Nabi ﷺ peete the.", ur: "پانی تین سانس میں پیجیے، جیسے نبی ﷺ پیتے تھے۔", ref: "Sahih Muslim 2028a", id: "muslim:2028a" },
    { en: "Mention Allah when you enter your home and when you eat: Shaitan finds no place to stay or eat.", ro: "Ghar mein daakhil hote waqt aur khaane par Allah ka naam lijiye, Shaitan ko na rehne ki jagah milti hai na khaana.", ur: "گھر میں داخل ہوتے وقت اور کھانے پر اللہ کا نام لیجیے، شیطان کو نہ رہنے کی جگہ ملتی ہے نہ کھانا۔", ref: "Sahih Muslim 2018", id: "muslim:2018" },
    { en: "Use the miswak. The Prophet ﷺ would have ordered it for every prayer, had it not been hard for his Ummah.", ro: "Miswak kijiye. Nabi ﷺ ne farmaya ke agar Ummat par mushkil na hota to har namaz ke liye iska hukm deta.", ur: "مسواک کیجیے۔ نبی ﷺ نے فرمایا کہ اگر امت پر مشکل نہ ہوتا تو ہر نماز کے لیے اس کا حکم دیتا۔", ref: "Sahih al-Bukhari 887", id: "bukhari:887" },
    { en: "Feed people, and greet with Salaam those you know and those you do not know.", ro: "Logon ko khaana khilaiye, aur jaan pehchaan wale aur anjaan, sab ko Salaam kijiye.", ur: "لوگوں کو کھانا کھلائیے، اور جان پہچان والے اور انجان، سب کو سلام کیجیے۔", ref: "Sahih al-Bukhari 12", id: "bukhari:12" },
    { en: "Start with the right: shoes, combing your hair, washing, and everything else.", ro: "Har kaam daayen se shuru kijiye: joote pehenna, kanghi, wuzu aur ghusl.", ur: "ہر کام دائیں سے شروع کیجیے: جوتے پہننا، کنگھی، وضو اور غسل۔", ref: "Sahih al-Bukhari 168", id: "bukhari:168" },
    { en: "Before sleeping, make wudu as for prayer and lie on your right side.", ro: "Sone se pehle namaz jaisa wuzu kijiye aur daayen karwat par letiye.", ur: "سونے سے پہلے نماز جیسا وضو کیجیے اور دائیں کروٹ پر لیٹیے۔", ref: "Sahih al-Bukhari 247", id: "bukhari:247" },
    { en: "When you sneeze, say Alhamdulillah; whoever hears it says Yarhamukallah.", ro: "Chheenk aaye to Alhamdulillah kahiye; sunne wala Yarhamukallah kahe.", ur: "چھینک آئے تو الحمدللہ کہیے؛ سننے والا یرحمک اللہ کہے۔", ref: "Sahih al-Bukhari 6224", id: "bukhari:6224" },
    { en: "Visit someone who is sick: the visitor is in the fruit garden of Paradise until he returns.", ro: "Kisi beemar ki iyadat kijiye: iyadat karne wala wapas aane tak jannat ke baagh mein hota hai.", ur: "کسی بیمار کی عیادت کیجیے: عیادت کرنے والا واپس آنے تک جنت کے باغ میں ہوتا ہے۔", ref: "Sahih Muslim 2568a", id: "muslim:2568a" },
    { en: "Remove something harmful from the path. A man was forgiven for moving a thorny branch out of the way.", ro: "Raaste se takleef wali cheez hata dijiye. Ek aadmi ko kaanton wali tehni hatane par maaf kar diya gaya.", ur: "راستے سے تکلیف والی چیز ہٹا دیجیے۔ ایک آدمی کو کانٹوں والی ٹہنی ہٹانے پر معاف کر دیا گیا۔", ref: "Sahih al-Bukhari 652", id: "bukhari:652" },
    { en: "Pray the two Sunnah rak'ahs before Fajr: they are better than this world and all it contains.", ro: "Fajr se pehle ki do Sunnat padhiye: yeh duniya aur jo kuch us mein hai us se behtar hain.", ur: "فجر سے پہلے کی دو سنتیں پڑھیے: یہ دنیا اور جو کچھ اس میں ہے اس سے بہتر ہیں۔", ref: "Sahih Muslim 725a", id: "muslim:725a" },
    { en: "Lick your fingers and clean the plate after eating: you do not know where the blessing lies.", ro: "Khaane ke baad ungliyan aur bartan saaf kijiye: aap nahi jaante barakat kis hisse mein hai.", ur: "کھانے کے بعد انگلیاں اور برتن صاف کیجیے: آپ نہیں جانتے برکت کس حصے میں ہے۔", ref: "Sahih Muslim 2033a", id: "muslim:2033a" },
    { en: "Accept gifts, and give something in return.", ro: "Tohfa qubool kijiye, aur badle mein kuch dijiye.", ur: "تحفہ قبول کیجیے، اور بدلے میں کچھ دیجیے۔", ref: "Sahih al-Bukhari 2585", id: "bukhari:2585" },
    { en: "Be good to your neighbours: Jibreel kept advising the Prophet ﷺ about them.", ro: "Padosiyon se achha sulook kijiye: Jibreel (AS) baar baar Nabi ﷺ ko inki naseehat karte rahe.", ur: "پڑوسیوں سے اچھا سلوک کیجیے: جبریل علیہ السلام بار بار نبی ﷺ کو ان کی نصیحت کرتے رہے۔", ref: "Sahih al-Bukhari 6014", id: "bukhari:6014" },
    { en: "Be gentle. Allah is gentle and loves gentleness.", ro: "Narmi se pesh aaiye. Allah narm hai aur narmi ko pasand karta hai.", ur: "نرمی سے پیش آئیے۔ اللہ نرم ہے اور نرمی کو پسند کرتا ہے۔", ref: "Sahih Muslim 2593", id: "muslim:2593" },
    { en: "Say SubhanAllahi wa bihamdihi one hundred times today.", ro: "Aaj sau (100) baar SubhanAllahi wa bihamdihi kahiye.", ur: "آج سو بار سبحان اللہ وبحمدہ کہیے۔", ref: "Sahih al-Bukhari 6405", id: "bukhari:6405" },
    { en: "When you hear the Adhan, repeat what the Mu'adhdhin says.", ro: "Azaan sunein to jo Moazzin kehta hai wahi dohraaiye.", ur: "اذان سنیں تو جو مؤذن کہتا ہے وہی دہرائیے۔", ref: "Sahih al-Bukhari 611", id: "bukhari:611" },
    { en: "Sit down to drink water.", ro: "Paani baith kar piyiye.", ur: "پانی بیٹھ کر پیجیے۔", ref: "Sahih Muslim 2024", id: "muslim:2024" },
    { en: "Pray two rak'ahs of Duha in the morning: they count as charity for every joint of your body.", ro: "Subah Chasht (Duha) ki do rakat padhiye: yeh jism ke har jod ki taraf se sadqa ban jaati hain.", ur: "صبح چاشت کی دو رکعت پڑھیے: یہ جسم کے ہر جوڑ کی طرف سے صدقہ بن جاتی ہیں۔", ref: "Sahih Muslim 720", id: "muslim:720" },
    { en: "Pray two rak'ahs when you enter the masjid, before you sit.", ro: "Masjid mein daakhil hon to baithne se pehle do rakat padhiye.", ur: "مسجد میں داخل ہوں تو بیٹھنے سے پہلے دو رکعت پڑھیے۔", ref: "Sahih al-Bukhari 444", id: "bukhari:444" },
    { en: "Cover your mouth with your hand when you yawn.", ro: "Jamaai aaye to munh par haath rakhiye.", ur: "جمائی آئے تو منہ پر ہاتھ رکھیے۔", ref: "Sahih Muslim 2995", id: "muslim:2995" },
    { en: "Honour your guest, and speak good or stay silent.", ro: "Mehmaan ki izzat kijiye, aur achhi baat kahiye ya khamosh rahiye.", ur: "مہمان کی عزت کیجیے، اور اچھی بات کہیے یا خاموش رہیے۔", ref: "Sahih al-Bukhari 6018", id: "bukhari:6018" },
    { en: "Dust off your bed before lying down, then say the bedtime Dua.", ro: "Letne se pehle bistar jhaad lijiye, phir sone ki Dua padhiye.", ur: "لیٹنے سے پہلے بستر جھاڑ لیجیے، پھر سونے کی دعا پڑھیے۔", ref: "Sahih al-Bukhari 6320", id: "bukhari:6320" },
    { en: "Before entering the toilet, seek Allah's refuge: Allahumma inni a'udhu bika minal khubuthi wal khaba'ith.", ro: "Bait-ul-khala jaane se pehle padhiye: Allahumma inni a'udhu bika minal khubuthi wal khaba'ith.", ur: "بیت الخلاء جانے سے پہلے پڑھیے: اللھم انی اعوذ بک من الخبث والخبائث۔", ref: "Sahih al-Bukhari 142", id: "bukhari:142" },
    { en: "Do not look down on any good deed, even meeting your brother with a cheerful face.", ro: "Kisi neki ko chhota na samjhiye, chaahe apne bhai se khile chehre se milna hi kyun na ho.", ur: "کسی نیکی کو چھوٹا نہ سمجھیے، چاہے اپنے بھائی سے کھلے چہرے سے ملنا ہی کیوں نہ ہو۔", ref: "Sahih Muslim 2626", id: "muslim:2626" },
    { en: "Spend in Allah's way today: an angel prays that Allah replaces what the giver spends.", ro: "Aaj Allah ki raah mein kuch kharch kijiye: farishta dua karta hai ke Allah kharch karne wale ko badla de.", ur: "آج اللہ کی راہ میں کچھ خرچ کیجیے: فرشتہ دعا کرتا ہے کہ اللہ خرچ کرنے والے کو بدلہ دے۔", ref: "Sahih al-Bukhari 1442", id: "bukhari:1442" },
    { en: "Give sadaqah. If you have nothing, work and give, help someone in need, do good and hold back from harm.", ro: "Sadqa dijiye. Kuch na ho to mehnat kar ke dijiye, zaroorat mand ki madad kijiye, neki kijiye aur buraai se rukiye.", ur: "صدقہ دیجیے۔ کچھ نہ ہو تو محنت کر کے دیجیے، ضرورت مند کی مدد کیجیے، نیکی کیجیے اور برائی سے رکیے۔", ref: "Sahih al-Bukhari 6022", id: "bukhari:6022" },
    { en: "Ease someone's difficulty: Allah will ease yours on the Day of Resurrection.", ro: "Kisi ki mushkil aasaan kijiye: Allah Qayamat ke din aap ki mushkil aasaan karega.", ur: "کسی کی مشکل آسان کیجیے: اللہ قیامت کے دن آپ کی مشکل آسان کرے گا۔", ref: "Sahih Muslim 2699a", id: "muslim:2699a" }
  ];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const saw = t => esc(t).replace(/ﷺ/g, '<span class="sotd-saw">ﷺ</span>'); // the Latin font has no ﷺ glyph
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  const s = S[((day % S.length) + S.length) % S.length];
  box.innerHTML = `
    <span class="sotd-kicker">Sunnah of the day</span>
    <p class="sotd-en">${saw(s.en)}</p>
    <p class="sotd-ro">${saw(s.ro)}</p>
    <p class="sotd-ur" lang="ur" dir="rtl" hidden>${esc(s.ur)}</p>
    <div class="sotd-foot"><a class="sotd-ref" href="https://sunnah.com/${esc(s.id)}" target="_blank" rel="noopener">${esc(s.ref)} · Sahih</a>
    <button type="button" class="sotd-say tts-ur" aria-label="Listen in Urdu"><svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg><span>Listen in Urdu</span></button></div>`;
  box.hidden = false;
  const btn = box.querySelector(".sotd-say");
  btn.addEventListener("click", () => {
    if (typeof window.speakInVoice === "function") {
      if (!window.speakInVoice(s.ur, "ur", btn) && typeof window.showToast === "function") window.showToast("Your device has no Urdu voice, so the Urdu cannot be read aloud here.");
    }
  });
  window.SukunSunnahOfDay = S;

  // Stories of the Prophets: a small card under the Sunnah, with "continue" if a story is half read.
  // [id, name, parts]: must match LIST in assets/js/anbiya.js (tests/story_verification.js checks).
  const ANBIYA = [["adam", "Hazrat Adam (AS)", 9], ["idris", "Hazrat Idris (AS)", 9], ["nooh", "Hazrat Nooh (AS)", 9], ["hood", "Hazrat Hood (AS)", 9],
    ["saleh", "Hazrat Saleh (AS)", 6], ["ibrahim", "Hazrat Ibrahim (AS)", 12], ["lut", "Hazrat Lut (AS)", 9],
    ["ismail", "Hazrat Ismail (AS)", 10], ["ishaq", "Hazrat Ishaq (AS)", 9], ["yaqub", "Hazrat Yaqub (AS)", 5],
    ["yusuf", "Hazrat Yusuf (AS)", 12], ["ayyub", "Hazrat Ayyub (AS)", 3], ["shuaib", "Hazrat Shuaib (AS)", 5],
    ["musa", "Hazrat Musa (AS)", 15], ["harun", "Hazrat Harun (AS)", 3],
    ["dawud", "Hazrat Dawud (AS)", 5], ["sulaiman", "Hazrat Sulaiman (AS)", 6],
    ["ilyas", "Hazrat Ilyas (AS)", 2], ["alyasa", "Hazrat Al-Yasa aur Dhul-Kifl (AS)", 1], ["yunus", "Hazrat Yunus (AS)", 4],
    ["zakariya", "Hazrat Zakariya aur Yahya (AS)", 4], ["isa", "Hazrat Isa (AS)", 8],
    ["muhammad", "Huzoor Nabi-e-Kareem ﷺ", 11]];
  window.SukunAnbiyaHome = ANBIYA;
  const an = document.getElementById("anbiyaHome");
  if (an) {
    const pos = id => { try { return parseInt(localStorage.getItem("sukun_story_pos_" + id + "_v1") || "0", 10) || 0; } catch (e) { return 0; } };
    const open = ANBIYA.find(x => pos(x[0]) > 0 && pos(x[0]) < x[2]);
    an.innerHTML = `
      <span class="sotd-kicker">Stories of the Prophets</span>
      <p class="sotd-en">Stories of the Prophets, from Hazrat Adam (AS) onwards: ${ANBIYA.length} so far.</p>
      <p class="sotd-ro">From the Quran and Sahih Hadith, with the reference under every line. In Roman Urdu, English and Urdu, with recitation and audio.</p>
      <div class="sotd-foot">${open
        ? `<a class="sotd-ref" href="anbiya.html?p=${open[0]}">Continue: ${esc(open[1])}, part ${Math.min(pos(open[0]) + 1, open[2])} / ${open[2]} →</a><a class="sotd-ref" href="anbiya.html">All stories</a>`
        : `<a class="sotd-ref" href="anbiya.html">Read the stories →</a>`}</div>`;
    an.hidden = false;
  }
})();
