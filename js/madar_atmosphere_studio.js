/* MADAR — Taiz-Inspired Living Day/Night Atmosphere + 100 Interactive Live Design Studio (v84) */
(function () {
  "use strict";

  const STORE_KEY = "madar_atmosphere_studio_v84";
  const CATEGORIES = [
    { id: "all",      ar: "الكل (100 تصميم)" },
    { id: "taiz",     ar: "🌌 تعز والعمارة العربية" },
    { id: "library",  ar: "🏛️ المكتبات واللغات" },
    { id: "energy",   ar: "⚡ الطاقة و GRC 2027" },
    { id: "nature",   ar: "🌊 الطبيعة والسماء الحية" },
    { id: "manuscript", ar: "📜 المخطوطات والقراءة" },
    { id: "glass",    ar: "💎 الزجاج السائل الحديث" },
    { id: "hours",    ar: "🌅 لحظات اليوم الساحرة" },
    { id: "campus",   ar: "🎓 الجامعات العالمية" },
    { id: "art",      ar: "🎨 المدارس الفنية" },
    { id: "royal",    ar: "👑 إصدارات مَدار الملكية" }
  ];

  // 100 Distinct Interactive Day+Night Designs (each with bespoke Night sky, Day sky, Rail gradient, Accent, Surface & Motion FX!)
  const DESIGNS_100 = [
    // 1–10: TAIZ & ARABIAN CITADEL ATMOSPHERES
    { id: "t01", cat: "taiz", name: "تعز — قلعة القاهرة (Taiz Signature)", sub: "نجوم وشُهب وقمر وهلال + طيور وضباب الصباح", fx: "taiz", night: { bg: "#022c38", sky2: "#064454", rail: "linear-gradient(170deg,#02222c,#053b4a)", accent: "#f0bf71", ink: "#fff3d8", card: "rgba(5,44,56,0.82)" }, day: { bg: "#d9ecf5", sky2: "#f5ead6", rail: "linear-gradient(170deg,#123940,#1c4f57)", accent: "#97511f", ink: "#163f44", card: "rgba(255,252,245,0.88)" } },
    { id: "t02", cat: "taiz", name: "العُلا — سماء الحِجر النجمية", sub: "صخور ذهبية + سماء صحراوية صافية", fx: "taiz", night: { bg: "#1a110b", sky2: "#3b2314", rail: "linear-gradient(170deg,#23150d,#3d2517)", accent: "#f5b963", ink: "#fdf1dc", card: "rgba(38,23,14,0.84)" }, day: { bg: "#f6e8d4", sky2: "#e8d2b0", rail: "linear-gradient(170deg,#4a2e1b,#6b4226)", accent: "#a8561e", ink: "#331e10", card: "rgba(255,250,240,0.9)" } },
    { id: "t03", cat: "taiz", name: "الدرعية — فوانيس الطريف", sub: "وهج مشاعل طينية + سماء نجد الزرقاء", fx: "lanterns", night: { bg: "#1c1610", sky2: "#2e2419", rail: "linear-gradient(170deg,#261d14,#3c2e1f)", accent: "#eab663", ink: "#faf0de", card: "rgba(42,32,22,0.84)" }, day: { bg: "#f4ebdc", sky2: "#e5d5bc", rail: "linear-gradient(170deg,#523c26,#3d2c1b)", accent: "#9c5a20", ink: "#2e2012", card: "rgba(255,252,246,0.9)" } },
    { id: "t04", cat: "taiz", name: "أفق الرياض — برج المملكة ليلاً ونهاراً", sub: "أفق حديث متلألئ + ضوء فجر ذهبي", fx: "cyber", night: { bg: "#061426", sky2: "#0d2948", rail: "linear-gradient(170deg,#081930,#0f3056)", accent: "#f2c14e", ink: "#eef6ff", card: "rgba(10,30,54,0.82)" }, day: { bg: "#e5f0f9", sky2: "#f8efe2", rail: "linear-gradient(170deg,#133254,#1e4873)", accent: "#b87a14", ink: "#12263d", card: "rgba(255,255,255,0.88)" } },
    { id: "t05", cat: "taiz", name: "جدة التاريخية — رواشين البحر الأحمر", sub: "نسمات بحر ليلية + شمس ساحلية مشرقة", fx: "ocean", night: { bg: "#052230", sky2: "#0c3c4f", rail: "linear-gradient(170deg,#072736,#0f4354)", accent: "#f0b768", ink: "#eaf7fa", card: "rgba(8,41,54,0.82)" }, day: { bg: "#dcf0f4", sky2: "#f6ebd8", rail: "linear-gradient(170deg,#124a59,#1f6475)", accent: "#9c5822", ink: "#12343d", card: "rgba(255,253,248,0.89)" } },
    { id: "t06", cat: "taiz", name: "البتراء — الغسق الوردي", sub: "وهج صخري وردي + نجوم الصحراء", fx: "taiz", night: { bg: "#201016", sky2: "#3b1c26", rail: "linear-gradient(170deg,#2b131c,#48202e)", accent: "#f0a97a", ink: "#fdece8", card: "rgba(44,20,29,0.84)" }, day: { bg: "#f6e5df", sky2: "#ebd0c7", rail: "linear-gradient(170deg,#5b2a35,#7a3c48)", accent: "#9e4736", ink: "#38181f", card: "rgba(255,249,247,0.9)" } },
    { id: "t07", cat: "taiz", name: "قرطبة — أقواس الأندلس الذهبية", sub: "فوانيس أندلسية دافئة + ساحة مشمسة", fx: "lanterns", night: { bg: "#170e10", sky2: "#30191e", rail: "linear-gradient(170deg,#261217,#471f27)", accent: "#e8b962", ink: "#fdf1df", card: "rgba(40,20,24,0.85)" }, day: { bg: "#f6eee2", sky2: "#e8dcc8", rail: "linear-gradient(170deg,#5c222a,#3e191e)", accent: "#a36319", ink: "#2b1619", card: "rgba(255,252,246,0.9)" } },
    { id: "t08", cat: "taiz", name: "سمرقند — قبة الفيروز واللازورد", sub: "فيروز نادر مع لمعان ذهبي", fx: "taiz", night: { bg: "#04232e", sky2: "#0a4254", rail: "linear-gradient(170deg,#052c3a,#0e5469)", accent: "#f2c66d", ink: "#e8f9fc", card: "rgba(7,44,56,0.82)" }, day: { bg: "#d7f0f2", sky2: "#eef6f5", rail: "linear-gradient(170deg,#0c5263,#166e82)", accent: "#b0721b", ink: "#0f333d", card: "rgba(255,255,255,0.89)" } },
    { id: "t09", cat: "taiz", name: "القاهرة — مآذن الفجر", sub: "ضباب ذهبي + طيور الفجر فوق القلعة", fx: "taiz", night: { bg: "#141824", sky2: "#262d42", rail: "linear-gradient(170deg,#1a1f30,#2e3650)", accent: "#f2c36b", ink: "#f7f3e8", card: "rgba(28,33,48,0.84)" }, day: { bg: "#f2ece1", sky2: "#dbe6ef", rail: "linear-gradient(170deg,#2f3b52,#43526e)", accent: "#a6691e", ink: "#222938", card: "rgba(255,253,249,0.9)" } },
    { id: "t10", cat: "taiz", name: "مسقط — حصن البحر والصباح", sub: "جبال ساحلية ومياه زمرّدية صافية", fx: "ocean", night: { bg: "#052026", sky2: "#0d3842", rail: "linear-gradient(170deg,#082b33,#134a57)", accent: "#edc074", ink: "#edf8fa", card: "rgba(10,42,49,0.82)" }, day: { bg: "#dfeef2", sky2: "#f5ede0", rail: "linear-gradient(170deg,#164c59,#236675)", accent: "#9e5c24", ink: "#14353d", card: "rgba(255,253,249,0.89)" } },

    // 11–20: WORLD LIBRARIES & LANGUAGES
    { id: "l11", cat: "library", name: "مكتبة بودليان — أكسفورد بالشموع", sub: "خشب بلوط ودفء شموع القراءة", fx: "lanterns", night: { bg: "#17110d", sky2: "#2b1f16", rail: "linear-gradient(170deg,#211710,#38271b)", accent: "#e5b45b", ink: "#f6ebd8", card: "rgba(38,27,19,0.86)" }, day: { bg: "#f5efe2", sky2: "#e8dec9", rail: "linear-gradient(170deg,#3d2b1d,#573e2b)", accent: "#945a1b", ink: "#291d14", card: "rgba(255,252,245,0.91)" } },
    { id: "l12", cat: "library", name: "باريس — غسق نهر السين", sub: "مصابيح باريسية دافئة على ضفة السين", fx: "taiz", night: { bg: "#111629", sky2: "#232a4a", rail: "linear-gradient(170deg,#161c36,#29335c)", accent: "#f0c27b", ink: "#f1f3fa", card: "rgba(24,30,54,0.84)" }, day: { bg: "#e8edf7", sky2: "#f5ebe4", rail: "linear-gradient(170deg,#293659,#3c4d78)", accent: "#9e5e32", ink: "#1d243b", card: "rgba(255,253,250,0.9)" } },
    { id: "l13", cat: "library", name: "فلورنسا — غروب بونتي فيكيو", sub: "سماء توسكانا الذهبية وقباب النهضة", fx: "lanterns", night: { bg: "#1f1210", sky2: "#3b221d", rail: "linear-gradient(170deg,#2c1714,#4a2721)", accent: "#f2b866", ink: "#fceddc", card: "rgba(45,25,21,0.85)" }, day: { bg: "#f7ece0", sky2: "#ecd5be", rail: "linear-gradient(170deg,#613127,#824335)", accent: "#a85223", ink: "#331a15", card: "rgba(255,251,245,0.9)" } },
    { id: "l14", cat: "library", name: "برلين — ضباب تيرغارتن", sub: "أناقة ألمانية رصينة وهدوء صباحي", fx: "rain", night: { bg: "#0d161a", sky2: "#192b33", rail: "linear-gradient(170deg,#112026,#1f3640)", accent: "#d9b86c", ink: "#e8f2f5", card: "rgba(20,35,42,0.84)" }, day: { bg: "#e4ecef", sky2: "#f2f5f6", rail: "linear-gradient(170deg,#233a42,#34515c)", accent: "#8c651c", ink: "#18282e", card: "rgba(255,255,255,0.9)" } },
    { id: "l15", cat: "library", name: "سانت بطرسبرغ — الليالي البيضاء", sub: "أفق روسي إمبراطوري وثلج ناعم", fx: "snow", night: { bg: "#0c1424", sky2: "#1b2b4a", rail: "linear-gradient(170deg,#111d33,#203559)", accent: "#e8c77b", ink: "#edf3fc", card: "rgba(20,33,56,0.83)" }, day: { bg: "#e6eef8", sky2: "#f5f7fb", rail: "linear-gradient(170deg,#243b61,#365382)", accent: "#8c6922", ink: "#17253d", card: "rgba(255,255,255,0.9)" } },
    { id: "l16", cat: "library", name: "بكين — فجر القصر الإمبراطوري", sub: "قرمزي ملكي مع ذهب صيني رفيع", fx: "lanterns", night: { bg: "#1c0b0d", sky2: "#381518", rail: "linear-gradient(170deg,#2b0f12,#4d1b20)", accent: "#f2c65e", ink: "#fcf0e3", card: "rgba(44,17,20,0.85)" }, day: { bg: "#f7ede6", sky2: "#edd9cc", rail: "linear-gradient(170deg,#6e1f24,#4a1519)", accent: "#b07615", ink: "#301214", card: "rgba(255,251,247,0.9)" } },
    { id: "l17", cat: "library", name: "كيوتو — ساكورا وفوانيس الزن", sub: "بتلات متساقطة وسكون ياباني", fx: "petals", night: { bg: "#16111c", sky2: "#2a1f36", rail: "linear-gradient(170deg,#1e1726,#342742)", accent: "#f2a7b8", ink: "#f7eef5", card: "rgba(34,26,44,0.84)" }, day: { bg: "#f7edf1", sky2: "#eef3f7", rail: "linear-gradient(170deg,#47334d,#63476b)", accent: "#a84a65", ink: "#2b1d2e", card: "rgba(255,252,253,0.9)" } },
    { id: "l18", cat: "library", name: "فيينا — قاعة الأوبرا الذهبية", sub: "فخامة كلاسيكية نمساوية", fx: "lanterns", night: { bg: "#181312", sky2: "#2e2421", rail: "linear-gradient(170deg,#241c19,#3d2f2a)", accent: "#e8c166", ink: "#faf2e4", card: "rgba(40,31,28,0.85)" }, day: { bg: "#f5efe6", sky2: "#ebe0d1", rail: "linear-gradient(170deg,#4a3a32,#665045)", accent: "#9c6c19", ink: "#29201c", card: "rgba(255,253,249,0.9)" } },
    { id: "l19", cat: "library", name: "البندقية — قمر القناة الكبرى", sub: "انعكاسات قمرية على المياه الهادئة", fx: "ocean", night: { bg: "#081c29", sky2: "#13354a", rail: "linear-gradient(170deg,#0c2436,#18425c)", accent: "#f0c270", ink: "#edf6fa", card: "rgba(13,38,54,0.83)" }, day: { bg: "#dfeff5", sky2: "#f5ece1", rail: "linear-gradient(170deg,#1b4a63,#2a6482)", accent: "#9e6322", ink: "#143040", card: "rgba(255,253,249,0.9)" } },
    { id: "l20", cat: "library", name: "مكتبة ترينيتي — دبلن الزمردية", sub: "زمرد أيرلندي عريق وخشب دافئ", fx: "taiz", night: { bg: "#071c15", sky2: "#10382a", rail: "linear-gradient(170deg,#0a261d,#144735)", accent: "#e8c067", ink: "#ebf7f2", card: "rgba(12,42,32,0.84)" }, day: { bg: "#e4f2eb", sky2: "#f3efe4", rail: "linear-gradient(170deg,#124a38,#1c664e)", accent: "#946418", ink: "#123327", card: "rgba(255,253,249,0.9)" } },

    // 21–30: ENERGY CYBERSECURITY & GRC 2027
    { id: "e21", cat: "energy", name: "نيوم — أفق الطاقة الشمسية", sub: "ضوء مستقبلي نقي وطاقة مستدامة", fx: "cyber", night: { bg: "#031420", sky2: "#082d44", rail: "linear-gradient(170deg,#051c2c,#0b3a57)", accent: "#38bdf8", ink: "#e8f7ff", card: "rgba(7,32,48,0.82)" }, day: { bg: "#e0f2fa", sky2: "#f7f3e8", rail: "linear-gradient(170deg,#0e4563,#175e85)", accent: "#0369a1", ink: "#0e2b3d", card: "rgba(255,255,255,0.89)" } },
    { id: "e22", cat: "energy", name: "أوبسيديان الشبكة الكهربائية (OT/ICS)", sub: "غرفة عمليات سيبرانية متزنة", fx: "cyber", night: { bg: "#070b14", sky2: "#111b30", rail: "linear-gradient(170deg,#0b1120,#162442)", accent: "#60a5fa", ink: "#eaf2ff", card: "rgba(14,22,40,0.86)" }, day: { bg: "#e6edf8", sky2: "#f2f5fa", rail: "linear-gradient(170deg,#182847,#263c66)", accent: "#2563eb", ink: "#111c33", card: "rgba(255,255,255,0.91)" } },
    { id: "e23", cat: "energy", name: "شفق الألياف الضوئية (Aurora Fiber)", sub: "موجات شفق قطبي زمرّدي وسماوي", fx: "aurora", night: { bg: "#031a1d", sky2: "#08353b", rail: "linear-gradient(170deg,#052429,#0b464f)", accent: "#34d399", ink: "#e6faf6", card: "rgba(7,40,46,0.83)" }, day: { bg: "#def4f2", sky2: "#edf7f9", rail: "linear-gradient(170deg,#0f4f57,#196b75)", accent: "#059669", ink: "#0d3036", card: "rgba(255,255,255,0.9)" } },
    { id: "e24", cat: "energy", name: "الأسطرلاب الكوانتي (Quantum Astrolabe)", sub: "مدارات فلكية ذهبية فوق كحلي عميق", fx: "taiz", night: { bg: "#070f21", sky2: "#122447", rail: "linear-gradient(170deg,#0b1630,#172d59)", accent: "#fbbf24", ink: "#f2f5fc", card: "rgba(14,28,56,0.84)" }, day: { bg: "#e7eef8", sky2: "#f5f1e6", rail: "linear-gradient(170deg,#1a2f57,#28457a)", accent: "#b45309", ink: "#14223d", card: "rgba(255,254,250,0.9)" } },
    { id: "e25", cat: "energy", name: "نبض محطة الطاقة الزمرّدية", sub: "هوية قطاع الطاقة السعودي الفاخرة", fx: "cyber", night: { bg: "#041c14", sky2: "#0a3829", rail: "linear-gradient(170deg,#07291e,#0f4a37)", accent: "#f0c24f", ink: "#e8faf2", card: "rgba(9,44,32,0.84)" }, day: { bg: "#e2f2eb", sky2: "#f4f2e8", rail: "linear-gradient(170deg,#0f4c3a,#196650)", accent: "#a16207", ink: "#0f2e24", card: "rgba(255,254,250,0.9)" } },
    { id: "e26", cat: "energy", name: "قيادة الحوكمة الملكية (GRC Cobalt)", sub: "كحلي ملكي رسمي للتقارير والامتثال", fx: "cyber", night: { bg: "#091229", sky2: "#152854", rail: "linear-gradient(170deg,#0d1a3a,#1b336b)", accent: "#eab308", ink: "#eef3ff", card: "rgba(16,31,66,0.85)" }, day: { bg: "#e8eef9", sky2: "#f5f7fc", rail: "linear-gradient(170deg,#1d346b,#2c4b91)", accent: "#b45309", ink: "#132245", card: "rgba(255,255,255,0.92)" } },
    { id: "e27", cat: "energy", name: "شفق مركز البيانات القطبي", sub: "برودة نقية وتوهج بنفسجي-أخضر", fx: "aurora", night: { bg: "#091021", sky2: "#162442", rail: "linear-gradient(170deg,#0e1830,#1d3059)", accent: "#2dd4bf", ink: "#ebf8fa", card: "rgba(17,29,54,0.83)" }, day: { bg: "#e3f2f6", sky2: "#f0f4fa", rail: "linear-gradient(170deg,#1e3b5c,#2c5480)", accent: "#0d9488", ink: "#12293d", card: "rgba(255,255,255,0.9)" } },
    { id: "e28", cat: "energy", name: "إكليل الكسوف الشمسي (Solar Corona)", sub: "هالة ذهبية نارية حول قرص داكن", fx: "taiz", night: { bg: "#090a12", sky2: "#1a1c2e", rail: "linear-gradient(170deg,#0f111f,#212540)", accent: "#f59e0b", ink: "#faf6ed", card: "rgba(20,22,38,0.86)" }, day: { bg: "#f4efe6", sky2: "#e8e3da", rail: "linear-gradient(170deg,#252840,#383d5e)", accent: "#b45309", ink: "#1e2030", card: "rgba(255,253,249,0.91)" } },
    { id: "e29", cat: "energy", name: "غرفة التيتانيوم التنفيذية", sub: "رمادي تيتانيوم صلب مع لمعة ذهبية", fx: "cyber", night: { bg: "#101418", sky2: "#1f262e", rail: "linear-gradient(170deg,#171c22,#28313b)", accent: "#e2b857", ink: "#f0f3f7", card: "rgba(26,32,39,0.86)" }, day: { bg: "#eceff2", sky2: "#f7f8fa", rail: "linear-gradient(170deg,#2c3540,#404c5c)", accent: "#996b14", ink: "#1c2229", card: "rgba(255,255,255,0.92)" } },
    { id: "e30", cat: "energy", name: "حارس الأمن السيبراني (Midnight SOC)", sub: "مراقبة ليلية هادئة بلا إجهاد للعين", fx: "cyber", night: { bg: "#050d17", sky2: "#0c2038", rail: "linear-gradient(170deg,#081524,#112b4a)", accent: "#22d3ee", ink: "#e6f8fc", card: "rgba(10,25,44,0.85)" }, day: { bg: "#e3f1f7", sky2: "#f1f6fa", rail: "linear-gradient(170deg,#133654,#1e4f78)", accent: "#0891b2", ink: "#0f293d", card: "rgba(255,255,255,0.91)" } },

    // 31–40: LIVING NATURE & INTERACTIVE SKIES
    { id: "n31", cat: "nature", name: "المحيط الهادئ — نجوم وأمواج", sub: "تموّج أزرق عميق وصباح مشرق", fx: "ocean", night: { bg: "#041a2b", sky2: "#0a3454", rail: "linear-gradient(170deg,#06243b,#0e456e)", accent: "#7dd3fc", ink: "#ebf8ff", card: "rgba(8,38,62,0.82)" }, day: { bg: "#dbf0fa", sky2: "#eef8fc", rail: "linear-gradient(170deg,#0f4c75,#1a689c)", accent: "#0284c7", ink: "#0c2d42", card: "rgba(255,255,255,0.89)" } },
    { id: "n32", cat: "nature", name: "جبال الألب — ثلج متساقط ودفء", sub: "ندف ثلج ناعمة فوق سماء جبلية", fx: "snow", night: { bg: "#0d1a26", sky2: "#1b3347", rail: "linear-gradient(170deg,#122433,#214059)", accent: "#bae6fd", ink: "#f0f9ff", card: "rgba(20,38,54,0.83)" }, day: { bg: "#e9f3f8", sky2: "#f7fafc", rail: "linear-gradient(170deg,#254761,#366385)", accent: "#0369a1", ink: "#152b3b", card: "rgba(255,255,255,0.92)" } },
    { id: "n33", cat: "nature", name: "كثبان الربع الخالي — ذهب وليل", sub: "شمس صحراوية دافئة وليلة نجوم", fx: "taiz", night: { bg: "#1c130a", sky2: "#382513", rail: "linear-gradient(170deg,#291b0e,#472f18)", accent: "#f5be58", ink: "#fdf2df", card: "rgba(42,28,15,0.84)" }, day: { bg: "#f7ebd6", sky2: "#edd7b4", rail: "linear-gradient(170deg,#614020,#82572d)", accent: "#a85f14", ink: "#33210e", card: "rgba(255,251,242,0.9)" } },
    { id: "n34", cat: "nature", name: "غابة الصنوبر الضبابية", sub: "أخضر غابات عميق ومطر خفيف", fx: "rain", night: { bg: "#071a14", sky2: "#103328", rail: "linear-gradient(170deg,#0a241c,#144234)", accent: "#6ee7b7", ink: "#e8faf3", card: "rgba(12,38,30,0.84)" }, day: { bg: "#e2f2eb", sky2: "#eff7f3", rail: "linear-gradient(170deg,#164a3a,#226651)", accent: "#047857", ink: "#102e24", card: "rgba(255,255,255,0.9)" } },
    { id: "n35", cat: "nature", name: "نسيم أزهار الساكورا", sub: "بتلات وردية تتحرك بهدوء", fx: "petals", night: { bg: "#1c1119", sky2: "#362030", rail: "linear-gradient(170deg,#261622,#42263b)", accent: "#f9a8d4", ink: "#fdf0f7", card: "rgba(40,24,36,0.84)" }, day: { bg: "#faedf3", sky2: "#f5dce7", rail: "linear-gradient(170deg,#61324d,#804466)", accent: "#be185d", ink: "#361829", card: "rgba(255,252,254,0.91)" } },
    { id: "n36", cat: "nature", name: "الشفق القطبي (Aurora Borealis)", sub: "ستائر ضوئية خضراء وبنفسجية", fx: "aurora", night: { bg: "#04121f", sky2: "#0a2a40", rail: "linear-gradient(170deg,#061c2e,#0e3b59)", accent: "#4ade80", ink: "#ebfff4", card: "rgba(9,32,48,0.82)" }, day: { bg: "#e0f5f0", sky2: "#e8f2fc", rail: "linear-gradient(170deg,#124a5e,#1c6882)", accent: "#059669", ink: "#0f2e38", card: "rgba(255,255,255,0.9)" } },
    { id: "n37", cat: "nature", name: "السافانا الذهبية عند الغروب", sub: "كهرماني دافئ وطيور محلقّة", fx: "taiz", night: { bg: "#1f1208", sky2: "#3d240f", rail: "linear-gradient(170deg,#2e1a0c,#4f2e14)", accent: "#fb923c", ink: "#fff2e6", card: "rgba(46,27,12,0.85)" }, day: { bg: "#f9ecdc", sky2: "#f0d4b1", rail: "linear-gradient(170deg,#6e3e19,#8f5222)", accent: "#c2410c", ink: "#381e0b", card: "rgba(255,251,245,0.9)" } },
    { id: "n38", cat: "nature", name: "نسيم المتوسط الأزرق", sub: "أزرق يوناني صافٍ وبياض مشرق", fx: "ocean", night: { bg: "#071b33", sky2: "#103763", rail: "linear-gradient(170deg,#0a2445,#15457d)", accent: "#93c5fd", ink: "#eef6ff", card: "rgba(12,40,74,0.82)" }, day: { bg: "#e3f0fc", sky2: "#f5f9ff", rail: "linear-gradient(170deg,#164b8a,#2266b5)", accent: "#1d4ed8", ink: "#102847", card: "rgba(255,255,255,0.92)" } },
    { id: "n39", cat: "nature", name: "جمر الأوبسيديان البركاني", sub: "سواد صخري دافئ مع شرارات كهرمانية", fx: "lanterns", night: { bg: "#140e0e", sky2: "#291a1a", rail: "linear-gradient(170deg,#1f1414,#382222)", accent: "#f97316", ink: "#fff0e8", card: "rgba(33,21,21,0.86)" }, day: { bg: "#f5ece8", sky2: "#eadbd5", rail: "linear-gradient(170deg,#4a2a26,#663b35)", accent: "#c2410c", ink: "#2e1917", card: "rgba(255,252,250,0.91)" } },
    { id: "n40", cat: "nature", name: "مطر على زجاج الاستوديو", sub: "قطرات مطر هادئة وإضاءة مريحة", fx: "rain", night: { bg: "#0a1622", sky2: "#142c42", rail: "linear-gradient(170deg,#0e1f30,#193854)", accent: "#67e8f9", ink: "#eaf8fc", card: "rgba(15,34,52,0.83)" }, day: { bg: "#e3eff5", sky2: "#f0f5f8", rail: "linear-gradient(170deg,#1f3f59,#2e587a)", accent: "#0284c7", ink: "#13293b", card: "rgba(255,255,255,0.9)" } },

    // 41–50: MANUSCRIPTS & HEIRLOOM READING
    { id: "m41", cat: "manuscript", name: "رقّ المخطوطات العاجي", sub: "الأريح للعين في القراءة الطويلة", fx: "taiz", night: { bg: "#191510", sky2: "#2d261c", rail: "linear-gradient(170deg,#241e16,#3a3023)", accent: "#d9b36c", ink: "#f7f1e3", card: "rgba(38,32,24,0.86)" }, day: { bg: "#faf6ec", sky2: "#f0e7d5", rail: "linear-gradient(170deg,#3d3222,#544530)", accent: "#9a6b18", ink: "#241d14", card: "rgba(255,253,247,0.94)" } },
    { id: "m42", cat: "manuscript", name: "سيبيا توسكانا الدافئ", sub: "دفء ورق الكتب الكلاسيكية", fx: "lanterns", night: { bg: "#1c140e", sky2: "#332419", rail: "linear-gradient(170deg,#261b13,#402d20)", accent: "#e0a958", ink: "#f7ebd9", card: "rgba(42,30,21,0.86)" }, day: { bg: "#f4ead9", sky2: "#e8d9be", rail: "linear-gradient(170deg,#4f3825,#6b4c32)", accent: "#9e5c1b", ink: "#2e2014", card: "rgba(255,250,240,0.93)" } },
    { id: "m43", cat: "manuscript", name: "مخمل الشموع القرمزي", sub: "غلاف جلد عنابي وذهب ملكي", fx: "lanterns", night: { bg: "#1a0e12", sky2: "#331a22", rail: "linear-gradient(170deg,#261319,#45222d)", accent: "#e8ba66", ink: "#faedf0", card: "rgba(42,21,28,0.86)" }, day: { bg: "#f6ecef", sky2: "#ebd9df", rail: "linear-gradient(170deg,#592535,#783448)", accent: "#9e5e1c", ink: "#30141d", card: "rgba(255,251,252,0.92)" } },
    { id: "m44", cat: "manuscript", name: "مجلّد الغابة الجلدي", sub: "أخضر إنجليزي فاخر بحواف ذهبية", fx: "taiz", night: { bg: "#091a14", sky2: "#133327", rail: "linear-gradient(170deg,#0d261d,#184534)", accent: "#dfc177", ink: "#ecf7f1", card: "rgba(15,40,31,0.85)" }, day: { bg: "#e8f2ec", sky2: "#f4f1e6", rail: "linear-gradient(170deg,#124231,#1c5e47)", accent: "#966b1c", ink: "#132e23", card: "rgba(255,253,249,0.92)" } },
    { id: "m45", cat: "manuscript", name: "حبر منتصف الليل والذهب", sub: "تباين مريح للغاية للقراءة الليلية", fx: "taiz", night: { bg: "#080d1a", sky2: "#121e38", rail: "linear-gradient(170deg,#0c1429,#18274d)", accent: "#f0c869", ink: "#f2f5fc", card: "rgba(15,24,46,0.86)" }, day: { bg: "#eaeff7", sky2: "#f5f4ee", rail: "linear-gradient(170deg,#1d2d52,#2c4375)", accent: "#a37014", ink: "#141f38", card: "rgba(255,254,250,0.92)" } },
    { id: "m46", cat: "manuscript", name: "ورق الواشي الياباني", sub: "بساطة ناعمة ومساحات هادئة", fx: "petals", night: { bg: "#171716", sky2: "#292926", rail: "linear-gradient(170deg,#21211f,#363632)", accent: "#d9c29c", ink: "#f5f4f0", card: "rgba(35,35,32,0.86)" }, day: { bg: "#f7f5f0", sky2: "#ece9e1", rail: "linear-gradient(170deg,#3d3d38,#575750)", accent: "#8c6d3b", ink: "#242420", card: "rgba(255,254,251,0.94)" } },
    { id: "m47", cat: "manuscript", name: "كريم أكسفورد الأكاديمي", sub: "مثالي لكتابة المقالات واختبارات C1", fx: "taiz", night: { bg: "#101622", sky2: "#1e2a40", rail: "linear-gradient(170deg,#151e2e,#263652)", accent: "#e5c173", ink: "#f2f5fa", card: "rgba(24,34,52,0.85)" }, day: { bg: "#f6f4ee", sky2: "#eae6db", rail: "linear-gradient(170deg,#1f314d,#2f486e)", accent: "#8f6519", ink: "#1b2638", card: "rgba(255,254,250,0.94)" } },
    { id: "m48", cat: "manuscript", name: "الزمرد والرقّ (مَدار الأصلي المطوّر)", sub: "توازن أيقوني بين الدفء والرزانة", fx: "taiz", night: { bg: "#061d17", sky2: "#0e382d", rail: "linear-gradient(170deg,#092b22,#124c3c)", accent: "#eab308", ink: "#f0faf5", card: "rgba(11,45,36,0.85)" }, day: { bg: "#f4f2ea", sky2: "#e4efe9", rail: "linear-gradient(170deg,#0f4c3a,#14213d)", accent: "#b45309", ink: "#14261f", card: "rgba(255,254,250,0.93)" } },
    { id: "m49", cat: "manuscript", name: "الحجر الرملي التحريري", sub: "طابع مجلات فكرية عالمية", fx: "lanterns", night: { bg: "#1a1714", sky2: "#2e2823", rail: "linear-gradient(170deg,#241f1b,#3b332c)", accent: "#e0b070", ink: "#f7f2ec", card: "rgba(39,34,29,0.86)" }, day: { bg: "#f5f0ea", sky2: "#e8dfd5", rail: "linear-gradient(170deg,#4d4137,#69594b)", accent: "#9e5e26", ink: "#29221c", card: "rgba(255,253,250,0.93)" } },
    { id: "m50", cat: "manuscript", name: "المطبعة السويسرية الأحادية", sub: "وضوح تيبوغرافي فائق بلا تشتيت", fx: "cyber", night: { bg: "#111214", sky2: "#222428", rail: "linear-gradient(170deg,#18191c,#2a2d33)", accent: "#e5e7eb", ink: "#f8fafc", card: "rgba(27,29,33,0.88)" }, day: { bg: "#f4f5f6", sky2: "#e8eaed", rail: "linear-gradient(170deg,#23262b,#383d45)", accent: "#111827", ink: "#111827", card: "rgba(255,255,255,0.95)" } },

    // 51–60: LIQUID GLASS & MODERN LUXURY
    { id: "g51", cat: "glass", name: "زجاج آبل السائل (Vision Glass)", sub: "شفافية ناعمة وإضاءة محيطية", fx: "aurora", night: { bg: "#0a101f", sky2: "#182647", rail: "linear-gradient(170deg,rgba(15,24,46,0.88),rgba(26,42,78,0.88))", accent: "#93c5fd", ink: "#f1f6ff", card: "rgba(20,32,58,0.72)" }, day: { bg: "#eaf1fa", sky2: "#f5f8fc", rail: "linear-gradient(170deg,#223557,#324d7a)", accent: "#2563eb", ink: "#14223b", card: "rgba(255,255,255,0.78)" } },
    { id: "g52", cat: "glass", name: "لؤلؤ الصباح المصقول", sub: "نقاء زجاجي هادئ وفائق الرقي", fx: "taiz", night: { bg: "#111722", sky2: "#212c40", rail: "linear-gradient(170deg,#182030,#293752)", accent: "#e2c799", ink: "#f5f7fa", card: "rgba(26,35,52,0.76)" }, day: { bg: "#f2f4f8", sky2: "#faf6f0", rail: "linear-gradient(170deg,#2b3952,#3e5173)", accent: "#9e732c", ink: "#1b2433", card: "rgba(255,255,255,0.84)" } },
    { id: "g53", cat: "glass", name: "كوارتز ليلي مدخّن", sub: "فخامة داكنة بتدرج كريستالي", fx: "cyber", night: { bg: "#121017", sky2: "#241f30", rail: "linear-gradient(170deg,#1a1624,#2e2740)", accent: "#c4b5fd", ink: "#f5f2ff", card: "rgba(29,25,40,0.78)" }, day: { bg: "#efeaf7", sky2: "#f7f5fc", rail: "linear-gradient(170deg,#3a2e54,#514275)", accent: "#7c3aed", ink: "#241c36", card: "rgba(255,254,255,0.86)" } },
    { id: "g54", cat: "glass", name: "حرير الشامبانيا المضيء", sub: "دفء لؤلؤي مذهب", fx: "lanterns", night: { bg: "#1a1612", sky2: "#302820", rail: "linear-gradient(170deg,#241e18,#3d3328)", accent: "#f0d095", ink: "#faf5eb", card: "rgba(40,34,27,0.8)" }, day: { bg: "#f8f3ea", sky2: "#eee4d4", rail: "linear-gradient(170deg,#4d4031,#6b5945)", accent: "#a37627", ink: "#2b231a", card: "rgba(255,253,248,0.88)" } },
    { id: "g55", cat: "glass", name: "الزفير الأزرق العميق", sub: "زجاج ياقوتي أزرق متألق", fx: "ocean", night: { bg: "#051029", sky2: "#0d2559", rail: "linear-gradient(170deg,#08193d,#133378)", accent: "#60a5fa", ink: "#edf4ff", card: "rgba(11,30,71,0.78)" }, day: { bg: "#e3ecfa", sky2: "#f2f6fc", rail: "linear-gradient(170deg,#16387a,#2251ab)", accent: "#1d4ed8", ink: "#0f234a", card: "rgba(255,255,255,0.86)" } },
    { id: "g56", cat: "glass", name: "الزمرد الزجاجي (Arc Frosted)", sub: "نسخة زجاجية معاصرة لمدار", fx: "aurora", night: { bg: "#041c17", sky2: "#0a3b31", rail: "linear-gradient(170deg,#072922,#0f4f42)", accent: "#34d399", ink: "#ebfaf5", card: "rgba(9,46,38,0.76)" }, day: { bg: "#e2f5ef", sky2: "#f2faf7", rail: "linear-gradient(170deg,#0f5243,#18705c)", accent: "#059669", ink: "#0e332a", card: "rgba(255,255,255,0.85)" } },
    { id: "g57", cat: "glass", name: "الذهب الوردي الهادئ", sub: "لمسة عصرية ناعمة", fx: "petals", night: { bg: "#1c1215", sky2: "#362128", rail: "linear-gradient(170deg,#29191e,#472b34)", accent: "#f4b4a8", ink: "#fdf1ef", card: "rgba(44,27,32,0.8)" }, day: { bg: "#f9efed", sky2: "#f2e0dc", rail: "linear-gradient(170deg,#633a42,#824d57)", accent: "#b85c4f", ink: "#361d22", card: "rgba(255,252,251,0.89)" } },
    { id: "g58", cat: "glass", name: "الكربون الخفي (Stealth Carbon)", sub: "داكن نقي بحدود فضية رقيقة", fx: "cyber", night: { bg: "#090b0e", sky2: "#151920", rail: "linear-gradient(170deg,#0f1217,#1d222b)", accent: "#94a3b8", ink: "#f1f5f9", card: "rgba(20,24,31,0.86)" }, day: { bg: "#ebeff4", sky2: "#f5f7fa", rail: "linear-gradient(170deg,#1f2530,#313a4a)", accent: "#334155", ink: "#141921", card: "rgba(255,255,255,0.92)" } },
    { id: "g59", cat: "glass", name: "البورسلين والنحاس المصقول", sub: "بياض خزفي مع نحاس دافئ", fx: "lanterns", night: { bg: "#171412", sky2: "#2b2520", rail: "linear-gradient(170deg,#211c19,#382f29)", accent: "#d99b52", ink: "#f7f3ee", card: "rgba(37,31,27,0.84)" }, day: { bg: "#f6f3ef", sky2: "#ebe5dc", rail: "linear-gradient(170deg,#473c33,#615246)", accent: "#a6631f", ink: "#26201b", card: "rgba(255,254,252,0.92)" } },
    { id: "g60", cat: "glass", name: "صقيع الفضة القطبي", sub: "جليد زجاجي صافٍ ومنعش", fx: "snow", night: { bg: "#0b141c", sky2: "#172a3b", rail: "linear-gradient(170deg,#101e2b,#1e374d)", accent: "#cbd5e1", ink: "#f1f7fc", card: "rgba(19,34,48,0.78)" }, day: { bg: "#ecf3f8", sky2: "#f7fafc", rail: "linear-gradient(170deg,#264057,#385b7a)", accent: "#0284c7", ink: "#152636", card: "rgba(255,255,255,0.88)" } },

    // 61–70: MAGIC HOURS OF THE DAY
    { id: "h61", cat: "hours", name: "أول ضوء للفجر (Fajr Light)", sub: "أزرق فجري نقي وبداية هادئة", fx: "taiz", night: { bg: "#071429", sky2: "#162d54", rail: "linear-gradient(170deg,#0c1e3d,#1c3b6e)", accent: "#f4c97a", ink: "#f0f6ff", card: "rgba(15,34,66,0.82)" }, day: { bg: "#e6effa", sky2: "#faefe4", rail: "linear-gradient(170deg,#223e6b,#355a94)", accent: "#b57422", ink: "#162847", card: "rgba(255,253,250,0.9)" } },
    { id: "h62", cat: "hours", name: "شروق الشمس الذهبي", sub: "دفء شروق ينشّط الذهن", fx: "taiz", night: { bg: "#1c1218", sky2: "#3b232e", rail: "linear-gradient(170deg,#291822,#4d2c3d)", accent: "#fbbf24", ink: "#fff4eb", card: "rgba(44,26,35,0.83)" }, day: { bg: "#fbf0e4", sky2: "#f7ddc8", rail: "linear-gradient(170deg,#6b3b42,#8f5258)", accent: "#c25e1a", ink: "#361d1c", card: "rgba(255,252,248,0.91)" } },
    { id: "h63", cat: "hours", name: "سماء الصباح الصافية", sub: "صفاء أزرق وطيور محلّقة", fx: "taiz", night: { bg: "#081c2e", sky2: "#113a5e", rail: "linear-gradient(170deg,#0c2842,#174a78)", accent: "#7dd3fc", ink: "#eef8ff", card: "rgba(13,44,71,0.82)" }, day: { bg: "#dff1fc", sky2: "#f4fafe", rail: "linear-gradient(170deg,#165282,#226ea8)", accent: "#0284c7", ink: "#10304a", card: "rgba(255,255,255,0.91)" } },
    { id: "h64", cat: "hours", name: "عاج الظهيرة النقي", sub: "وضوح كامل لأوقات العمل المكثف", fx: "cyber", night: { bg: "#14161a", sky2: "#242830", rail: "linear-gradient(170deg,#1c1f26,#2d333d)", accent: "#eab308", ink: "#f7f8fa", card: "rgba(29,33,40,0.86)" }, day: { bg: "#fafaf7", sky2: "#f0f0ea", rail: "linear-gradient(170deg,#252c38,#3a4454)", accent: "#a16207", ink: "#181d26", card: "rgba(255,255,255,0.96)" } },
    { id: "h65", cat: "hours", name: "كهرمان العصر الهادئ", sub: "إضاءة دافئة لمراجعة المساء", fx: "lanterns", night: { bg: "#1c140c", sky2: "#362616", rail: "linear-gradient(170deg,#291d11,#47321d)", accent: "#f59e0b", ink: "#fdf3e6", card: "rgba(42,30,18,0.85)" }, day: { bg: "#f7efe2", sky2: "#eddcc2", rail: "linear-gradient(170deg,#5c4023,#7a5630)", accent: "#b45309", ink: "#302111", card: "rgba(255,252,245,0.92)" } },
    { id: "h66", cat: "hours", name: "شفق المغرب البنفسجي", sub: "تدرج أرجواني دافئ مع نجوم أولى", fx: "taiz", night: { bg: "#170e26", sky2: "#311c4f", rail: "linear-gradient(170deg,#211438,#3e2466)", accent: "#f5b971", ink: "#f7f0ff", card: "rgba(35,21,59,0.83)" }, day: { bg: "#f0e8fa", sky2: "#faeae2", rail: "linear-gradient(170deg,#4a2d73,#663f9c)", accent: "#9333ea", ink: "#291842", card: "rgba(255,252,255,0.9)" } },
    { id: "h67", cat: "hours", name: "الساعة الزرقاء المخملية", sub: "أجمل لحظات السماء قبل الليل", fx: "taiz", night: { bg: "#071329", sky2: "#122b59", rail: "linear-gradient(170deg,#0b1c3d,#183a78)", accent: "#fbbf24", ink: "#eef4ff", card: "rgba(13,32,69,0.83)" }, day: { bg: "#e2ecfa", sky2: "#eef3fc", rail: "linear-gradient(170deg,#1a3b75,#2753a1)", accent: "#b45309", ink: "#122547", card: "rgba(255,255,255,0.9)" } },
    { id: "h68", cat: "hours", name: "منتصف الليل البترولي", sub: "اللون الأيقوني لـ taiz.info بلمسة أعمق", fx: "taiz", night: { bg: "#02222b", sky2: "#053947", rail: "linear-gradient(170deg,#021d24,#063340)", accent: "#f2c374", ink: "#fff4de", card: "rgba(5,39,48,0.84)" }, day: { bg: "#d9ecef", sky2: "#f0f4f2", rail: "linear-gradient(170deg,#0d3d47,#165866)", accent: "#9c551f", ink: "#11333b", card: "rgba(255,253,249,0.9)" } },
    { id: "h69", cat: "hours", name: "سكون الثالثة فجراً (Deep Focus)", sub: "أعمق تركيز للمذاكرة الليلية", fx: "taiz", night: { bg: "#05070f", sky2: "#0d1326", rail: "linear-gradient(170deg,#080c1a,#121a36)", accent: "#e2b857", ink: "#eef2fa", card: "rgba(12,17,34,0.88)" }, day: { bg: "#eaedf5", sky2: "#f4f6fa", rail: "linear-gradient(170deg,#1a223d,#28345c)", accent: "#996b14", ink: "#141a2e", card: "rgba(255,255,255,0.93)" } },
    { id: "h70", cat: "hours", name: "ذروة الكسوف الكلي", sub: "قرص مظلم محاط ببريق ذهبي خافت", fx: "aurora", night: { bg: "#06060d", sky2: "#14142b", rail: "linear-gradient(170deg,#0b0b1a,#1c1c3b)", accent: "#fbbf24", ink: "#faf6ec", card: "rgba(16,16,34,0.87)" }, day: { bg: "#eeedf5", sky2: "#f7f5f0", rail: "linear-gradient(170deg,#212142,#323263)", accent: "#b45309", ink: "#191933", card: "rgba(255,254,250,0.92)" } },

    // 71–80: WORLD UNIVERSITIES & CAMPUSES
    { id: "u71", cat: "campus", name: "كامبريدج — ساحة العاج والضباب", sub: "هيبة جامعية عريقة", fx: "taiz", night: { bg: "#0c191f", sky2: "#18303b", rail: "linear-gradient(170deg,#11222b,#1e3d4d)", accent: "#e5be70", ink: "#eff7fa", card: "rgba(19,38,48,0.85)" }, day: { bg: "#edf2f0", sky2: "#f7f5ee", rail: "linear-gradient(170deg,#1f3e4d,#2e586e)", accent: "#94681c", ink: "#162b36", card: "rgba(255,254,250,0.92)" } },
    { id: "u72", cat: "campus", name: "السوربون — أردواز باريس", sub: "فكر فرنسي وأناقة جامعية", fx: "rain", night: { bg: "#101521", sky2: "#1f2a40", rail: "linear-gradient(170deg,#161d2e,#283654)", accent: "#d9b779", ink: "#f2f5fa", card: "rgba(24,33,51,0.85)" }, day: { bg: "#eceff5", sky2: "#f5f4f0", rail: "linear-gradient(170deg,#293754,#3c4f78)", accent: "#946b24", ink: "#1b2438", card: "rgba(255,254,252,0.93)" } },
    { id: "u73", cat: "campus", name: "هايدلبرغ — خريف ألمانيا", sub: "أوراق خريف دافئة ومكتبة جامعية", fx: "lanterns", night: { bg: "#1a120e", sky2: "#33221a", rail: "linear-gradient(170deg,#261913,#422b21)", accent: "#e8a556", ink: "#faf0e6", card: "rgba(41,28,21,0.85)" }, day: { bg: "#f6ede4", sky2: "#ead9c8", rail: "linear-gradient(170deg,#593728,#784b36)", accent: "#a8541c", ink: "#301d15", card: "rgba(255,251,247,0.92)" } },
    { id: "u74", cat: "campus", name: "MIT — الشبكة الهندسية الدقيقة", sub: "هندسة نظيفة وعملية للغاية", fx: "cyber", night: { bg: "#0e1116", sky2: "#1c222b", rail: "linear-gradient(170deg,#141820,#242c38)", accent: "#f87171", ink: "#f1f5f9", card: "rgba(22,27,36,0.86)" }, day: { bg: "#eff1f5", sky2: "#f7f8fa", rail: "linear-gradient(170deg,#272f3d,#3b475c)", accent: "#b91c1c", ink: "#171c24", card: "rgba(255,255,255,0.94)" } },
    { id: "u75", cat: "campus", name: "كاوست (KAUST) — نسيم البحر الأحمر", sub: "حرم أبحاث عالمي على شاطئ ثول", fx: "ocean", night: { bg: "#041c24", sky2: "#0a3947", rail: "linear-gradient(170deg,#072733,#0f4a5e)", accent: "#38bdf8", ink: "#e8f8fc", card: "rgba(8,42,54,0.83)" }, day: { bg: "#dff2f7", sky2: "#f5f4ec", rail: "linear-gradient(170deg,#0f4f63,#186c85)", accent: "#0284c7", ink: "#0f2f3b", card: "rgba(255,254,250,0.91)" } },
    { id: "u76", cat: "campus", name: "البترول والمعادن (KFUPM) — ذهب الشرقية", sub: "زمرد جامعي وذهب الطاقة السعودي", fx: "taiz", night: { bg: "#051a12", sky2: "#0c3626", rail: "linear-gradient(170deg,#08261b,#114a35)", accent: "#f2c14e", ink: "#ecfaf4", card: "rgba(10,41,29,0.85)" }, day: { bg: "#e5f2ec", sky2: "#f5f1e4", rail: "linear-gradient(170deg,#0f4d36,#19694c)", accent: "#a16207", ink: "#102e22", card: "rgba(255,254,250,0.92)" } },
    { id: "u77", cat: "campus", name: "ETH زيورخ — الدقة السويسرية", sub: "صفاء أكاديمي ونظام هندسي", fx: "snow", night: { bg: "#0d141f", sky2: "#1b293d", rail: "linear-gradient(170deg,#121d2e,#223552)", accent: "#60a5fa", ink: "#eff6ff", card: "rgba(20,32,48,0.85)" }, day: { bg: "#eaf0f7", sky2: "#f6f8fb", rail: "linear-gradient(170deg,#203857,#2f507a)", accent: "#1d4ed8", ink: "#142336", card: "rgba(255,255,255,0.94)" } },
    { id: "u78", cat: "campus", name: "هارفارد — القرمزي الكلاسيكي", sub: "وقار أكاديمي بلون قرمزي راقٍ", fx: "lanterns", night: { bg: "#1a0c0f", sky2: "#33171d", rail: "linear-gradient(170deg,#291116,#471e26)", accent: "#eab663", ink: "#fcf0f2", card: "rgba(42,19,24,0.86)" }, day: { bg: "#f7ecee", sky2: "#eedde0", rail: "linear-gradient(170deg,#6e1f2d,#4d151f)", accent: "#9f1239", ink: "#301218", card: "rgba(255,252,252,0.92)" } },
    { id: "u79", cat: "campus", name: "ستانفورد — الحجر الرملي المشمس", sub: "دفء كاليفورنيا وروح الابتكار", fx: "taiz", night: { bg: "#1a1310", sky2: "#33241e", rail: "linear-gradient(170deg,#261a16,#422e27)", accent: "#f0b467", ink: "#faf2eb", card: "rgba(41,29,24,0.85)" }, day: { bg: "#f7efe7", sky2: "#ede0d1", rail: "linear-gradient(170deg,#5e322a,#7d453b)", accent: "#9a3412", ink: "#301c18", card: "rgba(255,252,248,0.92)" } },
    { id: "u80", cat: "campus", name: "منارة ومكتبة الإسكندرية", sub: "نور العلم فوق أمواج المتوسط", fx: "ocean", night: { bg: "#051929", sky2: "#0d3352", rail: "linear-gradient(170deg,#082338,#12446b)", accent: "#f5c469", ink: "#edf7ff", card: "rgba(10,39,64,0.83)" }, day: { bg: "#dfeef8", sky2: "#f5f0e6", rail: "linear-gradient(170deg,#154970,#216496)", accent: "#a66919", ink: "#122c42", card: "rgba(255,253,249,0.91)" } },

    // 81–90: ARTISTIC & ARCHITECTURAL SCHOOLS
    { id: "a81", cat: "art", name: "الهندسة الإسلامية المذهّبة", sub: "أزرق ملكي وزخارف نجمية ناعمة", fx: "taiz", night: { bg: "#071829", sky2: "#103254", rail: "linear-gradient(170deg,#0a223b,#14426e)", accent: "#f2c45a", ink: "#f2f7fc", card: "rgba(12,38,64,0.84)" }, day: { bg: "#e6f0f7", sky2: "#f5efe2", rail: "linear-gradient(170deg,#143e66,#1f598f)", accent: "#a86d14", ink: "#122a42", card: "rgba(255,253,248,0.91)" } },
    { id: "a82", cat: "art", name: "آرت ديكو الزمرّدي الذهبي", sub: "فخامة العشرينيات بخطوط حادة", fx: "lanterns", night: { bg: "#051a18", sky2: "#0c3631", rail: "linear-gradient(170deg,#082623,#114a44)", accent: "#f0c462", ink: "#edf8f6", card: "rgba(10,41,37,0.86)" }, day: { bg: "#e4f2ef", sky2: "#f5f0e4", rail: "linear-gradient(170deg,#104d46,#196b61)", accent: "#9e6b16", ink: "#0f2e2a", card: "rgba(255,253,248,0.92)" } },
    { id: "a83", cat: "art", name: "باوهاوس — الشبكة النقية", sub: "بساطة ألمانية وتباين حاد", fx: "cyber", night: { bg: "#121417", sky2: "#22262c", rail: "linear-gradient(170deg,#1a1d21,#2b3038)", accent: "#facc15", ink: "#f8fafc", card: "rgba(26,30,36,0.88)" }, day: { bg: "#f4f4f0", sky2: "#e8e8e2", rail: "linear-gradient(170deg,#1e242b,#313a45)", accent: "#ca8a04", ink: "#14181f", card: "rgba(255,255,252,0.95)" } },
    { id: "a84", cat: "art", name: "موجة أوكييو-إي النيلية", sub: "نيلي ياباني كلاسيكي وأمواج بيضاء", fx: "ocean", night: { bg: "#08172b", sky2: "#133054", rail: "linear-gradient(170deg,#0c213d,#183f6e)", accent: "#e8d5b0", ink: "#f0f5fa", card: "rgba(14,36,64,0.84)" }, day: { bg: "#e7eff5", sky2: "#f5f0e6", rail: "linear-gradient(170deg,#1a3d66,#28568c)", accent: "#8c6527", ink: "#142942", card: "rgba(255,253,249,0.92)" } },
    { id: "a85", cat: "art", name: "فجر مونيه الانطباعي", sub: "ضباب مائي وردي وأزرق حالم", fx: "petals", night: { bg: "#121729", sky2: "#262e4d", rail: "linear-gradient(170deg,#1a2038,#2f3961)", accent: "#f5b895", ink: "#f5f4fa", card: "rgba(27,34,59,0.82)" }, day: { bg: "#edf0f8", sky2: "#f8ece6", rail: "linear-gradient(170deg,#35426b,#4c5d91)", accent: "#b56241", ink: "#202740", card: "rgba(255,253,252,0.9)" } },
    { id: "a86", cat: "art", name: "حبر الزن البسيط", sub: "هدوء فكري مطلق للكتابة", fx: "snow", night: { bg: "#101212", sky2: "#202424", rail: "linear-gradient(170deg,#171a1a,#292e2e)", accent: "#a7f3d0", ink: "#f0f5f4", card: "rgba(25,29,29,0.87)" }, day: { bg: "#f2f4f3", sky2: "#e6eae8", rail: "linear-gradient(170deg,#2b3333,#404d4d)", accent: "#047857", ink: "#181f1f", card: "rgba(255,255,254,0.94)" } },
    { id: "a87", cat: "art", name: "دفء الشمال (Nordic Hygge)", sub: "خشب فاتح وثلج هادئ ودفء مريح", fx: "snow", night: { bg: "#14181f", sky2: "#252c38", rail: "linear-gradient(170deg,#1c212b,#2e3747)", accent: "#eab875", ink: "#f4f6fa", card: "rgba(29,35,46,0.85)" }, day: { bg: "#f2f2ee", sky2: "#e8e8e2", rail: "linear-gradient(170deg,#323d4d,#48576e)", accent: "#a36824", ink: "#1e2530", card: "rgba(255,254,251,0.93)" } },
    { id: "a88", cat: "art", name: "سينما نوار الكهرمانية", sub: "إضاءة درامية دافئة وسط ظلام أنيق", fx: "rain", night: { bg: "#0d0c0a", sky2: "#1f1c16", rail: "linear-gradient(170deg,#171511,#2b261e)", accent: "#f59e0b", ink: "#faf4e8", card: "rgba(25,22,18,0.88)" }, day: { bg: "#f2efe9", sky2: "#e6e0d5", rail: "linear-gradient(170deg,#332d24,#4a4134)", accent: "#b45309", ink: "#211d17", card: "rgba(255,253,249,0.93)" } },
    { id: "a89", cat: "art", name: "البيت الزجاجي النباتي", sub: "نضارة أوراق خضراء وضوء صباح", fx: "rain", night: { bg: "#081c14", sky2: "#123828", rail: "linear-gradient(170deg,#0c291d,#174a35)", accent: "#86efac", ink: "#ecfaf2", card: "rgba(14,43,31,0.83)" }, day: { bg: "#e5f5ec", sky2: "#f3faf5", rail: "linear-gradient(170deg,#165239,#227351)", accent: "#15803d", ink: "#113324", card: "rgba(255,255,252,0.91)" } },
    { id: "a90", cat: "art", name: "خريطة الأسطرلاب السماوي", sub: "نجوم ومسارات فلكية مذهّبة", fx: "taiz", night: { bg: "#050f24", sky2: "#0d234d", rail: "linear-gradient(170deg,#081736,#122f66)", accent: "#f5cc6c", ink: "#f0f5ff", card: "rgba(11,28,61,0.84)" }, day: { bg: "#e6eef8", sky2: "#f5f1e4", rail: "linear-gradient(170deg,#17346b,#244d96)", accent: "#a87014", ink: "#122342", card: "rgba(255,254,250,0.91)" } },

    // 91–100: MADAR ROYAL SIGNATURE EDITIONS
    { id: "r91", cat: "royal", name: "مَدار × تعز (البترولي الذهبي الأسطوري)", sub: "أقوى دمج بين سحر taiz.info وهوية مَدار", fx: "taiz", night: { bg: "#022c38", sky2: "#064959", rail: "linear-gradient(170deg,#02222c,#073e4d)", accent: "#f0bf71", ink: "#fff3d8", card: "rgba(5,44,56,0.82)" }, day: { bg: "#dbeff5", sky2: "#f7eedd", rail: "linear-gradient(170deg,#0f3f4a,#195966)", accent: "#9e531d", ink: "#143b42", card: "rgba(255,252,246,0.89)" } },
    { id: "r92", cat: "royal", name: "تاج مَدار الزمرّدي الملكي", sub: "زمرد عميق + ذهب مصقول + شُهب ليلية", fx: "taiz", night: { bg: "#03241b", sky2: "#084535", rail: "linear-gradient(170deg,#042e23,#0b5441)", accent: "#f2c65e", ink: "#f2faf6", card: "rgba(6,48,37,0.83)" }, day: { bg: "#e2f2ec", sky2: "#f7f2e6", rail: "linear-gradient(170deg,#0d4a3a,#166953)", accent: "#9e6616", ink: "#0f3329", card: "rgba(255,253,249,0.91)" } },
    { id: "r93", cat: "royal", name: "سيادة الكسوف (Eclipse Sovereign)", sub: "مثالي لجامعة أمن الطاقة و GRC 2027", fx: "aurora", night: { bg: "#060c1f", sky2: "#10204a", rail: "linear-gradient(170deg,#09122e,#152a61)", accent: "#f5c249", ink: "#eef4ff", card: "rgba(13,25,58,0.85)" }, day: { bg: "#e6eef9", sky2: "#f5f4ed", rail: "linear-gradient(170deg,#182f66,#254694)", accent: "#b45309", ink: "#122145", card: "rgba(255,254,250,0.92)" } },
    { id: "r94", cat: "royal", name: "أفق الصقر (MADAR Falcon)", sub: "قوة تنفيذية بحواف برونزية وذهبية", fx: "taiz", night: { bg: "#0c141c", sky2: "#1b2c3d", rail: "linear-gradient(170deg,#111d29,#22374d)", accent: "#e8b95b", ink: "#f2f6fa", card: "rgba(21,34,48,0.85)" }, day: { bg: "#ebf0f5", sky2: "#f5efe6", rail: "linear-gradient(170deg,#1f3447,#304e69)", accent: "#9e6319", ink: "#162433", card: "rgba(255,253,249,0.92)" } },
    { id: "r95", cat: "royal", name: "شفق متعدد اللغات (Polyglot Aurora)", sub: "توهج حيّ يحتفي باللغات الست", fx: "aurora", night: { bg: "#061424", sky2: "#123254", rail: "linear-gradient(170deg,#091e36,#17426e)", accent: "#38bdf8", ink: "#eef8ff", card: "rgba(12,36,61,0.82)" }, day: { bg: "#e2f1fa", sky2: "#f2f5fc", rail: "linear-gradient(170deg,#164573,#23629e)", accent: "#0284c7", ink: "#102b47", card: "rgba(255,255,255,0.9)" } },
    { id: "r96", cat: "royal", name: "مركز قيادة الطاقة (Energy Command)", sub: "تباين حاد لمتابعة الحوكمة والاختبارات", fx: "cyber", night: { bg: "#041219", sky2: "#0a2a38", rail: "linear-gradient(170deg,#071c26,#0f3b4f)", accent: "#34d399", ink: "#ebfaf6", card: "rgba(9,35,46,0.85)" }, day: { bg: "#e0f2f5", sky2: "#f2f7f8", rail: "linear-gradient(170deg,#104657,#19637a)", accent: "#059669", ink: "#0e2d38", card: "rgba(255,255,255,0.91)" } },
    { id: "r97", cat: "royal", name: "مكتبة مَدار الكبرى (Grand Library)", sub: "أدفأ تصميم لقراءة الـ 22 رواية كاملة", fx: "lanterns", night: { bg: "#140f0c", sky2: "#291e17", rail: "linear-gradient(170deg,#1f1712,#36271e)", accent: "#e8bc66", ink: "#faf2e6", card: "rgba(36,26,20,0.86)" }, day: { bg: "#f7f1e6", sky2: "#ece1ce", rail: "linear-gradient(170deg,#473426,#634935)", accent: "#9c6218", ink: "#291d14", card: "rgba(255,252,246,0.93)" } },
    { id: "r98", cat: "royal", name: "الملاذ الهادئ (Quiet Sanctuary)", sub: "بلا أي ضوضاء بصرية — للتركيز الكامل", fx: "snow", night: { bg: "#0e1518", sky2: "#1b282e", rail: "linear-gradient(170deg,#141e22,#23343b)", accent: "#a5c9ca", ink: "#f0f5f5", card: "rgba(23,34,38,0.86)" }, day: { bg: "#eef2f2", sky2: "#f6f8f8", rail: "linear-gradient(170deg,#283c42,#3b565e)", accent: "#2c6b70", ink: "#182629", card: "rgba(255,255,255,0.94)" } },
    { id: "r99", cat: "royal", name: "إصدار 2027 التنفيذي (Executive 2027)", sub: "تصميم قيادي مستقبلي لتخرّج 2027", fx: "taiz", night: { bg: "#08121f", sky2: "#132945", rail: "linear-gradient(170deg,#0c1b2e,#1a375c)", accent: "#f2c14e", ink: "#f2f6fc", card: "rgba(15,32,54,0.85)" }, day: { bg: "#e8eff7", sky2: "#f6f2e8", rail: "linear-gradient(170deg,#1b3557,#294e7d)", accent: "#a86b14", ink: "#132338", card: "rgba(255,254,250,0.92)" } },
    { id: "r100", cat: "royal", name: "ألماس مَدار النقي (Pure Diamond)", sub: "نقاء كريستالي مع لمعان خفي ليلاً ونهاراً", fx: "aurora", night: { bg: "#090f1a", sky2: "#162540", rail: "linear-gradient(170deg,#0e1729,#1e3257)", accent: "#e2e8f0", ink: "#f8fafc", card: "rgba(18,30,52,0.82)" }, day: { bg: "#f1f5f9", sky2: "#ffffff", rail: "linear-gradient(170deg,#1e293b,#334155)", accent: "#0f4c3a", ink: "#0f172a", card: "rgba(255,255,255,0.94)" } }
  ];

  let st = (() => {
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign({ activeId: "r91", mode: "day", enabled: true }, p);
    } catch (_) {
      return { activeId: "r91", mode: "day", enabled: true };
    }
  })();

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function getDesign(id) { return DESIGNS_100.find((d) => d.id === id) || DESIGNS_100[0]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }

  // ===================== LIVING TAIZ-STYLE CANVAS SKY RENDERER =====================
  const TAU = Math.PI * 2;
  const FLOCK = [
    [-58, -9, 0.68], [-32, 14, 0.81], [-21, -22, 0.92],
    [0, 3, 1.05], [22, -11, 0.74], [43, 9, 0.63], [60, -7, 0.86]
  ];

  function createStarField(count, seed) {
    const out = [];
    let x = seed || 1337;
    const rnd = () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; };
    for (let i = 0; i < count; i++) {
      out.push({ x: rnd(), y: rnd() * 0.72, size: 0.6 + rnd() * 1.4, speed: 0.6 + rnd() * 1.8, phase: rnd() * TAU, bright: rnd() > 0.86 });
    }
    return out;
  }

  function drawAtmosphereFrame(ctx, w, h, t, mix, design, stars, meteorState) {
    const pal = mix > 0.5 ? design.day : design.night;
    // Smooth sky gradient blending night <-> day
    ctx.clearRect(0, 0, w, h);
    const gN = ctx.createLinearGradient(0, 0, 0, h);
    gN.addColorStop(0, design.night.bg);
    gN.addColorStop(1, design.night.sky2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = gN;
    ctx.fillRect(0, 0, w, h);

    if (mix > 0.01) {
      const gD = ctx.createLinearGradient(0, 0, 0, h);
      gD.addColorStop(0, design.day.bg);
      gD.addColorStop(1, design.day.sky2);
      ctx.globalAlpha = mix;
      ctx.fillStyle = gD;
      ctx.fillRect(0, 0, w, h);
    }

    // Aurora ribbon effect (night or aurora designs)
    if (design.fx === "aurora" && mix < 0.95) {
      ctx.save();
      ctx.globalAlpha = (1 - mix) * 0.28;
      const ag = ctx.createLinearGradient(0, h * 0.12, w, h * 0.55);
      ag.addColorStop(0, "transparent");
      ag.addColorStop(0.35, design.night.accent);
      ag.addColorStop(0.65, "#38bdf8");
      ag.addColorStop(1, "transparent");
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.35);
      for (let px = 0; px <= w; px += 24) {
        ctx.lineTo(px, h * 0.26 + Math.sin(px * 0.008 + t * 0.7) * (h * 0.07));
      }
      ctx.lineTo(w, h * 0.55);
      ctx.lineTo(0, h * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Night stars + 4-point diamond sparkles + shooting meteor (exact taiz.info DNA!)
    if (mix < 0.98) {
      ctx.save();
      ctx.fillStyle = "#ffedca";
      for (const s of stars) {
        const sx = s.x * w;
        const sy = s.y * h;
        const glow = 0.48 + Math.sin(t * s.speed + s.phase) * 0.42;
        ctx.globalAlpha = (1 - mix) * glow * 0.85;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, TAU);
        ctx.fill();
        if (s.bright) {
          const r = 2 + glow * 4.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy - r);
          ctx.quadraticCurveTo(sx + 0.4, sy - 0.5, sx + r * 0.7, sy);
          ctx.quadraticCurveTo(sx + 0.4, sy + 0.5, sx, sy + r);
          ctx.quadraticCurveTo(sx - 0.4, sy + 0.5, sx - r * 0.7, sy);
          ctx.quadraticCurveTo(sx - 0.4, sy - 0.5, sx, sy - r);
          ctx.fill();
        }
      }
      // Periodic shooting star
      if (meteorState) {
        const el = (t - meteorState.start) / 1.5;
        if (el > 1) {
          meteorState.x = 0.28 + Math.random() * 0.65;
          meteorState.y = 0.06 + Math.random() * 0.14;
          meteorState.start = t + 5 + Math.random() * 8;
        } else if (el >= 0) {
          const len = Math.min(w * 0.32, 240);
          const mx = meteorState.x * w - el * len;
          const my = meteorState.y * h + el * len * 0.42;
          const tx = mx + len * 0.34;
          const ty = my - len * 0.14;
          const tr = ctx.createLinearGradient(mx, my, tx, ty);
          tr.addColorStop(0, "#fff2c0");
          tr.addColorStop(1, "rgba(255,237,204,0)");
          ctx.globalAlpha = Math.sin(el * Math.PI) * 0.88 * (1 - mix);
          ctx.strokeStyle = tr;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }
      // Subtle glowing crescent moon
      ctx.globalAlpha = (1 - mix) * 0.9;
      const cx = w * 0.82;
      const cy = h * (0.2 + mix * 0.12);
      const cr = Math.max(8, Math.min(18, w * 0.025));
      ctx.fillStyle = "#fff0c8";
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, TAU);
      ctx.fill();
      ctx.fillStyle = design.night.bg;
      ctx.beginPath();
      ctx.arc(cx - cr * 0.36, cy - cr * 0.2, cr * 0.92, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    // Lantern bokeh / Snow / Petals / Rain / Ocean wave shimmer
    ctx.save();
    if (design.fx === "lanterns" || design.fx === "taiz") {
      for (let i = 0; i < 8; i++) {
        const lx = ((i * 0.13 + 0.06) % 0.94) * w;
        const ly = h * (0.72 + Math.sin(i * 2.1) * 0.1);
        const pulse = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1.1 + i * 0.2) + i));
        const rad = 14 + (i % 3) * 8;
        const rg = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad);
        rg.addColorStop(0, "rgba(255,245,203,0.9)");
        rg.addColorStop(0.35, "rgba(255,190,90,0.38)");
        rg.addColorStop(1, "transparent");
        ctx.globalAlpha = (1 - mix) * pulse * 0.85;
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(lx, ly, rad, 0, TAU);
        ctx.fill();
      }
    } else if (design.fx === "snow" || design.fx === "petals") {
      ctx.fillStyle = design.fx === "petals" ? "#fbcfe8" : "#ffffff";
      for (let i = 0; i < 20; i++) {
        const sx = ((i * 0.097 + Math.sin(t * 0.6 + i) * 0.03) * w + w) % w;
        const sy = ((t * (18 + (i % 5) * 6) + i * 37) % h);
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.ellipse(sx, sy, design.fx === "petals" ? 3.5 : 2, 2, t + i, 0, TAU);
        ctx.fill();
      }
    } else if (design.fx === "rain") {
      ctx.strokeStyle = mix > 0.5 ? "rgba(56,110,145,0.28)" : "rgba(186,230,253,0.28)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 22; i++) {
        const rx = ((i * 53 + t * 22) % w);
        const ry = ((i * 39 + t * 140) % h);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 3, ry + 12);
        ctx.stroke();
      }
    } else if (design.fx === "ocean") {
      ctx.strokeStyle = mix > 0.5 ? "rgba(255,255,255,0.45)" : "rgba(240,194,112,0.28)";
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        for (let px = 0; px <= w; px += 18) {
          const py = h * (0.76 + k * 0.07) + Math.sin(px * 0.02 + t * (1.2 + k * 0.3) + k) * 4;
          if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    } else if (design.fx === "cyber") {
      ctx.strokeStyle = mix > 0.5 ? "rgba(30,58,138,0.1)" : "rgba(96,165,250,0.14)";
      ctx.lineWidth = 1;
      const step = Math.max(26, Math.round(w / 10));
      for (let px = 0; px < w; px += step) {
        ctx.beginPath(); ctx.moveTo(px, h * 0.55); ctx.lineTo(px, h); ctx.stroke();
      }
    }
    ctx.restore();

    // Daylight gliding birds + warm breeze haze (exact taiz.info daylight magic!)
    if (mix > 0.05) {
      ctx.save();
      const bx = ((t * 0.03 + 0.25) % 1.32 - 0.16) * w;
      const by = h * (0.42 + 0.025 * Math.sin(t * 0.4));
      const bScale = Math.min(1.05, w / 420);
      ctx.fillStyle = pal.ink || "#163f44";
      for (let i = 0; i < FLOCK.length; i++) {
        const [dx, dy, sc] = FLOCK[i];
        const phase = t * (5.6 + i * 0.3) + i * 2;
        const flap = Math.max(0, Math.sin(t * 0.9 + i));
        const lift = 2.4 + Math.sin(phase) * 6.5 * flap;
        const span = 10 - Math.abs(lift) * 0.22;
        ctx.save();
        ctx.globalAlpha = mix * sc * 0.72;
        ctx.translate(bx + bScale * (dx + 5 * Math.sin(t * 0.65 + i)), by + bScale * (dy + Math.sin(t + i) * 3.5));
        ctx.scale(bScale * sc, bScale * sc);
        ctx.beginPath();
        ctx.moveTo(-span, -lift);
        ctx.quadraticCurveTo(-3.5, -lift * 0.5 - 1.8, 0, -0.5);
        ctx.quadraticCurveTo(3.5, -lift * 0.5 - 1.8, span, -lift);
        ctx.quadraticCurveTo(2.8, -lift * 0.28 + 0.3, 0, 2);
        ctx.quadraticCurveTo(-2.8, -lift * 0.28 + 0.3, -span, -lift);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // Subtle horizon mountain/citadel silhouette along bottom edge
    ctx.save();
    ctx.globalAlpha = mix > 0.5 ? 0.12 : 0.32;
    ctx.fillStyle = mix > 0.5 ? design.day.ink : "#011218";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.82);
    ctx.quadraticCurveTo(w * 0.22, h * 0.68, w * 0.46, h * 0.78);
    ctx.quadraticCurveTo(w * 0.74, h * 0.64, w, h * 0.8);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ===================== LIVE SITE-WIDE ATMOSPHERE LAYER =====================
  let bgCanvas = null;
  let bgCtx = null;
  let bgStars = createStarField(75, 2027);
  let bgMeteor = { x: 0.75, y: 0.08, start: 2.5 };
  let bgMix = st.mode === "day" ? 1 : 0;
  let bgClock = 0;
  let bgLast = 0;
  let bgRaf = 0;

  function ensureBgCanvas() {
    if (bgCanvas) return bgCanvas;
    bgCanvas = document.createElement("canvas");
    bgCanvas.id = "madarLiveAtmoCanvas";
    bgCanvas.setAttribute("aria-hidden", "true");
    bgCanvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;transition:opacity 0.6s ease;";
    document.body.prepend(bgCanvas);
    bgCtx = bgCanvas.getContext("2d");
    const resize = () => {
      if (!bgCanvas) return;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      bgCanvas.width = Math.round(window.innerWidth * dpr);
      bgCanvas.height = Math.round(window.innerHeight * dpr);
      if (bgCtx) bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", resize);
    resize();
    const tick = (now) => {
      if (!document.hidden && st.enabled && bgCtx) {
        if (now - bgLast >= 34) {
          const dt = Math.min(0.08, (now - bgLast) / 1000 || 0.033);
          bgLast = now;
          bgClock += dt;
          const target = st.mode === "day" ? 1 : 0;
          bgMix += (target - bgMix) * Math.min(1, dt * 2.2);
          drawAtmosphereFrame(bgCtx, window.innerWidth, window.innerHeight, bgClock, bgMix, getDesign(st.activeId), bgStars, bgMeteor);
        }
      }
      bgRaf = requestAnimationFrame(tick);
    };
    bgRaf = requestAnimationFrame(tick);
    return bgCanvas;
  }

  function applyDesignToPlatform() {
    const d = getDesign(st.activeId);
    const isDay = st.mode === "day";
    const pal = isDay ? d.day : d.night;
    const root = document.documentElement;
    root.setAttribute("data-theme", isDay ? "light" : "dark");
    root.setAttribute("data-madar-atmo", st.enabled ? d.id : "off");
    root.style.setProperty("--arc-rail-bg", pal.rail);
    root.style.setProperty("--madar-atmo-accent", pal.accent);
    root.style.setProperty("--madar-atmo-bg", pal.bg);
    root.style.setProperty("--madar-atmo-card", pal.card);
    root.style.setProperty("--madar-atmo-ink", pal.ink);
    if (st.enabled) {
      ensureBgCanvas();
      if (bgCanvas) bgCanvas.style.opacity = "1";
    } else if (bgCanvas) {
      bgCanvas.style.opacity = "0";
    }
    // Sync theme button label in sidebar
    const tb = document.getElementById("themeBtn");
    if (tb) tb.textContent = isDay ? "☾ ليلي" : "☀️ نهاري";
    const fab = document.getElementById("madarTaizThemeFab");
    if (fab) {
      fab.classList.toggle("is-day", isDay);
      fab.title = isDay ? "التبديل للوضع الليلي التفاعلي (مثل taiz.info)" : "التبديل للوضع النهاري التفاعلي (مثل taiz.info)";
    }
  }

  function ensureTaizDayNightButton() {
    if (document.getElementById("madarTaizThemeFab")) return;
    const btn = document.createElement("button");
    btn.id = "madarTaizThemeFab";
    btn.type = "button";
    btn.className = "madar-taiz-fab" + (st.mode === "day" ? " is-day" : "");
    btn.innerHTML = `<span class="mtf-sun">☀️</span><span class="mtf-moon">🌙</span>`;
    btn.title = "التبديل السينمائي بين الوضع الليلي والنهاري (Taiz Atmosphere)";
    btn.onclick = () => toggleDayNight();
    document.body.appendChild(btn);
  }

  function toggleDayNight(forceMode) {
    st.mode = forceMode || (st.mode === "day" ? "night" : "day");
    st.enabled = true;
    save();
    applyDesignToPlatform();
    if (typeof window.showToast === "function") {
      window.showToast(st.mode === "day" ? "☀️ الوضع النهاري التفاعلي — طيور السماء وضوء الصباح!" : "🌙 الوضع الليلي التفاعلي — نجوم وشُهب وهلال!", "ok");
    }
  }

  // ===================== INTERACTIVE 100-DESIGN LIVE STUDIO MODAL =====================
  let studioCat = "all";
  let studioQuery = "";
  let studioPreviewMode = st.mode;
  let studioAnimRaf = 0;
  let studioCardAnims = [];

  function stopStudioAnimations() {
    if (studioAnimRaf) cancelAnimationFrame(studioAnimRaf);
    studioAnimRaf = 0;
    studioCardAnims = [];
  }

  function closeStudio() {
    stopStudioAnimations();
    const m = document.getElementById("madarAtmoStudioModal");
    if (m) m.remove();
  }

  function renderStudioGrid() {
    stopStudioAnimations();
    const grid = document.getElementById("atmoStudioGrid");
    if (!grid) return;
    const q = studioQuery.trim().toLowerCase();
    const list = DESIGNS_100.filter((d) => {
      if (studioCat !== "all" && d.cat !== studioCat) return false;
      if (q && !(d.name.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q) || d.id.includes(q))) return false;
      return true;
    });
    const cnt = document.getElementById("atmoStudioCount");
    if (cnt) cnt.textContent = `${list.length} / 100 تصميم تفاعلي حيّ`;

    grid.innerHTML = list.map((d, idx) => {
      const isAct = st.enabled && st.activeId === d.id;
      const pal = studioPreviewMode === "day" ? d.day : d.night;
      return `
        <div class="atmo-card ${isAct ? "is-active" : ""}" data-design-id="${d.id}">
          <div class="atmo-stage" style="background:${pal.bg};">
            <canvas class="atmo-mini-canvas" data-did="${d.id}" width="260" height="118"></canvas>
            <span class="atmo-num">#${DESIGNS_100.indexOf(d) + 1}</span>
            <span class="atmo-fx-tag">${esc(d.fx)}</span>
            <div class="atmo-mini-ui" style="color:${pal.ink};">
              <div class="atmo-mini-title">مَدار | MADAR</div>
              <div class="atmo-mini-pills">
                <span style="background:${pal.accent};color:#09111f;">اللغات</span>
                <span style="background:${pal.card};border:1px solid ${pal.accent};">الجامعة</span>
              </div>
            </div>
          </div>
          <div class="atmo-card-foot">
            <div>
              <strong>${esc(d.name)}</strong>
              <small>${esc(d.sub)}</small>
            </div>
            <button type="button" class="${isAct ? "navy" : "mini"}" onclick="QATMO.applyDesign('${d.id}')">${isAct ? "✅ مُطبّق" : "✨ طبّق"}</button>
          </div>
        </div>
      `;
    }).join("");

    // Animate ONLY visible canvases smoothly via IntersectionObserver!
    const visibleSet = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) visibleSet.add(e.target);
        else visibleSet.delete(e.target);
      });
    }, { root: document.getElementById("atmoStudioScroll"), threshold: 0.05 });

    studioCardAnims = [];
    grid.querySelectorAll("canvas.atmo-mini-canvas").forEach((cv, i) => {
      const d = getDesign(cv.getAttribute("data-did"));
      const item = {
        cv,
        ctx: cv.getContext("2d"),
        design: d,
        stars: createStarField(24, 100 + i * 37),
        meteor: { x: 0.7, y: 0.1, start: 1 + (i % 5) },
        mix: studioPreviewMode === "day" ? 1 : 0
      };
      studioCardAnims.push(item);
      io.observe(cv);
      // Draw initial frame immediately
      drawAtmosphereFrame(item.ctx, cv.width, cv.height, 1.2 + i * 0.3, item.mix, item.design, item.stars, item.meteor);
    });

    let last = 0;
    let clk = 0;
    const loop = (now) => {
      if (!document.getElementById("madarAtmoStudioModal")) return;
      if (now - last >= 45) {
        const dt = Math.min(0.08, (now - last) / 1000 || 0.045);
        last = now;
        clk += dt;
        const target = studioPreviewMode === "day" ? 1 : 0;
        for (const it of studioCardAnims) {
          if (!visibleSet.has(it.cv)) continue;
          it.mix += (target - it.mix) * Math.min(1, dt * 3.5);
          drawAtmosphereFrame(it.ctx, it.cv.width, it.cv.height, clk, it.mix, it.design, it.stars, it.meteor);
        }
      }
      studioAnimRaf = requestAnimationFrame(loop);
    };
    studioAnimRaf = requestAnimationFrame(loop);
  }

  function openStudio() {
    closeStudio();
    studioPreviewMode = st.mode;
    const wrap = document.createElement("div");
    wrap.id = "madarAtmoStudioModal";
    wrap.className = "atmo-studio-backdrop";
    wrap.innerHTML = `
      <div class="atmo-studio-shell" onclick="event.stopPropagation()">
        <div class="atmo-studio-head">
          <div>
            <div style="font-size:0.72rem;color:#f0bf71;font-weight:800;letter-spacing:0.06em;">TAIZ-INSPIRED LIVING ATMOSPHERE ENGINE • 100 INTERACTIVE DESIGNS</div>
            <h2 style="margin:2px 0 0;font-size:1.18rem;">🌌 استوديو الـ 100 تصميم الحيّ والتفاعلي (ليلي ⇄ نهاري)</h2>
          </div>
          <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
            <button type="button" id="atmoPrevModeBtn" class="atmo-mode-toggle" onclick="QATMO.toggleStudioPreviewMode()">
              ${studioPreviewMode === "day" ? "☀️ معاينة النهار (اضغط لليل 🌙)" : "🌙 معاينة الليل (اضغط للنهار ☀️)"}
            </button>
            <button type="button" class="mini" onclick="QATMO.toggleEnabled()">${st.enabled ? "⏸️ إيقاف الخلفية الحية" : "▶️ تفعيل الخلفية الحية"}</button>
            <button type="button" class="mini" onclick="QATMO.closeStudio()">✕ إغلاق</button>
          </div>
        </div>
        <div class="atmo-studio-bar">
          <input type="search" class="atmo-search" placeholder="🔍 ابحث باسم التصميم أو المدينة (تعز، العُلا، أكسفورد، نيوم، شفق، زجاج...)" value="${esc(studioQuery)}" oninput="QATMO.setQuery(this.value)" />
          <span id="atmoStudioCount" style="font-size:0.78rem;font-weight:800;color:#f0bf71;">100 / 100 تصميم تفاعلي حيّ</span>
        </div>
        <div class="atmo-cats">
          ${CATEGORIES.map((c) => `<button type="button" class="atmo-cat-btn ${studioCat === c.id ? "is-on" : ""}" onclick="QATMO.setCat('${c.id}')">${c.ar}</button>`).join("")}
        </div>
        <div id="atmoStudioScroll" class="atmo-studio-scroll">
          <div id="atmoStudioGrid" class="atmo-studio-grid"></div>
        </div>
      </div>
    `;
    wrap.onclick = closeStudio;
    document.body.appendChild(wrap);
    renderStudioGrid();
  }

  window.QATMO = {
    DESIGNS_100,
    openStudio,
    closeStudio,
    toggleDayNight,
    toggleEnabled() {
      st.enabled = !st.enabled;
      save();
      applyDesignToPlatform();
      openStudio();
    },
    toggleStudioPreviewMode() {
      studioPreviewMode = studioPreviewMode === "day" ? "night" : "day";
      const btn = document.getElementById("atmoPrevModeBtn");
      if (btn) btn.textContent = studioPreviewMode === "day" ? "☀️ معاينة النهار (اضغط لليل 🌙)" : "🌙 معاينة الليل (اضغط للنهار ☀️)";
      // Also update card UI text contrast smoothly
      document.querySelectorAll("#atmoStudioGrid .atmo-card").forEach((card) => {
        const d = getDesign(card.getAttribute("data-design-id"));
        const pal = studioPreviewMode === "day" ? d.day : d.night;
        const ui = card.querySelector(".atmo-mini-ui");
        if (ui) ui.style.color = pal.ink;
      });
    },
    setCat(c) {
      studioCat = c;
      document.querySelectorAll(".atmo-cat-btn").forEach((b) => b.classList.remove("is-on"));
      const idx = CATEGORIES.findIndex((x) => x.id === c);
      const btns = document.querySelectorAll(".atmo-cat-btn");
      if (btns[idx]) btns[idx].classList.add("is-on");
      renderStudioGrid();
    },
    setQuery(q) {
      studioQuery = q || "";
      renderStudioGrid();
    },
    applyDesign(id) {
      st.activeId = id;
      st.mode = studioPreviewMode;
      st.enabled = true;
      save();
      applyDesignToPlatform();
      renderStudioGrid();
      const d = getDesign(id);
      if (typeof window.showToast === "function") {
        window.showToast(`🌌 تم تطبيق تصميم «${d.name}» (${st.mode === "day" ? "نهاري ☀️" : "ليلي 🌙"}) على المنصة بالكامل!`, "ok");
      }
    }
  };

  function boot() {
    applyDesignToPlatform();
    ensureTaizDayNightButton();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
