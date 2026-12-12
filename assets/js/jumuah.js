/* ==========================================================================
   SUKUN — Jumu'ah Sunnah Checklist (jumuah.html)
   Verified Hadith references only; Friday-resetting localStorage ticks.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "sukun_jumuah_checklist_v1";

  const ITEMS = [
    {
      id: "ghusl",
      title: "Take a Friday bath (Ghusl)",
      desc: "Wash thoroughly before leaving for the Friday prayer. In Hanafi fiqh, the Friday Ghusl is Sunnah Mu'akkadah.",
      quote: "Allah's Messenger (ﷺ) said, \"Anyone of you attending the Friday (prayers) should take a bath.\"",
      reference: "Sahih al-Bukhari 877"
    },
    {
      id: "clothes",
      title: "Wear clean, best clothes",
      desc: "Put on your cleanest, best permissible attire for the congregation.",
      quote: "The Messenger of Allah (ﷺ) said: \"If anyone takes a bath on Friday, puts on his best clothes, applies a touch of perfume if has any, then goes to congregational prayer (in the mosque)...\"",
      reference: "Sunan Abi Dawood 343 (Graded Hasan by Al-Albani & Shuaib Al Arnaut) • Sahih al-Bukhari 883"
    },
    {
      id: "miswak",
      title: "Clean teeth with Miswak (Siwak)",
      desc: "Clean the mouth and teeth with Siwak before entering prayer.",
      quote: "The Prophet (ﷺ) said, \"The taking of a bath on Friday is compulsory for every male Muslim who has attained the age of puberty and (also) the cleaning of his teeth with Siwak, and the using of perfume if it is available.\"",
      reference: "Sahih al-Bukhari 880 & 887"
    },
    {
      id: "perfume",
      title: "Apply perfume (Attar / scent)",
      desc: "Use non-intoxicating fragrance if available when preparing for Jumu'ah.",
      quote: "\"...purifies himself as much as he can, then uses his (hair) oil or perfumes himself with the scent of his house, then proceeds (for the Jumua prayer)...\"",
      reference: "Sahih al-Bukhari 883 & 880"
    },
    {
      id: "early",
      title: "Go early to the Masjid",
      desc: "Arrive early, walk calmly, and sit without stepping over others.",
      quote: "\"Any person who takes a bath on Friday like the bath of Janaba and then goes for the prayer (in the first hour i.e. early), it is as if he had sacrificed a camel (in Allah's cause)...\"",
      reference: "Sahih al-Bukhari 881"
    },
    {
      id: "kahf",
      title: "Recite Surah Al-Kahf",
      desc: "Reading Surah Al-Kahf on Friday is a well-known Sunnah. Open it in Sukun's Quran reader.",
      quote: "",
      reference: "Reported by al-Hakim (al-Mustadrak) and al-Bayhaqi; graded Sahih by al-Albani (Sahih al-Jami' 6470)",
      actionLabel: "Read Surah Al-Kahf →",
      actionHref: "index.html#read=18:1"
    },
    {
      id: "durood",
      title: "Send plentiful Durood on the Prophet ﷺ",
      desc: "Increase Salawat (blessings) upon the Messenger of Allah ﷺ throughout Friday.",
      quote: "The Prophet (ﷺ) said: \"Among the most excellent of your days is Friday... so invoke more blessings on me that day, for your blessings will be submitted to me.\"",
      reference: "Sunan Abi Dawood 1047 (Graded Sahih by Al-Albani) • Sunan an-Nasa'i 1374 (Graded Sahih by Al-Albani)"
    },
    {
      id: "dua-hour",
      title: "Make Dua between Asr and Maghrib",
      desc: "Devote the final hour after Asr to sincere supplication.",
      quote: "The Prophet (ﷺ) said: \"Friday is divided into twelve hours. Amongst them there is an hour in which a Muslim does not ask Allah for anything but He gives it to him. So seek it in the last hour after the afternoon prayer.\"",
      reference: "Sunan Abi Dawood 1048 (Graded Sahih by Al-Albani) • Sunan an-Nasa'i 1389 (Graded Sahih by Al-Albani) • On the hour of acceptance on Friday: Sahih al-Bukhari 935"
    }
  ];

  function currentFridayKey(now) {
    const d = now ? new Date(now.getTime()) : new Date();
    const diff = (d.getDay() - 5 + 7) % 7;
    d.setDate(d.getDate() - diff);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${dd}`;
  }

  function loadState(now) {
    const fk = currentFridayKey(now);
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && raw.fridayKey === fk && raw.done && typeof raw.done === "object") {
        return { fridayKey: fk, done: raw.done };
      }
    } catch (e) {}
    return { fridayKey: fk, done: {} };
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function updateProgress(state) {
    const count = ITEMS.filter(it => Boolean(state.done[it.id])).length;
    const textEl = document.getElementById("jumProgressText");
    const fillEl = document.getElementById("jumBarFill");
    const badgeEl = document.getElementById("jumWeekBadge");
    if (textEl) textEl.textContent = `${count} of ${ITEMS.length} completed`;
    if (fillEl) fillEl.style.width = `${Math.round((count / ITEMS.length) * 100)}%`;
    if (badgeEl) badgeEl.textContent = `Week of Friday ${state.fridayKey}`;
  }

  function render() {
    const listEl = document.getElementById("jumChecklist");
    if (!listEl) return;
    let state = loadState();
    saveState(state);

    listEl.innerHTML = ITEMS.map(it => {
      const checked = Boolean(state.done[it.id]);
      const cbId = `jum-cb-${it.id}`;
      return `
        <article class="jum-item${checked ? " is-done" : ""}" data-id="${esc(it.id)}">
          <label class="jum-check-row" for="${cbId}">
            <input class="jum-checkbox" type="checkbox" id="${cbId}" data-id="${esc(it.id)}"${checked ? " checked" : ""}>
            <div>
              <h2 class="jum-item-title">${esc(it.title)}</h2>
              <p class="jum-item-desc">${esc(it.desc)}</p>
            </div>
          </label>
          ${it.quote ? `<blockquote class="jum-quote">${esc(it.quote)}</blockquote>` : ""}
          <p class="jum-ref">Source: ${esc(it.reference)}</p>
          ${it.actionHref ? `<a class="jum-inline-link" href="${esc(it.actionHref)}">${esc(it.actionLabel)}</a>` : ""}
        </article>`;
    }).join("");

    updateProgress(state);

    listEl.addEventListener("change", function (e) {
      const cb = e.target.closest(".jum-checkbox");
      if (!cb) return;
      const fresh = loadState();
      if (fresh.fridayKey !== state.fridayKey) {
        // Page was left open into a new week: redraw every tick from the fresh state first.
        listEl.querySelectorAll(".jum-checkbox").forEach(other => {
          if (other === cb) return;
          const on = Boolean(fresh.done[other.dataset.id]);
          other.checked = on;
          const otherCard = other.closest(".jum-item");
          if (otherCard) otherCard.classList.toggle("is-done", on);
        });
      }
      state = fresh;
      state.done[cb.dataset.id] = cb.checked;
      saveState(state);
      const card = cb.closest(".jum-item");
      if (card) card.classList.toggle("is-done", cb.checked);
      updateProgress(state);
      const live = document.getElementById("jumLiveStatus");
      if (live) {
        const count = ITEMS.filter(it => Boolean(state.done[it.id])).length;
        live.textContent = `${count} of ${ITEMS.length} Friday Sunnahs completed.`;
      }
    });

    const resetBtn = document.getElementById("jumResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = { fridayKey: currentFridayKey(), done: {} };
        saveState(state);
        listEl.querySelectorAll(".jum-checkbox").forEach(cb => {
          cb.checked = false;
          const card = cb.closest(".jum-item");
          if (card) card.classList.remove("is-done");
        });
        updateProgress(state);
        const live = document.getElementById("jumLiveStatus");
        if (live) live.textContent = "Checklist ticks cleared for this week.";
      });
    }
  }

  window.SukunJumuah = { STORAGE_KEY, ITEMS, currentFridayKey, loadState, saveState };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", render);
    } else {
      render();
    }
  }
})();
