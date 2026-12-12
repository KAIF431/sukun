/* ==========================================================================
   SUKUN — Basic Tajweed Guide (tajweed.html)
   Quran Arabic & translations are NEVER hand-typed; every example loads from
   window.SukunQuranDatabase (assets/js/surahs.js) or api.alquran.cloud.
   Audio uses Sukun's existing EveryAyah reciter links.
   ========================================================================== */
(function () {
  "use strict";

  const RECITER_KEY = "sukun_reciter_v1";
  const RECITER_MAP = {
    alafasy: { name: "Mishary Rashid Alafasy", folder: "Alafasy_128kbps" },
    basit: { name: "Abdul Basit Abdus Samad", folder: "Abdul_Basit_Murattal_192kbps" },
    sudais: { name: "Abdur-Rahman As-Sudais", folder: "Abdurrahmaan_As-Sudais_192kbps" },
    ghamdi: { name: "Saad Al-Ghamdi", folder: "Ghamadi_40kbps" },
    maher: { name: "Maher Al-Muaiqly", folder: "MaherAlMuaiqly128kbps" },
    husary: { name: "Mahmoud Khalil Al-Husary", folder: "Husary_128kbps" },
    minshawi: { name: "Muhammad Siddiq Al-Minshawi", folder: "Minshawy_Murattal_128kbps" }
  };

  function getSavedReciter() {
    try {
      const id = localStorage.getItem(RECITER_KEY);
      if (id && RECITER_MAP[id]) return RECITER_MAP[id];
    } catch (e) {}
    return RECITER_MAP.alafasy;
  }

  function pad3(n) {
    return String(n).padStart(3, "0");
  }

  function getAudioUrl(surah, ayah) {
    const rec = getSavedReciter();
    return `https://everyayah.com/data/${rec.folder}/${pad3(surah)}${pad3(ayah)}.mp3`;
  }

  const RULES = [
    {
      id: "harakat",
      group: "Vowel Signs",
      title: "Harakat (Short Vowels: Fathah, Kasrah, Dammah)",
      explain: "Harakat give each consonant a short, clean 1-beat vowel: Fathah makes a quick 'a' sound above the letter, Kasrah makes an 'i' sound below it, and Dammah makes a 'u' sound like a small waw above it.",
      letters: "Marks: ـَ (Fathah) · ـِ (Kasrah) · ـُ (Dammah)",
      surah: 55,
      ayah: 1,
      focus: "Surah Ar-Rahman 55:1 — notice the crisp Dammah on the ending Noon."
    },
    {
      id: "madd",
      group: "Elongation",
      title: "Madd (Lengthening a Vowel)",
      explain: "A vowel followed by a quiet Alif, Ya, or Waw is held for 2 natural counts (Madd Asli). When a Hamza follows, hold it for 4–5 counts; when a Shaddah or Sukoon follows, hold it for 6 counts. The wavy Madd mark (ٓ) shows where to lengthen.",
      letters: "Letters: ا · و · ي (marked with ٓ when extended)",
      surah: 18,
      ayah: 1,
      focus: "Surah Al-Kahf 18:1 — stretch the Madd sign smoothly before the following Hamza."
    },
    {
      id: "izhar",
      group: "Noon Sakinah & Tanween",
      title: "Izhar (Clear Pronunciation)",
      explain: "When Noon Sakinah (نْ) or Tanween is followed by one of the six throat letters, pronounce the 'n' sound clearly and directly without extra nasal hum or pause.",
      letters: "Throat letters: ء · هـ · ع · ح · غ · خ",
      surah: 18,
      ayah: 2,
      focus: "Surah Al-Kahf 18:2 — pronounce the ending Tanween clearly before the throat letter Ha (ح)."
    },
    {
      id: "idgham",
      group: "Noon Sakinah & Tanween",
      title: "Idgham (Merging)",
      explain: "When Noon Sakinah or Tanween meets any of the six letters in 'Yarmaloon', the 'n' merges smoothly into the following letter — with nasal hum (Ghunnah) for ي ن م و, and without hum for ل ر.",
      letters: "Merging letters: ي · ر · م · ل · و · ن",
      surah: 36,
      ayah: 4,
      focus: "Surah Yaseen 36:4 — merge the Tanween smoothly into the following Meem (م) with gentle Ghunnah."
    },
    {
      id: "iqlab",
      group: "Noon Sakinah & Tanween",
      title: "Iqlab (Turning to a Soft Meem)",
      explain: "When Noon Sakinah or Tanween is followed immediately by Baa (ب), turn the 'n' sound lightly into a soft 'm' (marked in Uthmani Mushaf with a small ۢ م above) while closing the lips gently.",
      letters: "Trigger letter: ب",
      surah: 67,
      ayah: 13,
      focus: "Surah Al-Mulk 67:13 — watch the small raised Meem sign above the Tanween before Baa (ب)."
    },
    {
      id: "ikhfa",
      group: "Noon Sakinah & Tanween",
      title: "Ikhfa (Soft Nasal Concealment)",
      explain: "Before the remaining 15 Arabic consonants, keep the tongue slightly away from the roof of the mouth while holding a gentle 2-count nasal sound (Ghunnah) between clear Izhar and full Idgham.",
      letters: "Applies before the 15 letters outside Izhar, Idgham, and Iqlab",
      surah: 36,
      ayah: 5,
      focus: "Surah Yaseen 36:5 — hold the bare Noon lightly with Ghunnah before the following letter Zay (ز)."
    },
    {
      id: "qalqalah",
      group: "Consonant Bounce",
      title: "Qalqalah (Echoing Release)",
      explain: "Five letters produce a light echoing bounce when they carry a Sukoon (or when stopping on them at the end of an Ayah), keeping the consonant crisp instead of muffled.",
      letters: "Letters: ق · ط · ب · ج · د (Qutbu Jaddin)",
      surah: 18,
      ayah: 2,
      focus: "Surah Al-Kahf 18:2 — notice the light echoing release on Jeem (ج) carrying Sukoon."
    },
    {
      id: "heavy",
      group: "Letter Fullness",
      title: "Heavy Letters (Tafkheem)",
      explain: "Seven letters are always pronounced with the back of the tongue raised so the sound feels deep and full rather than thin or flat.",
      letters: "Always heavy: خ · ص · ض · غ · ط · ق · ظ",
      surah: 56,
      ayah: 1,
      focus: "Surah Al-Waqi'ah 56:1 — give a full, deep pronunciation to the heavy letter Qaf (ق)."
    }
  ];

  function findLocalAyah(surahNum, ayahNum) {
    const db = window.SukunQuranDatabase;
    if (!db) return null;
    for (const key of Object.keys(db)) {
      const s = db[key];
      if (s && s.number === surahNum && Array.isArray(s.ayahs)) {
        const hit = s.ayahs.find(a => a.ayahNumber === ayahNum);
        if (hit) {
          return {
            surah: surahNum,
            ayah: ayahNum,
            surahTitle: s.title,
            arabic: hit.arabic,
            english: hit.english
          };
        }
      }
    }
    return null;
  }

  async function resolveAyah(surahNum, ayahNum) {
    const local = findLocalAyah(surahNum, ayahNum);
    if (local) return local;
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/editions/quran-uthmani,en.sahih`);
      if (!res.ok) return null;
      const json = await res.json();
      const ar = json && json.data && json.data[0];
      const en = json && json.data && json.data[1];
      if (!ar || !ar.text) return null;
      return {
        surah: surahNum,
        ayah: ayahNum,
        surahTitle: (ar.surah && ar.surah.englishName) || `Surah ${surahNum}`,
        arabic: ar.text,
        english: (en && en.text) || ""
      };
    } catch (e) {
      return null;
    }
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  let currentAudio = null;
  let currentBtn = null;

  function stopAudio() {
    if (currentAudio) {
      try { currentAudio.pause(); } catch (e) {}
      currentAudio = null;
    }
    if (currentBtn) {
      currentBtn.classList.remove("is-playing");
      currentBtn.textContent = "▶ Listen";
      currentBtn = null;
    }
  }

  function playAyah(surah, ayah, btn) {
    const wasSame = currentBtn === btn;
    stopAudio();
    if (wasSame) return;

    const status = document.getElementById("tajAudioStatus");
    const rec = getSavedReciter();
    const url = getAudioUrl(surah, ayah);
    const audio = new Audio(url);
    currentAudio = audio;
    currentBtn = btn;
    btn.classList.add("is-playing");
    btn.textContent = "■ Stop";
    if (status) status.textContent = `Playing Ayah ${surah}:${ayah} (${rec.name})...`;

    audio.addEventListener("ended", () => {
      if (currentAudio !== audio) return;
      stopAudio();
      if (status) status.textContent = "Finished Ayah recitation.";
    });
    audio.addEventListener("error", () => {
      if (currentAudio !== audio) return;
      stopAudio();
      if (status) status.textContent = "Could not load audio offline or from EveryAyah right now.";
    });
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch((err) => {
        if (currentAudio !== audio) return;
        if (err && err.name === "AbortError") return;
        stopAudio();
        if (status) status.textContent = "Audio playback requires network access to EveryAyah.";
      });
    }
  }

  async function render() {
    const grid = document.getElementById("tajRulesGrid");
    if (!grid) return;
    const resolved = await Promise.all(RULES.map(r => resolveAyah(r.surah, r.ayah)));

    grid.innerHTML = RULES.map((r, i) => {
      const ex = resolved[i];
      const refText = `Quran ${r.surah}:${r.ayah}`;
      return `
        <article class="taj-card" id="rule-${esc(r.id)}">
          <p class="taj-card-tag">${esc(r.group)}</p>
          <h2>${esc(r.title)}</h2>
          <p class="taj-explain">${esc(r.explain)}</p>
          <p class="taj-letters">${esc(r.letters)}</p>
          <div class="taj-example">
            <div class="taj-ex-head">
              <a class="taj-ex-ref" href="index.html#read=${r.surah}:${r.ayah}">${esc(refText)} (${ex ? esc(ex.surahTitle) : "Verified Ayah"}) →</a>
              <button type="button" class="taj-listen-btn" data-surah="${r.surah}" data-ayah="${r.ayah}" aria-label="Listen to ${esc(refText)}">▶ Listen</button>
            </div>
            ${ex
              ? `<p class="taj-ar" lang="ar" dir="rtl">${esc(ex.arabic)}</p>
                 <p class="taj-en">${esc(ex.english)}</p>`
              : `<p class="taj-en">Example Ayah ${esc(refText)} loads from Sukun's Quran data or alquran.cloud when connected.</p>`}
            <p class="taj-focus-note">${esc(r.focus)}</p>
          </div>
        </article>`;
    }).join("");

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest(".taj-listen-btn");
      if (!btn) return;
      playAyah(Number(btn.dataset.surah), Number(btn.dataset.ayah), btn);
    });
  }

  window.SukunTajweed = { RULES, getAudioUrl, findLocalAyah, resolveAyah };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", render);
    } else {
      render();
    }
  }
})();
