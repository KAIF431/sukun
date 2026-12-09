/* ==========================================================================
   SUKUN — PWA "Install Sukun app" helper
   Exposes window.SukunInstall = { prompt(), available }
   - Android / Desktop Chrome / Edge: captures beforeinstallprompt, exposes
     available = true, calls event.prompt() on tap, and fires
     'sukun-install-available' ({ detail: { available } }) when availability changes.
   - iOS Safari (no beforeinstallprompt): exposes available = true and opens a
     compact Ocean Teal bottom sheet with Share -> Add to Home Screen steps.
   - Already installed (display-mode: standalone, navigator.standalone, or
     appinstalled): sets available = false and notifies listeners to hide buttons.
   ========================================================================== */
(function () {
  "use strict";
  if (window.SukunInstall && !window.SukunInstall.stub) return;

  const SHEET_ID = "skInstallSheet";
  const STYLE_ID = "skInstallSheetStyle";
  const EVENT_NAME = "sukun-install-available";

  let deferredPrompt = null;
  let installed = false;
  // The page head catches an early beforeinstallprompt (before this deferred script runs).
  if (window.__skBIP) { deferredPrompt = window.__skBIP; window.__skBIP = null; }
  let lastTriggerEl = null;

  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
        return true;
      }
    } catch (e) {}
    return window.navigator && window.navigator.standalone === true;
  }

  function isIosSafari() {
    const nav = window.navigator || {};
    const ua = nav.userAgent || "";
    const isIosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (nav.platform === "MacIntel" && typeof nav.maxTouchPoints === "number" && nav.maxTouchPoints > 1);
    if (!isIosDevice) return false;
    const isOtherIosBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(ua);
    return /Safari/.test(ua) && !isOtherIosBrowser;
  }

  function isAvailable() {
    if (installed || isStandalone()) return false;
    return Boolean(deferredPrompt) || isIosSafari();
  }

  function notifyAvailability(extra) {
    const detail = Object.assign({ available: isAvailable() }, extra || {});
    try {
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail }));
    } catch (e) {}
  }

  function ensureSheetStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      "#" + SHEET_ID + "{",
      "  position:fixed;",
      "  left:12px;",
      "  right:12px;",
      "  bottom:max(12px,env(safe-area-inset-bottom));",
      "  z-index:9998;",
      "  max-width:440px;",
      "  margin:0 auto;",
      "  box-sizing:border-box;",
      "  background:#ffffff;",
      "  color:#0d2c3f;",
      "  border:1.5px solid #d1e3ed;",
      "  border-top:4px solid #087f8c;",
      "  border-radius:18px;",
      "  padding:16px 18px;",
      "  box-shadow:0 12px 32px rgba(13,44,63,0.18);",
      '  font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;',
      "  display:flex;",
      "  align-items:center;",
      "  gap:12px;",
      "  animation:skInstallSlideUp 0.22s ease-out;",
      "}",
      "#" + SHEET_ID + "[hidden]{display:none !important;}",
      "#" + SHEET_ID + " .sk-inst-ico{",
      "  flex:0 0 42px;",
      "  width:42px;",
      "  height:42px;",
      "  border-radius:12px;",
      "  background:#e8f4f8;",
      "  color:#0d5c75;",
      "  display:inline-flex;",
      "  align-items:center;",
      "  justify-content:center;",
      "}",
      "#" + SHEET_ID + " .sk-inst-ico svg{width:22px;height:22px;display:block;}",
      "#" + SHEET_ID + " .sk-inst-body{flex:1 1 auto;min-width:0;}",
      "#" + SHEET_ID + " .sk-inst-text{",
      "  margin:0;",
      "  font-size:14px;",
      "  line-height:1.45;",
      "  font-weight:600;",
      "  color:#0d2c3f;",
      "}",
      "#" + SHEET_ID + " .sk-inst-close{",
      "  flex:0 0 auto;",
      "  min-width:44px;",
      "  min-height:44px;",
      "  padding:0 14px;",
      "  border:0;",
      "  border-radius:12px;",
      "  background:#0d5c75;",
      "  color:#ffffff;",
      "  font:700 13px/1 inherit;",
      "  cursor:pointer;",
      "}",
      "#" + SHEET_ID + " .sk-inst-close:hover{background:#087f8c;}",
      "#" + SHEET_ID + " .sk-inst-close:focus-visible{",
      "  outline:3px solid #087f8c;",
      "  outline-offset:2px;",
      "}",
      "@keyframes skInstallSlideUp{",
      "  from{opacity:0;transform:translateY(14px);}",
      "  to{opacity:1;transform:translateY(0);}",
      "}",
      "@media (prefers-reduced-motion: reduce){",
      "  #" + SHEET_ID + "{animation:none !important;transition:none !important;}",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(style);
  }

  function buildShareIconSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const paths = [
      "M12 3v12",
      "M8 7l4-4 4 4",
      "M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"
    ];
    for (let i = 0; i < paths.length; i++) {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", paths[i]);
      svg.appendChild(p);
    }
    return svg;
  }

  function closeIosSheet(restoreFocus) {
    const sheet = document.getElementById(SHEET_ID);
    if (sheet) sheet.hidden = true;
    if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      try {
        lastTriggerEl.focus({ preventScroll: true });
      } catch (e) {}
    }
    lastTriggerEl = null;
  }

  function showIosSheet() {
    ensureSheetStyles();
    let sheet = document.getElementById(SHEET_ID);
    if (!sheet) {
      sheet = document.createElement("aside");
      sheet.id = SHEET_ID;
      sheet.setAttribute("role", "dialog");
      sheet.setAttribute("aria-modal", "false");
      sheet.setAttribute("aria-label", "Install Sukun");

      const iconWrap = document.createElement("span");
      iconWrap.className = "sk-inst-ico";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(buildShareIconSvg());

      const body = document.createElement("div");
      body.className = "sk-inst-body";
      const msg = document.createElement("p");
      msg.className = "sk-inst-text";
      msg.textContent = "Install Sukun: tap Share, then 'Add to Home Screen'";
      body.appendChild(msg);

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "sk-inst-close";
      closeBtn.setAttribute("aria-label", "Dismiss install instructions");
      closeBtn.textContent = "Got it";
      closeBtn.addEventListener("click", () => closeIosSheet(true));

      sheet.appendChild(iconWrap);
      sheet.appendChild(body);
      sheet.appendChild(closeBtn);
      (document.body || document.documentElement).appendChild(sheet);
    }
    if (document.activeElement && document.activeElement !== document.body) {
      lastTriggerEl = document.activeElement;
    }
    sheet.hidden = false;
    const btn = sheet.querySelector(".sk-inst-close");
    if (btn && typeof btn.focus === "function") {
      try {
        btn.focus({ preventScroll: true });
      } catch (e) {}
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    const sheet = document.getElementById(SHEET_ID);
    if (sheet && !sheet.hidden) {
      e.preventDefault();
      closeIosSheet(true);
    }
  });

  window.addEventListener("beforeinstallprompt", function (e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    deferredPrompt = e;
    notifyAvailability({ platform: "native" });
  });

  window.addEventListener("appinstalled", function () {
    installed = true;
    deferredPrompt = null;
    closeIosSheet(false);
    notifyAvailability({ installed: true });
  });

  try {
    if (window.matchMedia) {
      const mql = window.matchMedia("(display-mode: standalone)");
      const onDisplayChange = function () {
        if (isStandalone()) {
          installed = true;
          deferredPrompt = null;
          closeIosSheet(false);
        }
        notifyAvailability();
      };
      if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", onDisplayChange);
      } else if (typeof mql.addListener === "function") {
        mql.addListener(onDisplayChange);
      }
    }
  } catch (e) {}

  async function prompt() {
    if (installed || isStandalone()) {
      notifyAvailability();
      return "installed";
    }
    if (deferredPrompt && typeof deferredPrompt.prompt === "function") {
      const ev = deferredPrompt;
      deferredPrompt = null;
      try {
        await ev.prompt();
        const choice = ev.userChoice ? await ev.userChoice : null;
        const outcome = choice && choice.outcome ? choice.outcome : "prompted";
        if (outcome === "accepted") installed = true;
        notifyAvailability({ outcome });
        return outcome;
      } catch (e) {
        notifyAvailability();
        return "error";
      }
    }
    if (isIosSafari()) {
      showIosSheet();
      return "ios-sheet";
    }
    return "unavailable";
  }

  const api = {
    prompt,
    close: function () {
      closeIosSheet(false);
    },
    get available() {
      return isAvailable();
    },
    stub: false
  };

  window.SukunInstall = api;

  if (isIosSafari() && !isStandalone()) {
    const fire = function () {
      notifyAvailability({ platform: "ios" });
    };
    if (typeof queueMicrotask === "function") queueMicrotask(fire);
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fire, { once: true });
    }
  }
})();
