# Sukun Islamic AI — Project Context & Rules (`C:\sukun-islamic-ai`)

- **Owner:** Kaif (`KAIF431`). Always reply in simple, short **Hinglish** (no internal thinking leaks).
- **Repo:** `https://github.com/KAIF431/sukun.git` (`main` branch -> GitHub Pages + Cloudflare Worker in `worker/`).
- **What this app is:** Peaceful, clutter-free, mobile-first Islamic companion & learning PWA (`index.html`, `duas.html`, `azkar.html`, `asma.html`, `names-quiz.html`, `namaz.html`, `nafl.html`, `prayer.html`, `qibla.html`, `calendar.html`, `hajj.html`, `janaza.html`, `jumuah.html`, `khatam.html`, `kids.html`, `ramadan.html`, `routine.html`, `adab.html`, `sunnat.html`, `anbiya.html`, `sahaba.html`, `tajweed.html`, `zakat.html`, `about.html`, `privacy.html`).
- **Key conventions established so far:**
  - Buttons, navigation menus, and UI labels stay in **English**; story/educational lines stay in **Roman Urdu** (`50c8854`).
  - Keep religious Ayah & Hadith references strictly verified (`5026f2a` reference audit) — never invent or alter Hadith wording.
  - Preserve contrast, 44px minimum touch targets, logo-to-home link, Night mode, and PWA offline caching (`sw.js`, `manifest.webmanifest`).
  - Check existing JS/HTML and run relevant verification scripts in `C:\sukun-islamic-ai` (`site_health_verification.js`, `test_localhost_e2e.js`, `a11y_verification.js`, mobile `360px`/`390px` + desktop `1440px`) before pushing to `origin main`.
