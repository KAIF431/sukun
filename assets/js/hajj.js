/* ==========================================================================
   SUKUN — Hajj & Umrah Guide (hajj.html)
   Verified Quran/Hadith texts + localStorage checklist.
   Fiqh follows the Hanafi method, with a reminder to ask a local scholar.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "sukun_hajj_checklist_v1";

  const UMRAH_STEPS = [
    {
      id: "umrah-ihram",
      badge: "Step 1 · Before Miqat",
      title: "Ihram (Purification & Intention)",
      instruction:
        "Trim nails and perform Ghusl before reaching the Miqat. Men wear two clean unstitched white cloths (Izar and Rida); women wear normal modest stitched clothing. Make the intention for Umrah in your heart and begin the Talbiyah (Hanafi method: two Rakat Sunnah al-Ihram before setting off if not a disliked prayer time).",
      arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
      roman: "Labbayk Allaahumma labbayk, labbayka laa shareeka laka labbayk, innal-hamda wan-ni'mata laka wal-mulk, laa shareeka lak.",
      english:
        "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace and sovereignty belong to You; You have no partner.",
      reference: "Sahih al-Bukhari 1549"
    },
    {
      id: "umrah-talbiyah",
      badge: "Step 2 · Journey to Makkah",
      title: "Talbiyah (Continuing Dhikr)",
      instruction:
        "Recite the Talbiyah abundantly while travelling to Masjid al-Haram until you arrive at the Ka'bah to begin Tawaf. Maintain calmness, patience, and gentle speech throughout the journey.",
      arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
      roman: "Labbayk Allaahumma labbayk, labbayka laa shareeka laka labbayk, innal-hamda wan-ni'mata laka wal-mulk, laa shareeka lak.",
      english:
        "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace and sovereignty belong to You; You have no partner.",
      reference: "Sahih al-Bukhari 1549"
    },
    {
      id: "umrah-tawaf",
      badge: "Step 3 · Around the Ka'bah",
      title: "Tawaf (7 Circuits) & Two Rakat",
      instruction:
        "Start at the Black Stone (Hajr al-Aswad) with Wudu, keeping the Ka'bah on your left. Men perform Idtiba (uncovering the right shoulder) and Raml in the first three circuits (Hanafi method). Complete 7 circuits, recite Rabbana atina between Rukn al-Yamani and Hajr al-Aswad, then pray the two Rakat of Tawaf, which are Wajib (Hanafi), near Maqam Ibrahim (or anywhere in the Haram).",
      arabic: "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
      roman: "Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa 'adhaaban-naar.",
      english:
        "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
      reference: "Surah Al-Baqarah 2:201 • Sunan Abi Dawood 1892 (Hasan)"
    },
    {
      id: "umrah-sai",
      badge: "Step 4 · Safa & Marwah",
      title: "Sa'i (7 Laps Between Safa and Marwah)",
      instruction:
        "Walk from Mount Safa to Mount Marwah (lap 1) and back from Marwah to Safa (lap 2), finishing 7 laps at Marwah. Face the Ka'bah and make heartfelt dua at Safa and Marwah; men briskly jog between the green markers if space permits.",
      arabic: "إِنَّ ٱلصَّفَا وَٱلْمَرْوَةَ مِن شَعَآئِرِ ٱللَّهِ ۖ فَمَنْ حَجَّ ٱلْبَيْتَ أَوِ ٱعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا",
      roman: "Innas-Safaa wal-Marwata min sha'aa'irillaah, faman hajjal-Bayta awi'tamara falaa junaaha 'alayhi an yattawwafa bihimaa.",
      english:
        "Indeed, as-Safa and al-Marwah are among the symbols of Allah. So whoever makes Hajj to the House or performs 'umrah - there is no blame upon him for walking between them.",
      reference: "Surah Al-Baqarah 2:158"
    },
    {
      id: "umrah-halq",
      badge: "Step 5 · Completing Umrah",
      title: "Halq or Taqsir (Shaving / Trimming Hair)",
      instruction:
        "Men shave the entire head (Halq, preferred) or trim at least a fingertip's length evenly around the head (Taqsir, Hanafi method). Women trim a fingertip's length from the ends of their hair. Ihram restrictions now end. The Prophet ﷺ made this dua three times for those who shave, and then for those who trim:",
      arabic: "اللَّهُمَّ اغْفِرْ لِلْمُحَلِّقِينَ",
      roman: "Allaahummagh-fir lil-muhalliqeen.",
      english: "O Allah, forgive those who shave their heads.",
      reference: "Sahih al-Bukhari 1728"
    }
  ];

  const HAJJ_DAYS = [
    {
      id: "hajj-day8",
      badge: "8 Dhul Hijjah · Day of Tarwiyah",
      title: "Enter Ihram & Travel to Mina",
      instruction:
        "For Hajj al-Tamattu' (Hanafi pilgrim norm after prior Umrah), enter Ihram from your Makkah residence, recite the Talbiyah abundantly, and proceed to Mina. Pray Dhuhr, Asr, Maghrib, Isha, and Fajr of the 9th in Mina (Hanafi: shorten 4-rakat Fard prayers to 2 only if you count as a traveller, i.e. your stay in Makkah is under 15 days; ask your group's scholar).",
      arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
      roman: "Labbayk Allaahumma labbayk, labbayka laa shareeka laka labbayk, innal-hamda wan-ni'mata laka wal-mulk, laa shareeka lak.",
      english:
        "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace and sovereignty belong to You; You have no partner.",
      reference: "Sahih al-Bukhari 1549"
    },
    {
      id: "hajj-day9",
      badge: "9 Dhul Hijjah · Day of Arafah",
      title: "Wuqoof at Arafah & Night at Muzdalifah",
      instruction:
        "After sunrise proceed to Arafah. Spend the afternoon until sunset facing the Qibla in sincere dua, repentance, and dhikr — Wuqoof at Arafah is the core pillar of Hajj. After sunset (without praying Maghrib at Arafah), travel calmly to Muzdalifah and combine Maghrib and Isha together at Isha time (Hanafi method), resting there under the sky.",
      arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
      roman: "Laa ilaaha illallaahu wahdahoo laa shareeka lah, lahul-mulku wa lahul-hamdu wa huwa 'alaa kulli shay'in qadeer.",
      english:
        "None has the right to be worshipped but Allah, Alone, without partner, to Him belongs all that exists, and to Him belongs the Praise, and He is powerful over all things.",
      reference: "Jami' at-Tirmidhi 3585 (Hasan)"
    },
    {
      id: "hajj-day10",
      badge: "10 Dhul Hijjah · Yawm an-Nahr",
      title: "Rami (Aqabah), Hady, Halq/Taqsir & Tawaf al-Ifadah",
      instruction:
        "Pray Fajr early at Muzdalifah, collect small pebbles, and head to Mina. Perform four rites in order (Hanafi method): (1) Stone Jamrah al-Aqabah with 7 pebbles saying Allahu Akbar with each throw (Sahih al-Bukhari 1751); (2) Offer Hady (sacrifice for Tamattu'/Qiran); (3) Halq or Taqsir (most Ihram rules end); (4) Tawaf al-Ifadah (with Hajj Sa'i).",
      arabic: "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
      roman: "Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa 'adhaaban-naar.",
      english:
        "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
      reference: "Surah Al-Baqarah 2:201"
    },
    {
      id: "hajj-day11",
      badge: "11 Dhul Hijjah · Tashreeq Day 1",
      title: "Stone All Three Jamarat After Zawal",
      instruction:
        "Stay in Mina and, after midday (Zawal), stone all three Jamarat in order — Sughra (small), Wusta (middle), and Aqabah (large) — throwing 7 pebbles at each. Pause facing the Qibla to make dua after the first and second Jamarat (not after the third).",
      arabic: "اللَّهُ أَكْبَرُ",
      roman: "Allaahu Akbar.",
      english: "Allah is the Greatest.",
      reference: "Sahih al-Bukhari 1751"
    },
    {
      id: "hajj-day12",
      badge: "12 Dhul Hijjah · Tashreeq Day 2",
      title: "Stone Three Jamarat (Option to Depart Mina)",
      instruction:
        "After Zawal, stone all three Jamarat again with 7 pebbles each. If leaving Mina early, depart before Maghrib sunset; otherwise remain in Mina for the 13th.",
      arabic: "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
      roman: "Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa 'adhaaban-naar.",
      english:
        "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
      reference: "Surah Al-Baqarah 2:201"
    },
    {
      id: "hajj-day13",
      badge: "13 Dhul Hijjah · Tashreeq Day 3 & Departure",
      title: "Final Stoning (if staying) & Farewell Tawaf (Wada)",
      instruction:
        "If still in Mina at dawn on the 13th, stone all three Jamarat after Zawal (Hanafi method: obligatory to stone if present after Subh Sadiq). Before leaving Makkah for home, perform the 7-circuit Farewell Tawaf (Tawaf al-Wada — Wajib for non-residents in Hanafi fiqh). The Prophet ﷺ told pilgrims to make the Ka'bah their last stop, excusing women in menses (Sahih al-Bukhari 1755). Recite between the Yemeni corner and the Black Stone:",
      arabic: "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
      roman: "Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa 'adhaaban-naar.",
      english:
        "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
      reference: "Surah Al-Baqarah 2:201 • Sunan Abi Dawood 1892 (Hasan)"
    }
  ];

  let activeTab = "umrah";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function loadChecked() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }
  function saveChecked(ids) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ids)); } catch (e) {}
  }

  function render() {
    const listEl = document.getElementById("hajjList");
    const progEl = document.getElementById("hajjProgressText");
    if (!listEl) return;

    const items = activeTab === "hajj" ? HAJJ_DAYS : UMRAH_STEPS;
    const checked = new Set(loadChecked());
    const doneInTab = items.filter(x => checked.has(x.id)).length;
    if (progEl) progEl.textContent = `${doneInTab} / ${items.length} steps ticked`;

    listEl.innerHTML = items.map(item => {
      const done = checked.has(item.id);
      return `
        <article class="hajj-card${done ? " is-done" : ""}">
          <div class="hajj-card-head">
            <div>
              <p class="hajj-day-tag">${esc(item.badge)}</p>
              <h2 class="hajj-card-title">${esc(item.title)}</h2>
            </div>
            <button type="button" class="hajj-check-btn" data-id="${esc(item.id)}" aria-pressed="${done}">${done ? "✓ Done" : "Mark done"}</button>
          </div>
          <p class="hajj-inst">${esc(item.instruction)}</p>
          <div class="hajj-dua-box">
            <p class="hajj-ar" lang="ar" dir="rtl">${esc(item.arabic)}</p>
            <p class="hajj-roman">${esc(item.roman)}</p>
            <p class="hajj-en">${esc(item.english)}</p>
            <p class="hajj-ref">Source: ${esc(item.reference)}</p>
          </div>
        </article>`;
    }).join("");
  }

  function syncChecklistDom() {
    const listEl = document.getElementById("hajjList");
    const progEl = document.getElementById("hajjProgressText");
    if (!listEl) return;
    const items = activeTab === "hajj" ? HAJJ_DAYS : UMRAH_STEPS;
    const checked = new Set(loadChecked());
    const doneInTab = items.filter(x => checked.has(x.id)).length;
    if (progEl) progEl.textContent = `${doneInTab} / ${items.length} steps ticked`;
    listEl.querySelectorAll(".hajj-card").forEach(card => {
      const btn = card.querySelector(".hajj-check-btn");
      if (!btn) return;
      const done = checked.has(btn.dataset.id);
      card.classList.toggle("is-done", done);
      btn.setAttribute("aria-pressed", String(done));
      btn.textContent = done ? "✓ Done" : "Mark done";
    });
  }

  function init() {
    document.querySelectorAll(".hajj-tab").forEach(btn => {
      btn.addEventListener("click", function () {
        activeTab = btn.dataset.tab === "hajj" ? "hajj" : "umrah";
        document.querySelectorAll(".hajj-tab").forEach(b => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        render();
      });
    });

    const listEl = document.getElementById("hajjList");
    if (listEl) {
      listEl.addEventListener("click", function (e) {
        const b = e.target.closest(".hajj-check-btn");
        if (!b) return;
        const set = new Set(loadChecked());
        if (set.has(b.dataset.id)) set.delete(b.dataset.id);
        else set.add(b.dataset.id);
        saveChecked(Array.from(set));
        syncChecklistDom();
      });
    }

    const resetBtn = document.getElementById("hajjReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        const items = activeTab === "hajj" ? HAJJ_DAYS : UMRAH_STEPS;
        const removeIds = new Set(items.map(x => x.id));
        saveChecked(loadChecked().filter(id => !removeIds.has(id)));
        syncChecklistDom();
      });
    }

    // The Umrah steps in the HTML are pre-rendered for a fast first paint; render() replaces them from
    // the data here, so the page can never show stale text.
    render();
  }

  window.SukunHajj = { UMRAH_STEPS, HAJJ_DAYS };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
