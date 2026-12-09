/* ==========================================================================
   SUKUN — 99 Names Flashcard & Quiz (names-quiz.html)
   Data comes EXCLUSIVELY from window.SukunAsmaData (assets/js/asma-data.js).
   Saves best score in localStorage; supports "Retry wrong ones" mode.
   ========================================================================== */
(function () {
  "use strict";

  const BEST_KEY = "sukun_names_quiz_best_v1";

  function shuffle(arr, rng) {
    const out = arr.slice();
    const rand = rng || Math.random;
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function buildQuestion(target, allNames, rng) {
    const pool = allNames.filter(n => n.n !== target.n && n.en !== target.en);
    const distractors = shuffle(pool, rng).slice(0, 3);
    const options = shuffle([target].concat(distractors), rng).map(item => ({
      n: item.n,
      en: item.en,
      isCorrect: item.n === target.n
    }));
    return { target, options };
  }

  function loadBest() {
    try {
      const b = JSON.parse(localStorage.getItem(BEST_KEY) || "null");
      if (b && typeof b.score === "number" && typeof b.total === "number") return b;
    } catch (e) {}
    return null;
  }

  function saveBestIfHigher(score, total) {
    if (!total) return false;
    const pct = Math.round((score / total) * 100);
    const prev = loadBest();
    const prevPct = prev && prev.total ? Math.round((prev.score / prev.total) * 100) : -1;
    if (!prev || pct > prevPct || (pct === prevPct && score > prev.score)) {
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify({ score, total, pct }));
      } catch (e) {}
      return true;
    }
    return false;
  }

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

  function speakArabic(text) {
    const voice = findArabicVoice();
    if (!voice || !("speechSynthesis" in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang || "ar-SA";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
    return true;
  }

  window.SukunNamesQuiz = { BEST_KEY, shuffle, buildQuestion, loadBest, saveBestIfHigher };

  if (typeof document === "undefined" || !document.getElementById("namesQuizApp")) return;

  const DATA = (window.SukunAsmaData && Array.isArray(window.SukunAsmaData.names))
    ? window.SukunAsmaData.names
    : [];

  let mode = "quiz"; // "quiz" | "flashcards"
  let roundSize = 10;
  let quizDeck = [];
  let quizIndex = 0;
  let score = 0;
  let answered = false;
  let wrongItems = [];
  let flashIndex = 0;
  let flashList = DATA.slice();
  let flashRevealed = false;

  function announceStatus(msg) {
    const el = document.getElementById("nqLiveStatus");
    if (!el) return;
    el.textContent = msg;
  }

  let isRetry = false;

  function startQuiz(customItems, focusSel) {
    const source = customItems && customItems.length
      ? customItems.slice()
      : shuffle(DATA).slice(0, Math.min(roundSize, DATA.length));
    isRetry = Boolean(customItems && customItems.length);
    quizDeck = source;
    quizIndex = 0;
    score = 0;
    answered = false;
    wrongItems = [];
    renderQuiz(focusSel);
  }

  function updateBestBadge() {
    const el = document.getElementById("nqBestBadge");
    if (!el) return;
    const best = loadBest();
    el.textContent = best ? `Best Score: ${best.score}/${best.total} (${best.pct}%)` : "Best Score: —";
  }

  function renderQuiz(focusSel) {
    const panel = document.getElementById("nqQuizPanel");
    if (!panel) return;
    if (!DATA.length) {
      panel.innerHTML = "<p>Could not load Names data.</p>";
      return;
    }

    if (quizIndex >= quizDeck.length) {
      const total = quizDeck.length;
      const pct = Math.round((score / total) * 100);
      const isNewBest = isRetry ? false : saveBestIfHigher(score, total);
      updateBestBadge();

      const missedHtml = wrongItems.length
        ? `<h3 style="margin:18px 0 8px;text-align:left;font-size:1rem;">Names to review (${wrongItems.length})</h3>
           <ul class="nq-missed-list">${wrongItems
             .map(
               w => `<li class="nq-missed-item"><div><strong>${esc(w.tr)}</strong><br><span style="font-size:0.9rem;color:#1e354a;">${esc(w.en)}</span></div><span class="nq-missed-ar" lang="ar" dir="rtl">${esc(w.ar)}</span></li>`
             )
             .join("")}</ul>`
        : `<p style="color:#0d5c75;font-weight:700;">MashaAllah! All ${total} answered right.</p>`;

      panel.innerHTML = `
        <div class="nq-summary">
          <p class="nq-num-pill">${isNewBest ? "New Best Score!" : "Round Complete"}</p>
          <p class="nq-summary-score">${score} / ${total} (${pct}%)</p>
          <div class="nq-summary-actions">
            ${wrongItems.length ? `<button type="button" class="nq-btn" id="nqRetryWrong">Retry wrong ones (${wrongItems.length})</button>` : ""}
            <button type="button" class="${wrongItems.length ? "nq-btn-ghost" : "nq-btn"}" id="nqPlayAgain">Play new round</button>
          </div>
          ${missedHtml}
        </div>`;

      const retryBtn = document.getElementById("nqRetryWrong");
      if (retryBtn) retryBtn.addEventListener("click", () => startQuiz(wrongItems, ".nq-opt"));
      const againBtn = document.getElementById("nqPlayAgain");
      if (againBtn) againBtn.addEventListener("click", () => startQuiz(null, ".nq-opt"));
      announceStatus(`Round complete. Scored ${score} of ${total}, ${pct} percent.`);
      if (focusSel) {
        const tgt = panel.querySelector("#nqRetryWrong, #nqPlayAgain");
        if (tgt) tgt.focus({ preventScroll: true });
      }
      return;
    }

    const current = quizDeck[quizIndex];
    const q = buildQuestion(current, DATA);
    answered = false;

    panel.innerHTML = `
      <div class="nq-round-opts" role="group" aria-label="Round size">
        <button type="button" class="nq-round-btn" data-size="10" aria-pressed="${roundSize === 10}">10 Names</button>
        <button type="button" class="nq-round-btn" data-size="25" aria-pressed="${roundSize === 25}">25 Names</button>
        <button type="button" class="nq-round-btn" data-size="99" aria-pressed="${roundSize === 99}">All 99</button>
      </div>
      <div class="nq-hud">
        <span>Question ${quizIndex + 1} of ${quizDeck.length}</span>
        <span>Score: ${score}</span>
      </div>
      <div class="nq-prompt-box">
        <span class="nq-num-pill">Name #${current.n}</span>
        <p class="nq-ar" lang="ar" dir="rtl">${esc(current.ar)}</p>
        <p class="nq-tr">${esc(current.tr)}</p>
        <button type="button" class="nq-listen-btn" id="nqQuizSpeak">🔊 Listen</button>
      </div>
      <div class="nq-options" id="nqOptions">
        ${q.options
          .map(
            (opt, idx) =>
              `<button type="button" class="nq-opt" data-idx="${idx}" data-n="${opt.n}">${esc(opt.en)}</button>`
          )
          .join("")}
      </div>
      <div class="nq-feedback" id="nqFeedback" hidden>
        <p class="nq-feedback-text" id="nqFeedbackText"></p>
        <button type="button" class="nq-btn" id="nqNextBtn">${quizIndex + 1 === quizDeck.length ? "See Score" : "Next Name →"}</button>
      </div>`;

    panel.querySelectorAll(".nq-round-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        roundSize = Number(btn.dataset.size) || 10;
        startQuiz(null, `.nq-round-btn[data-size="${roundSize}"]`);
      });
    });

    const speakBtn = document.getElementById("nqQuizSpeak");
    if (speakBtn) speakBtn.addEventListener("click", () => speakArabic(current.ar));

    const optsBox = document.getElementById("nqOptions");
    optsBox.addEventListener("click", e => {
      if (answered) return;
      const btn = e.target.closest(".nq-opt");
      if (!btn) return;
      answered = true;
      const chosenN = Number(btn.dataset.n);
      const isRight = chosenN === current.n;

      optsBox.querySelectorAll(".nq-opt").forEach(o => {
        o.disabled = true;
        if (Number(o.dataset.n) === current.n) o.classList.add("is-correct");
        else if (o === btn && !isRight) o.classList.add("is-wrong");
      });

      if (isRight) {
        score++;
      } else {
        wrongItems.push(current);
      }

      const fb = document.getElementById("nqFeedback");
      const fbText = document.getElementById("nqFeedbackText");
      const msg = isRight
        ? `Correct! ${current.tr} means "${current.en}".`
        : `Incorrect. ${current.tr} means "${current.en}".`;
      fbText.textContent = isRight
        ? `Correct! ${current.tr} means "${current.en}".`
        : `${current.tr} means "${current.en}".`;
      fb.hidden = false;
      announceStatus(msg);
      const nextBtn = document.getElementById("nqNextBtn");
      if (nextBtn) nextBtn.focus({ preventScroll: true });
    });

    document.getElementById("nqNextBtn").addEventListener("click", () => {
      quizIndex++;
      renderQuiz(".nq-opt");
    });

    if (focusSel) {
      announceStatus(`Question ${quizIndex + 1} of ${quizDeck.length}: ${current.tr}`);
      const tgt = panel.querySelector(focusSel);
      if (tgt) tgt.focus({ preventScroll: true });
    }
  }

  function renderFlashcards(focusId) {
    const panel = document.getElementById("nqFlashPanel");
    if (!panel || !flashList.length) return;
    const item = flashList[flashIndex];

    panel.innerHTML = `
      <div class="nq-hud">
        <span>Card ${flashIndex + 1} of ${flashList.length}</span>
        <span>${esc((window.SukunAsmaData.categories || {})[item.cat] || "")}</span>
      </div>
      <div class="nq-prompt-box">
        <span class="nq-num-pill">Name #${item.n}</span>
        <p class="nq-ar" lang="ar" dir="rtl">${esc(item.ar)}</p>
        <p class="nq-tr">${esc(item.tr)}</p>
        <button type="button" class="nq-listen-btn" id="nqFlashSpeak">🔊 Listen</button>
        ${flashRevealed
          ? `<div class="nq-flash-meaning">
               <p class="nq-flash-en">${esc(item.en)}</p>
               <p class="nq-flash-ex">${esc(item.exEn || "")}</p>
             </div>`
          : ""}
      </div>
      <div class="nq-flash-nav">
        <button type="button" class="nq-btn-ghost" id="nqFlashPrev">← Previous</button>
        <button type="button" class="nq-btn" id="nqFlashFlip" aria-expanded="${flashRevealed}">${flashRevealed ? "Hide meaning" : "Show meaning"}</button>
        <button type="button" class="nq-btn-ghost" id="nqFlashNext">Next →</button>
        <button type="button" class="nq-btn-ghost" id="nqFlashShuffle">Shuffle</button>
      </div>`;

    const speakBtn = document.getElementById("nqFlashSpeak");
    if (speakBtn) speakBtn.addEventListener("click", () => speakArabic(item.ar));

    document.getElementById("nqFlashFlip").addEventListener("click", () => {
      flashRevealed = !flashRevealed;
      renderFlashcards("nqFlashFlip");
      announceStatus(flashRevealed ? `${item.tr}: ${item.en}` : `Meaning hidden for ${item.tr}`);
    });
    document.getElementById("nqFlashPrev").addEventListener("click", () => {
      flashIndex = (flashIndex - 1 + flashList.length) % flashList.length;
      flashRevealed = false;
      renderFlashcards("nqFlashPrev");
      const cur = flashList[flashIndex];
      announceStatus(`Card ${flashIndex + 1} of ${flashList.length}: ${cur.tr}`);
    });
    document.getElementById("nqFlashNext").addEventListener("click", () => {
      flashIndex = (flashIndex + 1) % flashList.length;
      flashRevealed = false;
      renderFlashcards("nqFlashNext");
      const cur = flashList[flashIndex];
      announceStatus(`Card ${flashIndex + 1} of ${flashList.length}: ${cur.tr}`);
    });
    document.getElementById("nqFlashShuffle").addEventListener("click", () => {
      flashList = shuffle(DATA);
      flashIndex = 0;
      flashRevealed = false;
      renderFlashcards("nqFlashShuffle");
      const cur = flashList[flashIndex];
      announceStatus(`Shuffled. Card 1 of ${flashList.length}: ${cur.tr}`);
    });

    if (focusId) {
      const tgt = document.getElementById(focusId);
      if (tgt) tgt.focus({ preventScroll: true });
    }
  }

  function updateVoiceClass() {
    document.body.classList.toggle("nq-no-voice", !findArabicVoice());
  }

  function init() {
    updateBestBadge();
    updateVoiceClass();
    if ("speechSynthesis" in window && speechSynthesis.addEventListener) {
      speechSynthesis.addEventListener("voiceschanged", updateVoiceClass);
    }

    const quizPanel = document.getElementById("nqQuizPanel");
    const flashPanel = document.getElementById("nqFlashPanel");

    document.querySelectorAll(".nq-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode === "flashcards" ? "flashcards" : "quiz";
        document.querySelectorAll(".nq-mode-btn").forEach(b => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        quizPanel.hidden = mode !== "quiz";
        flashPanel.hidden = mode !== "flashcards";
        if (mode === "flashcards") renderFlashcards();
      });
    });

    startQuiz();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
