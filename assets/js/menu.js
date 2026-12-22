/* ==========================================================================
   SUKUN — Shared menu sheet (every page). One list, grouped like the footer.
   Full-height sheet with a dim backdrop; body scroll locked while open;
   closes on backdrop tap, Esc or the X; focus is kept inside and restored.
   ========================================================================== */
(function () {
  "use strict";
  // Night mode: match the browser bar to the dark page.
  if (document.documentElement.classList.contains("sk-dark")) {
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", "#0b2229");
  }
  if (window.SukunMenu) return;
  const onHome = !!document.getElementById("find-solution");
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // [title, subtitle, icon, href]; "index.html#x" links open that part of the home page.
  const GROUPS = [
    ["Explore", [
      ["Quran", "114 Surahs", "quran", "index.html#quran"],
      ["Parahs", "30 Juz", "parah", "index.html#parahs"],
      ["Hadith", "4 Books", "hadith", "index.html#hadith"],
      ["Tasbih", "Dhikr counter", "tasbih", "index.html#tasbih"],
      ["Prayer Times", "Next prayer countdown", "clock", "prayer.html"],
      ["Azkar", "Morning & evening", "sun", "azkar.html"],
      ["Duas", "For every occasion", "hands", "duas.html"],
      ["Qibla", "Direction to Makkah", "compass", "qibla.html"],
      ["Khatam", "Daily reading plan", "calcheck", "khatam.html"],
      ["99 Names", "Asma-ul-Husna", "star", "asma.html"],
      ["Anbiya", "Stories of the Prophets", "story", "anbiya.html"],
      ["Sahaba", "Stories of the Companions", "story", "sahaba.html"]
    ]],
    ["Learn", [
      ["99 Names practice", "Quiz and flashcards", "cards", "names-quiz.html"],
      ["How to pray", "Wudu to Salam, step by step", "mehrab", "namaz.html"],
      ["Hajj & Umrah", "Step by step, day by day", "kaaba", "hajj.html"],
      ["Janaza guide", "Ghusl, Kafan and the Janaza prayer", "lamp", "janaza.html"],
      ["Kids corner", "Letters, Kalimas, short Surahs", "blocks", "kids.html"],
      ["Tajweed basics", "Simple rules with Quran examples", "quran", "tajweed.html"]
    ]],
    ["Daily", [
      ["Islamic calendar", "Hijri dates and key days", "calendar", "calendar.html"],
      ["Jumu'ah checklist", "Friday Sunnahs, week by week", "calcheck", "jumuah.html"],
      ["Nafl prayers", "Tahajjud, Duha, Tarawih, Eid", "mehrab", "nafl.html"],
      ["Daily routine", "Sunnah from waking to sleep", "route", "routine.html"],
      ["Sunnahs of daily life", "Each with its Hadith", "route", "sunnat.html"],
      ["Character and manners", "Good akhlaq from Quran and Hadith", "route", "adab.html"],
      ["Ramadan", "Sehri, Iftar and timetable", "moon", "ramadan.html"],
      ["Zakat", "Calculator with Nisab", "coins", "zakat.html"]
    ]],
    ["Sukun", [
      ["Saved", "Your saved Duas", "bookmark", "index.html#saved"],
      ["Settings", "Simple mode, text and reminders", "gear", "#settings"],
      ["About", "", "info", "about.html"],
      ["Privacy", "", "shield", "privacy.html"],
      ["Contact", "", "mail", "index.html#contact"]
    ]]
  ];

  // Line icons (same stroke style as the rest of Sukun), so the menu works on every page.
  const P = {
    quran: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 11.5h5"/>',
    parah: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    hadith: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M15 13.2a2.6 2.6 0 1 0 1.4 4.6 3.2 3.2 0 1 1-1.4-4.6z"/>',
    lamp: '<path d="M9 3h6M12 3v2"/><path d="M8 9a4 4 0 0 1 8 0v8H8z"/><path d="M6 21h12M8 17h8"/><path d="M12 10.5v3"/>',
    blocks: '<rect x="3" y="12" width="8" height="8" rx="1.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/><rect x="8" y="3" width="8" height="8" rx="1.5"/>',
    kaaba: '<path d="M4 8.5 12 5l8 3.5v10L12 22l-8-3.5z"/><path d="M4 8.5 12 12l8-3.5M12 12v10"/><path d="m4 12.5 8 3.5 8-3.5"/>',
    route: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h8.5a3.5 3.5 0 0 1 0 7h-9a3.5 3.5 0 0 0 0 7H16"/>',
    mehrab: '<path d="M5 21V11c0-4 3.1-7 7-9 3.9 2 7 5 7 9v10"/><path d="M9 21v-7.5c0-2 1.3-3.6 3-4.5 1.7.9 3 2.5 3 4.5V21"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="2.5"/><path d="M3 7v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7"/><path d="M9 16.5c-3.3 0-6-1.1-6-2.5v4c0 1.4 2.7 2.5 6 2.5 1.6 0 3-.3 4.1-.7"/><ellipse cx="17" cy="15" rx="4" ry="1.8"/><path d="M13 15v3.5c0 1 1.8 1.8 4 1.8s4-.8 4-1.8V15"/>',
    cards: '<rect x="7" y="3.5" width="13" height="17" rx="2"/><path d="M4 7v11.5A2.5 2.5 0 0 0 6.5 21H15"/><path d="m11 10.5 1.6 1.6 3-3.2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    hands: '<path d="M11 21c-2.5 0-4.5-1.6-5.2-4L4 10.5a1.4 1.4 0 0 1 2.7-.8L8 14"/><path d="M11 21V9.5a1.5 1.5 0 0 0-3 0V14"/><path d="M13 21c2.5 0 4.5-1.6 5.2-4L20 10.5a1.4 1.4 0 0 0-2.7-.8L16 14"/><path d="M13 21V9.5a1.5 1.5 0 0 1 3 0V14"/><path d="M12 3.5v2.2M9.2 5.2l1.1 1.4M14.8 5.2l-1.1 1.4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    calcheck: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    tasbih: '<circle cx="12" cy="5" r="2"/><circle cx="6.5" cy="9" r="2"/><circle cx="17.5" cy="9" r="2"/><circle cx="8.5" cy="15" r="2"/><circle cx="15.5" cy="15" r="2"/><path d="M12 17v4"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    story: '<path d="M3.5 5h6a2.5 2.5 0 0 1 2.5 2.5V20a2 2 0 0 0-2-2H3.5z"/><path d="M20.5 5h-6A2.5 2.5 0 0 0 12 7.5V20a2 2 0 0 1 2-2h6.5z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    rail: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M9.5 4v16"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const icon = k => `<svg class="sk-menu-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ""}</svg>`;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const homeHref = h => (onHome && h.startsWith("index.html#") ? h.slice(10) : h);

  function isCurrent(href) {
    if (href.startsWith("index.html#") || href.startsWith("#")) return false;
    return href.toLowerCase() === page;
  }

  // ---------- Build the sheet ----------
  const root = document.createElement("div");
  root.className = "sk-menu";
  root.id = "skMenu";
  root.hidden = true;
  root.innerHTML = `
    <div class="sk-menu-backdrop" data-close></div>
    <div class="sk-menu-sheet" role="dialog" aria-modal="true" aria-labelledby="skMenuTitle">
      <div class="sk-menu-head">
        <a class="sk-menu-brand" href="index.html" id="skMenuTitle" aria-label="Sukun home"><img class="sk-logo-tile" src="assets/icons/logo-new.svg" width="32" height="32" alt="">Sukun<span class="sk-logo-div" aria-hidden="true"></span><span lang="ar" dir="rtl">سُكُون</span></a>
        <button type="button" class="sk-menu-close" data-close aria-label="Close menu">${icon("close")}</button>
      </div>
      <nav class="sk-menu-body" aria-label="Main">
        ${GROUPS.map(([g, items]) => `
          <h2 class="sk-menu-group">${esc(g)}</h2>
          <ul>${items.map(([t, sub, ic, href]) => `
            <li><a class="sk-menu-row${isCurrent(href) ? " is-current" : ""}" href="${esc(homeHref(href))}"${isCurrent(href) ? ' aria-current="page"' : ""}>
              <span class="sk-menu-icon">${icon(ic)}</span>
              <span class="sk-menu-text"><span class="sk-menu-title">${esc(t)}</span>${sub ? `<span class="sk-menu-sub">${esc(sub)}</span>` : ""}</span>
            </a></li>`).join("")}
          </ul>`).join("")}
      </nav>
    </div>`;
  document.body.appendChild(root);
  const sheet = root.querySelector(".sk-menu-sheet");

  // ---------- Desktop sidebar (1024px and wider; CSS shows it and hides the menu button) ----------
  const SIDE_KEY = "sukun_side_closed_v1";
  let closedGroups = [];
  try { closedGroups = JSON.parse(localStorage.getItem(SIDE_KEY) || "[]") || []; } catch (e) {}
  const side = document.createElement("aside");
  side.className = "sk-side";
  side.id = "skSide";
  side.setAttribute("aria-label", "Sukun sections");
  const rowHtml = ([t, sub, ic, href]) => `
    <li><a class="sk-menu-row${isCurrent(href) ? " is-current" : ""}" href="${esc(homeHref(href))}"${isCurrent(href) ? ' aria-current="page"' : ""} title="${esc(t)}" aria-label="${esc(t)}">
      <span class="sk-menu-icon">${icon(ic)}</span>
      <span class="sk-menu-text"><span class="sk-menu-title">${esc(t)}</span>${sub ? `<span class="sk-menu-sub">${esc(sub)}</span>` : ""}</span>
    </a></li>`;
  const GROUP_ICONS = { Explore: "compass", Learn: "quran", Daily: "sun", Sukun: "gear" };
  const railOpen = () => document.documentElement.classList.contains("sk-side-open");
  const railCatsHtml = GROUPS.map(([g, items], i) => {
    const active = items.some(([, , , href]) => isCurrent(href));
    const ic = GROUP_ICONS[g] || "more";
    return `<button type="button" class="sk-rail-cat${active ? " is-current" : ""}" data-fly-group="${i}" aria-haspopup="menu" aria-expanded="false" aria-controls="skFlyout" aria-label="${esc(g)}" title="${esc(g)}"><span class="sk-menu-icon">${icon(ic)}</span></button>`;
  }).join("");
  side.innerHTML = `
    <button type="button" class="sk-side-rail-btn" aria-controls="skSide" aria-expanded="${railOpen() ? "true" : "false"}" aria-label="${railOpen() ? "Collapse menu" : "Expand menu"}" title="${railOpen() ? "Collapse menu" : "Expand menu"}">${icon("rail")}<span class="sk-side-rail-label">Menu</span></button>
    <nav class="sk-side-rail-cats" aria-label="Categories">
      <a class="sk-rail-cat${onHome ? " is-current" : ""}" href="${esc(onHome ? "#find-solution" : "index.html")}"${onHome ? ' aria-current="page"' : ""} aria-label="Home" title="Home"><span class="sk-menu-icon">${icon("home")}</span></a>
      <span class="sk-rail-sep" aria-hidden="true"></span>
      ${railCatsHtml}
    </nav>
    <nav class="sk-side-body" aria-label="Main sections">
      <ul class="sk-side-home">${rowHtml(["Home", "Search Duas, Quran and Hadith", "home", onHome ? "#find-solution" : "index.html"]).replace('class="sk-menu-row"', onHome ? 'class="sk-menu-row is-current" aria-current="page"' : 'class="sk-menu-row"')}</ul>
      ${GROUPS.map(([g, items], i) => {
        const shut = closedGroups.includes(g);
        return `
        <h2 class="sk-side-group"><button type="button" class="sk-side-toggle" aria-expanded="${shut ? "false" : "true"}" aria-controls="skSideG${i}" data-group="${esc(g)}">
          <span>${esc(g)}</span>${icon("chev")}</button></h2>
        <ul id="skSideG${i}"${shut ? " hidden" : ""}>${items.map(rowHtml).join("")}</ul>`;
      }).join("")}
    </nav>`;
  // Floating hover/click flyout for the collapsed icon rail (RouteTrust-style)
  const flyout = document.createElement("div");
  flyout.className = "sk-flyout";
  flyout.id = "skFlyout";
  flyout.setAttribute("role", "menu");
  flyout.hidden = true;
  document.body.appendChild(flyout);

  let flyTimer = 0, flyActiveBtn = null, flyGroupIdx = -1;
  const clearFlyTimer = () => { if (flyTimer) { clearTimeout(flyTimer); flyTimer = 0; } };
  function closeFlyout() {
    clearFlyTimer();
    if (flyActiveBtn) { flyActiveBtn.setAttribute("aria-expanded", "false"); flyActiveBtn.classList.remove("is-open"); flyActiveBtn = null; }
    flyGroupIdx = -1;
    flyout.classList.remove("is-open");
    flyout.hidden = true;
  }
  function openFlyout(trigger, idx) {
    if (railOpen() || !sideWide.matches) return;
    const entry = GROUPS[idx];
    if (!entry) return;
    clearFlyTimer();
    if (flyActiveBtn && flyActiveBtn !== trigger) {
      flyActiveBtn.setAttribute("aria-expanded", "false");
      flyActiveBtn.classList.remove("is-open");
    }
    flyActiveBtn = trigger;
    flyGroupIdx = idx;
    trigger.setAttribute("aria-expanded", "true");
    trigger.classList.add("is-open");
    const [g, items] = entry;
    flyout.innerHTML = `<div class="sk-flyout-head">${esc(g)}</div><ul class="sk-flyout-list">${items.map(([t, sub, ic, href]) => `
      <li><a class="sk-flyout-item${isCurrent(href) ? " is-current" : ""}" role="menuitem" href="${esc(homeHref(href))}"${isCurrent(href) ? ' aria-current="page"' : ""}>
        <span class="sk-flyout-ico">${icon(ic)}</span>
        <span class="sk-flyout-text"><span class="sk-flyout-title">${esc(t)}</span>${sub ? `<span class="sk-flyout-sub">${esc(sub)}</span>` : ""}</span>
      </a></li>`).join("")}</ul>`;
    flyout.hidden = false;
    const rect = trigger.getBoundingClientRect();
    const fh = flyout.offsetHeight || 260;
    const maxTop = Math.max(12, window.innerHeight - fh - 16);
    const top = Math.min(Math.max(12, rect.top - 6), maxTop);
    flyout.style.top = `${Math.round(top)}px`;
    requestAnimationFrame(() => flyout.classList.add("is-open"));
  }
  const scheduleFlyClose = () => {
    clearFlyTimer();
    flyTimer = setTimeout(closeFlyout, 140);
  };
  side.addEventListener("pointerover", e => {
    const b = e.target.closest("button.sk-rail-cat[data-fly-group]");
    if (!b || e.pointerType === "touch") return;
    openFlyout(b, Number(b.dataset.flyGroup));
  });
  side.addEventListener("pointerleave", e => {
    if (e.pointerType === "touch") return;
    scheduleFlyClose();
  });
  flyout.addEventListener("pointerenter", clearFlyTimer);
  flyout.addEventListener("pointerleave", e => {
    if (e.pointerType === "touch") return;
    scheduleFlyClose();
  });
  document.addEventListener("pointerdown", e => {
    if (flyout.hidden) return;
    if (!flyout.contains(e.target) && !e.target.closest("button.sk-rail-cat[data-fly-group]")) closeFlyout();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !flyout.hidden) closeFlyout();
  });
  flyout.addEventListener("click", e => {
    const a = e.target.closest("a.sk-flyout-item");
    if (!a) return;
    const href = a.getAttribute("href");
    closeFlyout();
    if (href === "#settings") { e.preventDefault(); window.sukunOpenSettings(); return; }
    if (onHome && href.startsWith("#")) {
      e.preventDefault();
      if (href === "#find-solution") { window.scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" }); return; }
      if (href === "#saved" && typeof window.openModal === "function") { window.openModal("saved"); return; }
      try { history.replaceState(null, "", href); } catch (err) {}
      if (typeof window.openFromHomeHash === "function") window.openFromHomeHash();
    }
  });
  // Hidden unless the screen is wide enough, so it never shows unstyled (e.g. with an older stylesheet).
  const sideWide = window.matchMedia ? window.matchMedia("(min-width: 1024px)") : { matches: false };
  side.hidden = !sideWide.matches;
  if (sideWide.addEventListener) sideWide.addEventListener("change", () => { side.hidden = !sideWide.matches; if (!sideWide.matches) closeFlyout(); });
  document.body.insertBefore(side, document.body.firstChild);
  // Slim icon rail by default; hover/click category icons for flyout menu, or click top toggle for full labelled sidebar.
  function setRail(open) {
    closeFlyout();
    document.documentElement.classList.toggle("sk-side-open", open);
    const rb = side.querySelector(".sk-side-rail-btn");
    rb.setAttribute("aria-expanded", String(open));
    rb.setAttribute("aria-label", open ? "Collapse menu" : "Expand menu");
    rb.title = open ? "Collapse menu" : "Expand menu";
    try { localStorage.setItem("sukun_side_open_v1", open ? "1" : "0"); } catch (err) {}
  }
  side.addEventListener("click", e => {
    if (e.target.closest(".sk-side-rail-btn")) { setRail(!railOpen()); return; }
    const catBtn = e.target.closest("button.sk-rail-cat[data-fly-group]");
    if (catBtn) {
      const idx = Number(catBtn.dataset.flyGroup);
      if (!flyout.hidden && flyGroupIdx === idx) closeFlyout();
      else openFlyout(catBtn, idx);
      return;
    }
    const homeCat = e.target.closest("a.sk-rail-cat");
    if (homeCat) {
      closeFlyout();
      const href = homeCat.getAttribute("href");
      if (onHome && href === "#find-solution") { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" }); }
      return;
    }
    const tg = e.target.closest(".sk-side-toggle");
    if (tg) {
      const list = document.getElementById(tg.getAttribute("aria-controls"));
      const open = tg.getAttribute("aria-expanded") !== "true";
      tg.setAttribute("aria-expanded", String(open));
      list.hidden = !open;
      const g = tg.dataset.group;
      closedGroups = closedGroups.filter(x => x !== g);
      if (!open) closedGroups.push(g);
      try { localStorage.setItem(SIDE_KEY, JSON.stringify(closedGroups)); } catch (err) {}
      return;
    }
    const a = e.target.closest("a.sk-menu-row");
    if (!a) return;
    const href = a.getAttribute("href");
    if (href === "#settings") { e.preventDefault(); window.sukunOpenSettings(); return; }
    if (onHome && href.startsWith("#")) {
      e.preventDefault();
      if (href === "#find-solution") { window.scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" }); return; }
      if (href === "#saved" && typeof window.openModal === "function") { window.openModal("saved"); return; }
      try { history.replaceState(null, "", href); } catch (err) {}
      if (typeof window.openFromHomeHash === "function") window.openFromHomeHash();
    }
  });
  // Keep the current page's row in view inside the sidebar's own scroll.
  const curSide = side.querySelector(".is-current");
  if (curSide && curSide.offsetTop > side.clientHeight - 80) side.scrollTop = curSide.offsetTop - side.clientHeight / 2;

  // ---------- Menu button ----------
  let btn = document.getElementById("mobileMenuBtn");
  if (!btn) {
    const header = document.querySelector(".doc-header");
    if (header) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "mobileMenuBtn";
      btn.className = "sk-menu-btn";
      btn.innerHTML = `<span class="hamburger-line"></span><span class="hamburger-line"></span><span class="hamburger-line"></span><span class="sr-only">Menu</span>`;
      header.appendChild(btn);
    }
  } else {
    btn.removeAttribute("onclick");
  }
  if (btn) {
    btn.setAttribute("aria-label", "Open menu");
    btn.setAttribute("aria-controls", "skMenu");
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", e => { e.preventDefault(); toggle(); });
  }

  // ---------- Open / close ----------
  let lastFocus = null, scrollY = 0, isOpen = false, hideTimer = 0;
  const reduce = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function open() {
    if (isOpen) return;
    isOpen = true;
    clearTimeout(hideTimer); hideTimer = 0;
    lastFocus = document.activeElement;
    scrollY = window.scrollY;
    root.hidden = false;
    document.documentElement.classList.add("sk-menu-open");
    document.body.style.top = `-${scrollY}px`;
    if (btn) { btn.setAttribute("aria-expanded", "true"); btn.classList.add("active"); }
    requestAnimationFrame(() => {
      root.classList.add("is-open");
      const cur = root.querySelector(".is-current") || root.querySelector(".sk-menu-close");
      cur.focus({ preventScroll: true });
      if (cur.classList.contains("is-current")) cur.scrollIntoView({ block: "center" });
    });
  }
  function close(restore) {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove("is-open");
    document.documentElement.classList.remove("sk-menu-open");
    document.body.style.top = "";
    window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    if (btn) { btn.setAttribute("aria-expanded", "false"); btn.classList.remove("active"); }
    const done = () => { hideTimer = 0; if (!isOpen) root.hidden = true; };
    clearTimeout(hideTimer);
    if (reduce()) done(); else hideTimer = setTimeout(done, 240);
    if (restore !== false) { const t = lastFocus && lastFocus !== document.body && document.contains(lastFocus) ? lastFocus : btn; if (t && t.focus) t.focus({ preventScroll: true }); }
  }
  function toggle() { isOpen ? close() : open(); }

  // ---------- Phone tab bar (below 1024px): Home, Quran, Prayer, Tasbih, More ----------
  const TABS = [["Home", "home", onHome ? "#find-solution" : "index.html"], ["Quran", "quran", "index.html#quran"], ["Prayer", "clock", "prayer.html"], ["Tasbih", "tasbih", "index.html#tasbih"]];
  const tabs = document.createElement("nav");
  tabs.className = "sk-tabs";
  tabs.id = "skTabs";
  tabs.setAttribute("aria-label", "Quick sections");
  const tabCurrent = h => (h === "prayer.html" && page === "prayer.html") || ((h === "index.html" || h === "#find-solution") && onHome);
  tabs.innerHTML = TABS.map(([t, ic, h]) => {
    const href = homeHref(h), cur = tabCurrent(h);
    return `<a class="sk-tab${cur ? " is-current" : ""}" href="${esc(href)}"${cur ? ' aria-current="page"' : ""}>${icon(ic)}<span>${esc(t)}</span></a>`;
  }).join("") + `<button type="button" class="sk-tab sk-tab-more" aria-controls="skMenu" aria-label="More sections">${icon("more")}<span>More</span></button>`;
  document.body.appendChild(tabs);
  document.documentElement.classList.add("sk-has-tabs");
  tabs.addEventListener("click", e => {
    if (e.target.closest(".sk-tab-more")) { e.preventDefault(); open(); return; }
    const a = e.target.closest("a.sk-tab");
    if (!a || !onHome) return;
    const href = a.getAttribute("href");
    if (!href.startsWith("#")) return;
    e.preventDefault();
    if (href === "#find-solution") { window.scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" }); return; }
    try { history.replaceState(null, "", href); } catch (err) {}
    if (typeof window.openFromHomeHash === "function") window.openFromHomeHash();
  });
  // Header: the next prayer from the month saved on this device (Prayer Times page), else "Prayer times".
  const nextSlots = document.querySelectorAll("[data-next-prayer]");
  if (nextSlots.length) {
    const pad = n => String(n).padStart(2, "0");
    const dayTimes = d => {
      const want = `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k || k.indexOf("sukun_prayer_month_v1_") !== 0) continue;
          const m = JSON.parse(localStorage.getItem(k) || "null");
          if (m && m.days && m.days[want] && m.days[want].t) return m.days[want].t;
        }
      } catch (err) {}
      return null;
    };
    const fmt = (h, m) => `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "am" : "pm"}`;
    const renderNext = () => {
      const now = new Date(), t = dayTimes(now);
      let html = "";
      if (t) {
        const mins = now.getHours() * 60 + now.getMinutes();
        for (const p of ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"]) {
          const x = /^(\d{1,2}):(\d{2})/.exec(t[p] || "");
          if (x && +x[1] * 60 + +x[2] > mins) { html = `<strong>${p}</strong> ${fmt(+x[1], +x[2])}`; break; }
        }
        if (!html) {
          const tm = dayTimes(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
          const f = tm && /^(\d{1,2}):(\d{2})/.exec(tm.Fajr || "");
          html = f ? `<strong>Fajr</strong> ${fmt(+f[1], +f[2])}` : "";
        }
      }
      nextSlots.forEach(el => { if (html) el.innerHTML = html; });
    };
    renderNext();
    setInterval(renderNext, 30000);
  }
  // Header search: on the home page it focuses the big search box; other pages link to "index.html#search".
  const focusSearch = () => {
    const q = document.getElementById("searchQuery");
    if (!q) return false;
    window.scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" });
    q.focus({ preventScroll: true });
    return true;
  };
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.skh-search");
    if (a && onHome && focusSearch()) e.preventDefault();
  });
  if (onHome && location.hash === "#search") {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
    setTimeout(focusSearch, 50);
  }

  // First visit to the home page: one short, quiet hint (shown once per device).
  if (onHome) {
    let seen = true;
    try { seen = localStorage.getItem("sukun_welcome_v1") === "1"; } catch (err) {}
    if (!seen) setTimeout(() => {
      const hint = document.createElement("div");
      hint.className = "sk-hint-toast";
      hint.setAttribute("role", "status");
      hint.innerHTML = `<p><strong>Welcome to Sukun.</strong> Search a feeling or a Dua, read the Quran, or set your city for prayer times.</p><button type="button" class="sk-welcome-ok">Got it</button>`;
      document.body.appendChild(hint);
      const done = () => { try { localStorage.setItem("sukun_welcome_v1", "1"); } catch (err) {} hint.classList.add("is-gone"); setTimeout(() => hint.remove(), 300); };
      hint.querySelector(".sk-welcome-ok").addEventListener("click", done);
      setTimeout(done, 12000);
    }, 1500);
  }

  // Slides away while reading down the page, comes back on the first scroll up.
  let tabsY = window.scrollY, tabsHidden = false;
  window.addEventListener("scroll", () => {
    const y = window.scrollY, d = y - tabsY;
    if (Math.abs(d) < 8) return;
    const hide = d > 0 && y > 160 && !isOpen;
    if (hide !== tabsHidden) { tabsHidden = hide; tabs.classList.toggle("is-hidden", hide); }
    tabsY = y;
  }, { passive: true });

  root.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) { close(); return; }
    const a = e.target.closest("a.sk-menu-row");
    if (!a) return;
    const href = a.getAttribute("href");
    if (href === "#settings") { e.preventDefault(); close(false); window.sukunOpenSettings(); return; }
    if (onHome && href.startsWith("#")) {
      e.preventDefault();
      close(false);
      if (href === "#saved" && typeof window.openModal === "function") { window.openModal("saved"); return; }
      try { history.replaceState(null, "", href); } catch (err) {}
      if (typeof window.openFromHomeHash === "function") window.openFromHomeHash();
      return;
    }
    close(false);
  });
  document.addEventListener("keydown", e => {
    if (!isOpen) return;
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const f = [...sheet.querySelectorAll("a[href], button:not([disabled])")];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // ---------- Settings sheet, loaded on first use ----------
  const loaded = {};
  function loadScript(src) {
    if (!loaded[src]) loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error('load ' + src)); }; document.head.appendChild(s); });
    return loaded[src];
  }
  window.sukunOpenSettings = async () => { await loadScript('assets/js/settings.js?v=3'); window.SukunSettings.open(); };

  // Footer "Settings" link on every page.
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-settings]");
    if (!a) return;
    e.preventDefault();
    window.sukunOpenSettings();
  });
  if (location.hash === "#settings") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} window.sukunOpenSettings(); }

  // If the window grows to sidebar width while the sheet is open, close the sheet.
  if (window.matchMedia) {
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => { if (wide.matches && isOpen) close(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
  }

  window.SukunMenu = { open, close, toggle, GROUPS };
  // Older inline handlers on the home page.
  window.toggleMobileMenu = toggle;
  window.closeMobileMenu = () => close(false);
})();
