/* ==========================================================================
   SUKUN — App install hook (stub).
   Callers (footer "Install Sukun app" button, menu) use:
     window.SukunInstall.prompt()   -> opens the install flow when possible
     window.SukunInstall.available  -> true when an install can be offered
   The full version (feat/ag-install) handles beforeinstallprompt on Android
   and desktop Chrome, shows iOS Safari steps (Share -> Add to Home Screen),
   and hides itself once the app is installed. Same signature; callers do not change.
   ========================================================================== */
(function () {
  "use strict";
  if (window.SukunInstall && !window.SukunInstall.stub) return;
  window.SukunInstall = { prompt: function () {}, available: false, stub: true };
})();
