# Sukun — Changelog

Each live batch, newest first. Screenshots of each batch are kept under `audit-YYYY-MM-DD/`.

## 2026-12-12: Page buttons and titles in English
- Story pages (Prophets, Sahaba, Sunnahs, Character): buttons and labels are English also when Roman Urdu is chosen ("Story complete", "Next story", "Read again", "Next part", "Listen to this part", "Read", "Continue"). Only the story lines themselves stay in Roman Urdu.
- Page titles and menu: "Stories of the Prophets", "Stories of the Sahaba", "Sunnahs of daily life", "Character and manners". The home card for the stories is in English too.
- story.js v4, anbiya.js v12, sahaba.js v7, sunnat.js v4, adab.js v2, sunnah-of-day.js v9, menu.js v18, service worker shell v74.

## 2026-12-12: Unused code removed (owner approved)
- main.js: the retired theme toggle, the old mobile drawer handlers (menu.js does this now), the Jummah badge check for a badge that no longer exists, focusSearchInput, an unused audio flag, an unused 33-line AI prompt, and the read of old admin "custom duas" (that data is already deleted on load). About 110 lines; nothing on the site changes.
- Old header previews preview/header-a, -b and -c deleted. preview/anbiya-adam stays: it sends old shared links to the Adam (AS) story.
- main.js v5.18, service worker shell v73.

## 2026-12-12: Clean-up and bug fixes
- The "Sukun" logo in the footer, and every Home link, now point to index.html, so they open the home page also when the site is opened from a folder (they showed a folder listing before). Same for links such as index.html#read=18:1.
- Contrast pass: menu tab labels, part numbers, section labels, chips and links meet 4.5:1; finished part numbers, the label on the home night sky and the selected Duas chip stay light.
- main.js: the letter ش is now written "sh" in Roman (a broken map entry had skipped it); a blocked browser storage no longer stops the rest of the home page from starting; saving Tasbih, saved Duas and the daily Dua cannot throw; the Tasbih sound and vibration buttons show the saved setting instead of always "ON".
- AI answers: only the plain reply is used. The old path that could show Arabic text written by the AI is removed, so Arabic on screen always comes from Sukun's verified data.
- README no longer mentions the removed helpline list; it lists the newer pages and tests.
- 99 Names sphere: in Simple mode (or with reduced motion on the phone) it starts still and the button now says "Spin: Off". Tapping it makes the sphere turn; before, the button said "On" and nothing moved.
- Night mode: the white boxes inside the night-sky sections (home search card, Duas search, Name of the day, footer buttons) are dark like every other card, no longer a pale grey slab; the page, sidebar, header and menu have a deep slate-teal tint that goes with the night sky.
- Service worker shell v72; main.js v5.17, menu.js v17, settings.js v4, jumuah.js v4, khatam.js v4, kids.js v3, tajweed.js v3, asma.js v9, asma3d.js v6, asma3d.css v4, polish.css v50 (build 29), footer.js v13.

## 2026-12-11: Reference audit of the story readers
- All 353 referenced lines in Anbiya, Sahaba, Masnoon Amal and Akhlaq were compared with the Ayah or Hadith named under them (English Sahih International / sunnah.com, and the Urdu translation shown on the card).
- 26 lines said a little more than their source and were corrected in all three languages: Yunus (37:139-142), Yaqub (12:16-18, 12:64-66, 12:83), Yusuf (12:58, 12:69), Adam (2:30, Bukhari 3326, 7:23), Al-Yasa (21:85-86), Musa (28:4, 28:24, and the reference 20:59-69 for the festival day), Ibrahim (19:41, 22:27), Hood (7:69, 89:7), Ishaq (11:71), Muhammad ﷺ (5:3), Lut (29:26), Saleh (Bukhari 3380), Ayyub (38:43), Sulaiman (27:19), Usman (Bukhari 3695), Ibn Abbas (Bukhari 3756, 143), Khadijah (Bukhari 3815).
- New tests/story_refs_verification.js: every line has a reference in a valid format, every Surah:Ayah exists, the cited Ayah or Hadith is shown in the same story, and every Hadith links to its own number on sunnah.com.

## 2026-12-11: Akhlaq aur Adab, and the dua for leaving home
- New page adab.html (Menu > Daily > Akhlaq aur adab), same reader: Sach (Bukhari 6094), Zabaan ki Hifaazat (Bukhari 10, 6018), Maa Baap (Al-Isra 17:23-24, Bukhari 5971), Padosi (Bukhari 6014), Ghussa (Bukhari 6114, 6116), Rahm aur Bhaichaara (Bukhari 6013, 13), Haya (Bukhari 6118). Own share image, offline cache, sitemap entry.
- Masnoon Amal: new part "Ghar se Nikalna" with the dua from Sunan Abi Dawud 5095, graded Sahih by Al-Albani; the grade is shown with the reference. Story builder now takes Abu Dawud, Tirmidhi, Nasa'i and Ibn Majah, and only accepts Sahih or Hasan grades.
- New tests/adab_verification.js; the Sunnat test accepts graded Sunan references. Menu test expects "Akhlaq aur adab". Service worker shell v70, menu.js v16.

## 2026-12-11: Masnoon Amal, morning to night
- Seven new parts: Subah Jaagna (Bukhari 6312), Bait-ul-Khala (Bukhari 142, 5630), Wuzu (Bukhari 162), Joote aur Kapde (Bukhari 5855), Majlis ke Aadaab (Bukhari 6229), Ghar mein Aana (An-Nur 24:61), Raat Hone Par (Bukhari 3280).
- The list now runs as a day: waking, washroom, wudu, miswak, clothes, masjid, eating, salaam, sitting together, coming home, night, sleep.
- Not added: a dua for leaving home, because none is in Sahih al-Bukhari (the known ones are in Abu Dawud and Tirmidhi).
- Roman of the Arabic duas in Bukhari 6312 and 142 corrected; "zikr" in Bukhari 5630 read as "sharmgaah" so it is not confused with dhikr. sunnat.js v2, service worker shell v69.

