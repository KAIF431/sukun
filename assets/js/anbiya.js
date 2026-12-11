// Sukun - Anbiya (Stories of the Prophets): the list of prophets, and the reader for one (?p=<id>).
// Each story is its own file (assets/js/stories/<id>.js), loaded only when opened.
(function () {
  "use strict";
  // In the order of the Quran's history. parts = chapters in the story file.
  const LIST = [
    { id: "adam", ar: "آدَم", parts: 9, name: { ro: "Hazrat Adam (AS)", en: "Prophet Adam (AS)", ur: "حضرت آدم علیہ السلام" },
      tag: { ro: "Pehle insaan, aur tauba ka pehla qissa", en: "The first human, and the first story of Tawbah", ur: "پہلے انسان، اور توبہ کا پہلا قصہ" } },
    { id: "idris", ar: "إِدْرِيس", parts: 1, name: { ro: "Hazrat Idris (AS)", en: "Prophet Idris (AS)", ur: "حضرت ادریس علیہ السلام" },
      tag: { ro: "Sachche nabi, jinhein buland maqaam mila", en: "A man of truth, raised to a high place", ur: "سچے نبی، جنہیں بلند مقام ملا" } },
    { id: "nooh", ar: "نُوح", parts: 8, name: { ro: "Hazrat Nooh (AS)", en: "Prophet Nuh (AS)", ur: "حضرت نوح علیہ السلام" },
      tag: { ro: "Saadhe nau sau saal ka sabr, aur badi kashti", en: "950 years of patience, and the great ship", ur: "ساڑھے نو سو سال کا صبر، اور بڑی کشتی" } },
    { id: "hood", ar: "هُود", parts: 5, name: { ro: "Hazrat Hood (AS)", en: "Prophet Hud (AS)", ur: "حضرت ہود علیہ السلام" },
      tag: { ro: "Taaqatwar qaum, aur saat raaton ki aandhi", en: "A mighty nation, and the wind of seven nights", ur: "طاقتور قوم، اور سات راتوں کی آندھی" } },
    { id: "saleh", ar: "صَالِح", parts: 6, name: { ro: "Hazrat Saleh (AS)", en: "Prophet Salih (AS)", ur: "حضرت صالح علیہ السلام" },
      tag: { ro: "Allah ki oontni", en: "The she-camel of Allah", ur: "اللہ کی اونٹنی" } },
    { id: "ibrahim", ar: "إِبْرَاهِيم", parts: 12, name: { ro: "Hazrat Ibrahim (AS)", en: "Prophet Ibrahim (AS)", ur: "حضرت ابراہیم علیہ السلام" },
      tag: { ro: "Allah ke khaleel, aur woh aag jo thandi ho gayi", en: "The friend of Allah, and the fire that turned cool", ur: "اللہ کے خلیل، اور وہ آگ جو ٹھنڈی ہو گئی" } },
    { id: "lut", ar: "لُوط", parts: 6, name: { ro: "Hazrat Lut (AS)", en: "Prophet Lut (AS)", ur: "حضرت لوط علیہ السلام" },
      tag: { ro: "Akele haq par khade rehna", en: "Standing alone for what is right", ur: "اکیلے حق پر کھڑے رہنا" } },
    { id: "ismail", ar: "إِسْمَاعِيل", parts: 7, name: { ro: "Hazrat Ismail (AS)", en: "Prophet Ismail (AS)", ur: "حضرت اسماعیل علیہ السلام" },
      tag: { ro: "Zamzam, zibh-e-azeem, aur Allah ka ghar", en: "Zamzam, the great sacrifice, and the House of Allah", ur: "زمزم، ذبحِ عظیم، اور اللہ کا گھر" } },
    { id: "ishaq", ar: "إِسْحَاق", parts: 4, name: { ro: "Hazrat Ishaq (AS)", en: "Prophet Ishaq (AS)", ur: "حضرت اسحاق علیہ السلام" },
      tag: { ro: "Farishton ke saath aayi khushkhabri", en: "Good news that came with the angels", ur: "فرشتوں کے ساتھ آئی خوشخبری" } },
    { id: "yaqub", ar: "يَعْقُوب", parts: 5, name: { ro: "Hazrat Yaqub (AS)", en: "Prophet Yaqub (AS)", ur: "حضرت یعقوب علیہ السلام" },
      tag: { ro: "Sabr-e-jameel, aur kabhi na umeed na hona", en: "Beautiful patience, and never losing hope", ur: "صبرِ جمیل، اور کبھی ناامید نہ ہونا" } },
    { id: "yusuf", ar: "يُوسُف", parts: 12, name: { ro: "Hazrat Yusuf (AS)", en: "Prophet Yusuf (AS)", ur: "حضرت یوسف علیہ السلام" },
      tag: { ro: "Sab se behtareen qissa: kuen se takht tak", en: "The best of stories: from the well to the throne", ur: "سب سے بہترین قصہ: کنویں سے تخت تک" } },
    { id: "ayyub", ar: "أَيُّوب", parts: 3, name: { ro: "Hazrat Ayyub (AS)", en: "Prophet Ayyub (AS)", ur: "حضرت ایوب علیہ السلام" },
      tag: { ro: "Takleef mein sabr, aur qubool hui dua", en: "Patience in hardship, and a Dua that was answered", ur: "تکلیف میں صبر، اور قبول ہوئی دعا" } },
    { id: "shuaib", ar: "شُعَيْب", parts: 5, name: { ro: "Hazrat Shuaib (AS)", en: "Prophet Shuaib (AS)", ur: "حضرت شعیب علیہ السلام" },
      tag: { ro: "Imaandaar naap tol, aur \"meri taufeeq sirf Allah se\"", en: "Honest measure, and \"my success is only through Allah\"", ur: "ایماندار ناپ تول، اور ”میری توفیق صرف اللہ سے“" } },
    { id: "musa", ar: "مُوسَىٰ", parts: 15, name: { ro: "Hazrat Musa (AS)", en: "Prophet Musa (AS)", ur: "حضرت موسیٰ علیہ السلام" },
      tag: { ro: "Kaleemullah: darya, asa, aur phata hua samandar", en: "Kalimullah: the river, the staff, and the parted sea", ur: "کلیم اللہ: دریا، عصا، اور پھٹا ہوا سمندر" } },
    { id: "harun", ar: "هَارُون", parts: 3, name: { ro: "Hazrat Harun (AS)", en: "Prophet Harun (AS)", ur: "حضرت ہارون علیہ السلام" },
      tag: { ro: "Woh bhai jo Musa (AS) ke saath khade rahe", en: "The brother who stood by Musa (AS)", ur: "وہ بھائی جو موسیٰ علیہ السلام کے ساتھ کھڑے رہے" } },
    { id: "dawud", ar: "دَاوُود", parts: 5, name: { ro: "Hazrat Dawud (AS)", en: "Prophet Dawud (AS)", ur: "حضرت داؤد علیہ السلام" },
      tag: { ro: "Zaboor, narm loha, aur insaaf wala faisla", en: "The Zabur, soft iron, and a fair judge", ur: "زبور، نرم لوہا، اور انصاف والا فیصلہ" } },
    { id: "sulaiman", ar: "سُلَيْمَان", parts: 6, name: { ro: "Hazrat Sulaiman (AS)", en: "Prophet Sulaiman (AS)", ur: "حضرت سلیمان علیہ السلام" },
      tag: { ro: "Cheenti, hudhud, aur shukr guzaar baadshah", en: "The ant, the hoopoe, and a grateful king", ur: "چیونٹی، ہدہد، اور شکر گزار بادشاہ" } },
    { id: "ilyas", ar: "إِلْيَاس", parts: 2, name: { ro: "Hazrat Ilyas (AS)", en: "Prophet Ilyas (AS)", ur: "حضرت الیاس علیہ السلام" },
      tag: { ro: "Qaum ko Baal se Allah ki taraf bulaya", en: "He called his people back from Ba'l", ur: "قوم کو بعل سے اللہ کی طرف بلایا" } },
    { id: "alyasa", ar: "اليَسَع · ذُو الكِفْل", parts: 1, name: { ro: "Hazrat Al-Yasa aur Dhul-Kifl (AS)", en: "Al-Yasa and Dhul-Kifl (AS)", ur: "حضرت الیسع اور ذوالکفل علیہما السلام" },
      tag: { ro: "Sabr wale, nek, aur behtareen logon mein", en: "Patient, righteous, and among the best", ur: "صبر والے، نیک، اور بہترین لوگوں میں" } },
    { id: "yunus", ar: "يُونُس", parts: 4, name: { ro: "Hazrat Yunus (AS)", en: "Prophet Yunus (AS)", ur: "حضرت یونس علیہ السلام" },
      tag: { ro: "Machhli ke pet se pukaar", en: "The call from inside the fish", ur: "مچھلی کے پیٹ سے پکار" } },
    { id: "zakariya", ar: "زَكَرِيَّا · يَحْيَىٰ", parts: 4, name: { ro: "Hazrat Zakariya aur Yahya (AS)", en: "Zakariya and Yahya (AS)", ur: "حضرت زکریا اور یحییٰ علیہما السلام" },
      tag: { ro: "Chupke se dua, aur beta Yahya", en: "A quiet prayer, and a son named Yahya", ur: "چپکے سے دعا، اور بیٹا یحییٰ" } },
    { id: "isa", ar: "عِيسَىٰ", parts: 8, name: { ro: "Hazrat Isa (AS)", en: "Prophet Isa (AS)", ur: "حضرت عیسیٰ علیہ السلام" },
      tag: { ro: "Ibn Maryam, nishaani aur rehmat", en: "Son of Maryam, a sign and a mercy", ur: "ابن مریم، نشانی اور رحمت" } },
    { id: "muhammad", ar: "مُحَمَّد ﷺ", parts: 11, name: { ro: "Huzoor Nabi-e-Kareem ﷺ", en: "Prophet Muhammad ﷺ", ur: "حضور نبی کریم ﷺ" },
      tag: { ro: "Aakhri Nabi, saare jahanon ke liye rehmat", en: "The last Prophet, a mercy to the worlds", ur: "آخری نبی، سارے جہانوں کے لیے رحمت" } }
  ];
  const UI = {
    ro: { title: "Anbiya ke Qisse", sub: "Quran aur Sahih Hadith se, har line ke hawale ke saath. Tilawat aur awaaz ke saath.", parts: "hisse", read: "Padhiye", cont: "Jaari rakhiye", done: "Padh liya", all: "Sab Anbiya", next: "Agla qissa", more: "Quran mein jin Anbiya ke naam aaye hain, un sab ke qisse yahan hain. Sahaba ke qisse bhi padhiye." },
    en: { title: "Stories of the Prophets", sub: "From the Quran and Sahih Hadith, with the reference under every line. With recitation and audio.", parts: "parts", read: "Read", cont: "Continue", done: "Finished", all: "All Prophets", next: "Next story", more: "Every prophet named in the Quran has a story here. Read the stories of the Sahaba too." },
    ur: { title: "انبیاء کے قصے", sub: "قرآن اور صحیح حدیث سے، ہر سطر کے حوالے کے ساتھ۔ تلاوت اور آواز کے ساتھ۔", parts: "حصے", read: "پڑھیے", cont: "جاری رکھیے", done: "پڑھ لیا", all: "سب انبیاء", next: "اگلا قصہ", more: "قرآن میں جن انبیاء کے نام آئے ہیں، ان سب کے قصے یہاں ہیں۔ صحابہ کے قصے بھی پڑھیے۔" }
  };
  const LANG_KEY = "sukun_story_lang_v1";
  const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lang = () => { const l = read(LANG_KEY, "ro"); return UI[l] ? l : "ro"; };

  const id = new URLSearchParams(location.search).get("p");
  const idx = LIST.findIndex(x => x.id === id);
  const indexEl = document.getElementById("anbiyaIndex"), app = document.getElementById("storyApp");

  if (idx < 0) {
    renderIndex();
    indexEl.addEventListener("click", e => {
      const b = e.target.closest("[data-lang]");
      if (!b) return;
      try { localStorage.setItem(LANG_KEY, b.dataset.lang); } catch (err) {}
      renderIndex();
    });
    return;
  }

  // ---------- one story ----------
  const item = LIST[idx];
  indexEl.hidden = true; app.hidden = false;
  document.title = item.name.en + ": Stories of the Prophets — Sukun";
  const back = document.getElementById("anbiyaBack");
  const setBack = () => { const l = lang(); back.textContent = (l === "ur" ? "→ " : "← ") + UI[l].all; back.dir = l === "ur" ? "rtl" : "ltr"; };
  setBack();
  app.addEventListener("click", e => { if (e.target.closest("[data-lang]")) setTimeout(setBack, 0); });
  const s = document.createElement("script");
  s.src = "assets/js/stories/" + item.id + ".js?v=2";
  s.onload = () => {
    const nx = LIST[idx + 1];
    if (window.SukunStory && nx) window.SukunStory.next = { href: "anbiya.html?p=" + nx.id, name: nx.name, label: { ro: UI.ro.next, en: UI.en.next, ur: UI.ur.next } };
    const r = document.createElement("script"); r.src = "assets/js/story.js?v=3"; document.body.appendChild(r);
  };
  document.body.appendChild(s);

  // ---------- the list ----------
  function renderIndex() {
    const l = lang(), u = UI[l], rtl = l === "ur";
    document.getElementById("anbiyaTitle").textContent = u.title;
    document.getElementById("anbiyaSub").textContent = u.sub;
    ["anbiyaTitle", "anbiyaSub"].forEach(i => { const el = document.getElementById(i); el.dir = rtl ? "rtl" : "ltr"; el.lang = rtl ? "ur" : "en"; });
    indexEl.classList.toggle("is-ur", rtl);
    indexEl.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    document.getElementById("anbiyaList").innerHTML = LIST.map((x, i) => {
      const pos = parseInt(read("sukun_story_pos_" + x.id + "_v1", "0"), 10) || 0;
      const state = pos >= x.parts ? u.done : pos > 0 ? u.cont : u.read;
      return `<a class="an-card${pos >= x.parts ? " is-done" : ""}" href="anbiya.html?p=${x.id}" dir="${rtl ? "rtl" : "ltr"}">
        <span class="an-num">${i + 1}</span>
        <span class="an-body"><span class="an-name"${rtl ? ' lang="ur"' : ""}>${esc(x.name[l])}</span>
          <span class="an-tag"${rtl ? ' lang="ur"' : ""}>${esc(x.tag[l])}</span>
          <span class="an-meta">${x.parts} ${esc(u.parts)} · <b>${esc(state)}</b></span></span>
        <span class="an-ar" lang="ar" dir="rtl">${x.ar}</span></a>`;
    }).join("");
    const more = document.getElementById("anbiyaMore"); more.textContent = u.more; more.dir = rtl ? "rtl" : "ltr";
  }
})();
