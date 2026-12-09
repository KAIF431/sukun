/* ==========================================================================
   SUKUN — Step-by-step Salah Guide (namaz.html)
   Every Quran / Hadith / Dua text comes from verified sources with reference.
   Fiqh notes follow the Hanafi method, with a reminder to ask a local scholar.
   ========================================================================== */
(function () {
  "use strict";

  const STEPS = [
    {
      id: "wudu",
      num: 1,
      title: "Wudu (Ablution)",
      pose: "wudu",
      instruction:
        "Make the intention for purification in your heart, wash hands (×3), rinse mouth (×3) and nose (×3), wash face (×3), wash arms up to the elbows (×3), wipe the head (masah) and ears once, and wash both feet up to the ankles (×3). (Hanafi method: washing each limb thrice and wiping a quarter of the head is Sunnah/Fard respectively.)",
      recitations: [
        {
          label: "Dua after completing Wudu",
          arabic:
            "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
          roman:
            "Ash-hadu allaa ilaaha illallaahu wahdahoo laa shareeka lah, wa ash-hadu anna Muhammadan 'abduhoo wa rasooluh. Allahummaj-'alnee minat-tawwaabeena waj-'alnee minal-mutatahhireen.",
          english:
            "I bear witness that none has the right to be worshipped except Allah alone without partner, and that Muhammad is His servant and messenger. O Allah, make me among those who constantly repent and make me among those who constantly purify themselves.",
          reference: "Sahih Muslim 234 (Book 2, Hadith 21) • Jami' at-Tirmidhi 55"
        }
      ]
    },
    {
      id: "intention",
      num: 2,
      title: "Intention (Niyyah)",
      pose: "qiyam",
      instruction:
        "Stand cleanly facing the Qibla with your feet slightly apart. Form a sincere intention in your heart for the specific prayer (for example, 2 Fard of Fajr) solely for Allah. Spoken formulas are not required; intention belongs to the heart.",
      recitations: [
        {
          label: "Prophetic principle of intention",
          arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
          roman: "Innamal-a'maalu bin-niyyaat, wa innamaa likullim-ri'in maa nawaa.",
          english:
            "The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended.",
          reference: "Sahih al-Bukhari 1"
        }
      ]
    },
    {
      id: "takbir",
      num: 3,
      title: "Takbir-e-Tahrima",
      pose: "takbir",
      instruction:
        "Raise both hands up to your earlobes with palms facing the Qibla (Hanafi method; women raise hands to chest/shoulder level), say Allahu Akbar, and begin the prayer.",
      recitations: [
        {
          label: "Opening Takbir",
          arabic: "اللَّهُ أَكْبَرُ",
          roman: "Allaahu Akbar.",
          english: "Allah is the Greatest.",
          reference: "Sahih al-Bukhari 789"
        }
      ]
    },
    {
      id: "qiyam",
      num: 4,
      title: "Qiyam (Standing): Sana, Ta'awwudh & Al-Fatiha",
      pose: "qiyam",
      instruction:
        "Fold your right hand over your left wrist below the navel (Hanafi method; women place hands on the chest). Look at the spot of sujood. Recite Sana, Ta'awwudh, Bismillah silently, then Surah Al-Fatiha, followed by Ameen silently (Hanafi method) and another short Surah in the first two rakats.",
      recitations: [
        {
          label: "Sana (Opening Glorification)",
          arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ",
          roman: "Subhaanakallaahumma wa bihamdika wa tabaarakasmuka wa ta'aalaa jadduka wa laa ilaaha ghayruk.",
          english:
            "Glorious You are O Allah, and with Your praise, and blessed is Your Name, and exalted is Your majesty, and none has the right to be worshipped but You.",
          reference: "Sunan Abi Dawood 775 • Jami' at-Tirmidhi 243"
        },
        {
          label: "Ta'awwudh (Seeking Refuge)",
          arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
          roman: "A'oodhu billaahi minash-shaytaanir-rajeem.",
          english: "I seek refuge in Allah from Satan, the expelled (from His mercy).",
          reference: "Quranic command: Surah An-Nahl 16:98"
        },
        {
          label: "Surah Al-Fatiha (The Opening)",
          arabic:
            "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝١ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ ۝٢ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝٣ مَٰلِكِ يَوْمِ ٱلدِّينِ ۝٤ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝٥ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ ۝٦ صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ ۝٧",
          roman:
            "Bismillaahir-Rahmaanir-Raheem. Al-hamdu lillaahi Rabbil-'aalameen. Ar-Rahmaanir-Raheem. Maaliki yawmid-deen. Iyyaaka na'budu wa iyyaaka nasta'een. Ihdinas-siraatal-mustaqeem. Siraatal-ladheena an'amta 'alayhim ghayril-maghdoobi 'alayhim wa lad-daaalleen.",
          english:
            "In the name of Allah, the Entirely Merciful, the Especially Merciful. [All] praise is [due] to Allah, Lord of the worlds - The Entirely Merciful, the Especially Merciful, Sovereign of the Day of Recompense. It is You we worship and You we ask for help. Guide us to the straight path - The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
          reference: "Surah Al-Fatihah 1:1-7 (Saheeh International)"
        }
      ]
    },
    {
      id: "ruku",
      num: 5,
      title: "Ruku (Bowing) & Qauma",
      pose: "ruku",
      instruction:
        "Say Allahu Akbar and bow until your back is straight and level, grasping your knees with fingers spread (Hanafi method: do not raise hands again before or after Ruku). Pause calmly, recite the Ruku tasbih three times, then rise straight to Qauma while reciting Sami'Allahu liman hamidah followed by Rabbana lakal-hamd.",
      recitations: [
        {
          label: "Tasbih in Ruku (3 times)",
          arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
          roman: "Subhaana Rabbiyal-'Azeem.",
          english: "Glory is to my Lord, the Most Great.",
          reference: "Jami' at-Tirmidhi 262 • Sunan Ibn Majah 888"
        },
        {
          label: "Rising from Ruku (Qauma)",
          arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ — رَبَّنَا لَكَ الْحَمْدُ",
          roman: "Sami'Allaahu liman hamidah — Rabbanaa lakal-hamd.",
          english: "Allah hears whoever praises Him — Our Lord, to You belongs all praise.",
          reference: "Sahih al-Bukhari 789"
        }
      ]
    },
    {
      id: "sujood",
      num: 6,
      title: "Sujood (Prostration)",
      pose: "sujood",
      instruction:
        "Say Allahu Akbar and go down gently (Hanafi method: knees first, then hands, then nose and forehead). Keep forehead, nose, both palms, both knees, and toes facing Qibla firmly on the ground, with forearms raised off the floor. Say the Sujood tasbih three times.",
      recitations: [
        {
          label: "Tasbih in Sujood (3 times)",
          arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
          roman: "Subhaana Rabbiyal-A'laa.",
          english: "Glory is to my Lord, the Most High.",
          reference: "Jami' at-Tirmidhi 262 • Sunan Ibn Majah 888"
        }
      ]
    },
    {
      id: "jalsa",
      num: 7,
      title: "Jalsa (Sitting Between Prostrations)",
      pose: "sit",
      instruction:
        "Say Allahu Akbar and sit upright calmly between the two prostrations, resting on your left foot with the right foot upright and toes toward the Qibla (Iftirash — Hanafi method; hands placed on thighs near the knees). Recite Rabbighfir li, then say Allahu Akbar and perform the second Sujood.",
      recitations: [
        {
          label: "Supplication in Jalsa",
          arabic: "رَبِّ اغْفِرْ لِي رَبِّ اغْفِرْ لِي",
          roman: "Rabbighfir lee, Rabbighfir lee.",
          english: "O my Lord, forgive me; O my Lord, forgive me.",
          reference: "Sunan Abi Dawood 874"
        }
      ]
    },
    {
      id: "tashahhud",
      num: 8,
      title: "Tashahhud (At-Tahiyyat)",
      pose: "tashahhud",
      instruction:
        "After the second Sujood of the 2nd rakat (and in the final rakat), sit calmly and recite At-Tahiyyat. When saying 'Ash-hadu alla ilaha', raise the right index finger briefly and lower it at 'illallah' (Hanafi method). For 3- or 4-rakat prayers, stand up after Tashahhud in the 2nd rakat saying Allahu Akbar.",
      recitations: [
        {
          label: "At-Tahiyyat (Tashahhud)",
          arabic:
            "التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
          roman:
            "At-tahiyyaatu lillaahi was-salawaatu wat-tayyibaat. As-salaamu 'alayka ayyuhan-Nabiyyu wa rahmatullaahi wa barakaatuh. As-salaamu 'alaynaa wa 'alaa 'ibaadillaahis-saaliheen. Ash-hadu allaa ilaaha illallaah, wa ash-hadu anna Muhammadan 'abduhoo wa rasooluh.",
          english:
            "All compliments, prayers and good things are due to Allah; peace be on you, O Prophet, and Allah's mercy and blessings. Peace be on us and on the pious servants of Allah. I testify that there is no deity worthy of worship except Allah, and I testify that Muhammad is His servant and Messenger.",
          reference: "Sahih al-Bukhari 831"
        }
      ]
    },
    {
      id: "durood",
      num: 9,
      title: "Durood Ibrahim & Dua Before Salam",
      pose: "tashahhud",
      instruction:
        "In the final sitting (Qa'dah Akhirah), after Tashahhud, recite Durood Ibrahim followed by an authentic prophetic Dua before ending the prayer.",
      recitations: [
        {
          label: "Durood Ibrahim (Salawat)",
          arabic:
            "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
          roman:
            "Allaahumma salli 'alaa Muhammadin wa 'alaa aali Muhammad, kamaa sallayta 'alaa Ibraaheema wa 'alaa aali Ibraaheem, innaka Hameedun Majeed. Allaahumma baarik 'alaa Muhammadin wa 'alaa aali Muhammad, kamaa baarakta 'alaa Ibraaheema wa 'alaa aali Ibraaheem, innaka Hameedun Majeed.",
          english:
            "O Allah! Send Your Mercy on Muhammad and on the family of Muhammad, as You sent Your Mercy on Abraham and on the family of Abraham, for You are the Most Praiseworthy, the Most Glorious. O Allah! Send Your Blessings on Muhammad and the family of Muhammad, as You sent Your Blessings on Abraham and on the family of Abraham, for You are the Most Praiseworthy, the Most Glorious.",
          reference: "Sahih al-Bukhari 3370"
        },
        {
          label: "Dua before Salam",
          arabic:
            "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
          roman:
            "Allaahumma innee zalamtu nafsee zulman katheeran wa laa yaghfirudh-dhunooba illaa Anta, faghfir lee maghfiratan min 'indika war-hamnee, innaka Antal-Ghafoorur-Raheem.",
          english:
            "O Allah! I have done great injustice to myself and none except You forgives sins, so bestow on me a forgiveness from You, and have mercy on me, You are the Forgiver, the Merciful.",
          reference: "Sahih al-Bukhari 834"
        }
      ]
    },
    {
      id: "salam",
      num: 10,
      title: "Salam (Closing the Prayer)",
      pose: "salam",
      instruction:
        "Turn your face over your right shoulder saying the Salam, then turn over your left shoulder repeating the Salam, intending peace for the angels and fellow worshippers.",
      recitations: [
        {
          label: "Taslim (to the right and left)",
          arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
          roman: "As-salaamu 'alaykum wa rahmatullaah.",
          english: "Peace be upon you, and the mercy of Allah.",
          reference: "Sunan Abi Dawood 996 • Jami' at-Tirmidhi 295"
        }
      ]
    }
  ];

  const RAKATS = [
    { name: "Fajr", before: "2 Sunnah Mu'akkadah", fard: "2 Fard", after: "—", witr: "—", total: "4" },
    { name: "Dhuhr", before: "4 Sunnah Mu'akkadah", fard: "4 Fard", after: "2 Sunnah Mu'akkadah + 2 Nafl", witr: "—", total: "12" },
    { name: "Asr", before: "4 Sunnah Ghair Mu'akkadah", fard: "4 Fard", after: "—", witr: "—", total: "8" },
    { name: "Maghrib", before: "—", fard: "3 Fard", after: "2 Sunnah Mu'akkadah + 2 Nafl", witr: "—", total: "7" },
    { name: "Isha", before: "4 Sunnah Ghair Mu'akkadah", fard: "4 Fard", after: "2 Sunnah Mu'akkadah + 2 Nafl", witr: "3 Witr (Wajib) + 2 Nafl", total: "17" }
  ];

  const POSE_SVG = {
    wudu: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 7c5 8 10 13.5 10 19a10 10 0 1 1-20 0c0-5.5 5-11 10-19z"/><path d="M19 27a5 5 0 0 0 5 5"/></svg>',
    qiyam: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="9" r="3.5"/><path d="M24 14v15M18 18l6 4 6-4M21 29l-2 13M27 29l2 13"/></svg>',
    takbir: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="9" r="3.5"/><path d="M24 14v15M18 19l-4-7M30 19l4-7M18 19l6 1 6-1M21 29l-1 13M27 29l1 13"/></svg>',
    ruku: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="18" r="3.5"/><path d="M17 19h14v14M17 19l-2 11M29 33v9M33 33v9"/></svg>',
    sujood: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="34" r="3.2"/><path d="M14 35l11-11 10 11H14zM8 38h32"/></svg>',
    sit: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="21" cy="12" r="3.5"/><path d="M21 17v13l11 1M21 23l8 4M15 38h20"/></svg>',
    tashahhud: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="20" cy="12" r="3.5"/><path d="M20 17v13l12 1M20 22l9 2 4-3M14 38h20"/></svg>',
    salam: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="12" r="3.5"/><path d="M11 12h6M31 12h6M24 17v13l10 2M14 38h20"/></svg>'
  };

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
    document.body.classList.toggle("namaz-no-voice", !hasAr);
    const note = document.getElementById("namazVoiceNote");
    if (note) {
      note.textContent = hasAr
        ? "Tap Listen on any step to hear the Arabic recitation using your device Arabic voice."
        : "Arabic Listen buttons appear automatically on devices with an Arabic voice installed.";
    }
  }

  function speakArabic(text, btn) {
    const voice = findArabicVoice();
    if (!voice || !("speechSynthesis" in window)) return false;
    const alreadySpeaking = btn.classList.contains("is-speaking");
    window.speechSynthesis.cancel();
    document.querySelectorAll(".namaz-listen-btn.is-speaking").forEach(b => b.classList.remove("is-speaking"));
    if (alreadySpeaking) return true;

    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang || "ar-SA";
    u.rate = 0.85;
    btn.classList.add("is-speaking");
    u.onend = u.onerror = function () {
      btn.classList.remove("is-speaking");
    };
    window.speechSynthesis.speak(u);
    return true;
  }

  function render() {
    const nav = document.getElementById("namazQuickNav");
    const list = document.getElementById("namazStepsList");
    const tbody = document.getElementById("namazRakatBody");
    if (!list || !tbody) return;

    // The steps in the HTML are pre-rendered for a fast first paint; this always re-renders them from
    // STEPS so the page can never show stale text.
    {
      if (nav) {
        nav.innerHTML = STEPS.map(
          s => `<a class="namaz-jump" href="#step-${esc(s.id)}">${s.num}. ${esc(s.title.split(":")[0].split("(")[0].trim())}</a>`
        ).join("") + `<a class="namaz-jump" href="#rakat-table">Rakats Table</a>`;
      }

      list.innerHTML = STEPS.map(s => {
        const recHtml = s.recitations
          .map(
            (r, idx) => `
            <div class="namaz-recite">
              <div class="namaz-recite-top">
                <span class="namaz-recite-label">${esc(r.label)}</span>
                <button type="button" class="namaz-listen-btn" data-step="${esc(s.id)}" data-idx="${idx}" aria-label="Listen to ${esc(r.label)}">🔊 Listen</button>
              </div>
              <p class="namaz-ar" lang="ar" dir="rtl">${esc(r.arabic)}</p>
              <p class="namaz-roman">${esc(r.roman)}</p>
              <p class="namaz-en">${esc(r.english)}</p>
              <p class="namaz-ref">Source: ${esc(r.reference)}</p>
            </div>`
          )
          .join("");

        return `
          <article class="namaz-step" id="step-${esc(s.id)}">
            <div class="namaz-step-head">
              <span class="namaz-posture">${POSE_SVG[s.pose] || POSE_SVG.qiyam}</span>
              <div class="namaz-step-meta">
                <p class="namaz-step-num">Step ${s.num} of ${STEPS.length}</p>
                <h2 class="namaz-step-title">${esc(s.title)}</h2>
              </div>
            </div>
            <p class="namaz-step-inst">${esc(s.instruction)}</p>
            <div class="namaz-recitations">${recHtml}</div>
          </article>`;
      }).join("");

      tbody.innerHTML = RAKATS.map(
        r => `
        <tr>
          <td><strong>${esc(r.name)}</strong></td>
          <td>${esc(r.before)}</td>
          <td>${esc(r.fard)}</td>
          <td>${esc(r.after)}</td>
          <td>${esc(r.witr)}</td>
          <td><strong>${esc(r.total)}</strong></td>
        </tr>`
      ).join("");
    }

    list.addEventListener("click", function (e) {
      const btn = e.target.closest(".namaz-listen-btn");
      if (!btn) return;
      const step = STEPS.find(s => s.id === btn.dataset.step);
      const rec = step && step.recitations[Number(btn.dataset.idx)];
      if (rec) speakArabic(rec.arabic, btn);
    });

    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(updateVoiceSupport, { timeout: 500 });
    } else {
      setTimeout(updateVoiceSupport, 60);
    }
    if ("speechSynthesis" in window && speechSynthesis.addEventListener) {
      speechSynthesis.addEventListener("voiceschanged", updateVoiceSupport);
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", render);
    } else {
      render();
    }
  }

  window.SukunNamaz = { STEPS, RAKATS, POSE_SVG };
})();
