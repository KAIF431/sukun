/* ==========================================================================
   SUKUN — Janaza Guide (janaza.html)
   Verified Quran/Hadith texts with exact references; Hanafi method noted.
   ========================================================================== */
(function () {
  "use strict";

  const DUAS = {
    death: {
      title: "Upon hearing of death or calamity",
      arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
      roman: "Innaa lillaahi wa innaa ilayhi raaji'oon.",
      english: "Indeed we belong to Allah, and indeed to Him we will return.",
      reference: "Surah Al-Baqarah 2:156 (Saheeh International)"
    },
    sana: {
      title: "1st Takbir: Sana (Hanafi practice)",
      arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَجَلَّ ثَنَاؤُكَ وَلَا إِلَهَ غَيْرُكَ",
      roman: "Subhaanakallaahumma wa bihamdika wa tabaarakasmuka wa ta'aalaa jadduka wa jalla thanaa'uka wa laa ilaaha ghayruk.",
      english:
        "Glorious You are O Allah, and with Your praise, and blessed is Your Name, and exalted is Your majesty, and great is Your praise, and none has the right to be worshipped but You.",
      reference: "Hanafi practice. Based on the Sana in Sunan Abi Dawood 775 and Jami' at-Tirmidhi 243; the words “wa jalla thanaa'uka” are added for Janaza in Hanafi books (al-Hidayah) and are not in these Hadith."
    },
    durood: {
      title: "2nd Takbir: Durood Ibrahim",
      arabic:
        "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
      roman:
        "Allaahumma salli 'alaa Muhammadin wa 'alaa aali Muhammad, kamaa sallayta 'alaa Ibraaheema wa 'alaa aali Ibraaheem, innaka Hameedun Majeed. Allaahumma baarik 'alaa Muhammadin wa 'alaa aali Muhammad, kamaa baarakta 'alaa Ibraaheema wa 'alaa aali Ibraaheem, innaka Hameedun Majeed.",
      english:
        "O Allah! Send Your Mercy on Muhammad and on the family of Muhammad, as You sent Your Mercy on Abraham and on the family of Abraham, for You are the Most Praiseworthy, the Most Glorious. O Allah! Send Your Blessings on Muhammad and the family of Muhammad, as You sent Your Blessings on Abraham and on the family of Abraham, for You are the Most Praiseworthy, the Most Glorious.",
      reference: "Sahih al-Bukhari 3370"
    },
    janazaGeneral: {
      title: "3rd Takbir: Dua for the Deceased (Abu Hurairah narration)",
      arabic:
        "اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ",
      roman:
        "Allaahummaghfir lihayyinaa wa mayyitinaa wa shaahidinaa wa ghaa'ibinaa wa sagheerinaa wa kabeerinaa wa dhakarinaa wa unthaanaa. Allaahumma man ahyaytahoo minnaa fa-ahyihi 'alal-Islaam, wa man tawaffaytahoo minnaa fatawaffahoo 'alal-Eemaan.",
      english:
        "O Allah, forgive our living and our dead, those of us who are present and those who are absent, our young and our old, our males and our females. O Allah, whomever among us You keep alive, keep him alive upon Islam, and whomever among us You cause to die, cause him to die upon faith.",
      reference: "Jami' at-Tirmidhi 1024 • Sunan Ibn Majah 1498"
    },
    janazaMuslim: {
      title: "3rd Takbir: Comprehensive Dua for the Deceased ('Awf ibn Malik narration)",
      arabic:
        "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ وَأَدْخِلْهُ الْجَنَّةَ وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ",
      roman:
        "Allaahummaghfir lahoo warhamhu wa 'aafihi wa'fu 'anhu wa akrim nuzulahoo wa wassi' mudkhalahoo waghsilhu bil-maa'i wath-thalji wal-barad, wa naqqihi minal-khataayaa kamaa naqqaytath-thawbal-abyada minad-danas, wa abdilhu daaran khayran min daarih, wa ahlan khayran min ahlih, wa zawjan khayran min zawjih, wa adkhilhul-Jannah, wa a'idh-hu min 'adhaabil-qabri wa 'adhaabin-naar.",
      english:
        "O Allah! Forgive him, have mercy upon him, give him peace and absolve him. Receive him with honour and make his grave spacious; wash him with water, snow and hail. Cleanse him from faults as Thou wouldst cleanse a white garment from impurity. Requite him with an abode more excellent than his abode, with a family better than his family, and with a mate better than his mate. Admit him to the Garden, and protect him from the torment of the grave and the torment of the Fire.",
      reference: "Sahih Muslim 963 (Book 11, Hadith 109), wording as in Hisn al-Muslim"
    },
    salam: {
      title: "4th Takbir: Salam to right and left",
      arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
      roman: "As-salaamu 'alaykum wa rahmatullaah.",
      english: "Peace be upon you, and the mercy of Allah.",
      reference: "Sunan Abi Dawood 996 • Jami' at-Tirmidhi 295"
    },
    grave: {
      title: "When lowering the deceased into the grave",
      arabic: "بِسْمِ اللَّهِ وَعَلَى سُنَّةِ رَسُولِ اللَّهِ",
      roman: "Bismillaahi wa 'alaa sunnati Rasoolillaah.",
      english: "In the name of Allah, and following the Sunnah of the Messenger of Allah.",
      reference: "Sunan Abi Dawood 3213"
    },
    condolence: {
      title: "Condolence Dua (Ta'ziyah)",
      arabic: "إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَى وَكُلٌّ عِنْدَهُ بِأَجَلٍ مُسَمَّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ",
      roman: "Inna lillaahi maa akhadha, wa lahoo maa a'taa, wa kullun 'indahoo bi-ajalin musammaa, faltasbir waltahtasib.",
      english:
        "Whatever Allah takes is for Him and whatever He gives is for Him, and everything with Him has a limited fixed term (in this world), so be patient and hope for Allah's reward.",
      reference: "Sahih al-Bukhari 1284"
    }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function reciteHtml(d) {
    return `
      <div class="jan-recite">
        <p class="jan-recite-title">${esc(d.title)}</p>
        <p class="jan-ar" lang="ar" dir="rtl">${esc(d.arabic)}</p>
        <p class="jan-roman">${esc(d.roman)}</p>
        <p class="jan-en">${esc(d.english)}</p>
        <p class="jan-ref">Source: ${esc(d.reference)}</p>
      </div>`;
  }

  function init() {
    const slots = document.querySelectorAll("[data-janaza-dua]");
    slots.forEach(el => {
      const d = DUAS[el.dataset.janazaDua];
      if (d) el.innerHTML = reciteHtml(d);
    });
    const printBtn = document.getElementById("janPrintBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        if (typeof window.print === "function") window.print();
      });
    }
  }

  window.SukunJanaza = { DUAS };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
