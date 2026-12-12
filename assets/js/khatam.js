/* ==========================================================================
   SUKUN — Khatam planner (khatam.html only)
   Splits the Quran (Madani Mushaf, 604 pages) over the days you choose, and
   re-balances the rest if a day is missed. Everything stays on this device.
   ========================================================================== */
(function () {
  "use strict";

  const TOTAL = 604;
  const PLAN_KEY = "sukun_khatam_v1";

  // ---------- Pure helpers (also used by tests/khatam_verification.js) ----------
  function dayKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function daysBetween(fromKey, toKey) {
    const a = fromKey.split("-").map(Number), b = toKey.split("-").map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }
  function newPlan(todayKey, days, fromPage) {
    const d = Math.max(1, Math.min(365, Math.round(days) || 30));
    const f = Math.max(1, Math.min(TOTAL, Math.round(fromPage) || 1));
    return { v: 1, start: todayKey, days: d, fromPage: f, lastPage: f - 1, log: {} };
  }
  // Where the plan stands today.
  function planStatus(plan, todayKey) {
    const dayIndex = Math.max(0, daysBetween(plan.start, todayKey));
    const finished = plan.lastPage >= TOTAL;
    const overdue = dayIndex >= plan.days;
    const remainingDays = Math.max(1, plan.days - dayIndex);
    const planPages = TOTAL - plan.fromPage + 1;
    const readPages = plan.lastPage - plan.fromPage + 1;
    const doneToday = plan.log[todayKey] !== undefined;
    let from = plan.lastPage + 1, to = from - 1;
    if (!finished) {
      // Pages left divided by days left (today included); a missed day spreads over the rest.
      // Today's portion is fixed by where the reader was when the day began, so saving "read up to page"
      // during the day does not move today's target.
      // If the reader has already gone past today's portion, the next portion starts after their page.
      const before = plan.log["_before_" + todayKey];
      let startOfToday = before !== undefined ? Math.min(before, plan.lastPage) : plan.lastPage;
      let perDay = Math.ceil((TOTAL - startOfToday) / remainingDays);
      if (!doneToday && plan.lastPage >= startOfToday + perDay) {
        startOfToday = plan.lastPage;
        perDay = Math.ceil((TOTAL - startOfToday) / remainingDays);
      }
      from = startOfToday + 1;
      to = Math.min(TOTAL, startOfToday + perDay);
    }
    // Expected by the end of yesterday on an even pace.
    const expected = plan.fromPage - 1 + Math.round(planPages * Math.min(dayIndex, plan.days) / plan.days);
    const behind = Math.max(0, expected - plan.lastPage);
    const expectedToday = plan.fromPage - 1 + Math.round(planPages * Math.min(dayIndex + 1, plan.days) / plan.days);
    const ahead = Math.max(0, plan.lastPage - expectedToday);
    return {
      day: Math.min(dayIndex + 1, plan.days), dayIndex, days: plan.days, remainingDays, finished, overdue, doneToday,
      from, to, count: Math.max(0, to - from + 1), readPages, planPages,
      percent: Math.round(100 * readPages / planPages), behind, ahead
    };
  }
  function markDone(plan, todayKey, upToPage) {
    const p = JSON.parse(JSON.stringify(plan));
    const page = Math.max(p.lastPage, Math.min(TOTAL, Math.round(upToPage)));
    if (p.log["_before_" + todayKey] === undefined) p.log["_before_" + todayKey] = p.lastPage;
    p.lastPage = page;
    p.log[todayKey] = page;
    return p;
  }
  // The reader can also correct the last page read (e.g. read more, or less, than planned).
  function setLastPage(plan, page, todayKey) {
    const p = JSON.parse(JSON.stringify(plan));
    if (todayKey && p.log["_before_" + todayKey] === undefined) p.log["_before_" + todayKey] = p.lastPage;
    p.lastPage = Math.max(p.fromPage - 1, Math.min(TOTAL, Math.round(page)));
    return p;
  }
  function extendPlan(plan, todayKey, moreDays) {
    const p = JSON.parse(JSON.stringify(plan));
    const used = Math.max(0, daysBetween(p.start, todayKey));
    p.days = Math.max(p.days, used) + moreDays;
    return p;
  }

  function pageStart(data, page) { return data.pages[page - 1]; }
  function pageEnd(data, page) {
    if (page >= TOTAL) return [114, data.surahs[113][1]];
    const next = data.pages[page]; // first Ayah of the next page
    if (next[1] > 1) return [next[0], next[1] - 1];
    return [next[0] - 1, data.surahs[next[0] - 2][1]];
  }
  function juzOfPage(data, page) {
    let j = 1;
    data.juzPages.forEach((p, i) => { if (p <= page) j = i + 1; });
    return j;
  }
  function refText(data, ref) { return `${data.surahs[ref[0] - 1][0]} ${ref[0]}:${ref[1]}`; }

  window.SukunKhatam = { TOTAL, dayKey, daysBetween, newPlan, planStatus, markDone, setLastPage, extendPlan, pageStart, pageEnd, juzOfPage, refText };

  if (typeof document === "undefined" || !document.getElementById("khatamApp")) return;

  // ---------- Page ----------
  const data = window.SukunKhatamData;
  const $ = id => document.getElementById(id);
  const setup = $("khatamSetup"), today = $("khatamToday");
  if (!data || !Array.isArray(data.pages) || data.pages.length !== TOTAL) {
    $("khatamApp").insertAdjacentHTML("beforeend", '<p class="azkar-error">The Quran page map could not be loaded. Please reload the page.</p>');
    return;
  }
  const todayKey = () => dayKey(new Date());
  function load() {
    try {
      const p = JSON.parse(localStorage.getItem(PLAN_KEY) || "null");
      if (p && p.v === 1 && p.start && p.days && p.fromPage) return p;
    } catch (e) {}
    return null;
  }
  function save(p) { try { localStorage.setItem(PLAN_KEY, JSON.stringify(p)); } catch (e) {} }
  let plan = load();

  // Setup form
  const juzSel = $("khatamJuz");
  juzSel.innerHTML = data.juzPages.map((p, i) => `<option value="${p}">Juz ${i + 1} (page ${p})</option>`).join("");
  juzSel.addEventListener("change", () => { $("khatamFrom").value = juzSel.value; });
  $("khatamDaysChips").addEventListener("click", e => {
    const b = e.target.closest("[data-days]");
    if (!b) return;
    $("khatamDays").value = b.dataset.days;
    $("khatamDaysChips").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  });
  $("khatamForm").addEventListener("submit", e => {
    e.preventDefault();
    const days = +$("khatamDays").value, from = +$("khatamFrom").value;
    if (!(days >= 1 && days <= 365)) { $("khatamFormMsg").textContent = "Please choose between 1 and 365 days."; return; }
    if (!(from >= 1 && from <= TOTAL)) { $("khatamFormMsg").textContent = "Please choose a page between 1 and 604."; return; }
    plan = newPlan(todayKey(), days, from);
    save(plan);
    render();
  });

  function render() {
    setup.hidden = !!plan;
    today.hidden = !plan;
    if (!plan) return;
    const k = todayKey(), s = planStatus(plan, k);
    $("khatamDayNo").textContent = s.finished ? "Khatam complete" : `Day ${s.day} of ${s.days}`;
    $("khatamBar").style.width = Math.min(100, s.percent) + "%";
    $("khatamBar").parentElement.setAttribute("aria-valuenow", String(Math.min(100, s.percent)));
    $("khatamProgress").textContent = `${s.readPages} of ${s.planPages} pages read (${Math.min(100, s.percent)}%)`;

    const box = $("khatamPortion"), pace = $("khatamPace");
    if (s.finished) {
      box.innerHTML = `<p class="khatam-done-big">Alhamdulillah! You have read the whole Quran.</p><p class="khatam-sub">May Allah accept it from you. Start a new plan whenever you like.</p>`;
      pace.textContent = "";
      $("khatamActions").hidden = true;
      return;
    }
    $("khatamActions").hidden = false;
    const a = pageStart(data, s.from), b = pageEnd(data, s.to);
    const juzA = juzOfPage(data, s.from), juzB = juzOfPage(data, s.to);
    box.innerHTML = `
      <p class="khatam-label">${s.doneToday ? "Today's portion (done)" : "Today's portion"}</p>
      <p class="khatam-pages">Pages ${s.from}–${s.to} <span>(${s.count} ${s.count === 1 ? "page" : "pages"})</span></p>
      <p class="khatam-refs">${refText(data, a)} → ${refText(data, b)}</p>
      <p class="khatam-sub">Juz ${juzA === juzB ? juzA : juzA + "–" + juzB}</p>`;
    $("khatamRead").href = `index.html#read=${a[0]}:${a[1]}`;
    $("khatamDoneBtn").disabled = s.doneToday;
    $("khatamDoneBtn").textContent = s.doneToday ? "✓ Done for today" : "Done for today";
    $("khatamUpTo").value = plan.lastPage >= plan.fromPage ? plan.lastPage : "";
    if (s.overdue) pace.textContent = `Your ${s.days} days are over and ${TOTAL - plan.lastPage} pages are left. You can finish today or add more days.`;
    else if (s.behind > 0) pace.textContent = `You are ${s.behind} ${s.behind === 1 ? "page" : "pages"} behind, so each day's portion is longer now.`;
    else if (s.ahead > 0) pace.textContent = `You are ${s.ahead} ${s.ahead === 1 ? "page" : "pages"} ahead. MashaAllah!`;
    else pace.textContent = "You are on track.";
    $("khatamExtend").hidden = !s.overdue && s.remainingDays > 2;
  }

  $("khatamDoneBtn").addEventListener("click", () => {
    const s = planStatus(plan, todayKey());
    plan = markDone(plan, todayKey(), s.to);
    save(plan);
    render();
  });
  $("khatamUpToForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = +$("khatamUpTo").value;
    if (!(v >= 1 && v <= TOTAL)) { $("khatamUpToMsg").textContent = "Please enter a page between 1 and 604."; return; }
    $("khatamUpToMsg").textContent = "Saved.";
    plan = setLastPage(plan, v, todayKey());
    save(plan);
    render();
  });
  $("khatamExtend").addEventListener("click", () => { plan = extendPlan(plan, todayKey(), 7); save(plan); render(); });
  $("khatamReset").addEventListener("click", () => {
    if (!confirm("Start a new plan? Your current progress will be cleared.")) return;
    try { localStorage.removeItem(PLAN_KEY); } catch (e) {}
    plan = null;
    render();
  });

  render();
})();