## 2026-12-11: Hazrat Hamza (RA)
- Hazrat Hamza (RA): 3 parts, told as Bukhari 4072 narrates it (Wahshi's own account of Uhud, meeting the Prophet ﷺ, and Musailamah), with the full verified translation. It was earlier left out for being harsh; the owner asked that every story be told as the source narrates it.
- sahaba.js v5.

## 2026-12-11: Masnoon Amal
- New page sunnat.html (Menu > Daily > Masnoon amal): everyday Sunnahs in the same reader as the stories, three languages, audio, share image, offline cache and sitemap entry.
- Khaane ki Sunnatein (Bukhari 5376, 5398, 5458), Sone ki Sunnatein (Bukhari 6320, 247), Salaam aur Chheenk (Bukhari 12, 6231, 6224), Miswak aur Daahini Taraf (Bukhari 887, 168), Masjid mein Daakhil Hona (Bukhari 444, with a Hanafi note on the makruh times).
- Roman Urdu of the Arabic duas inside Bukhari 5458, 6320 and 247 is corrected by hand.
- New tests/sunnat_verification.js; menu test expects "Masnoon amal". Service worker shell v67, menu.js v15.

## 2026-12-11: UX pass (from the UI UX Pro Max rules)
- Audited all 23 pages at 390 and 1440 for tap size, small text, contrast, missing labels and sideways scroll. No sideways scroll and no images without alt text were found.
- Phone tab bar labels are now 12px (were 11.2px); the 99 Names number badges are 12px (were about 10px).
- On touch screens, city chips, Names category chips and the story language buttons are now 44px tall.
- The About page footnote uses the existing --text-muted colour so it passes contrast.
- The menu filter box has a proper label for screen readers.
- No colour, header or footer changes. Service worker shell v66.

## 2026-12-11: Sahaba, fourth batch
- Hazrat Abu Hurairah (RA): 2 parts. Hadith: Bukhari 118, 3648.
- Hazrat Abdullah ibn Abbas (RA): 2 parts. Hadith: Bukhari 3756, 143.
- Hazrat Khalid bin Waleed (RA): 1 part. Hadith: Bukhari 3757 (Roman "alam", flag, fixed).
- Hazrat Hamza (RA) is left out for now: the only detailed Sahih account (Bukhari 4072) describes his martyrdom graphically.
- Service worker shell v65.

## 2026-12-11: Sahaba, third batch
- Hazrat Bilal (RA): 2 parts. Hadith: Bukhari 3754, 1149.
- Hazrat Khadijah (RA): 3 parts. Hadith: Bukhari 3815, 3820, 3818.
- Hazrat Aishah Siddiqah (RA): 2 parts. Hadith: Bukhari 3768, 3769, 3771.
- Hazrat Fatimah Zahra (RA): 2 parts. Hadith: Bukhari 3767, 3705.
- Service worker shell v64.

## 2026-12-11: Sahaba, second batch
- Hazrat Usman Ghani (RA): 2 parts. Hadith: Bukhari 3695, 3698, and Al 'Imran 3:155.
- Hazrat Ali Murtaza (RA): 4 parts. Hadith: Bukhari 3701, 3703, 3705, 3706. The Roman reading of "alam" (flag) in Bukhari 3701 is fixed (it was read as "ilm").
- Service worker shell v63.

## 2026-12-11: Stories of the Sahaba
- New page sahaba.html (Menu > Explore > Sahaba), with the same reader, look and languages as the Anbiya stories, its own share image, offline caching and sitemap entry.
- Hazrat Abu Bakr Siddiq (RA): 4 parts. Hadith: Bukhari 3661, 3653, 3662, 3654, 3675, 3693, and At-Tawbah 9:40.
- Hazrat Umar Farooq (RA): 4 parts. Hadith: Bukhari 3689, 3681, 3691, 3683, 3692.
- The Anbiya page now says every prophet named in the Quran is covered, and points to the Sahaba stories.
- New tests/sahaba_verification.js; the menu test expects the Sahaba link. Service worker shell v62, menu.js v14.

## 2026-12-11: Seerat of Huzoor ﷺ
- Huzoor Nabi-e-Kareem ﷺ: 11 parts, 24 Ayat and 9 Hadith from Sahih al-Bukhari (3, 4770, 3231, 3653, 4287, 1739, 4463, 3560, 6035). The cave of Hira, Ad-Duha, the call from Safa, Ta'if, the Night Journey, the cave of Thawr, Badr, the conquest of Makkah, the Farewell Hajj, his last words, and his character.
- A non-breaking space keeps ﷺ on the same line as the name. The Anbiya list now has 23 stories. Service worker shell v61.

## 2026-12-11: Hazrat Idris (AS)
- Hazrat Idris (AS): 1 part, 5 Ayat (Maryam, Al-Anbiya), placed after Hazrat Adam (AS). All prophets named in the Quran before Huzoor ﷺ are now covered: 22 stories. Service worker shell v60.

## 2026-12-11: Anbiya, seventh batch
- Hazrat Zakariya and Yahya (AS): 4 parts, 17 Ayat (Al 'Imran, Maryam, Al-Anbiya), with two Duas of Zakariya (AS).
- Hazrat Isa (AS): 8 parts, 39 Ayat (Al 'Imran, Maryam, Al-Ma'idah, An-Nisa, As-Saff). Maryam, the good news, the palm tree, the baby who spoke, the signs by Allah's permission, the table from the sky, being raised to Allah, and his return. Hadith: Bukhari 3432, 3448, 3442.
- The home Anbiya card now counts 21 stories. Service worker shell v59.

## 2026-12-11: Anbiya, sixth batch
- Hazrat Ilyas (AS): 2 parts, 10 Ayat (As-Saffat, Al-An'am).
- Hazrat Al-Yasa and Dhul-Kifl (AS): 1 part, 4 Ayat. The Quran gives little detail about them, and the story says no more than it does.
- Hazrat Yunus (AS): 4 parts, 16 Ayat (As-Saffat, Al-Anbiya, Al-Qalam, Yunus), with the Dua from inside the fish. Hadith: Bukhari 3416.
- The home Anbiya card now counts 19 stories. Service worker shell v58.

## 2026-12-11: Anbiya, fifth batch
- Hazrat Dawud (AS): 5 parts, 17 Ayat (Al-Baqarah, Saba', Sad, Al-Isra, Al-Anbiya). Jalut, the Zabur, soft iron, the two who climbed the wall, and the best prayer and fast. Hadith: Bukhari 3417, 2072, 1131.
- Hazrat Sulaiman (AS): 6 parts, 26 Ayat (Al-Anbiya, An-Naml, Sad, Saba'). The field case, the wind and the jinn, the valley of the ants, the hoopoe and the queen of Saba, the throne, and his staff.
- The home Anbiya card now counts 16 stories. Service worker shell v57.

## 2026-12-11: Anbiya, fourth batch
- Hazrat Musa (AS): 15 parts, 82 Ayat from Al-Qasas, Ta-Ha, Ash-Shu'ara, Al-A'raf, Yunus, Al-Baqarah and Al-Kahf. From the river to Madyan, the fire at Tuwa, the staff, the magicians, the parted sea, Firaun's end, the calf, "show me Yourself", and Al-Khidr. Hadith: Bukhari 2004 (Ashura) and 3401 (Musa and Al-Khidr, folded as a long Hadith).
- Hazrat Harun (AS): 3 parts, 11 Ayat, Bukhari 4416.
- The home Anbiya card now counts 14 stories. Service worker shell v56.

## 2026-12-11: Honest search, and Anbiya on the home page
- Search no longer falls back to Dua-e-Yunus when nothing matches (e.g. "rajab ki dua"). It now says "No exact match", and offers the right guide page (Janaza, Zakat, How to pray, Nafl, Hajj, Calendar, Azkar) and the closest verified Duas.
- New Duas: Rajab (Mishkat al-Masabih 1369, clearly labelled weak, Da'if), the new moon (Tirmidhi 3451), Laylatul Qadr (Tirmidhi 3513) and sneezing (Bukhari 6224). Also on the Duas page.
- A weak narration is never labelled "Authentic Hadith Reference".
- More everyday words find the right Dua: exam, gaadi, bukhar, ghussa, qabristan, maut ki khabar, astaghfar, bachon ke liye.
- Home: a small "Anbiya ke Qisse" card under the Sunnah of the day, with "Jaari rakhiye" for a half-read story.
- Fixed: the greeting card ("salam") and the new search card were styled as the welcome pop-up. CSS build 28, service worker shell v55.
- New test: tests/search_nomatch_verification.js (47 searches).

## 2026-12-10: Anbiya, third batch
- Hazrat Yaqub (AS): 5 parts, 18 Ayat, Bukhari 3390. Sabr-e-jameel, "I complain only to Allah", and his last advice (2:132-133).
- Hazrat Yusuf (AS): 12 parts, 61 Ayat from Surah Yusuf, Bukhari 3387 and 3390. The palace chapter is told modestly.
- Hazrat Ayyub (AS): 3 parts, 6 Ayat, Bukhari 3391.
- Hazrat Shuaib (AS): 5 parts, 15 Ayat. Honest measure, and "wa ma tawfiqi illa billah".
- The Urdu translation's bracketed notes that add names the Quran does not give (Zulaikha, Binyamin, Kanaan) are left out.
- Common Roman spelling fixes now apply to every story. Service worker shell v54.

## 2026-12-10: Anbiya, second batch
- Hazrat Ibrahim (AS): 12 parts, 39 Ayat, Bukhari 3350 (his father on the Day of Judgement).
- Hazrat Lut (AS): 6 parts, 16 Ayat, Bukhari 3375. Told modestly: the sin is named as the Quran names it, without detail.
- Hazrat Ismail (AS): 7 parts, 14 Ayat. Zamzam, the seven runs, the dream, the great sacrifice and building the Kaaba, from Bukhari 3364 and 3371.
- Hazrat Ishaq (AS): 4 parts, 13 Ayat, Bukhari 3371.
- A very long Hadith (Bukhari 3364) folds away under "Poori Hadith padhiye", and Listen skips it, because the story lines above already tell it.
- Each Hadith's chain and text are now turned into Roman Urdu separately. A few Roman spellings were fixed per story where a word has two readings (jilaata, pai dar pai, purwa hawa). Service worker shell v53.

## 2026-12-10: Anbiya (Stories of the Prophets), first batch
- New page anbiya.html: the list of Prophets, and a reader for each (anbiya.html?p=<id>), in Roman Urdu, English and Urdu. Menu → Explore → Anbiya.
- Hazrat Adam (AS) moved here from the preview (the old link forwards). New: Hazrat Nooh (AS) (8 parts, 28 Ayat, Bukhari 3339), Hazrat Hood (AS) (5 parts, 19 Ayat, Bukhari 1035), Hazrat Saleh (AS) (6 parts, 15 Ayat, Bukhari 3380).
- Every story line only restates the Ayah or Hadith named under it; no Israiliyat, no names that are not in the Quran or Sahih Hadith (Nuh's son stays unnamed). Ayat: alquran.cloud (Uthmani, Jalandhry, Sahih International). Hadith: Sahih al-Bukhari, Urdu and English from hadith-api, linked to sunnah.com. Bukhari 4829 and 3377 were left out: the Urdu was shortened or added a name in brackets.
- Duas from the Quran in the stories are marked "Quran ki Dua". At the end of a story: "Agla qissa" to the next Prophet. The list shows read / continue.
- Each story loads only when opened. Service worker shell v52. Story test now checks every listed Prophet.

## 2026-12-10: Night mode
- Settings → Night mode: a dark page in the same Ocean Teal, saved on the device and applied before the page paints, so there is no white flash. Every page and card follows; photos, the footer, the home night sky and the teal headings keep their own colours. The browser bar turns dark too.
- Light mode is unchanged. Sphere still 60 fps in night mode.
- CSS build 27, settings.js v3, menu.js v11. New test: night_mode.

## 2026-12-10: Big Urdu to Roman word list, follow-along translation
- New word list assets/js/urdu-roman-dict-2.js: 11,482 more real Urdu words. They come from all 31,856 different words in the Urdu translations of Bukhari, Muslim, Abu Dawood, Tirmidhi, Nasa'i, Ibn Majah and the Quran (Jalandhry). Every word that appears at least twice was reviewed: 11,482 needed a correct spelling, 2,600 the letter rules already spelled right, and 716 were broken pieces or unclear words, left out rather than guessed. Words with two readings (محرم, الم, جدہ) are left to context.
- Words in the word lists now cover 97.6% of every word in those books (94.8% before). Loaded quietly after the page settles; cached for offline.
- Words written with a dagger alif are looked up as written first (منیٰ → Mina, not "mani").
- Quran: while an Ayah plays, its translation (Roman Urdu, Urdu or English) is highlighted, and the page follows the recitation Ayah by Ayah.
- CSS build 26, service worker shell v51. New test: urdu_roman_dict.

## 2026-12-10: Sunnah of the day, Islamic days line
- Home: "Sunnah of the day" under Hadith of the Day. 28 small Sunnahs (eating, drinking, sleeping, Salaam, neighbours, guests, miswak, Duha...), one per day, each with its Sahih al-Bukhari or Sahih Muslim reference linked to sunnah.com (all checked there). English, Roman Urdu, and Listen in Urdu.
- Home ribbon: a short line from 10 days before Islamic New Year, Ashura, Eid al-Fitr, the first ten days of Dhul Hijjah, the Day of Arafah and Eid al-Adha ("Day of Ashura is in 3 days"), linking to the calendar. It follows the moon-sighting setting. On phones it takes the Friday line's place on those days.
- The Jumu'ah checklist already exists (jumuah.html, linked from the ribbon every Friday).
- Service worker shell v50. New tests: islamic_days, sunnah_of_day.

## 2026-12-10: Listen in Urdu under Roman Urdu
- Every Roman Urdu meaning now has "Listen in Urdu": Quran reader (Surah, Parah and Ayah views), Hadith, the search result and the Daily Dua. The Urdu voice reads the matching Urdu-script text, because an Urdu voice cannot read Latin letters well.
- Duas page: "Listen in Urdu" under each Urdu meaning (shown in Urdu and Both modes).
- The buttons appear only on devices with an Urdu voice, so Urdu is never read by an English or Hindi voice.
- Transliteration lines (how to pronounce the Arabic: Namaz, Hajj, Janaza, Kids, Ramadan, Nafl, Routine) are Arabic in Latin letters, not Roman Urdu, so they keep their Arabic listen buttons.
- New test: tests/roman_voice_verification.js.

## 2026-12-10: Stories of the Prophets preview (Hazrat Adam AS)
- Preview page preview/anbiya-adam/ (noindex): the story of Hazrat Adam (AS) in 9 short parts, one part at a time with a "Next part" button, in Roman Urdu, English or Urdu (choice and place are remembered).
- 22 Quran Ayah cards (Uthmani Arabic; Urdu Jalandhry; English Sahih International; Roman Urdu from the site's Urdu-to-Roman engine), each with the qari's recitation. 3 Sahih al-Bukhari Hadith cards (3326, 3409, 3335) with sunnah.com links; the chain of narrators folds away.
- Story lines only restate the Ayah or Hadith named under them; nothing from outside the Quran and Sahih Hadith.
- "Listen to this part" plays the recitation of each Ayah and reads the story with the device's own voice: the Urdu voice reads the Urdu text in Roman Urdu and Urdu modes, the English voice in English. The line being read is highlighted.
- 43 new words in the Urdu-to-Roman word list. New test: tests/story_verification.js.

## 2026-12-10 (batch 24): header B, smooth sphere, phone tab bar, sleep search
- Header B (owner's pick) on every page: logo left; a search pill, the next-prayer chip (from the month saved on this device) and Saved on the right. On phones the search is an icon and the prayer chip hides. The home keeps its Bismillah/Hijri/Jumu'ah strip.
- 99 Names sphere: the steady spin is now a CSS animation on its own layer (off the main thread), the cards are placed once and the sphere fades in as one piece (no 99 fly-in animations), the size is measured only on resize, lighter card shadows, and the sphere is built in an idle moment. At 4x CPU throttle on a 390px phone: spinning went from 36-59 fps with up to 1.5 s of long tasks to a steady 60 fps with none; the start went from 13-33 fps to 43-55 fps.
- Phones: a bottom tab bar (Home, Quran, Prayer, Tasbih, More) that slides away while reading down and returns on scroll up; not on laptops.
- First-time states: "Read one Ayah to begin" instead of "+0 / +0"; the city picker is at the top of Prayer Times; a one-time welcome hint on the home page.
- Search: "neend na aane ki dua", insomnia, "can't sleep" and similar now show the sleep Dua (Bukhari 6324) with a note on the other Sunnahs before sleep (Ayat-ul-Kursi, Bukhari 2311; the three Quls, Bukhari 5017; Tasbih 33/33/34, Bukhari 3705 and Muslim 2727), instead of Dua-e-Yunus. Clear phrase matches are answered locally, so the AI cannot swap in a different Dua. New test: tests/sleep_search_verification.js.

## 2026-12-10: Asr is Hanafi everywhere
- Prayer Times: Asr uses the Hanafi time in every region (Gulf, Egypt, South-East Asia included), also for older saved settings; the other-school Asr option is removed, as Sukun follows the Hanafi madhab only.

## 2026-12-10 (batch 23): professional finish
- Home top is one night-sky block: the ribbon and header use the footer's deep teal with a white logo; the header turns white once the page scrolls.
- One icon style: emoji in the Quran/Parah reader, Hasanat meters, Save buttons, toasts and voice search replaced with the site's teal line icons.
- Dua of the Day and Hadith of the Day share one card system (teal top line, reading width, one row of buttons); a faint footer pattern sits behind the middle of the home; the 99 Names band has a real heading and a larger sphere.
- Quran and Parah reader: Hasanat and the Surah virtue fold into one closed "About this Surah" row, and the audio, view and translation bars are compact, so the text starts on the first screen.
- Sources: the Surah Yaseen, Ar-Rahman and Al-Waqi'ah virtue narrations are now labelled "Graded weak (da'if) by scholars" with unsupported extra claims removed; Al-Mulk, Al-Kahf and Ayat-ul-Kursi cite exact references (Abu Dawud 1400, Tirmidhi 2891/2892, Muslim 809, Bukhari 2311).

## 2026-12-10 (batch 22): phone cache fix, slim icon rail, shorter hero
- Fix (1b07b4d): a phone with an older offline copy could show the new home with an old stylesheet (unstyled page, desktop sidebar at the top). The service worker (v47) now fetches CSS from the network first like scripts, footer.js reloads once if an older stylesheet was served (build marker), and the desktop sidebar stays hidden below 1024px even without its styles.
- Desktop: the sidebar is now a slim 76px icon rail (Home, the ten Explore icons, then "More") with tooltips. The rail button at the top opens the full labelled sidebar (260px, it pushes the page); the choice is remembered on the device and applied before first paint.
- Home hero is shorter with a slightly smaller heading: on a 1366x768 laptop the search card and Continue reading show without scrolling.

## 2026-12-10 (batch 21): night-sky home (design A)
- The home now opens with a deep teal night-sky band (the footer's own colours, stars and arch lines as light CSS, no animation) holding "Assalamu Alaikum", the heading, the search card and a small next-prayer chip ("Asr at 3:21 pm · in 40 min", from the saved Prayer Times city; otherwise "Set your city for prayer times").
- Continue reading + My Hasanat sits over the lower edge of the band; the Daily Masnoon Dua and Hadith of the Day follow unchanged.
- The 99 Names sphere now turns in a matching night-sky band that flows into the footer. The footer itself is unchanged.
- The three design previews were removed (design A chosen). Lighthouse mobile 88-89.

## 2026-12-10 (batch 20): Hijri date at Maghrib, desktop sidebar, home design previews
- The Islamic day now starts at Maghrib: after Maghrib the Hijri date shown in the top ribbon, the footer, the Islamic calendar, Prayer Times and Ramadan is the next day's. Maghrib comes from the saved Prayer Times city (exact time), else sunset for the saved coordinates or the device's time zone, else 18:00. The moon-sighting offset still applies, and an open page updates at Maghrib. New assets/js/maghrib.js on every page; tests/maghrib_verification.js.
- Desktop (1024px and wider): the menu is now a permanent left sidebar on every page: Home, then Explore (with icons), Learn, Daily and Sukun, the current page highlighted, groups that fold (remembered on the device) and its own scroll. Phones and tablets keep the menu button and sheet.
- Search waits for the Cloudflare check only on the first search of a page, and at most 3 s.
- Three home design previews (not linked, noindex, not in the sitemap or offline cache): preview/home-a.html (Night sky), home-b.html (Mehrab cards), home-c.html (Dashboard). The live home is unchanged.
- Service worker v46.

## 2026-12-10 (batch 19): a simple home page
- The home page now holds only: Search (with the Try chips), Continue reading with My Hasanat, the Daily Masnoon Dua, the Hadith of the Day and the turning 99 Names sphere.
- The ten Explore shortcuts (Quran, Parahs, Hadith, Tasbih, Prayer Times, Azkar, Duas, Qibla, Khatam, 99 Names) moved to the top of the menu sheet on every page, with the same icons and short lines. Quran, Parahs and Hadith open their reader drawer as the cards did; Tasbih opens the counter. The menu's other groups are now Learn, Daily and Sukun.
- The home header keeps the logo, Saved and the menu button (now shown at every width).
- Continue reading + My Hasanat shows from the first visit (with "Start reading" before any progress), drawn in the page itself so it appears at once.
- The 99 Names sphere loads only when it nears the screen, turns on its own (not with reduced motion), and tapping a Name opens it on the 99 Names page. Its styles moved to assets/css/asma3d.css, shared with asma.html.
- Faster home page: the Quran list and the main script start right after the first paint, and Cloudflare Turnstile loads on first use of search instead of with the page. Lighthouse mobile about 71 to 88, LCP about 6.4 s to 3.1 s (gzip, as on GitHub Pages).
- Service worker v45.

## 2026-12-10 (batch 18.1): one less file per page, repo clean-up
- The fallback font rules now live at the end of polish.css instead of a separate font-fallback.css, so every page makes one less render-blocking request (it cost about 0.7 s of first paint on a slow phone network on About, Hajj, Namaz, Privacy, Ramadan and Zakat). The CSS order is unchanged.
- Fixed a batch 18 slip: the fallback font rules had switched Arabic text from Amiri Quran back to plain Amiri on every page, which also downloaded 128 KB of extra font before the first paint. Arabic is Amiri Quran again. Service worker v44.
- Kids Corner: the letter and Surah grids hold their space before kids.js fills them, so the Kalima section no longer jumps.
- Removed files the site never uses: docs/crisis_helpline_reference.md (the site shows no helpline numbers), assets/icons/icon-full.svg and assets/icons/icon-maskable.svg (the PNG icons are the ones in use).

## 2026-12-10 (batch 18): faster pages on every page, no page jumps, reference fixes
- Fonts no longer block the first paint on all 22 pages; metric-matched fallback fonts (assets/css/font-fallback.css, from feat/ag-font-fallback) keep the text the same size while the real fonts load.
- Page jumps removed: the header keeps room for the menu button, and pages whose main block is drawn by JavaScript (Jumu'ah, Khatam, Duas, Calendar, Nafl, Tajweed, Azkar, Routine, Prayer, 99 Names) hold that space from the start. The Names quiz score badge sits on its own line on phones.
- References checked on sunnah.com: thunder Dua now cites Muwatta Malik 56:26 (athar of Amir ibn Abdullah ibn az-Zubayr, words from 13:13) instead of Malik 1801; sleeping Dua drops Bukhari 6313; Tirmidhi 1987 -> 1956 and Abu Dawood 1520 -> 1479 in the Hadith registry; azkar "Raditu billahi" Abu Dawood 1531 -> 5072; Abu Dawood 5090, 5084 and Tirmidhi 3604b added next to vol/page citations; drinking Dua adds Muslim 2028.
- Test from feat/ag-tests-batch12: continuous Ayah audio, sleep timer, Hadith audio, backup round trip, Report a mistake, Friday line, Hifz hide.
- Service worker v42.

## 2026-12-10 (batch 17.1): two follow-ups from the full suite
- Khatam: when the reader is already past today's portion, the next portion starts after their page; a partial page keeps today's target.
- Qibla: the dial starts from the first compass reading (no half-turn at start).
- Service worker v41.

## 2026-12-09 (batch 17): line-by-line code audit fixes
- Security: Restore from backup keeps only valid Sukun data and skips the rest; Saved Duas, bookmarks, Story and the Surah reader escape all text; Remove buttons use data attributes.
- Quran reader: no tab freeze from Parah autoplay; no wrong Surah text after a fast switch; endless spinner on API errors fixed; audio from one reader no longer marks Ayahs in another; drawer audio and sleep timer stop with the reader; Hifz hide does not carry over; Ayat-ul-Kursi Hifz and audio use Ayah 255; Back/Escape clean up history; Android Back closes Tasbih.
- Search: AI is called only on Enter or a topic tap; older answers cannot replace newer screens; a Surah opens only on Enter; every spelling of Surah (sureh, sure, sura, surat, suratul, surah-e, soorah, sorah, sooreh, سورت) works in search and the Quran list filter; follow-up chat shows the AI reply; Hadith number jumps have no race; share text keeps the full reference.
- Daily tools: Ramadan rollover at midnight, city race, city month and a yearly fasting tracker; Khatam target no longer moves when saving a page; Prayer race and Sunrise row; Qibla search race and smooth dial past North; Duas broken links.
- Learning pages: Tajweed audio, Quran search clear, Tafsir Escape, quiz retry score, 99 Names drag, Jumu'ah week change, Kids highlight, Hajj screen-reader list, Istikhara opening labelled with a link to the full Dua.
- Shell: service worker registered on every page; menu and settings reopen during close; focus returns to a visible button; share fallback without blocked popups; expired AI session token cleared.
- Worker: body size checked before reading, bad or empty messages rejected, upstream failures return clean errors, Hadith errors are not cached.
- Service worker v40.

## 2026-12-09 (batch 16): Hanafi fixes, faster fonts on three pages

- **Janaza:** the note now says only Hanafi method. The Sana is the Hanafi Janaza Sana with "wa jalla thanaa'uka", labelled Hanafi practice, based on the Sana of Abu Dawood 775 / Tirmidhi 243, with a plain note that the added words come from Hanafi books (al-Hidayah) and are not in those Hadith.
- **How to pray, Jalsa:** sit calmly with tuma'ninah; "Rabbighfir li" is no longer a Fard step, only a short note that it may be said in Nafl prayers (Abu Dawood 874).
- **Hajj:** the two Rakat after Tawaf are marked Wajib (Hanafi).
- **Jumu'ah:** "In Hanafi fiqh, the Friday Ghusl is Sunnah Mu'akkadah."
- **Nafl:** Tirmidhi 586 is graded simply Hasan.
- **Fonts:** About, Duas and Tajweed load their fonts without blocking the page. Other pages stay as they are, because there it made the layout jump.

## 2026-12-09 (batch 15): footer v3

- **Footer, every page:** a deeper teal band with a fine line tracing the arch and a softer star pattern; four short link groups (Read, Daily, Learn, Sukun; the menu still lists every page); the Hijri date as a small pill with a crescent; a thin divider with a small mehrab; the founder's intention beside Ar-Ra'd 13:28, which now sits in a mehrab-shaped frame; and a quiet bottom bar: "Made with sincerity as Sadaqah Jariyah · Free forever, no ads". Phones keep the accordions and the footer is shorter than before.

## 2026-12-09 (batch 14): accessibility pass 2, canonical links, site health test

- **Prayer Times, Qibla, Azkar, 99 Names:** clear focus rings on every control; text that was too light now passes WCAG AA (passed prayer rows, Qibla labels, Azkar links and counters, the 99 Names heart and the Mercy colour). Screen readers hear the next prayer, the Qibla direction (only when it changes, never per frame), each Azkar count and the 99 Names actions. Azkar tabs switch with the arrow keys; the 99 Names dialog keeps focus on Previous / Next. The new styles live in the shared polish.css, not inside the pages.
- **Canonical links** added to Prayer Times, Duas, Azkar, Qibla, Khatam, 99 Names, About and Privacy, so every page in the sitemap now has one.
- **Site health test** (tests/site_health_verification.js): every page in the sitemap is opened and checked for broken links and files, title, description, share tags, canonical link, image alt text and page errors.

## 2026-12-09 (batch 13): Jumu'ah, Nafl and Tajweed guides, faster pages, accessibility, Hanafi only

- **Jumu'ah checklist** (jumuah.html): Ghusl, best clothes, Miswak, perfume, going early, Surah Al-Kahf, Durood and the Dua hour, each with its Hadith reference; ticks reset every Friday. The Surah Al-Kahf item cites only the Friday narration (al-Hakim and al-Bayhaqi, Sahih al-Jami' 6470) and quotes no wording; the unrelated Bukhari 3614 and Abu Dawood 4323 were removed. The home Friday line now opens this checklist.
- **Nafl prayers** (nafl.html): Tahajjud, Duha and Ishraq, Istikhara (the Dua reused from the Duas page), Tarawih (20 rakats) and Eid (3 extra Takbeers in each rakat, basis Abu Dawood 1153). Witr: 3 rakats, one Salam, Qunut before Ruku. Duha's Muslim reference corrected to 720; quotes match the source wording.
- **Tajweed basics** (tajweed.html): Harakat, Madd, Izhar, Idgham, Iqlab, Ikhfa, Qalqalah and heavy letters, each with a Quran example loaded from the Quran data and audio. Madd lengths corrected (4-5 counts before Hamza, 6 before Shaddah or Sukoon).
- All three are in the menu, the footer, the sitemap and the offline cache, with their own share images.
- **Faster Hajj, Zakat and How to pray:** fonts load without blocking the page and the first steps are in the HTML, so text shows at once; the script then redraws them from its data. They keep the shared site styles (no copied CSS).
- **Accessibility:** clearer focus rings, focus returns correctly in the 99 Names quiz, and the calendar, quiz and Kids corner announce changes to screen readers.
- **Hanafi only:** the "other schools may differ" notes were removed from the Nafl, How to pray and Hajj pages.
- **Zakat guide** (zakat.html): three calm, closed sections under the calculator. "How to calculate" (add up, subtract debts due now, compare with the silver Nisab of 612.36 g / 52.5 tola, give 2.5% after a lunar year). "Who can receive Zakat": Quran 9:60 loaded from the Quran text service (not typed by hand), the 8 categories in one line each, who cannot receive it (parents and children, spouse, Sayyids: Sahih Muslim 1072, non-Muslims: Sahih al-Bukhari 1395, anyone who owns the Nisab) and relatives who can (an-Nasa'i 2582, Bukhari 1466). "How to give": niyyah, tamlik, no need to say it is Zakat, giving early. Rulings without a Hadith are marked "Hanafi ruling". The calculator keeps silver as the default and says gold is only for someone who owns gold alone.

## 2026-12-09 (batch 12): continuous audio, Hifz tools, Report a mistake, Backup

- **Quran audio carries on:** tap Listen on any Ayah (Surah or Parah) and the next Ayahs play one after another until the end of the Surah or Parah, with the current Ayah highlighted and followed. A bar at the bottom has Pause / Resume, Stop and a **sleep timer** (15, 30, 60 minutes or end of the Surah). One audio element is reused, so it keeps going with the screen locked, and the lock screen shows the Ayah with play / pause / next / previous (Media Session) where the browser allows. Each Ayah still counts its Hasanat once. Hifz repeat keeps its own player.
- **Hadith voice carries on:** Listen in Arabic or Urdu moves on to the next Hadith of the chapter (loading more when needed); pressing the button again stops it.
- **Surah info:** the order of revelation (e.g. Al-Fatihah: revealed 5th), from the Tanzil Quran metadata, next to Makki/Madani and the number of Ayahs.
- **Hifz:** "Hide the Arabic to test yourself" (tap an Ayah to peek), and a tracker per Surah (Learning, Memorised, Needs revision) with a list of memorised and to-revise Surahs. Saved on the device.
- **Report a mistake:** a quiet link on every Ayah, Hadith and Dua card. A short form (what looks wrong, optional details) opens the reader's email app with the exact reference, text id and page filled in. No server.
- **Backup & Restore** (Settings): save all progress and settings as one .json file and restore it on another phone, after a check and a confirm. Keys, sign-in data and caches are never included.
- **Fridays:** the home ribbon shows "Today is Jumu'ah: read Surah Al-Kahf", which opens Surah Al-Kahf.
- **Google:** structured data (WebSite + Organization with the logo) on the home page; every sitemap entry has a last-modified date.
- **99 Names sphere:** the Names are now spread evenly (golden-angle sphere), so there are no large empty holes, and on phones the whole globe fits inside its box with a margin.
- Offline app shell v35.

## 2026-12-09 (batch 11): 99 Names practice, and the sphere on phones

- **99 Names practice** (names-quiz.html), built by Antigravity, audited and wired in here. Quiz: an Arabic Name with 4 meanings to choose from (rounds of 10, 25 or all 99), score, best score kept on the device, and "Retry wrong ones". Flashcards: Previous / Show meaning / Next / Shuffle. Every Name, meaning and explanation comes from the same data file as the 99 Names page; nothing new was written. Listen uses the phone's own Arabic voice and hides when there is none.
- Audit fixes: buttons were falling back to the system font (an invalid `font: … inherit` rule); flashcards showed the raw group key ("mercy") instead of its label ("Mercy"). The page now uses the shared header, menu and footer.
- **99 Names sphere on phones:** phones used to open the List, so the sphere was only one tap away and easy to miss. Every screen now opens the sphere (List stays one tap away and is remembered). On phones the sphere is scaled so the whole ball fits the screen; drag to turn it, tap a Name to read it in full.
- The 99 Names page links to the practice page; the menu (Read) and every footer list it after 99 Names. Sitemap, link-preview image, offline app shell v34.

## 2026-12-09 (batch 10): Islamic calendar

Built by Antigravity, audited and wired in here.

- **Islamic calendar** (calendar.html): every day of the month with its Hijri date, from the same calculation and moon-sighting setting as Prayer Times and the footer (India: one day behind Makkah by default). Previous, Today and Next; today highlighted.
- Key days only: 1 Ramadan, Eid al-Fitr (1 Shawwal), Day of Arafah (9 Dhul Hijjah), Eid al-Adha (10 Dhul Hijjah) and Ashura (10 Muharram), with the note "Date may differ by a day with local moon sighting."
- Audit fix: on phones the full Hijri month name broke mid-word in the narrow day cells. Phones now show the Hijri day number, and a short month name where a Hijri month begins; screen readers still hear the full date.
- Menu (Daily) and every footer list it after Prayer Times. Sitemap, link-preview image, offline app shell v33.

## 2026-12-09 (batch 9): Janaza guide, Kids corner

Built by Antigravity on two branches, then audited, corrected and wired in here.

**New pages**
- **Janaza guide** (janaza.html): what to do at the time of death, Ghusl, Kafan (3 cloths for men, 5 for women, Hanafi), the Janaza prayer with its four Takbirs and verified Duas, burial and condolence. "Print this guide" prints only the guide.
- **Kids corner** (kids.html): the 28 Arabic letters (tap to hear where the device has an Arabic voice), the six Kalimas marked as a traditional South Asian compilation with the sources of their phrases, six short Surahs that open in the Quran reader, and 8 everyday Duas from the Duas page.

**Corrections made in the audit**
- Janaza Sana: the Hadith text is shown as it is; a note says Hanafi books add "wa jalla thanaa'uka" in Janaza.
- Dua for the deceased (our living and our dead): now cites Tirmidhi 1024 and Ibn Majah 1498, whose wording it matches. Abu Dawood 3201 has a different order and is no longer cited.
- Sahih Muslim 963 numbering clarified.
- Kalimas: two references that could not be confirmed (Muslim 16; Musnad Ahmad 19606 / Al-Adab al-Mufrad 716) are removed.
- Arabic letter names use one spelling style, and similar letters are told apart (Ḥaa, Ṣaad, Ḍaad, Ṭaa, Ẓaa). Letter tails no longer cross the names.
- The batch 8 pages (How to pray, Ramadan, Zakat, Hajj, Daily routine) get their own page style back.

**Site**
- Menu and every footer: Read adds Janaza guide and Kids corner. Sitemap and link-preview images added. Offline app shell v32.

## 2026-12-09 (batch 8): How to pray, Ramadan, Zakat, Tafsir, Quran search, Hajj & Umrah, Daily routine

Built by Antigravity on seven branches, then audited, corrected and wired in here.

**New pages (each on the shared header, footer, menu and link-preview image)**
- **How to pray** (namaz.html): Wudu to Salam in 10 steps, each recitation in Arabic, Roman Urdu and English with its source, plus a Hanafi rakats table.
- **Ramadan** (ramadan.html): today's Sehri and Iftar for your city with a countdown, the 30-day timetable, verified Iftar and Laylatul Qadr Duas, and a fasting tracker saved on your device. The home ribbon shows "Ramadan begins in N days" (only in the 90 days before) and "Ramadan, day N" during the month. On phones the ribbon keeps the date, so it stays one line.
- **Zakat calculator** (zakat.html): 2.5% with the Silver or Gold Nisab (612.36 g / 87.48 g). Private: nothing leaves the device.
- **Hajj & Umrah** (hajj.html): Umrah in 5 steps and Hajj day by day (8 to 13 Dhul Hijjah), with a checklist.
- **Daily routine** (routine.html): 14 Sunnah moments from waking to sleep, each with its Dua taken from the same verified list as the Duas page, and an "Open in Duas" link.

**In the Quran readers**
- **Tafsir Ibn Kathir** (English and Urdu) on every Ayah, in the Surah, any-Surah and Parah readers. Text from spa5k/tafsir_api (MIT), pinned to release v1.2.3. Opened Ayahs also work offline.
- **Search in Quran** tab in the Quran drawer: find a word in the English (Saheeh International) or Urdu (Jalandhry) translation, highlighted, 50 per page. A tap opens that Ayah.

**Corrections made in the audit**
- Iftar Dua: graded Hasan (Sunan Abi Dawood 2357). Wudu Dua: Sahih Muslim 234 numbering clarified.
- Hajj: Halq now shows the Prophet's dua for those who shave (Bukhari 1728) instead of Al-Fatihah 1:2. Stoning cites Bukhari 1751 (Takbir with each pebble) instead of 789. Farewell Tawaf cites Bukhari 1755 with the Tawaf Dua (2:201) instead of 2:158. Grades added (Tirmidhi 3585, Abu Dawood 1892: Hasan). Qasr in Mina follows the Hanafi traveller rule.
- Daily routine: notes trimmed to practices with clear sources.

**Site**
- Menu: Read adds How to pray and Hajj & Umrah; Daily adds Daily routine, Ramadan and Zakat. Every footer lists them too.
- New sitemap.xml. Offline app shell v31 includes all new pages.

## 2026-12-09 (batch 7): New logo, new menu, Settings, image share, install, footer v2

**New logo (G1, chosen from the preview rounds)**
- Every page header now shows the teal tile with a white mehrab and crescent, then "Sukun", a thin divider, and سُكُون in Aref Ruqaa calligraphy. The brackets are gone.
- New favicon (SVG, 16 and 32 px), iPhone icon, app icons (192, 512) and separate maskable icons for Android.
- The logo preview page (logo-options.html) is removed from the live site.

**Link previews (WhatsApp, Facebook, X)**
- Every page has complete, page-specific preview tags: title, one-line description, absolute URL, a 1200×630 image with its size and alt text, and a large-image card.
- Each inner page has its own preview image (logo, page name and a one-line tagline, about 50 KB). The home page and 404 use the main logo image.

**Mobile menu**
- A full-height side sheet in three groups (Read, Daily, Sukun) with clean subtitles, the current page highlighted, 54 px rows, a dim backdrop, and the page behind locked.
- Closes with the X, the backdrop or Esc. Keyboard focus stays inside while it is open and returns to the menu button afterwards. On every page, including the inner pages, which had no menu before.

**Settings (new, from the menu and every footer)**
- **Simple mode:** bigger text and buttons, no moving decoration. Applied before the page draws, so there is no flash.
- **Reminders:** Morning Azkar, Evening Azkar, Daily Quran reading and Surah Al-Kahf on Friday, each with its own time. "Add to my calendar" downloads one calendar file. The phone's calendar then alerts every day, even when Sukun is closed or offline. No server and no sign-up.

**Share as an image (by Antigravity, reviewed)**
- Share on any Ayah card (Surah and Parah readers), the Daily Dua, every Dua, the Hadith of the day and Today's Dua now creates a 1080×1350 image card (Ocean Teal, Arabic shaped right-to-left, long text wrapped and auto-fitted). It opens the phone's share sheet, or downloads the image on desktop.
- The text on the card is exactly the text on the page. The card code loads only when Share is tapped. If it cannot load (offline), Sukun shares plain text as before.
- The card labels say "Hadith" and "Dua" (not "Sahih Hadith"), so the card never claims more than its source.

**Install Sukun app (by Antigravity, reviewed)**
- Android and desktop Chrome: the footer button opens the browser's own install prompt. iPhone Safari: a small sheet explains Share, then "Add to Home Screen". The button stays hidden when the app is already installed or cannot be installed.

**Footer v2 (every page)**
- Brand column: the new logo, today's Hijri date, "Install Sukun app", and "Share Sukun with family" ("Every share is Sadaqah Jariyah").
- Link columns are equal height with thin dividers. Links slide in an underline and brighten on hover. On phones they fold into accordions, and the buttons go full width.
- A quieter star pattern, and a soft glow behind Ayah 13:28. The Arabic is larger, the translation sits on its own line, and the reference is a small pill.
- "Our intention" has the logo mark on the left, a comfortable line length, and a signature row: Mohammad Kaif, Founder, Sukun.
- The bottom bar has three parts: © 2026 Sukun · Sadaqah Jariyah, free with no ads · Back to top.

**Faster first load**
- Fonts now load from a `<link>` with early connections to Google Fonts instead of a CSS `@import`, so text appears sooner. The calligraphy font loads only the five letters of سُكُون.

**Notes**
- The service worker is version 6.1.0 (shell cache v30), so installed apps pick up the new files.
- Android may keep the old home-screen icon until the app is removed and added again.
- WhatsApp caches link previews, so an old link may show the old preview for a while. A new link (or adding `?v=2`) shows the new one.

## 2026-12-09 (batch 6): Duas for every occasion, Hadith of the day, Today's Dua

**New**
- **New page `duas.html`, "Duas for every occasion".** 40 Masnoon Duas in 9 groups: waking and sleeping, home and daily routine, masjid, food and drink, travel and weather, Ramadan, family, illness, loss and hardship, and forgiveness and guidance.
- Each Dua shows a short title, its Roman Urdu name, the Arabic, transliteration, the English and/or Urdu meaning, and its Quran or Hadith reference.
- **Search** (English or Roman Urdu, e.g. "travel", "khana", "baarish"), **occasion chips**, and a **Meaning: English / اردو / Both** switch that is remembered.
- **Copy** and **Share** on every Dua. Share opens the phone's share sheet (WhatsApp and others), or WhatsApp on desktop. The shared text includes the reference and a link straight to that Dua (e.g. `duas.html#dua-safar`).
- Works offline (added to the service worker) and is linked from the home Explore cards, the mobile menu and every footer.

**Verified text only**
- The page data is generated by `tools/build-duas-data.js` as an exact copy of the verified Duas already used across Sukun. No Dua text was written for this page. A test fails if the two ever differ.
- The fasting intention ("niyyah") is left out because its wording is not from a marfu' Hadith.

**Hadith of the day (home)**
- A new section under the Daily Masnoon Dua shows one short Sahih Hadith a day, the same for the whole day, from a hand-picked list of 32 (27 from Sahih al-Bukhari, 5 from Sahih Muslim).
- English by default, with an **اردو** switch (remembered), "Read in Arabic", the reference ("Sahih al-Bukhari 6114", or "Sahih Muslim, Book 45, Hadith 90"), Copy and Share.
- The texts are copied unchanged by `tools/build-daily-hadith.js` from the same open source the Hadith reader uses (fawazahmed0/hadith-api). The tool stops if a number's reference or wording is not the expected Hadith.
- Kept light: the 66 KB data file loads only when the section comes near the screen, and the card has reserved space so the page does not jump.

**Today's Dua (Azkar page)**
- A "Today's Dua" card at the top of Azkar, one verified Dua a day from the Duas page, with a link to "All Duas for every occasion".

**Changed**
- Home Explore now has 10 cards in two even rows of 5 on desktop (2 columns on phones).
- The Quran, Parahs, Hadith and Tasbih cards now use the same type and spacing as the other cards (they were slightly tighter).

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
