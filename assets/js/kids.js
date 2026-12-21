/* ==========================================================================
   SUKUN — Kids Corner (kids.html)
   28 Arabic letters (with Arabic voice if available), 6 Kalimas marked clearly
   as a traditional South Asian compilation with Quran/Hadith phrase references,
   links to short Surahs in the reader, and 8 daily Duas reused from duas-data.js.
   ========================================================================== */
(function () {
  "use strict";

  const LETTERS = [
    { ar: "ا", name: "Alif", speak: "أَلِف" },
    { ar: "ب", name: "Baa", speak: "بَاء" },
    { ar: "ت", name: "Taa", speak: "تَاء" },
    { ar: "ث", name: "Thaa", speak: "ثَاء" },
    { ar: "ج", name: "Jeem", speak: "جِيم" },
    { ar: "ح", name: "Ḥaa", speak: "حَاء" },
    { ar: "خ", name: "Khaa", speak: "خَاء" },
    { ar: "د", name: "Daal", speak: "دَال" },
    { ar: "ذ", name: "Dhaal", speak: "ذَال" },
    { ar: "ر", name: "Raa", speak: "رَاء" },
    { ar: "ز", name: "Zaay", speak: "زَاي" },
    { ar: "س", name: "Seen", speak: "سِين" },
    { ar: "ش", name: "Sheen", speak: "شِين" },
    { ar: "ص", name: "Ṣaad", speak: "صَاد" },
    { ar: "ض", name: "Ḍaad", speak: "ضَاد" },
    { ar: "ط", name: "Ṭaa", speak: "طَاء" },
    { ar: "ظ", name: "Ẓaa", speak: "ظَاء" },
    { ar: "ع", name: "Ayn", speak: "عَيْن" },
    { ar: "غ", name: "Ghayn", speak: "غَيْن" },
    { ar: "ف", name: "Faa", speak: "فَاء" },
    { ar: "ق", name: "Qaaf", speak: "قَاف" },
    { ar: "ك", name: "Kaaf", speak: "كَاف" },
    { ar: "ل", name: "Laam", speak: "لَام" },
    { ar: "م", name: "Meem", speak: "مِيم" },
    { ar: "ن", name: "Noon", speak: "نُون" },
    { ar: "ه", name: "Haa", speak: "هَاء" },
    { ar: "و", name: "Waaw", speak: "وَاو" },
    { ar: "ي", name: "Yaa", speak: "يَاء" }
  ];

  const KALIMAS = [
    {
      num: 1,
      name: "Kalima Tayyibah (Word of Purity)",
      arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ",
      roman: "Laa ilaaha illallaahu Muhammadur-Rasoolullaah.",
      english: "There is no deity worthy of worship except Allah; Muhammad is the Messenger of Allah.",
      reference: "Traditional South Asian compilation, joining Surah Muhammad 47:19 and Surah Al-Fath 48:29"
    },
    {
      num: 2,
      name: "Kalima Shahadah (Testimony of Faith)",
      arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      roman: "Ash-hadu allaa ilaaha illallaahu wahdahoo laa shareeka lahoo, wa ash-hadu anna Muhammadan 'abduhoo wa rasooluh.",
      english: "I bear witness that none has the right to be worshipped except Allah alone without partner, and that Muhammad is His servant and Messenger.",
      reference: "Sahih Muslim 234 • Jami' at-Tirmidhi 55"
    },
    {
      num: 3,
      name: "Kalima Tamjeed (Glorification)",
      arabic: "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ",
      roman: "Subhaanallaahi wal-hamdu lillaahi wa laa ilaaha illallaahu wallaahu Akbar, wa laa hawla wa laa quwwata illaa billaahil-'Aliyyil-'Azeem.",
      english: "Glory is to Allah, all praise is due to Allah, none has the right to be worshipped except Allah, Allah is the Greatest, and there is no power nor strength except with Allah, the Most High, the Most Great.",
      reference: "Traditional South Asian compilation: Jami' at-Tirmidhi 3462 (tasbihat) + Sahih al-Bukhari 4205 (hawqalah)"
    },
    {
      num: 4,
      name: "Kalima Tawheed (Oneness of Allah)",
      arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ أَبَدًا أَبَدًا، ذُو الْجَلَالِ وَالْإِكْرَامِ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
      roman: "Laa ilaaha illallaahu wahdahoo laa shareeka lah, lahul-mulku wa lahul-hamdu yuhyee wa yumeetu wa huwa hayyun laa yamootu abadan abadaa, dhul-jalaali wal-ikraam, biyadihil-khayru wa huwa 'alaa kulli shay'in qadeer.",
      english: "There is none worthy of worship except Allah alone, without partner; to Him belongs dominion and praise; He gives life and causes death; He is Living and does not die forever; Possessor of Majesty and Honor; in His Hand is all good; and He has power over all things.",
      reference: "Traditional South Asian compilation based on Jami' at-Tirmidhi 3428 and Surah Ar-Rahman 55:27"
    },
    {
      num: 5,
      name: "Kalima Istighfar (Seeking Forgiveness)",
      arabic: "أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمْدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوبُ إِلَيْهِ",
      roman: "Astaghfirullaaha Rabbee min kulli dhanbin adhnabtuhoo 'amdan aw khata'an sirran aw 'alaaniyatan wa atoobu ilayh.",
      english: "I seek forgiveness from Allah, my Lord, from every sin I committed knowingly or unknowingly, secretly or openly, and I turn to Him in repentance.",
      reference: "Traditional South Asian compilation (no single Hadith chain for this exact combined wording; for authentic prophetic Istighfar see Sahih al-Bukhari 6306)"
    },
    {
      num: 6,
      name: "Kalima Radd-e-Kufr (Rejecting Disbelief)",
      arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهِ وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ",
      roman: "Allaahumma innee a'oodhu bika min an ushrika bika shay'an wa ana a'lamu bihi wa astaghfiruka limaa laa a'lamu bih.",
      english: "O Allah, I seek refuge in You from associating anything as a partner with You while I know it, and I seek Your forgiveness for what I do not know.",
      reference: "Traditional South Asian compilation (no single Hadith has this exact combined wording)"
    }
  ];

  const SHORT_SURAHS = [
    { num: 1, name: "Surah Al-Fatihah", meaning: "The Opening", ayahs: 7 },
    { num: 112, name: "Surah Al-Ikhlas", meaning: "The Sincerity", ayahs: 4 },
    { num: 113, name: "Surah Al-Falaq", meaning: "The Daybreak", ayahs: 5 },
    { num: 114, name: "Surah An-Nas", meaning: "Mankind", ayahs: 6 },
    { num: 108, name: "Surah Al-Kawthar", meaning: "The Abundance", ayahs: 3 },
    { num: 103, name: "Surah Al-'Asr", meaning: "The Declining Day", ayahs: 3 }
  ];

  const KID_DUA_IDS = [
    "dua-so-kar-uthna",
    "dua-khana-pehle",
    "dua-khana-baad",
    "dua-pani-peena",
    "dua-ghar-bahar",
    "dua-ghar-dakhil",
    "dua-knowledge",
    "dua-walidain"
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function findArabicVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find(v => /^ar([-_]|$)/i.test(v.lang)) || null;
  }

  function updateVoiceSupport() {
    const hasAr = Boolean(findArabicVoice());
    document.body.classList.toggle("kids-no-voice", !hasAr);
    const note = document.getElementById("kidsVoiceNote");
    if (note) {
      note.textContent = hasAr
        ? "Tap any Arabic letter card to hear its pronunciation using your device Arabic voice."
        : "Letter pronunciation plays on devices with an Arabic voice installed.";
    }
  }

  let currentUtterance = null;

  function speakLetter(text, btn) {
    const voice = findArabicVoice();

    // If no voice found, we could use a fallback audio file in future.
    // For now, let's try to speak with default if ar-SA fails,
    // but usually ar-SA is needed for correct pronunciation.
    if (!voice) {
      console.warn("No Arabic voice found for TTS");
      // Add a visual feedback even if voice fails
      btn.classList.add("is-error");
      setTimeout(() => btn.classList.remove("is-error"), 500);
      return false;
    }

    window.speechSynthesis.cancel();
    document.querySelectorAll(".kids-letter-card.is-speaking").forEach(x => x.classList.remove("is-speaking"));

    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang || "ar-SA";
    u.rate = 0.7; // Slightly slower for kids to hear clearly
    u.pitch = 1.1; // Slightly higher pitch for kids' appeal

    btn.classList.add("is-speaking");
    currentUtterance = u;

    u.onend = u.onerror = function () {
      if (currentUtterance !== u) return;
      currentUtterance = null;
      btn.classList.remove("is-speaking");
    };

    window.speechSynthesis.speak(u);
    return true;
  }

  function render() {
    const alphaGrid = document.getElementById("kidsAlphaGrid");
    const kalimaGrid = document.getElementById("kidsKalimaGrid");
    const surahGrid = document.getElementById("kidsSurahGrid");
    const duaGrid = document.getElementById("kidsDuaGrid");

    if (alphaGrid) {
      alphaGrid.innerHTML = LETTERS.map(
        (l, idx) => `
        <button type="button" class="kids-letter-card" data-idx="${idx}" aria-label="${esc(l.name)}">
          <span class="kids-letter-ar" lang="ar" dir="rtl">${esc(l.ar)}</span>
          <span class="kids-letter-name">${esc(l.name)}</span>
          <span class="kids-letter-hear" aria-hidden="true">🔊 Tap</span>
        </button>`
      ).join("");
      alphaGrid.addEventListener("click", function (e) {
        const btn = e.target.closest(".kids-letter-card");
        if (!btn) return;
        const l = LETTERS[Number(btn.dataset.idx)];
        if (l) {
          const live = document.getElementById("kidsLiveStatus");
          if (live) live.textContent = "Pronouncing " + l.name + ".";
          speakLetter(l.speak, btn);
        }
      });
    }

    if (kalimaGrid) {
      kalimaGrid.innerHTML = KALIMAS.map(
        k => `
        <article class="kids-card">
          <p class="kids-card-tag">Kalima ${k.num} of 6 · Traditional South Asian compilation</p>
          <h3>${esc(k.name)}</h3>
          <p class="kids-ar" lang="ar" dir="rtl">${esc(k.arabic)}</p>
          <p class="kids-roman">${esc(k.roman)}</p>
          <p class="kids-en">${esc(k.english)}</p>
          <p class="kids-ref">Source note: ${esc(k.reference)}</p>
        </article>`
      ).join("");
    }

    if (surahGrid) {
      surahGrid.innerHTML = SHORT_SURAHS.map(
        s => `
        <a class="kids-surah-link" href="index.html#read=${s.num}:1">
          <span class="kids-surah-name">${s.num}. ${esc(s.name)}</span>
          <span class="kids-surah-meta">${esc(s.meaning)} · ${s.ayahs} Ayahs · Open in Reader →</span>
        </a>`
      ).join("");
    }

    if (duaGrid) {
      const duaMap = new Map();
      (window.SukunOccasionDuas || []).forEach(g => (g.duas || []).forEach(d => duaMap.set(d.id, d)));
      const kidsDuas = KID_DUA_IDS.map(id => duaMap.get(id)).filter(Boolean);
      duaGrid.innerHTML = kidsDuas.map(
        d => `
        <article class="kids-card">
          <p class="kids-card-tag">${esc(d.ur)}</p>
          <h3>${esc(d.title)}</h3>
          <p class="kids-ar" lang="ar" dir="rtl">${esc(d.arabic)}</p>
          <p class="kids-roman">${esc(d.roman)}</p>
          <p class="kids-en">${esc(d.en)}</p>
          <div class="kids-dua-foot">
            <p class="kids-ref">Source: ${esc(d.reference)}</p>
            <a class="kids-dua-link" href="duas.html#${esc(d.id)}">Open in Duas →</a>
          </div>
        </article>`
      ).join("");
    }

    updateVoiceSupport();
    if ("speechSynthesis" in window && speechSynthesis.addEventListener) {
      speechSynthesis.addEventListener("voiceschanged", updateVoiceSupport);
    }
  }

  window.SukunKids = { LETTERS, KALIMAS, SHORT_SURAHS, KID_DUA_IDS };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", render);
    } else {
      render();
    }
  }
})();
