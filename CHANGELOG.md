# Sukun — Changelog

Each live batch, newest first. Screenshots of each batch are kept under `audit-YYYY-MM-DD/`.

## 2026-12-09 — Footer, 99 Names redesign, Listen in Urdu

**New**
- **Listen in Urdu:** a "Listen in Urdu" button under the Urdu translation of every Quran Ayah, the Daily Dua and the search result. It uses only the device's own Urdu voice and is hidden when the device has none, so Urdu is never read in another language's voice.
- **New footer on every page:** a deep teal band with a soft arch top, a faint star pattern, three link columns (Read, Daily, Sukun), Surah Ar-Ra'd 13:28 with its reference, and "© 2026 Sukun · Sadaqah Jariyah · Free, with no ads". Footer links such as `./#quran`, `./#parahs`, `./#hadith` and `./#tasbih` open the right drawer or tool on the home page.
- **99 Names, redesigned within the Sukun look:**
  - Only the Sphere is kept; the other seven shapes and their toolbar are removed. The Spin On/Off button now sits on the sphere.
  - Cards have a category colour, the number, Arabic, transliteration, Urdu and English meanings, and a category tag.
  - A ♥ on each Name, plus a "Saved" filter. Saved Names are kept on this device only.
  - A "Name of the day" button. It shows no virtue claims.
  - The popup is redesigned: a "#N of 99" badge that does not overlap anything, a large Arabic name with a soft teal glow, and boxes for Meaning, Explanation and In the Quran.

- **Our intention:** a short founder note from Mohammad Kaif in the footer of every page, and a matching "Our intention" section on the About page.

**Changed**
- The page header is now the same full-width bar on every page, aligned with the home page.
- The 99 Names styles moved to their own `assets/css/asma.css`, which only asma.html loads.

**Removed**
- The "Aa" text size button, at the owner's request. Any saved size is cleared.

**Fixed**
- A Dua's source badge now matches its source: "Quran Reference" for an Ayah (for example Surah Al-Isra 17:24), "Authentic Hadith Reference" for a Hadith book, "Quran & Hadith Reference" when both are given, and "Verified Source" otherwise. Before this fix, a Quran Ayah could be labelled as a Hadith.

## 2026-12-09 — Ayah repeat (Hifz)
- In the Surah reader: repeat one Ayah or a range 1 to 20 times, or until you stop, with the chosen Qari.

## 2026-12-08 — Khatam planner, Qibla, 99 Names 3D, Hadith voice, Qari choice
- See the git history (`7b91da1`, `1b101f7`, `dfbd713`, `2b9c3e0`, `8b14d9e`).
