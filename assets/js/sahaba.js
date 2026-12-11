// Sukun - Stories of the Sahaba: the list of Companions, and the reader for one (?p=<id>).
// Each story is its own file (assets/js/sahaba/<id>.js), loaded only when opened. Same reader as Anbiya.
(function () {
  "use strict";
  // parts = chapters in the story file.
  const LIST = [
    { id: "abubakr", ar: "أَبُو بَكْر", parts: 4, name: { ro: "Hazrat Abu Bakr Siddiq (RA)", en: "Abu Bakr As-Siddiq (RA)", ur: "حضرت ابوبکر صدیق رضی اللہ عنہ" },
      tag: { ro: "Jinhon ne kaha: \"Aap sachche hain\"", en: "The one who said: \"He speaks the truth\"", ur: "جنہوں نے کہا: ”آپ سچے ہیں“" } },
    { id: "umar", ar: "عُمَر", parts: 4, name: { ro: "Hazrat Umar Farooq (RA)", en: "Umar bin Al-Khattab (RA)", ur: "حضرت عمر فاروق رضی اللہ عنہ" },
      tag: { ro: "Ilm, deen, aur woh raasta jis se shaitan bhaage", en: "Knowledge, religion, and a road Shaytan avoids", ur: "علم، دین، اور وہ راستہ جس سے شیطان بھاگے" } },
    { id: "usman", ar: "عُثْمَان", parts: 2, name: { ro: "Hazrat Usman Ghani (RA)", en: "Uthman bin Affan (RA)", ur: "حضرت عثمان غنی رضی اللہ عنہ" },
      tag: { ro: "Jinka haath Nabi ﷺ ne apna haath kaha", en: "The hand the Prophet ﷺ called his own", ur: "جن کا ہاتھ نبی ﷺ نے اپنا ہاتھ کہا" } },
    { id: "ali", ar: "عَلِيّ", parts: 4, name: { ro: "Hazrat Ali Murtaza (RA)", en: "'Ali bin Abi Talib (RA)", ur: "حضرت علی مرتضیٰ رضی اللہ عنہ" },
      tag: { ro: "Khaibar ka jhanda, aur \"Abu Turab\"", en: "The flag of Khaybar, and \"Abu Turab\"", ur: "خیبر کا جھنڈا، اور ”ابو تراب“" } },
    { id: "hamza", ar: "حَمْزَة", parts: 3, name: { ro: "Hazrat Hamza (RA)", en: "Hamza bin 'Abdul Muttalib (RA)", ur: "حضرت حمزہ رضی اللہ عنہ" },
      tag: { ro: "Nabi ﷺ ke chacha, Uhud ke shaheed", en: "The uncle of the Prophet ﷺ, martyred at Uhud", ur: "نبی ﷺ کے چچا، احد کے شہید" } },
    { id: "bilal", ar: "بِلَال", parts: 2, name: { ro: "Hazrat Bilal (RA)", en: "Bilal bin Rabah (RA)", ur: "حضرت بلال رضی اللہ عنہ" },
      tag: { ro: "Jinke qadmon ki aawaaz jannat mein suni gayi", en: "Whose footsteps were heard in Paradise", ur: "جن کے قدموں کی آواز جنت میں سنی گئی" } },
    { id: "khadijah", ar: "خَدِيجَة", parts: 3, name: { ro: "Hazrat Khadijah (RA)", en: "Khadijah bint Khuwaylid (RA)", ur: "حضرت خدیجہ رضی اللہ عنہا" },
      tag: { ro: "Jinhein Rabb ne salaam bheja", en: "Salaam to her from her Lord", ur: "جنہیں رب نے سلام بھیجا" } },
    { id: "aishah", ar: "عَائِشَة", parts: 2, name: { ro: "Hazrat Aishah Siddiqah (RA)", en: "'Aishah bint Abi Bakr (RA)", ur: "حضرت عائشہ صدیقہ رضی اللہ عنہا" },
      tag: { ro: "Jinhein Jibreel ne salaam kaha", en: "Jibreel sent her salaam", ur: "جنہیں جبریل نے سلام کہا" } },
    { id: "fatimah", ar: "فَاطِمَة", parts: 2, name: { ro: "Hazrat Fatimah Zahra (RA)", en: "Fatimah bint Muhammad (RA)", ur: "حضرت فاطمہ زہرا رضی اللہ عنہا" },
      tag: { ro: "\"Mere jism ka tukda\"", en: "\"A part of me\"", ur: "”میرے جسم کا ٹکڑا“" } },
    { id: "abuhurairah", ar: "أَبُو هُرَيْرَة", parts: 2, name: { ro: "Hazrat Abu Hurairah (RA)", en: "Abu Hurairah (RA)", ur: "حضرت ابوہریرہ رضی اللہ عنہ" },
      tag: { ro: "Jo phir koi Hadith na bhoole", en: "He never forgot a hadith", ur: "جو پھر کوئی حدیث نہ بھولے" } },
    { id: "ibnabbas", ar: "ابْن عَبَّاس", parts: 2, name: { ro: "Hazrat Abdullah ibn Abbas (RA)", en: "'Abdullah ibn 'Abbas (RA)", ur: "حضرت عبداللہ بن عباس رضی اللہ عنہما" },
      tag: { ro: "Jinke ilm ki dua Nabi ﷺ ne ki", en: "The Prophet ﷺ prayed for his knowledge", ur: "جن کے علم کی دعا نبی ﷺ نے کی" } },
    { id: "khalid", ar: "خَالِد", parts: 1, name: { ro: "Hazrat Khalid bin Waleed (RA)", en: "Khalid bin al-Walid (RA)", ur: "حضرت خالد بن ولید رضی اللہ عنہ" },
      tag: { ro: "\"Allah ki talwaaron mein se ek talwaar\"", en: "\"A sword from the swords of Allah\"", ur: "”اللہ کی تلواروں میں سے ایک تلوار“" } }
  ];
  const UI = {
    ro: { title: "Sahaba ke Qisse", sub: "Sahih Bukhari aur Quran se, har line ke hawale ke saath. Awaaz ke saath.", parts: "hisse", read: "Padhiye", cont: "Jaari rakhiye", done: "Padh liya", all: "Sab Sahaba", next: "Agla qissa", more: "Aur Sahaba ke qisse jald aa rahe hain, in sha Allah." },
    en: { title: "Stories of the Sahaba", sub: "From Sahih al-Bukhari and the Quran, with the reference under every line. With audio.", parts: "parts", read: "Read", cont: "Continue", done: "Finished", all: "All Sahaba", next: "Next story", more: "More stories of the Sahaba are on the way, in sha Allah." },
    ur: { title: "صحابہ کے قصے", sub: "صحیح بخاری اور قرآن سے، ہر سطر کے حوالے کے ساتھ۔ آواز کے ساتھ۔", parts: "حصے", read: "پڑھیے", cont: "جاری رکھیے", done: "پڑھ لیا", all: "سب صحابہ", next: "اگلا قصہ", more: "مزید صحابہ کے قصے جلد آ رہے ہیں، ان شاء اللہ۔" }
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
  document.title = item.name.en + ": Stories of the Sahaba — Sukun";
  const back = document.getElementById("anbiyaBack");
  const setBack = () => { const l = lang(); back.textContent = (l === "ur" ? "→ " : "← ") + UI[l].all; back.dir = l === "ur" ? "rtl" : "ltr"; };
  setBack();
  app.addEventListener("click", e => { if (e.target.closest("[data-lang]")) setTimeout(setBack, 0); });
  const s = document.createElement("script");
  s.src = "assets/js/sahaba/" + item.id + ".js?v=3";
  s.onload = () => {
    const nx = LIST[idx + 1];
    if (window.SukunStory && nx) window.SukunStory.next = { href: "sahaba.html?p=" + nx.id, name: nx.name, label: { ro: UI.ro.next, en: UI.en.next, ur: UI.ur.next } };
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
      return `<a class="an-card${pos >= x.parts ? " is-done" : ""}" href="sahaba.html?p=${x.id}" dir="${rtl ? "rtl" : "ltr"}">
        <span class="an-num">${i + 1}</span>
        <span class="an-body"><span class="an-name"${rtl ? ' lang="ur"' : ""}>${esc(x.name[l])}</span>
          <span class="an-tag"${rtl ? ' lang="ur"' : ""}>${esc(x.tag[l])}</span>
          <span class="an-meta">${x.parts} ${esc(u.parts)} · <b>${esc(state)}</b></span></span>
        <span class="an-ar" lang="ar" dir="rtl">${x.ar}</span></a>`;
    }).join("");
    const more = document.getElementById("anbiyaMore"); more.textContent = u.more; more.dir = rtl ? "rtl" : "ltr";
  }
})();
