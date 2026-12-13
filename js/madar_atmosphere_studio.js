/* MADAR v85 — Authentic Taiz.info Living Interactive Atmosphere Engine + 100 Full-Architecture Interactive Designs Studio */
(function () {
  "use strict";

  const STORE_KEY = "madar_atmosphere_studio_v84";

  const CATEGORIES = [
    { id: "all",        ar: "الكل (100 تصميم)" },
    { id: "taiz",       ar: "🌌 تعز والعمارة العربية" },
    { id: "library",    ar: "🏛️ المكتبات واللغات" },
    { id: "energy",     ar: "⚡ الطاقة و GRC 2027" },
    { id: "nature",     ar: "🌊 الطبيعة والسماء الحية" },
    { id: "manuscript", ar: "📜 المخطوطات والقراءة" },
    { id: "glass",      ar: "💎 الزجاج السائل الحديث" },
    { id: "hours",      ar: "🌅 لحظات اليوم الساحرة" },
    { id: "campus",     ar: "🎓 الجامعات العالمية" },
    { id: "art",        ar: "🎨 المدارس الفنية" },
    { id: "royal",      ar: "👑 إصدارات مَدار الملكية" }
  ];

  // 10 Distinct Hand-Crafted Architectural & Landscape SVG Worlds (matching taiz.info depth & multi-tier silhouettes!)
  const ARCHITECTURES = {
    citadel: {
      back: "M0,300 L0,210 Q110,168 230,196 Q360,115 510,148 Q640,95 790,152 Q930,120 1070,174 Q1150,156 1200,180 L1200,300 Z",
      mid:  "M0,300 L0,235 L70,224 L95,195 L130,195 L155,222 L240,216 L265,180 L282,180 L288,155 L294,180 L312,180 L325,212 L410,206 L445,162 L462,145 L478,162 L495,162 L510,132 L516,112 L522,132 L542,162 L575,162 L605,204 L695,196 L728,168 L745,152 L762,168 L800,198 L890,185 L930,142 L955,142 L960,118 L966,142 L995,152 L1025,196 L1120,205 L1200,222 L1200,300 Z",
      front:"M0,300 L0,256 L115,244 L190,250 L295,236 L390,248 L515,228 L645,246 L775,234 L910,245 L1065,232 L1200,252 L1200,300 Z",
      lamps: [[10,82],[18,76],[24,72],[31,78],[39,71],[44,64],[51,58],[58,69],[64,75],[73,68],[80,74],[88,62],[94,76]]
    },
    arabia: {
      back: "M0,300 L0,225 Q180,188 340,215 Q520,170 720,205 Q920,165 1100,198 L1200,210 L1200,300 Z",
      mid:  "M0,300 L0,240 L60,240 L60,205 L75,192 L90,205 L105,192 L120,205 L135,192 L150,205 L150,240 L260,240 L260,182 L285,164 L310,182 L335,164 L360,182 L360,240 L500,232 L540,162 L615,162 L655,232 L790,238 L790,195 L808,180 L826,195 L844,180 L862,195 L862,238 L980,235 L1015,172 L1085,172 L1115,235 L1200,242 L1200,300 Z",
      front:"M0,300 L0,262 Q240,242 480,260 Q760,240 1020,258 L1200,252 L1200,300 Z",
      lamps: [[9,76],[14,72],[25,69],[30,74],[46,66],[52,70],[68,75],[73,71],[85,68],[91,74]]
    },
    library: {
      back: "M0,300 L0,220 L160,210 L260,165 L360,210 L540,205 L600,130 L660,205 L850,202 L940,152 L1030,202 L1200,218 L1200,300 Z",
      mid:  "M0,300 L0,238 L90,238 L90,188 Q140,152 190,188 L190,238 L290,238 L290,194 L320,194 L335,148 L350,194 L385,194 L385,238 L525,238 L525,178 Q600,115 675,178 L675,238 L790,238 L790,190 L860,190 L860,162 L878,136 L896,162 L896,190 L945,190 L945,238 L1045,238 L1045,186 Q1100,158 1155,186 L1155,238 L1200,238 L1200,300 Z",
      front:"M0,300 L0,260 L1200,260 L1200,300 Z",
      lamps: [[12,72],[16,76],[28,74],[48,66],[53,66],[58,72],[72,72],[76,68],[89,73],[94,75]]
    },
    energy: {
      back: "M0,300 L0,235 L180,225 L340,238 L520,218 L700,235 L920,212 L1100,228 L1200,236 L1200,300 Z",
      mid:  "M0,300 L0,248 L110,248 L110,182 L145,182 L145,248 L210,248 L225,132 L250,132 L265,248 L360,248 L372,190 L420,190 L420,248 L560,248 L578,96 L600,72 L622,96 L640,248 L750,248 L765,160 L815,160 L828,248 L920,248 L938,140 L972,140 L988,248 L1075,248 L1090,188 L1140,188 L1155,248 L1200,248 L1200,300 Z",
      front:"M0,300 L0,266 L1200,266 L1200,300 Z",
      lamps: [[11,70],[20,56],[33,72],[49,42],[51,58],[66,64],[79,58],[92,70]]
    },
    alpine: {
      back: "M0,300 L0,205 L140,135 L270,198 L430,96 L585,186 L740,108 L905,192 L1055,126 L1200,196 L1200,300 Z",
      mid:  "M0,300 L0,232 Q190,195 380,228 Q610,182 860,226 Q1040,198 1200,230 L1200,300 Z",
      front:"M0,300 L0,258 L1200,258 L1200,300 Z",
      lamps: [[22,78],[38,76],[56,79],[74,77],[86,80]]
    },
    zen: {
      back: "M0,300 L0,218 Q220,162 460,204 Q720,148 980,198 L1200,186 L1200,300 Z",
      mid:  "M0,300 L0,244 L210,244 L250,228 L290,244 L510,244 L535,212 L520,212 L548,186 L532,186 L562,162 L548,162 L580,134 L612,162 L598,162 L628,186 L612,186 L640,212 L625,212 L650,244 L860,244 Q940,214 1020,244 L1200,244 L1200,300 Z",
      front:"M0,300 L0,264 Q300,248 600,262 Q900,246 1200,260 L1200,300 Z",
      lamps: [[21,79],[47,68],[50,62],[53,72],[78,78]]
    },
    coastal: {
      back: "M0,300 L0,224 Q240,190 480,218 Q760,188 1020,214 L1200,222 L1200,300 Z",
      mid:  "M0,300 L0,246 L140,246 L180,218 L240,218 L260,246 L840,246 L870,214 L920,214 L932,132 L954,132 L966,214 L1020,214 L1065,246 L1200,246 L1200,300 Z",
      front:"M0,300 L0,262 Q150,254 300,262 Q450,270 600,262 Q750,254 900,262 Q1050,270 1200,262 L1200,300 Z",
      lamps: [[17,76],[20,76],[79,48],[78,74],[84,76]]
    },
    andalus: {
      back: "M0,300 L0,222 Q200,178 420,210 Q660,165 920,204 L1200,194 L1200,300 Z",
      mid:  "M0,300 L0,244 L120,244 L120,192 Q165,152 210,192 L210,244 L290,244 L290,184 Q345,140 400,184 L400,244 L485,244 L485,172 Q555,120 625,172 L625,244 L710,244 L710,184 Q765,140 820,184 L820,244 L905,244 L905,192 Q950,152 995,192 L995,244 L1200,244 L1200,300 Z",
      front:"M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[14,68],[29,65],[46,60],[64,65],[79,68]]
    },
    campus: {
      back: "M0,300 L0,225 L220,205 L440,220 L680,195 L940,218 L1200,206 L1200,300 Z",
      mid:  "M0,300 L0,244 L100,244 L100,188 L135,160 L170,188 L170,244 L300,244 L300,178 L330,178 L330,122 L348,92 L366,122 L366,178 L420,178 L420,244 L560,244 L560,182 L640,145 L720,182 L720,244 L860,244 L860,174 L895,142 L930,174 L930,244 L1060,244 L1060,194 L1120,194 L1120,244 L1200,244 L1200,300 Z",
      front:"M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[11,72],[29,48],[31,66],[52,66],[57,66],[74,68],[91,72]]
    },
    eclipse: {
      back: "M0,300 L0,228 Q300,182 600,214 Q900,182 1200,228 L1200,300 Z",
      mid:  "M0,300 L0,246 Q240,212 480,236 Q600,200 720,236 Q960,212 1200,246 L1200,300 Z",
      front:"M0,300 L0,264 Q360,248 600,258 Q840,248 1200,264 L1200,300 Z",
      lamps: [[20,78],[35,75],[50,72],[65,75],[80,78]]
    }
  };

  function archFor(cat, fx) {
    if (cat === "taiz") return fx === "ocean" ? "coastal" : (fx === "lanterns" ? "arabia" : "citadel");
    if (cat === "library") return fx === "petals" ? "zen" : (fx === "ocean" ? "coastal" : "library");
    if (cat === "energy") return "energy";
    if (cat === "nature") return fx === "petals" ? "zen" : (fx === "ocean" ? "coastal" : "alpine");
    if (cat === "manuscript") return "andalus";
    if (cat === "glass") return "energy";
    if (cat === "hours") return "citadel";
    if (cat === "campus") return "campus";
    if (cat === "art") return fx === "ocean" ? "coastal" : "andalus";
    return "eclipse";
  }

  // 100 Curated Living Interactive Designs (Each with Night Sky + Day Sky + Architectural World + Living Motion!)
  const DESIGNS_100 = [
    // 1–10: TAIZ & ARABIAN CITADELS
    { id: "t01", cat: "taiz", arch: "citadel", name: "تعز — قلعة القاهرة (Taiz Signature)", sub: "نجوم وشُهب وهلال وفوانيس ليلية + طيور وضباب الصباح", fx: "taiz", night: { bg: "#022c38", sky2: "#08495c", rail: "linear-gradient(170deg,rgba(2,34,44,0.88),rgba(5,59,74,0.86))", accent: "#f0bf71", ink: "#fff3d8", card: "rgba(3,36,46,0.68)" }, day: { bg: "#c5e2f0", sky2: "#f5e9d4", rail: "linear-gradient(170deg,rgba(18,57,64,0.9),rgba(28,79,87,0.88))", accent: "#97511f", ink: "#163f44", card: "rgba(255,252,246,0.74)" } },
    { id: "t02", cat: "taiz", arch: "arabia", name: "العُلا — سماء الحِجر النجمية", sub: "صخور ذهبية منحوتة + سماء صحراوية صافية", fx: "taiz", night: { bg: "#1c100a", sky2: "#422515", rail: "linear-gradient(170deg,rgba(35,21,13,0.9),rgba(61,37,23,0.88))", accent: "#f5b963", ink: "#fdf1dc", card: "rgba(34,20,12,0.7)" }, day: { bg: "#f4e1c8", sky2: "#e8c89e", rail: "linear-gradient(170deg,rgba(74,46,27,0.92),rgba(107,66,38,0.88))", accent: "#a8561e", ink: "#331e10", card: "rgba(255,250,240,0.76)" } },
    { id: "t03", cat: "taiz", arch: "arabia", name: "الدرعية — فوانيس الطريف", sub: "شرفات نجد الطينية ومشاعل الليل الذهبية", fx: "lanterns", night: { bg: "#1b140d", sky2: "#362718", rail: "linear-gradient(170deg,rgba(38,29,20,0.9),rgba(60,46,31,0.88))", accent: "#eab663", ink: "#faf0de", card: "rgba(38,28,18,0.72)" }, day: { bg: "#f2e5d2", sky2: "#e2cca8", rail: "linear-gradient(170deg,rgba(82,60,38,0.92),rgba(61,44,27,0.88))", accent: "#9c5a20", ink: "#2e2012", card: "rgba(255,252,246,0.76)" } },
    { id: "t04", cat: "taiz", arch: "energy", name: "أفق الرياض — المملكة ليلاً ونهاراً", sub: "أبراج متلألئة ليلاً وأفق فجر ذهبي نهاراً", fx: "taiz", night: { bg: "#051428", sky2: "#0e2f54", rail: "linear-gradient(170deg,rgba(8,25,48,0.9),rgba(15,48,86,0.88))", accent: "#f2c14e", ink: "#eef6ff", card: "rgba(8,26,48,0.7)" }, day: { bg: "#d9eaf8", sky2: "#f8ede0", rail: "linear-gradient(170deg,rgba(19,50,84,0.92),rgba(30,72,115,0.88))", accent: "#b87a14", ink: "#12263d", card: "rgba(255,255,255,0.75)" } },
    { id: "t05", cat: "taiz", arch: "coastal", name: "جدة التاريخية — رواشين البحر الأحمر", sub: "منارة البحر وفوانيس البلد + شمس ساحلية", fx: "ocean", night: { bg: "#042230", sky2: "#0d4357", rail: "linear-gradient(170deg,rgba(7,39,54,0.9),rgba(15,67,84,0.88))", accent: "#f0b768", ink: "#eaf7fa", card: "rgba(7,38,50,0.7)" }, day: { bg: "#d2ecf2", sky2: "#f7ead6", rail: "linear-gradient(170deg,rgba(18,74,89,0.92),rgba(31,100,117,0.88))", accent: "#9c5822", ink: "#12343d", card: "rgba(255,253,248,0.75)" } },
    { id: "t06", cat: "taiz", arch: "arabia", name: "البتراء — الغسق الوردي", sub: "وهج صخري وردي مع نجوم الصحراء", fx: "taiz", night: { bg: "#220f17", sky2: "#421d2b", rail: "linear-gradient(170deg,rgba(43,19,28,0.9),rgba(72,32,46,0.88))", accent: "#f0a97a", ink: "#fdece8", card: "rgba(42,18,28,0.72)" }, day: { bg: "#f5dfd8", sky2: "#e8c4b8", rail: "linear-gradient(170deg,rgba(91,42,53,0.92),rgba(122,60,72,0.88))", accent: "#9e4736", ink: "#38181f", card: "rgba(255,249,247,0.76)" } },
    { id: "t07", cat: "taiz", arch: "andalus", name: "قرطبة — أقواس الأندلس الذهبية", sub: "فوانيس قصر الحمراء وساحة النهار المشمسة", fx: "lanterns", night: { bg: "#190d10", sky2: "#361a20", rail: "linear-gradient(170deg,rgba(38,18,23,0.9),rgba(71,31,39,0.88))", accent: "#e8b962", ink: "#fdf1df", card: "rgba(38,18,23,0.72)" }, day: { bg: "#f5e9d9", sky2: "#e6d2b8", rail: "linear-gradient(170deg,rgba(92,34,42,0.92),rgba(62,25,30,0.88))", accent: "#a36319", ink: "#2b1619", card: "rgba(255,252,246,0.76)" } },
    { id: "t08", cat: "taiz", arch: "citadel", name: "سمرقند — قبة الفيروز واللازورد", sub: "قباب فيروزية نادرة تحت سماء مرصّعة", fx: "taiz", night: { bg: "#032430", sky2: "#0a495e", rail: "linear-gradient(170deg,rgba(5,44,58,0.9),rgba(14,84,105,0.88))", accent: "#f2c66d", ink: "#e8f9fc", card: "rgba(6,42,54,0.7)" }, day: { bg: "#ccecf0", sky2: "#edf6f5", rail: "linear-gradient(170deg,rgba(12,82,99,0.92),rgba(22,110,130,0.88))", accent: "#b0721b", ink: "#0f333d", card: "rgba(255,255,255,0.75)" } },
    { id: "t09", cat: "taiz", arch: "citadel", name: "القاهرة — مآذن الفجر والقلعة", sub: "ضباب ذهبي وطيور الصباح فوق المآذن", fx: "taiz", night: { bg: "#131726", sky2: "#28304a", rail: "linear-gradient(170deg,rgba(26,31,48,0.9),rgba(46,54,80,0.88))", accent: "#f2c36b", ink: "#f7f3e8", card: "rgba(24,29,46,0.72)" }, day: { bg: "#efe6d8", sky2: "#d4e3f0", rail: "linear-gradient(170deg,rgba(47,59,82,0.92),rgba(67,82,110,0.88))", accent: "#a6691e", ink: "#222938", card: "rgba(255,253,249,0.76)" } },
    { id: "t10", cat: "taiz", arch: "coastal", name: "مسقط — حصن البحر والصباح", sub: "جبال ساحلية ومياه زمرّدية هادئة", fx: "ocean", night: { bg: "#042028", sky2: "#0e3e4a", rail: "linear-gradient(170deg,rgba(8,43,51,0.9),rgba(19,74,87,0.88))", accent: "#edc074", ink: "#edf8fa", card: "rgba(9,40,48,0.7)" }, day: { bg: "#d5eaef", sky2: "#f5eadb", rail: "linear-gradient(170deg,rgba(22,76,89,0.92),rgba(35,102,117,0.88))", accent: "#9e5c24", ink: "#14353d", card: "rgba(255,253,249,0.75)" } },

    // 11–20: WORLD LIBRARIES & LANGUAGES
    { id: "l11", cat: "library", arch: "library", name: "مكتبة بودليان — أكسفورد بالشموع", sub: "قبة رادكليف ودفء نوافذ القراءة", fx: "lanterns", night: { bg: "#17100c", sky2: "#302218", rail: "linear-gradient(170deg,rgba(33,23,16,0.92),rgba(56,39,27,0.88))", accent: "#e5b45b", ink: "#f6ebd8", card: "rgba(34,24,17,0.74)" }, day: { bg: "#f2eadb", sky2: "#e5d7be", rail: "linear-gradient(170deg,rgba(61,43,29,0.92),rgba(87,62,43,0.88))", accent: "#945a1b", ink: "#291d14", card: "rgba(255,252,245,0.78)" } },
    { id: "l12", cat: "library", arch: "library", name: "باريس — غسق نهر السين", sub: "مصابيح باريسية دافئة على ضفة السين", fx: "taiz", night: { bg: "#101529", sky2: "#242d52", rail: "linear-gradient(170deg,rgba(22,28,54,0.9),rgba(41,51,92,0.88))", accent: "#f0c27b", ink: "#f1f3fa", card: "rgba(22,28,52,0.72)" }, day: { bg: "#e0e8f5", sky2: "#f5e8df", rail: "linear-gradient(170deg,rgba(41,54,89,0.92),rgba(60,77,120,0.88))", accent: "#9e5e32", ink: "#1d243b", card: "rgba(255,253,250,0.76)" } },
    { id: "l13", cat: "library", arch: "library", name: "فلورنسا — غروب بونتي فيكيو", sub: "قبة الدومو الذهبية وسماء توسكانا", fx: "lanterns", night: { bg: "#21110f", sky2: "#42241e", rail: "linear-gradient(170deg,rgba(44,23,20,0.9),rgba(74,39,33,0.88))", accent: "#f2b866", ink: "#fceddc", card: "rgba(42,22,19,0.72)" }, day: { bg: "#f6e7d8", sky2: "#e8ccb2", rail: "linear-gradient(170deg,rgba(97,49,39,0.92),rgba(130,67,53,0.88))", accent: "#a85223", ink: "#331a15", card: "rgba(255,251,245,0.76)" } },
    { id: "l14", cat: "library", arch: "campus", name: "برلين — ضباب تيرغارتن", sub: "أناقة ألمانية رصينة ومطر خفيف", fx: "rain", night: { bg: "#0c161b", sky2: "#1a2f38", rail: "linear-gradient(170deg,rgba(17,32,38,0.92),rgba(31,54,64,0.88))", accent: "#d9b86c", ink: "#e8f2f5", card: "rgba(18,33,40,0.72)" }, day: { bg: "#dce7eb", sky2: "#f0f4f5", rail: "linear-gradient(170deg,rgba(35,58,66,0.92),rgba(52,81,92,0.88))", accent: "#8c651c", ink: "#18282e", card: "rgba(255,255,255,0.76)" } },
    { id: "l15", cat: "library", arch: "library", name: "سانت بطرسبرغ — الليالي البيضاء", sub: "قباب روسية إمبراطورية وثلج متساقط", fx: "snow", night: { bg: "#0b1426", sky2: "#1d3054", rail: "linear-gradient(170deg,rgba(17,29,51,0.9),rgba(32,53,89,0.88))", accent: "#e8c77b", ink: "#edf3fc", card: "rgba(18,31,54,0.72)" }, day: { bg: "#dee9f7", sky2: "#f4f7fc", rail: "linear-gradient(170deg,rgba(36,59,97,0.92),rgba(54,83,130,0.88))", accent: "#8c6922", ink: "#17253d", card: "rgba(255,255,255,0.76)" } },
    { id: "l16", cat: "library", arch: "zen", name: "بكين — فجر القصر الإمبراطوري", sub: "معبد قرمزي ملكي وذهب صيني رفيع", fx: "lanterns", night: { bg: "#1d0a0c", sky2: "#3d161a", rail: "linear-gradient(170deg,rgba(43,15,18,0.92),rgba(77,27,32,0.88))", accent: "#f2c65e", ink: "#fcf0e3", card: "rgba(42,15,18,0.74)" }, day: { bg: "#f6e8df", sky2: "#ead2c2", rail: "linear-gradient(170deg,rgba(110,31,36,0.92),rgba(74,21,25,0.88))", accent: "#b07615", ink: "#301214", card: "rgba(255,251,247,0.76)" } },
    { id: "l17", cat: "library", arch: "zen", name: "كيوتو — ساكورا وفوانيس الزن", sub: "معبد ياباني وبتلات وردية محلّقة", fx: "petals", night: { bg: "#16101e", sky2: "#2d203d", rail: "linear-gradient(170deg,rgba(30,23,38,0.9),rgba(52,39,66,0.88))", accent: "#f2a7b8", ink: "#f7eef5", card: "rgba(32,24,42,0.72)" }, day: { bg: "#f5e7ed", sky2: "#eaf1f7", rail: "linear-gradient(170deg,rgba(71,51,77,0.92),rgba(99,71,107,0.88))", accent: "#a84a65", ink: "#2b1d2e", card: "rgba(255,252,253,0.76)" } },
    { id: "l18", cat: "library", arch: "library", name: "فيينا — قاعة الأوبرا الذهبية", sub: "فخامة كلاسيكية نمساوية دافئة", fx: "lanterns", night: { bg: "#181211", sky2: "#322622", rail: "linear-gradient(170deg,rgba(36,28,25,0.92),rgba(61,47,42,0.88))", accent: "#e8c166", ink: "#faf2e4", card: "rgba(38,29,26,0.74)" }, day: { bg: "#f4ece0", sky2: "#e8dac8", rail: "linear-gradient(170deg,rgba(74,58,50,0.92),rgba(102,80,69,0.88))", accent: "#9c6c19", ink: "#29201c", card: "rgba(255,253,249,0.78)" } },
    { id: "l19", cat: "library", arch: "coastal", name: "البندقية — قمر القناة الكبرى", sub: "انعكاسات قمرية ذهبية فوق المياه", fx: "ocean", night: { bg: "#071c2b", sky2: "#143a52", rail: "linear-gradient(170deg,rgba(12,36,54,0.9),rgba(24,66,92,0.88))", accent: "#f0c270", ink: "#edf6fa", card: "rgba(12,36,52,0.7)" }, day: { bg: "#d7ecf4", sky2: "#f5eadc", rail: "linear-gradient(170deg,rgba(27,74,99,0.92),rgba(42,100,130,0.88))", accent: "#9e6322", ink: "#143040", card: "rgba(255,253,249,0.76)" } },
    { id: "l20", cat: "library", arch: "library", name: "مكتبة ترينيتي — دبلن الزمردية", sub: "زمرد أيرلندي عريق ونجوم صافية", fx: "taiz", night: { bg: "#061d15", sky2: "#103d2d", rail: "linear-gradient(170deg,rgba(10,38,29,0.9),rgba(20,71,53,0.88))", accent: "#e8c067", ink: "#ebf7f2", card: "rgba(10,40,30,0.72)" }, day: { bg: "#dcefe6", sky2: "#f2ede0", rail: "linear-gradient(170deg,rgba(18,74,56,0.92),rgba(28,102,78,0.88))", accent: "#946418", ink: "#123327", card: "rgba(255,253,249,0.76)" } },

    // 21–30: ENERGY CYBERSECURITY & GRC 2027
    { id: "e21", cat: "energy", arch: "energy", name: "نيوم — أفق الطاقة الشمسية", sub: "أبراج مستقبلية وأشعة طاقة سماوية", fx: "cyber", night: { bg: "#031524", sky2: "#09324d", rail: "linear-gradient(170deg,rgba(5,28,44,0.9),rgba(11,58,87,0.88))", accent: "#38bdf8", ink: "#e8f7ff", card: "rgba(6,30,46,0.7)" }, day: { bg: "#d7eef9", sky2: "#f7f2e4", rail: "linear-gradient(170deg,rgba(14,69,99,0.92),rgba(23,94,133,0.88))", accent: "#0369a1", ink: "#0e2b3d", card: "rgba(255,255,255,0.76)" } },
    { id: "e22", cat: "energy", arch: "energy", name: "أوبسيديان الشبكة الكهربائية (OT/ICS)", sub: "غرفة عمليات سيبرانية متزنة", fx: "cyber", night: { bg: "#060b16", sky2: "#12203b", rail: "linear-gradient(170deg,rgba(11,17,32,0.92),rgba(22,36,66,0.88))", accent: "#60a5fa", ink: "#eaf2ff", card: "rgba(12,20,38,0.74)" }, day: { bg: "#dfe9f7", sky2: "#f1f4fa", rail: "linear-gradient(170deg,rgba(24,40,71,0.92),rgba(38,60,102,0.88))", accent: "#2563eb", ink: "#111c33", card: "rgba(255,255,255,0.78)" } },
    { id: "e23", cat: "energy", arch: "energy", name: "شفق الألياف الضوئية (Aurora Fiber)", sub: "موجات شفق زمرّدي وسماوي فوق الأبراج", fx: "aurora", night: { bg: "#021b1f", sky2: "#083c44", rail: "linear-gradient(170deg,rgba(5,36,41,0.9),rgba(11,70,79,0.88))", accent: "#34d399", ink: "#e6faf6", card: "rgba(6,38,44,0.7)" }, day: { bg: "#d5f2ef", sky2: "#ebf6f9", rail: "linear-gradient(170deg,rgba(15,79,87,0.92),rgba(25,107,117,0.88))", accent: "#059669", ink: "#0d3036", card: "rgba(255,255,255,0.76)" } },
    { id: "e24", cat: "energy", arch: "eclipse", name: "الأسطرلاب الكوانتي (Quantum Astrolabe)", sub: "مدارات فلكية ذهبية فوق كحلي عميق", fx: "taiz", night: { bg: "#060f24", sky2: "#132952", rail: "linear-gradient(170deg,rgba(11,22,48,0.92),rgba(23,45,89,0.88))", accent: "#fbbf24", ink: "#f2f5fc", card: "rgba(12,26,54,0.72)" }, day: { bg: "#e0eaf7", sky2: "#f5f0e2", rail: "linear-gradient(170deg,rgba(26,47,87,0.92),rgba(40,69,122,0.88))", accent: "#b45309", ink: "#14223d", card: "rgba(255,254,250,0.76)" } },
    { id: "e25", cat: "energy", arch: "energy", name: "نبض محطة الطاقة الزمرّدية", sub: "هوية قطاع الطاقة السعودي الفاخرة", fx: "cyber", night: { bg: "#031e15", sky2: "#0a402e", rail: "linear-gradient(170deg,rgba(7,41,30,0.92),rgba(15,74,55,0.88))", accent: "#f0c24f", ink: "#e8faf2", card: "rgba(8,42,30,0.72)" }, day: { bg: "#daf0e7", sky2: "#f4f1e4", rail: "linear-gradient(170deg,rgba(15,76,58,0.92),rgba(25,102,80,0.88))", accent: "#a16207", ink: "#0f2e24", card: "rgba(255,254,250,0.76)" } },
    { id: "e26", cat: "energy", arch: "campus", name: "قيادة الحوكمة الملكية (GRC Cobalt)", sub: "كحلي ملكي رسمي للتقارير والامتثال", fx: "cyber", night: { bg: "#08122b", sky2: "#162c5e", rail: "linear-gradient(170deg,rgba(13,26,58,0.92),rgba(27,51,107,0.88))", accent: "#eab308", ink: "#eef3ff", card: "rgba(14,29,64,0.72)" }, day: { bg: "#e0e9f8", sky2: "#f4f6fc", rail: "linear-gradient(170deg,rgba(29,52,107,0.92),rgba(44,75,145,0.88))", accent: "#b45309", ink: "#132245", card: "rgba(255,255,255,0.78)" } },
    { id: "e27", cat: "energy", arch: "alpine", name: "شفق مركز البيانات القطبي", sub: "قمم جليدية وشفق أخضر-سماوي", fx: "aurora", night: { bg: "#081024", sky2: "#17294c", rail: "linear-gradient(170deg,rgba(14,24,48,0.92),rgba(29,48,89,0.88))", accent: "#2dd4bf", ink: "#ebf8fa", card: "rgba(15,27,52,0.7)" }, day: { bg: "#dbeff5", sky2: "#eef3fa", rail: "linear-gradient(170deg,rgba(30,59,92,0.92),rgba(44,84,128,0.88))", accent: "#0d9488", ink: "#12293d", card: "rgba(255,255,255,0.76)" } },
    { id: "e28", cat: "energy", arch: "eclipse", name: "إكليل الكسوف الشمسي (Solar Corona)", sub: "هالة ذهبية نارية حول قرص الكسوف", fx: "taiz", night: { bg: "#080912", sky2: "#1b1e36", rail: "linear-gradient(170deg,rgba(15,17,31,0.92),rgba(33,37,64,0.88))", accent: "#f59e0b", ink: "#faf6ed", card: "rgba(18,20,36,0.74)" }, day: { bg: "#f2ece0", sky2: "#e6dfd2", rail: "linear-gradient(170deg,rgba(37,40,64,0.92),rgba(56,61,94,0.88))", accent: "#b45309", ink: "#1e2030", card: "rgba(255,253,249,0.78)" } },
    { id: "e29", cat: "energy", arch: "energy", name: "غرفة التيتانيوم التنفيذية", sub: "رمادي تيتانيوم صلب مع لمعة ذهبية", fx: "cyber", night: { bg: "#0f1318", sky2: "#212933", rail: "linear-gradient(170deg,rgba(23,28,34,0.92),rgba(40,49,59,0.88))", accent: "#e2b857", ink: "#f0f3f7", card: "rgba(24,30,38,0.74)" }, day: { bg: "#e7ebf0", sky2: "#f6f7f9", rail: "linear-gradient(170deg,rgba(44,53,64,0.92),rgba(64,76,92,0.88))", accent: "#996b14", ink: "#1c2229", card: "rgba(255,255,255,0.78)" } },
    { id: "e30", cat: "energy", arch: "energy", name: "حارس الأمن السيبراني (Midnight SOC)", sub: "مراقبة ليلية هادئة بلا إجهاد للعين", fx: "cyber", night: { bg: "#040d18", sky2: "#0d2440", rail: "linear-gradient(170deg,rgba(8,21,36,0.92),rgba(17,43,74,0.88))", accent: "#22d3ee", ink: "#e6f8fc", card: "rgba(9,24,42,0.74)" }, day: { bg: "#dceef6", sky2: "#f0f5fa", rail: "linear-gradient(170deg,rgba(19,54,84,0.92),rgba(30,79,120,0.88))", accent: "#0891b2", ink: "#0f293d", card: "rgba(255,255,255,0.78)" } }
  ];

  // Programmatically generate remaining 70 distinct handcrafted designs (31–100) across the other 7 worlds so all 100 are rich, unique, and zero-bloat!
  const EXTRA_70 = [
    // 31–40: NATURE
    ["n31","nature","coastal","المحيط الهادئ — نجوم وأمواج","تموّج أزرق عميق وصباح مشرق","ocean","#031a2e","#0b3b61","#7dd3fc","#ebf8ff","#d4eefb","#eef8fc","#0284c7","#0c2d42"],
    ["n32","nature","alpine","جبال الألب — ثلج متساقط ودفء","قمم ثلجية وندف ناعمة","snow","#0c1b29","#1d3952","#bae6fd","#f0f9ff","#e3f0f8","#f7fafc","#0369a1","#152b3b"],
    ["n33","nature","arabia","كثبان الربع الخالي — ذهب وليل","شمس صحراوية دافئة وليلة نجوم","taiz","#1d1309","#3d2814","#f5be58","#fdf2df","#f6e6cd","#ebd1a8","#a85f14","#33210e"],
    ["n34","nature","alpine","غابة الصنوبر الضبابية","أخضر غابات عميق ومطر خفيف","rain","#061c15","#113b2d","#6ee7b7","#e8faf3","#daf0e6","#edf7f2","#047857","#102e24"],
    ["n35","nature","zen","نسيم أزهار الساكورا","بتلات وردية تتساقط بسكينة","petals","#1d111a","#3b2235","#f9a8d4","#fdf0f7","#f8e6ef","#f4d6e3","#be185d","#361829"],
    ["n36","nature","alpine","الشفق القطبي (Aurora Borealis)","ستائر ضوئية خضراء فوق الجبال","aurora","#031321","#0b304a","#4ade80","#ebfff4","#d8f3ec","#e6f0fc","#059669","#0f2e38"],
    ["n37","nature","arabia","السافانا الذهبية عند الغروب","كهرماني دافئ وطيور محلّقة","taiz","#211207","#42260f","#fb923c","#fff2e6","#f8e7d3","#efd0aa","#c2410c","#381e0b"],
    ["n38","nature","coastal","نسيم المتوسط الأزرق","أزرق يوناني صافٍ وبياض مشرق","ocean","#061b36","#113d70","#93c5fd","#eef6ff","#dcecfb","#f4f9ff","#1d4ed8","#102847"],
    ["n39","nature","alpine","جمر الأوبسيديان البركاني","سواد صخري دافئ مع شرارات كهرمانية","lanterns","#160d0d","#301c1c","#f97316","#fff0e8","#f4e8e3","#e8d5cd","#c2410c","#2e1917"],
    ["n40","nature","library","مطر على زجاج الاستوديو","قطرات مطر هادئة وإضاءة مريحة","rain","#091624","#16314c","#67e8f9","#eaf8fc","#dcecf4","#eff4f8","#0284c7","#13293b"],
    // 41–50: MANUSCRIPTS
    ["m41","manuscript","andalus","رقّ المخطوطات العاجي","الأريح للعين في القراءة الطويلة","taiz","#19150f","#32291e","#d9b36c","#f7f1e3","#f8f3e6","#ede2cc","#9a6b18","#241d14"],
    ["m42","manuscript","andalus","سيبيا توسكانا الدافئ","دفء ورق الكتب الكلاسيكية","lanterns","#1d140d","#38271a","#e0a958","#f7ebd9","#f2e5d0","#e6d3b4","#9e5c1b","#2e2014"],
    ["m43","manuscript","library","مخمل الشموع القرمزي","غلاف جلد عنابي وذهب ملكي","lanterns","#1c0d12","#381a24","#e8ba66","#faedf0","#f5e7ec","#e9d4dc","#9e5e1c","#30141d"],
    ["m44","manuscript","library","مجلّد الغابة الجلدي","أخضر إنجليزي فاخر بحواف ذهبية","taiz","#081c15","#133b2c","#dfc177","#ecf7f1","#e2f0e8","#f3efe1","#966b1c","#132e23"],
    ["m45","manuscript","citadel","حبر منتصف الليل والذهب","تباين مريح للغاية للقراءة الليلية","taiz","#070d1c","#132142","#f0c869","#f2f5fc","#e5ebf6","#f5f3ea","#a37014","#141f38"],
    ["m46","manuscript","zen","ورق الواشي الياباني","بساطة ناعمة ومساحات هادئة","petals","#171715","#2c2c28","#d9c29c","#f5f4f0","#f5f3ec","#eae6dc","#8c6d3b","#242420"],
    ["m47","manuscript","campus","كريم أكسفورد الأكاديمي","مثالي لكتابة المقالات واختبارات C1","taiz","#0f1624","#202f4a","#e5c173","#f2f5fa","#f4f1e8","#e8e2d5","#8f6519","#1b2638"],
    ["m48","manuscript","citadel","الزمرد والرقّ (مَدار المطوّر)","توازن أيقوني بين الدفء والرزانة","taiz","#051f18","#0e4033","#eab308","#f0faf5","#f2efe5","#dfede6","#b45309","#14261f"],
    ["m49","manuscript","arabia","الحجر الرملي التحريري","طابع مجلات فكرية عالمية","lanterns","#1b1713","#332b24","#e0b070","#f7f2ec","#f4ede5","#e6dbd0","#9e5e26","#29221c"],
    ["m50","manuscript","campus","المطبعة السويسرية الأحادية","وضوح تيبوغرافي فائق بلا تشتيت","cyber","#111215","#24262c","#e5e7eb","#f8fafc","#f1f3f5","#e5e8ec","#111827","#111827"],
    // 51–60: LIQUID GLASS
    ["g51","glass","energy","زجاج آبل السائل (Vision Glass)","شفافية ناعمة وإضاءة محيطية","aurora","#091021","#1a2b52","#93c5fd","#f1f6ff","#e3edfa","#f5f8fc","#2563eb","#14223b"],
    ["g52","glass","citadel","لؤلؤ الصباح المصقول","نقاء زجاجي هادئ وفائق الرقي","taiz","#101724","#23314a","#e2c799","#f5f7fa","#eef2f7","#faf5ec","#9e732c","#1b2433"],
    ["g53","glass","eclipse","كوارتز ليلي مدخّن","فخامة داكنة بتدرج كريستالي","cyber","#120f19","#282138","#c4b5fd","#f5f2ff","#ebe5f6","#f6f3fc","#7c3aed","#241c36"],
    ["g54","glass","andalus","حرير الشامبانيا المضيء","دفء لؤلؤي مذهب","lanterns","#1b1611","#352c22","#f0d095","#faf5eb","#f7f0e4","#ece0cc","#a37627","#2b231a"],
    ["g55","glass","coastal","الزفير الأزرق العميق","زجاج ياقوتي أزرق متألق","ocean","#04102c","#0e2a66","#60a5fa","#edf4ff","#dce8fa","#f1f5fc","#1d4ed8","#0f234a"],
    ["g56","glass","energy","الزمرد الزجاجي (Arc Frosted)","نسخة زجاجية معاصرة لمدار","aurora","#031e18","#0b4236","#34d399","#ebfaf5","#daf2ea","#f0faf6","#059669","#0e332a"],
    ["g57","glass","zen","الذهب الوردي الهادئ","لمسة عصرية ناعمة","petals","#1d1115","#3b232b","#f4b4a8","#fdf1ef","#f8ebe8","#f0dbd6","#b85c4f","#361d22"],
    ["g58","glass","energy","الكربون الخفي (Stealth Carbon)","داكن نقي بحدود فضية رقيقة","cyber","#080a0e","#171c26","#94a3b8","#f1f5f9","#e7ecf2","#f4f7fa","#334155","#141921"],
    ["g59","glass","library","البورسلين والنحاس المصقول","بياض خزفي مع نحاس دافئ","lanterns","#181411","#2f2822","#d99b52","#f7f3ee","#f5f0ea","#e9e1d6","#a6631f","#26201b"],
    ["g60","glass","alpine","صقيع الفضة القطبي","جليد زجاجي صافٍ ومنعش","snow","#0a151f","#193045","#cbd5e1","#f1f7fc","#e6eff7","#f6fafc","#0284c7","#152636"],
    // 61–70: MAGIC HOURS
    ["h61","hours","citadel","أول ضوء للفجر (Fajr Light)","أزرق فجري نقي وبداية هادئة","taiz","#06142b","#173361","#f4c97a","#f0f6ff","#dfebf9","#faeadd","#b57422","#162847"],
    ["h62","hours","arabia","شروق الشمس الذهبي","دفء شروق ينشّط الذهن","taiz","#1e1118","#422532","#fbbf24","#fff4eb","#faebd9","#f6d6bc","#c25e1a","#361d1c"],
    ["h63","hours","citadel","سماء الصباح الصافية","صفاء أزرق وطيور محلّقة","taiz","#071d32","#13426b","#7dd3fc","#eef8ff","#d4ecfc","#f2fafe","#0284c7","#10304a"],
    ["h64","hours","campus","عاج الظهيرة النقي","وضوح كامل لأوقات العمل المكثف","cyber","#13161b","#262c36","#eab308","#f7f8fa","#f8f8f3","#ededdf","#a16207","#181d26"],
    ["h65","hours","arabia","كهرمان العصر الهادئ","إضاءة دافئة لمراجعة المساء","lanterns","#1d140b","#3b2816","#f59e0b","#fdf3e6","#f6ebda","#ecd7b8","#b45309","#302111"],
    ["h66","hours","citadel","شفق المغرب البنفسجي","تدرج أرجواني دافئ مع نجوم أولى","taiz","#180d29","#381f5c","#f5b971","#f7f0ff","#ece2f9","#fae6dc","#9333ea","#291842"],
    ["h67","hours","citadel","الساعة الزرقاء المخملية","أجمل لحظات السماء قبل الليل","taiz","#06132c","#143269","#fbbf24","#eef4ff","#dbe8f9","#edf2fc","#b45309","#122547"],
    ["h68","hours","citadel","منتصف الليل البترولي (Taiz Deep)","اللون الأيقوني لـ taiz.info بلمسة أعمق","taiz","#02232c","#064152","#f2c374","#fff4de","#d1e9ed","#eef3f0","#9c551f","#11333b"],
    ["h69","hours","eclipse","سكون الثالثة فجراً (Deep Focus)","أعمق تركيز للمذاكرة الليلية","taiz","#040710","#0e162e","#e2b857","#eef2fa","#e5e9f4","#f3f5fa","#996b14","#141a2e"],
    ["h70","hours","eclipse","ذروة الكسوف الكلي","قرص مظلم محاط ببريق ذهبي خافت","aurora","#05050e","#161633","#fbbf24","#faf6ec","#ebe9f4","#f6f3ec","#b45309","#191933"],
    // 71–80: CAMPUSES
    ["u71","campus","campus","كامبريدج — ساحة العاج والضباب","هيبة جامعية عريقة","taiz","#0b1a21","#1a3642","#e5be70","#eff7fa","#e7efec","#f6f3ea","#94681c","#162b36"],
    ["u72","campus","library","السوربون — أردواز باريس","فكر فرنسي وأناقة جامعية","rain","#0f1523","#22304a","#d9b779","#f2f5fa","#e7ebf4","#f4f2ec","#946b24","#1b2438"],
    ["u73","campus","campus","هايدلبرغ — خريف ألمانيا","أوراق خريف دافئة ومكتبة جامعية","lanterns","#1b110d","#38241b","#e8a556","#faf0e6","#f5e9de","#e8d4c0","#a8541c","#301d15"],
    ["u74","campus","energy","MIT — الشبكة الهندسية الدقيقة","هندسة نظيفة وعملية للغاية","cyber","#0d1117","#1f2633","#f87171","#f1f5f9","#ebeff4","#f6f7fa","#b91c1c","#171c24"],
    ["u75","campus","coastal","كاوست (KAUST) — نسيم البحر الأحمر","حرم أبحاث عالمي على شاطئ ثول","ocean","#031d26","#0b4052","#38bdf8","#e8f8fc","#d6eff6","#f5f2e8","#0284c7","#0f2f3b"],
    ["u76","campus","campus","البترول والمعادن (KFUPM) — ذهب الشرقية","زمرد جامعي وذهب الطاقة السعودي","taiz","#041c13","#0d3d2b","#f2c14e","#ecfaf4","#dff0e8","#f5f0e0","#a16207","#102e22"],
    ["u77","campus","alpine","ETH زيورخ — الدقة السويسرية","صفاء أكاديمي ونظام هندسي","snow","#0c1421","#1d2e47","#60a5fa","#eff6ff","#e4ecf6","#f5f7fb","#1d4ed8","#142336"],
    ["u78","campus","campus","هارفارد — القرمزي الكلاسيكي","وقار أكاديمي بلون قرمزي راقٍ","lanterns","#1c0b0e","#38171e","#eab663","#fcf0f2","#f6e8eb","#ecd7dc","#9f1239","#301218"],
    ["u79","campus","arabia","ستانفورد — الحجر الرملي المشمس","دفء كاليفورنيا وروح الابتكار","taiz","#1b130f","#38261f","#f0b467","#faf2eb","#f6ece2","#ebdbc9","#9a3412","#301c18"],
    ["u80","campus","coastal","منارة ومكتبة الإسكندرية","نور العلم فوق أمواج المتوسط","ocean","#04192b","#0e395c","#f5c469","#edf7ff","#d7eaf7","#f5eee2","#a66919","#122c42"],
    // 81–90: ART SCHOOLS
    ["a81","art","andalus","الهندسة الإسلامية المذهّبة","أزرق ملكي وزخارف نجمية ناعمة","taiz","#06182c","#12385e","#f2c45a","#f2f7fc","#e0ecf6","#f5ede0","#a86d14","#122a42"],
    ["a82","art","andalus","آرت ديكو الزمرّدي الذهبي","فخامة العشرينيات بخطوط حادة","lanterns","#041c19","#0d3d37","#f0c462","#edf8f6","#ddf0ec","#f5eee0","#9e6b16","#0f2e2a"],
    ["a83","art","energy","باوهاوس — الشبكة النقية","بساطة ألمانية وتباين حاد","cyber","#111418","#242930","#facc15","#f8fafc","#f2f2ec","#e6e6de","#ca8a04","#14181f"],
    ["a84","art","coastal","موجة أوكييو-إي النيلية","نيلي ياباني كلاسيكي وأمواج بيضاء","ocean","#07172e","#14355e","#e8d5b0","#f0f5fa","#e1ecf4","#f5eee2","#8c6527","#142942"],
    ["a85","art","zen","فجر مونيه الانطباعي","ضباب مائي وردي وأزرق حالم","petals","#11172b","#293357","#f5b895","#f5f4fa","#e8ecf7","#f8e8e0","#b56241","#202740"],
    ["a86","art","zen","حبر الزن البسيط","هدوء فكري مطلق للكتابة","snow","#0f1212","#222828","#a7f3d0","#f0f5f4","#eef2f1","#e3e8e6","#047857","#181f1f"],
    ["a87","art","alpine","دفء الشمال (Nordic Hygge)","خشب فاتح وثلج هادئ ودفء مريح","snow","#131820","#283140","#eab875","#f4f6fa","#efefea","#e5e5dd","#a36824","#1e2530"],
    ["a88","art","library","سينما نوار الكهرمانية","إضاءة درامية دافئة وسط ظلام أنيق","rain","#0d0c09","#221e17","#f59e0b","#faf4e8","#f0ece4","#e4ddd0","#b45309","#211d17"],
    ["a89","art","zen","البيت الزجاجي النباتي","نضارة أوراق خضراء وضوء صباح","rain","#071d14","#13402d","#86efac","#ecfaf2","#dff3e8","#f2faf4","#15803d","#113324"],
    ["a90","art","eclipse","خريطة الأسطرلاب السماوي","نجوم ومسارات فلكية مذهّبة","taiz","#040f26","#0f2957","#f5cc6c","#f0f5ff","#e0ebf7","#f5efdf","#a87014","#122342"],
    // 91–100: MADAR ROYAL EDITIONS
    ["r91","royal","citadel","مَدار × تعز (البترولي الذهبي الأسطوري)","أقوى دمج بين سحر taiz.info وهوية مَدار","taiz","#022c38","#084c5e","#f0bf71","#fff3d8","#c9e6f0","#f6ebd6","#9e531d","#143b42"],
    ["r92","royal","citadel","تاج مَدار الزمرّدي الملكي","زمرد عميق + ذهب مصقول + شُهب ليلية","taiz","#02261c","#084d3b","#f2c65e","#f2faf6","#daf0e8","#f7f0e0","#9e6616","#0f3329"],
    ["r93","royal","eclipse","سيادة الكسوف (Eclipse Sovereign)","مثالي لجامعة أمن الطاقة و GRC 2027","aurora","#050b21","#112454","#f5c249","#eef4ff","#e0eaf8","#f5f3ea","#b45309","#122145"],
    ["r94","royal","citadel","أفق الصقر (MADAR Falcon)","قوة تنفيذية بحواف برونزية وذهبية","taiz","#0b141e","#1d3145","#e8b95b","#f2f6fa","#e6edf4","#f5ede2","#9e6319","#162433"],
    ["r95","royal","library","شفق متعدد اللغات (Polyglot Aurora)","توهج حيّ يحتفي باللغات الست","aurora","#051526","#13385e","#38bdf8","#eef8ff","#dceefa","#f0f4fc","#0284c7","#102b47"],
    ["r96","royal","energy","مركز قيادة الطاقة (Energy Command)","تباين حاد لمتابعة الحوكمة والاختبارات","cyber","#03131b","#0b3142","#34d399","#ebfaf6","#d8eff3","#f0f6f8","#059669","#0e2d38"],
    ["r97","royal","library","مكتبة مَدار الكبرى (Grand Library)","أدفأ تصميم لقراءة الـ 22 رواية كاملة","lanterns","#140e0b","#2e2119","#e8bc66","#faf2e6","#f6eee0","#eadcc6","#9c6218","#291d14"],
    ["r98","royal","alpine","الملاذ الهادئ (Quiet Sanctuary)","بلا أي ضوضاء بصرية — للتركيز الكامل","snow","#0d1519","#1e2e36","#a5c9ca","#f0f5f5","#eaeff0","#f5f8f8","#2c6b70","#182629"],
    ["r99","royal","energy","إصدار 2027 التنفيذي (Executive 2027)","تصميم قيادي مستقبلي لتخرّج 2027","taiz","#071221","#142f4f","#f2c14e","#f2f6fc","#e2ebf6","#f6f1e4","#a86b14","#132338"],
    ["r100","royal","eclipse","ألماس مَدار النقي (Pure Diamond)","نقاء كريستالي مع لمعان خفي ليلاً ونهاراً","aurora","#080f1c","#182a4a","#e2e8f0","#f8fafc","#edf2f7","#ffffff","#0f4c3a","#0f172a"]
  ];
  EXTRA_70.forEach(([id, cat, arch, name, sub, fx, nBg, nSky, nAcc, nInk, dBg, dSky, dAcc, dInk]) => {
    DESIGNS_100.push({
      id, cat, arch, name, sub, fx,
      night: { bg: nBg, sky2: nSky, rail: `linear-gradient(170deg,${nBg}ee,${nSky}e6)`, accent: nAcc, ink: nInk, card: `${nBg}b8` },
      day:   { bg: dBg, sky2: dSky, rail: `linear-gradient(170deg,${nSky}f0,${nBg}eb)`, accent: dAcc, ink: dInk, card: "rgba(255,253,248,0.75)" }
    });
  });

  let st = (() => {
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign({ activeId: "r91", mode: "night", enabled: true }, p);
    } catch (_) {
      return { activeId: "r91", mode: "night", enabled: true };
    }
  })();

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function getDesign(id) { return DESIGNS_100.find((d) => d.id === id) || DESIGNS_100[0]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }

  // ===================== AUTHENTIC TAIZ.INFO LIVING SKY + ARCHITECTURE ENGINE =====================
  const TAU = Math.PI * 2;
  const FLOCK = [
    [-61, -9, 0.68], [-34, 15, 0.81], [-23, -25, 0.92],
    [0, 3, 1.07], [24, -12, 0.74], [46, 10, 0.63], [64, -8, 0.88]
  ];

  function createStarField(count, seed) {
    const out = [];
    let x = seed || 1337;
    const rnd = () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; };
    for (let i = 0; i < count; i++) {
      out.push({ x: rnd(), y: rnd() * 0.64, size: 0.7 + rnd() * 1.45, speed: 0.65 + rnd() * 1.85, phase: rnd() * TAU, bright: rnd() > 0.83 });
    }
    return out;
  }

  function buildArchSvgHtml(design, isDay) {
    const a = ARCHITECTURES[design.arch || archFor(design.cat, design.fx)] || ARCHITECTURES.citadel;
    const cBack  = isDay ? design.day.ink : design.night.sky2;
    const cMid   = isDay ? design.day.ink : design.night.bg;
    const cFront = isDay ? design.day.ink : "#011016";
    return `
      <svg class="taiz-arch-svg" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path class="taiz-layer-back" d="${a.back}" fill="${cBack}" opacity="${isDay ? "0.14" : "0.55"}" />
        <path class="taiz-layer-mid"  d="${a.mid}"  fill="${cMid}"  opacity="${isDay ? "0.24" : "0.86"}" />
        <path class="taiz-layer-front" d="${a.front}" fill="${cFront}" opacity="${isDay ? "0.32" : "0.96"}" />
      </svg>
    `;
  }

  function buildLampsHtml(design) {
    const a = ARCHITECTURES[design.arch || archFor(design.cat, design.fx)] || ARCHITECTURES.citadel;
    return (a.lamps || []).map(([lx, ly], idx) => {
      const sz = 24 + (idx % 4) * 14;
      const spd = (2.6 + (idx % 5) * 0.75).toFixed(2);
      const ph = ((idx * 0.63) % 3).toFixed(2);
      return `<b style="left:${lx}%;top:${ly}%;--diameter:${sz}px;--speed:${spd}s;--phase:-${ph}s;"></b>`;
    }).join("");
  }

  function drawSkyFrame(ctx, w, h, t, mix, design, stars, meteorState, includeArchOnCanvas) {
    ctx.clearRect(0, 0, w, h);
    // 1. Night Sky Gradient
    const gN = ctx.createLinearGradient(0, 0, 0, h);
    gN.addColorStop(0, design.night.bg);
    gN.addColorStop(0.62, design.night.sky2);
    gN.addColorStop(1, design.night.bg);
    ctx.globalAlpha = 1;
    ctx.fillStyle = gN;
    ctx.fillRect(0, 0, w, h);

    // 2. Day Sky Gradient Crossfade (1.45s cubic-bezier feel!)
    if (mix > 0.005) {
      const gD = ctx.createLinearGradient(0, 0, 0, h);
      gD.addColorStop(0, design.day.bg);
      gD.addColorStop(0.58, design.day.sky2);
      gD.addColorStop(1, design.day.bg);
      ctx.globalAlpha = mix;
      ctx.fillStyle = gD;
      ctx.fillRect(0, 0, w, h);
      // Warm morning sun glow
      const sg = ctx.createRadialGradient(w * 0.22, h * 0.22, 6, w * 0.22, h * 0.22, w * 0.42);
      sg.addColorStop(0, "rgba(255,248,220,0.68)");
      sg.addColorStop(0.4, "rgba(255,222,165,0.22)");
      sg.addColorStop(1, "transparent");
      ctx.globalAlpha = mix * 0.9;
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);
    }

    // 3. Special World FX (Aurora / Eclipse Corona / Cyber Grid)
    if (design.fx === "aurora" && mix < 0.92) {
      ctx.save();
      ctx.globalAlpha = (1 - mix) * 0.34;
      const ag = ctx.createLinearGradient(0, h * 0.08, w, h * 0.52);
      ag.addColorStop(0, "transparent");
      ag.addColorStop(0.3, design.night.accent);
      ag.addColorStop(0.65, "#38bdf8");
      ag.addColorStop(1, "transparent");
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.36);
      for (let px = 0; px <= w; px += 22) {
        ctx.lineTo(px, h * 0.24 + Math.sin(px * 0.007 + t * 0.85) * (h * 0.08));
      }
      ctx.lineTo(w, h * 0.56);
      ctx.lineTo(0, h * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    if ((design.arch === "eclipse" || design.id === "e28") && mix < 0.9) {
      ctx.save();
      const ex = w * 0.5, ey = h * 0.34, er = Math.min(w, h) * 0.14;
      const cg = ctx.createRadialGradient(ex, ey, er * 0.85, ex, ey, er * 2.1);
      cg.addColorStop(0, design.night.accent);
      cg.addColorStop(0.35, "rgba(245,158,11,0.28)");
      cg.addColorStop(1, "transparent");
      ctx.globalAlpha = (1 - mix) * 0.85;
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(ex, ey, er * 2.1, 0, TAU); ctx.fill();
      ctx.fillStyle = design.night.bg;
      ctx.beginPath(); ctx.arc(ex, ey, er * 0.92, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // 4. Night Stars + 4-Pointed Diamond Sparkles + Shooting Meteors (Exact taiz.info math!)
    if (mix < 0.98) {
      ctx.save();
      ctx.fillStyle = "#ffedca";
      for (const s of stars) {
        const sx = s.x * w;
        const sy = s.y * h;
        const glow = 0.5 + Math.sin(t * s.speed + s.phase) * 0.42;
        ctx.globalAlpha = (1 - mix) * glow;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, TAU);
        ctx.fill();
        if (s.bright) {
          const rad = 2.4 + glow * 5.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy - rad);
          ctx.quadraticCurveTo(sx + 0.45, sy - 0.5, sx + rad * 0.72, sy);
          ctx.quadraticCurveTo(sx + 0.45, sy + 0.5, sx, sy + rad);
          ctx.quadraticCurveTo(sx - 0.45, sy + 0.5, sx - rad * 0.72, sy);
          ctx.quadraticCurveTo(sx - 0.45, sy - 0.5, sx, sy - rad);
          ctx.fill();
        }
      }
      if (meteorState) {
        const el = (t - meteorState.start) / 1.55;
        if (el > 1) {
          meteorState.x = 0.28 + Math.random() * 0.66;
          meteorState.y = 0.05 + Math.random() * 0.14;
          meteorState.start = t + 4.5 + Math.random() * 7;
        } else if (el >= 0) {
          const len = Math.min(w * 0.34, 300);
          const mx = meteorState.x * w - el * len;
          const my = meteorState.y * h + el * len * 0.42;
          const tx = mx + len * 0.34;
          const ty = my - len * 0.146;
          const tr = ctx.createLinearGradient(mx, my, tx, ty);
          tr.addColorStop(0, "#fff2c0");
          tr.addColorStop(1, "rgba(255,237,204,0)");
          ctx.globalAlpha = Math.sin(el * Math.PI) * 0.92 * (1 - mix);
          ctx.strokeStyle = tr;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.beginPath(); ctx.arc(mx, my, 1.5, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();
    }

    // 5. Weather & Environmental Particles (Snow / Sakura Petals / Rain / Ocean Waves / Lighthouse Beam)
    ctx.save();
    if (design.fx === "snow" || design.fx === "petals") {
      ctx.fillStyle = design.fx === "petals" ? "#fbcfe8" : "#ffffff";
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 0.087 + Math.sin(t * 0.6 + i) * 0.03) * w + w) % w;
        const sy = ((t * (18 + (i % 5) * 6) + i * 33) % h);
        ctx.globalAlpha = 0.62;
        ctx.beginPath();
        ctx.ellipse(sx, sy, design.fx === "petals" ? 3.8 : 2.1, 2.1, t + i, 0, TAU);
        ctx.fill();
      }
    } else if (design.fx === "rain") {
      ctx.strokeStyle = mix > 0.5 ? "rgba(38,90,120,0.28)" : "rgba(186,230,253,0.32)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 28; i++) {
        const rx = ((i * 47 + t * 24) % w);
        const ry = ((i * 37 + t * 155) % h);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3.5, ry + 13); ctx.stroke();
      }
    } else if (design.fx === "ocean") {
      ctx.strokeStyle = mix > 0.5 ? "rgba(255,255,255,0.5)" : "rgba(240,194,112,0.3)";
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        for (let px = 0; px <= w; px += 18) {
          const py = h * (0.82 + k * 0.055) + Math.sin(px * 0.02 + t * (1.2 + k * 0.3) + k) * 3.5;
          if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
    ctx.restore();

    // 6. Daylight Gliding Flock of Birds (Exact taiz.info flapping-then-gliding physics!)
    if (mix > 0.04) {
      ctx.save();
      const size = Math.min(1.15, w / 520);
      const bx = ((t * 0.028 + 0.3) % 1.36 - 0.18) * w;
      const by = h * (0.36 + 0.022 * Math.sin(t * 0.35));
      ctx.fillStyle = design.day.ink || "#163f44";
      for (let i = 0; i < FLOCK.length; i++) {
        const [dx, dy, sc] = FLOCK[i];
        const phase = t * (5.7 + i * 0.32) + i * 2;
        const flap = Math.max(0, Math.sin(t * 0.89 + i * 0.97));
        const lift = 2.6 + Math.sin(phase) * 7 * flap;
        const span = 11 - Math.abs(lift) * 0.24;
        ctx.save();
        ctx.globalAlpha = mix * sc * 0.78;
        ctx.translate(bx + size * (dx + 6 * Math.sin(t * 0.68 + i)), by + size * (dy + Math.sin(t + i) * 4));
        ctx.rotate(0.12 * Math.sin(t * 1.5 + i));
        ctx.scale(size * sc, size * sc);
        ctx.beginPath();
        ctx.moveTo(-span, -lift);
        ctx.quadraticCurveTo(-4, -lift * 0.5 - 2, 0, -0.55);
        ctx.quadraticCurveTo(4, -lift * 0.5 - 2, span, -lift);
        ctx.quadraticCurveTo(3, -lift * 0.29 + 0.3, 0, 2.1);
        ctx.quadraticCurveTo(-3, -lift * 0.29 + 0.3, -span, -lift);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // Optional mini-card crescent moon when rendered inside studio thumbnail canvas
    if (includeArchOnCanvas && mix < 0.95) {
      ctx.save();
      ctx.globalAlpha = (1 - mix) * 0.94;
      const cx = w * 0.83, cy = h * (0.22 + mix * 0.14), cr = Math.max(8, Math.min(16, w * 0.055));
      ctx.fillStyle = "#fff0c8";
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, TAU); ctx.fill();
      ctx.fillStyle = design.night.bg;
      ctx.beginPath(); ctx.arc(cx - cr * 0.35, cy - cr * 0.2, cr * 0.92, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  // ===================== LIVE FULL-BLEED TAIZ STAGE ON MAIN PLATFORM =====================
  let stageEl = null;
  let bgCanvas = null;
  let bgCtx = null;
  let bgStars = createStarField(95, 2027);
  let bgMeteor = { x: 0.78, y: 0.08, start: 1.8 };
  let bgMix = st.mode === "day" ? 1 : 0;
  let bgClock = 0;
  let bgLast = 0;
  let bgRaf = 0;

  function ensureLivingStage() {
    if (stageEl) return stageEl;
    stageEl = document.createElement("div");
    stageEl.id = "madarTaizStage";
    stageEl.setAttribute("aria-hidden", "true");
    stageEl.innerHTML = `
      <canvas id="madarLiveAtmoCanvas"></canvas>
      <div class="taiz-crescent"></div>
      <div class="taiz-city-wrap">
        <div id="madarTaizArchSlot"></div>
        <div id="madarTaizLampsSlot" class="taiz-lamps"></div>
      </div>
      <div class="taiz-haze"></div>
      <div class="taiz-vignette"></div>
    `;
    document.body.prepend(stageEl);
    bgCanvas = document.getElementById("madarLiveAtmoCanvas");
    bgCtx = bgCanvas.getContext("2d");

    const resize = () => {
      if (!bgCanvas) return;
      const dpr = Math.min(1.6, window.devicePixelRatio || 1);
      bgCanvas.width = Math.round(window.innerWidth * dpr);
      bgCanvas.height = Math.round(window.innerHeight * dpr);
      if (bgCtx) bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", resize);
    resize();

    const tick = (now) => {
      if (!document.hidden && st.enabled && bgCtx) {
        if (now - bgLast >= 33) {
          const dt = Math.min(0.08, (now - bgLast) / 1000 || 0.033);
          bgLast = now;
          bgClock += dt;
          const target = st.mode === "day" ? 1 : 0;
          bgMix += (target - bgMix) * Math.min(1, dt * 1.65);
          drawSkyFrame(bgCtx, window.innerWidth, window.innerHeight, bgClock, bgMix, getDesign(st.activeId), bgStars, bgMeteor, false);
        }
      }
      bgRaf = requestAnimationFrame(tick);
    };
    bgRaf = requestAnimationFrame(tick);
    return stageEl;
  }

  function ensurePanoramicBanner() {
    if (window.__MADAR_STANDALONE_STUDIO__) return;
    const header = document.querySelector(".top-header.flagship-header");
    if (!header || document.getElementById("madarTaizPortalStrip")) return;
    const strip = document.createElement("div");
    strip.id = "madarTaizPortalStrip";
    strip.className = "taiz-portal-strip";
    header.after(strip);
    renderPortalStrip();
  }

  function renderPortalStrip() {
    const strip = document.getElementById("madarTaizPortalStrip");
    if (!strip) return;
    const d = getDesign(st.activeId);
    const isDay = st.mode === "day";
    strip.innerHTML = `
      <div class="tps-left">
        <span class="tps-wordmark">مَدار</span>
        <div class="tps-meta">
          <strong>${esc(d.name)}</strong>
          <small>${isDay ? "☀️ الوضع النهاري التفاعلي • طيور وضوء الصباح" : "🌙 الوضع الليلي التفاعلي • نجوم وشُهب وفوانيس"}</small>
        </div>
      </div>
      <div class="tps-actions">
        <button type="button" class="tps-btn tps-primary" onclick="QATMO.toggleDayNight()">${isDay ? "🌙 انتقل للوضع الليلي" : "☀️ انتقل للوضع النهاري"}</button>
        <button type="button" class="tps-btn" onclick="QATMO.openStudio()">🌌 استوديو الـ 100 تصميم الحيّ</button>
        <button type="button" class="tps-btn" onclick="QATMO.openFullscreenPreview('${d.id}')" title="مشاهدة التصميم بملء الشاشة تماماً مثل taiz.info">👁️ عرض كامل</button>
      </div>
    `;
  }

  function applyDesignToPlatform() {
    const d = getDesign(st.activeId);
    const isDay = st.mode === "day";
    const pal = isDay ? d.day : d.night;
    const root = document.documentElement;
    root.setAttribute("data-theme", isDay ? "light" : "dark");
    root.setAttribute("data-madar-atmo", st.enabled ? d.id : "off");
    root.classList.toggle("madar-taiz-day", isDay);
    root.style.setProperty("--arc-rail-bg", pal.rail);
    root.style.setProperty("--madar-atmo-accent", pal.accent);
    root.style.setProperty("--madar-atmo-bg", pal.bg);
    root.style.setProperty("--madar-atmo-card", pal.card);
    root.style.setProperty("--madar-atmo-ink", pal.ink);
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.content = pal.bg;

    if (st.enabled) {
      ensureLivingStage();
      stageEl.style.opacity = "1";
      stageEl.classList.toggle("is-day", isDay);
      const archSlot = document.getElementById("madarTaizArchSlot");
      const lampsSlot = document.getElementById("madarTaizLampsSlot");
      if (archSlot) archSlot.innerHTML = buildArchSvgHtml(d, isDay);
      if (lampsSlot) lampsSlot.innerHTML = buildLampsHtml(d);
    } else if (stageEl) {
      stageEl.style.opacity = "0";
    }
    const tb = document.getElementById("themeBtn");
    if (tb) tb.textContent = isDay ? "☾ ليلي" : "☀️ نهاري";
    const fab = document.getElementById("madarTaizThemeFab");
    if (fab) {
      fab.classList.toggle("is-day", isDay);
      fab.title = isDay ? "عرض مَدار مساءً (ليلي تفاعلي)" : "عرض مَدار صباحاً (نهاري تفاعلي)";
    }
    renderPortalStrip();
  }

  function ensureTaizDayNightButton() {
    if (document.getElementById("madarTaizThemeFab")) return;
    const btn = document.createElement("button");
    btn.id = "madarTaizThemeFab";
    btn.type = "button";
    btn.className = "madar-taiz-fab" + (st.mode === "day" ? " is-day" : "");
    btn.innerHTML = `<span class="mtf-sun">☀️</span><span class="mtf-moon">🌙</span>`;
    btn.title = "التبديل السينمائي ليلي ⇄ نهاري (Taiz Atmosphere)";
    btn.onclick = () => toggleDayNight();
    document.body.appendChild(btn);
  }

  function toggleDayNight(forceMode) {
    st.mode = forceMode || (st.mode === "day" ? "night" : "day");
    st.enabled = true;
    save();
    applyDesignToPlatform();
    if (typeof window.showToast === "function") {
      window.showToast(st.mode === "day" ? "☀️ الوضع النهاري التفاعلي — طيور محلّقة وضوء الصباح!" : "🌙 الوضع الليلي التفاعلي — نجوم وشُهب وهلال وفوانيس!", "ok");
    }
  }

  // ===================== FULL-SCREEN TAIZ-IDENTICAL LIVE PREVIEW THEATER =====================
  let previewRaf = 0;
  let previewMode = "night";

  function closeFullscreenPreview() {
    if (previewRaf) cancelAnimationFrame(previewRaf);
    previewRaf = 0;
    const el = document.getElementById("madarTaizFullPreview");
    if (el) el.remove();
  }

  function openFullscreenPreview(designId) {
    closeFullscreenPreview();
    const d = getDesign(designId);
    previewMode = st.mode;
    const overlay = document.createElement("div");
    overlay.id = "madarTaizFullPreview";
    overlay.className = "taiz-full-preview" + (previewMode === "day" ? " is-day" : "");
    overlay.innerHTML = `
      <canvas id="taizPrevCanvas" class="taiz-prev-canvas"></canvas>
      <div class="taiz-crescent"></div>
      <div class="taiz-city-wrap">
        <div id="taizPrevArch">${buildArchSvgHtml(d, previewMode === "day")}</div>
        <div class="taiz-lamps">${buildLampsHtml(d)}</div>
      </div>
      <div class="taiz-haze"></div>
      <div class="taiz-vignette"></div>

      <div class="taiz-prev-identity">
        <div class="taiz-prev-wordmark">مَدار</div>
        <div class="taiz-prev-sub"><i></i><span>${esc(d.name)}</span><i></i></div>
        <div class="taiz-prev-cards">
          <div class="taiz-sample-card">
            <span>☀️ عالم الشمس — اللغات الست</span>
            <strong>🇬🇧 English C1 • 🇩🇪 DE • 🇫🇷 FR • 🇮🇹 IT • 🇷🇺 RU • 🇨🇳 ZH</strong>
          </div>
          <div class="taiz-sample-card">
            <span>🌑 عالم الكسوف — جامعة أمن الطاقة</span>
            <strong>CompTIA Security+ SY0-701 • NCA ECC / OTCC • 2027</strong>
          </div>
        </div>
      </div>

      <div class="taiz-prev-toolbar">
        <button type="button" id="taizPrevModeBtn" class="atmo-mode-toggle" onclick="QATMO.toggleFullPreviewMode('${d.id}')">
          ${previewMode === "day" ? "🌙 التبديل للوضع الليلي" : "☀️ التبديل للوضع النهاري"}
        </button>
        <button type="button" class="atmo-apply-hero" onclick="QATMO.applyFromFullPreview('${d.id}')">✨ اعتمد هذا التصميم على مَدار الآن</button>
        <button type="button" class="taiz-prev-close" onclick="QATMO.closeFullscreenPreview()">✕ عودة للاستوديو</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const cv = document.getElementById("taizPrevCanvas");
    const ctx = cv.getContext("2d");
    const pStars = createStarField(110, 4040 + DESIGNS_100.indexOf(d) * 19);
    const pMeteor = { x: 0.76, y: 0.08, start: 1.4 };
    let pMix = previewMode === "day" ? 1 : 0;
    let clk = 0, last = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const loop = (now) => {
      if (!document.getElementById("madarTaizFullPreview")) return;
      if (now - last >= 33) {
        const dt = Math.min(0.08, (now - last) / 1000 || 0.033);
        last = now;
        clk += dt;
        const target = previewMode === "day" ? 1 : 0;
        pMix += (target - pMix) * Math.min(1, dt * 1.5);
        drawSkyFrame(ctx, window.innerWidth, window.innerHeight, clk, pMix, d, pStars, pMeteor, false);
      }
      previewRaf = requestAnimationFrame(loop);
    };
    previewRaf = requestAnimationFrame(loop);
  }

  // ===================== INTERACTIVE 100-DESIGN LIVE STUDIO =====================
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

  function renderStudioGrid(containerId, scrollId) {
    stopStudioAnimations();
    const grid = document.getElementById(containerId || "atmoStudioGrid");
    if (!grid) return;
    const q = studioQuery.trim().toLowerCase();
    const list = DESIGNS_100.filter((d) => {
      if (studioCat !== "all" && d.cat !== studioCat) return false;
      if (q && !(d.name.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q) || d.id.includes(q))) return false;
      return true;
    });
    const cnt = document.getElementById("atmoStudioCount");
    if (cnt) cnt.textContent = `${list.length} / 100 تصميم تفاعلي حيّ`;

    const isDay = studioPreviewMode === "day";
    grid.innerHTML = list.map((d) => {
      const num = DESIGNS_100.indexOf(d) + 1;
      const isAct = st.enabled && st.activeId === d.id;
      const pal = isDay ? d.day : d.night;
      return `
        <div class="atmo-card ${isAct ? "is-active" : ""}" data-design-id="${d.id}">
          <div class="atmo-stage ${isDay ? "is-day" : ""}" style="background:${pal.bg};" onclick="QATMO.openFullscreenPreview('${d.id}')" title="اضغط للمعاينة بملء الشاشة مثل taiz.info">
            <canvas class="atmo-mini-canvas" data-did="${d.id}" width="320" height="162"></canvas>
            <div class="atmo-stage-arch">${buildArchSvgHtml(d, isDay)}</div>
            <div class="taiz-lamps atmo-mini-lamps">${buildLampsHtml(d)}</div>
            <span class="atmo-num">#${num}</span>
            <span class="atmo-fx-tag">👁️ معاينة كاملة</span>
            <div class="atmo-mini-ui" style="color:${pal.ink};">
              <div class="atmo-mini-title">مَدار</div>
              <div class="atmo-mini-pills">
                <span style="background:${pal.accent};color:#09111f;">اللغات</span>
                <span style="background:${pal.card};border:1px solid ${pal.accent};color:${pal.ink};">الجامعة</span>
              </div>
            </div>
          </div>
          <div class="atmo-card-foot">
            <div style="min-width:0;flex:1;">
              <strong>${esc(d.name)}</strong>
              <small>${esc(d.sub)}</small>
            </div>
            <div style="display:flex;gap:5px;flex-shrink:0;">
              <button type="button" class="mini" style="padding:5px 8px;font-size:0.72rem;" onclick="QATMO.openFullscreenPreview('${d.id}')" title="معاينة كاملة">👁️</button>
              <button type="button" class="${isAct ? "navy" : "mini"}" style="padding:5px 10px;font-size:0.74rem;" onclick="QATMO.applyDesign('${d.id}')">${isAct ? "✅ مُطبّق" : "✨ اعتمد"}</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    const visibleSet = new Set();
    const scrollRoot = document.getElementById(scrollId || "atmoStudioScroll");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) visibleSet.add(e.target);
        else visibleSet.delete(e.target);
      });
    }, { root: scrollRoot || null, threshold: 0.04 });

    studioCardAnims = [];
    grid.querySelectorAll("canvas.atmo-mini-canvas").forEach((cv, i) => {
      const d = getDesign(cv.getAttribute("data-did"));
      const item = {
        cv,
        ctx: cv.getContext("2d"),
        design: d,
        stars: createStarField(32, 100 + i * 37),
        meteor: { x: 0.72, y: 0.1, start: 1 + (i % 5) },
        mix: studioPreviewMode === "day" ? 1 : 0
      };
      studioCardAnims.push(item);
      io.observe(cv);
      drawSkyFrame(item.ctx, cv.width, cv.height, 1.4 + i * 0.3, item.mix, item.design, item.stars, item.meteor, true);
    });

    let last = 0, clk = 0;
    const loop = (now) => {
      if (!document.getElementById(containerId || "atmoStudioGrid")) return;
      if (now - last >= 45) {
        const dt = Math.min(0.08, (now - last) / 1000 || 0.045);
        last = now;
        clk += dt;
        const target = studioPreviewMode === "day" ? 1 : 0;
        for (const it of studioCardAnims) {
          if (!visibleSet.has(it.cv)) continue;
          it.mix += (target - it.mix) * Math.min(1, dt * 3.0);
          drawSkyFrame(it.ctx, it.cv.width, it.cv.height, clk, it.mix, it.design, it.stars, it.meteor, true);
        }
      }
      studioAnimRaf = requestAnimationFrame(loop);
    };
    studioAnimRaf = requestAnimationFrame(loop);
  }

  function buildStudioBodyHtml(isStandalone) {
    return `
      <div class="atmo-studio-head">
        <div>
          <div style="font-size:0.72rem;color:#f0bf71;font-weight:800;letter-spacing:0.06em;">TAIZ.INFO LIVING ATMOSPHERE ENGINE • 100 INTERACTIVE ARCHITECTURAL DESIGNS</div>
          <h2 style="margin:2px 0 0;font-size:1.22rem;">🌌 استوديو الـ 100 تصميم الحيّ (اضغط على أي تصميم لمعاينته بملء الشاشة مثل taiz.info)</h2>
        </div>
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
          <button type="button" id="atmoPrevModeBtn" class="atmo-mode-toggle" onclick="QATMO.toggleStudioPreviewMode()">
            ${studioPreviewMode === "day" ? "☀️ معاينة النهار (بدّل لليل 🌙)" : "🌙 معاينة الليل (بدّل للنهار ☀️)"}
          </button>
          ${isStandalone
            ? `<a href="./index.html?v=85" class="mini" style="text-decoration:none;padding:7px 13px;border-radius:10px;background:rgba(255,255,255,0.1);color:#fff;font-weight:800;">↩️ فتح منصة مَدار</a>`
            : `<a href="studio_100_taiz.html" target="_blank" rel="noopener" class="mini" style="text-decoration:none;padding:6px 11px;border-radius:10px;background:rgba(255,255,255,0.1);color:#fde68a;font-weight:800;">↗️ فتح بصفحة مستقلة</a>
               <button type="button" class="mini" onclick="QATMO.closeStudio()">✕ إغلاق</button>`}
        </div>
      </div>
      <div class="atmo-studio-bar">
        <input type="search" class="atmo-search" placeholder="🔍 ابحث بالمدينة أو النمط (تعز، العُلا، الدرعية، أكسفورد، نيوم، شفق، كسوف، زجاج، ساكورا...)" value="${esc(studioQuery)}" oninput="QATMO.setQuery(this.value)" />
        <span id="atmoStudioCount" style="font-size:0.78rem;font-weight:800;color:#f0bf71;">100 / 100 تصميم تفاعلي حيّ</span>
      </div>
      <div class="atmo-cats">
        ${CATEGORIES.map((c) => `<button type="button" class="atmo-cat-btn ${studioCat === c.id ? "is-on" : ""}" onclick="QATMO.setCat('${c.id}')">${c.ar}</button>`).join("")}
      </div>
      <div id="atmoStudioScroll" class="atmo-studio-scroll">
        <div id="atmoStudioGrid" class="atmo-studio-grid"></div>
      </div>
    `;
  }

  function openStudio() {
    closeStudio();
    studioPreviewMode = st.mode;
    const wrap = document.createElement("div");
    wrap.id = "madarAtmoStudioModal";
    wrap.className = "atmo-studio-backdrop";
    wrap.innerHTML = `<div class="atmo-studio-shell" onclick="event.stopPropagation()">${buildStudioBodyHtml(false)}</div>`;
    wrap.onclick = closeStudio;
    document.body.appendChild(wrap);
    renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
  }

  function mountStandaloneStudio(hostId) {
    const host = document.getElementById(hostId);
    if (!host) return;
    studioPreviewMode = st.mode;
    host.innerHTML = buildStudioBodyHtml(true);
    renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
  }

  window.QATMO = {
    DESIGNS_100,
    openStudio,
    closeStudio,
    mountStandaloneStudio,
    openFullscreenPreview,
    closeFullscreenPreview,
    toggleFullPreviewMode(id) {
      previewMode = previewMode === "day" ? "night" : "day";
      const ov = document.getElementById("madarTaizFullPreview");
      const btn = document.getElementById("taizPrevModeBtn");
      const arch = document.getElementById("taizPrevArch");
      const d = getDesign(id);
      if (ov) ov.classList.toggle("is-day", previewMode === "day");
      if (btn) btn.textContent = previewMode === "day" ? "🌙 التبديل للوضع الليلي" : "☀️ التبديل للوضع النهاري";
      if (arch) arch.innerHTML = buildArchSvgHtml(d, previewMode === "day");
    },
    applyFromFullPreview(id) {
      st.activeId = id;
      st.mode = previewMode;
      st.enabled = true;
      save();
      if (!window.__MADAR_STANDALONE_STUDIO__) {
        applyDesignToPlatform();
        closeFullscreenPreview();
        closeStudio();
        if (typeof window.showToast === "function") {
          window.showToast(`🌌 تم اعتماد تصميم «${getDesign(id).name}» بنجاح!`, "ok");
        }
      } else {
        window.location.href = "./index.html?v=85";
      }
    },
    toggleDayNight,
    toggleStudioPreviewMode() {
      studioPreviewMode = studioPreviewMode === "day" ? "night" : "day";
      const btn = document.getElementById("atmoPrevModeBtn");
      if (btn) btn.textContent = studioPreviewMode === "day" ? "☀️ معاينة النهار (بدّل لليل 🌙)" : "🌙 معاينة الليل (بدّل للنهار ☀️)";
      document.querySelectorAll("#atmoStudioGrid .atmo-card").forEach((card) => {
        const d = getDesign(card.getAttribute("data-design-id"));
        const isDay = studioPreviewMode === "day";
        const pal = isDay ? d.day : d.night;
        const stg = card.querySelector(".atmo-stage");
        const arch = card.querySelector(".atmo-stage-arch");
        const ui = card.querySelector(".atmo-mini-ui");
        if (stg) stg.classList.toggle("is-day", isDay);
        if (arch) arch.innerHTML = buildArchSvgHtml(d, isDay);
        if (ui) ui.style.color = pal.ink;
      });
    },
    setCat(c) {
      studioCat = c;
      document.querySelectorAll(".atmo-cat-btn").forEach((b) => b.classList.remove("is-on"));
      const idx = CATEGORIES.findIndex((x) => x.id === c);
      const btns = document.querySelectorAll(".atmo-cat-btn");
      if (btns[idx]) btns[idx].classList.add("is-on");
      renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
    },
    setQuery(q) {
      studioQuery = q || "";
      renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
    },
    applyDesign(id) {
      st.activeId = id;
      st.mode = studioPreviewMode;
      st.enabled = true;
      save();
      if (!window.__MADAR_STANDALONE_STUDIO__) {
        applyDesignToPlatform();
        renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
        if (typeof window.showToast === "function") {
          window.showToast(`🌌 تم اعتماد تصميم «${getDesign(id).name}» (${st.mode === "day" ? "نهاري ☀️" : "ليلي 🌙"}) على المنصة بالكامل!`, "ok");
        }
      } else {
        renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
        alert(`✅ تم حفظ تصميم «${getDesign(id).name}» كتصميم رسمي لمنصة مَدار! سأفتح المنصة الآن.`);
        window.location.href = "./index.html?v=85";
      }
    }
  };

  function boot() {
    if (window.__MADAR_STANDALONE_STUDIO__) return;
    applyDesignToPlatform();
    ensureTaizDayNightButton();
    ensurePanoramicBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
