/* ==========================================================================
   SUKUN — Masnoon Daily Routine (routine.html)
   Reuses exact verified Duas from window.SukunOccasionDuas (duas-data.js).
   Saves today's Sunnah checklist in localStorage keyed by local calendar day.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "sukun_routine_v1";

  const TIMELINE = [
    { id: "wake", time: "Dawn · Waking up", label: "Wake up remembering Allah", duaId: "dua-so-kar-uthna", note: "Sit up calmly, rub sleep from your eyes, and thank Allah for another day." },
    { id: "toilet-in", time: "Morning · Restroom", label: "Enter the washroom with left foot", duaId: "dua-toilet-dakhil", note: "Recite the brief protection dua silently before stepping inside." },
    { id: "toilet-out", time: "Morning · Restroom", label: "Leave the washroom with right foot", duaId: "dua-toilet-nikal", note: "Seek Allah's forgiveness upon stepping out cleanly." },
    { id: "wudu", time: "Preparation for Prayer", label: "Perform Wudu & make Dua", duaId: "dua-wudu-baad", note: "Perform ablution with care without wasting water, then look up/pause and recite Shahadah and Dua." },
    { id: "mirror", time: "Dressing & Grooming", label: "Look in the mirror with gratitude", duaId: "dua-aaina", note: "Thank Allah for well-formed creation and ask Him to beautify your character." },
    { id: "clothes", time: "Dressing", label: "Wear clean clothes (right side first)", duaId: "dua-kapde", note: "Begin putting on garments from the right and thank Allah when wearing something new." },
    { id: "leave-home", time: "Heading out", label: "Leave home trusting Allah", duaId: "dua-ghar-bahar", note: "Step out with the left foot, placing full reliance on Allah." },
    { id: "masjid-in", time: "Prayer at Masjid", label: "Enter the masjid with right foot", duaId: "dua-masjid-dakhil", note: "Ask Allah to open the gates of His mercy." },
    { id: "masjid-out", time: "Prayer at Masjid", label: "Leave the masjid with left foot", duaId: "dua-masjid-nikal", note: "Ask Allah for His bounty as you return to daily work." },
    { id: "eat-before", time: "Meals", label: "Eat with Bismillah & right hand", duaId: "dua-khana-pehle", note: "Wash hands, say Bismillah aloud, and eat from the food closest to you." },
    { id: "water", time: "Hydration", label: "Drink seated in three breaths", duaId: "dua-pani-peena", note: "Say Bismillah before drinking and Alhamdulillah afterwards." },
    { id: "eat-after", time: "Meals", label: "Praise Allah after finishing", duaId: "dua-khana-baad", note: "Thank Allah for providing nourishment effortlessly." },
    { id: "enter-home", time: "Evening · Returning", label: "Enter home with Salam & Dua", duaId: "dua-ghar-dakhil", note: "Step in with the right foot, remember Allah, and greet your family with Salam." },
    { id: "sleep", time: "Night · Rest", label: "Sleep on your right side with Wudu", duaId: "dua-sone-ki", note: "Dust the bed three times, perform Wudu, lie on your right side, and recite the Sunnah dua." }
  ];

  function todayKey(d) {
    d = d || new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadTodayState(dayStr) {
    const key = dayStr || todayKey();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && raw.date === key && Array.isArray(raw.done)) return raw.done;
    } catch (e) {}
    return [];
  }

  function saveTodayState(doneIds, dayStr) {
    const key = dayStr || todayKey();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: key, done: doneIds }));
    } catch (e) {}
  }

  function buildDuaMap() {
    const map = new Map();
    const groups = window.SukunOccasionDuas || [];
    groups.forEach(g => {
      (g.duas || []).forEach(d => map.set(d.id, d));
    });
    return map;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render() {
    const listEl = document.getElementById("routineTimeline");
    const countEl = document.getElementById("routineCount");
    if (!listEl) return;

    const duaMap = buildDuaMap();
    const doneSet = new Set(loadTodayState());
    if (countEl) countEl.textContent = `${doneSet.size} / ${TIMELINE.length} Sunnah steps ticked today`;

    listEl.innerHTML = TIMELINE.map(step => {
      const dua = duaMap.get(step.duaId);
      const done = doneSet.has(step.id);
      const duaHtml = dua
        ? `<div class="routine-dua">
            <p class="routine-ar" lang="ar" dir="rtl">${esc(dua.arabic)}</p>
            <p class="routine-roman">${esc(dua.roman)}</p>
            <p class="routine-en">${esc(dua.en)}</p>
            <div class="routine-dua-foot">
              <p class="routine-ref">Source: ${esc(dua.reference)}</p>
              <a class="routine-link" href="duas.html#${esc(dua.id)}">Open in Duas →</a>
            </div>
          </div>`
        : "";

      return `
        <article class="routine-item${done ? " is-done" : ""}" id="rt-${esc(step.id)}">
          <div class="routine-item-head">
            <div>
              <p class="routine-moment">${esc(step.time)}</p>
              <h2 class="routine-item-title">${esc(step.label)}</h2>
            </div>
            <button type="button" class="routine-tick" data-id="${esc(step.id)}" aria-pressed="${done}">${done ? "✓ Done today" : "Tick today"}</button>
          </div>
          <p class="routine-note">${esc(step.note)}</p>
          ${duaHtml}
        </article>`;
    }).join("");
  }

  function init() {
    render();
    const listEl = document.getElementById("routineTimeline");
    if (listEl) {
      listEl.addEventListener("click", function (e) {
        const b = e.target.closest(".routine-tick");
        if (!b) return;
        const set = new Set(loadTodayState());
        if (set.has(b.dataset.id)) set.delete(b.dataset.id);
        else set.add(b.dataset.id);
        saveTodayState(Array.from(set));
        render();
      });
    }
    const resetBtn = document.getElementById("routineReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        saveTodayState([]);
        render();
      });
    }
  }

  window.SukunRoutine = { TIMELINE, todayKey, loadTodayState, saveTodayState };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
