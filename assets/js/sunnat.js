// Sukun - Masnoon Amal: Sunnahs of daily life, each with its Sahih Hadith (?p=<id>).
// Each story is its own file (assets/js/sunnat/<id>.js), loaded only when opened. Same reader as Anbiya.
(function () {
  "use strict";
  // parts = chapters in the story file.
  const LIST = [
    { id: "jaagna", ar: "الاسْتِيقَاظ", parts: 1, name: { ro: "Subah Jaagna", en: "Waking Up", ur: "صبح جاگنا" },
      tag: { ro: "Allah ki hamd jis ne phir zindagi di", en: "Praise Allah who gave life again", ur: "اللہ کی حمد جس نے پھر زندگی دی" } },
    { id: "bathroom", ar: "الخَلَاء", parts: 2, name: { ro: "Bait-ul-Khala", en: "The Washroom", ur: "بیت الخلاء" },
      tag: { ro: "Darwaaze par dua, aur baayaan haath", en: "A dua at the door, and the left hand", ur: "دروازے پر دعا، اور بایاں ہاتھ" } },
    { id: "wuzu", ar: "الوُضُوء", parts: 1, name: { ro: "Wuzu", en: "Wudu", ur: "وضو" },
      tag: { ro: "Pehle haath dhoo, aur naak saaf karo", en: "Wash the hands first, and clean the nose", ur: "پہلے ہاتھ دھوؤ، اور ناک صاف کرو" } },
    { id: "safai", ar: "السِّوَاك", parts: 2, name: { ro: "Miswak aur Daahini Taraf", en: "Miswak and the Right Side", ur: "مسواک اور داہنی طرف" },
      tag: { ro: "Chhoti aadatein jo Nabi ﷺ ko pasand theen", en: "Small habits the Prophet ﷺ loved", ur: "چھوٹی عادتیں جو نبی ﷺ کو پسند تھیں" } },
    { id: "libaas", ar: "اللِّبَاس", parts: 1, name: { ro: "Joote aur Kapde", en: "Shoes and Clothes", ur: "جوتے اور کپڑے" },
      tag: { ro: "Pehente waqt daahina, utaarte waqt baayaan", en: "Right first on, left first off", ur: "پہنتے وقت داہنا، اتارتے وقت بایاں" } },
    { id: "nikalna", ar: "الخُرُوج", parts: 1, name: { ro: "Ghar se Nikalna", en: "Leaving Home", ur: "گھر سے نکلنا" },
      tag: { ro: "Bismillah, tawakkul, aur hifaazat", en: "Bismillah, tawakkul, and protection", ur: "بسم اللہ، توکل، اور حفاظت" } },
    { id: "masjid", ar: "المَسْجِد", parts: 1, name: { ro: "Masjid mein Daakhil Hona", en: "Entering the Masjid", ur: "مسجد میں داخل ہونا" },
      tag: { ro: "Baithne se pehle do rakat", en: "Two rak'ahs before sitting", ur: "بیٹھنے سے پہلے دو رکعت" } },
    { id: "khana", ar: "الطَّعَام", parts: 2, name: { ro: "Khaane ki Sunnatein", en: "Sunnahs of Eating", ur: "کھانے کی سنتیں" },
      tag: { ro: "Bismillah, daahina haath, aur shukr", en: "Bismillah, the right hand, and thanks", ur: "بسم اللہ، داہنا ہاتھ، اور شکر" } },
    { id: "salaam", ar: "السَّلَام", parts: 2, name: { ro: "Salaam aur Chheenk", en: "Salaam and Sneezing", ur: "سلام اور چھینک" },
      tag: { ro: "Sab ko salaam, aur chheenk ka jawaab", en: "Greet everyone, and answer a sneeze", ur: "سب کو سلام، اور چھینک کا جواب" } },
    { id: "majlis", ar: "المَجْلِس", parts: 1, name: { ro: "Majlis ke Aadaab", en: "Sitting Together", ur: "مجلس کے آداب" },
      tag: { ro: "Raaste ka haq", en: "The right of the road", ur: "راستے کا حق" } },
    { id: "ghar", ar: "البَيْت", parts: 1, name: { ro: "Ghar mein Aana", en: "Coming Home", ur: "گھر میں آنا" },
      tag: { ro: "Ghar walon ko salaam", en: "Give salaam to your family", ur: "گھر والوں کو سلام" } },
    { id: "raat", ar: "اللَّيْل", parts: 1, name: { ro: "Raat Hone Par", en: "When Night Falls", ur: "رات ہونے پر" },
      tag: { ro: "Darwaaza, chiraagh aur bartan, Bismillah ke saath", en: "Doors, lamps and vessels, with Bismillah", ur: "دروازہ، چراغ اور برتن، بسم اللہ کے ساتھ" } },
    { id: "sona", ar: "النَّوْم", parts: 2, name: { ro: "Sone ki Sunnatein", en: "Sunnahs of Sleep", ur: "سونے کی سنتیں" },
      tag: { ro: "Bistar jhaado, wuzu karo, daahini karwat", en: "Dust the bed, make wudu, lie on the right", ur: "بستر جھاڑو، وضو کرو، داہنی کروٹ" } }
  ];
  const UI = {
    ro: { title: "Masnoon Amal", sub: "Subah se raat tak ki Sunnatein, har ek Sahih Bukhari ke hawale ke saath. Awaaz ke saath.", parts: "hisse", read: "Padhiye", cont: "Jaari rakhiye", done: "Padh liya", all: "Sab Sunnatein", next: "Agli Sunnat", more: "Aur Sunnatein jald aa rahi hain, in sha Allah. Duaon ke liye Daily Routine dekhiye." },
    en: { title: "Sunnahs of Daily Life", sub: "Sunnahs from morning to night, each with its reference in Sahih al-Bukhari. With audio.", parts: "parts", read: "Read", cont: "Continue", done: "Finished", all: "All Sunnahs", next: "Next Sunnah", more: "More Sunnahs are coming soon, in sha Allah. For the Duas, see the Daily Routine." },
    ur: { title: "مسنون اعمال", sub: "صبح سے رات تک کی سنتیں، ہر ایک صحیح بخاری کے حوالے کے ساتھ۔ آواز کے ساتھ۔", parts: "حصے", read: "پڑھیے", cont: "جاری رکھیے", done: "پڑھ لیا", all: "سب سنتیں", next: "اگلی سنت", more: "مزید سنتیں جلد آ رہی ہیں، ان شاء اللہ۔ دعاؤں کے لیے ڈیلی روٹین دیکھیے۔" }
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
  document.title = item.name.en + ": Masnoon Amal — Sukun";
  const back = document.getElementById("anbiyaBack");
  const setBack = () => { const l = lang(); back.textContent = (l === "ur" ? "→ " : "← ") + UI[l].all; back.dir = l === "ur" ? "rtl" : "ltr"; };
  setBack();
  app.addEventListener("click", e => { if (e.target.closest("[data-lang]")) setTimeout(setBack, 0); });
  const s = document.createElement("script");
  s.src = "assets/js/sunnat/" + item.id + ".js?v=2";
  s.onload = () => {
    const nx = LIST[idx + 1];
    if (window.SukunStory && nx) window.SukunStory.next = { href: "sunnat.html?p=" + nx.id, name: nx.name, label: { ro: UI.ro.next, en: UI.en.next, ur: UI.ur.next } };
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
      return `<a class="an-card${pos >= x.parts ? " is-done" : ""}" href="sunnat.html?p=${x.id}" dir="${rtl ? "rtl" : "ltr"}">
        <span class="an-num">${i + 1}</span>
        <span class="an-body"><span class="an-name"${rtl ? ' lang="ur"' : ""}>${esc(x.name[l])}</span>
          <span class="an-tag"${rtl ? ' lang="ur"' : ""}>${esc(x.tag[l])}</span>
          <span class="an-meta">${x.parts} ${esc(u.parts)} · <b>${esc(state)}</b></span></span>
        <span class="an-ar" lang="ar" dir="rtl">${x.ar}</span></a>`;
    }).join("");
    const more = document.getElementById("anbiyaMore"); more.textContent = u.more; more.dir = rtl ? "rtl" : "ltr";
  }
})();
