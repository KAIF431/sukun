// Sukun - Akhlaq aur Adab: character and manners from the Quran and Sahih Hadith (?p=<id>).
// Each story is its own file (assets/js/adab/<id>.js), loaded only when opened. Same reader as Anbiya.
(function () {
  "use strict";
  // parts = chapters in the story file.
  const LIST = [
    { id: "sach", ar: "الصِّدْق", parts: 1, name: { ro: "Sach", en: "Truthfulness", ur: "سچ" },
      tag: { ro: "Sach jannat tak le jaata hai", en: "Truth leads to Paradise", ur: "سچ جنت تک لے جاتا ہے" } },
    { id: "zabaan", ar: "اللِّسَان", parts: 2, name: { ro: "Zabaan ki Hifaazat", en: "The Tongue", ur: "زبان کی حفاظت" },
      tag: { ro: "Achhi baat kaho, ya chup raho", en: "Speak good, or stay silent", ur: "اچھی بات کہو، یا چپ رہو" } },
    { id: "waalidain", ar: "الوَالِدَيْن", parts: 2, name: { ro: "Maa Baap", en: "Parents", ur: "ماں باپ" },
      tag: { ro: "\"Uff\" tak na kaho", en: "Not even \"uff\"", ur: "”اف“ تک نہ کہو" } },
    { id: "padosi", ar: "الجَار", parts: 1, name: { ro: "Padosi", en: "Neighbours", ur: "پڑوسی" },
      tag: { ro: "Jibreel baar baar inki wasiyat karte", en: "Jibreel kept advising about them", ur: "جبریل بار بار ان کی وصیت کرتے" } },
    { id: "ghussa", ar: "الغَضَب", parts: 2, name: { ro: "Ghussa", en: "Anger", ur: "غصہ" },
      tag: { ro: "Taaqatwar woh jo khud par qaabu rakhe", en: "The strong one controls himself", ur: "طاقتور وہ جو خود پر قابو رکھے" } },
    { id: "rahm", ar: "الرَّحْمَة", parts: 2, name: { ro: "Rahm aur Bhaichaara", en: "Mercy and Brotherhood", ur: "رحم اور بھائی چارہ" },
      tag: { ro: "Bhai ke liye wahi chaaho jo apne liye", en: "Want for your brother what you want for yourself", ur: "بھائی کے لیے وہی چاہو جو اپنے لیے" } },
    { id: "haya", ar: "الحَيَاء", parts: 1, name: { ro: "Haya", en: "Modesty", ur: "حیا" },
      tag: { ro: "Haya imaan ka hissa hai", en: "Haya is part of faith", ur: "حیا ایمان کا حصہ ہے" } }
  ];
  const UI = {
    ro: { title: "Akhlaq aur Adab", sub: "Achhe akhlaaq, Quran aur Sahih Bukhari se, har line ke hawale ke saath. Awaaz ke saath.", parts: "hisse", read: "Padhiye", cont: "Jaari rakhiye", done: "Padh liya", all: "Sab Akhlaq", next: "Agla sabaq", more: "Aur sabaq jald aa rahe hain, in sha Allah." },
    en: { title: "Character and Manners", sub: "Good character from the Quran and Sahih al-Bukhari, with the reference under every line. With audio.", parts: "parts", read: "Read", cont: "Continue", done: "Finished", all: "All lessons", next: "Next lesson", more: "More lessons are coming soon, in sha Allah." },
    ur: { title: "اخلاق اور آداب", sub: "اچھے اخلاق، قرآن اور صحیح بخاری سے، ہر سطر کے حوالے کے ساتھ۔ آواز کے ساتھ۔", parts: "حصے", read: "پڑھیے", cont: "جاری رکھیے", done: "پڑھ لیا", all: "سب اسباق", next: "اگلا سبق", more: "مزید اسباق جلد آ رہے ہیں، ان شاء اللہ۔" }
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
  document.title = item.name.en + ": Akhlaq aur Adab — Sukun";
  const back = document.getElementById("anbiyaBack");
  const setBack = () => { const l = lang(); back.textContent = (l === "ur" ? "→ " : "← ") + UI[l].all; back.dir = l === "ur" ? "rtl" : "ltr"; };
  setBack();
  app.addEventListener("click", e => { if (e.target.closest("[data-lang]")) setTimeout(setBack, 0); });
  const s = document.createElement("script");
  s.src = "assets/js/adab/" + item.id + ".js?v=2";
  s.onload = () => {
    const nx = LIST[idx + 1];
    if (window.SukunStory && nx) window.SukunStory.next = { href: "adab.html?p=" + nx.id, name: nx.name, label: { ro: UI.ro.next, en: UI.en.next, ur: UI.ur.next } };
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
      return `<a class="an-card${pos >= x.parts ? " is-done" : ""}" href="adab.html?p=${x.id}" dir="${rtl ? "rtl" : "ltr"}">
        <span class="an-num">${i + 1}</span>
        <span class="an-body"><span class="an-name"${rtl ? ' lang="ur"' : ""}>${esc(x.name[l])}</span>
          <span class="an-tag"${rtl ? ' lang="ur"' : ""}>${esc(x.tag[l])}</span>
          <span class="an-meta">${x.parts} ${esc(u.parts)} · <b>${esc(state)}</b></span></span>
        <span class="an-ar" lang="ar" dir="rtl">${x.ar}</span></a>`;
    }).join("");
    const more = document.getElementById("anbiyaMore"); more.textContent = u.more; more.dir = rtl ? "rtl" : "ltr";
  }
})();
