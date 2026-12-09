# Sukun — Changelog

Each live batch, newest first. Screenshots of each batch are kept under `audit-YYYY-MM-DD/`.

## 2026-12-09 (batch 5): My Hasanat, lifetime total with Reset

**New**
- **"My Hasanat" on the home card**, next to Continue reading: the total since you started, today's Hasanat, "since <date>", and a small **Reset** link.
- **Reset** asks first ("Reset your total Hasanat count? This can't be undone."). It clears the total, the daily totals, the start date and the ✓ Recited marks, so Ayahs can be counted again. Your reading place, saved Ayahs, saved Duas and the Khatam plan stay.
- **Reader banner** gains "Your total Hasanat" with "since <date>".
- **Floating pill** shows "This Surah" or "This Parah" plus the lifetime total, with a short count-up. It is still hidden while the banner is on screen, so it never covers the translation buttons.
- **The Hifz repeat player now counts too.** Each Ayah heard in full counts once, quietly.
- **Every reading path adds to the same total:** Surah reader, Parah reader, "Mark recited", Listen per Ayah, Hifz repeat, and Khatam "Read now". Each Ayah is still counted once.

**Changed**
- Older saves get their "since" date from the earliest saved reading day.

## 2026-12-09 (batch 4): Greetings fix, no crisis card, Prayer settings for India, Explore cards

**Fixed**
- **Typing "Hii" showed the red crisis card.** The cause was the AI Worker: it turned any empty reply, Gemini safety block or Gemini error into a "crisis". Now these count as "AI unavailable", and the site shows its normal message with a verified Dua.

**New**
- **Greetings are answered on the device.** "hi", "hello", "salam", "Assalamu Alaikum", "kaise ho", "thanks", "shukriya" and similar get a short warm welcome. It links to the Quran, a Dua for peace, Prayer times and Azkar. Greetings are never sent to the AI. In the follow-up chat they get a one-line welcome.
- **Prayer Times chooses for India by itself.** Until the reader chooses, the device's time zone picks the settings:
  - In India: "India (standard method)" with Hanafi Asr, and moon sighting "1 day behind Makkah (India)".
  - In Saudi Arabia: Umm al-Qura with Shafi'i Asr.
  - Gulf, Europe and North America: their usual methods.
  - A saved choice always wins.
- **Prayer calculation settings sit behind "Calculation settings"**, with a one-line summary such as "India (standard method) · Hanafi Asr". Each method has a short explanation, and the Asr options have region hints.
- **Explore cards open only their own section.**
  - Quran opens "Quran · 114 Surahs" with no tab bar; Parahs and Hadith work the same way.
  - The header's "Quran & Hadith" button still opens the full library with all three tabs.

**Changed**
- **Crisis card and helpline list removed (owner's decision).** The AI is still asked to answer deep pain with warmth, offer a Dua, and gently encourage the person to talk to family, a friend, a doctor or local emergency services. It lists no phone numbers. The About and Privacy pages were updated to match.
- **Plainer labels with no country names.**
  - Methods: "India (standard method)", "Muslim World League (Europe, Far East)", "Umm al-Qura (Saudi Arabia)", "ISNA (North America)", "Egypt", "Gulf Region (UAE, Qatar, Kuwait)".
  - Moon sighting: "1 day behind Makkah (India)", "Same as Makkah", "1 day ahead of Makkah".
  - The page no longer names Pakistan anywhere.
- **City chips on Prayer and Qibla:** Mumbai, Delhi, Hyderabad, Lucknow, Kolkata, Bengaluru, Dubai, Makkah. Typing any city still works.
- **Explore grid:**
  - Desktop: a balanced 3 × 3 grid with the icon beside the text and equal card heights.
  - Mobile: 2 columns, and 99 Names spans the full last row.
  - Khatam has its own calendar-check icon; before, it shared the Parahs icon.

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
