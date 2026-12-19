// Sukun - story reader (Stories of the Prophets). Reads window.SukunStory (assets/js/stories/*.js).
// One part at a time, Roman Urdu / English / Urdu, Quran recitation for every Ayah card,
// and the story read aloud by the device's own free voice (Urdu voice reads the Urdu text in Roman and Urdu modes).
(function () {
  "use strict";
  const S = window.SukunStory;
  const app = document.getElementById("storyApp");
  if (!S || !app) return;

  const LANG_KEY = "sukun_story_lang_v1";
  const POS_KEY = "sukun_story_pos_" + S.id + "_v1";
  const RECITERS = { alafasy: "Alafasy_128kbps", basit: "Abdul_Basit_Murattal_192kbps", maher: "MaherAlMuaiqly128kbps", husary: "Husary_128kbps", minshawi: "Minshawy_Murattal_128kbps" };
  const UI = {
    en: { full: "Read the full Hadith", part: "Part", of: "of", next: "Next part", prev: "Previous", listen: "Listen to this part", pause: "Pause", resume: "Resume", stop: "Stop",
          quran: "Quran", hadith: "Hadith", dua: "The Dua of Tawbah", chain: "Chain of narrators", play: "Play recitation", done: "Story complete",
          again: "Read again", noVoice: "This device has no English voice, so only the Quran recitation will play.", source: "Read on sunnah.com" },
    ur: { full: "پوری حدیث پڑھیے", part: "حصہ", of: "/", next: "اگلا حصہ", prev: "پچھلا", listen: "یہ حصہ سنیے", pause: "روکیں", resume: "جاری رکھیں", stop: "بند کریں",
          quran: "قرآن", hadith: "حدیث", dua: "توبہ کی دعا", chain: "روایت کی سند", play: "تلاوت سنیے", done: "قصہ مکمل ہوا",
          again: "دوبارہ پڑھیں", noVoice: "اس ڈیوائس پر اردو آواز نہیں ہے، اس لیے صرف قرآن کی تلاوت چلے گی۔", source: "sunnah.com پر دیکھیں" }
  };
  // Buttons and labels are English in Roman mode too; only the story lines are in Roman Urdu.
  UI.ro = Object.assign({}, UI.en, { noVoice: "This device has no Urdu voice, so only the Quran recitation will play." });
  const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))
    .replace(/ﷺ/g, '<span class="st-saw">ﷺ</span>'); // the Latin font has no ﷺ glyph

  let lang = read(LANG_KEY, "ro"); if (!UI[lang]) lang = "ro";
  let part = Math.min(Math.max(parseInt(read(POS_KEY, "0"), 10) || 0, 0), S.chapters.length);
  const t = k => UI[lang][k];

  function ayahUrl(key) {
    const [s, a] = key.split(":").map(n => String(Number(n)).padStart(3, "0"));
    const folder = RECITERS[read("sukun_reciter_v1", "alafasy")] || RECITERS.alafasy;
    return `https://everyayah.com/data/${folder}/${s}${a}.mp3`;
  }

  // ---------- rendering ----------
  const els = {
    langs: app.querySelectorAll("[data-lang]"),
    body: document.getElementById("storyBody"),
    dots: document.getElementById("storyDots"),
    title: document.getElementById("storyName"),
    tag: document.getElementById("storyTag")
  };

  function textDir(el) { el.setAttribute("dir", lang === "ur" ? "rtl" : "ltr"); el.setAttribute("lang", lang === "ur" ? "ur" : "en"); }

  function blockHtml(b, i) {
    if (b.t === "p") {
      return `<div class="st-para" data-i="${i}"><p class="st-text">${esc(b[lang])}</p><p class="st-ref">${esc(b.ref)}</p></div>`;
    }
    if (b.t === "ayah") {
      const a = S.ayat[b.k];
      return `<figure class="st-ayah${b.dua ? " is-dua" : ""}" data-i="${i}">
        <div class="st-card-top"><span class="st-badge">${b.dua ? esc(S.duaLabel ? S.duaLabel[lang] : t("dua")) : esc(t("quran"))}</span>
          <button type="button" class="st-play" data-ayah="${esc(b.k)}" aria-label="${esc(t("play"))} ${esc(a.ref)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>
        <p class="st-ar" lang="ar" dir="rtl">${esc(a.ar)}</p>
        <p class="st-tr" ${lang === "ur" ? 'dir="rtl" lang="ur"' : ""}>${esc(a[lang])}</p>
        <figcaption class="st-ref">${esc(a.ref)}</figcaption></figure>`;
    }
    const h = S.hadith[b.k];
    const by = lang === "en" ? h.enBy : lang === "ur" ? h.urBy : h.roBy;
    const chain = lang === "ur" ? h.urChain : lang === "ro" ? h.roChain : "";
    return `<figure class="st-hadith" data-i="${i}">
      <div class="st-card-top"><span class="st-badge">${esc(t("hadith"))}</span></div>
      <p class="st-by">${esc(by)}</p>
      ${isLong(h) ? `<details class="st-long"><summary>${esc(t("full"))}</summary><p class="st-tr">${esc(h[lang])}</p></details>` : `<p class="st-tr">${esc(h[lang])}</p>`}
      ${chain ? `<details class="st-chain"><summary>${esc(t("chain"))}</summary><p>${esc(chain)}</p></details>` : ""}
      <figcaption class="st-ref"><a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.ref)}</a> · Sahih</figcaption></figure>`;
  }

  // A very long Hadith (e.g. the whole Zamzam narration) folds away; the story lines above it already tell it.
  function isLong(h) { return String(h.en || "").length > 2500; }

  function render(scroll) {
    stopAll();
    app.classList.toggle("is-ur", lang === "ur");
    els.langs.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    els.title.textContent = S.name[lang]; textDir(els.title);
    els.tag.textContent = S.tag[lang]; textDir(els.tag);
    const n = S.chapters.length;
    els.dots.innerHTML = S.chapters.map((c, i) =>
      `<button type="button" class="st-dot${i === part ? " is-on" : ""}${i < part ? " is-read" : ""}" data-go="${i}" aria-label="${esc(t("part"))} ${i + 1}: ${esc(c.title[lang])}"></button>`).join("");
    if (part >= n) {
      els.body.innerHTML = `<div class="st-done"><p class="st-done-mark" aria-hidden="true">✓</p><h2>${esc(t("done"))}</h2>
        ${S.next ? `<a class="st-btn st-btn-primary st-next" href="${esc(S.next.href)}">${esc(S.next.label[lang])}: ${esc(S.next.name[lang])} ${lang === "ur" ? "←" : "→"}</a>` : ""}
        <button type="button" class="st-btn${S.next ? "" : " st-btn-primary"}" data-go="0">${esc(t("again"))}</button></div>`;
    } else {
      const ch = S.chapters[part];
      els.body.innerHTML = `
        <div class="st-head"><p class="st-count">${esc(t("part"))} ${part + 1} ${esc(t("of"))} ${n}</p>
          <h2 class="st-title">${esc(ch.title[lang])}</h2>
          <div class="st-listen-row"><button type="button" class="st-listen" id="stListen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>${esc(t("listen"))}</span></button>
          <button type="button" class="st-stop" id="stStop" hidden>${esc(t("stop"))}</button></div>
          <p class="st-novoice" id="stNoVoice" hidden>${esc(t("noVoice"))}</p></div>
        <div class="st-blocks">${ch.blocks.map(blockHtml).join("")}</div>
        <nav class="st-nav">${part > 0 ? `<button type="button" class="st-btn" data-go="${part - 1}">${lang === "ur" ? "→" : "←"} ${esc(t("prev"))}</button>` : "<span></span>"}
          <button type="button" class="st-btn st-btn-primary" data-go="${part + 1}">${part + 1 < n ? esc(t("next")) + (lang === "ur" ? " ←" : " →") : esc(t("done")) + " ✓"}</button></nav>`;
      els.body.querySelectorAll(".st-text, .st-by, .st-title, .st-count, .st-listen-row, .st-novoice").forEach(textDir);
    }
    save(POS_KEY, String(part));
    if (scroll) app.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  app.addEventListener("click", e => {
    const go = e.target.closest("[data-go]");
    if (go) { part = Number(go.dataset.go); render(true); return; }
    const lb = e.target.closest("[data-lang]");
    if (lb && lb.dataset.lang !== lang) { lang = lb.dataset.lang; save(LANG_KEY, lang); render(false); return; }
    const pb = e.target.closest(".st-play");
    if (pb) { playOneAyah(pb); return; }
    if (e.target.closest("#stListen")) { toggleListen(); return; }
    if (e.target.closest("#stStop")) { stopAll(); return; }
  });

  // ---------- audio ----------
  const audio = new Audio();
  audio.preload = "none";
  let run = 0, playing = false, paused = false, oneBtn = null;

  function voiceFor(l) {
    if (!("speechSynthesis" in window)) return null;
    const vs = speechSynthesis.getVoices();
    const re = l === "ur" ? /^ur([-_]|$)/i : /^en([-_]|$)/i;
    return vs.find(v => re.test(v.lang) && /google|natural|online/i.test(v.name)) || vs.find(v => re.test(v.lang)) || null;
  }
  function chunks(text) {
    const parts = String(text).replace(/\s+/g, " ").split(/(?<=[.!?۔؟])\s+/);
    const out = []; let cur = "";
    parts.forEach(p => { if ((cur + " " + p).length > 180 && cur) { out.push(cur); cur = p; } else cur = cur ? cur + " " + p : p; });
    if (cur) out.push(cur);
    return out;
  }
  function speak(text, l, my) {
    return new Promise(resolve => {
      const v = voiceFor(l);
      if (!v || !text) return resolve(false);
      const list = chunks(text);
      list.forEach((c, i) => {
        const u = new SpeechSynthesisUtterance(c);
        u.voice = v; u.lang = v.lang; u.rate = 0.95;
        if (i === list.length - 1) { u.onend = () => resolve(true); u.onerror = () => resolve(false); }
        speechSynthesis.speak(u);
      });
      if (my !== run) resolve(false);
    });
  }
  function playUrl(url, my) {
    return new Promise(resolve => {
      if (my !== run) return resolve(false);
      audio.src = url;
      audio.onended = () => resolve(true);
      audio.onerror = () => resolve(false);
      audio.play().catch(() => resolve(false));
    });
  }
  function markReading(el) {
    els.body.querySelectorAll(".is-reading").forEach(x => x.classList.remove("is-reading"));
    if (el) { el.classList.add("is-reading"); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
  }
  function setListenUi() {
    const lb = document.getElementById("stListen"), sb = document.getElementById("stStop");
    if (!lb) return;
    lb.querySelector("span").textContent = playing ? (paused ? t("resume") : t("pause")) : t("listen");
    lb.classList.toggle("is-on", playing && !paused);
    lb.querySelector("svg").innerHTML = playing && !paused ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>' : '<path d="M8 5v14l11-7z"/>';
    if (sb) sb.hidden = !playing;
  }
  function stopAll() {
    run++; playing = false; paused = false;
    try { audio.pause(); } catch (e) {}
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (oneBtn) { oneBtn.classList.remove("is-on"); oneBtn = null; }
    if (els.body) els.body.querySelectorAll(".is-reading").forEach(x => x.classList.remove("is-reading"));
    setListenUi();
  }
  function playOneAyah(btn) {
    const was = oneBtn === btn;
    stopAll();
    if (was) return;
    oneBtn = btn; btn.classList.add("is-on");
    const my = run;
    playUrl(ayahUrl(btn.dataset.ayah), my).then(() => { if (my === run) { btn.classList.remove("is-on"); oneBtn = null; } });
  }
  function toggleListen() {
    if (playing) {
      paused = !paused;
      if (paused) { audio.pause(); if ("speechSynthesis" in window) speechSynthesis.pause(); }
      else { if (audio.src && !audio.ended && audio.currentTime > 0) audio.play().catch(() => {}); if ("speechSynthesis" in window) speechSynthesis.resume(); }
      setListenUi(); return;
    }
    listenPart();
  }
  async function listenPart() {
    stopAll();
    const my = run; playing = true; setListenUi();
    const voiceLang = lang === "en" ? "en" : "ur";
    const studioAudio = S.audio && S.audio[lang] && S.audio[lang][String(part)];
    const nv = document.getElementById("stNoVoice");
    if (nv) nv.hidden = !!(studioAudio || voiceFor(voiceLang));
    const ch = S.chapters[part];
    const nodes = els.body.querySelectorAll(".st-blocks > [data-i]");
    if (studioAudio) {
      if (nodes[0]) markReading(nodes[0]);
      const ok = await playUrl(studioAudio, my);
      if (my !== run) return;
      if (ok) {
        for (let i = 0; i < ch.blocks.length; i++) {
          if (my !== run) return;
          if (ch.blocks[i].t === "ayah") {
            markReading(nodes[i]);
            await playUrl(ayahUrl(ch.blocks[i].k), my);
          }
        }
        if (my === run) stopAll();
        return;
      }
      if (nv) nv.hidden = !!voiceFor(voiceLang);
    }
    for (let i = 0; i < ch.blocks.length; i++) {
      if (my !== run) return;
      const b = ch.blocks[i];
      markReading(nodes[i]);
      if (b.t === "p") await speak(lang === "en" ? b.en : b.ur, voiceLang, my);
      else if (b.t === "ayah") {
        await playUrl(ayahUrl(b.k), my);
        if (my !== run) return;
        await speak(lang === "en" ? S.ayat[b.k].en : S.ayat[b.k].ur, voiceLang, my);
      } else if (!isLong(S.hadith[b.k])) await speak(lang === "en" ? S.hadith[b.k].en : S.hadith[b.k].ur, voiceLang, my);
    }
    if (my === run) stopAll();
  }
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};
  window.addEventListener("pagehide", stopAll);

  render(false);
})();
