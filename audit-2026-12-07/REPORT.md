# Sukun live audit - 2026-12-07 (desktop pass only; mobile pass baaki)

## Theek chal raha hai
Home, search (30 queries), Daily Dua, Saved, Contact, Surah list (114), Surah 1/2/9/18/36/55/67/112/114 full ayaat + audio,
Word-by-Word (Amiri Quran), mark read/progress, Parah 1/15/30, Hadith 4 books, Tasbih, About/Privacy/404, PWA/OG/SW.

## Bugs (ranked)
1. Bismillah Ayah 1 ke andar mila hua (Surah 2, 18, 36, 67, 112, 114). Muqatta'at Roman galat: 2:1 "Alm", 36:1 "As". Fatiha text BOM se start.
2. Surah reader me Copy: clipboard deny hone par uncaught NotAllowedError (main.js ~2970), koi toast nahi.
3. Quran drawer filter me "yaseen" likho to kuch nahi milta (registry naam "Ya-Sin").
4. Continue Reading card sirf Parah kholne par "Parah 30 - Not started yet" dikhata hai.
5. Search galat Dua: "walidain" -> family-peace (dua-walidain maujood hai), "naukri" -> karz, "shadi" -> guidance.
6. Hadith Muslim ch.1 = 436 items, Abu Dawood 390 ek saath render - mobile par slow.

## Verify baaki
- Mobile 390 / laptop 1366 pass, mobile menu, overflow
- Parah "Load next" button click, saare 30 Parahs
- Hadith jump galat number toast; /api/wbw, /api/hadith headers; offline test
- AI chat error path real phone par
