/* ==========================================================================
   SUKUN — Nafl, Tarawih & Eid Prayers (nafl.html)
   Reuses existing Istikhara Dua (Bukhari 1166) from window.SukunOccasionDuas.
   ========================================================================== */
(function () {
  "use strict";

  const PRAYERS = [
    {
      id: "tahajjud",
      tag: "Night Prayer (Qiyam al-Layl)",
      title: "Tahajjud",
      rakats: "2 to 8 rakats prayed in sets of 2, then Witr if not prayed after Isha (Hanafi: Witr is 3 rakats with one Salam, Dua-e-Qunut in the 3rd rakat before Ruku)",
      time: "After Isha until Fajr — best in the last third of the night",
      howto: "Pray two rakats at a time with quiet, unhurried recitation and make sincere Dua after completing your sets.",
      schoolNote: "",
      quote: "\"The Prophet (ﷺ) used to pray at night two rak`at followed by two and so on...\" And: \"Our Lord, the Blessed, the Superior, comes every night down on the nearest Heaven to us when the last third of the night remains, saying: 'Is there anyone to invoke Me, so that I may respond to invocation?...'\"",
      reference: "Surah Al-Isra 17:79 • Sahih al-Bukhari 995 & 1145"
    },
    {
      id: "duha",
      tag: "Morning Voluntary Prayer",
      title: "Duha & Ishraq",
      rakats: "2, 4, or up to 8 rakats (prayed in sets of 2)",
      time: "Ishraq begins ~15–20 mins after sunrise; Duha continues until shortly before Dhuhr",
      howto: "Perform two brief rakats after the sun rises well above the horizon (Ishraq), or 2 to 8 rakats during the forenoon (Duha).",
      schoolNote: "",
      quote: "\"...and two rak'ahs which one prays in the forenoon [Duha] will suffice [as charity from every joint].\" Also: \"Whoever prays Fajr in congregation, then sits remembering Allah until the sun has risen, then he prays two rak'ah, then for him is the reward like that of a Hajj and Umrah.\"",
      reference: "Sahih Muslim 720 • Sahih al-Bukhari 1178 • Jami' at-Tirmidhi 586 (Hasan)"
    },
    {
      id: "istikhara",
      tag: "Seeking Allah's Guidance",
      title: "Salatul Istikhara",
      rakats: "2 Nafl rakats (not at disliked makruh times)",
      time: "Any permissible time before deciding on a lawful matter",
      howto: "Pray 2 rakats Nafl with the intention of Istikhara, give Salam, and then recite the Prophetic Istikhara Dua (its opening is shown below, with a link to the full text) asking Allah for what is best.",
      schoolNote: "",
      reuseDuaId: "dua-guidance",
      reference: "Sahih al-Bukhari 1166"
    },
    {
      id: "tarawih",
      tag: "Ramadan Night Prayer",
      title: "Tarawih",
      rakats: "Hanafi practice: 20 rakats (ten sets of 2 rakats)",
      time: "Nights of Ramadan after Isha and before Witr",
      howto: "Stand with the congregation (or individually at home), praying two rakats at a time with calm recitation and short pauses between sets of four.",
      schoolNote: "Hanafi practice: 20 rakats, then Witr in congregation.",
      quote: "\"Whoever prayed at night the whole month of Ramadan out of sincere Faith and hoping for a reward from Allah, then all his previous sins will be forgiven.\" And 'Umar ibn al-Khattab gathered the companions behind Ubayy ibn Ka'b.",
      reference: "Sahih al-Bukhari 2009 & 2010"
    },
    {
      id: "eid",
      tag: "Eid al-Fitr & Eid al-Adha",
      title: "Eid Prayer",
      rakats: "2 rakats in congregation (Wajib in Hanafi fiqh), followed by the Khutbah",
      time: "After the sun rises high (~20 mins post-sunrise) until Dhuhr begins (Zawwal)",
      howto: "Hanafi method: in the 1st rakat say Takbir-e-Tahrima, recite Sana, add 3 extra Takbeers raising and dropping hands (fold on 3rd), then recite Surah Al-Fatiha and a Surah; in the 2nd rakat add 3 extra Takbeers after Qira'ah before Ruku.",
      schoolNote: "Hanafi method: 3 extra Takbeers in each rakat (6 in all). Basis: Abu Musa al-Ash'ari said the Prophet (ﷺ) said four Takbeers in the Eid prayer, as at funerals (Sunan Abi Dawood 1153, graded Hasan Sahih by Al-Albani).",
      quote: "\"The Messenger of Allah (ﷺ) used to offer the prayer of 'Id-ul-Adha and 'Id-ul-Fitr and then deliver the Khutba after the prayer.\" And before Eid al-Fitr prayer, he ate an odd number of dates.",
      reference: "Sahih al-Bukhari 957 & 953 • Sunan Abi Dawood 1153"
    }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function findDua(id) {
    if (!id) return null;
    const groups = window.SukunOccasionDuas || [];
    for (const g of groups) {
      const hit = (g.duas || []).find(d => d.id === id);
      if (hit) return hit;
    }
    return null;
  }

  function render() {
    const list = document.getElementById("naflList");
    if (!list) return;
    list.innerHTML = PRAYERS.map(p => {
      const d = findDua(p.reuseDuaId);
      const duaHtml = d
        ? `<div class="nafl-dua-box" id="istikharaDuaBox">
             <p class="nafl-dua-label">The Dua begins with:</p>
             <p class="nafl-ar" lang="ar" dir="rtl">${esc(d.arabic)}</p>
             <p class="nafl-roman">${esc(d.roman)}</p>
             <p class="nafl-en">${esc(d.en)}</p>
             <p class="nafl-ref">Source: ${esc(d.reference)}. This is the opening of the Dua. <a href="https://sunnah.com/bukhari:1166" target="_blank" rel="noopener">Read the full Istikhara Dua on sunnah.com</a>.</p>
           </div>`
        : "";

      return `
        <article class="nafl-card" id="prayer-${esc(p.id)}">
          <p class="nafl-card-tag">${esc(p.tag)}</p>
          <h2>${esc(p.title)}</h2>
          <div class="nafl-meta">
            <div class="nafl-meta-box"><span class="nafl-meta-k">Rakats</span><span class="nafl-meta-v">${esc(p.rakats)}</span></div>
            <div class="nafl-meta-box"><span class="nafl-meta-k">Time</span><span class="nafl-meta-v">${esc(p.time)}</span></div>
          </div>
          <p class="nafl-howto"><strong>How to pray:</strong> ${esc(p.howto)}</p>
          ${p.schoolNote ? `<p class="nafl-diff">${esc(p.schoolNote)}</p>` : ""}
          ${duaHtml}
          ${p.quote ? `<blockquote class="nafl-quote">${esc(p.quote)}</blockquote>` : ""}
          ${p.quote ? `<p class="nafl-ref">Source: ${esc(p.reference)}</p>` : ""}
        </article>`;
    }).join("");
  }

  window.SukunNafl = { PRAYERS, findDua };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", render);
    } else {
      render();
    }
  }
})();
