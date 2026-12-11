/* ==========================================================================
   SUKUN (سُكُون) — Master Application Engine (v3.0)
   Authentic Quran & Sunnah Knowledge Base (35+ Duas & Surahs)
   Intelligent Multi-Tier Natural Language Search Engine
   Zero Devanagari Hindi • Pure International English UI Controls
   Master Admin: kaifofficial4@gmail.com
   ========================================================================== */

// 1. COMPREHENSIVE AUTHENTIC ISLAMIC KNOWLEDGE BASE (35+ Dimensions)
// One-time security cleanup: Purge fake client-side authentication, mock passwords and legacy BYO keys
(function purgeLegacyAuth() {
  const legacyKeys = [
    "sukun_auth_session",
    "sukun_registered_users",
    "sukun_admin_master_password",
    "sukun_custom_duas",
    "sukun_gemini_api_key",
    "sukun_openai_api_key",
    "sukun_claude_api_key",
    "sukun_openrouter_api_key"
  ];
  legacyKeys.forEach(k => {
    try {
      if (localStorage.getItem(k) !== null) localStorage.removeItem(k);
    } catch (e) {}
  });
})();

const MasterKnowledge = [
  // --- DAILY ROUTINE & SUNNAH DUAS ---
  {
    id: "dua-ghar-bahar",
    title: "Protection When Leaving Home (Ghar Se Bahar Nikalne Ki Dua)",
    category: "Protection & Daily Sunnah",
    phrases: ["ghar se bahar", "ghar se nikalne", "ghar se nikalte", "ghar se nikle", "ghar chhodte", "leaving home", "going out", "exit house", "stepping outside", "bahar nikalne", "ghar ke bahar", "bahar jana"],
    keywords: ["ghar", "bahar", "nikalne", "nikalna", "nikalta", "exit", "outside", "tawakkal", "tawakkaltu", "safeguard", "safar", "hifazat", "protection", "evil"],
    arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    roman: "Bismillaahi tawakkaltu 'alallaah, wa laa hawla wa laa quwwata illaa billaah.",
    translationUrdu: "اللہ کے نام کے ساتھ، میں نے اللہ پر بھروسہ کیا، اور گناہ سے بچنے اور نیکی کرنے کی طاقت صرف اللہ کی مدد سے ہے۔",
    translationEnglish: "In the Name of Allah; I place my trust in Allah, and there is no might nor power except with Allah.",
    reference: "Sunan Abi Dawood (5095) • Jami' at-Tirmidhi (3426) • Sahih",
    waqia: "The Messenger of Allah ﷺ stated: 'When a man steps out of his house and recites this supplication, the angels proclaim to him: You are guided, defended and protected! The devils turn away in helplessness and say to each other: How can you overpower a person who has been divinely guided, defended and shielded?'",
    lesson: "Guarantees complete immunity against road accidents, deceptive people, and spiritual malice whenever stepping outside."
  },
  {
    id: "dua-ghar-dakhil",
    title: "Entering the Home & Seeking Barakah (Ghar Me Dakhil Hone Ki Dua)",
    category: "Protection & Daily Sunnah",
    phrases: ["ghar me dakhil", "ghar me aane", "ghar aane ki", "ghar me aate waqt", "ghar wapsi", "entering home", "returning home", "entering house", "back home"],
    keywords: ["ghar", "dakhil", "aana", "aane", "enter", "inside", "returning", "wapsi", "salam", "family", "barakah"],
    arabic: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    roman: "Bismillaahi walajnaa, wa bismillaahi kharajnaa, wa 'alallaahi Rabbinaa tawakkalnaa.",
    translationUrdu: "اللہ کے نام کے ساتھ ہم داخل ہوئے، اللہ ہی کے نام کے ساتھ ہم نکلے، اور اپنے رب اللہ ہی پر ہم نے بھروسہ کیا۔",
    translationEnglish: "In the Name of Allah we enter, and in the Name of Allah we leave, and upon Allah our Lord do we rely.",
    reference: "Sunan Abi Dawood (5096) • Sahih",
    waqia: "The Prophet Muhammad ﷺ instructed: 'When a person enters his house and mentions the name of Allah upon entering and upon eating, Shaytan says to his companions: You have no place to spend the night and no dinner!'",
    lesson: "Infuses divine peace, affection, and abundance into the home, preventing domestic arguments and misery."
  },
  {
    id: "dua-masjid-dakhil",
    title: "Entering the Mosque (Masjid Me Dakhil Hone Ki Dua)",
    category: "Prayer & Worship",
    phrases: ["masjid me dakhil", "masjid me jane", "entering masjid", "entering mosque", "masjid ki dua", "mosque dua"],
    keywords: ["masjid", "mosque", "dakhil", "enter", "rahmat", "doors", "namaz", "prayer"],
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    roman: "Allahummaf-tah lee abwaaba rahmatik.",
    translationUrdu: "اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔",
    translationEnglish: "O Allah, open for me the gates of Your mercy.",
    reference: "Sahih Muslim (713) • Sunan Abi Dawood (465)",
    waqia: "The Messenger of Allah ﷺ taught the believers to enter the sacred sanctuary of the mosque with the right foot forward, send blessings upon the Prophet, and invoke this opening of divine compassion.",
    lesson: "Prepares the heart for deep spiritual communion and humility before entering Salah."
  },
  {
    id: "dua-masjid-nikal",
    title: "Leaving the Mosque (Masjid Se Nikalne Ki Dua)",
    category: "Prayer & Worship",
    phrases: ["masjid se nikalne", "masjid se bahar", "leaving masjid", "leaving mosque", "exiting mosque"],
    keywords: ["masjid", "mosque", "nikalne", "exit", "leaving", "fadl", "bounty"],
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    roman: "Allahumma innee as'aluka min fadlik.",
    translationUrdu: "اے اللہ! میں تجھ سے تیرے فضل اور فیاضی کا سوال کرتا ہوں۔",
    translationEnglish: "O Allah, I ask You from Your boundless bounty.",
    reference: "Sahih Muslim (713) • Sunan an-Nasa'i (729)",
    waqia: "Believers seek Allah's mercy inside the mosque, and upon stepping out with the left foot, seek His lawful bounty (Fadl / Halal Sustenance) in the worldly markets and workplace.",
    lesson: "Bridges worship with daily commerce, inviting halal profit and honor into one's livelihood."
  },
  {
    id: "dua-khana-pehle",
    title: "Supplication Before Eating Food (Khana Khane Se Pehle Ki Dua)",
    category: "Daily Sunnah",
    phrases: ["khana khane se pehle", "khana khane ki dua", "eating food", "before eating", "khana shuru", "meal dua"],
    keywords: ["khana", "khane", "food", "eat", "eating", "meal", "bismillah", "barakat", "sustenance"],
    arabic: "بِسْمِ اللَّهِ وَعَلَىٰ بَرَكَةِ اللَّهِ",
    roman: "Bismillaahi wa 'alaa barakatillaah.",
    translationUrdu: "اللہ کے نام کے ساتھ اور اللہ ہی کی برکت پر (ہم نے کھانا شروع کیا)۔",
    translationEnglish: "In the Name of Allah and upon the blessings of Allah (I begin eating).",
    reference: "Al-Mustadrak al-Hakim (7084) • Sunan Abi Dawood (3767)",
    waqia: "The Prophet ﷺ gently took the hand of young Umar ibn Abi Salama who was reaching across the meal dish and taught: 'O young boy, mention the Name of Allah, eat with your right hand, and eat from what is nearest to you.'",
    lesson: "Converts the physical act of nourishment into spiritual worship and multiplies barakah."
  },
  {
    id: "dua-khana-bhool",
    title: "If Bismillah Was Forgotten Before Eating (Bismillah Bhool Jane Par Dua)",
    category: "Daily Sunnah",
    phrases: ["khana bhool gaya", "bismillah bhool gaya", "forgot bismillah", "forgot to say bismillah"],
    keywords: ["bhool", "bhul", "forgot", "khana", "eating", "awwal", "akhir", "bismillah"],
    arabic: "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",
    roman: "Bismillaahi awwalahoo wa aakhirah.",
    translationUrdu: "اللہ کے نام کے ساتھ، اس کے شروع میں بھی اور اس کے آخر میں بھی۔",
    translationEnglish: "In the Name of Allah, at its beginning and at its end.",
    reference: "Sunan Abi Dawood (3767) • Jami' at-Tirmidhi (1858)",
    waqia: "A companion was eating without uttering Bismillah until only one morsel was left. Remembering, he uttered: 'Bismillahi awwalahu wa akhirahu.' The Prophet ﷺ smiled and remarked: 'Shaytan had been devouring the food with him, but when Allah's Name was proclaimed, Shaytan vomited what was in his stomach!'",
    lesson: "It is never too late to remember Allah and strip negativity from your food."
  },
  {
    id: "dua-khana-baad",
    title: "Gratitude After Finishing Food (Khana Khane Ke Baad Ki Dua)",
    category: "Daily Sunnah",
    phrases: ["khana khane ke baad", "after eating", "finished food", "khana khatam", "after meal"],
    keywords: ["khana", "baad", "finish", "after", "ate", "food", "shukr", "gratitude", "alhamdulillah"],
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    roman: "Al-hamdu lillaahil-ladhee at'amanaa wa saqaanaa wa ja'alanaa muslimeen.",
    translationUrdu: "تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں کھلایا، پلایا اور ہمیں مسلمانوں میں سے بنایا۔",
    translationEnglish: "All praise is for Allah who fed us, gave us drink, and made us Muslims.",
    reference: "Sunan Abi Dawood (3850) • Jami' at-Tirmidhi (3457)",
    waqia: "The Prophet ﷺ declared: 'Indeed Allah is deeply pleased with His servant who eats a morsel of food and praises Him for it, or drinks a sip of water and praises Him for it.'",
    lesson: "Cultivates profound gratitude, preserves physical digestion, and ensures continuous food security."
  },
  {
    id: "dua-pani-peena",
    title: "Sunnah for Drinking Water & Liquids (Paani Peene Ki Sunnah)",
    category: "Daily Sunnah",
    phrases: ["pani peene ki", "paani peene ki", "drinking water", "water sunnah", "water dua"],
    keywords: ["pani", "paani", "water", "drink", "drinking", "sharbath", "3 ghont", "sip"],
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي جَعَلَهُ عَذْبًا فُرَاتًا بِرَحْمَتِهِ",
    roman: "Bismillaah (before drinking) • Al-hamdu lillaah (after drinking in 3 peaceful sips).",
    translationUrdu: "اللہ کے نام سے شروع • تمام تعریفیں اللہ کے لیے ہیں جس نے اپنی رحمت سے اسے میٹھا اور پیاس بجھانے والا بنایا۔",
    translationEnglish: "In the Name of Allah (before) • All praise is for Allah who by His mercy made it sweet, quenching and wholesome.",
    reference: "Sahih Muslim (2028, 2024) • Ash-Shama'il al-Muhammadiyyah",
    waqia: "The Prophet ﷺ drank in three measured pauses, removing the cup from his mouth to breathe between sips, noting that this method is far more thirst-quenching, wholesome, and healing.",
    lesson: "Drinking seated in three deliberate breaths prevents strain on the stomach and fulfills Sunnah."
  },
  {
    id: "dua-doodh",
    title: "Supplication After Drinking Milk (Doodh Peene Ki Dua)",
    category: "Daily Sunnah",
    phrases: ["doodh peene ki", "dudh peene ki", "drinking milk", "milk dua"],
    keywords: ["doodh", "dudh", "milk", "drink", "barik", "nourishment"],
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ",
    roman: "Allahumma baarik lanaa feehi wa zidnaa minhu.",
    translationUrdu: "اے اللہ! ہمارے لیے اس دودھ میں برکت عطا فرما اور ہمیں اس سے مزید عطا فرما۔",
    translationEnglish: "O Allah, bless it for us and grant us an abundance of it.",
    reference: "Sunan Abi Dawood (3730) • Jami' at-Tirmidhi (3455)",
    waqia: "The Prophet ﷺ remarked: 'Whoever is nourished with milk by Allah should recite this, for I know of no single nourishment that substitutes for both food and drink like milk.'",
    lesson: "Acknowledges milk as complete divine nutrition and prays for sustained blessings."
  },
  {
    id: "dua-sone-ki",
    title: "Supplication Before Sleeping (Sone Ki Dua)",
    category: "Daily Sunnah & Night Protection",
    phrases: ["sone ki dua", "sone se pehle", "before sleeping", "sleep dua", "bedtime dua", "neend ki dua", "neend nahi aa rahi",
      "neend na aane", "neend na aana", "neend nahi aati", "neend nahi aata", "neend nahi aa raha", "neend ki kami", "so nahi pata", "so nahi paata",
      "so nahi pa raha", "so nahi pa rahi", "nind nahi", "nind na aane", "sleepless", "insomnia", "can't sleep", "can t sleep", "cant sleep", "cannot sleep",
      "unable to sleep", "trouble sleeping", "bechaini raat", "raat ko bechaini", "raat bhar jaagna"],
    keywords: ["sone", "sona", "neend", "nind", "sleep", "sleeping", "sleepless", "insomnia", "bed", "bedtime", "night", "raat", "amootu", "ahya"],
    counsel: "For restful sleep, the Sunnah is to recite this Dua as you lie down. Also before sleeping: Ayat-ul-Kursi (Sahih al-Bukhari 2311); the three Quls, blown into the hands and wiped over the body three times (Sahih al-Bukhari 5017); and SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 34 (Sahih al-Bukhari 3705; Sahih Muslim 2727).",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    roman: "Bismika Allahumma amootu wa ahyaa.",
    translationUrdu: "اے اللہ! تیرے ہی نام کے ساتھ میں مرتا (سوتا) ہوں اور جیتا (جاگتا) ہوں۔",
    translationEnglish: "In Your Name, O Allah, do I die and do I live.",
    reference: "Sahih al-Bukhari (6324, 6312) • Sahih Muslim (2711 / Book 48, Hadith 81) [https://sunnah.com/bukhari:6324 | https://sunnah.com/muslim:2711]",
    waqia: "Narrated by Hudhayfah (RA) in Sahih al-Bukhari (6324: 'Bismika Allahumma amootu wa ahya', and 6312: 'Allahumma bismika ahya wa amoot'). Also narrated by Al-Bara' bin 'Azib (RA) in Sahih Muslim 2711. (Note: Muslim 2710 is Al-Bara's narration for the bedtime Wudu/Fitrah dua 'Allahumma aslamtu nafsi ilayk').",
    lesson: "Sleep is the minor transition of the soul. Entrusting your life to Allah grants restful sleep and peaceful dreams."
  },
  {
    id: "dua-so-kar-uthna",
    title: "Gratitude Upon Waking Up (So Kar Uthne Ki Dua)",
    category: "Daily Sunnah",
    phrases: ["so kar uthne", "uthne ki dua", "waking up", "morning wake up", "subah uthna", "after sleep"],
    keywords: ["uthne", "uthna", "so kar", "wake", "waking", "morning", "subah", "ahyaana", "resurrection"],
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    roman: "Al-hamdu lillaahil-ladhee ahyaanaa ba'da maa amaatanaa wa ilaihin-nushoor.",
    translationUrdu: "تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں مارنے کے بعد دوبارہ زندہ کیا اور اسی کی طرف اٹھ کر جانا ہے۔",
    translationEnglish: "All praise is for Allah who gave us life after having caused us to die, and unto Him is the resurrection.",
    reference: "Sahih al-Bukhari (6312, 6324) • Sahih Muslim (2711 / Book 48, Hadith 81) [https://sunnah.com/bukhari:6312 | https://sunnah.com/muslim:2711]",
    waqia: "Narrated by Hudhayfah (RA) in Sahih al-Bukhari (6312, 6324) and Al-Bara' bin 'Azib (RA) in Sahih Muslim (2711). Both collections record the waking supplication immediately alongside the sleeping supplication.",
    lesson: "Ignites morning vitality, gratitude, and conscious awareness of our ultimate return to Allah."
  },
  {
    id: "dua-bura-khwab",
    title: "Protection Upon Having a Bad Dream or Nightmare (Bura Khwab Dekhne Ki Dua)",
    category: "Night Protection & Serenity",
    phrases: [
      "khwaab me galat", "khwab me galat", "khwab me galat dekhne", "khwaab me galat dekhne",
      "bura khwab", "bura khwaab", "bure khwab", "bure khwaab", "bad dream", "nightmare dua", 
      "galat khwab", "galat khwaab", "khwab ki dua", "khwaab ki dua", "khwab me dar", "khwaab me dar", 
      "daraona khwab", "disturbing dream", "scary dream", "bad dream dua", "khwab me bura dekhna"
    ],
    keywords: [
      "khwab", "khwaab", "dream", "nightmare", "galat", "bura", "bure", "shaitan", "shaytan", 
      "neend", "sleep", "soye", "dar", "scary", "disturbing", "ruya", "hulum", "waswasa", "bad", "evil"
    ],
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ",
    roman: "A'oodhu bi-kalimaatillaahit-taammaati min ghadabihi wa 'iqaabihi wa sharri 'ibaadihi, wa min hamazaatish-shayaateeni wa an yahduroon.",
    translationUrdu: "میں اللہ کے مکمل کلمات کی پناہ مانگتا ہوں اس کے غضب، اس کے عذاب اور اس کے بندوں کے شر سے، اور شیاطین کے وسوسوں سے اور اس بات سے کہ وہ میرے پاس آئیں۔",
    translationEnglish: "I seek refuge in the perfect words of Allah from His anger, His punishment, the evil of His slaves, from the whisperings of the devils, and from their presence.",
    reference: "Sunan Abi Dawood 3893, Jami' at-Tirmidhi 3528 (Hasan) • Sahih Muslim 2261",
    waqia: "The Prophet Muhammad (ﷺ) taught that bad dreams are from Satan. If someone sees a distressing dream, they should spit dryly three times to their left, seek refuge in Allah from Satan and the evil of the dream, change the side they were sleeping on, and never tell it to anyone, for it will not harm them.",
    lesson: "Disturbing nightmares have zero power to harm the believer. By reciting this prophetic refuge and applying the Sunnah of turning sides and seeking Allah's protection, the heart returns instantly to tranquil serenity."
  },
  {
    id: "dua-toilet-dakhil",
    title: "Entering the Washroom / Restroom (Baitul Khala Jane Ki Dua)",
    category: "Daily Sunnah & Protection",
    phrases: ["toilet jane ki", "washroom jane ki", "baitul khala", "restroom dua", "bathroom jane ki", "toilet ki dua"],
    keywords: ["toilet", "washroom", "bathroom", "baitul khala", "peshab", "taharat", "khubuthi", "khabaith"],
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    roman: "Allahumma innee a'oodhu bika minal-khubuthi wal-khabaa'ith.",
    translationUrdu: "اے اللہ! میں ناپاک جنوں اور ناپاک جننیوں (تمام خبیث شیاطین اور گندگی) سے تیری پناہ مانگتا ہوں۔",
    translationEnglish: "O Allah, I seek refuge in You from all impure male and female foul spirits.",
    reference: "Sahih al-Bukhari (142) • Sahih Muslim (375)",
    waqia: "The Prophet ﷺ warned that washrooms and privies are frequented by malicious demonic entities; stepping with the left foot and uttering this supplication creates an unseen spiritual shield.",
    lesson: "Protects personal dignity, bodily health, and spiritual cleanliness in places of impurity."
  },
  {
    id: "dua-toilet-nikal",
    title: "Exiting the Washroom (Toilet Se Nikalne Ki Dua)",
    category: "Daily Sunnah & Forgiveness",
    phrases: ["toilet se nikalne", "washroom se nikalne", "leaving toilet", "exit bathroom", "ghufranaka", "bathroom se nikalne"],
    keywords: ["toilet", "washroom", "nikalne", "exit", "ghufranaka", "forgiveness", "maghfirat"],
    arabic: "غُفْرَانَكَ",
    roman: "Ghufranaka.",
    translationUrdu: "(اے اللہ!) میں تیری بخشش اور معافی کا طلبگار ہوں۔",
    translationEnglish: "I seek Your forgiveness, O Allah.",
    reference: "Sunan Abi Dawood (30) • Jami' at-Tirmidhi (7) • Sahih",
    waqia: "Stepping out with the right foot, the Prophet ﷺ uttered this single profound word, seeking forgiveness for the moments when physical relief prevented him from remembering Allah aloud.",
    lesson: "A reminder of perpetual humility and appreciation for physical relief and internal cleansing."
  },
  {
    id: "dua-aaina",
    title: "Looking Into the Mirror (Aaina Dekhne Ki Dua)",
    category: "Daily Sunnah & Character",
    phrases: ["aaina dekhne ki", "mirror dua", "sheesha dekhne", "looking in mirror", "looking into mirror"],
    keywords: ["aaina", "mirror", "sheesha", "face", "beauty", "khuluq", "character", "akhlaq"],
    arabic: "اللَّهُمَّ أَنْتَ حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي",
    roman: "Allahumma Anta hassanta khalqee fa-hassin khuluqee.",
    translationUrdu: "اے اللہ! جیسے تو نے میری ظاہری صورت کو خوبصورت بنایا ہے، ویسے ہی میرے اخلاق و کردار کو بھی سنوار دے۔",
    translationEnglish: "O Allah, just as You made my external appearance good, beautify my internal character and conduct.",
    reference: "Musnad Ahmad (24392) • Sahih Ibn Hibban",
    waqia: "The Prophet ﷺ redirected physical vanity into a quest for spiritual excellence, reminding us that inner character far outshines external cosmetics.",
    lesson: "Prevents arrogance and turns a daily routine into an aspiration for gentleness, kindness, and integrity."
  },
  {
    id: "dua-kapde",
    title: "Wearing Clothes & Attire (Naye Kapde Pehanne Ki Dua)",
    category: "Daily Sunnah & Gratitude",
    phrases: ["kapde pehanne ki", "naye kapde", "wearing clothes", "dressing dua", "libas ki dua"],
    keywords: ["kapde", "libas", "dress", "clothes", "wearing", "pehanne", "kasaani", "garment"],
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    roman: "Al-hamdu lillaahil-ladhee kasaanee haadhaa wa razaqaneehi min ghayri hawlin minnee wa laa quwwah.",
    translationUrdu: "تمام تعریفیں اللہ کے لیے ہیں جس نے مجھے یہ لباس پہنایا اور مجھے یہ عطا فرمایا بغیر میری کسی ذاتی طاقت اور کوشش کے۔",
    translationEnglish: "All praise is for Allah who clothed me with this garment and provided it for me without any power or strength on my part.",
    reference: "Sunan Abi Dawood (4023) • Jami' at-Tirmidhi (3458)",
    waqia: "The Prophet Muhammad ﷺ promised that whoever puts on their clothing and recites this supplication, their previous sins will be wiped away.",
    lesson: "Recognizes that modesty and dignity are gifts from Allah, shielding against showmanship and vanity."
  },
  {
    id: "dua-safar",
    title: "Traveling & Boarding a Vehicle (Safar Ki Dua / Sawari Ki Dua)",
    category: "Travel & Protection",
    phrases: ["safar ki dua", "sawari ki dua", "traveling dua", "journey dua", "car me baithne", "flight dua", "gadi chalane", "gaadi mein baithne", "gadi me baithne", "gaadi me baithne", "sawari par baithne", "bus mein baithne"],
    keywords: ["safar", "sawari", "travel", "journey", "trip", "car", "flight", "plane", "train", "sakh-khara", "gaadi", "gadi", "bus", "vehicle"],
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
    roman: "Subhaanal-ladhee sakh-khara lanaa haadhaa wa maa kunnaa lahoo muqrineen, wa innaa ilaa Rabbinaa lamunqaliboon.",
    translationUrdu: "پاک ہے وہ ذات جس نے اس سواری کو ہمارے تابع کر دیا حالانکہ ہم اس پر قابو پانے کی طاقت نہیں رکھتے تھے، اور بے شک ہم اپنے رب ہی کی طرف لوٹ کر جانے والے ہیں۔",
    translationEnglish: "Glory be to Him Who has subjected this vehicle unto us, for we could never have subdued it by ourselves. And indeed, unto our Lord we shall return.",
    reference: "Surah Az-Zukhruf (43:13-14) • Sahih Muslim (1342)",
    waqia: "Whenever the Prophet ﷺ mounted his riding camel, he said 'Allahu Akbar' thrice and recited this Quranic verse followed by prayers for safety on the journey.",
    lesson: "Recited in cars, planes, trains, and bikes to safeguard the journey and ensure safe return."
  },
  {
    id: "dua-barish",
    title: "Supplication During Rain (Baarish Ki Dua)",
    category: "Weather & Nature",
    phrases: ["barish ki dua", "baarish ki dua", "rain dua", "barsaat ki dua", "when it rains"],
    keywords: ["barish", "baarish", "rain", "barsaat", "badal", "sayyiban", "naafi'an", "weather"],
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    roman: "Allahumma sayyiban naafi'an.",
    translationUrdu: "اے اللہ! اس بارش کو خوب برسنے والی اور سراپا نفع بخش بنا۔",
    translationEnglish: "O Allah, let this rainfall be abundant and beneficial.",
    reference: "Sahih al-Bukhari (1032)",
    waqia: "Whenever rain began to fall from the heavens, the Prophet ﷺ would uncover part of his garment to touch the rain, explaining: 'It has only just recently departed from its Lord.'",
    lesson: "Rain is a special moment of divine mercy when duas are swiftly accepted."
  },
  {
    id: "dua-bijli",
    title: "Hearing Thunder & Lightning (Bijli Chamakne Aur Badal Garajne Ki Dua)",
    category: "Weather & Nature",
    phrases: ["bijli chamakne", "badal garajne", "thunder dua", "lightning dua", "bijli girne"],
    keywords: ["bijli", "badal", "garaj", "thunder", "lightning", "storm", "ra'd", "malaikah"],
    arabic: "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ",
    roman: "Subhaanal-ladhee yusabbihur-ra'du bi-hamdihi wal-malaa'ikatu min kheefatih.",
    translationUrdu: "پاک ہے وہ ذات جس کی تسبیح و حمد گرج کرتی ہے اور فرشتے بھی اس کے خوف سے اس کی تسبیح بیان کرتے ہیں۔",
    translationEnglish: "Glory be to Him Whom the thunder praises with glorification, and the angels out of reverence and awe of Him.",
    reference: "Muwatta Malik (Book 56, Hadith 26) • Athar of Amir ibn Abdullah ibn az-Zubayr; wording taken from Surah Ar-Ra'd (13:13) [https://sunnah.com/malik/56/26]",
    waqia: "Amir ibn Abdullah ibn az-Zubayr (son of Abdullah ibn az-Zubayr R.A) used to abandon conversations upon hearing thunder and recite these words in profound awe of Allah's majestic power.",
    lesson: "Transforms the startling crack of thunder into an act of divine awe and remembrance."
  },
  {
    id: "dua-rajab",
    title: "When Rajab Begins (Rajab Ki Dua)",
    category: "Islamic Months",
    phrases: ["rajab ki dua", "rajab dua", "rajab ka chand", "rajab shuru", "rajab aur shaban", "rajab shaban", "shaban ki dua", "sha'ban ki dua", "ballighna ramadan", "barik lana fi rajab"],
    keywords: ["rajab", "shaban", "sha'ban", "ballighna", "barik"],
    counsel: "This Dua for Rajab is narrated from Anas (RA): when Rajab began, the Prophet ﷺ would say it. Scholars, including Al-Albani, graded its chain weak (Da'if). Hanafi scholars allow reciting a Dua from a weak narration for its virtue, as long as it is not treated as a proven Sunnah.",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
    roman: "Allaahumma baarik lanaa fee Rajabin wa Sha'baana, wa ballighnaa Ramadaan.",
    translationUrdu: "اے اللہ! ہمارے لیے رجب اور شعبان میں برکت دے، اور ہمیں رمضان تک پہنچا۔",
    matlab: "Ae Allah! Hamare liye Rajab aur Shaban mein barakat de, aur hamein Ramazan tak pahuncha.",
    translationEnglish: "O Allah, bless us in Rajab and Sha'ban, and bring us to Ramadan.",
    reference: "Mishkat al-Masabih (1369), from Al-Bayhaqi's Ad-Da'awat al-Kabir • graded weak (Da'if) by Al-Albani [https://sunnah.com/mishkat:1369]",
    waqia: "Anas (RA) said that when Rajab came, the Messenger of Allah ﷺ would say: 'O Allah, bless us in Rajab and Sha'ban, and bring us to Ramadan.' (Mishkat al-Masabih 1369, graded weak.)",
    lesson: "Rajab is one of the four sacred months. Begin preparing your heart for Ramadan early."
  },
  {
    id: "dua-naya-chand",
    title: "On Seeing the New Moon (Naya Chand Dekhne Ki Dua)",
    category: "Islamic Months",
    phrases: ["chand dekhne", "chaand dekhne", "naya chand", "naya chaand", "new moon", "crescent moon", "hilal dua", "ramadan ka chand", "eid ka chand", "pehli ka chand"],
    keywords: ["chand", "chaand", "hilal", "crescent", "moon", "ahlilhu"],
    counsel: "When the Prophet ﷺ saw the new crescent moon, he would say this Dua (Jami' at-Tirmidhi 3451, graded Sahih by Al-Albani). It is said at the start of every Islamic month, including Ramadan and Eid.",
    arabic: "اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالإِيمَانِ وَالسَّلاَمَةِ وَالإِسْلاَمِ رَبِّي وَرَبُّكَ اللَّهُ",
    roman: "Allaahumma ahlilhu 'alainaa bil-yumni wal-eemaan, was-salaamati wal-Islaam. Rabbee wa rabbukallaah.",
    translationUrdu: "اے اللہ! مبارک کر ہمیں یہ چاند، برکت اور ایمان اور سلامتی اور اسلام کے ساتھ، ( اے چاند! ) میرا اور تمہارا رب اللہ ہے۔",
    matlab: "Ae Allah! Yeh chaand hum par barakat, imaan, salamati aur Islam ke saath nikaal. (Ae chaand!) Mera aur tera Rabb Allah hai.",
    translationEnglish: "O Allah, bring it over us with blessing and faith, and security and Islam. My Lord and your Lord is Allah.",
    reference: "Jami' at-Tirmidhi (3451) • graded Sahih by Al-Albani [https://sunnah.com/tirmidhi:3451]",
    waqia: "Talhah bin 'Ubaidullah (RA) narrated that whenever the Prophet ﷺ saw the crescent moon, he would say this Dua.",
    lesson: "Every new month is a gift. Begin it by remembering that the moon and you share one Lord."
  },
  {
    id: "dua-laylatul-qadr",
    title: "Laylatul Qadr (Shab-e-Qadr Ki Dua)",
    category: "Ramadan",
    phrases: ["laylatul qadr", "lailatul qadr", "laylat al qadr", "shab e qadr", "shab-e-qadr", "shabe qadr", "shab e qadar", "qadr ki raat", "night of power", "odd nights", "taaq raaten"],
    keywords: ["qadr", "qadar", "laylatul", "lailatul", "afuwwun", "afw"],
    counsel: "'Aishah (RA) asked the Prophet ﷺ what to say if she knew which night was Laylatul Qadr. He taught her this Dua (Jami' at-Tirmidhi 3513, graded Sahih by Al-Albani).",
    arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    roman: "Allaahumma innaka 'Afuwwun Kareemun, tuhibbul-'afwa fa'fu 'annee.",
    translationUrdu: "اے اللہ! تو عفو و درگزر کرنے والا مہربان ہے، اور عفو و درگزر کرنے کو تو پسند کرتا ہے، اس لیے تو ہمیں معاف و درگزر کر دے۔",
    matlab: "Ae Allah! Tu bahut maaf karne wala, kareem hai, maaf karna pasand karta hai, to mujhe maaf kar de.",
    translationEnglish: "O Allah, indeed You are Pardoning, Generous, You love pardon, so pardon me.",
    reference: "Jami' at-Tirmidhi (3513) • graded Sahih by Al-Albani [https://sunnah.com/tirmidhi:3513]",
    waqia: "'Aishah (RA) said: 'O Messenger of Allah, if I know which night is Laylatul Qadr, what should I say in it?' He said: 'Say: O Allah, You are Pardoning, Generous, You love pardon, so pardon me.'",
    lesson: "On the greatest night of the year, the Prophet ﷺ taught us to ask for one thing above all: Allah's pardon."
  },
  {
    id: "dua-chheenk",
    title: "When You Sneeze (Chheenk Aane Par)",
    category: "Daily Sunnah & Etiquette",
    phrases: ["chheenk", "chheenk aane", "chhink", "chheenk ki dua", "sneeze", "sneezing", "yarhamukallah", "yarhamuk allah", "alhamdulillah sneeze"],
    keywords: ["chheenk", "chhink", "chheink", "sneeze", "sneezing", "sneezes", "yarhamukallah"],
    counsel: "The Prophet ﷺ taught three short phrases for a sneeze (Sahih al-Bukhari 6224): the one who sneezes says Al-hamdu lillaah; the one who hears says Yarhamukallaah; and the one who sneezed answers Yahdeekumullaahu wa yuslihu baalakum.",
    arabic: "الْحَمْدُ لِلَّهِ، يَرْحَمُكَ اللَّهُ، يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
    roman: "Al-hamdu lillaah. (Reply:) Yarhamukallaah. (Answer:) Yahdeekumullaahu wa yuslihu baalakum.",
    translationUrdu: "سب تعریف اللہ کے لیے ہے۔ (جواب:) اللہ تم پر رحم کرے۔ (جواب کا جواب:) اللہ تمہیں ہدایت دے اور تمہارا حال درست کرے۔",
    matlab: "Sab tareef Allah ke liye hai. (Jawab:) Allah tum par rehem kare. (Jawab ka jawab:) Allah tumhein hidayat de aur tumhara haal durust kare.",
    translationEnglish: "All praise is for Allah. (Reply:) May Allah have mercy on you. (Answer:) May Allah guide you and set your affairs right.",
    reference: "Sahih al-Bukhari (6224) [https://sunnah.com/bukhari:6224]",
    waqia: "Abu Hurairah (RA) narrated that the Prophet ﷺ said: 'If any of you sneezes, he should say Al-hamdu lillaah, and his brother or companion should say to him Yarhamukallaah. When he says Yarhamukallaah, the one who sneezed should say Yahdeekumullaahu wa yuslihu baalakum.'",
    lesson: "Even a sneeze becomes worship and a kindness between two Muslims."
  },
  {
    id: "dua-roza-kholna",
    title: "Breaking the Fast / Iftar (Roza Kholne Ki Dua)",
    category: "Fasting & Ramadan",
    phrases: ["roza kholne ki", "iftar ki dua", "iftari ki dua", "breaking fast", "fast breaking"],
    keywords: ["roza", "roze", "iftar", "iftari", "fasting", "fast", "zama'u", "urooq", "ramadan"],
    arabic: "ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
    roman: "Dhahabaz-zama'u, wab-tallatil-'urooqu, wa thabatal-ajru in shaa' Allaah.",
    translationUrdu: "پیاس چلی گئی، رگیں تر ہو گئیں، اور اللہ نے چاہا تو اجر ثابت ہو گیا۔",
    translationEnglish: "The thirst has vanished, the veins are moistened, and the divine reward is established, if Allah wills.",
    reference: "Sunan Abi Dawood (2357) • Sunan an-Nasa'i • Sahih",
    waqia: "The Prophet ﷺ broke his fast with fresh dates and water, reciting this celebration of endurance and divine reward.",
    lesson: "The moment of Iftar is when the fasting believer experiences immediate relief and unrejected dua."
  },
  {
    id: "dua-roza-rakhna",
    title: "Intention for Fasting (Roza Rakhne Ki Niyat)",
    category: "Fiqh & Traditional Niyyah",
    phrases: ["roza rakhne ki", "sehri ki dua", "roza ki niyat", "fasting intention", "suhoor dua"],
    keywords: ["roza", "roze", "sehri", "suhoor", "niyat", "intention", "ramadan", "ramzan"],
    arabic: "وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ",
    roman: "Wa bi-sawmi ghadin nawaytu min shahri ramadaan.",
    translationUrdu: "اور میں نے ماہِ رمضان کے کل کے روزے کی نیت کی۔",
    translationEnglish: "And I intend to keep tomorrow's fast of the blessed month of Ramadan.",
    reference: "Traditional Fiqh Intention (Note: Lafzi dua kisi marfu' Hadith me nahi hai; Roze ka asool dil ka irada hai - Sahih al-Bukhari 1)",
    waqia: "The Prophet ﷺ emphasized eating Suhoor (Sehri), saying: 'Take Suhoor, for indeed there is Barakah in Suhoor.' Intention resides in the heart.",
    lesson: "Solidifies the heart's intention to fast for the sake of Allah alone."
  },
  {
    id: "dua-wudu-baad",
    title: "Supplication After Completing Wudu (Wuzu Ke Baad Ki Dua)",
    category: "Purification & Prayer",
    phrases: ["wudu ke baad", "wazu ke baad", "after wudu", "after ablution", "wudu dua"],
    keywords: ["wudu", "wazu", "ablution", "taharat", "tawwabeen", "mutatahhireen", "jannah"],
    arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    roman: "Ash-hadu allaa ilaaha illallaahu wahdahoo laa shareeka lah, wa ash-hadu anna Muhammadan 'abduhoo wa rasooluh. Allahummaj-'alnee minat-tawwaabeena waj-'alnee minal-mutatahhireen.",
    translationUrdu: "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔ اے اللہ! مجھے خوب توبہ کرنے والوں اور خوب پاکیزگی اختیار کرنے والوں میں شامل فرما۔",
    translationEnglish: "I bear witness that none has the right to be worshipped except Allah alone without partner, and that Muhammad is His servant and messenger. O Allah, make me among those who constantly repent and make me among those who constantly purify themselves.",
    reference: "Jami' at-Tirmidhi (55) • Sahih Muslim (234)",
    waqia: "The Prophet ﷺ declared: 'Whoever performs wudu thoroughly and recites this supplication, the eight gates of Jannah are opened for them to enter through whichever they wish.'",
    lesson: "Wudu washes physical sins from the limbs; this supplication purifies the soul."
  },
  {
    id: "dua-musibat-loss",
    title: "In Times of Tragedy, Loss or Bad News (Inna Lillahi)",
    category: "Patience & Adversity",
    phrases: ["inna lillahi", "musibat ki dua", "loss dua", "death dua", "intiqal", "hadesa", "bad news", "accident dua", "maut ki khabar", "inna lillah", "inna lillahi wa inna"],
    keywords: ["musibat", "loss", "grief", "death", "intiqal", "inna lillahi", "raji'oon", "patience", "maut", "wafat", "inna", "lillah"],
    arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    roman: "Innaa lillaahi wa innaa ilaihi raaji'oon. Allahummajurni fee museebatee wa akhlif lee khayran minhaa.",
    translationUrdu: "بے شک ہم اللہ ہی کے ہیں اور اسی کی طرف لوٹ کر جانے والے ہیں۔ اے اللہ! میری اس مصیبت پر مجھے اجر عطا فرما اور مجھے اس کے بدلے میں اس سے بہتر عطا فرما۔",
    translationEnglish: "Indeed, to Allah we belong and truly unto Him is our return. O Allah, reward me in my affliction and grant me in its place that which is better.",
    reference: "Sahih Muslim (918)",
    waqia: "When Abu Salama passed away, his widow Umm Salama recited this dua thinking no one could be better than Abu Salama. Allah rewarded her patience by marrying her to the Messenger of Allah ﷺ!",
    lesson: "Never despair in heartbreak or loss; Allah always replaces what is lost with something far greater."
  },
  {
    id: "dua-qabrastan",
    title: "Entering Graveyard (Qabrastan Me Dakhil Hone Ki Dua)",
    category: "Remembrance of Hereafter",
    phrases: ["qabrastan ki dua", "qabr par jane", "graveyard dua", "cemetery dua", "ziyarat qaboor", "qabristan ki dua", "kabristan ki dua"],
    keywords: ["qabrastan", "qabristan", "kabristan", "qabr", "graveyard", "cemetery", "grave", "death", "akhirah", "ahlad-diyar"],
    arabic: "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ",
    roman: "Assalaamu 'alaikum ahlad-diyaari minal-mu'mineena wal-muslimeen, wa innaa in shaa' Allaahu bikum laahiqoon, nas'alullaaha lanaa wa lakumul-'aafiyah.",
    translationUrdu: "تم پر سلامتی ہو اے بستی کے مؤمن اور مسلمان رہنے والو! اور بے شک ہم بھی اللہ نے چاہا تو تم سے ملنے والے ہیں، ہم اللہ سے اپنے لیے اور تمہارے لیے عافیت و مغفرت مانگتے ہیں۔",
    translationEnglish: "Peace be upon you, O dwellers of these dwellings of the believers and Muslims. Indeed, if Allah wills, we will join you; we ask Allah for well-being and pardon for us and for you.",
    reference: "Sahih Muslim (975) • Sunan Ibn Majah (1547)",
    waqia: "Hazrat Aisha (R.A) narrated that the Prophet ﷺ frequently visited Baqi' al-Gharqad at night to supplicate for the forgiveness of departed souls.",
    lesson: "Softens hard hearts by reminding us of our ultimate destination and sends mercy to the deceased."
  },

  // --- SPIRITUAL & EMOTIONAL REMEDIES ---
  {
    id: "dua-gussa",
    title: "Anger, Irritation & Seeking Fortitude (Sabr)",
    category: "Anger & Patience",
    phrases: ["gussa control", "gussa aana", "gusse ki dua", "anger control", "temper control", "ladai jhagda"],
    keywords: ["gussa", "gusse", "ghussa", "anger", "angry", "furious", "rage", "temper", "irritation", "irritate", "fight", "ladai", "jhagda", "argument", "sabr", "patience", "control", "chill", "calm", "bhadakna", "shaitan"],
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    roman: "A'oodhu billaahi minash-shaytaanir-rajeem.",
    translationUrdu: "میں اللہ کی پناہ مانگتا ہوں مردود شیطان کے شر سے۔",
    translationEnglish: "I seek refuge in Allah from Satan, the accursed.",
    reference: "Sahih al-Bukhari (6115) • Sahih Muslim (2610)",
    waqia: "Two men exchanged harsh words in the presence of the Prophet Muhammad ﷺ until one of them became visibly furious, his face turning red with rage. The Prophet ﷺ remarked: 'I know a phrase that, if he uttered it, his fury would subside immediately: A'oodhu billahi minash-shaytanir-rajeem.'",
    lesson: "True Islamic fortitude is demonstrated not by physical strength or retribution in anger, but by restraining oneself and seeking refuge in Allah."
  },
  {
    id: "dua-ghabrahat",
    title: "Dua-e-Yunus (Ayat-e-Kareema for Relief from Distress, Heartbreak & Anxiety)",
    category: "Anxiety & Relief",
    phrases: ["ayat e kareema", "dua e yunus", "ghabrahat ki dua", "peace of mind", "inner peace", "mental peace", "dil ka sukoon", "dil ko sukoon", "sukoon chahiye", "sukun chahiye", "extreme anxiety", "musibat se nijat", "panic attack", "dil toota", "broken heart", "gham ki dua"],
    keywords: ["peace", "sukoon", "sukun", "skoon", "itminan", "itminaan", "relief", "ghabrahat", "ghabrahut", "ghabra", "panic", "anxiety", "anxious", "restless", "bechaini", "bechain", "mushkil", "hardship", "trouble", "phas", "phas gaya", "trap", "trapped", "tension", "stress", "suffocation", "dam ghutna", "problem", "overthinking", "dimag kharab", "yunus", "difficulty", "darkness", "andhera", "stuck", "helpless", "musibat", "dil", "tuta", "toota", "dil tuta", "dil toota", "broken", "heartbreak", "heartbroken", "heart", "breakup", "dhoka", "cheated", "betrayal", "tanha", "tanhaai", "lonely", "alone", "udas", "udasi", "sad", "sadness", "crying", "rona", "aansu", "gham", "grief", "pain", "painful", "sorrow", "solace", "rejection", "chhod diya", "dukhi", "depressed", "depression", "hopeless"],
    arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    roman: "Laa ilaaha illaa Anta, subhaanaka innee kuntu minaz-zaalimeen.",
    translationUrdu: "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے تھا۔",
    translationEnglish: "There is no deity except You; exalted are You! Indeed, I have been of the wrongdoers.",
    reference: "Surah Al-Anbiya (21:87) • Jami' at-Tirmidhi (3505)",
    waqia: "Prophet Yunus (A.S) was trapped within three layers of darkness: the depth of the ocean, the black of night, and the belly of the whale. Upon uttering this declaration of Tawheed and confession of humility, Allah commanded the whale to cast him safely upon the shore.",
    lesson: "The Prophet Muhammad ﷺ stated: 'No Muslim supplicates with these words in any distress except that Allah relieves their anguish.'"
  },
  {
    id: "dua-karz",
    title: "Relief from Overwhelming Debt, Poverty & Laziness",
    category: "Debt & Sustenance",
    phrases: ["karz ki dua", "qarz ki dua", "debt relief", "financial problem"],
    keywords: ["karz", "qarz", "debt", "loan", "borrowed", "paisa", "paise", "money", "ghareebi", "poverty", "tangi", "bills", "financial", "loss", "nuksan", "ameer", "kamyabi", "business", "dukan", "wealth", "sustenance", "lazy", "susti", "kasal", "kasli", "bukhli", "kanjoos"],
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ",
    roman: "Allahumma innee a'oodhu bika minal-hammi wal-hazani, wa a'oodhu bika minal-'ajzi wal-kasali, wa a'oodhu bika minal-jubni wal-bukhli, wa a'oodhu bika min ghalabatid-dayni wa qahrir-rijaal.",
    translationUrdu: "اے اللہ! میں فکر اور غم سے، سستی اور بے بسی سے، بزدلی اور بخل سے، اور قرض کے بوجھ اور لوگوں کے دباؤ سے تیری پناہ مانگتا ہوں۔",
    translationEnglish: "O Allah, I seek refuge in You from grief and sadness, from weakness and laziness, from cowardice and miserliness, and from being overpowered by debt and subjugated by men.",
    reference: "Sahih al-Bukhari (2893) • Sunan Abi Dawood (1555)",
    waqia: "The Prophet ﷺ entered the Mosque outside prayer times and saw Abu Umamah (R.A) weighed down by grief and debt. The Prophet ﷺ taught him this supplication to recite morning and evening. Abu Umamah later narrated: 'I recited it, and Allah removed all my sorrow and resolved every single debt.'",
    lesson: "Reciting this daily eliminates mental paralysis, restores vigor, and invites divine blessings into one's financial sustenance."
  },
  {
    id: "dua-shifa",
    title: "Supplication of Prophet Ayyub (A.S) for Sickness & Healing",
    category: "Illness & Healing",
    phrases: ["bimari ki dua", "shifa ki dua", "healing dua", "sickness dua", "dard ki dua", "ilaj dua"],
    keywords: ["bimar", "bimari", "beemar", "beemari", "sick", "sickness", "ill", "illness", "dard", "pain", "tabiyat", "health", "hospital", "doctor", "medicine", "dawa", "fever", "bukhar", "cancer", "infection", "healing", "heal", "shifa", "ilaj", "cure", "body ache", "sar dard", "headache", "pet dard", "ayyub", "disease"],
    arabic: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
    roman: "Annee massaniyad-durru wa Anta arhamur-raahimeen.",
    translationUrdu: "بے شک مجھے بیماری نے آ گھیرا ہے، اور تو سب سے زیادہ رحم فرمانے والا ہے۔",
    translationEnglish: "Indeed, adversity has touched me, and You are the Most Merciful of the merciful.",
    reference: "Surah Al-Anbiya (21:83)",
    waqia: "Prophet Ayyub (A.S) endured severe illness and loss for eighteen patient years without ever uttering a complaint. When he finally made this humble supplication, Allah commanded the earth to burst forth with a cool soothing spring that restored his health and vitality.",
    lesson: "No ailment or physical trial is beyond the restorative mercy of Allah. Call upon ash-Shafi (The Absolute Healer) with firm certainty."
  },
  {
    id: "dua-maghfirat",
    title: "Sayyidul Istighfar (The Master Supplication for Forgiveness)",
    category: "Guilt & Forgiveness",
    phrases: ["sayyidul istighfar", "maafi ki dua", "tauba ki dua", "gunah ki maafi", "forgiveness dua", "astaghfirullah", "istighfar ki dua"],
    keywords: ["gunah", "gunahon", "paap", "tauba", "tawbah", "maafi", "istighfar", "astaghfirullah", "astaghfar", "astagfar", "istaghfar", "astaghfirullah", "forgive", "forgiveness", "guilt", "pashayman", "sharminda", "sins", "sin", "pardon", "mercy", "rehmat", "shaitan", "regret", "mistake", "ghalti", "bad deeds", "sayyidul istighfar", "repent", "repentance"],
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    roman: "Allahumma Anta Rabbee laa ilaaha illaa Anta, khalaqtanee wa ana 'abduka, wa ana 'alaa 'ahdika wa wa'dika mastata'tu, a'oodhu bika min sharri maa sana'tu, aboo'u laka bini'matika 'alayya, wa aboo'u bidhambee faghfir lee fa-innahu laa yaghfirudh-dhunooba illaa Anta.",
    translationUrdu: "اے اللہ! تو ہی میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں، اپنے اوپر تیری نعمتوں کا اعتراف کرتا ہوں اور اپنے گناہوں کا اقرار کرتا ہوں، پس مجھے معاف فرما دے کیونکہ تیرے سوا کوئی گناہوں کو معاف نہیں کر سکتا۔",
    translationEnglish: "O Allah, You are my Lord; none has the right to be worshipped but You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me, and I acknowledge my sin, so forgive me, for none forgives sins except You.",
    reference: "Sahih al-Bukhari (6306)",
    waqia: "The Prophet Muhammad ﷺ designated this specific formula as 'Sayyidul Istighfar' (The Chief of Supplications for Forgiveness), promising that whoever recites it with conviction during the morning and dies before evening, or recites it at night and dies before dawn, is promised Paradise.",
    lesson: "Never despair of Allah's mercy. Sincere confession and acknowledgment of divine grace wipe away the deepest remorse."
  },
  {
    id: "dua-future-fear",
    title: "Immunity Against Calamity, Accidents & Fear of Unknown",
    category: "Fear of Future & Protection",
    phrases: ["darr ki dua", "khauf ki dua", "protection against harm", "bura khwab", "accident se bachne"],
    keywords: ["khauf", "darr", "dar", "fear", "scared", "afraid", "future", "aage kya hoga", "kal ki chinta", "danger", "khatra", "evil", "unknown", "calamity", "hadesa", "accident", "nightmare", "bura khwab", "darr lag raha", "enemy", "dushman", "safe", "hifazat"],
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    roman: "Bismillaahil-ladhee laa yadurru ma'as-mihi shay'un fil-ardi wa laa fis-samaa'i wa Huwas-Samee'ul-'Aleem.",
    translationUrdu: "اللہ کے نام کے ساتھ جس کے نام کی برکت سے زمین اور آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ خوب سننے والا، سب کچھ جاننے والا ہے۔",
    translationEnglish: "In the Name of Allah, with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.",
    reference: "Sunan Abi Dawood (5088) • Jami' at-Tirmidhi (3388) • Sahih",
    waqia: "Hazrat Uthman ibn Affan (R.A) narrated that the Prophet ﷺ taught: 'Any servant who recites this thrice every morning and thrice every evening will never suffer unexpected harm or poison.'",
    lesson: "Entrusting your future to Allah with this phrase creates a fortress of peace around your mind and household."
  },
  {
    id: "dua-guidance",
    title: "Istikhara: Seeking Divine Clarity in Confusion & Decisions",
    category: "Guidance & Decisions",
    phrases: ["istikhara ki dua", "faisla karne ki dua", "confusion dua", "career decision", "shadi istikhara"],
    keywords: ["confused", "confusion", "faisla", "decision", "kya karu", "career", "job offer", "choice", "rasta", "guidance", "hidayat", "direction", "right path", "samajh nahi aa raha", "future plan", "dilemma", "istikhara"],
    arabic: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ",
    roman: "Allahumma innee astakheeruka bi-'ilmika, wa astaqdiruka bi-qudratika, wa as'aluka min fadlikal-'azeem.",
    translationUrdu: "اے اللہ! میں تیرے علم کی مدد سے خیر مانگتا ہوں، تیری قدرت کے ذریعے طاقت مانگتا ہوں، اور تیرے بڑے فضل کا سوال کرتا ہوں۔",
    translationEnglish: "O Allah, I seek Your guidance through Your knowledge, and I seek ability through Your power, and I ask You from Your immense bounty.",
    reference: "Sahih al-Bukhari (1166)",
    waqia: "The Prophet Muhammad ﷺ used to teach his companions the supplication of Istikhara for all their matters just as he taught them a Surah of the Quran.",
    lesson: "Whenever you are trapped in doubt between multiple paths, surrender your choice to Allah; He places ease in the path that holds goodness for your Deen and Dunya."
  },
  {
    id: "dua-ease-task",
    title: "Ease in Difficult Tasks, Exams & Interviews",
    category: "Ease in Difficult Affairs",
    phrases: ["exam ki dua", "interview ki dua", "mushkil aasan", "paper ki dua", "task ease"],
    keywords: ["mushkil", "exam", "paper", "imtihaan", "test", "interview", "aasan", "aasani", "easy", "ease", "difficult task", "meeting", "presentation", "result", "pass", "fail", "kamyabi", "success", "work pressure", "boss", "study", "padhai"],
    arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
    roman: "Allahumma laa sahla illaa maa ja'altahu sahlaa, wa Anta taj'alul-hazna idhaa shi'ta sahlaa.",
    translationUrdu: "اے اللہ! کوئی چیز آسان نہیں مگر جسے تو آسان بنا دے، اور تو جب چاہتا ہے مشکل کو آسان کر دیتا ہے۔",
    translationEnglish: "O Allah, nothing is easy except what You make easy, and You make hardship easy if You will.",
    reference: "Sahih Ibn Hibban (974) • Hisnul Muslim",
    waqia: "Whenever the Prophet ﷺ was confronted with a heavy responsibility or difficult circumstance, he would invoke Allah with these words, relying upon divine facilitation rather than mortal means.",
    lesson: "Recite this before entering an exam hall, job interview, or critical life milestone. Rely upon the Facilitator of all affairs."
  },
  {
    id: "dua-family-peace",
    title: "Peace, Love & Comfort in the Household & Marriage",
    category: "Family & Relationships",
    phrases: ["ghar me sukoon", "ghar me shanti", "shadi shuda", "family peace", "rishta acha", "mian biwi me mohabbat", "aulad ki dua"],
    keywords: ["family", "ghar sukoon", "shanti", "bhai", "behan", "wife", "shohar", "husband", "rishta", "love", "pyar", "mohabbat", "ladai", "jhagda", "household peace", "home harmony", "divorce", "relationship", "children", "aulaad", "bachhe"],
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    roman: "Rabbanaa hab lanaa min azwaajinaa wa dhurriyyatinaa qurrata a'yunin waj'alnaa lil-muttaqeena imaamaa.",
    translationUrdu: "اے ہمارے رب! ہمیں ہماری بیویوں اور ہماری اولاد سے آنکھوں کی ٹھنڈک عطا فرما، اور ہمیں پرہیزگاروں کا پیشوا بنا۔",
    translationEnglish: "Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us an example for the righteous.",
    reference: "Surah Al-Furqan (25:74)",
    waqia: "This Quranic supplication is the continuous cry of 'Ibad ar-Rahman' (The True Servants of the Most Merciful), seeking deep emotional peace in marriage and pious lineage.",
    lesson: "Domestic tranquility is a divine blessing. Recite this after Namaz to soften hearts and eradicate disputes between spouses and family members."
  },
  {
    id: "dua-ishq-mohabbat",
    title: "Seeking Divine Love of Allah (Allah Ki Mohabbat Ki Dua)",
    category: "Divine Love & Seeking Allah's Pleasure",
    phrases: ["ishq ki dua", "mohabbat ki dua", "allah ki mohabbat", "divine love", "hubb", "mohabbat me sukoon"],
    keywords: ["ishq", "mohabbat", "hubb", "divine love", "allah ki mohabbat", "affection", "relationship", "chahat"],
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ، وَحُبَّ مَنْ يُحِبُّكَ، وَالْعَمَلَ الَّذِي يُبَلِّغُنِي حُبَّكَ",
    roman: "Allahumma innee as'aluka hubbaka, wa hubba man yuhibbuka, wal-'amalal-ladhee yuballighunee hubbak.",
    translationUrdu: "اے اللہ! میں تجھ سے تیری محبت مانگتا ہوں، اور ہر اس شخص کی محبت جو تجھ سے محبت کرتا ہے، اور ایسے عمل کی محبت جو مجھے تیری محبت تک پہنچا دے۔",
    translationEnglish: "O Allah, I ask You for Your divine love, the pure love of those who love You, and the righteous deeds that will lead me to attain Your love.",
    reference: "Jami' at-Tirmidhi (3490) • Grade: Hasan (Darussalam) • Imam at-Tirmidhi: Hasan Gharib [https://sunnah.com/tirmidhi:3490]",
    waqia: "Prophet Dawud (A.S) used to supplicate with these profound words, recognizing that all true and enduring love originates with Allah, and anchoring our hearts in divine love brings eternal tranquility.",
    lesson: "Grading on Sunnah.com: Hasan (Darussalam) and Hasan Gharib (Imam at-Tirmidhi). Anchors the seeker's heart in the divine love of the Creator."
  },
  {
    id: "dua-knowledge",
    title: "Increase in Wisdom, Memory & Understanding (Rabbi Zidni 'Ilma)",
    category: "Wisdom & Knowledge",
    phrases: ["ilm me izafa", "padhai ki dua", "memory increase", "concentration in study", "yadast tez", "rabbi zidni ilma", "imtihan ki dua", "imtehan ki dua", "exam ki dua", "exam dua", "paper ki dua"],
    keywords: ["knowledge", "ilm", "padhai", "study", "memory", "yadast", "bhul gaya", "forget", "wisdom", "hikmat", "student", "talib e ilm", "iqbal", "focus", "concentration", "exam", "exams", "imtihan", "imtehan", "paper", "result"],
    arabic: "رَّبِّ زِدْنِي عِلْمًا",
    roman: "Rabbi zidnee 'ilmaa.",
    translationUrdu: "اے میرے رب! میرے علم میں اضافہ فرما۔",
    translationEnglish: "My Lord, increase me in knowledge.",
    reference: "Surah Ta-Ha (20:114)",
    waqia: "Allah commanded the Prophet Muhammad ﷺ to never ask for an increase in anything of this worldly life except for an increase in beneficial knowledge.",
    lesson: "Recite frequently while studying or seeking comprehension. True knowledge illuminates the soul and grants clarity."
  },
  {
    id: "dua-nazar-evil",
    title: "Prophetic Protection Against Evil Eye (Nazar) & Malice",
    category: "Protection & Evil Eye",
    phrases: ["nazar ki dua", "buri nazar", "evil eye", "hasad ki dua", "jadu se hifazat", "kala jadu", "nazar se bachne"],
    keywords: ["nazar", "buri nazar", "evil eye", "hasad", "jealousy", "envy", "tok", "lag gayi", "hifazat", "protection", "safety"],
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    roman: "A'oodhu bi-kalimaatillaahit-taammati min kulli shaytaanin wa haammah, wa min kulli 'aynin laammah.",
    translationUrdu: "میں اللہ کے تمام کامل کلمات کی پناہ مانگتا ہوں ہر شیطان، ہر زہریلے جانور اور ہر نقصان دہ نظرِ بد سے۔",
    translationEnglish: "I seek refuge in the perfect words of Allah from every devil, every poisonous pest, and every evil, blameworthy eye.",
    reference: "Sahih al-Bukhari (3371) • Grade: Sahih (https://sunnah.com/bukhari:3371)",
    waqia: "Narrated by Ibn Abbas (RA): The Prophet ﷺ used to seek refuge for Al-Hasan and Al-Husain reciting this timeless prayer, saying: 'Your forefather (Abraham) used to seek refuge for Ishmael and Isaac with these words.'",
    lesson: "The primary authentic Sunnah protection against evil eye, envy, and harmful influences."
  },
  {
    id: "dua-both-worlds",
    title: "Comprehensive Goodness in Dunya & Akhirah (Rabbana Aatina)",
    category: "General Quranic Supplications",
    phrases: ["rabbana aatina", "dunya aakhirat", "goodness in both worlds", "jahannam se nijat", "kamyabi ki dua"],
    keywords: ["dunya", "akhirat", "hasanah", "jahannam", "fire", "success", "both worlds", "rabbana", "complete"],
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    roman: "Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa 'adhaaban-naar.",
    translationUrdu: "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما، اور ہمیں دوزخ کے عذاب سے بچا۔",
    translationEnglish: "Our Lord, give us in this world that which is good and in the Hereafter that which is good, and save us from the punishment of the Fire.",
    reference: "Surah Al-Baqarah (2:201) • Sahih al-Bukhari (6389)",
    waqia: "Anas ibn Malik (R.A) narrated that the most frequent supplication of the Prophet Muhammad ﷺ was this comprehensive verse.",
    lesson: "The single most complete prayer encompassing halal wealth, joyful health, pious family, and eternal Jannah."
  },
  {
    id: "dua-rizq",
    title: "Halal Provision, Useful Knowledge & Accepted Deeds (Rizq Ki Dua)",
    category: "Rizq & Work",
    phrases: ["rizq ki dua", "rizq me barkat", "naukri ki dua", "job ki dua", "paisa aane ki dua", "halal rozi", "kamai ki dua", "business ki dua"],
    keywords: ["rizq", "rozi", "naukri", "job", "kaam", "income", "kamai", "business", "karobar", "berozgar", "unemployed", "salary", "provision", "barakah", "barkat", "halal"],
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    roman: "Allahumma innee as'aluka 'ilman naafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    translationUrdu: "اے اللہ! میں تجھ سے نفع بخش علم، پاکیزہ روزی اور مقبول عمل کا سوال کرتا ہوں۔",
    translationEnglish: "O Allah, I ask You for beneficial knowledge, goodly provision and acceptable deeds.",
    reference: "Sunan Ibn Majah (925) • graded Sahih by Al-Albani",
    waqia: "Umm Salamah (R.A) narrated that when the Prophet ﷺ finished the Fajr prayer with the Salam, he would say this supplication.",
    lesson: "Ask Allah for provision that is pure and halal, together with useful knowledge and deeds He accepts. Recite it after Fajr and keep making the effort."
  },
  {
    id: "dua-nikah",
    title: "For a Righteous Spouse & Family (Shadi Ki Dua)",
    category: "Marriage & Family",
    phrases: ["shadi ki dua", "nikah ki dua", "rishta ki dua", "achha rishta", "marriage dua", "dua for marriage", "nek biwi", "nek shohar", "jeevan saathi", "aulad ki dua", "nek aulad", "bachon ke liye dua", "bachchon ke liye dua", "bachon ke liye"],
    keywords: ["shadi", "nikah", "marriage", "rishta", "rishte", "spouse", "biwi", "shohar", "husband", "wife", "zauja", "azwaj", "aulad"],
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    roman: "Rabbanaa hab lanaa min azwaajinaa wa dhurriyyaatinaa qurrata a'yunin waj'alnaa lil-muttaqeena imaamaa.",
    translationUrdu: "اے پروردگار! ہم کو ہماری بیویوں کی طرف سے (دل کا چین) اور اولاد کی طرف سے آنکھ کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا امام بنا۔",
    translationEnglish: "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.",
    reference: "Surah Al-Furqan (25:74)",
    waqia: "Allah describes His true servants (Ibad ar-Rahman) as those who make this supplication for their spouses and children.",
    lesson: "A Quranic Dua for a spouse and family who bring peace to the heart. Pair it with Istikhara when choosing a proposal."
  },
  {
    id: "dua-walidain",
    title: "Supplication for Parents' Divine Mercy (Maa Baap Ki Maghfirat)",
    category: "Family & Parents",
    phrases: ["maa baap ki dua", "parents dua", "walidain ki dua", "mother father dua", "maghfirat parents", "walidain", "maa baap", "parents ke liye", "ammi abbu"],
    keywords: ["parents", "maa", "baap", "walidain", "mother", "father", "mercy", "childhood", "rabbir-hamhuma", "ammi", "abbu", "ammi abbu"],
    arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    roman: "Rabbir-hamhumaa kamaa rabbayaanee sagheeraa.",
    translationUrdu: "اے میرے پروردگار! تو ان دونوں (ماں باپ) پر رحم فرما جیسا کہ انہوں نے بچپن میں مجھے پالا۔",
    translationEnglish: "My Lord, have mercy upon them (my parents) as they brought me up when I was small.",
    reference: "Surah Al-Isra (17:24)",
    waqia: "Allah orders believers in the Quran to lower the wing of humility to their parents out of mercy and supplicate for their divine forgiveness.",
    lesson: "A continuous source of mercy for living parents and ongoing Sadqah-e-Jariyah for those who have passed away."
  },
  {
    id: "dua-heart-firm",
    title: "Steadfastness of the Heart Upon Deen (Yaa Muqallibal Quloob)",
    category: "Faith & Spiritual Firmness",
    phrases: ["dil ki pabandi", "deen par qayam", "steadfastness", "firm upon deen", "imaan ki hifazat"],
    keywords: ["heart", "dil", "deen", "islam", "firm", "steadfast", "muqallibal", "quloob", "faith", "imaan"],
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ",
    roman: "Yaa Muqallibal-quloob, thabbit qalbee 'alaa deenik.",
    translationUrdu: "اے دلوں کے پھیرنے والے! میرے دل کو اپنے دین پر ثابت قدم رکھ۔",
    translationEnglish: "O Turner of the hearts, make my heart firm upon Your religion.",
    reference: "Jami' at-Tirmidhi (2140) • Sahih",
    waqia: "Hazrat Umm Salama (R.A) asked the Prophet ﷺ: 'O Messenger of Allah, do hearts turn?' He replied: 'Yes, there is no human being except that his heart is between two fingers of the All-Merciful; if He wills He guides it upright, and if He wills He lets it stray.'",
    lesson: "Guards against spiritual hypocrisy, burnout, and falling away from righteous deeds."
  },
  {
    id: "dua-afiyat",
    title: "Prophetic Supplication for Complete Well-Being (Afiyat)",
    category: "Health & Well-Being",
    phrases: ["afiyat ki dua", "complete wellbeing", "health dua", "sehat ki dua", "salamat ki dua"],
    keywords: ["afiyat", "wellbeing", "health", "sehat", "safety", "forgiveness", "dunya", "akhirah"],
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
    roman: "Allahumma innee as'alukal-'afwa wal-'aafiyata fid-dunyaa wal-aakhirah.",
    translationUrdu: "اے اللہ! میں تجھ سے دنیا اور آخرت میں معافی اور ہر قسم کی عافیت و سلامتی کا سوال کرتا ہوں۔",
    translationEnglish: "O Allah, I ask You for pardon and well-being in this life and in the Hereafter.",
    reference: "Sunan Ibn Majah (3871) • Sahih",
    waqia: "Hazrat Abbas (R.A) asked the Prophet ﷺ for the most beneficial thing to ask of Allah. The Prophet ﷺ replied: 'Ask Allah for Al-Afiyah (Complete Well-Being and Protection).' He asked again days later, and the Prophet repeated: 'Ask Allah for Al-Afiyah, for no one is given anything better after certainty of faith than Afiyah!'",
    lesson: "Covers mental peace, bodily health, financial security, and spiritual salvation."
  }
];

// 2. DAILY DUAS POOL FOR LIVE SHUFFLE (Contains all 25+ Daily Sunnah Duas)
const DailyDuasPool = MasterKnowledge;

// 3. DIGITAL TASBIH DHIKR DATA
const TasbihDhikrList = [
  {
    id: "subhanallah",
    name: "SubhanAllah",
    arabic: "سُبْحَانَ اللَّهِ",
    meaning: "Glory be to Allah — Perfect beyond all imperfection",
    defaultTarget: 33
  },
  {
    id: "alhamdulillah",
    name: "Alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    meaning: "All praise and gratitude belong exclusively to Allah",
    defaultTarget: 33
  },
  {
    id: "allahuakbar",
    name: "Allahu Akbar",
    arabic: "اللَّهُ أَكْبَرُ",
    meaning: "Allah is Greater than all creation and worldly trials",
    defaultTarget: 34
  },
  {
    id: "astaghfirullah",
    name: "Astaghfirullah",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    meaning: "I seek forgiveness from Allah, the Most Merciful",
    defaultTarget: 100
  },
  {
    id: "lailahaillallah",
    name: "La ilaha illallah",
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    meaning: "There is no deity worthy of worship except Allah",
    defaultTarget: 100
  },
  {
    id: "durood",
    name: "Durood Ibrahim",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
    meaning: "O Allah, send peace and blessings upon Prophet Muhammad",
    defaultTarget: 100
  }
];

// 4. APPLICATION STATE
let currentDailyDua = DailyDuasPool[0];
let currentSearchResult = null;
let savedDuas = [];
let audioReciting = false;

let tasbihState = {
  count: 0,
  target: 33,
  completedRounds: 0,
  dhikrIndex: 0,
  soundEnabled: true,
  vibrateEnabled: true
};

// Web Audio API Synthesizer
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playBeadClickSound() {
  if (!tasbihState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(640, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {}
}

function playCompletionChime() {
  if (!tasbihState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.25, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.25);
    });
  } catch (e) {}
}

// ==========================================================================
// ARABIC TO ROMAN URDU PHONETIC TRANSLITERATOR (TALAFFUZ ENGINE)
// Enables non-Arabic / non-Urdu script readers and elders to recite fluently
// ==========================================================================
// The Quran text sources put "Bismillah" at the start of Ayah 1 of every Surah except
// Al-Fatihah (where it IS Ayah 1) and At-Tawbah (which has none). The reader shows Bismillah
// as its own line above the Surah, so it is taken off Ayah 1 here.
function stripLeadingBismillah(text, surahNumber) {
  if (!text || surahNumber === 1 || surahNumber === 9) return text;
  const words = String(text).trim().split(/\s+/);
  if (words.length < 4) return text;
  const bare = words.slice(0, 4).join("")
    .replace(/[ؐ-ًؚ-ٰٟۖ-ۭ࣓-ࣿ]/g, "")
    .replace(/[ٱأإآ]/g, "ا");
  if (bare !== "بسماللهالرحمنالرحيم") return text;
  const rest = words.slice(4).join(" ");
  return rest || text;
}

function transliterateArabic(text) {
  if (!text || typeof text !== "string") return "";

  // 1. Strip Quranic pause signs, sajda markers, and decorative glyphs
  let s = text.replace(/[\u06D6-\u06ED\u0610-\u061A\uFD3E\uFD3F]/g, " ");

  // 2. Sacred Prophetic phrases and divine expressions
  s = s.replace(/بِسْمِ\s*ٱ?للَّهِ\s*ٱلرَّحْمَٰنِ\s*ٱلرَّحِيمِ/gi, " Bismillaahir-Rahmaanir-Raheem ");
  s = s.replace(/صَلَّى\s*اللَّهُ\s*عَلَيْهِ\s*وَسَلَّمَ/gi, " (sallallaahu 'alayhi wa sallam) ");
  s = s.replace(/رَضِيَ\s*اللَّهُ\s*عَنْهُ/gi, " (radiyallaahu 'anhu) ");
  s = s.replace(/رَضِيَ\s*اللَّهُ\s*عَنْهَا/gi, " (radiyallaahu 'anhaa) ");
  s = s.replace(/رَحِمَهُ\s*اللَّهُ/gi, " (rahimahullaah) ");
  s = s.replace(/سُبْحَانَ\s*اللَّهِ/gi, " Subhaan-Allaah ");
  s = s.replace(/الْحَمْدُ\s*لِلَّهِ/gi, " Al-hamdu lillaah ");
  s = s.replace(/اللَّهُ\s*أَكْبَرُ/gi, " Allaahu Akbar ");
  s = s.replace(/لَا\s*إِلَٰهَ\s*إِلَّا\s*اللَّهُ/gi, " Laa ilaaha illallaah ");
  s = s.replace(/أَسْتَغْفِرُ\s*اللَّهَ/gi, " Astaghfirullaah ");
  s = s.replace(/اللَّهِ|اللّٰه|ٱللَّهِ|اللَّهُ|اللَّهَ/gi, " Allaah ");

  // Common particles & pronouns
  s = s.replace(/(^|\s)هُوَ(\s|$|[.,!?])/gu, "$1huwa$2");
  s = s.replace(/(^|\s)هِيَ(\s|$|[.,!?])/gu, "$1hiya$2");
  s = s.replace(/(^|\s)فِي(\s|$|[.,!?])/gu, "$1fee$2");
  s = s.replace(/(^|\s)مِنْ?(\s|$|[.,!?])/gu, "$1min$2");
  s = s.replace(/(^|\s)عَنْ?(\s|$|[.,!?])/gu, "$1'an$2");
  s = s.replace(/(^|\s)إِلَىٰ?(\s|$|[.,!?])/gu, "$1ilaa$2");
  s = s.replace(/(^|\s)عَلَىٰ?(\s|$|[.,!?])/gu, "$1'alaa$2");

  // Sun letters handling for 'Al-' (ت ث د ذ ر ز س ش ص ض ط ظ ل ن)
  const sunLetterRegex = /(?:^|\s)(?:ٱل|ال|أل)([\u062a\u062b\u062f\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0644\u0646])\u0651/gu;
  s = s.replace(sunLetterRegex, (m, c) => " a" + c + "-" + c);

  // Normal Al- and prefixed prepositions
  s = s.replace(/(?:^|\s)(?:ٱلْ?|الْ?)/gu, " al-");
  s = s.replace(/(?:^|\s)بِ(?:ٱل|ال)ْ?/gu, " bil-");
  s = s.replace(/(?:^|\s)وَ(?:ٱل|ال)ْ?/gu, " wal-");
  s = s.replace(/(?:^|\s)فِي\s*(?:ٱل|ال)ْ?/gu, " fil-");

  const consonantMap = {
    "ء": "'", "أ": "", "إ": "", "ؤ": "'", "ئ": "'", "آ": "aa",
    "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h", "خ": "kh",
    "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s", "sh": "sh",
    "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "'", "غ": "gh",
    "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
    "ه": "h", "ة": "h", "پ": "p", "چ": "ch", "ژ": "zh", "گ": "g"
  };

  const harakat = {
    "\u064E": "a",   // Fatha
    "\u064F": "u",   // Damma
    "\u0650": "i",   // Kasra
    "\u064B": "an",  // Fathatan
    "\u064C": "un",  // Dammatan
    "\u064D": "in",  // Kasratan
    "\u0652": "",    // Sukun
    "\u0670": "aa",  // Dagger Alif
    "\u0653": "aa"   // Maddah
  };

  let out = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const prev = s[i - 1] || "";
    const next = s[i + 1] || "";

    // Shaddah (doubling previous consonant)
    if (ch === "\u0651") {
      let j = out.length - 1;
      while (j >= 0 && !/[a-zA-Z]/.test(out[j])) j--;
      if (j >= 0 && out[j].toLowerCase() !== 'h') {
        out += out[j];
      }
      continue;
    }

    // Harakat
    if (harakat[ch] !== undefined) {
      out += harakat[ch];
      continue;
    }

    // Consonants
    if (consonantMap[ch] !== undefined) {
      out += consonantMap[ch];
      continue;
    }

    // Alif / Waaw / Yaa
    if (ch === "ا" || ch === "ٱ") {
      if (out.endsWith("a")) {
        out += "a";
      } else if (i === 0 || /\s/.test(prev) || out.endsWith("-") || out.endsWith("'")) {
        out += (next === "\u0650") ? "i" : (next === "\u064F") ? "u" : "a";
      } else {
        out += "aa";
      }
      continue;
    }

    if (ch === "ى") {
      out += "aa";
      continue;
    }

    if (ch === "و") {
      if (out.endsWith("u")) {
        out = out.slice(0, -1) + "oo";
      } else if (i === 0 || /\s/.test(prev)) {
        out += "wa";
      } else {
        out += "w";
      }
      continue;
    }

    if (ch === "ي") {
      if (out.endsWith("i")) {
        out = out.slice(0, -1) + "ee";
      } else {
        out += "y";
      }
      continue;
    }

    out += ch;
  }

  return out
    .replace(/\b[aA]al-/g, "al-")
    .replace(/aa+/g, "aa")
    .replace(/ee+/g, "ee")
    .replace(/oo+/g, "oo")
    .replace(/eeaa/g, "yaa")
    .replace(/nnee/g, "niy")
    .replace(/bil-n/g, "bin-n")
    .replace(/aah\b/g, "ah")
    .replace(/'+/g, "'")
    .replace(/-+/g, "-")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim()
    .replace(/^[a-z]/, c => c.toUpperCase());
}

if (typeof window !== "undefined") {
  window.transliterateArabic = transliterateArabic;
}

// ==========================================================================
// URDU TO HINGLISH (ROMAN URDU) MATLAB ENGINE
// Translates/transliterates authentic Urdu commentaries and translations
// into natural, readable, elder-friendly Hinglish (Matlab)
// ==========================================================================
const SukunUrduDictionary = {
  "اللہ": "Allah", "اللّٰہ": "Allah", "رسول": "Rasool", "نبی": "Nabi", "محمد": "Muhammad",
  "صلی": "sallallahu", "علیہ": "alayhi", "وسلم": "wa sallam", "رضی": "radiyallahu", "عنہ": "anhu",
  "عنہا": "anha", "عنہم": "anhum", "رحمہ": "rahimahullah", "قرآن": "Qur'an", "حدیث": "hadith",
  "آیت": "ayat", "سورۃ": "Surah", "سورہ": "Surah", "کتاب": "kitab", "باب": "baab", "رب": "Rabb",

  "کا": "ka", "کے": "ke", "کی": "ki", "کو": "ko", "سے": "se", "پر": "par", "میں": "mein",
  "نے": "ne", "اور": "aur", "ہے": "hai", "ہیں": "hain", "تھا": "tha", "تھی": "thi", "تھے": "the",
  "ہو": "ho", "ہوا": "hua", "ہوئی": "hui", "ہوئے": "hue", "ہونا": "hona", "ہوتی": "hoti", "ہوتا": "hota", "ہوتے": "hote",
  "نہ": "na", "نہیں": "nahi", "بھی": "bhi", "یہ": "yeh", "وہ": "woh", "اس": "us", "ان": "un",
  "جس": "jis", "جن": "jin", "کس": "kis", "کیا": "kya", "کچھ": "kuch", "تو": "to", "جب": "jab",
  "تب": "tab", "اب": "ab", "سب": "sab", "ہر": "har", "ایک": "ek", "دو": "do", "تین": "teen", "چار": "chaar",
  "جو": "jo", "وہی": "wahi", "یہی": "yahi", "لیے": "liye", "لیئے": "liye", "تک": "tak", "پاس": "paas",
  "تم": "tum", "ہم": "hum", "آپ": "aap", "کوئی": "koi", "وقت": "waqt",
  "اپنے": "apne", "اپنی": "apni", "اپنا": "apna", "اپنوں": "apnon",

  "اعمال": "a'maal", "عمل": "amal", "دارومدار": "daromadar", "نیت": "niyyat", "نیتوں": "niyyaton",
  "انسان": "insaan", "لوگ": "log", "لوگوں": "logon", "مومن": "momin", "مسلمان": "musalman",
  "بندہ": "bandah", "بندے": "bande", "بندوں": "bandon", "بھائی": "bhai", "بہن": "behan",
  "پسند": "pasand", "محبت": "mohabbat", "نفرت": "nafrat", "خیر": "khair", "شر": "shar",
  "نیکی": "neki", "نیکیاں": "nekiyan", "گناہ": "gunah", "ثواب": "sawab", "عذاب": "azaab",
  "جنت": "jannat", "جہنم": "jahannam", "دوزخ": "dozakh", "قیامت": "qayamat", "دن": "din", "رات": "raat",
  "دنیا": "dunya", "آخرت": "aakhirat", "زمین": "zameen", "آسمان": "aasmaan", "چاند": "chaand", "سورج": "sooraj",

  "بہترین": "behtareen", "بہتر": "behtar", "شخص": "shakhs", "سیکھا": "seekha", "سکھایا": "sikhaya",
  "دوسروں": "doosron", "دوسرا": "doosra", "دوسری": "doosri", "دوسرے": "doosre",
  "سکتا": "sakta", "سکتی": "sakti", "سکتے": "sakte", "سکا": "saka",
  "کرے": "kare", "کرتا": "karta", "کرتی": "karti", "کرتے": "karte", "کر": "kar", "کرنا": "karna",
  "پڑھتا": "padhta", "پڑھی": "padhi", "پڑھے": "padhe", "پڑھنا": "padhna", "سنے": "sune", "سننا": "sunna",
  "کہا": "kaha", "فرمایا": "farmaya", "ارشاد": "irshad", "بتایا": "bataya", "پوچھا": "pouchha",
  "پاکیزگی": "pakeezgi", "پاک": "paak", "نصف": "nisf", "آدھا": "aadha", "ایمان": "imaan",
  "الحمد": "Alhamdulillah", "لله": "lillah", "میزان": "meezaan", "ترازو": "tarazu", "بھر": "bhar", "دیتا": "deta", "دیتی": "deti",

  "تکلیف": "takleef", "تکلیفوں": "takleefon", "پریشانی": "pareshani", "مصیبت": "museebat", "دور": "door", "فرمائے": "farmaye", "فرمائےگا": "farmayega",
  "رحم": "rahm", "کرنے": "karne", "والوں": "walon", "والا": "wala", "والی": "wali", "والے": "wale",
  "رحمت": "rahmat", "رحمن": "Rahman", "رحیم": "Raheem", "عبادت": "ibaadat", "دعا": "dua",
  "صدقہ": "sadqah", "خیرات": "khairat", "مسکرانا": "muskurana", "مسکراہٹ": "muskurahat",
  "چہرہ": "chehra", "چہرے": "chehre", "سامنے": "saamne", "روبرو": "roobaroo",

  "قسم": "qasam", "حکمت": "hikmat", "بھرا": "bhara", "بےشک": "beshak", "یقیناً": "yaqeenan",
  "پیغمبروں": "paighambaron", "رسولوں": "rasoolon", "سیدھے": "seedhe", "سیدھا": "seedha", "راستے": "raaste", "راستہ": "raasta",
  "ہدایت": "hidayat", "گمراہی": "gumrahi", "مغفرت": "maghfirat", "توبہ": "taubah", "معاف": "maaf",
  "حفاظت": "hifazat", "بچاؤ": "bachao", "نجات": "nijaat", "شفا": "shifa", "صحت": "sehat", "بیماری": "beemari",
  "رزق": "rizq", "برکت": "barakah", "دولت": "daulat", "مال": "maal", "فقر": "faqr", "غربت": "ghurbat",
  "قرض": "karz", "ادائیگی": "adaigi", "آسانی": "aasani", "مشکل": "mushkil", "تنگی": "tangi",
  "صبر": "sabr", "شکر": "shukr", "خوف": "khauf", "ڈر": "darr", "امن": "aman", "سکون": "sukoon",
  "دل": "dil", "جان": "jaan", "روح": "rooh", "آنکھ": "aankh", "کان": "kaan", "ہاتھ": "haath", "پاؤں": "paon",

  "صبح": "subah", "شام": "shaam", "نماز": "namaz", "فجر": "fajr", "ظہر": "zohr", "عصر": "asr",
  "مغرب": "maghrib", "عشاء": "isha", "سجدہ": "sajdah", "رکوع": "rukoo", "تسبیح": "tasbih",
  "طہارت": "taharat", "وضو": "wudhu", "غسل": "ghusl", "روزہ": "roza", "افطار": "iftaar", "سحری": "sehri",
  "حج": "hajj", "عمرہ": "umrah", "طواف": "tawaaf", "قربانی": "qurbani", "جہاد": "jihaad",
  "بہرحال": "baharhaal", "ہمیشہ": "hamesha", "کبھی": "kabhi", "پھر": "phir", "پہلے": "pehle", "بعد": "baad"
};

// High-frequency Urdu words from Hadith chains (sanad), Hadith text and Quran
// translations. Merged over the base dictionary, so entries here win.
Object.assign(SukunUrduDictionary, {
  // Narration / sanad vocabulary
  "بیان": "bayan", "روایت": "riwayat", "روایات": "riwayaat", "مروی": "marwi", "منقول": "manqool",
  "خبر": "khabar", "حدیثیں": "hadeesen", "سنا": "suna", "سنی": "suni", "سنتے": "sunte", "سنو": "suno",
  "کہ": "ke", "کہتے": "kehte", "کہتی": "kehti", "کہتا": "kehta", "کہنا": "kehna", "کہو": "kaho",
  "کہیں": "kahin", "کہاں": "kahan", "کہی": "kahi", "کہے": "kahe",
  "فرما": "farma", "فرماتے": "farmate", "فرماتی": "farmati", "فرماتا": "farmata", "فرمائیں": "farmayen", "فرمائی": "farmayi",
  "پوچھا": "poochha", "پوچھے": "poochhe", "عرض": "arz", "جواب": "jawab", "سوال": "sawal",
  "ابن": "ibn", "ابی": "Abi", "بن": "bin", "بنت": "bint", "ابو": "Abu", "ام": "Umm", "عبد": "Abd",
  "نبوی": "Nabawi", "کریم": "Kareem", "صحابہ": "Sahaba", "صحابی": "Sahabi", "امت": "ummat",
  "تعالی": "Ta'ala", "سبحانہ": "Subhanahu", "وتعالی": "wa Ta'ala",

  // Pronouns
  "انہوں": "unhon", "انھوں": "unhon", "انہیں": "unhen", "انھیں": "unhen", "انہی": "unhi",
  "جنہوں": "jinhon", "جنہیں": "jinhen", "جنھیں": "jinhen", "جنہی": "jinhi",
  "مجھ": "mujh", "مجھے": "mujhe", "تجھ": "tujh", "تجھے": "tujhe", "ہمیں": "hamein", "تمہیں": "tumhein",
  "میرا": "mera", "میری": "meri", "میرے": "mere", "ہمارا": "hamara", "ہماری": "hamari", "ہمارے": "hamare",
  "تمہارا": "tumhara", "تمہاری": "tumhari", "تمہارے": "tumhare", "تیرا": "tera", "تیری": "teri", "تیرے": "tere",
  "اسے": "use", "اسی": "usi", "کسی": "kisi", "کسے": "kise", "جسے": "jise", "خود": "khud",

  // Verbs and verb endings
  "دی": "di", "دیا": "diya", "دیے": "diye", "دیئے": "diye", "دیں": "den", "دے": "de", "دینا": "dena",
  "لیا": "liya", "لی": "li", "لے": "le", "لو": "lo", "لئے": "liye", "کیلئے": "ke liye", "کیلیے": "ke liye",
  "گیا": "gaya", "گئی": "gayi", "گئے": "gaye", "گئیں": "gayin", "جائے": "jaye", "جائیں": "jayen", "جاتا": "jata",
  "جاتی": "jati", "جاتے": "jate", "جانا": "jana", "جاؤ": "jao", "آیا": "aaya", "آئی": "aayi", "آئے": "aaye", "آنا": "aana",
  "رہا": "raha", "رہی": "rahi", "رہے": "rahe", "رہو": "raho", "رہنا": "rehna",
  "گا": "ga", "گی": "gi", "گے": "ge", "ہوگا": "hoga", "ہوگی": "hogi", "ہوں": "hon", "ہوکر": "hokar",
  "ملا": "mila", "ملی": "mili", "ملے": "mile", "ملتا": "milta", "ملتی": "milti", "ملتے": "milte",
  "کیے": "kiye", "کئے": "kiye", "کرو": "karo", "کریں": "karen", "کرکے": "karke",
  "دیکھا": "dekha", "دیکھو": "dekho", "دیکھتے": "dekhte", "رکھا": "rakha", "رکھو": "rakho", "رکھتے": "rakhte", "رکھتا": "rakhta",
  "لاتے": "laate", "لائے": "laaye", "لایا": "laaya", "سکے": "sake", "سکو": "sako",
  "چاہیے": "chahiye", "چاہئے": "chahiye", "چاہتا": "chahta", "چاہتے": "chahte", "چاہتی": "chahti",
  "جانتا": "jaanta", "جانتے": "jaante", "جانتی": "jaanti", "معلوم": "maloom", "پیدا": "paida",

  // Connectors and adverbs
  "یا": "ya", "لیکن": "lekin", "مگر": "magar", "اگر": "agar", "بلکہ": "balke", "یعنی": "yani", "پس": "pas",
  "چنانچہ": "chunanche", "کیونکہ": "kyunke", "کیوں": "kyun", "کیسے": "kaise", "ایسا": "aisa", "ایسی": "aisi",
  "ایسے": "aise", "جیسا": "jaisa", "جیسی": "jaisi", "جیسے": "jaise", "ویسا": "waisa", "ویسے": "waise",
  "بہت": "bahut", "زیادہ": "zyada", "کم": "kam", "صرف": "sirf", "ابھی": "abhi", "ضرور": "zaroor",
  "یہاں": "yahan", "وہاں": "wahan", "جہاں": "jahan", "ساتھ": "saath", "بغیر": "baghair", "درمیان": "darmiyan",
  "اوپر": "upar", "نیچے": "neeche", "اندر": "andar", "باہر": "bahar", "طرف": "taraf", "طرح": "tarah",
  "بارے": "baare", "ذریعے": "zariye", "ذریعہ": "zariya", "حتی": "hatta", "تمام": "tamaam", "کئی": "kai",
  "بعض": "baaz", "وغیرہ": "waghaira", "ہاں": "haan", "جی": "ji", "اے": "ae", "مطابق": "mutabiq",

  // Names that recur in Hadith chains
  "عمر": "Umar", "عثمان": "Usman", "علی": "Ali", "ابوبکر": "Abu Bakr", "عائشہ": "Aisha", "ابوہریرہ": "Abu Hurairah",
  "ہریرہ": "Hurairah", "انس": "Anas", "عباس": "Abbas", "عبداللہ": "Abdullah", "مالک": "Malik", "ابراہیم": "Ibrahim",
  "موسی": "Musa", "عیسی": "Isa", "یحیی": "Yahya", "نوح": "Nooh", "یوسف": "Yusuf", "مریم": "Maryam", "جبریل": "Jibreel",
  "اسماعیل": "Ismail", "سعید": "Saeed", "سفیان": "Sufyan", "زبیر": "Zubair", "خطاب": "Khattab", "کعب": "Ka'b",
  "مسعود": "Masood", "حسن": "Hasan", "حسین": "Husain", "فاطمہ": "Fatimah", "خدیجہ": "Khadijah", "معاذ": "Muaz",
  "جابر": "Jabir", "عبدالرحمن": "Abdur Rahman", "بخاری": "Bukhari", "ترمذی": "Tirmidhi", "داود": "Dawood",
  "ماجہ": "Majah", "نسائی": "Nasai", "قریش": "Quraish", "مکہ": "Makkah", "مدینہ": "Madinah",

  // Common Quran-translation vocabulary
  "پروردگار": "Parwardigar", "مہربان": "meharbaan", "نہایت": "nihayat", "تعریف": "tareef", "تعریفیں": "tareefen",
  "سزاوار": "sazawar", "مخلوقات": "makhlooqat", "مخلوق": "makhlooq", "حاکم": "haakim", "انصاف": "insaaf",
  "نازل": "nazil", "یقین": "yaqeen", "کافر": "kafir", "کافروں": "kafiron", "منافق": "munafiq", "ظالم": "zaalim",
  "ظالموں": "zaalimon", "اہل": "ahl", "زندگی": "zindagi", "موت": "maut", "شیطان": "Shaitan", "فرشتے": "farishte",
  "فرشتوں": "farishton", "آدمی": "aadmi", "عورت": "aurat", "عورتوں": "auraton", "مرد": "mard", "بیٹا": "beta",
  "بیٹی": "beti", "ماں": "maa", "باپ": "baap", "والدین": "walidain", "اولاد": "aulad", "گھر": "ghar", "پانی": "paani",
  "کھانا": "khana", "علم": "ilm", "حق": "haq", "باطل": "baatil", "سچ": "sach", "سچے": "sache", "سچا": "sacha",
  "جھوٹ": "jhoot", "بات": "baat", "باتیں": "baaten", "کام": "kaam", "چیز": "cheez", "چیزیں": "cheezen",
  "مسجد": "masjid", "منبر": "minbar", "زبان": "zabaan", "نتیجہ": "nateeja", "خواب": "khwab", "خوابوں": "khwabon",
  "وحی": "wahi", "ابتداء": "ibtida", "ابتدا": "ibtida", "شاخ": "shaakh", "شاخیں": "shaakhen", "حیاء": "haya",
  "حیا": "haya", "ساٹھ": "saath", "یوم": "yaum", "آیات": "aayaat", "ایمان": "imaan", "ایمانداروں": "imaandaron",
  "زمین": "zameen", "سوا": "siwa", "پہلا": "pehla", "پہلی": "pehli",
  "ہوئیں": "huin", "کتابیں": "kitaaben", "کتابوں": "kitaabon", "بڑا": "bara", "بڑی": "bari", "بڑے": "bare"
});

const SukunUrduCharMap = {
  "ا": "a", "آ": "aa", "ب": "b", "پ": "p", "ت": "t", "ٹ": "t", "ث": "s",
  "ج": "j", "چ": "ch", "ح": "h", "خ": "kh", "د": "d", "ڈ": "d", "ذ": "z",
  "ر": "r", "ڑ": "r", "ز": "z", "ژ": "zh", "س": "s", "ش": "sh", "ص": "s",
  "ض": "z", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh", "ف": "f", "ق": "q",
  "ک": "k", "گ": "g", "ل": "l", "م": "m", "ن": "n", "ں": "n", "و": "o",
  "ہ": "h", "ۂ": "h", "ۃ": "t", "ھ": "h", "ء": "", "ی": "ee", "ے": "e", "ئ": "i",
  "ى": "a", "أ": "a", "إ": "i", "ؤ": "o", "": "a"
};

// Fixed phrases (honorifics, du'as and narration formulas). Matched on whole
// words before word-by-word conversion so they read naturally.
const SukunUrduPhrases = [
  ["صلی اللہ علیہ و سلم", "sallallahu alayhi wa sallam"],
  ["صلی اللہ علیہ وسلم", "sallallahu alayhi wa sallam"],
  ["رضی اللہ عنہما", "radiyallahu anhuma"],
  ["رضی اللہ عنہم", "radiyallahu anhum"],
  ["رضی اللہ عنہا", "radiyallahu anha"],
  ["رضی اللہ عنہ", "radiyallahu anhu"],
  ["رحمہ اللہ", "rahimahullah"],
  ["علیہم السلام", "alayhimus salaam"],
  ["علیہ السلام", "alayhis salaam"],
  ["رسول اللہ", "Rasoolullah"],
  ["عبد اللہ", "Abdullah"],
  ["ان شاء اللہ", "In sha Allah"],
  ["انشاء اللہ", "In sha Allah"],
  ["ما شاء اللہ", "Masha Allah"],
  ["ماشاء اللہ", "Masha Allah"],
  ["سبحان اللہ", "SubhanAllah"],
  ["جزاک اللہ", "JazakAllah"],
  ["اللہ اکبر", "Allahu Akbar"],
  ["بسم اللہ", "Bismillah"],
  ["الحمد للہ", "Alhamdulillah"],
  ["الحمدللہ", "Alhamdulillah"],
  ["بیان کیا", "bayan kiya"],
  ["روایت کیا", "riwayat kiya"],
  ["کیا گیا", "kiya gaya"],
  ["میں نے", "maine"]
].map(([urdu, roman]) => [
  new RegExp("(^|[\\s(\\[،۔,.!?:;])" + urdu.split(" ").join("\\s+") + "(?=$|[\\s)\\]،۔,.!?:;])", "g"),
  roman
]);

const URDU_VOWEL_LETTERS = "اآوےیىئ";
const URDU_NON_CONSONANTS = "اآوےیىئءعںھۂۃ";

function isUrduConsonant(ch) {
  return !!ch && SukunUrduCharMap[ch] !== undefined && !URDU_NON_CONSONANTS.includes(ch);
}

function isUrduVowelLetter(ch) {
  return !!ch && URDU_VOWEL_LETTERS.includes(ch);
}

// Letter-by-letter romanization for words that are not in the dictionary.
// Urdu leaves most short vowels unwritten, so these positional rules aim for
// the spelling a Roman Urdu reader expects, not a strict transliteration.
function romanizeUrduWord(word) {
  // یٰ / ىٰ (Musa, Isa, Yahya, Ta'ala) is a long "a"; a lone dagger alif is a long "a" too.
  const w = word.replace(/[یى]ٰ/g, "").replace(/ٰ/g, "ا");
  const n = w.length;
  // Where the second sound of the word sits: an aspirate ھ joins the first consonant.
  const clusterAt = w[1] === "ھ" ? 2 : 1;
  let out = "";
  let lastVowelAt = 0;

  for (let i = 0; i < n; i++) {
    const ch = w[i];
    const prev = w[i - 1];
    const next = w[i + 1];
    const isLast = i === n - 1;

    if (SukunUrduCharMap[ch] === undefined) { out += ch; continue; }

    // Word-initial "ای" / "او": a single vowel sound (ek, esa, opar).
    if (i === 0 && ch === "ا" && n > 2 && (next === "ی" || next === "و") && isUrduConsonant(w[2])) {
      out += next === "ی" ? "e" : "o";
      i++;
      continue;
    }

    // Urdu words never open with two consonants: speech puts a short vowel
    // between them (zaban, khabar, farma, rahe). Before ہ + consonant that
    // vowel is heard as "e" (kehte, pehle, mehrban).
    if (i === clusterAt && isUrduConsonant(w[0]) && i < n - 1) {
      const consonantal = isUrduConsonant(ch) ||
        ((ch === "ی" || ch === "و") && isUrduVowelLetter(next) && !(ch === "و" && prev === "خ"));
      if (consonantal) {
        out += (ch === "ہ" && isUrduConsonant(next)) ? "e" : "a";
        lastVowelAt = i;
      }
    }

    // Three consonants in a row are never said together: a short "a" goes
    // before the third (qadrat, not qadrt; mahtarma, not mahtrma).
    // Verb endings -na/-ne/-ni/-ta/-te/-ti keep the cluster (bakhshne, karte).
    const verbEnding = (ch === "ن" || ch === "ت") && i === n - 2 && "اےی".includes(next);
    if (isUrduConsonant(ch) && i > clusterAt && !verbEnding) {
      let run = 0;
      for (let j = i - 1; j >= lastVowelAt && run < 2; j--) {
        if (w[j] === "ھ") continue;
        if (isUrduConsonant(w[j])) run++; else break;
      }
      if (run >= 2 && !/[aeiou]$/.test(out)) { out += "a"; lastVowelAt = i; }
    }

    switch (ch) {
      case "ی":
        if (i === 0) out += isUrduConsonant(next) ? "ya" : "y";
        else if (isLast) out += "i";
        else if (next === "ں" && i === n - 2) out += "e";
        else if (isUrduVowelLetter(next)) out += "y";
        else if (prev === "ا" || prev === "آ") out += "ya";
        else out += "ee";
        break;
      case "و":
        if (i === 0) out += isUrduConsonant(next) ? "wa" : "w";
        else if (isLast || (next === "ں" && i === n - 2)) out += "o";
        else if (isUrduVowelLetter(next)) out += "w";
        else out += "oo";
        break;
      case "ہ":
      case "ۂ":
        if (isLast && i === 1 && isUrduConsonant(prev)) out += "eh";
        else if (isLast && prev !== "ا" && prev !== "آ" && prev !== "و") out += "a";
        else out += "h";
        break;
      case "ئ":
        if (next === "ی") out += "";
        else if (next === "ے" || next === "ا") out += "y";
        else out += "i";
        break;
      case "ع":
        if (isLast) break;
        if (i > 0 && /[aeiou]$/.test(out)) break;
        out += "a";
        break;
      default:
        out += SukunUrduCharMap[ch];
    }
  }

  return out;
}

// Short words that are often written joined to the next or previous word in the
// source data ("کاحکم", "نےکہا"). Only these may be split off an unknown word,
// so a real word such as "امام" or "جناب" is never broken into two.
// Huroof Muqatta'at (the opening letters of 29 Surahs), keyed without vowel marks
const URDU_MUQATTAAT = {
  "الم": "Alif Laam Meem", "المص": "Alif Laam Meem Saad", "الر": "Alif Laam Ra", "المر": "Alif Laam Meem Ra",
  "کہیعص": "Kaaf Ha Ya Ain Saad", "طہ": "Ta Ha", "طسم": "Ta Seen Meem", "طس": "Ta Seen", "یس": "Ya Seen",
  "ص": "Saad", "حم": "Ha Meem", "عسق": "Ain Seen Qaaf", "ق": "Qaaf", "ن": "Noon"
};
const URDU_JOINED_BEFORE =new Set(["کا", "کی", "کے", "کو", "سے", "نے", "اور", "میں", "پر"]);
const URDU_JOINED_AFTER = new Set(["گا", "گی", "گے"]);
const URDU_VERB_HEADS = ["کر", "ہو", "آ", "لے", "دے", "جا", "رکھ", "بنا", "دکھا", "سنا", "ڈال", "اٹھا", "بیٹھ", "چھوڑ", "نکال"];
const URDU_VERB_AUX = new Set([
  "دیا", "دی", "دے", "دیں", "دو", "دیتا", "دیتے", "دیتی", "دیئے", "دیے", "دیجیے", "دیجئے", "دوں",
  "لیا", "لی", "لے", "لو", "لیں", "لیتا", "لیتے", "لیتی", "لوں", "لیجیے", "لیجئے",
  "گیا", "گئی", "گئے", "گئیں", "جائے", "جائیں", "جاتا", "جاتے", "جاتی", "جاؤ", "جا", "جاؤں",
  "سکتا", "سکتے", "سکتی", "سکے", "سکو", "سکیں", "سکا", "سکوں",
  "چکا", "چکے", "چکی", "چکیں", "رہا", "رہے", "رہی", "کر", "پہنچا", "پکڑا", "موجود"
]);

// The big hand-checked word list (assets/js/urdu-roman-dict.js) is loaded on first need,
// so the home page stays light. Until it arrives the base list above is used.
let urduRomanDictPromise = null;
if (typeof window !== "undefined" && typeof document !== "undefined") {
  // Fetch the word list quietly once the page has settled, so readers open instantly.
  window.addEventListener("load", () => setTimeout(() => {
    (window.requestIdleCallback || (f => setTimeout(f, 0)))(() => ensureUrduRomanDict());
  }, 3000));
}
// Two word lists: the hand-checked base list, then 11,000+ more words from the six Hadith books and the Quran.
const URDU_ROMAN_DICT_FILES = [["SukunUrduRomanExtra", "assets/js/urdu-roman-dict.js"], ["SukunUrduRomanExtra2", "assets/js/urdu-roman-dict-2.js"]];
function ensureUrduRomanDict() {
  // Merge whatever has arrived; the base list wins where both have a word.
  const have = URDU_ROMAN_DICT_FILES.map(([g]) => !!window[g]).join();
  if (ensureUrduRomanDict.merged !== have) {
    Object.assign(SukunUrduDictionary, window.SukunUrduRomanExtra2 || {}, window.SukunUrduRomanExtra || {});
    ensureUrduRomanDict.merged = have;
  }
  if (URDU_ROMAN_DICT_FILES.every(([g]) => window[g])) return Promise.resolve(true);
  if (typeof document === "undefined") return Promise.resolve(false);
  if (!urduRomanDictPromise) {
    const load = ([g, src]) => window[g] ? Promise.resolve(true) : new Promise(resolve => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    urduRomanDictPromise = Promise.all(URDU_ROMAN_DICT_FILES.map(load)).then(ok => {
      if (ok.every(Boolean)) return ensureUrduRomanDict();
      urduRomanDictPromise = null;
      ensureUrduRomanDict();
      return false;
    });
  }
  return urduRomanDictPromise;
}

// Source text fixes that do not change meaning: a few Hadith in the data lost
// their opening "ہم" ("کو حمیدی نے ..." instead of "ہم کو حمیدی نے ...").
function cleanHadithUrdu(text) {
  if (!text || typeof text !== "string") return "";
  return text.replace(/^\s*(کو|سے)\s+(?=\S+\s+(?:\S+\s+){0,3}نے\s)/, "ہم $1 ");
}

function urduRomanLookup(word) {
  return SukunUrduDictionary[word] || null;
}

// One Urdu word → Roman: dictionary first, then a joined pair of words, then letter rules.
function romanizeUrduToken(word, raw) {
  const known = urduRomanLookup(word);
  if (known) return known;
  // Compound verbs written as one word: کردیا → kar diya, ہوگئے → ho gaye, آجائے → aa jaye
  for (const head of URDU_VERB_HEADS) {
    const rest = word.slice(head.length);
    if (word.startsWith(head) && URDU_VERB_AUX.has(rest)) {
      return urduRomanLookup(head) + " " + urduRomanLookup(rest);
    }
  }
  // بے + word: بےحیائی → behayayi, بےخبر → bekhabar
  if (word.startsWith("بے") && word.length > 3 && urduRomanLookup(word.slice(2))) {
    return "be" + urduRomanLookup(word.slice(2)).toLowerCase();
  }
  for (let i = 1; i < word.length; i++) {
    const a = word.slice(0, i), b = word.slice(i);
    if ((URDU_JOINED_BEFORE.has(a) && b.length >= 3 && urduRomanLookup(b)) ||
        (URDU_JOINED_AFTER.has(b) && a.length >= 2 && urduRomanLookup(a))) {
      return urduRomanLookup(a) + " " + urduRomanLookup(b);
    }
  }
  return romanizeUrduWord(raw || word);
}

// Words the source split by a stray space ("رسو ل", "انہو ں", "ا للہ", "او رات").
function joinBrokenUrduWords(words) {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i], next = words[i + 1];
    if (next && !urduRomanLookup(w) && ((next.length === 1 && next !== "و") || (urduRomanLookup(w + next) && (w.length <= 3 || next.length <= 2)))) {
      out.push(w + next); i++; continue;
    }
    if (w === "او" && next && next[0] === "ر" && next.length > 1) {
      out.push("اور"); words[i + 1] = next.slice(1); continue;
    }
    out.push(w);
  }
  return out;
}

function transliterateUrduToHinglish(urduText) {
  if (!urduText || typeof urduText !== "string") return "";

  let text = urduText
    // Arabic-script letter forms that appear in Urdu data → Urdu forms
    .replace(/ي/g, "ی")
    .replace(/ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ه/g, "ہ")
    .replace(/ة/g, "ۃ")
    .replace(/[أإ]/g, "ا")
    // Strip short-vowel marks (keep the dagger alif ٰ, which changes the sound) and ZWNJ
    .replace(/[ً-ٟ‌ٴ]/g, "")
    .replace(/اللٰہ/g, "اللہ")
    // Footnote markers such as "۱؎" are notes for the printed book, not part of the text
    .replace(/[۰-۹0-9]*؎/g, "")
    .replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/۔/g, ". ")
    .replace(/،/g, ", ")
    .replace(/؛/g, "; ")
    .replace(/؟/g, "? ")
    .replace(/[«»"'’‘“”]/g, "")
    .replace(/ﷺ/g, " (sallallahu alayhi wa sallam)")
    .replace(/ؑ/g, " (alayhis salaam)")
    .replace(/ؓ/g, " (radiyallahu anhu)")
    .replace(/ؒ/g, " (rahimahullah)");

  // Opening letters of a Surah (Huroof Muqatta'at) are read letter by letter
  let muqattaat = "";
  text = text.replace(/^\s*([^\s.,;:!?]+)(?=$|[\s.,;:!?])/, (m, first) => {
    const name = URDU_MUQATTAAT[first.replace(/ٰ/g, "")];
    if (!name) return m;
    muqattaat = name;
    return " ";
  });

  // Mend words split by a stray space before matching phrases
  text = text.replace(/[^\s.,;:!?()\[\]]+(?:\s+[^\s.,;:!?()\[\]]+)*/g, run => joinBrokenUrduWords(run.split(/\s+/)).join(" "));

  for (const [pattern, roman] of SukunUrduPhrases) {
    text = text.replace(pattern, (m, lead) => lead + roman);
  }
  text = text.replace(/(^|[\s(\[،۔,.])(?:اللہ|الله)(?=$|[\s)\]،۔.,!?:;])/g, "$1Allah");

  const tokens = text.split(/(\s+|[.,;:!?()\[\]]+)/);

  const convertedTokens = tokens.map(token => {
    if (!token || !token.trim() || /^[.,;:!?()\[\]]+$/.test(token)) {
      return token;
    }
    const word = token.trim();
    if (!/[؀-ۿ]/.test(word)) return word;
    const cleanWord = word.replace(/ٰ/g, "");
    // A word listed with its dagger alif (منیٰ → Mina, not منی) is looked up as written first.
    return (cleanWord !== word && urduRomanLookup(word)) || romanizeUrduToken(cleanWord, word);
  });

  // "کیا" is "kya" (what / did?) at the start of a clause and "kiya" (did) after a word;
  // "میں" is "main" (I) at the start of a clause and "mein" (in) after a word.
  let prevWord = "";
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (!t || !t.trim()) continue;
    if (/^[.,;:!?()\[\]]+$/.test(t)) { prevWord = ""; continue; }
    const w = t.trim();
    const clauseStart = !prevWord || prevWord === "کہ" || prevWord === "تو" || prevWord === "اور" || prevWord === "پس";
    if (w === "کیا" && !clauseStart) convertedTokens[i] = "kiya";
    if (w === "میں" && clauseStart) convertedTokens[i] = "main";
    if (w === "ہوں" && (prevWord === "نہیں" || /(تا|رہا|چکا|سکا|ہوا)$/.test(prevWord))) convertedTokens[i] = "hoon";
    prevWord = w;
  }

  let result = convertedTokens.join("")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?)\]])/g, "$1")
    .replace(/([(\[])\s+/g, "$1")
    .trim();

  result = result.replace(/(^\s*|[.!?]\s+)([a-z])/g, (m, p1, p2) => p1 + p2.toUpperCase());
  if (muqattaat) result = muqattaat + (result ? (/^[.,;:!?]/.test(result) ? "" : " ") + result : "");
  return result;
}

// ==========================================================================
// TRANSLATION LANGUAGE SELECTOR CONTROLLER
// Controls active translation view across Hadith & Quran readers
// Default: 'roman' (Roman Urdu Matlab) - keeping cards compact & Hadith # prominent
// ==========================================================================
let activeReaderLang = 'roman'; // 'roman', 'urdu', 'english', 'all'

function setReaderTranslationLang(lang) {
  if (lang === 'hinglish') lang = 'roman';
  activeReaderLang = lang;

  const keyMap = [
    { key: 'roman', ids: ['langBtn_roman', 'langBtn_hinglish'] },
    { key: 'urdu', ids: ['langBtn_urdu'] },
    { key: 'english', ids: ['langBtn_english'] },
    { key: 'all', ids: ['langBtn_all'] }
  ];

  keyMap.forEach(item => {
    item.ids.forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        if (item.key === lang) btn.classList.add('active');
        else btn.classList.remove('active');
      }
    });
  });

  const romanBlocks = document.querySelectorAll('.block-roman, .block-hinglish');
  const urduBlocks = document.querySelectorAll('.block-urdu');
  const englishBlocks = document.querySelectorAll('.block-english');

  romanBlocks.forEach(el => {
    if (lang === 'roman' || lang === 'all') {
      el.classList.remove('hidden');
      el.style.display = 'block';
    } else {
      el.classList.add('hidden');
      el.style.display = 'none';
    }
  });

  urduBlocks.forEach(el => {
    if (lang === 'urdu' || lang === 'all') {
      el.classList.remove('hidden');
      el.style.display = 'block';
    } else {
      el.classList.add('hidden');
      el.style.display = 'none';
    }
  });

  englishBlocks.forEach(el => {
    if (lang === 'english' || lang === 'all') {
      el.classList.remove('hidden');
      el.style.display = 'block';
    } else {
      el.classList.add('hidden');
      el.style.display = 'none';
    }
  });

  const labels = {
    'roman': 'Roman Urdu (Aasan Matlab) on',
    'urdu': 'Urdu translation on',
    'english': 'English translation on',
    'all': 'All translations on'
  };
  if (typeof showToast === 'function' && labels[lang]) {
    showToast(labels[lang]);
  }
}

// ==========================================================================
// FLOATING HASANAT (NEKI) WIDGET CONTROLLER
// Stays visible on the side of the screen as user recites Surah / Ayahs
// ==========================================================================
let hasanatBannerObserver = null;

// The floating box repeats the banner's number, so it stays hidden while the banner is
// visible and only appears once the banner has scrolled away (it then never covers the
// translation buttons right under the banner).
function watchHasanatBanner(widget) {
  if (hasanatBannerObserver) { hasanatBannerObserver.disconnect(); hasanatBannerObserver = null; }
  const banner = document.querySelector("#modalBody .hasanat-meter-banner");
  widget.classList.toggle("banner-visible", !!banner);
  if (!banner || typeof IntersectionObserver === "undefined") { widget.classList.remove("banner-visible"); return; }
  hasanatBannerObserver = new IntersectionObserver(entries => {
    entries.forEach(e => widget.classList.toggle("banner-visible", e.isIntersecting));
  }, { rootMargin: "0px 0px -120px 0px" });
  hasanatBannerObserver.observe(banner);
}

// Search result: show one translation at a time (remembered on this device).
// The result area is sometimes replaced by a one-off card (the Qul chooser, the greeting welcome).
// Keep a copy of its normal layout and put it back before showing a Dua again.
let resultCardTemplate = null;
function ensureResultCardStructure() {
  const content = document.getElementById("resultCardContent");
  if (!content) return;
  if (document.getElementById("resultTitle")) {
    if (!resultCardTemplate) resultCardTemplate = content.innerHTML;
    return;
  }
  if (!resultCardTemplate) return;
  content.innerHTML = resultCardTemplate;
  try { setResultLang(localStorage.getItem('sukun_result_lang') || 'roman'); } catch (e) {}
  if (typeof renderChatMessages === "function") renderChatMessages();
}

function setResultLang(lang) {
  if (!['roman', 'urdu', 'english'].includes(lang)) lang = 'roman';
  document.querySelectorAll('.translations-container[data-lang]').forEach(box => { box.dataset.lang = lang; });
  document.querySelectorAll('.result-lang-switch .hd-seg-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  try { localStorage.setItem('sukun_result_lang', lang); } catch (e) {}
}

function showFloatingHasanatWidget(recitedVal = 0) {
  let widget = document.getElementById("floatingHasanatWidget");
  if (!widget) {
    widget = document.createElement("div");
    widget.id = "floatingHasanatWidget";
    widget.className = "floating-hasanat-widget";
    widget.title = "Your Hasanat";
    widget.setAttribute("role", "status");
    widget.innerHTML = `
      <span class="floating-hasanat-icon"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg></span>
      <div class="floating-hasanat-text">
        <span class="floating-hasanat-label" id="floatingHasanatLabel">This Surah</span>
        <span class="floating-hasanat-val" id="floatingHasanatNumber">+0</span>
        <span class="floating-hasanat-total"><span id="floatingHasanatTotal">+0</span> total</span>
      </div>
    `;
    document.body.appendChild(widget);
  } else {
    widget.style.display = "flex";
  }
  setHasanatCount(document.getElementById("floatingHasanatNumber"), recitedVal, false);
  setHasanatCount(document.getElementById("floatingHasanatTotal"), loadReadingStore().total, false);
  const label = document.getElementById("floatingHasanatLabel");
  if (label) label.textContent = activeReading && activeReading.kind === "parah" ? "This Parah" : "This Surah";
  watchHasanatBanner(widget);
}

// Shows "+1,234" in an element; animate = a short count-up from the last value shown there.
function setHasanatCount(el, value, animate) {
  if (!el) return;
  const to = Math.max(0, Math.round(Number(value) || 0));
  const from = Number(el.dataset.val || 0);
  el.dataset.val = String(to);
  const show = v => { el.textContent = "+" + Math.round(v).toLocaleString(); };
  if (el._hasanatRaf) cancelAnimationFrame(el._hasanatRaf);
  const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!animate || from === to || reduce || typeof requestAnimationFrame !== "function") { show(to); return; }
  const t0 = performance.now(), dur = 650;
  const step = now => {
    const p = Math.min(1, (now - t0) / dur);
    show(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) el._hasanatRaf = requestAnimationFrame(step);
  };
  el._hasanatRaf = requestAnimationFrame(step);
}

function updateFloatingHasanat(recitedVal) {
  const total = loadReadingStore().total;
  setHasanatCount(document.getElementById("floatingHasanatNumber"), recitedVal, true);
  setHasanatCount(document.getElementById("floatingHasanatTotal"), total, true);
  setHasanatCount(document.getElementById("allTimeHasanatVal"), total, true);
  const widget = document.getElementById("floatingHasanatWidget");
  if (widget) {
    widget.classList.add("pulse-active");
    setTimeout(() => widget.classList.remove("pulse-active"), 400);
  }
}

// The reader's Hasanat banner also shows the lifetime total (added once per render).
function ensureBannerTotalStat() {
  const recited = document.getElementById("recitedHasanatVal");
  const stat = recited && recited.closest(".hasanat-meter-stat");
  if (!stat || document.getElementById("allTimeHasanatVal")) return;
  stat.insertAdjacentHTML("afterend", `
      <div class="hasanat-meter-stat hasanat-meter-total">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-moon"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Your total Hasanat</div>
          <div class="hasanat-meter-val" id="allTimeHasanatVal">+0</div>
          <div class="hasanat-meter-since">since ${escapeHtml(formatHasanatSince(hasanatSince()))}</div>
        </div>
      </div>`);
  setHasanatCount(document.getElementById("allTimeHasanatVal"), loadReadingStore().total, false);
}

function hideFloatingHasanatWidget() {
  const widget = document.getElementById("floatingHasanatWidget");
  if (widget) widget.style.display = "none";
  if (hasanatBannerObserver) { hasanatBannerObserver.disconnect(); hasanatBannerObserver = null; }
}

if (typeof window !== "undefined") {
  window.transliterateUrduToHinglish = transliterateUrduToHinglish;
  window.setReaderTranslationLang = setReaderTranslationLang;
  window.showFloatingHasanatWidget = showFloatingHasanatWidget;
  window.updateFloatingHasanat = updateFloatingHasanat;
  window.hideFloatingHasanatWidget = hideFloatingHasanatWidget;
  window.resetHasanat = resetHasanat;
  window.continueReading = continueReading;
  window.setResultLang = setResultLang;
  window.resetCurrentReading = resetCurrentReading;
}

// 5. INITIALIZATION & LIVE INPUT LISTENERS
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadSavedFromStorage();
  loadTasbihFromStorage();
  initFridayCheck();
  initDailyDua();
  renderTasbih();
  initLiveSearchListeners();

  // Close mobile drawer on outside click
  document.addEventListener("click", (e) => {
    const drawer = document.getElementById("mobileNavDrawer");
    const btn = document.getElementById("mobileMenuBtn");
    if (drawer && drawer.classList.contains("open")) {
      if (!drawer.contains(e.target) && !btn.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });
});

// Mobile Navigation Drawer Toggle Handlers
function toggleMobileMenu() {
  const drawer = document.getElementById("mobileNavDrawer");
  const btn = document.getElementById("mobileMenuBtn");
  if (!drawer || !btn) return;
  const isOpen = drawer.classList.toggle("open");
  btn.classList.toggle("active", isOpen);
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobileNavDrawer");
  const btn = document.getElementById("mobileMenuBtn");
  if (drawer) drawer.classList.remove("open");
  if (btn) btn.classList.remove("active");
}

// 0. THEME MANAGEMENT (Unified Soft Ice-Blue & Ocean Teal Sanctuary)
function initTheme() {
  document.body.classList.remove("light-theme");
  try { localStorage.removeItem("sukun_theme"); } catch (e) {}
}

function toggleTheme() {
  // Theme toggle retired in favor of permanent Ice-Blue & Ocean Teal palette
}

function updateThemeButtonUI() {
  // Theme toggle button retired
}

// Voice Recognition & Search Handlers (Web Speech API for Elder Accessibility)
let speechRecognizer = null;
let isRecordingVoice = false;

function toggleVoiceSearch() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const statusElem = document.getElementById("voiceStatusText");
  const micBtn = document.getElementById("voiceSearchBtn");
  const searchInput = document.getElementById("searchQuery");

  if (!SpeechRecognition) {
    if (statusElem) {
      statusElem.style.display = "block";
      statusElem.innerText = "Voice search is supported on Google Chrome, Microsoft Edge, and Android/Safari.";
      setTimeout(() => { if (statusElem) statusElem.style.display = "none"; }, 4000);
    } else {
      alert("Voice search is supported on Google Chrome, Microsoft Edge, and Android/Safari.");
    }
    return;
  }

  if (isRecordingVoice && speechRecognizer) {
    try { speechRecognizer.stop(); } catch (e) {}
    stopVoiceRecognition();
    return;
  }

  try {
    speechRecognizer = new SpeechRecognition();
    speechRecognizer.continuous = false;
    speechRecognizer.interimResults = true;
    speechRecognizer.lang = "hi-IN"; // Accurately captures Urdu, Hindi & English speech

    speechRecognizer.onstart = () => {
      isRecordingVoice = true;
      if (micBtn) {
        micBtn.classList.add("recording");
        micBtn.title = "Listening... Speak now (Tap to stop)";
      }
      if (statusElem) {
        statusElem.style.display = "block";
        statusElem.innerText = "Listening... Speak your Dua or Surah name now...";
      }
    };

    speechRecognizer.onresult = (event) => {
      let speechText = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        speechText += event.results[i][0].transcript;
      }
      const spoken = speechText.trim();
      if (spoken && searchInput) {
        searchInput.value = spoken;
      }
    };

    speechRecognizer.onerror = (event) => {
      stopVoiceRecognition();
      if (statusElem) {
        if (event.error === "not-allowed") {
          statusElem.innerText = "Please allow microphone access to use voice search.";
        } else {
          statusElem.innerText = "Voice input ended. You can also type in the search box.";
        }
        setTimeout(() => { if (statusElem) statusElem.style.display = "none"; }, 3500);
      }
    };

    speechRecognizer.onend = () => {
      stopVoiceRecognition();
      if (searchInput && searchInput.value.trim()) {
        const spokenVal = searchInput.value.trim();
        if (statusElem) {
          statusElem.innerText = `✓ Searching: "${spokenVal}"...`;
          setTimeout(() => { if (statusElem) statusElem.style.display = "none"; }, 2500);
        }
        executeSearch(spokenVal, true, true);
      } else {
        if (statusElem) statusElem.style.display = "none";
      }
    };

    speechRecognizer.start();
  } catch (err) {
    stopVoiceRecognition();
    if (statusElem) {
      statusElem.style.display = "block";
      statusElem.innerText = "Could not initialize microphone. Please try again.";
      setTimeout(() => { if (statusElem) statusElem.style.display = "none"; }, 3000);
    }
  }
}

function stopVoiceRecognition() {
  isRecordingVoice = false;
  const micBtn = document.getElementById("voiceSearchBtn");
  if (micBtn) {
    micBtn.classList.remove("recording");
    micBtn.title = "Voice Search (Tap to speak)";
  }
}

// One-tap example searches under the search box ("Try: Peace · Anxiety · ...").
function runSuggestedSearch(term) {
  const input = document.getElementById("searchQuery");
  if (input) input.value = term;
  executeSearch(term, true, true);
}

// Quick Navigation Search Focus (Scrolls directly to Search Hub from top bar)
function focusSearchInput() {
  const findSec = document.getElementById("find-solution");
  const input = document.getElementById("searchQuery");
  if (findSec) {
    findSec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (input) {
    setTimeout(() => {
      input.focus();
    }, 300);
  }
}

// Setup Live Real-Time Search Listeners
function initLiveSearchListeners() {
  const searchBox = document.getElementById("searchQuery");
  const mainSearchBtn = document.getElementById("mainSearchBtn");
  const mobileSearchBtn = document.getElementById("mobileMainSearchBtn");
  const voiceSearchBtn = document.getElementById("voiceSearchBtn");

  if (searchBox) {
    // Real-time live input listener (updates dynamically as user types)
    searchBox.addEventListener("input", (e) => {
      debounceSearch(e.target.value);
    });

    // Enter key support triggers deep search
    searchBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        executeSearch(e.target.value, true, true);
      }
    });
  }

  if (mainSearchBtn) {
    mainSearchBtn.addEventListener("click", () => {
      const q = searchBox ? searchBox.value : "";
      executeSearch(q, true, true);
    });
  }

  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener("click", () => {
      const q = searchBox ? searchBox.value : "";
      executeSearch(q, true, true);
    });
  }

  if (voiceSearchBtn) {
    voiceSearchBtn.addEventListener("click", () => {
      toggleVoiceSearch();
    });
  }
}

// Friday / Jummah Auto-Detection
function initFridayCheck() {
  const isFriday = new Date().getDay() === 5;
  const badge = document.getElementById("jummahBadge");
  if (badge) {
    badge.style.display = isFriday ? "inline-block" : "none";
  }
}

// Daily Dua Engine (Dynamic Live Rotation on Every Refresh)
function initDailyDua() {
  const lastId = sessionStorage.getItem("sukun_last_daily_id");
  let pool = DailyDuasPool.filter(d => d.id !== lastId);
  if (pool.length === 0) pool = DailyDuasPool;
  
  const picked = pool[Math.floor(Math.random() * pool.length)];
  currentDailyDua = picked;
  sessionStorage.setItem("sukun_last_daily_id", picked.id);
  renderDailyDua();
}

function rotateDailyDua() {
  const nextIdx = (DailyDuasPool.indexOf(currentDailyDua) + 1) % DailyDuasPool.length;
  currentDailyDua = DailyDuasPool[nextIdx];
  sessionStorage.setItem("sukun_last_daily_id", currentDailyDua.id);
  renderDailyDua();
  showToast("Shuffled to next Daily Sunnah Dua.");
}

function renderDailyDua() {
  const titleElem = document.getElementById("dailyDuaTitle");
  if (!titleElem) return;
  titleElem.innerText = currentDailyDua.title;
  const arabicElem = document.getElementById("dailyDuaArabic");
  if (arabicElem) arabicElem.innerText = currentDailyDua.arabic;
  const romanElem = document.getElementById("dailyDuaRoman");
  if (romanElem) romanElem.innerText = currentDailyDua.roman;
  const hinglishElem = document.getElementById("dailyDuaHinglish");
  if (hinglishElem) {
    hinglishElem.innerText = currentDailyDua.matlab || currentDailyDua.translationHinglish || transliterateUrduToHinglish(currentDailyDua.translationUrdu) || currentDailyDua.translationEnglish;
  }
  const urduElem = document.getElementById("dailyDuaUrdu");
  if (urduElem) urduElem.innerText = currentDailyDua.translationUrdu;
  const engElem = document.getElementById("dailyDuaEnglish");
  if (engElem) engElem.innerText = currentDailyDua.translationEnglish;
  const refElem = document.getElementById("dailyDuaRef");
  if (refElem) refElem.innerText = currentDailyDua.reference;
  const dailyPill = document.getElementById("dailyDuaPillText");
  if (dailyPill) dailyPill.textContent = sourceKindLabel(currentDailyDua.reference);
  updateDailyBookmarkUI();
}

// The badge next to a Dua's source says what kind of source it is: a Quran Ayah is never
// called a Hadith. A source naming a Hadith book is a Hadith; one naming a Surah or giving
// only an Ayah number is the Quran; anything else is just "Verified Source".
function sourceKindLabel(reference) {
  const r = String(reference || "");
  if (/^traditional|note:/i.test(r)) return "Verified Source";
  if (/\bweak\b|da'?if/i.test(r)) return "Weak Hadith (Da'if)";
  const hadith = /bukhari|muslim|tirmidhi|dawood|dawud|daud|nasa'?i|ibn majah|ahmad|muwatta|malik|hadith|riyad|adab al-mufrad|hisn|mishkat|bayhaqi|darimi|hakim|tabarani|ibn hibban/i.test(r);
  const quran = /surah|quran|qur'an/i.test(r) || (!hadith && /\b\d{1,3}:\d{1,3}\b/.test(r));
  if (quran && hadith) return "Quran & Hadith Reference";
  if (hadith) return "Authentic Hadith Reference";
  if (quran) return "Quran Reference";
  return "Verified Source";
}

// 6. SMART REACTIVE MULTI-TIER SEARCH ENGINE (Accurate Phrase & Natural Language)
let searchDebounceTimer = null;

function debounceSearch(val) {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    executeSearch(val, false);
  }, 180);
}

// Multi-Tier Natural Language Matcher
function findBestDuaMatch(queryText) {
  if (!queryText || !queryText.trim()) return null;

  // Stop-words and auxiliary particles that must never falsely score against Dua titles
  const stopWords = new Set([
    "se", "ki", "ke", "ko", "par", "me", "mein", "wali", "wala", "vale", "vali", 
    "dua", "duas", "batao", "bataiye", "chahiye", "kaise", "kare", "karna", "hona", "hoti", "hote", "hota",
    "hai", "hain", "hau", "ho", "gaya", "gayi", "gaye", "hua", "hui", "hue", "tha", "thi", "the",
    "raha", "rahi", "rahe", "diya", "diye", "liya", "liye", "kuch", "aur", "kya", "the", "a", "an", "for", "in", "of", "to", "and",
    "dekhne", "dekhna", "dekha", "dekh", "karne", "padhne", "padhna", "padhe", "sunne", "sunna", "bolne", "bolna", "jaane", "jaana", "aane", "aana"
  ]);

  const cleanQuery = queryText.toLowerCase().replace(/[^\w\s\u0600-\u06FF]/gi, ' ').replace(/\s+/g, ' ').trim();
  const queryTokens = cleanQuery.split(' ').filter(t => t.length >= 3 && !stopWords.has(t));

  // Combine MasterKnowledge with custom Duas from Admin
  let allDuas = [...MasterKnowledge];
  try {
    const custom = JSON.parse(localStorage.getItem("sukun_custom_duas") || "[]");
    if (Array.isArray(custom)) {
      allDuas = [...allDuas, ...custom];
    }
  } catch (e) {}

  let bestMatch = null;
  let highestScore = 0;

  allDuas.forEach(item => {
    let score = 0;

    // 1. TIER 1: HIGH-PRIORITY MULTI-WORD PHRASES MATCH (+150 PTS)
    if (Array.isArray(item.phrases)) {
      item.phrases.forEach(phrase => {
        const pLower = phrase.toLowerCase().trim();
        if (cleanQuery.includes(pLower)) {
          score += 150;
        }
      });
    }

    // 2. TIER 2: MEANINGFUL TOKEN MATCHING (Non-stop words)
    queryTokens.forEach(token => {
      // Direct Keyword match
      if (Array.isArray(item.keywords)) {
        item.keywords.forEach(kw => {
          const kwLower = kw.toLowerCase().trim();
          if (kwLower === token) {
            score += 35;
          } else if (kwLower.startsWith(token) && token.length >= 4) {
            score += 15;
          }
        });
      }

      // Whole-word matching for Title, Category, Roman (eliminates substring collision)
      const titleWords = (item.title || "").toLowerCase().split(/\W+/);
      if (titleWords.includes(token)) score += 30;

      const catWords = (item.category || "").toLowerCase().split(/\W+/);
      if (catWords.includes(token)) score += 20;

      const romanWords = (item.roman || "").toLowerCase().split(/\W+/);
      if (romanWords.includes(token)) score += 20;
    });

    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  });

  return { match: bestMatch, score: highestScore };
}

// 6.2 SUKUN BACKEND AI GATEWAY & SECURE DISPATCHER
let currentSearchToken = 0;
var SUKUN_WORKER_ENDPOINT = window.SUKUN_WORKER_ENDPOINT || "https://sukun-gateway.kaifofficial4.workers.dev";

function getAiOfflineFriendlyBanner() {
  return `
    <div style="background: rgba(8, 127, 140, 0.06); border: 1px solid rgba(8, 127, 140, 0.25); border-radius: 12px; padding: 16px 20px; margin: 16px 0; text-align: left;">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
        <span class="sk-audio-ico"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg></span>
        <h4 style="color: #087f8c; margin: 0; font-size: 0.96rem; font-weight: 600;">Spiritual Solace &amp; Guidance</h4>
      </div>
      <p style="color: #526b82; font-size: 0.88rem; line-height: 1.6; margin: 0 0 10px 0;">
        AI guidance is temporarily resting, but your spiritual sanctuary remains open. <strong>All 30 Parahs of the Quran, Verified Masnoon Duas, and Digital Tasbih</strong> are fully accessible.
      </p>
      <div style="font-size: 0.84rem; color: #0d5c75; font-weight: 500;">
        ✦ Below is the authentic scripture most relevant to your query:
      </div>
    </div>`;
}

const SYSTEM_INSTRUCTION_SCRIPTURE = `You are Sukun AI — an advanced, intelligent, scholarly, and dignified Islamic Spiritual AI Engine for 'SUKUN (سُكُون) — Sanctuary for the Soul'.
A seeker is asking for authentic spiritual guidance or supplications (Dua/Quranic Ayat/Sahih Hadith) for their life situation or emotional condition.

MANDATORY PROTOCOLS & STRICT CONSTRAINTS:
1. PROFESSIONAL, DIGNIFIED & SCHOLARLY AI TONE:
   - Speak as an intelligent, articulate, objective, and respectful Islamic AI Companion.
   - NEVER use informal pet names, romantic words, or familial terms.
   - STRICTLY FORBIDDEN TERMS: "bhai", "behan", "bhaijaan", "mere bhai", "meri behan", "pyare bhai", "pyari behan", "dost", "yaar", "meri jaan", "meri pyari rooh", "baby", "darling", "dear", "sweetheart", "saathi".
   - Address the situation with intellectual clarity, Islamic empathy, and dignified respect in Roman Urdu (or English if queried in English).
2. ABSOLUTE ZERO CHINESE & DEVANAGARI:
   - NEVER output Chinese characters (like 所谓, 的, etc.) or Hindi/Devanagari characters (like री, क, etc.) anywhere in any field.
3. PURE ARABIC:
   - The 'arabic' field must contain ONLY pure Arabic with complete Tashkeel (harakat). NEVER mix English letters (like 'uka') into Arabic.
4. PURE URDU:
   - The 'translationUrdu' field must contain ONLY pure Urdu text in Arabic script. NEVER mix English words or foreign characters.
5. NO BRAND MENTION:
   - NEVER mention Google, OpenAI, Claude, LLM, or bot. Speak as 'Sukun AI Companion'.
6. ALWAYS AUTHENTIC:
   - Provide genuine Quranic verses or Sahih Hadith (Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawood, Jami' at-Tirmidhi, Sunan an-Nasa'i, Sunan Ibn Majah).

Strictly return a JSON object with this exact schema:
{
  "id": "neural-${Date.now()}",
  "counsel": "Professional, intelligent, and comforting response in clear Roman Urdu (2-3 sentences). Directly explain the situation through Quranic and Prophetic wisdom, and introduce the Dua as the authentic remedy without using familial words like bhai, behan, or dost.",
  "title": "Descriptive Title in English (e.g. Divine Remedy for Severe Hardship & Anxiety)",
  "category": "Category Name (e.g. Solace & Relief / Peace of Mind)",
  "arabic": "Full Arabic text with accurate Tashkeel (harakat)",
  "roman": "Clear Roman transliteration / pronunciation",
  "translationUrdu": "Eloquent, pure Urdu translation in Nastaliq style",
  "translationEnglish": "Noble, dignified English translation",
  "reference": "Exact Book & Hadith Number or Surah:Ayat (e.g. Sahih al-Bukhari 6306 or Surah Al-Baqarah 2:155)",
  "waqia": "Brief authentic historical background or context of this supplication (2-3 sentences in English)",
  "lesson": "Deep spiritual counsel and practical Sunnah advice (2 sentences in English)"
}`;

// Strict Spiritual Sanitization Shield: Purges Flirting Pet Names, Chinese/Hindi, & Stray Characters
function sanitizeScriptureOutput(obj) {
  if (!obj) return obj;

  // 1. Sanitize Counsel: Purge any romantic, flirting, or familial terms
  if (obj.counsel) {
    let c = obj.counsel;
    const forbiddenPhrases = [
      /\bmeri\s+jaan\s*,\s*/gi, /\bmeri\s+pyari\s+rooh\s*,\s*/gi, /\bpyari\s+rooh\s*,\s*/gi,
      /\baye\s+meri\s+jaan\s*,\s*/gi, /\bo\s+meri\s+jaan\s*,\s*/gi, /\bmeri\s+jaaneman\s*,\s*/gi,
      /\bmere\s+mohtaram\s+bhai\s*\/?\s*behen\b\s*,\s*/gi, /\bmere\s+mohtaram\s+bhai\s*\/?\s*behan\b\s*,\s*/gi,
      /\bmere\s+pyare\s+bhai\b\s*,\s*/gi, /\bmere\s+pyare\s+dost\b\s*,\s*/gi, /\bmeri\s+pyari\s+behan\b\s*,\s*/gi,
      /\bmohtaram\s+bhai\b\s*,\s*/gi, /\bmohtaram\s+behan\b\s*,\s*/gi, /\bmohtaram\s+saathi\b\s*,\s*/gi,
      /\bmere\s+aziz\s+saathi\b\s*,\s*/gi, /\bmere\s+bhai\b\s*,\s*/gi, /\bmeri\s+behan\b\s*,\s*/gi,
      /\bmeri\s+jaan\b/gi, /\bmeri\s+pyari\s+rooh\b/gi, /\bpyari\s+rooh\b/gi,
      /\bmeri\s+jaaneman\b/gi, /\baye\s+meri\s+jaan\b/gi, /\bmere\s+pyare\s+jaan\b/gi,
      /\bmeri\s+mehboob\b/gi, /\bjaan-e-mann\b/gi, /\bo\s+meri\s+jaan\b/gi, /\bmeri\s+zindagi\b/gi,
      /\bmere\s+mohtaram\s+bhai\s*\/?\s*behen\b/gi, /\bmere\s+mohtaram\s+bhai\s*\/?\s*behan\b/gi,
      /\bmere\s+pyare\s+bhai\b/gi, /\bmere\s+pyare\s+dost\b/gi, /\bmeri\s+pyari\s+behan\b/gi,
      /\bmohtaram\s+bhai\b/gi, /\bmohtaram\s+behan\b/gi, /\bmohtaram\s+saathi\b/gi,
      /\bmere\s+bhai\b/gi, /\bmeri\s+behan\b/gi, /\bmeri\s+behen\b/gi, /\bbhaijaan\b/gi,
      /\bpyare\s+bhai\b/gi, /\bpyari\s+behan\b/gi, /\bpyare\s+dost\b/gi, /\baziz\s+saathi\b/gi
    ];
    forbiddenPhrases.forEach(rgx => {
      c = c.replace(rgx, "");
    });

    // Clean up any accidental double commas, spaces or leading punctuation
    c = c.replace(/,\s*,/g, ",");
    c = c.replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, ""); // Strip Chinese
    c = c.replace(/[\u0900-\u097f]/g, ""); // Strip Hindi
    c = c.replace(/^[,\s\-:]+/, "").trim();
    if (c.length > 0) {
      c = c.charAt(0).toUpperCase() + c.slice(1);
    }
    obj.counsel = c;
  }

  // 2. Sanitize Arabic: Pure Arabic script only, no stray English letters or foreign scripts
  if (obj.arabic) {
    let a = obj.arabic;
    // Strip English/Latin letters
    a = a.replace(/[a-zA-Z]/g, "");
    // Strip Chinese
    a = a.replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, "");
    // Strip Devanagari Hindi
    a = a.replace(/[\u0900-\u097f]/g, "");
    obj.arabic = a.replace(/\s+/g, " ").trim();
  }

  // 3. Sanitize Urdu: Pure Urdu script only, no Chinese, no Hindi, no stray Roman words
  if (obj.translationUrdu) {
    let u = obj.translationUrdu;
    // Strip Chinese
    u = u.replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, "");
    // Strip Devanagari Hindi
    u = u.replace(/[\u0900-\u097f]/g, "");
    // Strip English letters
    u = u.replace(/[a-zA-Z]+/g, "");
    obj.translationUrdu = u.replace(/\s+/g, " ").trim();
  }

  // 4. Sanitize English
  if (obj.translationEnglish) {
    obj.translationEnglish = obj.translationEnglish
      .replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, "")
      .replace(/[\u0900-\u097f]/g, "")
      .trim();
  }

  // 5. Auto-populate Roman Transliteration if missing
  if ((!obj.roman || !obj.roman.trim()) && obj.arabic) {
    obj.roman = transliterateArabic(obj.arabic);
  }

  return obj;
}

// Cloudflare Turnstile loads on first use (the search box, a Try chip or the mic), not with the
// page, so its script and challenge frame never delay the home page's first paint.
function sukunLoadTurnstile() {
  if (!window.__skTurnstile) {
    window.__skTurnstile = new Promise(res => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      s.async = true;
      s.onload = res; s.onerror = () => { window.__skTsGaveUp = true; res(); };
      document.head.appendChild(s);
    });
  }
  return window.__skTurnstile;
}
// Wait (up to maxMs) for the invisible widget to hand over a token.
// Waits only once per page: if no token came (blocked script, wrong host), later searches do not wait again.
function sukunTurnstileReady(maxMs) {
  // Only the first search waits; later ones go at once, as before (the next token is used if it has come).
  if (window._turnstileToken || window.__skTsGaveUp || window.__skTsHadToken) return Promise.resolve();
  sukunLoadTurnstile();
  return new Promise(res => {
    const t0 = Date.now();
    (function poll() {
      if (window._turnstileToken || window.__skTsGaveUp) return res();
      if (Date.now() - t0 > maxMs) { window.__skTsGaveUp = true; return res(); }
      setTimeout(poll, 150);
    })();
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const warm = () => sukunLoadTurnstile();
  ["searchQuery", "voiceSearchBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.addEventListener("focus", warm, { once: true }); el.addEventListener("pointerdown", warm, { once: true }); }
  });
  document.querySelectorAll(".suggestion-chip").forEach(el => el.addEventListener("pointerdown", warm, { once: true }));
});

// Global Turnstile callback handler for invisible mode
window._turnstileToken = "";
window.onTurnstileSuccess = function(token) {
  window._turnstileToken = token || "";
  if (token) window.__skTsHadToken = true;
};

// SUKUN Backend AI Gateway Dispatcher (Cloudflare Worker Only)
// Direct browser API calls to LLM providers are strictly forbidden.
async function fetchScriptureFromAI(queryText, contextData = {}) {
  if (!SUKUN_WORKER_ENDPOINT) {
    return null;
  }

  const cacheKey = "sukun_ai_cache_" + encodeURIComponent(queryText.trim().toLowerCase());
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch (e) {}

  try {
    let hasSession = false;
    try { hasSession = !!sessionStorage.getItem("sukun_session_token"); } catch (e) {}
    if (!hasSession) await sukunTurnstileReady(3000);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const headers = { "Content-Type": "application/json" };
    const sessionToken = sessionStorage.getItem("sukun_session_token");
    if (sessionToken) {
      headers["Authorization"] = `Bearer ${sessionToken}`;
    }

    let turnstileToken = "";
    if (typeof window.turnstile !== "undefined" && typeof window.turnstile.getResponse === "function") {
      try { turnstileToken = window.turnstile.getResponse() || ""; } catch (e) {}
    }
    if (!turnstileToken && window._turnstileToken) {
      turnstileToken = window._turnstileToken;
    }

    const payload = {
      message: queryText,
      turnstileToken: turnstileToken,
      context: contextData
    };

    if (turnstileToken) {
      headers["X-Turnstile-Token"] = turnstileToken;
    }

    const res = await fetch(`${SUKUN_WORKER_ENDPOINT}/api/chat`, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    // A Turnstile token is single-use: forget it and ask the widget for a fresh one.
    if (turnstileToken) {
      window._turnstileToken = "";
      if (typeof window.turnstile !== "undefined" && typeof window.turnstile.reset === "function") {
        try { window.turnstile.reset(); } catch (e) {}
      }
    }

    if (!res.ok) {
      console.warn("Worker AI Gateway status:", res.status);
      if (res.status === 403) {
        try { sessionStorage.removeItem("sukun_session_token"); } catch (e) {}
      }
      window._turnstileToken = "";
      if (typeof window.turnstile !== "undefined" && typeof window.turnstile.reset === "function") {
        try { window.turnstile.reset(); } catch (e) {}
      }
      return null;
    }

    const rawData = await res.json();
    if (rawData.sessionToken) {
      try { sessionStorage.setItem("sukun_session_token", rawData.sessionToken); } catch (e) {}
    }

    // A safety block, an empty reply or an error is "AI unavailable": the caller shows the normal
    // offline message and a verified local Dua. (An older Worker sent a fixed line for these.)
    if (typeof rawData.reply === "string") rawData.reply = rawData.reply.replace(/\[CRISIS_TRIGGERED\]/g, "").trim();
    const legacyFallback = /^Aap akele nahi hain\. Baraye meherbani foran helpline/.test(String(rawData.reply || ""));
    if (legacyFallback || rawData.blockReason || rawData.unavailable || (!rawData.reply && !rawData.arabic)) {
      return null;
    }

    // Live AI Counsel Reply from Gemini
    if (rawData.reply) {
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(rawData));
      } catch (e) {}
      return rawData;
    }

    const sanitized = sanitizeScriptureOutput(rawData);

    if (sanitized && sanitized.arabic && sanitized.reference) {
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(sanitized));
      } catch (e) {}
      return sanitized;
    }
    return null;
  } catch (err) {
    console.warn("Worker AI Gateway unreachable / offline:", err);
    return null;
  }
}

// Surah name detection helper for fast 1-tap navigation
// ---------- Surah search: all 114 names, common spellings, Urdu/Arabic names and numbers ----------
// Surahs bundled in surahs.js open from local data; every other Surah opens by its registry id.
const SURAH_BUNDLED_IDS = { 18: "surah-kahf", 36: "surah-yaseen", 55: "surah-rahman", 56: "surah-waqiah", 67: "surah-mulk" };

// Extra spellings people type, keyed by Surah number (added to the registry name).
const SURAH_EXTRA_NAMES = {
  1: ["fatiha", "fatihah", "alhamd", "alhamdu"], 2: ["baqara", "baqrah", "bakara"], 3: ["imran", "aleimran", "aal imran", "al imran"],
  4: ["nisa", "nissa"], 5: ["maida", "maidah"], 6: ["anam", "anaam"], 7: ["araf", "aaraf"], 9: ["tauba", "taubah", "tawba"],
  10: ["younus", "yoonus"], 12: ["yousuf", "yusuf", "yoosuf"], 13: ["raad", "rad"], 14: ["ibraheem"], 17: ["bani israel", "bani israil", "isra"],
  18: ["kahaf", "kehf", "kahf", "kehaf", "kahaff"], 19: ["mariam", "maryam"], 20: ["taha", "ta ha"], 21: ["ambiya", "anbiya"],
  23: ["muminun", "mominoon", "muminoon"], 24: ["noor"], 26: ["shuara"], 29: ["ankabut", "ankaboot"], 30: ["room"],
  31: ["luqman", "lukman"], 32: ["sajda", "sajdah", "alif lam meem sajda"], 33: ["ahzab"], 36: ["yaseen", "yasin", "yaasin", "yaaseen", "ya seen", "yasen", "yassin"],
  37: ["saffat"], 38: ["suad", "saad"], 39: ["zumar"], 40: ["ghafir", "momin", "mumin"], 41: ["fussilat", "ha meem sajda"],
  44: ["dukhan", "dukhaan"], 47: ["muhammad", "qital"], 48: ["fatah", "fath"], 49: ["hujurat"], 50: ["qaaf", "kaf"],
  51: ["zariyat", "dhariyat", "zariat"], 53: ["najam", "najm"], 54: ["qamar", "kamar"], 55: ["rahman", "rehman", "rahmaan", "rehmaan", "arrahman"],
  56: ["waqia", "waqiah", "waqiya", "waqiyah", "wakia", "waqea", "waqeah"], 57: ["hadeed"], 62: ["juma", "jumma", "jumuah", "jumah"],
  63: ["munafiqoon"], 67: ["mulk", "tabarak", "tabarakallazi", "tabarak allazi"], 68: ["qalam", "noon"], 69: ["haqqa", "haaqqa"],
  71: ["nooh"], 73: ["muzammil", "muzzamil", "muzzammil"], 74: ["mudassir", "muddassir", "mudaththir"], 75: ["qiyama", "qiyamah"],
  76: ["dahr", "insan"], 78: ["naba", "amma"], 79: ["naziat"], 80: ["abasa"], 81: ["takweer", "takwir"], 82: ["infitar"],
  83: ["mutaffifeen"], 84: ["inshiqaq"], 85: ["burooj"], 86: ["tariq"], 87: ["ala", "aala"], 88: ["ghashiya"], 90: ["balad"],
  91: ["shams"], 92: ["lail", "layl"], 93: ["duha", "zuha", "dhuha"], 94: ["inshirah", "alam nashrah", "sharh"], 95: ["teen", "tin"],
  96: ["alaq", "iqra"], 97: ["qadr", "qadar"], 98: ["bayyina"], 99: ["zilzal", "zalzala", "zilzaal"], 100: ["adiyat"],
  101: ["qaria", "qariah"], 102: ["takasur", "takathur"], 103: ["asr"], 104: ["humaza"], 105: ["feel", "fil"], 106: ["quraish", "quresh"],
  107: ["maun", "maaun"], 108: ["kausar", "kauser", "kawsar", "kawthar"], 109: ["kafiroon", "kafirun", "kafirune"], 110: ["nasr"],
  111: ["lahab", "masad", "tabbat"], 112: ["ikhlas", "ikhlaas", "qul huwallahu"], 113: ["falaq", "falak"], 114: ["naas", "nas"]
};

// Bare names that are also everyday words or prayer names: they open a Surah only with "Surah" in the query.
const SURAH_NEEDS_KEYWORD = new Set(["fajr", "asr", "duha", "zuha", "dhuha", "nur", "noor", "qadr", "qadar", "hajj", "jinn", "nasr", "fath", "fatah",
  "rum", "room", "saba", "shams", "qamar", "kamar", "layl", "lail", "insan", "tin", "teen", "fil", "feel", "ala", "aala", "noon", "kaf",
  "rad", "raad", "muhammad", "maryam", "mariam", "yusuf", "yousuf", "ibrahim", "ibraheem", "yunus", "younus", "hud", "nuh", "nooh",
  "luqman", "lukman", "momin", "mumin", "amma", "iqra", "naba", "balad", "sad", "saad", "taha", "tariq", "nisa", "imran", "insan"]);

// Latin spellings -> comparable keys. Several keys per name: with and without the article (Al-/An-/Ash- ...).
const SURAH_ARTICLE = /^(ash|adh|al|an|ar|as|at|ad|az)/;
function surahPhonetic(v) {
  return v.replace(/ee/g, "i").replace(/oo/g, "u").replace(/aa/g, "a").replace(/(.)\1/g, "$1").replace(/h$/, "");
}
function surahLatinKeys(text) {
  const base = String(text || "").toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/['’`ʿʾ]/g, "").replace(/-/g, " ").replace(/\s+/g, " ").trim();
  if (!base) return [];
  const keys = [base.replace(/ /g, "")];
  const spaced = base.match(/^(ash|adh|al|an|ar|as|at|ad|az) (.+)$/);
  if (spaced) keys.push(spaced[2].replace(/ /g, ""));
  const glued = keys[0].replace(SURAH_ARTICLE, "");
  if (glued !== keys[0] && glued.length >= 3) keys.push(glued);
  return [...new Set(keys.map(surahPhonetic).filter(k => k.length >= 2))];
}

function surahArabicKey(text) {
  return String(text || "")
    .replace(/[ً-ٰٟۖ-ۭـ]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ی").replace(/ي/g, "ی").replace(/ة/g, "ہ").replace(/ه/g, "ہ").replace(/ك/g, "ک")
    .replace(/\s+/g, "")
    .replace(/^ال/, "");
}

let surahNameIndexCache = null;
function buildSurahNameIndex() {
  if (surahNameIndexCache) return surahNameIndexCache;
  const allSurahs = (typeof getGlobalSurahs === "function") ? getGlobalSurahs() : (window.SukunAllSurahsIndex || []);
  const latin = new Map(), arabic = new Map(), byNumber = new Map();
  allSurahs.forEach(s => {
    byNumber.set(Number(s.number), s);
    [s.name, ...(SURAH_EXTRA_NAMES[s.number] || [])].forEach(n => surahLatinKeys(n).forEach(k => { if (!latin.has(k)) latin.set(k, s); }));
    const ak = surahArabicKey(s.arabic); if (ak) arabic.set(ak, s);
  });
  surahNameIndexCache = { latin, arabic, byNumber };
  return surahNameIndexCache;
}

function surahOpenId(s) {
  return SURAH_BUNDLED_IDS[s.number] || s.id || `surah-${s.number}`;
}

function detectSurahInQuery(q) {
  if (!q) return null;
  const raw = String(q).trim();
  const lower = raw.toLowerCase().replace(/[^a-z0-9؀-ۿ'’\s-]/g, " ").replace(/\s+/g, " ").trim();
  if (!lower) return null;

  if (/\b(ayat(ul|ul-|-ul-| al | ul )?\s*kurs[iy]|ayatulkursi|kursi|kursy)\b/.test(lower) || /آیۃ?\s*الکرسی|آية الكرسي|آیت الکرسی/.test(raw)) {
    return "ayatul-kursi";
  }

  const { latin, arabic, byNumber } = buildSurahNameIndex();
  // Every common way of writing "Surah": sureh, sura, surat, suratul, surah-e, soorah, sorah, sooreh, سورت …
  // "sure" counts only as the first word ("sure yaseen"), so the English word "sure" is not taken for it.
  const surahWord = /(^|\s)(suratul|surat-ul|surah-e|surah|surat|sureh|sura|soorah|soorat|soora|sooreh|sorah|surha|suraah|surahh)(?=\s|$)/g;
  const hasKeyword = /(^|\s)(suratul|surat-ul|surah-e|surah|surat|sureh|sura|soorah|soorat|soora|sooreh|sorah|surha|suraah|surahh)(?=\s|$)/.test(lower) || /^sure\s/.test(lower) || /سور[ۃةہهت]/.test(raw);
  const rest = lower
    .replace(surahWord, " ")
    .replace(/^sure\s/, " ")
    .replace(/سور[ۃةہهت]/g, " ")
    .replace(/\b(no|number|num|nr|padhna|padhni|parhna|parhni|read|open|sharif|shareef|recite|tilawat|ki|ka|ke|ko|the|please|pls|hai|he|karo|karna|karni|sunao|sunni|listen|audio|full|complete|puri|poori|mujhe|chahiye|dikhao)\b\.?/g, " ")
    .replace(/\s+/g, " ").trim();
  if (!rest) return null;

  // "surah 18", "18 surah", "surah no. 18"
  if (hasKeyword && /^\d{1,3}$/.test(rest)) {
    const s = byNumber.get(Number(rest));
    return s ? surahOpenId(s) : null;
  }

  // Arabic / Urdu script name: "سورۃ الکہف", "الملک"
  if (/[؀-ۿ]/.test(rest)) {
    const s = arabic.get(surahArabicKey(rest));
    if (s && (hasKeyword || rest.replace(/\s+/g, "").length >= 3)) return surahOpenId(s);
    return null;
  }

  const keys = surahLatinKeys(rest);
  const key = keys.find(k => latin.has(k));
  if (!key) return null;
  const s = latin.get(key);
  if (!hasKeyword) {
    // Without "Surah", accept only a short query that is exactly a Surah name and not an everyday word.
    if (rest.split(" ").length > 3) return null;
    const bare = rest.replace(/^(al|an|ar|as|at|ad|az|ash|adh)[\s-]+/, "").replace(/[\s'’-]/g, "");
    if (SURAH_NEEDS_KEYWORD.has(bare) || keys.some(k => SURAH_NEEDS_KEYWORD.has(k))) return null;
  }
  return surahOpenId(s);
}

// A local match must score at least this much (one exact keyword) to be shown as the answer.
const LOCAL_MATCH_MIN = 35;

// Pages that answer common searches better than a single Dua (e.g. "janaza", "zakat", "tahajjud").
const SEARCH_PAGES = [
  [/janaz|mayyat|mayit|kafan|ghusl e mayyat/, "janaza.html", "Janaza guide", "Ghusl, Kafan and the Janaza prayer"],
  [/zakat|zakaat|nisab/, "zakat.html", "Zakat", "Calculator with Nisab"],
  [/namaz|salah|salat|nama?z ka tarika|wudu|wuzu/, "namaz.html", "How to pray", "Wudu to Salam, step by step"],
  [/tahajjud|witr|qunoot|qunut|duha|chasht|ishraq|tarawee?h|nafl|eid ki namaz|eid prayer/, "nafl.html", "Nafl prayers", "Tahajjud, Duha, Tarawih, Eid"],
  [/hajj|umrah|umra|talbiyah|labbaik|arafah|arafat|ihram|tawaf/, "hajj.html", "Hajj & Umrah", "Step by step, day by day"],
  [/ramadan|ramzan|sehri|suhoor|iftar|roza|taraweeh/, "ramadan.html", "Ramadan", "Sehri, Iftar and timetable"],
  [/rajab|shaban|sha'ban|shab e barat|shab-e-barat|barat|muharram|ashura|eid|islamic (date|calendar|month)|hijri/, "calendar.html", "Islamic calendar", "Hijri dates and key days"],
  [/jum'?u?a|friday/, "jumuah.html", "Jumu'ah checklist", "Friday Sunnahs, week by week"],
  [/subah|morning|shaam|evening|azkar|adhkar|ayatul kursi|ayat ul kursi|darood|durood|darud/, "azkar.html", "Morning & evening Azkar", "Ayat-ul-Kursi, Darood and daily Azkar"],
  [/bachch|bachon|kids|children|kalima/, "kids.html", "Kids corner", "Letters, Kalimas, short Surahs"],
  [/qibla|kaaba direction/, "qibla.html", "Qibla", "Direction to Makkah"],
  [/prayer time|namaz ka waqt|namaz ke waqt|azan|adhan/, "prayer.html", "Prayer Times", "Next prayer countdown"]
];

// Is the local match good enough to show as the answer? A guide page answers a topic search
// ("namaz ka tarika", "janaza") better than a Dua matched by one loose word.
function hasConfidentMatch(query, localResult) {
  if (!localResult || !localResult.match || localResult.score < LOCAL_MATCH_MIN) return false;
  const pageTopic = SEARCH_PAGES.some(pg => pg[0].test(String(query || "").toLowerCase()));
  return !(pageTopic && localResult.score < 150);
}

// The closest verified Duas for a query (any shared word), best first.
function closestDuas(query, limit) {
  const words = String(query || "").toLowerCase().replace(/[^\w\s]/g, " ").split(/\s+/).filter(w => w.length >= 3);
  const out = [];
  words.forEach(w => {
    const r = findBestDuaMatch(w);
    if (r && r.match && r.score > 0 && !out.some(x => x.id === r.match.id)) out.push(r.match);
  });
  return out.slice(0, limit || 3);
}

function showDuaById(id) {
  const d = MasterKnowledge.find(x => x.id === id);
  if (!d) return;
  currentSearchResult = d;
  displaySearchResult(d, true);
}

function noMatchCardHtml(query) {
  const q = String(query || "").toLowerCase();
  const pages = SEARCH_PAGES.filter(p => p[0].test(q)).slice(0, 2);
  const duas = closestDuas(query, 3);
  const pageBtns = pages.map(p => `<a class="sk-welcome-btn" href="${p[1]}"><span><strong>${escapeHtml(p[2])}</strong><br><small>${escapeHtml(p[3])}</small></span></a>`).join("");
  const duaBtns = duas.map(d => `<button type="button" class="sk-welcome-btn" onclick="showDuaById('${escapeHtml(d.id)}')"><span>${escapeHtml(d.title)}</span></button>`).join("");
  const chips = `<button type="button" class="sk-welcome-btn" onclick="selectTopicPill('Peace')"><span>A Dua for peace</span></button>
      <a class="sk-welcome-btn" href="duas.html"><span>Duas for every occasion</span></a>`;
  return `<div class="sk-welcome sk-nomatch" data-nomatch>
    <p class="sk-welcome-title">${pages.length ? "Here is where Sukun covers" : "No exact match for"} &ldquo;${escapeHtml(query)}&rdquo;.</p>
    <p class="sk-welcome-hint" style="margin:-6px 0 14px">${pages.length ? "Open the guide below, or a verified Dua that may help:" : "Sukun shows a Dua only when it has a verified source for it. These may help:"}</p>
    <div class="sk-welcome-grid">${pageBtns}${duaBtns}${pages.length || duas.length ? "" : chips}</div>
    ${pages.length || duas.length ? `<p class="sk-welcome-hint">You can also browse <a href="duas.html">Duas for every occasion</a>.</p>` : ""}
  </div>`;
}

function showNoMatch(query, shouldScroll) {
  const box = document.getElementById("searchResultBox");
  const loader = document.getElementById("aiLoadingIndicator");
  const content = document.getElementById("resultCardContent");
  currentSearchResult = null;
  if (box) box.style.display = "block";
  if (loader) loader.style.display = "none";
  if (content) { content.style.display = "block"; content.innerHTML = noMatchCardHtml(query); }
  if (shouldScroll && box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ---------- "Char Qul" chooser: Al-Kafiroon, Al-Ikhlas, Al-Falaq, An-Nas
const QUL_SURAHS = [109, 112, 113, 114];
function isQulQuery(q) {
  const raw = String(q || "");
  const s = raw.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  if (/چار\s*قل|^\s*(سورۃ|سورہ|سورة)?\s*قل\s*$/.test(raw)) return true;
  if (!s) return false;
  return /^(surah |surat |sura )?(char |chaar |chaaro |charon |chaaron |4 |four )?(qul|kul|qulh|qull|quls)( sharif| shareef| surah| surahs| surtein| ki surah| ki surtein| ki surten)?$/.test(s) ||
    /\b(char|chaar|chaaro|chaaron|charon|4|four)\s*(qul|kul|quls)\b/.test(s);
}
function qulChooserHtml() {
  const index = (typeof SukunAllSurahsIndex !== "undefined" ? SukunAllSurahsIndex : (window.SukunAllSurahsIndex || []));
  const rows = QUL_SURAHS.map(n => {
    const s = index.find(x => x.number === n);
    if (!s) return "";
    return `<button type="button" class="qul-choice" onclick="openModal('${escapeHtml(surahOpenId(s))}')">
        <span class="qul-num">${n}</span><span class="qul-name">Surah ${escapeHtml(s.name)}</span>
        <span class="qul-ar" lang="ar" dir="rtl">${escapeHtml(s.arabicName || s.arabic || "")}</span></button>`;
  }).join("");
  return `<div class="qul-chooser"><p class="qul-title">The four Quls: which one would you like to read?</p><div class="qul-grid">${rows}</div></div>`;
}

// ---------- Greetings and small talk: answered here on the device, never sent to the AI ----------
// The whole message must be a greeting (anchored), so "hi, I feel low" still goes to the normal flow.
const GREETING_REGEX = /^(?:h+i+|h+e+y+|hel+o+|hl+o+|hiya|yo|sala+m|slm|aoa|(?:as+|a)?[\s-]*sala+m+[ou]?[\s-]*(?:[ao][\s-]*)?(?:a|o)?l[ae]i?kum(?:\s+wa?\s*rahmatul+ah[ie]?(?:\s+wa?\s*barakatuh?u?)?)?|wa?\s*(?:a|o)?l[ae]i?kum(?:\s+(?:as+)?sala+m)?|salam\s+alaikum|(?:aap\s+)?kaise\s+(?:ho|hain|hai|hu)|kya\s+haal(?:\s+hai|\s+chaal)?|how\s+are\s+you|how\s+r\s+u|good\s+(?:morning|afternoon|evening|night)|subah\s+bakhair|shab\s+bakhair|thanks?(?:\s+you)?(?:\s+so\s+much)?|thank\s+u|thx|ty|shukriya|shukria|jazak\s*allah(?:\s*khair(?:an)?)?|jzk|ok(?:ay)?|acha|achha|theek\s+hai|bye|khuda\s+hafiz|allah\s+hafiz)(?:\s+(?:sukun|bhai|ji|there|everyone|all|dost|friend|sir|madam))?[\s!.?,]*$/iu;
const GREETING_URDU_REGEX = /^(?:السلام\s*(?:علیکم|عليكم)|سلام|وعلیکم\s*السلام|شکریہ|جزاک\s*اللہ)[\s!.؟۔]*$/u;
function isGreeting(text) {
  const t = String(text || "").trim().replace(/[ً-ٟ]/g, "");
  if (!t || t.length > 60) return false;
  return GREETING_REGEX.test(t) || GREETING_URDU_REGEX.test(t);
}
function isThanks(text) { return /thank|thx|^ty\b|shukri|jaza?k|jzk|شکریہ|جزاک/i.test(String(text || "").trim()); }
function greetingReplyText(text) {
  if (isThanks(text)) return "Wa iyyakum. May Allah reward you with goodness. Is there anything else you would like to read today?";
  if (/sala|slm|aoa|alaikum|alaykum|lekum|لسلام|سلام/i.test(String(text || ""))) return "Wa Alaikum Assalam wa Rahmatullahi wa Barakatuh. Welcome to Sukun. What would you like to read today?";
  return "Assalamu Alaikum, welcome to Sukun. Tell me how you feel or what you are looking for, or start with one of these:";
}
function greetingCardHtml(text) {
  return `<div class="sk-welcome">
    <p class="sk-welcome-title">${escapeHtml(greetingReplyText(text))}</p>
    <div class="sk-welcome-grid">
      <button type="button" class="sk-welcome-btn" onclick="openQuranDrawer('surahs', true)"><svg class="ico" aria-hidden="true"><use href="#i-quran"/></svg><span>Read the Quran</span></button>
      <button type="button" class="sk-welcome-btn" onclick="selectTopicPill('Peace')"><svg class="ico" aria-hidden="true"><use href="#i-moon"/></svg><span>A Dua for peace</span></button>
      <a class="sk-welcome-btn" href="prayer.html"><svg class="ico" aria-hidden="true"><use href="#i-clock"/></svg><span>Prayer times</span></a>
      <a class="sk-welcome-btn" href="azkar.html"><svg class="ico" aria-hidden="true"><use href="#i-sun"/></svg><span>Morning &amp; evening Azkar</span></a>
    </div>
    <p class="sk-welcome-hint">You can also type a feeling, for example "anxiety", "travel" or "exams".</p>
  </div>`;
}

async function executeSearch(forcedQuery = null, shouldScroll = true, isExplicitSearch = false) {
  const inputElem = document.getElementById("searchQuery");
  const query = (forcedQuery !== null ? forcedQuery : (inputElem ? inputElem.value : "")).trim();
  const box = document.getElementById("searchResultBox");
  const loader = document.getElementById("aiLoadingIndicator");
  const content = document.getElementById("resultCardContent");

  // Every new search (even an empty one) makes any pending AI answer stale.
  const thisToken = ++currentSearchToken;

  if (!query) {
    if (box) box.style.display = "none";
    return;
  }

  // 0. "Char Qul" / "Surah Qul": four Surahs start with "Qul", so let the reader pick one
  if (isQulQuery(query)) {
    if (box) box.style.display = "block";
    if (loader) loader.style.display = "none";
    if (content) { content.style.display = "block"; content.innerHTML = qulChooserHtml(); }
    if (shouldScroll && box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  // 1. Instant Surah Detection (Directly opens full Surah Sanctuary for elders)
  // Only a deliberate search (Enter, Search button, voice) opens the reader; typing never does.
  const matchedSurah = isExplicitSearch ? detectSurahInQuery(query) : null;
  if (matchedSurah && typeof openModal === "function") {
    openModal(matchedSurah);
    if (box) box.style.display = "none";
    if (typeof showToast === "function") {
      showToast("Opening Surah Tilawat Sanctuary...");
    }
    return;
  }

  // 1.5 Greetings and small talk ("hi", "salam", "thanks"): a warm local welcome, no AI call
  if (isGreeting(query)) {
    if (box) box.style.display = "block";
    if (loader) loader.style.display = "none";
    if (content) { content.style.display = "block"; content.innerHTML = greetingCardHtml(query); }
    if (shouldScroll && box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  // 2. Cloudflare Worker AI Gateway trigger (only on a deliberate search, never while typing)
  const hasAi = Boolean(SUKUN_WORKER_ENDPOINT) && isExplicitSearch;

  const localResult = findBestDuaMatch(query);

  // If live typing and NOT explicit search, provide immediate local match without waiting
  if (!isExplicitSearch && localResult && localResult.match && localResult.score >= 100) {
    currentSearchResult = localResult.match;
    if (loader) loader.style.display = "none";
    if (content) content.style.display = "block";
    displaySearchResult(localResult.match, shouldScroll);
    return;
  }

  // A clear phrase match (e.g. "neend na aane ki dua") is answered with its own verified Dua and note;
  // the AI is not asked, so it can never swap in a different Dua or a different reason.
  const strongLocal = !!(localResult && localResult.match && localResult.score >= 150);
  if (strongLocal) {
    currentSearchResult = localResult.match;
    if (box) box.style.display = "block";
    if (loader) loader.style.display = "none";
    if (content) content.style.display = "block";
    displaySearchResult(localResult.match, shouldScroll);
    return;
  }

  // Nothing in the verified collection matches: say so, and never show an unrelated Dua.
  if (!hasConfidentMatch(query, localResult)) {
    if (isExplicitSearch) showNoMatch(query, shouldScroll);
    return;
  }

  // Deep AI invocation on explicit search (Enter, Mic, Search Button) or conversational query
  if (hasAi) {
    if (box) box.style.display = "block";
    if (loader) loader.style.display = "block";
    if (content) content.style.display = "none";
    if (shouldScroll && box) {
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    try {
      const baseDua = localResult.match;
      const contextPayload = {
        title: baseDua.title || "",
        arabic: baseDua.arabic || "",
        translation: baseDua.translationUrdu || "",
        references: [baseDua.reference || ""]
      };

      const aiDua = await fetchScriptureFromAI(query, contextPayload);
      if (thisToken !== currentSearchToken) return;

      // 2. If Gemini replied with personalized reflection, enrich the authentic Dua
      if (aiDua && aiDua.reply) {
        const enrichedDua = Object.assign({}, baseDua, {
          counsel: aiDua.reply
        });
        currentSearchResult = enrichedDua;
        if (loader) loader.style.display = "none";
        if (content) content.style.display = "block";
        displaySearchResult(enrichedDua, false);
        return;
      }

      if (aiDua && aiDua.arabic && aiDua.reference) {
        currentSearchResult = aiDua;
        if (loader) loader.style.display = "none";
        if (content) content.style.display = "block";
        displaySearchResult(aiDua, false);
        return;
      }
    } catch (err) {
      console.warn("Multi-AI Orchestrator fallback:", err);
    }
  }

  // 3. Fallback to best local match if AI offline
  if (thisToken !== currentSearchToken) return;
  if (loader) loader.style.display = "none";
  if (content) content.style.display = "block";

  currentSearchResult = localResult.match;
  displaySearchResult(localResult.match, shouldScroll);
}

function selectTopicPill(searchTerm) {
  const inputElem = document.getElementById("searchQuery");
  if (inputElem) inputElem.value = searchTerm;
  executeSearch(searchTerm, true, true);
}

// Conversational Spiritual Companion Engine (Intelligent, Dignified & Professional Islamic Guidance)
function generateConversationalCounsel(item, userQuery = "") {
  if (item.counsel && item.counsel.trim()) {
    return item.counsel;
  }

  // Objective, scholarly and dignified Islamic guidance (English)
  if (item.id === "dua-bura-khwab") {
    return "In Islamic tradition, when experiencing an unsettling dream, the Sunnah advises turning to the right side and seeking refuge in Allah. Recite this authentic Prophetic supplication for peace and spiritual protection:";
  }
  if (item.id === "dua-ishq-mohabbat") {
    return "Islamic teachings emphasize channeling emotions through modesty, chastity, and righteous marriage. For peace of heart and seeking a blessed spouse, this Prophetic supplication is prescribed:";
  }
  if (item.id === "dua-mushkil-aasan") {
    return "In times of hardship, the Quran and Sunnah guide believers toward patience and unwavering trust in Allah. To ease every difficulty, recite this authentic Prophetic supplication:";
  }
  if (item.id === "dua-ghabrahat") {
    return "In times of anxiety and distress, the supplication of Prophet Yunus (A.S) is a timeless remedy for bringing peace to the heart and easing hardships:";
  }
  if (item.id === "dua-family-peace") {
    return "For domestic harmony, affection, and mutual understanding within family relationships, recitation of this blessed verse from Surah Al-Furqan brings immense peace:";
  }
  if (item.id === "dua-beemari") {
    return "For pain, distress, or physical ailment, alongside proper medical care, turn with sincere devotion to this authentic Prophetic supplication for divine healing (Shifa):";
  }
  if (item.id === "dua-rizq") {
    return "For relief from financial hardship, anxiety over sustenance, and the burden of debt, seeking abundant forgiveness (Istighfar) alongside this authentic Prophetic supplication provides divine solace:";
  }

  const lesson = item.lesson || "Place your trust in Allah and take comfort in this authentic Prophetic supplication.";
  return `For your situation, authentic guidance and solace are found in the Quran and the Sunnah of the Prophet ﷺ: ${lesson}`;
}

function displaySearchResult(item, shouldScroll = true) {
  const box = document.getElementById("searchResultBox");
  if (!box) return;

  ensureResultCardStructure();
  // Sanitize all scripture outputs (purging any romantic terms, Chinese, Hindi, or stray letters)
  item = sanitizeScriptureOutput(item);

  box.style.display = "block";

  // Conversational AI Counsel Bubble (Live Dialogue with User)
  const counselElem = document.getElementById("resultCounselText");
  const counselBox = document.getElementById("aiCounselBox");
  const queryElem = document.getElementById("searchQuery");
  const userQuery = (queryElem ? queryElem.value : "").trim();
  const dialogueText = generateConversationalCounsel(item, userQuery);

  if (counselElem) counselElem.innerText = dialogueText;
  if (counselBox) counselBox.style.display = "block";

  // Conversational chat stream: a new search starts a fresh conversation, and a second
  // answer for the same search (quick local match, then the AI reply) replaces the first.
  const lastUser = [...chatConversationHistory].reverse().find(m => m.role === 'user');
  if (userQuery && (!lastUser || lastUser.text !== userQuery)) {
    chatConversationHistory = [{ role: 'user', text: userQuery, timestamp: Date.now() }];
  }
  const last = chatConversationHistory[chatConversationHistory.length - 1];
  const reply = { role: 'model', text: dialogueText, item, timestamp: Date.now() };
  if (last && last.role === 'model' && !(last.metadata && last.metadata.kind)) chatConversationHistory[chatConversationHistory.length - 1] = reply;
  else chatConversationHistory.push(reply);
  renderChatMessages();

  const scriptureCard = document.getElementById("scriptureCardWrapper");
  if (scriptureCard) scriptureCard.style.display = "block";

  const titleElem = document.getElementById("resultTitle");
  if (titleElem) titleElem.innerText = item.title;

  const arabicElem = document.getElementById("resultArabic");
  if (arabicElem) arabicElem.innerText = item.arabic;

  const romanElem = document.getElementById("resultRoman");
  if (romanElem) romanElem.innerText = item.roman;

  const hinglishElem = document.getElementById("resultHinglish");
  if (hinglishElem) {
    hinglishElem.innerText = item.matlab || item.translationHinglish || transliterateUrduToHinglish(item.translationUrdu) || item.translationEnglish;
  }

  const urduElem = document.getElementById("resultUrdu");
  if (urduElem) urduElem.innerText = item.translationUrdu;

  const engElem = document.getElementById("resultEnglish");
  if (engElem) engElem.innerText = item.translationEnglish;

  const refElem = document.getElementById("resultRef");
  if (refElem) refElem.innerText = item.reference;
  const resultPill = document.getElementById("resultPillText");
  if (resultPill) resultPill.textContent = sourceKindLabel(item.reference);

  updateResultBookmarkUI();

  if (shouldScroll) {
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// 7. AUDIO RECITATION (Web Speech API)
// Text is read only by a voice of its own language: Arabic by an Arabic voice, Urdu by an
// Urdu voice. When the device has no such voice the button is hidden (body.has-ar-voice /
// body.has-ur-voice), so nothing is ever read in an English voice.
function sukunVoiceFor(lang) {
  if (!("speechSynthesis" in window)) return null;
  const re = new RegExp("^" + lang + "([-_]|$)", "i");
  const voices = window.speechSynthesis.getVoices().filter(v => re.test(v.lang));
  return voices.find(v => v.localService) || voices[0] || null;
}

function updateVoiceFlags() {
  if (!document.body) return;
  document.body.classList.toggle("has-ar-voice", !!sukunVoiceFor("ar"));
  document.body.classList.toggle("has-ur-voice", !!sukunVoiceFor("ur"));
}

// Long text is spoken in short pieces: some browsers stop a single long utterance part-way.
function splitSpeechText(text) {
  const parts = String(text || "").replace(/\s+/g, " ").trim().split(/(?<=[.!?؟۔،,;:])\s+/);
  const out = [];
  parts.forEach(p => {
    while (p.length > 220) {
      let cut = p.lastIndexOf(" ", 220);
      if (cut < 80) cut = 220;
      out.push(p.slice(0, cut)); p = p.slice(cut).trim();
    }
    if (p) out.push(p);
  });
  return out;
}

const sukunSpeech = { btn: null, run: 0 };

function stopSpeaking() {
  sukunSpeech.run++;
  if (sukunSpeech.btn) sukunSpeech.btn.classList.remove("speaking");
  sukunSpeech.btn = null;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

// Returns false when there is no voice for the language. Pressing the same button again stops it.
function speakInVoice(text, lang, btn, onDone) {
  const voice = sukunVoiceFor(lang);
  if (!voice) return false;
  const again = btn && sukunSpeech.btn === btn;
  stopSpeaking();
  if (again) return true;
  const chunks = splitSpeechText(text);
  if (!chunks.length) return true;
  const run = sukunSpeech.run;
  sukunSpeech.btn = btn || null;
  if (btn) btn.classList.add("speaking");
  chunks.forEach((c, i) => {
    const u = new SpeechSynthesisUtterance(c);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = lang === "ar" ? 0.85 : 0.95;
    if (i === chunks.length - 1) {
      u.onend = () => {
        if (run !== sukunSpeech.run) return;
        if (btn) btn.classList.remove("speaking");
        sukunSpeech.btn = null;
        if (onDone) onDone();
      };
    }
    u.onerror = () => { if (run === sukunSpeech.run && btn) btn.classList.remove("speaking"); };
    window.speechSynthesis.speak(u);
  });
  return true;
}

if ("speechSynthesis" in window) {
  try { window.speechSynthesis.addEventListener("voiceschanged", updateVoiceFlags); } catch (e) {}
}
document.addEventListener("DOMContentLoaded", updateVoiceFlags);

function playDuaAudio(type) {
  let textToSpeak = "";
  let btnId = "";
  if (type === 'daily' && currentDailyDua) {
    textToSpeak = currentDailyDua.arabic;
    btnId = "dailyAudioBtn";
  } else if (type === 'result' && currentSearchResult) {
    textToSpeak = currentSearchResult.arabic;
    btnId = "resultAudioBtn";
  }
  if (!textToSpeak) return;
  if (!speakInVoice(textToSpeak, "ar", document.getElementById(btnId))) {
    showToast("Your device has no Arabic voice, so this Dua cannot be read aloud here.");
  }
}

// 8. CLIPBOARD COPY ENGINE
function copyDuaText(type) {
  let target = type === 'daily' ? currentDailyDua : currentSearchResult;
  if (!target) return;

  const formattedText = `SUKUN (سُكُون) — ${target.title}\n\n` +
    `Arabic:\n${target.arabic}\n\n` +
    `Pronunciation:\n${target.roman}\n\n` +
    `Urdu Translation:\n${target.translationUrdu}\n\n` +
    `English Translation:\n${target.translationEnglish}\n\n` +
    `Reference:\n${target.reference}`;

  sukunCopyText(formattedText, "Dua copied with its reference.");
}

// Copy with a fallback: the Clipboard API is blocked in some browsers and in-app views,
// so try the older copy command too, and always tell the reader what happened.
function sukunCopyText(text, okMessage) {
  const fallback = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  };
  const done = ok => showToast(ok ? okMessage : "Your browser blocked copying. Please select the text and copy it yourself.");
  if (!text) { done(false); return Promise.resolve(false); }
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => { done(true); return true; })
      .catch(() => { const ok = fallback(); done(ok); return ok; });
  }
  const ok = fallback();
  done(ok);
  return Promise.resolve(ok);
}

// 9. DIGITAL TASBIH ENGINE
function loadTasbihFromStorage() {
  try {
    const raw = localStorage.getItem("sukun_tasbih_data");
    if (raw) {
      const data = JSON.parse(raw);
      tasbihState.count = data.count || 0;
      tasbihState.target = data.target || 33;
      tasbihState.completedRounds = data.completedRounds || 0;
      const savedIndex = Math.floor(Number(data.dhikrIndex)) || 0;
      tasbihState.dhikrIndex = Math.max(0, Math.min(TasbihDhikrList.length - 1, savedIndex));
      tasbihState.soundEnabled = data.soundEnabled !== false;
      tasbihState.vibrateEnabled = data.vibrateEnabled !== false;
    }
  } catch (e) {}
}

function saveTasbihToStorage() {
  localStorage.setItem("sukun_tasbih_data", JSON.stringify(tasbihState));
}

function incrementTasbih() {
  tasbihState.count++;
  playBeadClickSound();

  if (tasbihState.vibrateEnabled && navigator.vibrate) {
    navigator.vibrate(25);
  }

  if (tasbihState.target > 0 && tasbihState.count >= tasbihState.target) {
    tasbihState.completedRounds++;
    tasbihState.count = 0;
    playCompletionChime();
    if (tasbihState.vibrateEnabled && navigator.vibrate) {
      navigator.vibrate([40, 60, 40]);
    }
    showToast(`Mabrook! Completed round #${tasbihState.completedRounds} of ${TasbihDhikrList[tasbihState.dhikrIndex].name}.`);
  }

  renderTasbih();
  saveTasbihToStorage();
}

function resetTasbih() {
  tasbihState.count = 0;
  tasbihState.completedRounds = 0;
  renderTasbih();
  saveTasbihToStorage();
  showToast("Tasbih counter reset.");
}

function setTasbihPreset(targetVal) {
  tasbihState.target = targetVal;
  tasbihState.count = 0;
  renderTasbih();
  saveTasbihToStorage();
}

function setCustomTarget() {
  const input = prompt("Enter custom Dhikr target (e.g. 40, 70, 313, 1000):", "33");
  const num = parseInt(input, 10);
  if (!isNaN(num) && num > 0) {
    setTasbihPreset(num);
  }
}

function changeDhikr(index) {
  tasbihState.dhikrIndex = parseInt(index, 10);
  tasbihState.target = TasbihDhikrList[tasbihState.dhikrIndex].defaultTarget;
  tasbihState.count = 0;
  renderTasbih();
  saveTasbihToStorage();
}

function toggleTasbihSound() {
  tasbihState.soundEnabled = !tasbihState.soundEnabled;
  const btn = document.getElementById("tasbihSoundBtn");
  if (btn) btn.innerText = tasbihState.soundEnabled ? "Sound: ON" : "Sound: OFF";
  saveTasbihToStorage();
}

function toggleTasbihVibrate() {
  tasbihState.vibrateEnabled = !tasbihState.vibrateEnabled;
  const btn = document.getElementById("tasbihVibrateBtn");
  if (btn) btn.innerText = tasbihState.vibrateEnabled ? "Vibrate: ON" : "Vibrate: OFF";
  saveTasbihToStorage();
}

function renderTasbih() {
  const currentDhikr = TasbihDhikrList[tasbihState.dhikrIndex];
  const countElem = document.getElementById("tasbihCount");
  const arabicElem = document.getElementById("tasbihArabic");
  const meaningElem = document.getElementById("tasbihMeaning");
  const metaElem = document.getElementById("tasbihMeta");
  const selectElem = document.getElementById("tasbihSelect");

  if (countElem) countElem.innerText = String(tasbihState.count).padStart(2, '0');
  if (arabicElem) arabicElem.innerText = currentDhikr.arabic;
  if (meaningElem) meaningElem.innerText = currentDhikr.meaning;
  if (selectElem) selectElem.value = tasbihState.dhikrIndex;

  if (metaElem) {
    const targetText = tasbihState.target > 0 ? `Target: ${tasbihState.target}` : `Target: Unlimited`;
    metaElem.innerText = `${targetText} • Completed: ${tasbihState.completedRounds} Rounds`;
  }

  [33, 100, 0].forEach(val => {
    const btn = document.getElementById(`preset-${val}`);
    if (btn) {
      if (tasbihState.target === val) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    }
  });
}

// 10. SAVED DUAS & BOOKMARKS
function loadSavedFromStorage() {
  try {
    const raw = localStorage.getItem("sukun_saved_list");
    savedDuas = raw ? JSON.parse(raw) : [];
  } catch (e) {
    savedDuas = [];
  }
  updateSavedBadge();
}

function updateSavedBadge() {
  const badge = document.getElementById("savedCounter");
  if (badge) badge.innerText = savedDuas.length + (typeof loadAyahBookmarks === "function" ? loadAyahBookmarks().length : 0);
}

function toggleSaveItem(item) {
  const idx = savedDuas.findIndex(d => d.id === item.id);
  if (idx >= 0) {
    savedDuas.splice(idx, 1);
    showToast("Dua removed from saved sanctuary.");
  } else {
    savedDuas.push(item);
    showToast("Dua saved to your sanctuary.");
  }
  localStorage.setItem("sukun_saved_list", JSON.stringify(savedDuas));
  updateSavedBadge();
  updateDailyBookmarkUI();
  updateResultBookmarkUI();
}

function toggleSaveDaily() {
  toggleSaveItem(currentDailyDua);
}

function toggleSaveResult() {
  if (currentSearchResult) {
    toggleSaveItem(currentSearchResult);
  }
}

// Keeps the bookmark icon and switches only the label, so the button does not change shape.
function setBookmarkButtonState(btn, isSaved) {
  btn.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-bookmark"/></svg>' +
    '<span class="btn-label">' + (isSaved ? "Saved" : "Bookmark") + '</span>';
  btn.classList.toggle("is-saved", isSaved);
  btn.setAttribute("aria-pressed", isSaved ? "true" : "false");
  btn.style.color = "";
}

function updateDailyBookmarkUI() {
  const btn = document.getElementById("dailySaveBtn");
  if (!btn) return;
  setBookmarkButtonState(btn, savedDuas.some(d => d.id === currentDailyDua.id));
}

function updateResultBookmarkUI() {
  const btn = document.getElementById("resultSaveBtn");
  if (!btn || !currentSearchResult) return;
  setBookmarkButtonState(btn, savedDuas.some(d => d.id === currentSearchResult.id));
}

// 11. MODAL CONTROLS & VIEWS
let currentModalContext = null;
let modalHistoryActive = false;

function pushModalHistoryState(ctx) {
  currentModalContext = ctx;
  if (!modalHistoryActive) {
    try {
      window.history.pushState({ sukunModalOpen: true, ctx: ctx }, '');
      modalHistoryActive = true;
    } catch (e) {}
  }
}

function updateModalBackButton(ctx) {
  const backBtn = document.getElementById("modalBackBtn");
  const backText = document.getElementById("modalBackBtnText");
  if (!backBtn) return;
  backBtn.style.display = "inline-flex";

  if (ctx === 'hadith') {
    if (backText) backText.textContent = "Back to Hadith Books";
    backBtn.title = "Back to Authentic Hadith Collections";
  } else if (ctx === 'surah') {
    if (backText) backText.textContent = "Back to 114 Surahs";
    backBtn.title = "Back to 114 Quranic Surahs";
  } else if (ctx === 'parah') {
    if (backText) backText.textContent = "Back to 30 Parahs";
    backBtn.title = "Back to 30 Holy Parahs (Juz)";
  } else if (ctx === 'saved') {
    if (backText) backText.textContent = "Back to Sanctuary";
    backBtn.title = "Close saved Duas";
  } else if (ctx === 'waqia') {
    if (backText) backText.textContent = "Back to Search Result";
    backBtn.title = "Back to Search Result";
  } else {
    if (backText) backText.textContent = "Back to Library";
    backBtn.title = "Back to Library Drawer";
  }
}

function navigateModalBack(fromPopState = false) {
  const ctx = currentModalContext;
  // Remember whether the modal pushed a history entry; this function handles that entry
  // itself, so closeModal() must not pop it as well.
  const hadHistory = modalHistoryActive;
  modalHistoryActive = false;
  closeModal();

  const drawerTab = ctx === 'hadith' ? 'hadith' : ctx === 'surah' ? 'surahs' : ctx === 'parah' ? 'parahs' : null;
  if (!fromPopState && hadHistory) {
    try {
      // Going back to the library: the modal's entry becomes the drawer's entry (no popstate,
      // which would close the drawer again). Otherwise pop the entry the modal pushed.
      if (drawerTab) window.history.replaceState({ sukunDrawerOpen: true, tab: drawerTab }, '');
      else window.history.back();
    } catch (e) {}
  }
  if (drawerTab) openQuranDrawer(drawerTab, drawerFocusOn);
}

function openModal(type) {
  const modal = document.getElementById("globalModal");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");
  // A Parah that was waiting to auto-play must not start inside another reader.
  parahPlayer.wantPlay = false;
  activeParahReader = null;

  if (type === 'waqia' && currentSearchResult) {
    currentModalContext = 'waqia';
    updateModalBackButton('waqia');
    pushModalHistoryState('waqia');
    title.innerText = (currentSearchResult.title || "") + " • Hadith Background & Story";
    body.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span style="font-size: 0.72rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-muted); display: block; margin-bottom: 8px;">Historical Background & Hadith Event:</span>
        <p style="color: var(--text-cream); font-size: 0.95rem; line-height: 1.85;">${escapeHtml(currentSearchResult.waqia || 'Authentic Prophetic tradition transmitted via Sahih narration.')}</p>
      </div>
      <div style="background: var(--bg-card-inner); padding: 18px 20px; border-left: 2px solid var(--gold-primary); margin-bottom: 22px;">
        <span style="font-size: 0.72rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-muted); display: block; margin-bottom: 6px;">Authentic Reference:</span>
        <strong style="color: var(--gold-bright); font-size: 0.95rem;">${escapeHtml(currentSearchResult.reference)}</strong>
      </div>
      <div>
        <span style="font-size: 0.72rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-muted); display: block; margin-bottom: 8px;">Spiritual Lesson:</span>
        <p style="color: var(--text-muted); font-size: 0.92rem; line-height: 1.75;">${escapeHtml(currentSearchResult.lesson || 'Strengthens your connection with Allah through conscious remembrance.')}</p>
      </div>
    `;
  } else if (type === 'saved') {
    currentModalContext = 'saved';
    updateModalBackButton('saved');
    pushModalHistoryState('saved');
    title.innerText = "Saved Duas & Ayahs";
    const ayahsHtml = savedAyahsHtml();
    if (savedDuas.length === 0) {
      body.innerHTML = ayahsHtml + `<p style="color: var(--text-muted); text-align: center; padding: ${ayahsHtml ? "24px" : "48px"} 0;">No Duas saved yet. Tap 'Bookmark' on any Dua, or 'Save' on any Ayah in the Quran reader, to keep it here.</p>`;
    } else {
      body.innerHTML = ayahsHtml + (ayahsHtml ? `<h3 class="saved-section-title">Saved Duas (${savedDuas.length})</h3>` : "") + savedDuas.map(d => `
        <div style="border-bottom: 1px solid var(--border-subtle); padding: 20px 0;">
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;">
            <h4 style="font-family: var(--font-serif); font-size: 1.2rem; color: var(--gold-bright);">${escapeHtml(d.title)}</h4>
            <button type="button" data-remove-saved-dua="${escapeHtml(d.id)}" style="background: none; border: none; color: #dc2626; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1.5px; cursor: pointer;">Remove</button>
          </div>
          <p style="font-family: var(--font-arabic); font-size: 1.6rem; color: #0d2c3f; text-align: right; direction: rtl; line-height: 2.2; margin-bottom: 10px;">${escapeHtml(d.arabic)}</p>
          <p style="color: var(--text-muted); font-size: 0.88rem; line-height: 1.6;">${escapeHtml(d.translationEnglish || d.roman)}</p>
          <div style="font-size: 0.72rem; color: var(--gold-muted); margin-top: 8px;">${escapeHtml(d.reference)}</div>
        </div>
      `).join('');
    }
  } else if (type.startsWith('surah-') || type === 'ayatul-kursi') {
    currentModalContext = 'surah';
    updateModalBackButton('surah');
    pushModalHistoryState('surah');
    const db = window.SukunQuranDatabase || (typeof SukunQuranDatabase !== 'undefined' ? SukunQuranDatabase : {});
    if (db[type]) {
      renderCompleteQuranSurah(type, title, body);
    } else {
      renderDynamicSurah(type, title, body);
    }
  } else if (type.startsWith('parah-') || type.startsWith('juz-')) {
    const num = parseInt(type.replace(/\D/g, ''), 10) || 1;
    openParahModal(num);
    return;
  } else if (type.startsWith('hadith-')) {
    const collId = type.replace('hadith-', '');
    openHadithModal(collId);
    return;
  } else if (type === 'contact') {
    currentModalContext = 'contact';
    updateModalBackButton('contact');
    pushModalHistoryState('contact');
    title.innerText = "Contact Sukun";
    body.innerHTML = `
      <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.7; margin-bottom: 20px;">
        Found a translation mistake, or want to suggest an authentic Dua or Hadith? Write it below.
        Pressing Send opens your email app with the message ready to send.
      </p>
      <div class="auth-input-group">
        <label class="auth-label" for="contactSubject">Topic</label>
        <select id="contactSubject" class="auth-input">
          <option>Suggest a Dua</option>
          <option>Translation correction</option>
          <option>Bug or problem on the site</option>
          <option>Other</option>
        </select>
      </div>
      <div class="auth-input-group">
        <label class="auth-label" for="contactMessage">Message</label>
        <textarea id="contactMessage" rows="5" class="auth-input" placeholder="Write your message..."></textarea>
      </div>
      <button onclick="submitContactForm()" class="primary-btn" style="width: 100%; margin-top: 10px;">Send</button>
    `;
  }

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("globalModal");
  if (modal) modal.style.display = "none";
  const modalContent = document.querySelector("#globalModal .modal-content");
  if (modalContent) modalContent.classList.remove("quran-reader-modal");
  // Stop audio if playing
  const audioElem = modal ? modal.querySelector("audio") : null;
  if (audioElem) audioElem.pause();
  if (parahPlayer.audio) stopParahPlayback();
  if (hifzPlayer.audio) stopHifz();
  parahPlayer.wantPlay = false;
  activeParahReader = null;
  stopAyahChain(); // also clears the sleep timer
  pauseDrawerAudio();
  clearHifzHide();
  if (currentAyahAudioObj) {
    currentAyahAudioObj.pause();
    currentAyahAudioObj = null;
  }
  // Word-by-word pronunciation audio keeps playing after the modal closes unless stopped here.
  if (wbwAudioObj) {
    wbwAudioObj.pause();
    wbwAudioObj = null;
  }
  document.querySelectorAll(".wbw-word.playing").forEach(el => el.classList.remove("playing"));
  stopSpeaking();
  hideFloatingHasanatWidget();
  endReadingSession();
  document.body.style.overflow = "auto";
  currentModalContext = null;
  // Closing with ✕ or Escape also removes the history entry the modal pushed.
  // (The Back button and popstate clear modalHistoryActive first, so they never pop twice.)
  if (modalHistoryActive) {
    modalHistoryActive = false;
    try { window.history.back(); } catch (e) {}
  }
}

// ================= 11. QURANIC TILAWAT SANCTUARY READER =================
let currentSessionHasanat = 0;

function renderCompleteQuranSurah(surahKey, titleElem, bodyElem) {
  const db = window.SukunQuranDatabase || (typeof SukunQuranDatabase !== 'undefined' ? SukunQuranDatabase : {});
  const surah = db[surahKey];

  const modalContent = document.querySelector("#globalModal .modal-content");
  if (modalContent) modalContent.classList.add("quran-reader-modal");

  if (!surah || !surah.ayahs) {
    renderDynamicSurah(surahKey, titleElem, bodyElem);
    return;
  }

  beginReadingSession("surah", surah.number, surahKey, `Surah ${surah.title}`);
  // An entry that holds only part of a Surah (Ayat-ul-Kursi = 2:255) starts at its own Ayah.
  const firstAyah = Number(surah.ayahs[0] && surah.ayahs[0].ayahNumber) || 1;
  const excerptFirstAyah = firstAyah > 1 ? firstAyah : 0;
  const totalHasanat = surah.ayahs.reduce((acc, a) => acc + (typeof calculateArabicHasanat === 'function' ? calculateArabicHasanat(a.arabic) : (a.arabic.length * 10)), 0);

  titleElem.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; width: 100%;">
      <span>${surah.title}</span>
      <span style="font-size: 0.76rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-bright); font-family: var(--font-sans); font-weight: 700; background: rgba(8, 127, 140, 0.12); padding: 4px 12px; border-radius: 999px; border: 1px solid var(--border-gold);">
        ${surah.revelation}${surahRevealedText(surah.number)}
      </span>
    </div>
  `;

  bodyElem.innerHTML = `
    <details class="sk-reader-about"><summary><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg><span>About this Surah</span><small>Hasanat and reward</small></summary>

    <div class="hasanat-meter-banner">
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Total Surah Hasanat (نیکیاں)</div>
          <div class="hasanat-meter-val" id="totalSurahHasanatVal">+${totalHasanat.toLocaleString()}</div>
        </div>
      </div>
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-hands"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Your Recited Hasanat</div>
          <div class="hasanat-meter-val" id="recitedHasanatVal" style="color: var(--gold-bright);">+0</div>
          <button type="button" id="readingResetBtn" class="reading-reset-btn" onclick="resetCurrentReading()" style="display: none;">↺ Start this Surah again</button>
        </div>
      </div>
      <div style="font-size: 0.72rem; color: var(--text-muted); max-width: 220px; line-height: 1.5;">
        ✦ Jami' at-Tirmidhi (2910): 10 Hasanat for every Arabic letter recited. Counts are an estimate; the true reward is with Allah.
      </div>
    </div>

    <!-- Hadith Virtues Callout -->
    <div style="background: rgba(8, 127, 140, 0.08); padding: 16px 20px; border-left: 3px solid var(--gold-bright); border-radius: 6px; margin-bottom: 22px;">
      <span style="font-size: 0.72rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-bright); font-weight: 700; display: block; margin-bottom: 6px;">
        ✦ Hadith Virtues & Prophetic Blessings:
      </span>
      <p style="color: var(--text-cream); font-size: 0.92rem; line-height: 1.75; margin: 0;">
        ${surah.hadithVirtue}
      </p>
    </div>

    </details>
    <!-- Audio Player Bar (Mishary Rashid Alafasy) -->
    <div class="surah-audio-bar">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="sk-audio-ico"><svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg></span>
        <div>
          <strong class="reciter-name" style="color: var(--gold-bright); font-size: 0.85rem; display: block;">${escapeHtml(getReciter().name)} Recitation</strong>
          <span style="color: var(--text-muted); font-size: 0.74rem;">Full Studio Tilawat Audio</span>
        </div>
      </div>
      <audio controls controlsList="nodownload" style="height: 38px; max-width: 340px; outline: none; border-radius: 20px;" data-surah-audio="${surah.number}"${excerptFirstAyah ? ` data-surah-ayah="${excerptFirstAyah}"` : ""} src="${excerptFirstAyah && surah.audioUrl ? escapeHtml(surah.audioUrl) : surahAudioUrl(surah.number)}"></audio>
      ${reciterSelectHtml()}
    </div>
    ${hifzBoxHtml(surah.number, surah.ayahs.length, firstAyah)}

    <!-- Mode Selector Tabs -->
    <div class="surah-tabs-bar">
      <button onclick="switchSurahView('study')" id="tabBtnStudy" class="tilawat-tab-btn active">Ayah by Ayah</button>
      <button onclick="switchSurahView('mushaf')" id="tabBtnMushaf" class="tilawat-tab-btn">Mushaf view</button>
      <span style="margin-left: auto; font-size: 0.78rem; color: var(--gold-muted); align-self: center;">Total Verses: <strong>${surah.ayahs.length}</strong></span>
    </div>

    <!-- Translation Language Selector Tabs -->
    <div class="reader-lang-bar">
      <span class="reader-lang-label">✦ Translation:</span>
      <div class="reader-lang-pills">
        <button onclick="setReaderTranslationLang('roman')" id="langBtn_roman" class="lang-pill ${activeReaderLang === 'roman' ? 'active' : ''}">
          Roman Urdu
        </button>
        <button onclick="setReaderTranslationLang('urdu')" id="langBtn_urdu" class="lang-pill ${activeReaderLang === 'urdu' ? 'active' : ''}">
          اردو (Urdu)
        </button>
        <button onclick="setReaderTranslationLang('english')" id="langBtn_english" class="lang-pill ${activeReaderLang === 'english' ? 'active' : ''}">
          English
        </button>
        <button onclick="setReaderTranslationLang('all')" id="langBtn_all" class="lang-pill ${activeReaderLang === 'all' ? 'active' : ''}">
          Show All
        </button>
        <button onclick="toggleWordByWord('chapter', ${surah.number}, ['surahStudyView', 'surahMushafView'])" id="wbwToggleBtn" class="lang-pill wbw-toggle-pill" title="Arabic word, Urdu meaning and word audio">
          Word by Word
        </button>
      </div>
    </div>

    <!-- Bismillah Calligraphy (Except Surah 9) -->
    ${surah.number !== 9 && surah.number !== 1 ? `
      <div class="bismillah-header" style="text-align: center; font-family: var(--font-arabic); font-size: 2.1rem; color: var(--gold-bright); margin: 15px 0 25px;">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </div>
    ` : ''}

    <div id="wbwView" class="wbw-view" style="display: none;"></div>

    <!-- View 1: Ayat-by-Ayat Study View (Default) -->
    <div id="surahStudyView">
      ${surah.ayahs.map(a => {
        const ayahHasanat = typeof calculateArabicHasanat === 'function' ? calculateArabicHasanat(a.arabic) : (a.arabic.length * 10);
        return `
        <div class="quran-ayah-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="ayah-badge" style="font-size: 0.85rem; font-weight: 700;">Ayah ${a.ayahNumber}</span>
              <span class="ayah-hasanat-badge">+${ayahHasanat.toLocaleString()} Hasanat</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <button onclick="playSingleAyahAudio(${surah.number}, ${a.ayahNumber}, ${ayahHasanat})" class="ayah-audio-play-btn" title="Listen to this Ayah">
                <svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg><span>Listen</span>
              </button>
              <button onclick="markAyahRead(${a.ayahNumber}, ${ayahHasanat})" id="readBtn_${a.ayahNumber}" class="ayah-audio-play-btn" title="Mark recited">
                <span>✓ Read</span>
              </button>
              <button onclick="copySingleAyah(${a.ayahNumber})" class="action-btn" style="padding: 4px 10px; font-size: 0.7rem;">Copy</button>
              <button onclick="shareAyahCard(this, ${surah.number}, ${a.ayahNumber})" class="action-btn ayah-share-btn" style="padding: 4px 10px; font-size: 0.7rem;">Share</button>
              ${ayahTafsirButtonHtml(surah.number, a.ayahNumber)}
              ${ayahSaveButtonHtml(surah.number, a.ayahNumber)}
            </div>
          </div>
          <p class="ayah-arabic-text" id="ayahText_${a.ayahNumber}">${a.ayahNumber === 1 ? stripLeadingBismillah(a.arabic, surah.number) : a.arabic}</p>
          <div class="ayah-roman-bar">
            <span class="ayah-roman-tag">Talaffuz (Pronunciation)</span>
            <p class="ayah-roman-text">${transliterateArabic(a.ayahNumber === 1 ? stripLeadingBismillah(a.arabic, surah.number) : a.arabic)}</p>
          </div>

          <!-- 1. Roman Urdu Matlab Block (Default) -->
          <div class="translation-block block-roman block-hinglish ${activeReaderLang === 'roman' || activeReaderLang === 'all' ? '' : 'hidden'}" style="${activeReaderLang === 'roman' || activeReaderLang === 'all' ? 'display:block;' : 'display:none;'}">
            <div class="hinglish-matlab-card roman-matlab-card">
              <span class="hinglish-matlab-tag roman-matlab-tag">Roman Urdu (Aasan Matlab):</span>
              <p class="hinglish-matlab-text roman-matlab-text">${a.hinglish || transliterateUrduToHinglish(a.urdu)}</p>
            </div>${a.urdu ? urduSayBtnHtml() : ''}
          </div>

          <!-- 2. Urdu Script Block -->
          <div class="translation-block block-urdu ${activeReaderLang === 'urdu' || activeReaderLang === 'all' ? '' : 'hidden'}" style="${activeReaderLang === 'urdu' || activeReaderLang === 'all' ? 'display:block;' : 'display:none;'}">
            <div class="ayah-urdu-text">${a.urdu}</div>${urduSayBtnHtml()}
          </div>

          <!-- 3. English Translation Block -->
          <div class="translation-block block-english ${activeReaderLang === 'english' || activeReaderLang === 'all' ? '' : 'hidden'}" style="${activeReaderLang === 'english' || activeReaderLang === 'all' ? 'display:block;' : 'display:none;'}">
            <div class="ayah-english-text">${a.english}</div>
          </div>
        </div>
      `;
      }).join('')}
    </div>

    <!-- View 2: Continuous Mushaf View -->
    <div id="surahMushafView" style="display: none;">
      <div class="mushaf-continuous-text">
        ${surah.ayahs.map(a => `
          <span>${a.arabic}</span>
          <span class="mushaf-ayah-num">۝${toArabicIndic(a.ayahNumber)}</span>
        `).join(' ')}
      </div>
    </div>
  `;

  showFloatingHasanatWidget(currentSessionHasanat);
  applySavedReadingState();
}

function switchSurahView(view) {
  const study = document.getElementById("surahStudyView");
  const mushaf = document.getElementById("surahMushafView");
  const tabStudy = document.getElementById("tabBtnStudy");
  const tabMushaf = document.getElementById("tabBtnMushaf");

  if (view === 'study') {
    if (study) study.style.display = "block";
    if (mushaf) mushaf.style.display = "none";
    if (tabStudy) tabStudy.classList.add("active");
    if (tabMushaf) tabMushaf.classList.remove("active");
  } else {
    if (study) study.style.display = "none";
    if (mushaf) mushaf.style.display = "block";
    if (tabStudy) tabStudy.classList.remove("active");
    if (tabMushaf) tabMushaf.classList.add("active");
  }
}

function toArabicIndic(num) {
  const arabicDigits = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  return num.toString().split('').map(d => arabicDigits[d] || d).join('');
}

// Share one Ayah through the shared hook (assets/js/share-stub.js): the text shown on the card.
function shareAyahCard(btn, surahNum, ayahNum) {
  const card = btn && btn.closest(".quran-ayah-card");
  if (!card || !window.SukunShare) return;
  const txt = sel => { const el = card.querySelector(sel); return el && el.offsetParent !== null ? el.textContent.trim() : ""; };
  const any = sel => { const el = card.querySelector(sel); return el ? el.textContent.trim() : ""; };
  const translation = txt(".ayah-english-text") || txt(".ayah-urdu-text") || any(".ayah-english-text");
  const s = (window.SukunAllSurahsIndex || []).find(x => x.number === Number(surahNum));
  const reference = `Surah ${s ? s.name : surahNum} ${surahNum}:${ayahNum}`;
  const base = location.origin + location.pathname.replace(/[^/]*$/, "");
  window.SukunShare.open({ type: "ayah", title: reference, arabic: any(".ayah-arabic-text"), translation, reference, url: `${base}#read=${surahNum}:${ayahNum}` });
}

// Home "Daily Masnoon Dua" Share.
function shareDailyDua() {
  const d = currentDailyDua;
  if (!d || !window.SukunShare) return;
  const reference = String(d.reference).replace(/\s*\[https?:[^\]]*\]/g, "").replace(/\s*\(https?:[^)]*\)/g, "").trim();
  window.SukunShare.open({ type: "dua", title: d.title, arabic: d.arabic, translation: d.translationEnglish, transliteration: d.roman, reference, url: location.origin + location.pathname + "#daily-dua" });
}

function copySingleAyah(num) {
  copySingleAyahText(num);
}

function removeSavedDua(id) {
  savedDuas = savedDuas.filter(d => String(d.id) !== String(id));
  localStorage.setItem("sukun_saved_list", JSON.stringify(savedDuas));
  updateSavedBadge();
  updateDailyBookmarkUI();
  updateResultBookmarkUI();
  openModal('saved');
}

// ================= SAVED AYAHS + NOTES =================
// Kept only on this device. Each entry: { id: "s:a", s, a, surah, arabic, en, ur, note, savedAt }.
const AYAH_BOOKMARKS_KEY = "sukun_ayah_bookmarks_v1";
const AYAH_NOTE_MAX = 1000;

function loadAyahBookmarks() {
  try {
    const list = JSON.parse(localStorage.getItem(AYAH_BOOKMARKS_KEY) || "[]");
    return Array.isArray(list) ? list.filter(b => b && b.id && b.s && b.a) : [];
  } catch (e) {
    return [];
  }
}

function saveAyahBookmarks(list) {
  try { localStorage.setItem(AYAH_BOOKMARKS_KEY, JSON.stringify(list)); } catch (e) {
    showToast("Your browser storage is full, so this could not be saved.");
  }
  updateSavedBadge();
}

function isAyahBookmarked(s, a) {
  const id = Number(s) + ":" + Number(a);
  return loadAyahBookmarks().some(b => b.id === id);
}

function setAyahSaveButton(btn, saved) {
  btn.classList.toggle("is-saved", saved);
  btn.setAttribute("aria-pressed", saved ? "true" : "false");
  btn.innerHTML = saved ? `<svg class="ico" aria-hidden="true"><use href="#i-bookmark"/></svg><span>Saved</span>` : `<svg class="ico" aria-hidden="true"><use href="#i-bookmark"/></svg><span>Save</span>`;
  btn.title = saved ? "Remove from Saved" : "Save this Ayah";
}

// The Save button shown on every Ayah card in the Surah and Parah readers.
function ayahSaveButtonHtml(s, a) {
  const saved = isAyahBookmarked(s, a);
  return `<button type="button" onclick="toggleAyahBookmark(${Number(s)}, ${Number(a)}, this)" class="action-btn ayah-save-btn${saved ? " is-saved" : ""}" data-ayah-id="${Number(s)}:${Number(a)}" aria-pressed="${saved}" title="${saved ? "Remove from Saved" : "Save this Ayah"}" style="padding: 4px 10px; font-size: 0.7rem;">${saved ? `<svg class="ico" aria-hidden="true"><use href="#i-bookmark"/></svg><span>Saved</span>` : `<svg class="ico" aria-hidden="true"><use href="#i-bookmark"/></svg><span>Save</span>`}</button>`;
}

function ayahTafsirButtonHtml(s, a) {
  return `<button type="button" onclick="openAyahTafsir(${Number(s)}, ${Number(a)})" class="action-btn ayah-tafsir-btn" data-tafsir-ayah="${Number(s)}:${Number(a)}" title="Read Tafsir Ibn Kathir for this Ayah" style="padding: 4px 10px; font-size: 0.7rem;">Tafsir</button>`;
}

let _tafsirLoadPromise = null;
async function openAyahTafsir(surahNum, ayahNum) {
  if (!window.SukunTafsir) {
    if (!_tafsirLoadPromise) {
      _tafsirLoadPromise = new Promise((resolve, reject) => {
        if (!document.getElementById("skTafsirCss")) {
          const link = document.createElement("link");
          link.id = "skTafsirCss";
          link.rel = "stylesheet";
          link.href = "assets/css/tafsir.css?v=1";
          document.head.appendChild(link);
        }
        const s = document.createElement("script");
        s.src = "assets/js/tafsir.js?v=1";
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => {
          _tafsirLoadPromise = null;
          reject(new Error("Could not load Tafsir viewer."));
        };
        document.head.appendChild(s);
      });
    }
    try {
      await _tafsirLoadPromise;
    } catch (e) {
      if (typeof showToast === "function") showToast("Could not load Tafsir right now. Please try again.");
      return;
    }
  }
  if (window.SukunTafsir && typeof window.SukunTafsir.open === "function") {
    window.SukunTafsir.open(surahNum, ayahNum);
  }
}

function toggleAyahBookmark(s, a, btn) {
  s = Number(s); a = Number(a);
  const id = s + ":" + a;
  const list = loadAyahBookmarks();
  const idx = list.findIndex(b => b.id === id);
  if (idx >= 0) {
    if (list[idx].note && !confirm("Remove this Ayah from Saved? Your note on it will be deleted too.")) return;
    list.splice(idx, 1);
    showToast("Ayah removed from Saved.");
  } else {
    const card = btn && btn.closest ? btn.closest(".quran-ayah-card") : null;
    const text = sel => {
      const el = card && card.querySelector(sel);
      return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    };
    const info = (typeof buildSurahNameIndex === "function") ? buildSurahNameIndex().byNumber.get(s) : null;
    list.unshift({
      id, s, a, surah: info ? info.name : "Surah " + s,
      arabic: text(".ayah-arabic-text"), en: text(".ayah-english-text"), ur: text(".ayah-urdu-text"),
      note: "", savedAt: Date.now()
    });
    showToast("Ayah saved. You can add a note under Saved.");
  }
  saveAyahBookmarks(list);
  document.querySelectorAll(`.ayah-save-btn[data-ayah-id="${id}"]`).forEach(b => setAyahSaveButton(b, idx < 0));
}

let ayahNoteTimer = null;
function updateAyahNote(id, value) {
  clearTimeout(ayahNoteTimer);
  ayahNoteTimer = setTimeout(() => {
    const list = loadAyahBookmarks();
    const item = list.find(b => b.id === id);
    if (!item) return;
    item.note = String(value || "").slice(0, AYAH_NOTE_MAX);
    saveAyahBookmarks(list);
    const st = document.querySelector(`.saved-ayah[data-id="${id}"] .saved-ayah-status`);
    if (st) st.textContent = "Note saved on this device";
  }, 400);
}

function removeAyahBookmark(id) {
  const list = loadAyahBookmarks();
  const item = list.find(b => String(b.id) === String(id));
  if (!item) return;
  if (item.note && !confirm("Remove this Ayah from Saved? Your note on it will be deleted too.")) return;
  saveAyahBookmarks(list.filter(b => b !== item));
  openModal('saved');
}

// Open the Surah reader and scroll to the saved Ayah.
function openSavedAyah(s, a) {
  const info = (typeof buildSurahNameIndex === "function") ? buildSurahNameIndex().byNumber.get(Number(s)) : null;
  if (!info) { showToast("This Surah could not be opened."); return; }
  pendingResume = { id: "surah:" + Number(s), key: String(Number(a)) };
  openModal(surahOpenId(info));
}

function savedAyahsHtml() {
  const list = loadAyahBookmarks();
  if (!list.length) return "";
  return `<h3 class="saved-section-title">Saved Ayahs (${list.length})</h3>` + list.map(b => {
    const meaning = b.en || b.ur || "";
    const isUrdu = !b.en && !!b.ur;
    return `<div class="saved-ayah" data-id="${escapeHtml(b.id)}">
  <div class="saved-ayah-head">
    <h4>${escapeHtml(b.surah)} · Ayah ${Number(b.a)}</h4>
    <div class="saved-ayah-actions">
      <button type="button" class="action-btn" onclick="openSavedAyah(${Number(b.s)}, ${Number(b.a)})">Open</button>
      <button type="button" class="saved-remove" data-remove-ayah-bookmark="${escapeHtml(b.id)}">Remove</button>
    </div>
  </div>
  ${b.arabic ? `<p class="saved-ayah-ar" lang="ar" dir="rtl">${escapeHtml(b.arabic)}</p>` : ""}
  ${meaning ? `<p class="saved-ayah-tr"${isUrdu ? ' lang="ur" dir="rtl"' : ""}>${escapeHtml(meaning)}</p>` : ""}
  <label class="saved-ayah-note-label" for="note_${escapeHtml(b.id.replace(":", "_"))}">My note</label>
  <textarea class="saved-ayah-note" id="note_${escapeHtml(b.id.replace(":", "_"))}" maxlength="${AYAH_NOTE_MAX}" rows="2" placeholder="Write a reflection or reminder for yourself…" oninput="updateAyahNote(this.closest('.saved-ayah').dataset.id, this.value)">${escapeHtml(b.note || "")}</textarea>
  <span class="saved-ayah-status" aria-live="polite"></span>
</div>`;
  }).join("");
}

// The site is static and has no mail server, so the form hands the message to the
// visitor's own email app instead of pretending it was sent.
const SUKUN_CONTACT_EMAIL = "kaifofficial4@gmail.com";

function submitContactForm() {
  const subjectElem = document.getElementById("contactSubject");
  const msgElem = document.getElementById("contactMessage");
  const msg = msgElem ? msgElem.value.trim() : "";
  if (!msg) {
    showToast("Please write a message first.");
    if (msgElem) msgElem.focus();
    return;
  }
  const subject = "Sukun: " + (subjectElem ? subjectElem.value : "Feedback");
  window.location.href = "mailto:" + SUKUN_CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(msg);
  closeModal();
  showToast("Opening your email app. Please press Send there.");
}

// 13. TOAST NOTIFICATION UTILITY
function showToast(message) {
  const existing = document.getElementById("sukunToast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "sukunToast";
  toast.className = "toast-msg";
  toast.innerHTML = `<span style="color: var(--gold-bright);">✦</span> <span>${message}</span>`;
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 3200);
}

// ==========================================================================
// 14. LIVE HASANAT (NEKI) TRACKER & AYAH-BY-AYAH AUDIO CONTROLLERS
// (Jami' at-Tirmidhi 2910: 10 Hasanat per Arabic letter)
// ==========================================================================
// num: the element key used in readBtn_/ayahText_ ids (numberInSurah in the Surah reader,
// global ayah number in the Parah reader). label: optional text for the toast, e.g. "Al-Baqarah 2:142".
// ==========================================================================
// READING PROGRESS (saved on this device only, in localStorage)
// Remembers, per Parah / Surah: which Ayahs were marked recited, the last Ayah on
// screen, and the Hasanat earned. Also keeps a running total and a per-day total.
// Nothing is sent to any server.
// ==========================================================================
const READING_STORE_KEY = "sukun_reading_v1";
const READING_DAYS_KEPT = 60;
let activeReading = null;      // { id: "parah:4", kind, num, open, title, trackAfter }
let pendingResume = null;      // { id, key } — scroll here once the reader has rendered
let readingObserver = null;
let readingSaveTimer = null;

function loadReadingStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(READING_STORE_KEY) || "null");
    if (raw && raw.contexts && typeof raw.contexts === "object") {
      raw.days = raw.days || {};
      raw.total = Number(raw.total) || 0;
      if (raw.since && !/^\d{4}-\d{2}-\d{2}$/.test(raw.since)) raw.since = null;
      return raw;
    }
  } catch (e) {}
  return { contexts: {}, last: null, total: 0, days: {}, since: null };
}

// The day counting started ("since"). Older saves have no date: use the earliest saved
// reading day or Surah/Parah visit, which is the best we know.
function hasanatSince(store) {
  store = store || loadReadingStore();
  if (store.since) return store.since;
  if (!store.total) return null;
  const candidates = Object.keys(store.days || {}).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k));
  Object.values(store.contexts || {}).forEach(c => {
    if (c && c.updatedAt) {
      const d = new Date(c.updatedAt);
      candidates.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"));
    }
  });
  candidates.sort();
  return candidates[0] || readingTodayKey();
}

function formatHasanatSince(key) {
  if (!key) return "today";
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// Reset only the Hasanat count: total, per-day totals and the start date. The ✓ Recited
// marks are cleared too, so those Ayahs can be counted again; the place you stopped,
// saved Ayahs, saved Duas and the Khatam plan are not touched.
function resetHasanat() {
  if (!confirm("Reset your total Hasanat count? This can't be undone.\n\nYour ✓ Recited marks are cleared so Ayahs can be counted again. Your reading place, saved Ayahs and Khatam plan stay.")) return false;
  const store = loadReadingStore();
  store.total = 0;
  store.days = {};
  store.since = null;
  Object.values(store.contexts || {}).forEach(c => { if (c) c.recited = {}; });
  saveReadingStore(store);
  currentSessionHasanat = 0;
  renderContinueReadingCard();
  showToast("Your Hasanat count starts again from today.");
  return true;
}

function saveReadingStore(store) {
  try {
    const days = Object.keys(store.days).sort();
    while (days.length > READING_DAYS_KEPT) delete store.days[days.shift()];
    localStorage.setItem(READING_STORE_KEY, JSON.stringify(store));
  } catch (e) {}
}

function readingTodayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function sumRecitedHasanat(ctx) {
  return Object.values((ctx && ctx.recited) || {}).reduce((sum, v) => sum + (Number(v) || 0), 0);
}

// Called by each reader when it opens. kind: "parah" | "surah"; open: what reopens it
// (Juz number for openParahModal, Surah key for openModal).
function beginReadingSession(kind, num, open, title) {
  stopReadingObserver();
  // A new reader opens: stop whatever the previous one was playing.
  stopAyahChain();
  if (hifzPlayer.audio) stopHifz();
  if (parahPlayer.playing) stopParahPlayback();
  clearHifzHide();
  activeReading = { id: kind + ":" + num, kind, num, open, title, trackAfter: Date.now() + 1500 };
  const store = loadReadingStore();
  const ctx = store.contexts[activeReading.id] || (store.contexts[activeReading.id] = { recited: {} });
  // Ayat-ul-Kursi shares the "surah:2" record (Ayah 255 of Al-Baqarah); it must not turn
  // that record's "Continue reading" link into Ayat-ul-Kursi.
  if (open === "ayatul-kursi" && ctx.open && ctx.open !== open) Object.assign(ctx, { kind, num, updatedAt: Date.now() });
  else Object.assign(ctx, { kind, num, open, title, updatedAt: Date.now() });
  // "Continue reading" moves to this Surah/Parah only once an Ayah is actually read or scrolled to.
  saveReadingStore(store);
  currentSessionHasanat = sumRecitedHasanat(ctx);
}

function setReadButtonRecited(btn) {
  btn.dataset.recited = "1";
  btn.innerHTML = "<span>✓ Recited</span>";
  btn.style.background = "var(--gold-bright)";
  btn.style.color = "#ffffff";
}

// After a reader renders (or renders another batch): restore ✓ Recited marks, the
// Hasanat count, the saved position, and start tracking the Ayah on screen.
function applySavedReadingState() {
  if (!activeReading) return;
  const ctx = loadReadingStore().contexts[activeReading.id];
  if (!ctx) return;
  Object.keys(ctx.recited || {}).forEach(key => {
    const btn = document.getElementById("readBtn_" + key);
    if (btn && btn.dataset.recited !== "1") setReadButtonRecited(btn);
  });
  currentSessionHasanat = sumRecitedHasanat(ctx);
  ensureBannerTotalStat();
  setHasanatCount(document.getElementById("recitedHasanatVal"), currentSessionHasanat, false);
  setHasanatCount(document.getElementById("allTimeHasanatVal"), loadReadingStore().total, false);
  const pillLabel = document.getElementById("floatingHasanatLabel");
  if (pillLabel) pillLabel.textContent = activeReading.kind === "parah" ? "This Parah" : "This Surah";
  setHasanatCount(document.getElementById("floatingHasanatNumber"), currentSessionHasanat, false);
  setHasanatCount(document.getElementById("floatingHasanatTotal"), loadReadingStore().total, false);
  updateReadingResetButton(ctx);

  if (pendingResume && pendingResume.id === activeReading.id) {
    const target = document.getElementById("readBtn_" + pendingResume.key);
    if (target) {
      const card = target.closest(".quran-ayah-card") || target;
      pendingResume = null;
      setTimeout(() => {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        card.classList.add("resume-highlight");
        setTimeout(() => card.classList.remove("resume-highlight"), 2600);
        activeReading && (activeReading.trackAfter = Date.now() + 1500);
      }, 150);
    } else if (activeReading.kind === "parah" && activeParahReader && activeParahReader.data &&
               activeParahReader.rendered < activeParahReader.data.arabic.length) {
      renderNextParahBatch(); // the saved Ayah is further down: render the next batch, which calls us again
      return;
    } else {
      pendingResume = null;
    }
  }
  observeVisibleAyahs();
}

function observeVisibleAyahs() {
  if (typeof IntersectionObserver === "undefined" || !activeReading) return;
  if (!readingObserver) {
    readingObserver = new IntersectionObserver(entries => {
      if (!activeReading || Date.now() < activeReading.trackAfter) return;
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const card = visible[0].target;
      const btn = card.querySelector('[id^="readBtn_"]');
      if (!btn) return;
      const badge = card.querySelector(".ayah-badge");
      rememberReadingPosition(btn.id.slice("readBtn_".length), badge ? badge.textContent.trim() : "");
    }, { rootMargin: "-20% 0px -55% 0px" });
  }
  document.querySelectorAll("#modalBody .quran-ayah-card").forEach(card => {
    if (!card.dataset.progressObserved) {
      card.dataset.progressObserved = "1";
      readingObserver.observe(card);
    }
  });
}

function stopReadingObserver() {
  if (readingObserver) { readingObserver.disconnect(); readingObserver = null; }
}

function rememberReadingPosition(key, label) {
  if (!activeReading) return;
  const id = activeReading.id;
  clearTimeout(readingSaveTimer);
  readingSaveTimer = setTimeout(() => {
    const store = loadReadingStore();
    const ctx = store.contexts[id];
    if (!ctx) return;
    ctx.lastAyah = key;
    ctx.lastLabel = label;
    ctx.updatedAt = Date.now();
    store.last = id;
    saveReadingStore(store);
  }, 600);
}

function endReadingSession() {
  stopReadingObserver();
  activeReading = null;
  pendingResume = null;
  renderContinueReadingCard();
}

// Reopens the last Parah / Surah at the saved Ayah.
function continueReading() {
  const store = loadReadingStore();
  const ctx = store.last && store.contexts[store.last];
  if (!ctx) return;
  pendingResume = ctx.lastAyah ? { id: store.last, key: String(ctx.lastAyah) } : null;
  if (ctx.kind === "parah") openParahModal(Number(ctx.open));
  else openModal(ctx.open);
}

// "Start again": clears the ✓ Recited marks of this Parah / Surah. Today's and total
// Hasanat are kept, because those Ayahs were really recited.
function resetCurrentReading() {
  if (!activeReading) return;
  if (!confirm("Start this " + (activeReading.kind === "parah" ? "Parah" : "Surah") + " again? Your ✓ Recited marks here will be cleared. Today's and total Hasanat stay.")) return;
  const store = loadReadingStore();
  const ctx = store.contexts[activeReading.id];
  if (ctx) { ctx.recited = {}; ctx.lastAyah = null; ctx.lastLabel = ""; }
  saveReadingStore(store);
  const { kind, open } = activeReading;
  if (kind === "parah") openParahModal(Number(open)); else openModal(open);
  showToast("Starting fresh. May Allah accept your recitation.");
}

function updateReadingResetButton(ctx) {
  const btn = document.getElementById("readingResetBtn");
  if (btn) btn.style.display = Object.keys((ctx && ctx.recited) || {}).length ? "inline-flex" : "none";
}

// Small card on the home page: where you stopped, plus today's and total Hasanat.
function renderContinueReadingCard() {
  const card = document.getElementById("continueReadingCard");
  if (!card) return;
  const store = loadReadingStore();
  const ctx = store.last && store.contexts[store.last];
  const today = store.days[readingTodayKey()] || 0;
  const since = hasanatSince(store);
  // The home page always shows this card; before any reading it invites the first Surah.
  // index.html already holds that first state, so it paints at once and is left as it is.
  if (!ctx && !store.total && card.dataset.empty === "1") { card.hidden = false; return; }
  delete card.dataset.empty;
  const where = ctx ? (ctx.lastLabel ? `Stopped at ${escapeHtml(ctx.lastLabel)}` : "Not started yet") : "Your place is saved on this device as you read.";
  card.innerHTML = `
    <div class="continue-card-main">
      <span class="continue-card-icon" aria-hidden="true"><svg class="ico"><use href="#i-quran"/></svg></span>
      <div class="continue-card-text">
        <span class="continue-card-kicker">Continue reading</span>
        <span class="continue-card-title">${ctx ? escapeHtml(ctx.title || "") : "Start a Parah or Surah"}</span>
        <span class="continue-card-sub">${where}</span>
      </div>
      ${ctx ? `<button type="button" class="primary-btn continue-card-btn" onclick="continueReading()">Continue <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button>` : `<button type="button" class="primary-btn continue-card-btn" onclick="openQuranDrawer('surahs', true)">Start reading <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button>`}
    </div>
    <section class="my-hasanat" id="my-hasanat" aria-labelledby="myHasanatTitle">
      <div class="my-hasanat-head">
        <h3 class="my-hasanat-title" id="myHasanatTitle"><span class="sk-title-ico"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg></span> My Hasanat</h3>
        ${store.total ? `<button type="button" class="my-hasanat-reset" onclick="resetHasanat()">Reset</button>` : ""}
      </div>
      ${store.total ? `
      <div class="my-hasanat-stats">
        <div class="my-hasanat-total">
          <span class="my-hasanat-big" id="myHasanatTotal" data-val="${store.total}">+${store.total.toLocaleString()}</span>
          <span class="my-hasanat-label">in total${since ? ` · since ${escapeHtml(formatHasanatSince(since))}` : ""}</span>
        </div>
        <div class="my-hasanat-today">
          <span class="my-hasanat-mid">+${today.toLocaleString()}</span>
          <span class="my-hasanat-label">today</span>
        </div>
      </div>` : `
      <div class="my-hasanat-empty">
        <span class="my-hasanat-empty-title">Read one Ayah to begin</span>
        <span class="my-hasanat-label">Your Hasanat start counting with your first Ayah.</span>
        <span class="my-hasanat-big" id="myHasanatTotal" data-val="0" hidden>+0</span>
      </div>`}
      <p class="continue-card-note">An estimate to encourage you, 10 Hasanat per letter (Tirmidhi 2910). The true reward is with Allah.</p>
    </section>`;
  card.hidden = false;
}

function markAyahRead(num, hasanat, label, quiet) {
  const btn = document.getElementById("readBtn_" + num);
  const store = activeReading ? loadReadingStore() : null;
  const ctx = store ? store.contexts[activeReading.id] : null;
  // Each Ayah is counted once, also across visits, so repeated taps or replays don't inflate the total.
  if ((btn && btn.dataset.recited === "1") || (ctx && ctx.recited && ctx.recited[num])) {
    if (!quiet) showToast(`Ayah ${label || num} is already counted.`);
    if (btn && btn.dataset.recited !== "1") setReadButtonRecited(btn);
    return;
  }
  currentSessionHasanat += hasanat;
  setHasanatCount(document.getElementById("recitedHasanatVal"), currentSessionHasanat, true);
  if (btn) setReadButtonRecited(btn);
  if (ctx) {
    ctx.recited = ctx.recited || {};
    ctx.recited[num] = hasanat;
    ctx.lastAyah = String(num);
    const card = btn ? btn.closest(".quran-ayah-card") : null;
    const badge = card ? card.querySelector(".ayah-badge") : null;
    ctx.lastLabel = badge ? badge.textContent.trim() : (label || "Ayah " + num);
    ctx.updatedAt = Date.now();
    store.last = activeReading.id;
    if (!store.since) store.since = hasanatSince(store) || readingTodayKey();
    store.total += hasanat;
    const day = readingTodayKey();
    store.days[day] = (Number(store.days[day]) || 0) + hasanat;
    saveReadingStore(store);
    updateReadingResetButton(ctx);
  }
  updateFloatingHasanat(currentSessionHasanat);
  if (!quiet) showToast(`MashaAllah! +${hasanat.toLocaleString()} Hasanat added (Ayah ${label || num})`);
}

// Order of revelation of each Surah (index 0 = Surah 1), from the Tanzil Quran metadata
// (tanzil.net/res/text/metadata/quran-data.js, the standard Egyptian order). Al-Alaq (96) is 1st.
const SURAH_REVELATION_ORDER = [5,87,89,92,112,55,39,88,113,51,52,53,96,72,54,70,50,69,44,45,73,103,74,102,42,47,48,49,85,84,57,75,90,58,43,41,56,38,59,60,61,62,63,64,65,66,95,111,106,34,67,76,23,37,97,46,94,105,101,91,109,110,104,108,99,107,77,2,78,79,71,40,3,4,31,98,33,80,81,24,7,82,86,83,27,36,8,68,10,35,26,9,11,12,28,1,25,100,93,14,30,16,13,32,19,29,17,15,18,114,6,22,20,21];
function surahRevealedText(n) {
  const o = SURAH_REVELATION_ORDER[Number(n) - 1];
  if (!o) return "";
  const suf = (o % 100 >= 11 && o % 100 <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[o % 10] || "th");
  return ` • Revealed ${o}${suf}`;
}

let currentAyahAudioObj = null;

// ---- Ayah audio: play one Ayah, then carry on with the next ones until the end of the Surah or
// Parah, or until Stop. One shared <audio> element, so it keeps going with the screen locked, and
// the lock screen gets play / pause / next / previous (Media Session). Hifz repeat has its own player.
const ayahChain = { audio: null, key: null, surah: 0, ayah: 0, hasanat: 0, label: "", auto: false, sleepTimer: 0, sleepEnd: 0, sleepMode: "off" };

function ayahChainCard(key) {
  const btn = document.getElementById("readBtn_" + key);
  return btn ? btn.closest(".quran-ayah-card") : null;
}

function ayahChainNextBtn(dir) {
  const card = ayahChainCard(ayahChain.key);
  if (!card) return null;
  const find = () => {
    const cards = [...document.querySelectorAll(".quran-ayah-card")].filter(c => c.querySelector(".ayah-audio-play-btn"));
    const i = cards.indexOf(card);
    if (i < 0) return null;
    const c = cards[i + dir];
    return c ? c.querySelector(".ayah-audio-play-btn") : null;
  };
  let next = find();
  // In a Parah the cards are added in batches: add the next batch when the end is reached.
  if (!next && dir > 0 && typeof activeParahReader !== "undefined" && activeParahReader && activeParahReader.data &&
      activeParahReader.rendered < activeParahReader.data.arabic.length) {
    renderNextParahBatch();
    next = find();
  }
  return next;
}

function ayahChainBar() {
  let bar = document.getElementById("ayahChainBar");
  if (bar) return bar;
  bar = document.createElement("div");
  bar.id = "ayahChainBar";
  bar.className = "ayah-chain-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Quran audio");
  bar.hidden = true;
  bar.innerHTML = `
    <span class="ayah-chain-now" id="ayahChainNow" aria-live="polite"></span>
    <div class="ayah-chain-btns">
      <button type="button" class="ayah-chain-btn" data-chain="pause">Pause</button>
      <button type="button" class="ayah-chain-btn" data-chain="stop">Stop</button>
      <label class="ayah-chain-sleep"><span>Sleep</span>
        <select id="ayahChainSleep" aria-label="Sleep timer">
          <option value="off">Off</option><option value="15">15 min</option><option value="30">30 min</option>
          <option value="60">60 min</option><option value="end">End of Surah</option>
        </select>
      </label>
    </div>`;
  document.body.appendChild(bar);
  bar.addEventListener("click", e => {
    const b = e.target.closest("[data-chain]");
    if (!b) return;
    if (b.dataset.chain === "stop") stopAyahChain("Stopped.");
    else toggleAyahChainPause();
  });
  bar.querySelector("#ayahChainSleep").addEventListener("change", e => setAyahSleep(e.target.value));
  return bar;
}

function updateAyahChainBar() {
  const a = ayahChain.audio;
  const on = !!a && currentAyahAudioObj === a && !!ayahChain.key;
  const bar = on ? ayahChainBar() : document.getElementById("ayahChainBar");
  if (!bar) return;
  bar.hidden = !on;
  document.body.classList.toggle("has-ayah-chain", on);
  if (!on) return;
  const left = ayahChain.sleepMode !== "off" && ayahChain.sleepMode !== "end" && ayahChain.sleepEnd
    ? ` · stops in ${Math.max(1, Math.round((ayahChain.sleepEnd - Date.now()) / 60000))} min` : (ayahChain.sleepMode === "end" ? " · stops at the end of the Surah" : "");
  document.getElementById("ayahChainNow").textContent = `${a.paused ? "Paused" : "Playing"} Ayah ${ayahChain.label || ayahChain.surah + ":" + ayahChain.ayah}${left}`;
  bar.querySelector('[data-chain="pause"]').textContent = a.paused ? "Resume" : "Pause";
  if ("mediaSession" in navigator) navigator.mediaSession.playbackState = a.paused ? "paused" : "playing";
}

function toggleAyahChainPause() {
  const a = ayahChain.audio;
  if (!a || currentAyahAudioObj !== a) return;
  if (a.paused) a.play().catch(() => {}); else a.pause();
}

function stopAyahChain(message) {
  const a = ayahChain.audio;
  if (a && currentAyahAudioObj === a) { a.pause(); currentAyahAudioObj = null; }
  document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing"));
  ayahChain.key = null;
  setAyahSleep("off", true);
  updateAyahChainBar();
  if ("mediaSession" in navigator) { try { navigator.mediaSession.playbackState = "none"; navigator.mediaSession.metadata = null; } catch (e) {} }
  if (message) showToast(message);
}

function setAyahSleep(mode, quiet) {
  clearTimeout(ayahChain.sleepTimer);
  ayahChain.sleepMode = mode;
  ayahChain.sleepEnd = 0;
  const sel = document.getElementById("ayahChainSleep");
  if (sel) sel.value = mode;
  if (/^\d+$/.test(mode)) {
    const ms = Number(mode) * 60000;
    ayahChain.sleepEnd = Date.now() + ms;
    ayahChain.sleepTimer = setTimeout(() => stopAyahChain("Sleep timer: the recitation has stopped."), ms);
    if (!quiet) showToast(`The recitation will stop in ${mode} minutes.`);
  } else if (mode === "end" && !quiet) showToast("The recitation will stop at the end of this Surah.");
  updateAyahChainBar();
}

function ayahChainMedia() {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `Ayah ${ayahChain.label || ayahChain.surah + ":" + ayahChain.ayah}`,
      artist: getReciter().name,
      album: "Sukun · Quran",
      artwork: [{ src: "assets/icons/icon-512.png", sizes: "512x512", type: "image/png" }]
    });
    const ms = navigator.mediaSession;
    ms.setActionHandler("play", () => toggleAyahChainPause());
    ms.setActionHandler("pause", () => toggleAyahChainPause());
    ms.setActionHandler("stop", () => stopAyahChain());
    ms.setActionHandler("nexttrack", () => { const b = ayahChainNextBtn(1); if (b) b.click(); });
    ms.setActionHandler("previoustrack", () => { const b = ayahChainNextBtn(-1); if (b) b.click(); });
  } catch (e) {}
}

function playSingleAyahAudio(surahNum, ayahNum, hasanat, elemKey, label) {
  const key = elemKey || ayahNum;
  const auto = ayahChain.auto;
  ayahChain.auto = false;
  if (currentAyahAudioObj && currentAyahAudioObj !== ayahChain.audio) currentAyahAudioObj.pause();
  stopSpeaking();
  pauseDrawerAudio();
  const chainReadingId = activeReading ? activeReading.id : null;
  if (parahPlayer.playing) { parahPlayer.audio.pause(); parahPlayer.playing = false; updateParahPlayerUi("Paused"); }
  if (hifzPlayer.playing) { clearTimeout(hifzPlayer.timer); hifzPlayer.audio.pause(); hifzPlayer.playing = false; hifzUi("Paused", false); }

  // "End of Surah" sleep timer: stop when the next Ayah belongs to another Surah.
  if (auto && ayahChain.sleepMode === "end" && ayahChain.surah && Number(surahNum) !== Number(ayahChain.surah)) {
    stopAyahChain("Sleep timer: the Surah has ended.");
    return;
  }

  if (!ayahChain.audio) {
    ayahChain.audio = new Audio();
    ayahChain.audio.preload = "auto";
    ["play", "pause"].forEach(ev => ayahChain.audio.addEventListener(ev, () => {
      // Another player (Hifz, Parah, word by word) took over: close the bar.
      if (currentAyahAudioObj !== ayahChain.audio) { ayahChain.key = null; document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing")); }
      updateAyahChainBar();
    }));
  }
  const audio = ayahChain.audio;
  audio.pause();
  Object.assign(ayahChain, { key, surah: surahNum, ayah: ayahNum, hasanat, label: label || "" });
  currentAyahAudioObj = audio;

  document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing"));
  const card = ayahChainCard(key);
  if (card) {
    card.classList.add("is-playing");
    if (auto) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (!auto) showToast(`Playing from Ayah ${label || ayahNum} (${getReciter().name}). It carries on until you press Stop.`);

  const goNext = () => {
    if (currentAyahAudioObj !== audio || ayahChain.key !== key) return;
    // Another reader opened meanwhile: never mark an Ayah in the wrong Surah/Parah.
    if ((activeReading ? activeReading.id : null) !== chainReadingId) return;
    markAyahRead(key, hasanat, label, auto);
    const next = ayahChainNextBtn(1);
    if (!next) { stopAyahChain(ayahChain.surah ? "Finished. May Allah accept it from you." : ""); return; }
    ayahChain.auto = true;
    next.click();
  };
  audio.onended = goNext;

  // If the recitation cannot load (offline), an Arabic device voice reads the Ayah instead —
  // only when the device has one; it is never read in another language's voice.
  let fellBack = false;
  const fallback = () => {
    if (fellBack || currentAyahAudioObj !== audio || ayahChain.key !== key) return;
    fellBack = true;
    const elem = document.getElementById("ayahText_" + key);
    const ok = elem && speakInVoice(elem.textContent, "ar", null, goNext);
    if (!ok) stopAyahChain("The recitation could not be loaded. Please check your internet connection.");
  };
  audio.onerror = fallback;
  audio.src = ayahAudioUrl(String(surahNum).padStart(3, '0'), String(ayahNum).padStart(3, '0'));
  // AbortError only means a newer play() or a new src replaced this one: not a failure.
  audio.play().catch(err => { if (err && err.name === "AbortError") return; fallback(); });
  ayahChainMedia();
  updateAyahChainBar();
}

function copySingleAyahText(num) {
  // Quran readers pass the Ayah key; the Hadith reader passes the element id ("hadithText_12").
  const hadith = String(num).startsWith("hadithText_");
  const elem = document.getElementById(hadith ? String(num) : "ayahText_" + num);
  if (!elem) return;
  if (hadith) {
    const item = elem.closest(".hd-item");
    const visible = item ? [...item.querySelectorAll(".translation-block")].find(b => b.style.display !== "none") : null;
    const trans = visible ? (visible.querySelector(".hd-roman, .hd-urdu, .hd-english") || visible).innerText.trim() : "";
    const ref = item && item.querySelector(".hd-ref") ? item.querySelector(".hd-ref").innerText.trim() : "";
    sukunCopyText([elem.innerText.trim(), trans, ref].filter(Boolean).join("\n\n"), "Hadith copied.");
    return;
  }
  sukunCopyText(elem.innerText.trim(), "Ayah copied.");
}

// Dynamic Surah Renderer for all 114 Surahs
async function renderDynamicSurah(surahKey, titleElem, bodyElem) {
  const allSurahs = getGlobalSurahs();
  let s = allSurahs.find(item => item.id === surahKey);
  if (!s && typeof surahKey === 'string' && /^surah-\d{1,3}$/.test(surahKey)) {
    s = allSurahs.find(item => Number(item.number) === Number(surahKey.slice(6)));
  }
  if (!s && typeof surahKey === 'string' && surahKey.startsWith('surah-')) {
    const rawName = surahKey.replace('surah-', '').replace(/-/g, ' ').toLowerCase();
    s = allSurahs.find(item => item.name.toLowerCase().includes(rawName));
  }
  if (!s) s = allSurahs[0];

  const estimatedHasanat = s.ayahs * 45 * 10;
  beginReadingSession("surah", s.number, surahKey, `Surah ${s.name}`);
  const readingId = activeReading.id;

  titleElem.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; width: 100%;">
      <span>Surah ${s.name} (${s.arabic})</span>
      <span style="font-size: 0.76rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-bright); font-family: var(--font-sans); font-weight: 700; background: rgba(8, 127, 140, 0.12); padding: 4px 12px; border-radius: 999px; border: 1px solid var(--border-gold);">
        ${s.revelation} • ${s.ayahs} Ayahs${surahRevealedText(s.number)}
      </span>
    </div>
  `;

  bodyElem.innerHTML = `
    <details class="sk-reader-about"><summary><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg><span>About this Surah</span><small>Hasanat and reward</small></summary>

    <div class="hasanat-meter-banner">
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Total Surah Hasanat (نیکیاں)</div>
          <div class="hasanat-meter-val" id="totalSurahHasanatVal">+${estimatedHasanat.toLocaleString()}</div>
        </div>
      </div>
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-hands"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Your Recited Hasanat</div>
          <div class="hasanat-meter-val" id="recitedHasanatVal" style="color: var(--gold-bright);">+0</div>
          <button type="button" id="readingResetBtn" class="reading-reset-btn" onclick="resetCurrentReading()" style="display: none;">↺ Start this Surah again</button>
        </div>
      </div>
      <div style="font-size: 0.72rem; color: var(--text-muted); max-width: 220px; line-height: 1.5;">
        ✦ Jami' at-Tirmidhi (2910): 10 Hasanat for every Arabic letter recited. Counts are an estimate; the true reward is with Allah.
      </div>
    </div>

    </details>
    <!-- Audio Player Bar (Mishary Rashid Alafasy) -->
    <div class="surah-audio-bar" style="margin-bottom: 20px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="sk-audio-ico"><svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg></span>
        <div>
          <strong class="reciter-name" style="color: var(--gold-bright); font-size: 0.85rem; display: block;">${escapeHtml(getReciter().name)} Recitation</strong>
          <span style="color: var(--text-muted); font-size: 0.74rem;">Full Studio Tilawat Audio (${s.name})</span>
        </div>
      </div>
      <audio controls controlsList="nodownload" style="height: 38px; max-width: 340px; outline: none; border-radius: 20px;" data-surah-audio="${s.number}" src="${surahAudioUrl(s.number)}"></audio>
      ${reciterSelectHtml()}
    </div>
    ${hifzBoxHtml(s.number, s.ayahs)}

    <!-- Bismillah Calligraphy (Except Surah 9) -->
    ${s.number !== 9 && s.number !== 1 ? `
      <div class="bismillah-header" style="text-align: center; font-family: var(--font-arabic); font-size: 2.1rem; color: var(--gold-bright); margin: 15px 0 25px;">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </div>
    ` : ''}

    <!-- Translation Language Selector Tabs -->
    <div class="reader-lang-bar">
      <span class="reader-lang-label">✦ Translation:</span>
      <div class="reader-lang-pills">
        <button onclick="setReaderTranslationLang('roman')" id="langBtn_roman" class="lang-pill ${activeReaderLang === 'roman' ? 'active' : ''}">
          Roman Urdu
        </button>
        <button onclick="setReaderTranslationLang('urdu')" id="langBtn_urdu" class="lang-pill ${activeReaderLang === 'urdu' ? 'active' : ''}">
          اردو (Urdu)
        </button>
        <button onclick="setReaderTranslationLang('english')" id="langBtn_english" class="lang-pill ${activeReaderLang === 'english' ? 'active' : ''}">
          English
        </button>
        <button onclick="setReaderTranslationLang('all')" id="langBtn_all" class="lang-pill ${activeReaderLang === 'all' ? 'active' : ''}">
          Show All
        </button>
        <button onclick="toggleWordByWord('chapter', ${s.number}, ['dynamicAyahsContainer'])" id="wbwToggleBtn" class="lang-pill wbw-toggle-pill" title="Arabic word, Urdu meaning and word audio">
          Word by Word
        </button>
      </div>
    </div>

    <div id="wbwView" class="wbw-view" style="display: none;"></div>

    <div id="dynamicAyahsContainer" style="display: flex; flex-direction: column; gap: 14px;">
      <div style="text-align: center; padding: 30px 16px;">
        <div class="ai-loading-spinner" style="margin: 0 auto 12px;"></div>
        <p style="color: var(--gold-bright); font-family: var(--font-serif); font-size: 1.1rem; font-style: italic;">
          Retrieving complete Uthmani script &amp; translations for Surah ${s.name}...
        </p>
      </div>
    </div>
  `;

  // Fetch full Ayahs live from Quran API
  try {
    const [res] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/surah/${s.number}/editions/quran-uthmani,ur.jalandhry,en.sahih`),
      ensureUrduRomanDict()
    ]);
    // The person may have closed this Surah (or opened another) while it was loading.
    if (!activeReading || activeReading.id !== readingId) return;
    if (!res.ok) throw new Error("Quran text request failed: " + res.status);
    {
      const data = await res.json();
      if (!activeReading || activeReading.id !== readingId) return;
      const arabicAyahs = data.data?.[0]?.ayahs || [];
      if (arabicAyahs[0]) arabicAyahs[0].text = stripLeadingBismillah(arabicAyahs[0].text, s.number);
      const urduAyahs = data.data?.[1]?.ayahs || [];
      const enAyahs = data.data?.[2]?.ayahs || [];

      let actualTotalHasanat = 0;
      arabicAyahs.forEach(a => {
        actualTotalHasanat += typeof calculateArabicHasanat === 'function' ? calculateArabicHasanat(a.text) : (a.text.length * 10);
      });

      const totalElem = document.getElementById("totalSurahHasanatVal");
      if (totalElem) totalElem.innerText = "+" + actualTotalHasanat.toLocaleString();

      const container = document.getElementById("dynamicAyahsContainer");
      if (container && arabicAyahs.length > 0) {
        container.innerHTML = arabicAyahs.map((a, idx) => {
          const ayahHasanat = typeof calculateArabicHasanat === 'function' ? calculateArabicHasanat(a.text) : (a.text.length * 10);
          const urduText = urduAyahs[idx] ? urduAyahs[idx].text : "";
          const enText = enAyahs[idx] ? enAyahs[idx].text : "";
          return `
            <div class="quran-ayah-card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="ayah-badge" style="font-size: 0.85rem; font-weight: 700;">Ayah ${a.numberInSurah}</span>
                  <span class="ayah-hasanat-badge">+${ayahHasanat.toLocaleString()} Hasanat</span>
                </div>
                <div style="display: flex; align-items: center; gap: 6px;">
                  <button onclick="playSingleAyahAudio(${s.number}, ${a.numberInSurah}, ${ayahHasanat})" class="ayah-audio-play-btn" title="Listen to this Ayah">
                    <svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg><span>Listen</span>
                  </button>
                  <button onclick="markAyahRead(${a.numberInSurah}, ${ayahHasanat})" id="readBtn_${a.numberInSurah}" class="ayah-audio-play-btn" title="Mark recited">
                    <span>✓ Read</span>
                  </button>
                  <button onclick="copySingleAyahText('${a.numberInSurah}')" class="action-btn" style="padding: 4px 10px; font-size: 0.7rem;">Copy</button>
                  ${ayahTafsirButtonHtml(s.number, a.numberInSurah)}
                  ${ayahSaveButtonHtml(s.number, a.numberInSurah)}
                </div>
              </div>
              <p class="ayah-arabic-text" id="ayahText_${a.numberInSurah}">${escapeHtml(a.text)}</p>
              <div class="ayah-roman-bar">
                <span class="ayah-roman-tag">Talaffuz (Pronunciation)</span>
                <p class="ayah-roman-text">${escapeHtml(transliterateArabic(a.text))}</p>
              </div>

              <!-- 1. Roman Urdu Matlab Block (Default) -->
              <div class="translation-block block-roman block-hinglish ${activeReaderLang === 'roman' || activeReaderLang === 'all' ? '' : 'hidden'}" style="${activeReaderLang === 'roman' || activeReaderLang === 'all' ? 'display:block;' : 'display:none;'}">
                <div class="hinglish-matlab-card roman-matlab-card">
                  <span class="hinglish-matlab-tag roman-matlab-tag">Roman Urdu (Aasan Matlab):</span>
                  <p class="hinglish-matlab-text roman-matlab-text">${escapeHtml(transliterateUrduToHinglish(urduText))}</p>
                </div>${urduText ? urduSayBtnHtml() : ''}
              </div>

              <!-- 2. Urdu Script Block -->
              <div class="translation-block block-urdu ${activeReaderLang === 'urdu' || activeReaderLang === 'all' ? '' : 'hidden'}" style="${activeReaderLang === 'urdu' || activeReaderLang === 'all' ? 'display:block;' : 'display:none;'}">
                ${urduText ? `<div class="ayah-urdu-text">${escapeHtml(urduText)}</div>${urduSayBtnHtml()}` : ''}
              </div>

              <!-- 3. English Translation Block -->
              <div class="translation-block block-english ${activeReaderLang === 'english' || activeReaderLang === 'all' ? '' : 'hidden'}" style="${activeReaderLang === 'english' || activeReaderLang === 'all' ? 'display:block;' : 'display:none;'}">
                ${enText ? `<div class="ayah-english-text">${escapeHtml(enText)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('');
      }
    }
  } catch (err) {
    console.warn("Could not load dynamic Quran text:", err);
    if (!activeReading || activeReading.id !== readingId) return;
    const container = document.getElementById("dynamicAyahsContainer");
    if (container) {
      container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
          <p style="color: var(--text-cream); font-size: 1rem; line-height: 1.7;">
            Tilawat audio for Surah ${s.name} is ready above. Tap play to listen to the complete recitation by your chosen reciter.
          </p>
        </div>
      `;
    }
  }

  showFloatingHasanatWidget(currentSessionHasanat);
  // The person may have closed this Surah (or opened another) while it was loading.
  if (activeReading && activeReading.id === readingId) applySavedReadingState();
}

// 30 Parahs (Juz) Modal — Full Ayah Reader
// Text: alquran.cloud /v1/juz/{n}/{edition} (quran-uthmani, ur.jalandhry, en.sahih), fetched once per Juz
// and kept in memory. Ayahs render in batches of PARAH_BATCH_SIZE so long Juz (e.g. Juz 30, 564 Ayahs)
// don't freeze phones. Recited Hasanat starts at 0 and only grows on "Read" or after Ayah audio ends.
const PARAH_BATCH_SIZE = 25;
const PARAH_EDITIONS = ["quran-uthmani", "ur.jalandhry", "en.sahih"];
const parahTextCache = {};      // juzNumber -> { arabic: [], urdu: [], english: [] }
let activeParahReader = null;   // { juzNumber, rendered, data }

async function fetchParahEditions(juzNumber) {
  if (parahTextCache[juzNumber]) return parahTextCache[juzNumber];
  const [responses] = await Promise.all([
    Promise.all(PARAH_EDITIONS.map(ed =>
      fetch(`https://api.alquran.cloud/v1/juz/${juzNumber}/${ed}`).then(r => r.ok ? r.json() : null).catch(() => null)
    )),
    ensureUrduRomanDict()
  ]);
  const pick = (res) => (res && res.data && Array.isArray(res.data.ayahs)) ? res.data.ayahs : [];
  const data = { arabic: pick(responses[0]), urdu: pick(responses[1]), english: pick(responses[2]) };
  if (data.arabic.length === 0) return null;
  data.arabic.forEach(a => {
    if (a.numberInSurah === 1 && a.surah) a.text = stripLeadingBismillah(a.text, a.surah.number);
  });
  // Line translations up by global Ayah number, so a missing or short translation never shifts the rows.
  const byNum = (list) => { const m = {}; list.forEach(x => { m[x.number] = x.text; }); return m; };
  data.urduByNum = byNum(data.urdu);
  data.englishByNum = byNum(data.english);
  parahTextCache[juzNumber] = data;
  return data;
}

function parahAyahHasanat(text) {
  return typeof calculateArabicHasanat === 'function' ? calculateArabicHasanat(text) : (text.length * 10);
}

function renderParahAyahCard(a, data, isFirstInJuz) {
  const key = a.number; // global Ayah number (1-6236): unique across Surahs inside a Juz
  const surahNum = a.surah ? a.surah.number : 0;
  const surahName = a.surah ? a.surah.englishName : "";
  const label = `${surahName} ${surahNum}:${a.numberInSurah}`;
  // Safe inside a single-quoted onclick string (names like "Al-An'aam" carry an apostrophe).
  const jsLabel = label.replace(/[^A-Za-z0-9 :\-]/g, "");
  const ayahHasanat = parahAyahHasanat(a.text);
  const urduText = data.urduByNum[key] || "";
  const enText = data.englishByNum[key] || "";
  const showRoman = activeReaderLang === 'roman' || activeReaderLang === 'all';
  const showUrdu = activeReaderLang === 'urdu' || activeReaderLang === 'all';
  const showEnglish = activeReaderLang === 'english' || activeReaderLang === 'all';

  const continued = isFirstInJuz && a.numberInSurah !== 1;
  const surahHeader = (a.numberInSurah === 1 || isFirstInJuz) && a.surah ? `
    <div class="parah-surah-divider">
      <span class="parah-surah-divider-arabic">${escapeHtml(a.surah.name || "")}</span>
      <span class="parah-surah-divider-name">Surah ${escapeHtml(surahName)} (${surahNum})${continued ? ` • continued from Ayah ${a.numberInSurah}` : (a.surah.numberOfAyahs ? ` • ${a.surah.numberOfAyahs} Ayahs` : "")}</span>
      ${a.numberInSurah === 1 && surahNum !== 1 && surahNum !== 9 ? `<span class="parah-bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>` : ""}
    </div>` : "";

  return `${surahHeader}
    <div class="quran-ayah-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="ayah-badge" style="font-size: 0.85rem; font-weight: 700;">${escapeHtml(label)}</span>
          <span class="ayah-hasanat-badge">+${ayahHasanat.toLocaleString()} Hasanat</span>
        </div>
        <div style="display: flex; align-items: center; gap: 6px;">
          <button onclick="playSingleAyahAudio(${surahNum}, ${a.numberInSurah}, ${ayahHasanat}, ${key}, '${jsLabel}')" class="ayah-audio-play-btn" title="Listen to this Ayah">
            <svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg><span>Listen</span>
          </button>
          <button onclick="markAyahRead(${key}, ${ayahHasanat}, '${jsLabel}')" id="readBtn_${key}" class="ayah-audio-play-btn" title="Mark recited">
            <span>✓ Read</span>
          </button>
          <button onclick="copySingleAyahText('${key}')" class="action-btn" style="padding: 4px 10px; font-size: 0.7rem;">Copy</button>
          <button onclick="shareAyahCard(this, ${surahNum}, ${a.numberInSurah})" class="action-btn ayah-share-btn" style="padding: 4px 10px; font-size: 0.7rem;">Share</button>
          ${ayahTafsirButtonHtml(surahNum, a.numberInSurah)}
          ${ayahSaveButtonHtml(surahNum, a.numberInSurah)}
        </div>
      </div>
      <p class="ayah-arabic-text" id="ayahText_${key}">${escapeHtml(a.text)}</p>
      <div class="ayah-roman-bar">
        <span class="ayah-roman-tag">Talaffuz (Pronunciation)</span>
        <p class="ayah-roman-text">${escapeHtml(transliterateArabic(a.text))}</p>
      </div>
      <div class="translation-block block-roman block-hinglish ${showRoman ? '' : 'hidden'}" style="display:${showRoman ? 'block' : 'none'};">
        <div class="hinglish-matlab-card roman-matlab-card">
          <span class="hinglish-matlab-tag roman-matlab-tag">Roman Urdu (Aasan Matlab) • Auto-converted:</span>
          <p class="hinglish-matlab-text roman-matlab-text">${escapeHtml(transliterateUrduToHinglish(urduText))}</p>
        </div>${urduText ? urduSayBtnHtml() : ''}
      </div>
      <div class="translation-block block-urdu ${showUrdu ? '' : 'hidden'}" style="display:${showUrdu ? 'block' : 'none'};">
        ${urduText ? `<div class="ayah-urdu-text">${escapeHtml(urduText)}</div>${urduSayBtnHtml()}` : ''}
      </div>
      <div class="translation-block block-english ${showEnglish ? '' : 'hidden'}" style="display:${showEnglish ? 'block' : 'none'};">
        ${enText ? `<div class="ayah-english-text">${escapeHtml(enText)}</div>` : ''}
      </div>
    </div>`;
}

function renderNextParahBatch() {
  const reader = activeParahReader;
  const list = document.getElementById("parahAyahsList");
  const moreWrap = document.getElementById("parahLoadMoreWrap");
  if (!reader || !list) return;
  const all = reader.data.arabic;
  const next = all.slice(reader.rendered, reader.rendered + PARAH_BATCH_SIZE);
  list.insertAdjacentHTML("beforeend", next.map((a, i) => renderParahAyahCard(a, reader.data, reader.rendered + i === 0)).join(""));
  reader.rendered += next.length;

  const progress = document.getElementById("parahProgressText");
  if (progress) progress.textContent = `Showing ${reader.rendered} of ${all.length} Ayahs`;
  if (moreWrap) {
    const remaining = all.length - reader.rendered;
    moreWrap.style.display = remaining > 0 ? "block" : "none";
    const btnText = document.getElementById("parahLoadMoreText");
    if (btnText) btnText.textContent = `Load next ${Math.min(PARAH_BATCH_SIZE, remaining)} Ayahs`;
  }
  if (activeReading && activeReading.kind === "parah" && activeReading.num === reader.juzNumber) applySavedReadingState();
}

async function loadParahAyahs(juzNumber) {
  const list = document.getElementById("parahAyahsList");
  if (!list) return;
  list.innerHTML = `
    <div style="text-align: center; padding: 30px 16px;">
      <div class="ai-loading-spinner" style="margin: 0 auto 12px;"></div>
      <p style="color: var(--gold-bright); font-family: var(--font-serif); font-size: 1.1rem; font-style: italic;">
        Retrieving the complete Uthmani text &amp; translations for Juz ${juzNumber}...
      </p>
    </div>`;

  const data = await fetchParahEditions(juzNumber);
  // The person may have opened another Parah while this one was loading.
  if (!activeParahReader || activeParahReader.juzNumber !== juzNumber) return;

  if (!data) {
    list.innerHTML = `
      <div style="text-align: center; padding: 22px 16px; background: var(--bg-card-inner); border: 1px solid var(--border-gold); border-radius: 8px;">
        <p style="color: var(--text-cream); font-size: 0.98rem; line-height: 1.7; margin-bottom: 12px;">
          The Ayah text for Juz ${juzNumber} could not be loaded right now. Please check your internet connection and try again.
        </p>
        <button onclick="retryParahAyahs(${juzNumber})" class="primary-btn" style="padding: 9px 20px;"><span>↻ Try Again</span></button>
      </div>`;
    return;
  }

  const total = data.arabic.reduce((sum, a) => sum + parahAyahHasanat(a.text), 0);
  const totalElem = document.getElementById("totalParahHasanatVal");
  if (totalElem) totalElem.innerText = "+" + total.toLocaleString();
  const countElem = document.getElementById("parahAyahCountPill");
  if (countElem) countElem.textContent = `${data.arabic.length} Ayahs`;

  activeParahReader.data = data;
  activeParahReader.rendered = 0;
  list.innerHTML = "";
  renderNextParahBatch();
  if (parahPlayer.wantPlay && activeParahReader.juzNumber === juzNumber) {
    parahPlayer.wantPlay = false;
    playParahAyah(0);
  }
}

function retryParahAyahs(juzNumber) {
  delete parahTextCache[juzNumber];
  loadParahAyahs(juzNumber);
}

function openParahModal(juzNumber, autoPlay) {
  // Opening a Parah always starts its recitation from the beginning.
  stopParahPlayback();
  parahPlayer.wantPlay = !!autoPlay;
  currentModalContext = 'parah';
  updateModalBackButton('parah');
  pushModalHistoryState('parah');

  const allParahs = getGlobalParahs();
  const parah = allParahs.find(p => p.juzNumber === juzNumber) || allParahs[0];
  juzNumber = parah.juzNumber;
  const modal = document.getElementById("globalModal");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");
  const estimatedHasanat = (parah.ayahsCount || 200) * 45 * 10;

  beginReadingSession("parah", juzNumber, juzNumber, `Parah ${parah.juzNumber}: ${parah.title}`);
  activeParahReader = { juzNumber, rendered: 0, data: null };

  title.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; width: 100%;">
      <span>Juz ${parah.juzNumber}: ${parah.title} (${parah.arabic})</span>
      <span id="parahAyahCountPill" style="font-size: 0.76rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-bright); font-family: var(--font-sans); font-weight: 700; background: rgba(8, 127, 140, 0.12); padding: 4px 12px; border-radius: 999px; border: 1px solid var(--border-gold);">
        ${parah.ayahsCount} Ayahs
      </span>
    </div>
  `;

  body.innerHTML = `
    <details class="sk-reader-about"><summary><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg><span>About this Parah</span><small>Hasanat and reward</small></summary>

    <div class="hasanat-meter-banner">
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Total Parah Hasanat (نیکیاں)</div>
          <div class="hasanat-meter-val" id="totalParahHasanatVal">+${estimatedHasanat.toLocaleString()}</div>
        </div>
      </div>
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-hands"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Your Recited Hasanat</div>
          <div class="hasanat-meter-val" id="recitedHasanatVal" style="color: var(--gold-bright);">+${currentSessionHasanat.toLocaleString()}</div>
          <button type="button" id="readingResetBtn" class="reading-reset-btn" onclick="resetCurrentReading()" style="display: none;">↺ Start this Parah again</button>
        </div>
      </div>
      <div class="hasanat-meter-stat">
        <span class="hasanat-meter-icon"><svg class="ico" aria-hidden="true"><use href="#i-parah"/></svg></span>
        <div>
          <div class="hasanat-meter-title">Surah Boundaries</div>
          <div style="font-size: 0.88rem; color: var(--gold-bright); font-weight: 600;">${parah.startSurah} → ${parah.endSurah}</div>
        </div>
      </div>
      <div style="font-size: 0.72rem; color: var(--text-muted); max-width: 200px;">
        ✦ Jami' at-Tirmidhi (2910): 10 Hasanat for every Arabic letter recited. Counts are an estimate; the true reward is with Allah.
      </div>
    </div>

    </details>
    <!-- Parah Tilawat Audio Player -->
    <div class="surah-audio-bar" style="margin-bottom: 20px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="sk-audio-ico"><svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg></span>
        <div>
          <strong class="reciter-name" style="color: var(--gold-bright); font-size: 0.85rem; display: block;">${escapeHtml(getReciter().name)} Recitation</strong>
          <span id="parahPlayStatus" style="color: var(--text-muted); font-size: 0.74rem;">Plays every Ayah of Parah ${parah.juzNumber} in order</span>
        </div>
      </div>
      <div class="parah-play-controls">
        <button type="button" id="parahPlayBtn" class="primary-btn parah-play-btn" onclick="toggleParahPlay()"><span>▶ Play Parah</span></button>
        <button type="button" class="action-btn parah-stop-btn" onclick="stopParahPlayback()" aria-label="Stop">■ Stop</button>
        ${reciterSelectHtml()}
      </div>
    </div>

    <!-- Translation Language Selector Tabs -->
    <div class="reader-lang-bar">
      <span class="reader-lang-label">✦ Translation:</span>
      <div class="reader-lang-pills">
        <button onclick="setReaderTranslationLang('roman')" id="langBtn_roman" class="lang-pill ${activeReaderLang === 'roman' ? 'active' : ''}">
          Roman Urdu
        </button>
        <button onclick="setReaderTranslationLang('urdu')" id="langBtn_urdu" class="lang-pill ${activeReaderLang === 'urdu' ? 'active' : ''}">
          اردو (Urdu)
        </button>
        <button onclick="setReaderTranslationLang('english')" id="langBtn_english" class="lang-pill ${activeReaderLang === 'english' ? 'active' : ''}">
          English
        </button>
        <button onclick="setReaderTranslationLang('all')" id="langBtn_all" class="lang-pill ${activeReaderLang === 'all' ? 'active' : ''}">
          Show All
        </button>
        <button onclick="toggleWordByWord('juz', ${juzNumber}, ['parahAyahsList', 'parahLoadMoreWrap', 'parahProgressText'])" id="wbwToggleBtn" class="lang-pill wbw-toggle-pill" title="Arabic word, Urdu meaning and word audio">
          Word by Word
        </button>
      </div>
    </div>

    <div id="wbwView" class="wbw-view" style="display: none;"></div>

    <div id="parahAyahsList" style="display: flex; flex-direction: column; gap: 14px;"></div>

    <div id="parahLoadMoreWrap" class="parah-load-more" style="display: none;">
      <button onclick="renderNextParahBatch()" class="primary-btn" style="padding: 11px 26px;">
        <span id="parahLoadMoreText">Load next ${PARAH_BATCH_SIZE} Ayahs</span>
      </button>
    </div>
    <p id="parahProgressText" class="parah-progress-text"></p>

    <p class="parah-source-note">
      Quran text: alquran.cloud (Uthmani) • Urdu: Fateh Muhammad Jalandhry • English: Saheeh International • Roman Urdu is auto-converted from the Urdu translation.
    </p>
  `;

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  showFloatingHasanatWidget(currentSessionHasanat);
  loadParahAyahs(juzNumber);
}

// ==========================================================================
// WORD-BY-WORD (LAFZ-BA-LAFZ) READER
// Data: Quran.com / Quran Foundation, only through the Sukun Worker (/api/wbw/{chapter|juz}/{n}/{page}),
// 50 Ayahs per page, loaded one page at a time. The WBW view shows Quran.com's own words only
// (it is never mixed with the alquran.cloud text). Pages are kept in the browser's Cache Storage
// for at most 7 days (Quran Foundation terms: no caching longer than 1 week), capped at
// WBW_MAX_CACHED_PAGES, oldest removed first.
// ==========================================================================
const WBW_CACHE_NAME = "sukun-wbw-v1";
const WBW_MAX_CACHED_PAGES = 60;
const WBW_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const WBW_AUDIO_BASE = "https://audio.qurancdn.com/";
const wbwMemoryCache = {};
let wbwState = null; // { kind, num, nextPage, token, hiddenIds, prevDisplay }
let wbwPersistRequested = false;
let wbwAudioObj = null;

function wbwPageUrl(kind, num, page) {
  return `${SUKUN_WORKER_ENDPOINT}/api/wbw/${kind}/${num}/${page}`;
}

function requestPersistentStorageOnce() {
  if (wbwPersistRequested) return;
  wbwPersistRequested = true;
  try {
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persisted().then(already => { if (!already) navigator.storage.persist(); }).catch(() => {});
    }
  } catch (e) {}
}

async function pruneWbwCache(cache) {
  try {
    const keys = await cache.keys();
    const now = Date.now();
    const alive = [];
    for (const req of keys) {
      const res = await cache.match(req);
      const savedAt = res ? Number(res.headers.get("X-Sukun-Saved-At")) || 0 : 0;
      if (!res || now - savedAt > WBW_TTL_MS) await cache.delete(req);
      else alive.push({ req, savedAt });
    }
    alive.sort((a, b) => a.savedAt - b.savedAt);
    while (alive.length > WBW_MAX_CACHED_PAGES) {
      await cache.delete(alive.shift().req);
    }
  } catch (e) {}
}

async function getWbwPage(kind, num, page) {
  const url = wbwPageUrl(kind, num, page);
  if (wbwMemoryCache[url]) return wbwMemoryCache[url];
  const canCache = typeof caches !== "undefined";
  let cache = null;
  if (canCache) {
    try {
      cache = await caches.open(WBW_CACHE_NAME);
      const hit = await cache.match(url);
      const savedAt = hit ? Number(hit.headers.get("X-Sukun-Saved-At")) || 0 : 0;
      if (hit && Date.now() - savedAt <= WBW_TTL_MS) {
        const data = await hit.json();
        wbwMemoryCache[url] = data;
        return data;
      }
    } catch (e) { cache = null; }
  }
  const res = await fetch(url);
  if (!res.ok) return null;
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch (e) { return null; }
  if (!data || !Array.isArray(data.verses)) return null;
  wbwMemoryCache[url] = data;
  if (cache) {
    try {
      await cache.put(url, new Response(text, {
        headers: { "Content-Type": "application/json", "X-Sukun-Saved-At": String(Date.now()) }
      }));
      pruneWbwCache(cache);
    } catch (e) {}
  }
  return data;
}

function wbwSurahLabel(surahNum) {
  const s = getGlobalSurahs().find(x => x.number === surahNum);
  return s ? `Surah ${s.name} (${s.arabic})` : `Surah ${surahNum}`;
}

function renderWbwVerse(v, kind, isFirst) {
  const [surahNum, ayahNum] = String(v.verse_key || "").split(":").map(Number);
  const showHeader = kind === "juz" && (ayahNum === 1 || isFirst);
  const header = showHeader ? `<div class="wbw-surah-divider">${escapeHtml(wbwSurahLabel(surahNum))}${ayahNum !== 1 ? ` • continued from Ayah ${ayahNum}` : ""}</div>` : "";
  const words = (v.words || []).map(w => {
    if (w.char_type_name === "end") {
      return `<span class="wbw-end-marker" title="End of Ayah ${escapeHtml(v.verse_key)}">${escapeHtml(w.text_uthmani)}</span>`;
    }
    const audioOk = typeof w.audio_url === "string" && /^wbw\/[\w\/.-]+\.mp3$/.test(w.audio_url);
    return `
      <button type="button" class="wbw-word" ${audioOk ? `data-audio="${escapeHtml(w.audio_url)}" onclick="playWbwWord(this)"` : "disabled"} title="${audioOk ? "Tap to hear this word" : ""}">
        <span class="wbw-ar">${escapeHtml(w.text_uthmani)}</span>
        ${w.translation ? `<span class="wbw-ur">${escapeHtml(w.translation)}</span>` : ""}
        ${w.translation ? `<span class="wbw-roman">${escapeHtml(transliterateUrduToHinglish(w.translation))}</span>` : ""}
        ${w.transliteration ? `<span class="wbw-translit">${escapeHtml(w.transliteration)}</span>` : ""}
      </button>`;
  }).join("");
  return `${header}
    <div class="wbw-verse">
      <div class="wbw-verse-head"><span class="ayah-badge">Ayah ${escapeHtml(v.verse_key)}</span></div>
      <div class="wbw-words" dir="rtl">${words}</div>
    </div>`;
}

async function loadNextWbwPage() {
  const st = wbwState;
  if (!st || st.loading || !st.nextPage) return;
  st.loading = true;
  const list = document.getElementById("wbwVersesList");
  const moreBtn = document.getElementById("wbwLoadMoreWrap");
  const status = document.getElementById("wbwStatusText");
  if (status) status.textContent = "Loading word-by-word meanings...";
  if (moreBtn) moreBtn.style.display = "none";

  let data = null;
  try { data = await getWbwPage(st.kind, st.num, st.nextPage); } catch (e) { data = null; }
  if (wbwState !== st) return; // the reader was closed or switched meanwhile
  st.loading = false;

  if (!data || data.verses.length === 0) {
    if (status) status.innerHTML = `Word-by-word data could not be loaded right now. <button type="button" class="action-btn" style="padding: 4px 12px; font-size: 0.74rem;" onclick="loadNextWbwPage()">↻ Try Again</button>`;
    return;
  }

  if (list) list.insertAdjacentHTML("beforeend", data.verses.map((v, i) => renderWbwVerse(v, st.kind, st.shown + i === 0)).join(""));
  st.shown += data.verses.length;
  const p = data.pagination || {};
  st.total = p.total_records || st.total;
  st.nextPage = p.next_page || null;
  if (data.source) st.source = data.source;

  if (status) status.textContent = st.total ? `Showing ${st.shown} of ${st.total} Ayahs` : `Showing ${st.shown} Ayahs`;
  const src = document.getElementById("wbwSourceText");
  if (src && st.source) src.textContent = st.source;
  if (moreBtn) moreBtn.style.display = st.nextPage ? "block" : "none";

  // Quietly fetch the following page so "Load next" feels instant (one page ahead only).
  if (st.nextPage) {
    const prefetch = () => { if (wbwState === st) getWbwPage(st.kind, st.num, st.nextPage).catch(() => {}); };
    if ("requestIdleCallback" in window) requestIdleCallback(prefetch, { timeout: 4000 });
    else setTimeout(prefetch, 1500);
  }
}

function playWbwWord(btn) {
  const path = btn && btn.dataset ? btn.dataset.audio : "";
  if (!path || !/^wbw\/[\w\/.-]+\.mp3$/.test(path)) return;
  if (wbwAudioObj) { wbwAudioObj.pause(); wbwAudioObj = null; }
  if (currentAyahAudioObj) { currentAyahAudioObj.pause(); currentAyahAudioObj = null; }
  document.querySelectorAll(".wbw-word.playing").forEach(el => el.classList.remove("playing"));
  btn.classList.add("playing");
  wbwAudioObj = new Audio(WBW_AUDIO_BASE + path);
  wbwAudioObj.onended = () => btn.classList.remove("playing");
  wbwAudioObj.onerror = () => { btn.classList.remove("playing"); showToast("Word audio is not available right now."); };
  wbwAudioObj.play().catch(() => btn.classList.remove("playing"));
}

function toggleWordByWord(kind, num, hideIds) {
  const view = document.getElementById("wbwView");
  const btn = document.getElementById("wbwToggleBtn");
  if (!view) return;

  // Turning WBW off: restore the normal reader exactly as it was.
  if (wbwState && view.style.display !== "none") {
    view.style.display = "none";
    (wbwState.hiddenIds || []).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = wbwState.prevDisplay[id] || "";
    });
    if (wbwAudioObj) { wbwAudioObj.pause(); wbwAudioObj = null; }
    if (btn) { btn.classList.remove("active"); btn.innerHTML = "Word by Word"; }
    wbwState = null;
    view.innerHTML = "";
    return;
  }

  requestPersistentStorageOnce();
  const prevDisplay = {};
  (hideIds || []).forEach(id => {
    const el = document.getElementById(id);
    if (el) { prevDisplay[id] = el.style.display; el.style.display = "none"; }
  });
  wbwState = { kind, num, nextPage: 1, shown: 0, total: 0, loading: false, source: "", hiddenIds: hideIds || [], prevDisplay };
  if (btn) { btn.classList.add("active"); btn.innerHTML = "Full Ayahs"; }

  view.innerHTML = `
    <div class="wbw-intro">
      Tap any word to hear it. Each word shows the Arabic, its Urdu meaning, the Roman Urdu meaning (auto-converted) and its pronunciation.
    </div>
    <div id="wbwVersesList" class="wbw-verses-list"></div>
    <div id="wbwLoadMoreWrap" class="parah-load-more" style="display: none;">
      <button type="button" onclick="loadNextWbwPage()" class="primary-btn" style="padding: 11px 26px;"><span>Load next 50 Ayahs</span></button>
    </div>
    <p id="wbwStatusText" class="parah-progress-text"></p>
    <p class="parah-source-note">
      Word-by-word data &amp; word audio: Quran.com by Quran Foundation (<span id="wbwSourceText">Quran.com</span>). Roman Urdu meanings are auto-converted from the Urdu word meanings.
    </p>`;
  view.style.display = "block";
  loadNextWbwPage();
}

// 4 Authentic Hadith Collections Registry & Reader
const AuthenticHadithRegistry = {
  "bukhari": {
    name: "Sahih al-Bukhari",
    arabic: "صحيح البخاري",
    author: "Imam Muhammad al-Bukhari (رحمه الله)",
    hadiths: [
      {
        num: 1,
        arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
        urdu: "اعمال کا دارومدار نیتوں پر ہے اور ہر انسان کے لیے وہی ہے جس کی اس نے نیت کی۔",
        english: "Actions are but by intention and every man shall have only that which he intended.",
        reference: "Sahih al-Bukhari 1"
      },
      {
        num: 13,
        arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
        urdu: "تم میں سے کوئی شخص اس وقت تک مومن نہیں ہو سکتا جب تک وہ اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔",
        english: "None of you truly believes until he loves for his brother what he loves for himself.",
        reference: "Sahih al-Bukhari 13"
      },
      {
        num: 5027,
        arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ",
        urdu: "تم میں سے بہترین شخص وہ ہے جس نے قرآن سیکھا اور دوسروں کو سکھایا۔",
        english: "The best among you are those who learn the Qur'an and teach it.",
        reference: "Sahih al-Bukhari 5027"
      }
    ]
  },
  "muslim": {
    name: "Sahih Muslim",
    arabic: "صحيح مسلم",
    author: "Imam Muslim ibn al-Hajjaj (رحمه الله)",
    hadiths: [
      {
        num: 223,
        arabic: "الطُّهُورُ شَطْرُ الإِيمَانِ وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ",
        urdu: "پاکیزگی نصف ایمان ہے، اور 'الحمد لله' میزان کو بھر دیتا ہے۔",
        english: "Cleanliness is half of faith and 'Alhamdulillah' (Praise be to Allah) fills the scale.",
        reference: "Sahih Muslim 223"
      },
      {
        num: 2699,
        arabic: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ",
        urdu: "جس نے کسی مسلمان کی دنیاوی تکلیف دور کی، اللہ تعالی قیامت کے دن اس کی تکلیفوں میں سے ایک تکلیف دور فرمائے گا۔",
        english: "Whoever relieves a believer of a distress from the distresses of this world, Allah will relieve him of a distress from the distresses of the Day of Resurrection.",
        reference: "Sahih Muslim 2699"
      }
    ]
  },
  "tirmidhi": {
    name: "Jami' at-Tirmidhi",
    arabic: "جامع الترمذي",
    author: "Imam Abu 'Isa at-Tirmidhi (رحمه الله)",
    hadiths: [
      {
        num: 2910,
        arabic: "مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالحَسَنَةُ بِعَشْرِ أَمْثَالِهَا، لَا أَقُولُ الم حَرْفٌ، وَلَكِنْ أَلِفٌ حَرْفٌ وَلاَمٌ حَرْفٌ وَمِيمٌ حَرْفٌ",
        urdu: "جس نے اللہ کی کتاب کا ایک حرف پڑھا اس کے لیے ایک نیکی ہے، اور ایک نیکی کا ثواب دس گنا ملتا ہے۔ میں یہ نہیں کہتا کہ 'الم' ایک حرف ہے، بلکہ الف ایک حرف ہے، لام ایک حرف ہے اور میم ایک حرف ہے۔",
        english: "Whoever recites a letter from the Book of Allah, he will receive one good deed, and one good deed receives a tenfold reward. I do not say that Alif-Lam-Meem is one letter, but Alif is a letter, Lam is a letter and Meem is a letter.",
        reference: "Jami' at-Tirmidhi 2910 • Hasan Sahih"
      },
      {
        num: 1956,
        arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
        urdu: "اپنے بھائی کے سامنے تمہارا مسکرانا تمہارے لیے صدقہ ہے۔",
        english: "Your smiling in the face of your brother is charity for you.",
        reference: "Jami' at-Tirmidhi 1956 • Hasan"
      }
    ]
  },
  "abudawood": {
    name: "Sunan Abi Dawood",
    arabic: "سنن أبي داود",
    author: "Imam Abu Dawood as-Sijistani (رحمه الله)",
    hadiths: [
      {
        num: 1479,
        arabic: "إِنَّ الدُّعَاءَ هُوَ الْعِبَادَةُ",
        urdu: "بے شک دعا ہی عبادت ہے۔",
        english: "Verily, supplication (Dua) is worship itself.",
        reference: "Sunan Abi Dawood 1479 • Sahih"
      },
      {
        num: 4941,
        arabic: "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ",
        urdu: "رحم کرنے والوں پر رحمن رحم فرماتا ہے۔ تم زمین والوں پر رحم کرو، آسمان والا تم پر رحم کرے گا۔",
        english: "The merciful will be shown mercy by the Most Merciful. Be merciful to those on the earth and the One in the heavens will have mercy upon you.",
        reference: "Sunan Abi Dawood 4941 • Sahih"
      }
    ]
  }
};

const HADITH_API_BASE = "https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/";
const HADITH_PROXY_BASE = `${SUKUN_WORKER_ENDPOINT}/api/hadith/`;

// Fetch a hadith-api JSON file through the Sukun Worker (30-day edge cache).
// Falls back to the direct GitHub source only if the Worker is unreachable or errors (not on a 404).
async function fetchHadithJson(path) {
  try {
    const res = await fetch(HADITH_PROXY_BASE + path);
    if (res.ok) return await res.json();
    if (res.status === 404) return null;
  } catch (e) {
    console.warn("Hadith proxy unavailable, using direct source:", e);
  }
  try {
    const direct = await fetch(HADITH_API_BASE + path);
    return direct.ok ? await direct.json() : null;
  } catch (e) {
    return null;
  }
}

const HadithCollectionMeta = {
  "bukhari": {
    id: "bukhari",
    slug: "bukhari",
    name: "Sahih al-Bukhari",
    arabic: "صحيح البخاري",
    author: "Imam Muhammad al-Bukhari (رحمه الله)",
    totalHadiths: 7563,
    status: "Highest Authenticity (الأصح بعد القرآن)"
  },
  "muslim": {
    id: "muslim",
    slug: "muslim",
    name: "Sahih Muslim",
    arabic: "صحيح مسلم",
    author: "Imam Muslim ibn al-Hajjaj (رحمه الله)",
    totalHadiths: 7500,
    status: "Sahih (Authentic)"
  },
  "tirmidhi": {
    id: "tirmidhi",
    slug: "tirmidhi",
    name: "Jami' at-Tirmidhi",
    arabic: "جامع الترمذي",
    author: "Imam Abu 'Isa at-Tirmidhi (رحمه الله)",
    totalHadiths: 3956,
    status: "Sunan & Fiqh Classification"
  },
  "abudawood": {
    id: "abudawood",
    slug: "abudawud",
    name: "Sunan Abi Dawood",
    arabic: "سنن أبي داود",
    author: "Imam Abu Dawood as-Sijistani (رحمه الله)",
    totalHadiths: 5274,
    status: "Core Sunan Collection"
  }
};

let currentHadithBook = "bukhari";
let currentHadithSection = 1;

// ---------- Hadith reader: one clean column (book + chapter on top, Arabic, one translation, Previous/Next) ----------
const HADITH_BOOK_ORDER = ["bukhari", "muslim", "tirmidhi", "abudawood"];

function hadithTranslationHtml(urdu, english) {
  const show = key => (activeReaderLang === key || activeReaderLang === 'all');
  const block = (key, cls, inner) => `<div class="translation-block ${cls} ${show(key) ? '' : 'hidden'}" style="display:${show(key) ? 'block' : 'none'};">${inner}</div>`;
  const roman = urdu ? transliterateUrduToHinglish(urdu) : '';
  return [
    block('roman', 'block-roman block-hinglish', roman
      ? `<p class="hd-trans hd-roman">${escapeHtml(roman)}</p>${urduSayBtnHtml()}<details class="hd-urdu-peek"><summary>Read in Urdu script</summary><p class="hd-trans hd-urdu" lang="ur" dir="rtl">${escapeHtml(urdu)}</p></details>`
      : `<p class="hd-trans hd-missing">Roman Urdu is not available for this Hadith.</p>`),
    block('urdu', 'block-urdu', urdu ? `<p class="hd-trans hd-urdu" lang="ur" dir="rtl">${escapeHtml(urdu)}</p>` : `<p class="hd-trans hd-missing">Urdu is not available for this Hadith.</p>`),
    block('english', 'block-english', english ? `<p class="hd-trans hd-english">${escapeHtml(english)}</p>` : `<p class="hd-trans hd-missing">English is not available for this Hadith.</p>`)
  ].join('');
}

// One Hadith as a flat item: number + two small icon buttons, Arabic, the chosen translation.
function renderHadithItem(h, meta) {
  const id = `hadithText_${h.num}`;
  const ref = h.reference || `${meta.name} ${h.num}`;
  return `
    <article class="hd-item" id="hadith_${h.num}">
      <div class="hd-item-top">
        <span class="hd-num">Hadith ${h.num}</span>
        <div class="hd-item-actions">
          <button type="button" class="hd-voice-btn tts-ar" onclick="playHadithAudio('${id}', this)" title="Listen in Arabic" aria-label="Listen to Hadith ${h.num} in Arabic"><svg class="ico"><use href="#i-volume"/></svg><span>Arabic</span></button>
          ${h.urdu ? `<button type="button" class="hd-voice-btn tts-ur" onclick="playHadithUrdu(${Number(h.num) || 0}, this)" title="Listen in Urdu" aria-label="Listen to Hadith ${h.num} in Urdu"><svg class="ico"><use href="#i-volume"/></svg><span>Urdu</span></button>` : ''}
          <button type="button" class="hd-icon-btn" onclick="copySingleAyahText('${id}')" title="Copy" aria-label="Copy Hadith ${h.num}"><svg class="ico"><use href="#i-copy"/></svg></button>
        </div>
      </div>
      <p class="hd-arabic" id="${id}" lang="ar" dir="rtl">${escapeHtml(h.arabic || '')}</p>
      ${hadithTranslationHtml(h.urdu || '', h.english || '')}
      <p class="hd-ref">${escapeHtml(ref)}</p>
    </article>`;
}

function hadithLangSwitchHtml() {
  const btn = (key, label) => `<button type="button" onclick="setReaderTranslationLang('${key}')" id="langBtn_${key}" class="hd-seg-btn ${activeReaderLang === key ? 'active' : ''}">${label}</button>`;
  return `<div class="hd-seg" role="group" aria-label="Translation">${btn('roman', 'Roman Urdu')}${btn('urdu', 'اردو')}${btn('english', 'English')}</div>`;
}

function openHadithModal(collectionId = "bukhari", sectionId = 1) {
  if (collectionId === "abudawud") collectionId = "abudawood";
  currentHadithBook = collectionId;
  currentHadithSection = parseInt(sectionId, 10) || 1;
  // One translation at a time keeps the page calm; "Show all" stays a Quran-only option.
  if (activeReaderLang === 'all') activeReaderLang = 'roman';

  currentModalContext = 'hadith';
  updateModalBackButton('hadith');
  pushModalHistoryState('hadith');

  const meta = HadithCollectionMeta[collectionId] || HadithCollectionMeta["bukhari"];
  const modal = document.getElementById("globalModal");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");

  const modalContent = document.querySelector("#globalModal .modal-content");
  if (modalContent) modalContent.classList.add("quran-reader-modal");

  const allSectionsMap = (typeof SukunHadithSectionsIndex !== 'undefined') ? SukunHadithSectionsIndex : (window.SukunHadithSectionsIndex || {});
  const bookSections = allSectionsMap[meta.slug] || allSectionsMap[collectionId] || {};

  title.innerHTML = `
    <div class="hd-title">
      <span class="hd-title-name">${meta.name}</span>
      <span class="hd-title-sub"><bdi lang="ar">${meta.arabic}</bdi> · ${meta.totalHadiths.toLocaleString()} Hadiths</span>
    </div>`;

  const sectionEntries = Object.entries(bookSections).filter(([id, name]) => id !== "0" && name && name.trim());
  const chapterOptions = sectionEntries.map(([id, name]) =>
    `<option value="${id}" ${parseInt(id, 10) === currentHadithSection ? 'selected' : ''}>${id}. ${escapeHtml(name)}</option>`).join('');
  const bookOptions = HADITH_BOOK_ORDER.map(id => {
    const m = HadithCollectionMeta[id];
    return m ? `<option value="${id}" ${id === collectionId ? 'selected' : ''}>${m.name}</option>` : '';
  }).join('');

  body.innerHTML = `
    <div class="hd-reader">
      <div class="hd-toolbar">
        <label class="hd-field hd-field-book">
          <span>Book</span>
          <select id="hadithBookSelect" onchange="openHadithModal(this.value, 1)">${bookOptions}</select>
        </label>
        <label class="hd-field hd-field-chapter">
          <span>Chapter</span>
          <select id="hadithChapterSelect" onchange="loadHadithChapter('${collectionId}', this.value)">${chapterOptions}</select>
        </label>
        <form class="hd-field hd-field-jump" onsubmit="event.preventDefault(); jumpToHadithNumber('${collectionId}');">
          <span>Hadith no.</span>
          <div class="hd-jump">
            <input type="number" id="hadithJumpInput" inputmode="numeric" placeholder="1–${meta.totalHadiths}" min="1" max="${meta.totalHadiths}" aria-label="Go to Hadith number">
            <button type="submit" class="hd-go" aria-label="Open Hadith">Go</button>
          </div>
        </form>
      </div>
      <div class="hd-langbar">${hadithLangSwitchHtml()}</div>
      <div id="hadithFeedContainer" class="hd-feed"></div>
    </div>`;

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";

  loadHadithChapter(collectionId, currentHadithSection);
}

function hadithLoadingHtml(text) {
  return `<div class="hd-loading"><div class="ai-loading-spinner"></div><p>${text}</p></div>`;
}

function scrollHadithReaderTop() {
  const body = document.getElementById("modalBody");
  const scroller = body ? (body.closest(".modal-content") || body) : null;
  if (scroller) scroller.scrollTop = 0;
  if (body) body.scrollTop = 0;
}

// Long chapters (Muslim has 400+ Hadiths in one) are shown 25 at a time, so phones stay fast.
const HADITH_PAGE_SIZE = 25;
let hadithChapterState = null;

function updateHadithMoreButton() {
  const wrap = document.getElementById("hadithMoreWrap");
  if (!wrap || !hadithChapterState) return;
  const left = hadithChapterState.items.length - hadithChapterState.shown;
  wrap.innerHTML = left > 0
    ? `<button type="button" class="hd-pager-btn hd-more-btn" onclick="showMoreHadiths()">Load ${Math.min(HADITH_PAGE_SIZE, left)} more Hadiths <span class="hd-more-left">(${left} left)</span></button>`
    : "";
}

function showMoreHadiths() {
  const st = hadithChapterState;
  const list = document.getElementById("hadithChapterList");
  if (!st || !list || st.collectionId !== currentHadithBook || st.sectionId !== currentHadithSection) return;
  const meta = HadithCollectionMeta[st.collectionId] || HadithCollectionMeta["bukhari"];
  const next = st.items.slice(st.shown, st.shown + HADITH_PAGE_SIZE);
  list.insertAdjacentHTML("beforeend", next.map(h => renderHadithItem(h, meta)).join(""));
  st.shown += next.length;
  updateHadithMoreButton();
}

// Shared by chapter loads and Hadith-number jumps: only the latest request may draw the feed.
let hadithRequestToken = 0;

async function loadHadithChapter(collectionId, sectionId) {
  const requestToken = ++hadithRequestToken;
  currentHadithBook = collectionId;
  currentHadithSection = parseInt(sectionId, 10) || 1;
  sectionId = currentHadithSection;

  const meta = HadithCollectionMeta[collectionId] || HadithCollectionMeta["bukhari"];
  const slug = meta.slug;
  const feed = document.getElementById("hadithFeedContainer");
  if (!feed) return;

  const allSectionsMap = (typeof SukunHadithSectionsIndex !== 'undefined') ? SukunHadithSectionsIndex : (window.SukunHadithSectionsIndex || {});
  const bookSections = allSectionsMap[slug] || {};
  const chapterName = bookSections[sectionId] || `Chapter ${sectionId}`;
  const sectionIds = Object.keys(bookSections).map(Number).filter(n => n > 0).sort((a, b) => a - b);
  const lastSection = sectionIds.length ? sectionIds[sectionIds.length - 1] : Infinity;

  const select = document.getElementById("hadithChapterSelect");
  if (select) select.value = String(sectionId);
  feed.innerHTML = hadithLoadingHtml(`Loading ${escapeHtml(chapterName)}…`);

  const navHtml = () => `
    <nav class="hd-pager" aria-label="Chapters">
      ${sectionId > 1 ? `<button type="button" class="hd-pager-btn" onclick="loadHadithChapter('${collectionId}', ${sectionId - 1}); scrollHadithReaderTop();">← Previous chapter</button>` : '<span></span>'}
      ${sectionId < lastSection ? `<button type="button" class="hd-pager-btn hd-pager-next" onclick="loadHadithChapter('${collectionId}', ${sectionId + 1}); scrollHadithReaderTop();">Next chapter →</button>` : '<span></span>'}
    </nav>`;

  try {
    const [araRes, urdRes, engRes] = await Promise.all([
      fetchHadithJson(`ara-${slug}/sections/${sectionId}.json`),
      fetchHadithJson(`urd-${slug}/sections/${sectionId}.json`),
      fetchHadithJson(`eng-${slug}/sections/${sectionId}.json`),
      ensureUrduRomanDict()
    ]);
    if (requestToken !== hadithRequestToken) return;

    if (!araRes || !araRes.hadiths || araRes.hadiths.length === 0) {
      throw new Error("No Hadiths returned from repository");
    }

    const urdMap = new Map();
    if (urdRes && urdRes.hadiths) urdRes.hadiths.forEach(h => urdMap.set(h.hadithnumber, cleanHadithUrdu(h.text)));
    const engMap = new Map();
    if (engRes && engRes.hadiths) engRes.hadiths.forEach(h => engMap.set(h.hadithnumber, h.text));

    const hadithItems = araRes.hadiths.map(h => ({
      num: h.hadithnumber,
      arabic: h.text,
      urdu: urdMap.get(h.hadithnumber) || '',
      english: engMap.get(h.hadithnumber) || ''
    }));

    // Stale response (the reader moved on while this chapter was loading)
    if (currentHadithBook !== collectionId || currentHadithSection !== sectionId) return;

    feed.innerHTML = `
      <header class="hd-chapter">
        <span class="hd-chapter-kicker">Chapter ${sectionId}</span>
        <h3 class="hd-chapter-name">${escapeHtml(chapterName)}</h3>
        <span class="hd-chapter-count">${hadithItems.length} Hadiths</span>
      </header>
      <div class="hd-list" id="hadithChapterList">${hadithItems.slice(0, HADITH_PAGE_SIZE).map(h => renderHadithItem(h, meta)).join('')}</div>
      <div id="hadithMoreWrap" class="hd-more"></div>
      ${navHtml()}`;
    hadithChapterState = { collectionId, sectionId, items: hadithItems, shown: Math.min(HADITH_PAGE_SIZE, hadithItems.length) };
    updateHadithMoreButton();
  } catch (err) {
    console.warn("Hadith chapter load error:", err);
    if (requestToken !== hadithRequestToken) return;
    if (currentHadithBook !== collectionId || currentHadithSection !== sectionId) return;
    const fallbackCollection = AuthenticHadithRegistry[collectionId] || AuthenticHadithRegistry["bukhari"];
    feed.innerHTML = `
      <div class="hd-notice">
        <p>This chapter could not be loaded. Check your internet connection and try again. Meanwhile, here are a few well-known Hadiths from ${meta.name}.</p>
        <button type="button" class="hd-pager-btn" onclick="loadHadithChapter('${collectionId}', ${sectionId})">Try again</button>
      </div>
      <div class="hd-list">${fallbackCollection.hadiths.map(h => renderHadithItem(h, meta)).join('')}</div>`;
  }
}

async function jumpToHadithNumber(collectionId) {
  const input = document.getElementById("hadithJumpInput");
  if (!input) return;
  const num = parseInt(input.value, 10);
  if (!num || num < 1) {
    showToast("Please enter a valid Hadith number.");
    return;
  }

  const meta = HadithCollectionMeta[collectionId] || HadithCollectionMeta["bukhari"];
  const slug = meta.slug;
  const feed = document.getElementById("hadithFeedContainer");
  if (!feed) return;

  const requestToken = ++hadithRequestToken;
  feed.innerHTML = hadithLoadingHtml(`Loading Hadith ${num}…`);

  try {
    const [araRes, urdRes, engRes] = await Promise.all([
      fetchHadithJson(`ara-${slug}/${num}.json`),
      fetchHadithJson(`urd-${slug}/${num}.json`),
      fetchHadithJson(`eng-${slug}/${num}.json`),
      ensureUrduRomanDict()
    ]);
    if (requestToken !== hadithRequestToken) return;

    if (!araRes || !araRes.hadiths || !araRes.hadiths[0]) {
      throw new Error("Hadith not found");
    }

    const item = {
      num,
      arabic: araRes.hadiths[0].text,
      urdu: (urdRes && urdRes.hadiths && urdRes.hadiths[0]) ? cleanHadithUrdu(urdRes.hadiths[0].text) : '',
      english: (engRes && engRes.hadiths && engRes.hadiths[0]) ? engRes.hadiths[0].text : ''
    };
    const chapterName = araRes.metadata ? (Object.values(araRes.metadata.section || {})[0] || '') : '';
    const go = n => `document.getElementById('hadithJumpInput').value = ${n}; jumpToHadithNumber('${collectionId}'); scrollHadithReaderTop();`;

    feed.innerHTML = `
      <header class="hd-chapter">
        <span class="hd-chapter-kicker">Hadith ${num}</span>
        ${chapterName ? `<h3 class="hd-chapter-name">${escapeHtml(chapterName)}</h3>` : ''}
        <button type="button" class="hd-link-btn" onclick="loadHadithChapter('${collectionId}', currentHadithSection || 1)">Back to chapter</button>
      </header>
      <div class="hd-list">${renderHadithItem(item, meta)}</div>
      <nav class="hd-pager" aria-label="Hadiths">
        ${num > 1 ? `<button type="button" class="hd-pager-btn" onclick="${go(num - 1)}">← Hadith ${num - 1}</button>` : '<span></span>'}
        ${num < meta.totalHadiths ? `<button type="button" class="hd-pager-btn hd-pager-next" onclick="${go(num + 1)}">Hadith ${num + 1} →</button>` : '<span></span>'}
      </nav>`;
  } catch (err) {
    if (requestToken !== hadithRequestToken) return;
    showToast(`Could not find Hadith ${num} in ${meta.name}.`);
    loadHadithChapter(collectionId, currentHadithSection || 1);
  }
}

// Listening carries on to the next Hadith of the chapter (loading more when needed) until the same
// button is pressed again, which stops it.
function nextHadithVoiceBtn(btn, cls) {
  const item = btn ? btn.closest(".hd-item") : null;
  if (!item) return null;
  const find = () => {
    const items = [...document.querySelectorAll(".hd-item")];
    for (let i = items.indexOf(item) + 1; i < items.length; i++) {
      const b = items[i].querySelector(".hd-voice-btn." + cls);
      if (b) return b;
    }
    return null;
  };
  let next = find();
  const more = document.querySelector("#hadithMoreWrap .hd-more-btn");
  if (!next && more && typeof showMoreHadiths === "function") { showMoreHadiths(); next = find(); }
  return next;
}

function continueHadithVoice(btn, cls) {
  return () => {
    const next = nextHadithVoiceBtn(btn, cls);
    if (!next) { showToast("That was the last Hadith here."); return; }
    const item = next.closest(".hd-item");
    if (item) item.scrollIntoView({ behavior: "smooth", block: "start" });
    next.click();
  };
}

function playHadithAudio(elemId, btn) {
  const elem = document.getElementById(elemId);
  if (!elem) return;
  if (!speakInVoice(elem.textContent, "ar", btn, btn ? continueHadithVoice(btn, "tts-ar") : null)) showToast("Your device has no Arabic voice, so this Hadith cannot be read aloud here.");
}

// "Listen in Urdu" under an Urdu translation (Quran Ayah or Dua). Hidden when the device has
// no Urdu voice (body.has-ur-voice), so Urdu is never read by an English or Hindi voice.
function urduSayBtnHtml() {
  return '<button type="button" class="ur-say-btn tts-ur" onclick="sayUrduNear(this)" title="Listen in Urdu" aria-label="Listen to the Urdu translation"><svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg><span>Listen in Urdu</span></button>';
}

// Under Roman Urdu the button reads the matching Urdu-script text (an Urdu voice cannot read Latin script well).
function sayUrduNear(btn) {
  const box = btn ? btn.closest(".translation-block, .translation-urdu-card, .translation-hinglish-card") : null;
  const pick = scope => scope ? scope.querySelector(".ayah-urdu-text, .translation-urdu, .hd-urdu") : null;
  const el = pick(box) || pick(box && box.parentElement);
  const text = el ? el.textContent.trim() : "";
  if (!text) { showToast("There is no Urdu translation here."); return; }
  if (hifzPlayer.playing) { clearTimeout(hifzPlayer.timer); hifzPlayer.audio.pause(); hifzPlayer.playing = false; hifzUi("Paused", false); }
  if (!speakInVoice(text, "ur", btn)) showToast("Your device has no Urdu voice, so the Urdu cannot be read aloud here.");
}

// The Urdu translation is read only by an Urdu voice (never an English one).
function playHadithUrdu(num, btn) {
  const item = btn ? btn.closest(".hd-item") : document.getElementById("hadith_" + num);
  const urdu = item ? item.querySelector(".hd-urdu") : null;
  if (!urdu || !urdu.textContent.trim()) { showToast("Urdu is not available for this Hadith."); return; }
  if (!speakInVoice(urdu.textContent, "ur", btn, btn ? continueHadithVoice(btn, "tts-ur") : null)) showToast("Your device has no Urdu voice, so the Urdu cannot be read aloud here.");
}

// ==========================================================================
// 15. OFF-CANVAS QURAN & HADITH DRAWER CONTROLLERS
// ==========================================================================
// From an Explore card (focus = true) the drawer shows only that section, with its own title
// and no tab bar. From the header's Library button it keeps all three tabs.
const DRAWER_FOCUS_TITLES = {
  surahs: ["Quran · 114 Surahs", "Tap a Surah to read it with translation and audio"],
  parahs: ["Parahs · 30 Juz", "Read or listen to the Quran one Parah at a time"],
  hadith: ["Hadith · 4 Books", "Sahih al-Bukhari, Sahih Muslim and more"]
};
let drawerDefaultTitles = null, drawerFocusOn = false;
function setDrawerFocus(tab, focus) {
  const drawer = document.getElementById("quranDrawer");
  const h = drawer ? drawer.querySelector(".drawer-heading") : null, sub = drawer ? drawer.querySelector(".drawer-subheading") : null;
  if (!drawer || !h || !sub) return;
  if (!drawerDefaultTitles) drawerDefaultTitles = [h.textContent, sub.textContent];
  const t = focus && DRAWER_FOCUS_TITLES[tab];
  drawer.classList.toggle("is-focus", !!t);
  drawerFocusOn = !!t;
  h.textContent = t ? t[0] : drawerDefaultTitles[0];
  sub.textContent = t ? t[1] : drawerDefaultTitles[1];
}

function openQuranDrawer(tab = 'surahs', focus = false) {
  const drawer = document.getElementById("quranDrawer");
  const overlay = document.getElementById("quranDrawerOverlay");
  setDrawerFocus(tab, focus);
  if (drawer) drawer.classList.add("open");
  if (overlay) overlay.classList.add("active");
  document.body.style.overflow = "hidden";
  switchDrawerTab(tab);
  try {
    if (!window.history.state || !window.history.state.sukunDrawerOpen) {
      window.history.pushState({ sukunDrawerOpen: true, tab: tab }, '');
    }
  } catch (e) {}
}

function closeQuranDrawer() {
  const drawer = document.getElementById("quranDrawer");
  const overlay = document.getElementById("quranDrawerOverlay");
  if (drawer) drawer.classList.remove("open");
  if (overlay) overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

function switchDrawerTab(tab) {
  const tabs = ['surahs', 'parahs', 'hadith', 'qsearch'];
  tabs.forEach(t => {
    const btn = document.getElementById('drawerTab' + t.charAt(0).toUpperCase() + t.slice(1));
    const view = document.getElementById('drawer' + t.charAt(0).toUpperCase() + t.slice(1) + 'View');
    if (btn) btn.classList.toggle('active', t === tab);
    if (view) {
      view.style.display = (t === tab) ? 'block' : 'none';
    }
  });

  const filterInput = document.getElementById("drawerFilterInput");
  if (filterInput) {
    filterInput.placeholder = tab === 'qsearch'
      ? "Type a word to search the Quran (e.g. mercy, patience, رحمت)..."
      : "Filter by name, number, or keyword...";
  }
  const query = filterInput ? filterInput.value.trim() : "";

  if (tab === 'surahs') renderDrawerSurahs(query);
  else if (tab === 'parahs') renderDrawerParahs(query);
  else if (tab === 'hadith') renderDrawerHadith(query);
  else if (tab === 'qsearch') openQuranWordSearch(query);
}

let _qsearchLoadPromise = null;
async function openQuranWordSearch(query) {
  if (!window.SukunQuranSearch) {
    if (!_qsearchLoadPromise) {
      _qsearchLoadPromise = new Promise((resolve, reject) => {
        if (!document.getElementById("skQsearchCss")) {
          const link = document.createElement("link");
          link.id = "skQsearchCss";
          link.rel = "stylesheet";
          link.href = "assets/css/quran-search.css?v=1";
          document.head.appendChild(link);
        }
        const s = document.createElement("script");
        s.src = "assets/js/quran-search.js?v=1";
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => {
          _qsearchLoadPromise = null;
          reject(new Error("Could not load Quran search module."));
        };
        document.head.appendChild(s);
      });
    }
    try {
      await _qsearchLoadPromise;
    } catch (e) {
      const box = document.getElementById("drawerQsearchResults");
      if (box) box.textContent = "Could not load Quran search right now.";
      return;
    }
  }
  if (window.SukunQuranSearch && typeof window.SukunQuranSearch.onQuery === "function") {
    window.SukunQuranSearch.onQuery(query);
  }
}

function filterDrawerContent(q) {
  const activeTabBtn = document.querySelector(".drawer-tab-btn.active");
  if (activeTabBtn) {
    if (activeTabBtn.id === "drawerTabSurahs") renderDrawerSurahs(q);
    else if (activeTabBtn.id === "drawerTabParahs") renderDrawerParahs(q);
    else if (activeTabBtn.id === "drawerTabHadith") renderDrawerHadith(q);
    else if (activeTabBtn.id === "drawerTabQsearch") openQuranWordSearch(q);
  }
}

// Registry Helper Getters (Guaranteed Fallback Across Scopes & Environments)
function getGlobalSurahs() {
  if (typeof SukunAllSurahsIndex !== 'undefined' && Array.isArray(SukunAllSurahsIndex) && SukunAllSurahsIndex.length > 0) {
    return SukunAllSurahsIndex;
  }
  if (typeof window !== 'undefined' && window.SukunAllSurahsIndex && Array.isArray(window.SukunAllSurahsIndex) && window.SukunAllSurahsIndex.length > 0) {
    return window.SukunAllSurahsIndex;
  }
  return [];
}

function getGlobalParahs() {
  if (typeof SukunAllParahsIndex !== 'undefined' && Array.isArray(SukunAllParahsIndex) && SukunAllParahsIndex.length > 0) {
    return SukunAllParahsIndex;
  }
  if (typeof window !== 'undefined' && window.SukunAllParahsIndex && Array.isArray(window.SukunAllParahsIndex) && window.SukunAllParahsIndex.length > 0) {
    return window.SukunAllParahsIndex;
  }
  return [];
}

function getGlobalHadiths() {
  if (typeof SukunHadithCollectionsIndex !== 'undefined' && Array.isArray(SukunHadithCollectionsIndex) && SukunHadithCollectionsIndex.length > 0) {
    return SukunHadithCollectionsIndex;
  }
  if (typeof window !== 'undefined' && window.SukunHadithCollectionsIndex && Array.isArray(window.SukunHadithCollectionsIndex) && window.SukunHadithCollectionsIndex.length > 0) {
    return window.SukunHadithCollectionsIndex;
  }
  return [];
}

function renderDrawerSurahs(filterQuery = '') {
  const container = document.getElementById("drawerSurahsGrid");
  if (!container) return;
  const allSurahs = getGlobalSurahs();
  // "sureh kahf", "sura mulk", "suratul kahf": the word for Surah itself is not part of the name.
  const q = filterQuery.toLowerCase().trim()
    .replace(/^(suratul|surat-ul|surah-e|surah|surat|sureh|sure|sura|soorah|soorat|soora|sooreh|sorah)\s+/, "")
    .replace(/^سور[ۃةہهت]\s+/, "").trim();

  // Same spelling-tolerant matching as the main search: "yaseen" finds Ya-Sin, "kahaf" finds Al-Kahf.
  const qKeys = q && typeof surahLatinKeys === "function" ? surahLatinKeys(q).filter(k => k.length >= 2) : [];
  const filtered = allSurahs.filter(s => {
    if (!q) return true;
    if (
      s.name.toLowerCase().includes(q) ||
      s.arabic.includes(q) ||
      s.meaning.toLowerCase().includes(q) ||
      s.number.toString() === q
    ) return true;
    if (!qKeys.length) return false;
    const sKeys = [s.name, ...((typeof SURAH_EXTRA_NAMES !== "undefined" && SURAH_EXTRA_NAMES[s.number]) || [])].flatMap(n => surahLatinKeys(n));
    return sKeys.some(k => qKeys.some(qk => k.startsWith(qk)));
  });

  if (filtered.length === 0) {
    if (!q) {
      container.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 25px;">Loading 114 Sacred Surahs...</p>`;
      setTimeout(() => {
        if (getGlobalSurahs().length > 0) renderDrawerSurahs(filterQuery);
      }, 150);
    } else {
      container.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 25px;">No Surah found matching "${escapeHtml(filterQuery)}".</p>`;
    }
    return;
  }

  // One tap on the row opens the Surah; the small speaker plays its Tilawat.
  container.innerHTML = filtered.map(s => `
      <div class="surah-row">
        <button type="button" class="surah-row-main" onclick="closeQuranDrawer(); openModal('${s.id}')" title="Read Surah ${escapeHtml(s.name)}">
          <span class="surah-row-num">${s.number}</span>
          <span class="surah-row-text">
            <span class="surah-row-name">${escapeHtml(s.name)}</span>
            <span class="surah-row-sub">${escapeHtml(s.meaning)} · ${s.ayahs} Ayahs</span>
          </span>
          <span class="surah-row-arabic" lang="ar" dir="rtl">${s.arabic}</span>
        </button>
        <button type="button" class="hd-icon-btn surah-row-listen" onclick="playDrawerSurah(${Number(s.number)}, '${s.name.replace(/'/g, "\\'")}')" title="Listen to Tilawat" aria-label="Listen to Surah ${escapeHtml(s.name)}"><svg class="ico"><use href="#i-volume"/></svg></button>
      </div>`).join('');
}

// ================= RECITER (QARI) CHOICE =================
// Free, verified sources, all Hafs 'an 'Asim, Murattal: EveryAyah (one file per Ayah) and
// mp3quran.net (one file per Surah). The choice is saved on this device.
const SUKUN_RECITERS = [
  { id: "alafasy", name: "Mishary Rashid Alafasy", ayah: "Alafasy_128kbps", surah: "https://cdn.mp3quran.net/audio/mishary-alafasy/r1/" },
  { id: "basit", name: "Abdul Basit Abdus Samad", ayah: "Abdul_Basit_Murattal_192kbps", surah: "https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/" },
  { id: "sudais", name: "Abdur-Rahman As-Sudais", ayah: "Abdurrahmaan_As-Sudais_192kbps", surah: "https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/" },
  { id: "ghamdi", name: "Saad Al-Ghamdi", ayah: "Ghamadi_40kbps", surah: "https://cdn.mp3quran.net/audio/saad-ghamdi/r1/" },
  { id: "maher", name: "Maher Al-Muaiqly", ayah: "MaherAlMuaiqly128kbps", surah: "https://cdn.mp3quran.net/audio/maher-muaiqly/r1/" },
  { id: "husary", name: "Mahmoud Khalil Al-Husary", ayah: "Husary_128kbps", surah: "https://cdn.mp3quran.net/audio/mahmoud-husary/r1/" },
  { id: "minshawi", name: "Muhammad Siddiq Al-Minshawi", ayah: "Minshawy_Murattal_128kbps", surah: "https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/" }
];
const RECITER_KEY = "sukun_reciter_v1";

function getReciter() {
  let id = "";
  try { id = localStorage.getItem(RECITER_KEY) || ""; } catch (e) {}
  return SUKUN_RECITERS.find(r => r.id === id) || SUKUN_RECITERS[0];
}

function surahAudioUrl(surahNum, reciter) {
  return (reciter || getReciter()).surah + String(Number(surahNum)).padStart(3, "0") + ".mp3";
}

function ayahAudioUrl(surahNum, ayahNum, reciter) {
  const pad = n => String(Number(n)).padStart(3, "0");
  return `https://everyayah.com/data/${(reciter || getReciter()).ayah}/${pad(surahNum)}${pad(ayahNum)}.mp3`;
}

function reciterSelectHtml() {
  const cur = getReciter();
  return `<select class="reciter-select" onchange="setReciter(this.value)" aria-label="Choose a reciter (Qari)">${SUKUN_RECITERS.map(r =>
    `<option value="${r.id}"${r.id === cur.id ? " selected" : ""}>${escapeHtml(r.name)}</option>`).join("")}</select>`;
}

function setReciter(id) {
  const r = SUKUN_RECITERS.find(x => x.id === id);
  if (!r) return;
  try { localStorage.setItem(RECITER_KEY, r.id); } catch (e) {}
  document.querySelectorAll(".reciter-select").forEach(s => { s.value = r.id; });
  document.querySelectorAll(".reciter-name").forEach(el => { el.textContent = r.name + " Recitation"; });
  document.querySelectorAll("audio[data-surah-audio]").forEach(au => {
    au.pause();
    au.src = au.dataset.surahAyah ? ayahAudioUrl(au.dataset.surahAudio, au.dataset.surahAyah, r) : surahAudioUrl(au.dataset.surahAudio, r);
  });
  // A Parah that is playing carries on from the same Ayah with the new reciter.
  if (parahPlayer.playing) playParahAyah(parahPlayer.idx);
  if (hifzPlayer.playing) { clearTimeout(hifzPlayer.timer); playHifzStep(); }
  showToast(`Reciter: ${r.name}`);
}

// ---- Whole-Parah recitation: plays every Ayah of the Juz in order (EveryAyah files),
// following along in the reader. (mp3quran.net has one file per Surah, not per Juz.)
const parahPlayer = { audio: null, idx: 0, juz: 0, playing: false, wantPlay: false };

function updateParahPlayerUi(text) {
  const btn = document.getElementById("parahPlayBtn");
  if (btn) btn.innerHTML = parahPlayer.playing ? "<span>⏸ Pause</span>" : `<span>▶ ${parahPlayer.idx > 0 ? "Resume" : "Play Parah"}</span>`;
  const st = document.getElementById("parahPlayStatus");
  if (st && text !== undefined) st.textContent = text;
}

function toggleParahPlay() {
  const reader = activeParahReader;
  if (!reader || !reader.data) {
    parahPlayer.wantPlay = true;
    showToast("The Parah is still loading. It will start playing in a moment.");
    return;
  }
  if (parahPlayer.playing) {
    if (parahPlayer.audio) parahPlayer.audio.pause();
    parahPlayer.playing = false;
    updateParahPlayerUi("Paused");
    return;
  }
  if (parahPlayer.juz !== reader.juzNumber) parahPlayer.idx = 0;
  if (parahPlayer.audio && parahPlayer.audio.src && parahPlayer.juz === reader.juzNumber && parahPlayer.idx > 0) {
    parahPlayer.playing = true;
    parahPlayer.audio.play().catch(() => {});
    updateParahPlayerUi();
  } else {
    playParahAyah(parahPlayer.idx);
  }
}

function stopParahPlayback(message) {
  if (parahPlayer.audio) parahPlayer.audio.pause();
  parahPlayer.playing = false;
  parahPlayer.idx = 0;
  document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing"));
  updateParahPlayerUi(message || "Plays every Ayah of this Parah in order");
}

function playParahAyah(i) {
  const reader = activeParahReader;
  if (!reader || !reader.data) return;
  const list = reader.data.arabic;
  if (i >= list.length) { stopParahPlayback("Finished. May Allah accept it from you."); return; }
  const a = list[i];
  if (currentAyahAudioObj) { currentAyahAudioObj.pause(); currentAyahAudioObj = null; }
  pauseDrawerAudio();
  setAyahSleep("off", true);
  parahPlayer.idx = i;
  parahPlayer.juz = reader.juzNumber;
  parahPlayer.playing = true;
  if (!parahPlayer.audio) parahPlayer.audio = new Audio();
  const au = parahPlayer.audio;
  au.onended = () => { if (parahPlayer.playing) playParahAyah(i + 1); };
  au.onerror = () => {
    if (!parahPlayer.playing) return;
    parahPlayer.playing = false;
    updateParahPlayerUi("The recitation could not be loaded. Please check your internet connection and press Resume.");
  };
  au.src = ayahAudioUrl(a.surah.number, a.numberInSurah);
  au.play().catch(() => {});
  // Make sure the Ayah is on the page, then follow it.
  while (reader.rendered <= i && reader.rendered < list.length) {
    const before = reader.rendered;
    renderNextParahBatch();
    if (reader.rendered <= before) break; // nothing more could be rendered (reader closed): stop, never spin
  }
  document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing"));
  const btn = document.getElementById("readBtn_" + a.number);
  const card = btn && btn.closest(".quran-ayah-card");
  if (card) {
    card.classList.add("is-playing");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  updateParahPlayerUi(`Playing ${a.surah.englishName} ${a.surah.number}:${a.numberInSurah} (${i + 1} of ${list.length})`);
}

// ---- Hifz: repeat one Ayah or a range, as many times as you like (EveryAyah files of the chosen Qari) ----
const hifzPlayer = { audio: null, surah: 0, list: [], i: 0, rep: 0, times: 3, mode: "each", playing: false, timer: 0 };

function hifzBoxHtml(surahNum, count, firstAyah = 1) {
  const n = Math.max(1, Number(count) || 1);
  const first = Math.max(1, Number(firstAyah) || 1), last = first + n - 1;
  const opts = [1, 3, 5, 7, 10, 20].map(v => `<option value="${v}"${v === 3 ? " selected" : ""}>${v} ${v === 1 ? "time" : "times"}</option>`).join("") + `<option value="0">Until I stop</option>`;
  return `<details class="hifz-box" data-hifz-surah="${Number(surahNum)}">
      <summary>Repeat for memorising (Hifz)</summary>
      <div class="hifz-row">
        <label>From Ayah <input type="number" class="hifz-from" min="${first}" max="${last}" value="${first}" inputmode="numeric"></label>
        <label>To Ayah <input type="number" class="hifz-to" min="${first}" max="${last}" value="${first}" inputmode="numeric"></label>
        <label>Repeat <select class="hifz-times">${opts}</select></label>
        <label>How <select class="hifz-mode"><option value="each">Each Ayah, then the next</option><option value="range">The whole range together</option></select></label>
      </div>
      <div class="hifz-row">
        <button type="button" class="primary-btn hifz-play" onclick="toggleHifz(this, ${Number(surahNum)}, ${n}, ${first})"><span>▶ Start</span></button>
        <button type="button" class="action-btn" onclick="stopHifz()">■ Stop</button>
        <span class="hifz-status" role="status">Choose the Ayahs, then press Start.</span>
      </div>
      <div class="hifz-row hifz-test-row">
        <label class="hifz-hide-label"><input type="checkbox" class="hifz-hide" onchange="toggleHifzHide(this)"> Hide the Arabic to test yourself <small>(tap an Ayah to peek)</small></label>
      </div>
      <div class="hifz-row hifz-track-row">
        <label>My Hifz of this Surah <select class="hifz-track" onchange="setHifzStatus(${Number(surahNum)}, this.value)">${hifzStatusOptions(hifzStatusOf(surahNum))}</select></label>
        <span class="hifz-track-sum">${hifzTrackerSummary()}</span>
      </div>
    </details>`;
}

// ---- Hifz tracker: which Surahs are memorised and which need revision (saved on this device) ----
const HIFZ_STATUS_KEY = "sukun_hifz_status_v1";
const HIFZ_STATUSES = [["", "Not started"], ["learning", "Learning"], ["done", "Memorised"], ["revise", "Needs revision"]];
function hifzStatusAll() { try { return JSON.parse(localStorage.getItem(HIFZ_STATUS_KEY) || "{}") || {}; } catch (e) { return {}; } }
function hifzStatusOf(n) { return hifzStatusAll()[Number(n)] || ""; }
function hifzStatusOptions(cur) { return HIFZ_STATUSES.map(([v, t]) => `<option value="${v}"${v === cur ? " selected" : ""}>${t}</option>`).join(""); }
function hifzTrackerSummary() {
  const all = hifzStatusAll();
  const name = n => { const s = (window.SukunAllSurahsIndex || []).find(x => x.number === Number(n)); return s ? s.name : "Surah " + n; };
  const pick = st => Object.keys(all).filter(k => all[k] === st).map(Number).sort((a, b) => a - b);
  const done = pick("done"), rev = pick("revise");
  if (!done.length && !rev.length) return "Mark each Surah as you learn it.";
  const list = a => a.length > 4 ? a.slice(0, 4).map(name).join(", ") + ` and ${a.length - 4} more` : a.map(name).join(", ");
  return [done.length ? `Memorised: ${done.length} (${list(done)})` : "", rev.length ? `To revise: ${rev.length} (${list(rev)})` : ""].filter(Boolean).join(" · ");
}
function setHifzStatus(n, v) {
  const all = hifzStatusAll();
  if (v) all[Number(n)] = v; else delete all[Number(n)];
  try { localStorage.setItem(HIFZ_STATUS_KEY, JSON.stringify(all)); } catch (e) {}
  document.querySelectorAll(".hifz-track-sum").forEach(el => { el.textContent = hifzTrackerSummary(); });
  const label = (HIFZ_STATUSES.find(x => x[0] === v) || HIFZ_STATUSES[0])[1];
  showToast(v ? `Saved: ${label}.` : "Cleared.");
}

// Hide / Peek: the Arabic (and its pronunciation) is hidden; tapping an Ayah shows it until tapped again.
// Shows the Arabic again (the Hifz "hide to test yourself" mode belongs to one reader only).
function clearHifzHide() {
  document.querySelectorAll(".hifz-hidden").forEach(el => el.classList.remove("hifz-hidden"));
  document.querySelectorAll(".is-peek").forEach(el => el.classList.remove("is-peek"));
}

// The Surah player started from the library drawer.
function pauseDrawerAudio() {
  const drawerAudio = document.getElementById("drawerAudioPlayer");
  if (drawerAudio) drawerAudio.pause();
}

function toggleHifzHide(cb) {
  const scope = cb.closest(".modal-content, .quran-slide-drawer, .quran-reader, main") || document.body;
  scope.classList.toggle("hifz-hidden", cb.checked);
  scope.querySelectorAll(".is-peek").forEach(el => el.classList.remove("is-peek"));
  if (cb.checked && !scope._hifzPeek) {
    scope._hifzPeek = true;
    scope.addEventListener("click", e => {
      if (!scope.classList.contains("hifz-hidden")) return;
      const el = e.target.closest(".ayah-arabic-text, .ayah-roman-bar");
      if (!el) return;
      const card = el.closest(".quran-ayah-card");
      if (card) card.classList.toggle("is-peek");
    });
  }
  showToast(cb.checked ? "The Arabic is hidden. Tap an Ayah to peek." : "The Arabic is shown again.");
}

// The order of plays: [[ayah, repetition], ...] ("each" = 1,1,1,2,2,2; "range" = 1,2,1,2,1,2).
function hifzSequence(from, to, times, mode) {
  const a = Math.min(from, to), b = Math.max(from, to), out = [];
  const t = times > 0 ? times : 1;
  if (mode === "range") { for (let r = 1; r <= t; r++) for (let x = a; x <= b; x++) out.push([x, r]); }
  else { for (let x = a; x <= b; x++) for (let r = 1; r <= t; r++) out.push([x, r]); }
  return out;
}

function hifzUi(text, playing) {
  document.querySelectorAll(".hifz-box").forEach(box => {
    const st = box.querySelector(".hifz-status"), btn = box.querySelector(".hifz-play");
    if (st && text !== undefined) st.textContent = text;
    if (btn) btn.innerHTML = playing ? "<span>⏸ Pause</span>" : `<span>▶ ${hifzPlayer.list.length && hifzPlayer.i > 0 ? "Resume" : "Start"}</span>`;
  });
}

function stopHifz(message) {
  clearTimeout(hifzPlayer.timer);
  if (hifzPlayer.audio) hifzPlayer.audio.pause();
  hifzPlayer.playing = false;
  hifzPlayer.list = [];
  hifzPlayer.i = 0;
  document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing"));
  hifzUi(message || "Choose the Ayahs, then press Start.", false);
}

function toggleHifz(btn, surahNum, count, firstAyah = 1) {
  if (hifzPlayer.playing) {
    clearTimeout(hifzPlayer.timer);
    if (hifzPlayer.audio) hifzPlayer.audio.pause();
    hifzPlayer.playing = false;
    hifzUi("Paused", false);
    return;
  }
  pauseDrawerAudio();
  if (hifzPlayer.list.length && hifzPlayer.surah === surahNum && hifzPlayer.i > 0) { hifzPlayer.playing = true; playHifzStep(); return; }
  const box = btn.closest(".hifz-box");
  const first = Math.max(1, Number(firstAyah) || 1), last = first + Math.max(1, Number(count) || 1) - 1;
  const clamp = v => Math.max(first, Math.min(last, Math.round(Number(v)) || first));
  const from = clamp(box.querySelector(".hifz-from").value), to = clamp(box.querySelector(".hifz-to").value);
  box.querySelector(".hifz-from").value = Math.min(from, to);
  box.querySelector(".hifz-to").value = Math.max(from, to);
  const times = Number(box.querySelector(".hifz-times").value);
  const mode = box.querySelector(".hifz-mode").value === "range" ? "range" : "each";
  // Only one recitation at a time.
  document.querySelectorAll("audio[data-surah-audio]").forEach(a => a.pause());
  if (currentAyahAudioObj) { currentAyahAudioObj.pause(); currentAyahAudioObj = null; }
  Object.assign(hifzPlayer, { surah: surahNum, list: hifzSequence(from, to, times, mode), i: 0, times, mode, playing: true });
  playHifzStep();
}

// An Ayah heard in full in the Hifz repeat counts once, like tapping "Mark recited".
function countHifzAyah(surahNum, ayah) {
  if (!activeReading || activeReading.id !== "surah:" + surahNum) return;
  const btn = document.getElementById("readBtn_" + ayah);
  const m = btn && /markAyahRead\(\s*\d+\s*,\s*(\d+)/.exec(btn.getAttribute("onclick") || "");
  if (m) markAyahRead(ayah, Number(m[1]), "", true);
}

function playHifzStep() {
  const h = hifzPlayer;
  if (!h.playing) return;
  if (h.i >= h.list.length) {
    if (h.times === 0) { h.i = 0; } // "Until I stop": go round again
    else { stopHifz("Done. May Allah make it firm in your heart."); return; }
  }
  const [ayah, rep] = h.list[h.i];
  if (!h.audio) h.audio = new Audio();
  const au = h.audio;
  au.onended = () => {
    if (!h.playing) return;
    countHifzAyah(h.surah, ayah);
    h.i++; h.timer = setTimeout(playHifzStep, 700);
  };
  au.onerror = () => { if (!h.playing) return; h.playing = false; hifzUi("The recitation could not be loaded. Please check your internet connection and press Resume.", false); };
  au.src = ayahAudioUrl(h.surah, ayah);
  au.play().catch(() => {});
  document.querySelectorAll(".quran-ayah-card.is-playing").forEach(c => c.classList.remove("is-playing"));
  const save = document.querySelector(`.ayah-save-btn[data-ayah-id="${h.surah}:${ayah}"]`);
  const card = save && save.closest(".quran-ayah-card");
  if (card) { card.classList.add("is-playing"); card.scrollIntoView({ behavior: "smooth", block: "center" }); }
  const total = h.times === 0 ? "" : ` of ${h.times}`;
  hifzUi(`Ayah ${ayah} · time ${rep}${total}`, true);
}


// Starting the full-Surah player pauses the Hifz repeat.
document.addEventListener("play", e => {
  if (hifzPlayer.playing && e.target && e.target.matches && e.target.matches("audio[data-surah-audio]")) {
    clearTimeout(hifzPlayer.timer); hifzPlayer.audio.pause(); hifzPlayer.playing = false; hifzUi("Paused", false);
  }
}, true);

function playDrawerSurah(surahNum, surahName) {
  playDrawerSurahAudio(surahAudioUrl(surahNum), surahName);
}

function playDrawerSurahAudio(audioUrl, surahName) {
  let drawerAudio = document.getElementById("drawerAudioPlayer");
  if (!drawerAudio) {
    drawerAudio = document.createElement("audio");
    drawerAudio.id = "drawerAudioPlayer";
    document.body.appendChild(drawerAudio);
  }
  drawerAudio.src = audioUrl;
  drawerAudio.play().catch(() => {});
  showToast(`Playing Tilawat of ${surahName} (${getReciter().name})...`);
}

function renderDrawerParahs(filterQuery = '') {
  const container = document.getElementById("drawerParahsGrid");
  if (!container) return;
  const allParahs = getGlobalParahs();
  const q = filterQuery.toLowerCase().trim();

  const filtered = allParahs.filter(p => {
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.arabic.includes(q) ||
      p.juzNumber.toString() === q ||
      (p.startSurah && p.startSurah.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    if (!q) {
      container.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 25px;">Loading 30 Sacred Parahs (Juz)...</p>`;
      setTimeout(() => {
        if (getGlobalParahs().length > 0) renderDrawerParahs(filterQuery);
      }, 150);
    } else {
      container.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 25px;">No Parah (Juz) found matching "${escapeHtml(filterQuery)}".</p>`;
    }
    return;
  }

  container.innerHTML = filtered.map(p => {
    const hasanatApprox = (p.ayahsCount || 200) * 45 * 10;
    return `
      <div class="drawer-item-card">
        <div class="drawer-item-left">
          <div class="drawer-item-num">Juz ${p.juzNumber}</div>
          <div class="drawer-item-text">
            <h4 class="drawer-item-name">${p.title}</h4>
            <div class="drawer-item-sub">${p.startSurah} → ${p.endSurah} (${p.ayahsCount} Ayahs • ~${hasanatApprox.toLocaleString()} Hasanat)</div>
          </div>
        </div>
        <div class="drawer-item-actions">
          <span class="drawer-item-arabic">${p.arabic}</span>
          <button onclick="closeQuranDrawer(); openParahModal(${p.juzNumber}, true)" class="drawer-action-btn" title="Listen to the whole Parah">
            <svg class="ico" aria-hidden="true"><use href="#i-volume"/></svg><span>Tilawat</span>
          </button>
          <button onclick="closeQuranDrawer(); openParahModal(${p.juzNumber})" class="drawer-action-btn" style="background: var(--gold-primary); color: #ffffff; font-weight: 600;">
            <span>Read</span>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderDrawerHadith(filterQuery = '') {
  const container = document.getElementById("drawerHadithGrid");
  if (!container) return;
  const collections = getGlobalHadiths();
  const q = filterQuery.toLowerCase().trim();

  const filtered = collections.filter(h => {
    if (!q) return true;
    return (
      h.name.toLowerCase().includes(q) ||
      h.arabic.includes(q) ||
      h.author.toLowerCase().includes(q)
    );
  });

  container.innerHTML = filtered.map(h => {
    return `
      <div class="drawer-item-card" style="flex-direction: column; align-items: flex-start; gap: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
          <div>
            <h4 class="drawer-item-name" style="font-size: 1.05rem; color: var(--gold-bright);">${h.name}</h4>
            <div class="drawer-item-sub">${h.author} • ${h.hadithCount.toLocaleString()} Hadiths</div>
          </div>
          <span class="drawer-item-arabic" style="font-size: 1.25rem;">${h.arabic}</span>
        </div>
        <p style="font-size: 0.82rem; color: var(--text-muted); line-height: 1.6; margin: 0;">
          ${h.description}
        </p>
        <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; border-top: 1px dashed rgba(8, 127, 140, 0.2); padding-top: 8px;">
          <span style="font-size: 0.72rem; color: var(--gold-muted); font-weight: 600;">✦ ${h.status}</span>
          <button onclick="closeQuranDrawer(); openHadithModal('${h.id}')" class="drawer-action-btn" style="background: var(--gold-primary); color: #ffffff; font-weight: 600;">
            <span>Explore Hadiths</span>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================================================
// 16. DEDICATED DIGITAL TASBIH MODAL CONTROLLERS
// ==========================================================================
let tasbihHistoryActive = false;

function openTasbihModal() {
  const modal = document.getElementById("tasbihModal");
  if (modal) modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  // A history entry, so the phone's Back button closes the Tasbih instead of leaving the page.
  if (!tasbihHistoryActive) {
    try {
      window.history.pushState({ sukunTasbihOpen: true }, '');
      tasbihHistoryActive = true;
    } catch (e) {}
  }
}

function closeTasbihModal(fromPopState = false) {
  const modal = document.getElementById("tasbihModal");
  if (modal) modal.style.display = "none";
  document.body.style.overflow = "auto";
  if (tasbihHistoryActive) {
    tasbihHistoryActive = false;
    if (fromPopState !== true) {
      try { window.history.back(); } catch (e) {}
    }
  }
}

// ==========================================================================
// 17. CONVERSATIONAL AI CHAT COMPANION ENGINE
// ==========================================================================
let chatConversationHistory = [];

function appendChatMessage(role, text, metadata = {}) {
  chatConversationHistory.push({ role, text, metadata, timestamp: Date.now() });
  renderChatMessages();
}

// AI and companion text → safe HTML: everything is escaped first, then only **bold**,
// simple "- " / "* " / "1. " list lines and line breaks are turned into markup.
// A reply that ends with ":" points at the Dua card below it, so it says so.
function formatAiReplyHtml(text, hasDua = false) {
  let t = String(text || "").trim().replace(/:\s*$/, hasDua ? ". The Dua is shown below." : ".");
  t = escapeHtml(t)
    .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|\s)\*([^*\n]+?)\*(?=\s|$|[.,!?])/g, "$1<em>$2</em>")
    .replace(/^[ \t]*(?:[-*•]|\d+[.)])[ \t]+/gm, "• ")
    .replace(/\*\*/g, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\n{2,}/g, "<br><br>")
    .replace(/\n/g, "<br>");
  return t;
}

function renderChatMessages() {
  const container = document.getElementById("chatMessagesList");
  if (!container) return;

  if (chatConversationHistory.length === 0) {
    container.innerHTML = `
      <div class="chat-bubble ai-chat-bubble" style="opacity: 0.85;">
        <p style="margin: 0;"><strong>Assalamu Alaikum wa Rahmatullahi wa Barakatuh.</strong></p>
        <p style="margin: 6px 0 0; font-size: 0.9rem;">I am your Sukun Spiritual Companion. How can I help you today? You may ask about feelings of anxiety, debt, family peace, a specific Surah, or request an authentic Dua from Quran and Sunnah.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = chatConversationHistory.map(msg => {
    if (msg.role === 'user') {
      return `
        <div class="chat-bubble user-chat-bubble">
          <strong>You:</strong> ${escapeHtml(msg.text)}
        </div>
      `;
    } else {
      // Trusted local templates are rebuilt here from metadata.kind, so no raw HTML is ever
      // stored in chat history. User and AI text is always escaped.
      const kind = msg.metadata && msg.metadata.kind;
      let bodyHtml;
      if (kind === 'offline') {
        bodyHtml = getAiOfflineFriendlyBanner();
      } else {
        bodyHtml = formatAiReplyHtml(msg.text, !!msg.item);
      }
      return `
        <div class="chat-bubble ai-chat-bubble">
          <div>${bodyHtml}</div>
        </div>
      `;
    }
  }).join('');

  container.scrollTop = container.scrollHeight;
}

function clearConversation() {
  chatConversationHistory = [];
  renderChatMessages();
  const input = document.getElementById("chatFollowUpInput");
  if (input) input.value = "";
  const scriptureCard = document.getElementById("scriptureCardWrapper");
  if (scriptureCard) scriptureCard.style.display = "none";
  showToast("Conversation cleared. Ready for your new inquiry.");
}

async function sendFollowUpMessage() {
  const input = document.getElementById("chatFollowUpInput");
  if (!input) return;
  const userText = input.value.trim();
  if (!userText) return;
  input.value = "";

  appendChatMessage('user', userText);

  if (isGreeting(userText)) {
    appendChatMessage('model', greetingReplyText(userText).replace(/, or start with one of these:$/, "."));
    return;
  }

  const container = document.getElementById("chatMessagesList");
  const typingId = "typingIndicator_" + Date.now();
  if (container) {
    const typingBubble = document.createElement("div");
    typingBubble.id = typingId;
    typingBubble.className = "chat-bubble ai-chat-bubble";
    typingBubble.innerHTML = `<em>Consulting authentic scriptures...</em>`;
    container.appendChild(typingBubble);
    container.scrollTop = container.scrollHeight;
  }

  // A verified local Dua for this message; when nothing matches, the current card stays.
  const showLocalDua = () => {
    const localFallback = findBestDuaMatch(userText);
    if (!localFallback || !localFallback.match || localFallback.score < LOCAL_MATCH_MIN) return;
    const dua = localFallback.match;
    currentSearchResult = dua;
    displaySearchResult(dua, false);
  };
  const isFullDua = (d) => Boolean(d && d.title && d.arabic && d.reference);

  try {
    const aiResponse = await fetchScriptureFromAI(userText);
    const typingElem = document.getElementById(typingId);
    if (typingElem) typingElem.remove();

    if (aiResponse && typeof aiResponse.reply === "string" && aiResponse.reply.trim()) {
      // The Worker answers with { reply }: that text is the chat answer.
      appendChatMessage('model', aiResponse.reply);
      if (isFullDua(aiResponse)) {
        currentSearchResult = aiResponse;
        displaySearchResult(aiResponse, false);
      } else {
        showLocalDua();
      }
    } else if (isFullDua(aiResponse)) {
      const counselText = generateConversationalCounsel(aiResponse, userText);
      appendChatMessage('model', counselText);
      currentSearchResult = aiResponse;
      displaySearchResult(aiResponse, false);
    } else {
      appendChatMessage('model', '', { kind: 'offline' });
      showLocalDua();
    }
  } catch (err) {
    console.warn("Follow-up error:", err);
    const typingElem = document.getElementById(typingId);
    if (typingElem) typingElem.remove();
    appendChatMessage('model', '', { kind: 'offline' });
    showLocalDua();
  }
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Saved list "Remove" buttons: ids come from data attributes (a restored backup may hold any
// characters), never from inline JavaScript.
document.addEventListener("click", (e) => {
  const t = e.target && e.target.closest ? e.target : null;
  if (!t) return;
  const duaBtn = t.closest("[data-remove-saved-dua]");
  if (duaBtn) { removeSavedDua(duaBtn.dataset.removeSavedDua); return; }
  const ayahBtn = t.closest("[data-remove-ayah-bookmark]");
  if (ayahBtn) removeAyahBookmark(ayahBtn.dataset.removeAyahBookmark);
});

// Global key handlers
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeTasbihModal();
    closeQuranDrawer();
  }
  if (e.code === "Space" && e.target === document.body) {
    const tasbihModal = document.getElementById("tasbihModal");
    if (tasbihModal && tasbihModal.style.display === "flex") {
      e.preventDefault();
      incrementTasbih();
    }
  }
});

// Browser & Mobile Hardware Back Button Navigation Handler
window.addEventListener("popstate", (e) => {
  const modal = document.getElementById("globalModal");
  const drawer = document.getElementById("quranDrawer");
  const tasbih = document.getElementById("tasbihModal");

  // Never calls history.back() from here (the entry is already popped), so no popstate loop.
  if (tasbihHistoryActive && tasbih && tasbih.style.display === "flex") {
    closeTasbihModal(true);
  } else if (modal && modal.style.display !== "none") {
    navigateModalBack(true);
  } else if (drawer && drawer.classList.contains("open")) {
    closeQuranDrawer();
  } else if (tasbih && tasbih.style.display !== "none") {
    closeTasbihModal(true);
  }
});

// Initialize Scroll-driven Reveal Observer for Main Page Animations
function initScrollRevealObserver() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if (!revealElements.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("is-visible"));
  }
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  renderChatMessages();
  initScrollRevealObserver();
});

// Home: "Continue reading" card with My Hasanat, and the 99 Names sphere.
document.addEventListener("DOMContentLoaded", () => {
  ensureResultCardStructure();
  try { setResultLang(localStorage.getItem('sukun_result_lang') || 'roman'); } catch (e) {}
  renderContinueReadingCard();
  initHomeNamesSphere();
  initHomePrayerChip();
});

// The sphere script, its CSS and the 99 Names data are fetched only when the section comes near
// the screen, so they never slow the first paint. Tapping a Name opens it on the 99 Names page.
// Next prayer in the home hero, from the month the Prayer Times page saved on this device.
// With no saved city the chip keeps "Set your city for prayer times" (a link to prayer.html).
function initHomePrayerChip() {
  const el = document.getElementById("homePrayerText");
  if (!el) return;
  const pad = n => String(n).padStart(2, "0");
  const findDay = d => {
    const want = `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.indexOf("sukun_prayer_month_v1_") !== 0) continue;
        const m = JSON.parse(localStorage.getItem(k) || "null");
        if (m && m.days && m.days[want] && m.days[want].t) return m.days[want].t;
      }
    } catch (e) {}
    return null;
  };
  const fmt = (h, m) => `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "am" : "pm"}`;
  function render() {
    const now = new Date();
    const t = findDay(now);
    if (!t) return;
    const mins = now.getHours() * 60 + now.getMinutes();
    for (const p of ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"]) {
      const x = /^(\d{1,2}):(\d{2})/.exec(t[p] || "");
      if (!x) continue;
      const at = +x[1] * 60 + +x[2];
      if (at > mins) {
        const left = at - mins;
        el.innerHTML = `<strong>${p}</strong> at ${fmt(+x[1], +x[2])} · in ${left >= 60 ? Math.floor(left / 60) + " h " : ""}${left % 60} min`;
        return;
      }
    }
    const tm = findDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
    const f = tm && /^(\d{1,2}):(\d{2})/.exec(tm.Fajr || "");
    el.innerHTML = f ? `<strong>Fajr</strong> tomorrow at ${fmt(+f[1], +f[2])}` : "<strong>Fajr</strong> tomorrow";
  }
  render();
  setInterval(render, 30000);
}

function initHomeNamesSphere() {
  const host = document.getElementById("homeSphere");
  if (!host) return;
  let started = false;
  const addCss = href => new Promise(res => {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = href; l.onload = res; l.onerror = res;
    document.head.appendChild(l);
  });
  const addScript = src => new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error("load " + src));
    document.head.appendChild(sc);
  });
  const start = () => {
    if (started) return;
    started = true;
    Promise.all([
      addCss("assets/css/asma3d.css?v=2"),
      window.SukunAsmaData ? null : addScript("assets/js/asma-data.js?v=1"),
      window.SukunAsma3D && window.SukunAsma3D.mount ? null : addScript("assets/js/asma3d.js?v=5")
    ]).then(() => {
      let saved = new Set();
      try { saved = new Set(JSON.parse(localStorage.getItem("sukun_asma_saved_v1")) || []); } catch (e) {}
      // Build the sphere in a quiet moment, so it never competes with scrolling or the page's own work.
      const build = () => {
        host.innerHTML = "";
        window.SukunAsma3D.mount(host, {
          names: window.SukunAsmaData.names,
          esc: escapeHtml,
          isSaved: n => saved.has(n),
          open: n => { location.href = "asma.html#" + n; }
        });
      };
      if ("requestIdleCallback" in window) requestIdleCallback(build, { timeout: 1500 }); else setTimeout(build, 200);
    }).catch(() => {
      host.innerHTML = '<p class="asma3d-hint">The sphere could not load. <a href="asma.html">Open the 99 Names</a>.</p>';
    });
  };
  if (typeof IntersectionObserver === "undefined") { start(); return; }
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); start(); }
  }, { rootMargin: "300px 0px" });
  io.observe(host);
}

// Today's Hijri date in the top ribbon. Uses the browser's own Umm al-Qura calendar (works
// offline) and the moon-sighting setting saved on the Prayer Times page (hijri.js).
const SUKUN_HIJRI_MONTHS = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
  "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul Qa'dah", "Dhul Hijjah"];
// The Islamic day starts at Maghrib (maghrib.js): after Maghrib the next day's Hijri date is shown.
function sukunHijriDay(d) {
  return typeof window !== "undefined" && window.SukunMaghrib ? window.SukunMaghrib.hijriDay(d) : { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
}
function sukunHijriToday(now) {
  const d = now || new Date();
  const g = sukunHijriDay(d);
  let offset = 0;
  try {
    const raw = localStorage.getItem("sukun_hijri_offset_v1");
    if (raw === null) {
      // Same regional first choice as the Prayer Times page (hijri.js): South Asia is one day behind Makkah.
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (["Asia/Kolkata", "Asia/Calcutta", "Asia/Karachi", "Asia/Dhaka", "Asia/Colombo", "Asia/Kathmandu", "Asia/Katmandu", "Asia/Thimphu"].includes(zone)) offset = -1;
    } else if (+raw === 1 || +raw === -1) offset = +raw;
  } catch (e) {}
  try {
    const p = {};
    new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" })
      .formatToParts(new Date(Date.UTC(g.y, g.m - 1, g.d) + offset * 86400000))
      .forEach(x => { p[x.type] = x.value; });
    const m = +p.month;
    if (!m || !SUKUN_HIJRI_MONTHS[m - 1]) return "";
    return `${+p.day} ${SUKUN_HIJRI_MONTHS[m - 1]} ${parseInt(p.year, 10)} AH`;
  } catch (e) {
    return "";
  }
}
// Islamic days (same list as the calendar page): a short line from 10 days before until the day itself.
const SUKUN_ISLAMIC_DAYS = [
  { m: 1, d: 1, name: "Islamic New Year" },
  { m: 1, d: 10, name: "Day of Ashura" },
  { m: 10, d: 1, name: "Eid al-Fitr" },
  { m: 12, d: 1, name: "The first ten days of Dhul Hijjah" },
  { m: 12, d: 9, name: "Day of Arafah" },
  { m: 12, d: 10, name: "Eid al-Adha" }
];
function sukunIslamicDayText(now) {
  let offset = 0;
  try {
    const raw = localStorage.getItem("sukun_hijri_offset_v1");
    if (raw === null) {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (["Asia/Kolkata", "Asia/Calcutta", "Asia/Karachi", "Asia/Dhaka", "Asia/Colombo", "Asia/Kathmandu", "Asia/Katmandu", "Asia/Thimphu"].includes(zone)) offset = -1;
    } else if (+raw === 1 || +raw === -1) offset = +raw;
  } catch (e) {}
  try {
    const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", timeZone: "UTC" });
    const DAY = 86400000;
    const g = sukunHijriDay(now || new Date());
    const base = Date.UTC(g.y, g.m - 1, g.d) + offset * DAY;
    for (let i = 0; i <= 10; i++) {
      const p = {};
      fmt.formatToParts(new Date(base + i * DAY)).forEach(x => { p[x.type] = x.value; });
      const ev = SUKUN_ISLAMIC_DAYS.find(e => e.m === +p.month && e.d === +p.day);
      if (!ev) continue;
      if (i === 0) return ev.m === 12 && ev.d === 1 ? `${ev.name} begin today` : `Today is ${ev.name.replace(/^The /, "the ")}`;
      const when = i === 1 ? "tomorrow" : `in ${i} days`;
      return ev.m === 12 && ev.d === 1 ? `${ev.name} begin ${when}` : `${ev.name} is ${when}`;
    }
  } catch (e) {}
  return "";
}

function sukunRamadanBannerText(now) {
  const d = now || new Date();
  let offset = 0;
  try {
    const raw = localStorage.getItem("sukun_hijri_offset_v1");
    if (raw === null) {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (["Asia/Kolkata", "Asia/Calcutta", "Asia/Karachi", "Asia/Dhaka", "Asia/Colombo", "Asia/Kathmandu", "Asia/Katmandu", "Asia/Thimphu"].includes(zone)) offset = -1;
    } else if (+raw === 1 || +raw === -1) offset = +raw;
  } catch (e) {}
  try {
    const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" });
    const DAY = 86400000;
    const g = sukunHijriDay(d);
    const base = Date.UTC(g.y, g.m - 1, g.d) + offset * DAY;
    const parts = t => {
      const p = {};
      fmt.formatToParts(new Date(t)).forEach(x => { p[x.type] = x.value; });
      return { m: +p.month, d: +p.day };
    };
    const cur = parts(base);
    if (cur.m === 9) return `Ramadan, day ${cur.d}`;
    // Only in the 90 days before Ramadan, so the ribbon stays calm the rest of the year.
    for (let i = 1; i <= 90; i++) {
      const nxt = parts(base + i * DAY);
      if (nxt.m === 9 && nxt.d === 1) {
        return i === 1 ? "Ramadan begins in 1 day" : `Ramadan begins in ${i} days`;
      }
    }
    return "";
  } catch (e) {
    return "";
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const ribbon = document.querySelector(".top-ribbon");
  const text = sukunHijriToday();
  if (!ribbon) return;
  if (text) {
    const a = document.createElement("a");
    a.className = "ribbon-hijri";
    a.href = "prayer.html#hijriTitle";
    a.textContent = text;
    a.title = "Islamic dates";
    ribbon.appendChild(a);
  }
  const ram = sukunRamadanBannerText();
  if (ram) {
    const r = document.createElement("a");
    r.className = "ribbon-hijri ribbon-ramadan";
    r.href = "ramadan.html";
    r.textContent = ram;
    r.title = "Ramadan timetable, Sehri & Iftar";
    ribbon.appendChild(r);
  }
  const day = sukunIslamicDayText();
  if (day) {
    const e = document.createElement("a");
    e.className = "ribbon-hijri ribbon-islamic-day";
    e.href = "calendar.html";
    e.textContent = day;
    e.title = "Islamic calendar";
    ribbon.appendChild(e);
  }
  // Fridays only: a short line that opens the Jumu'ah checklist (Surah Al-Kahf is on it).
  if (sukunIsFriday()) {
    const j = document.createElement("a");
    j.className = "ribbon-hijri ribbon-jumuah";
    j.href = "jumuah.html";
    j.textContent = "Today is Jumu'ah: open the Friday checklist";
    ribbon.appendChild(j);
  }
});
function sukunIsFriday(d) { return (d || new Date()).getDay() === 5; }

// Links like about.html → "./#contact" open the contact form directly.
// Links like "./#read=2:142" (from the Khatam planner) open that Surah at that Ayah.
document.addEventListener("DOMContentLoaded", () => {
  try { localStorage.removeItem("sukun_text_size_v1"); } catch (e) {} // the text size button was removed
  openFromHomeHash();
});
window.addEventListener("hashchange", () => openFromHomeHash());
function openFromHomeHash() {
  if (location.hash === "#contact" && typeof openModal === "function") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} openModal("contact"); }
  if (location.hash === "#saved" && typeof openModal === "function") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} openModal("saved"); }
  const open = { "#quran": "surahs", "#parahs": "parahs", "#hadith": "hadith" }[location.hash];
  if (open && typeof openQuranDrawer === "function") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} openQuranDrawer(open, true); }
  if (location.hash === "#tasbih" && typeof openTasbihModal === "function") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} openTasbihModal(); }
  const m = /^#read=(\d{1,3}):(\d{1,3})$/.exec(location.hash);
  if (m && +m[1] >= 1 && +m[1] <= 114) {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    openSavedAyah(+m[1], +m[2]);
  }
}

// ================= OFFLINE PWA: SERVICE WORKER =================
// sw.js sits next to index.html, so scope "./" is /sukun/ on GitHub Pages.
// Service workers need https (or localhost for local testing).
function registerSukunServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (location.protocol !== "https:" && !isLocal) return;
  navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(err => {
    console.warn("Offline mode is not available:", err);
  });
}

if (typeof window !== "undefined") {
  if (document.readyState === "complete") registerSukunServiceWorker();
  else window.addEventListener("load", registerSukunServiceWorker);
}
