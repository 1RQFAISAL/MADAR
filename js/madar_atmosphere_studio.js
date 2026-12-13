/* MADAR v86 — World Landmarks & Living Climate Engine (7 Nations: SA, UK, DE, FR, IT, RU, CN) + 100 Interactive Designs (ZERO Birds!) */
(function () {
  "use strict";

  const STORE_KEY = "madar_atmosphere_studio_v86";

  const CATEGORIES = [
    { id: "all", ar: "🌍 كل الدول (100 تصميم)" },
    { id: "sa",  ar: "🇸🇦 السعودية والطاقة (16)" },
    { id: "uk",  ar: "🇬🇧 بريطانيا • EN (14)" },
    { id: "de",  ar: "🇩🇪 ألمانيا • DE (14)" },
    { id: "fr",  ar: "🇫🇷 فرنسا • FR (14)" },
    { id: "it",  ar: "🇮🇹 إيطاليا • IT (14)" },
    { id: "ru",  ar: "🇷🇺 روسيا • RU (14)" },
    { id: "cn",  ar: "🇨🇳 الصين • ZH (14)" }
  ];

  const WEATHER_MODES = [
    { id: "auto",    label: "✨ طقس المعلم" },
    { id: "clear",   label: "☀️ صافٍ وغيوم" },
    { id: "rain",    label: "🌧️ مطر" },
    { id: "storm",   label: "⛈️ برق وعاصفة" },
    { id: "snow",    label: "❄️ ثلج" },
    { id: "fog",     label: "🌫️ ضباب" },
    { id: "autumn",  label: "🍂 خريف" },
    { id: "blossom", label: "🌸 أزهار" },
    { id: "aurora",  label: "🌌 شفق قطبي" }
  ];

  // 14 Authentic Recognizable Country Landmark Silhouettes (Multi-Layer Parallax SVG!)
  const LANDMARKS = {
    // 🇬🇧 UK — Big Ben, Parliament Spires, Tower Bridge & London Eye
    uk_london: {
      back:  "M0,300 L0,232 Q220,210 460,224 Q760,206 1020,222 L1200,226 L1200,300 Z",
      mid:   "M0,300 L0,248 L80,248 L80,218 L120,218 L120,248 L195,248 L205,212 L212,212 L212,112 L222,112 L228,68 L234,112 L244,112 L244,212 L255,212 L262,248 L310,248 L310,208 L345,195 L380,208 L415,195 L450,208 L450,248 L560,248 L560,226 Q660,188 760,226 L760,248 L830,248 L830,148 L845,126 L860,148 L860,248 L955,248 L955,148 L970,126 L985,148 L985,248 L1065,222 L1130,248 L1200,248 L1200,300 Z",
      extra: `<circle cx="1085" cy="186" r="46" fill="none" stroke="currentColor" stroke-width="4" opacity="0.72"/><circle cx="1085" cy="186" r="6" fill="currentColor" opacity="0.8"/><path d="M845,172 Q907,212 970,172 M860,218 L955,218" fill="none" stroke="currentColor" stroke-width="5" opacity="0.82"/><circle cx="228" cy="138" r="9" fill="#fff3c4" opacity="0.92"/>`,
      front: "M0,300 L0,262 Q300,256 600,262 Q900,268 1200,260 L1200,300 Z",
      lamps: [[19,46],[28,74],[35,74],[70,58],[81,58],[90,62]]
    },
    // 🇬🇧 UK — Oxford Radcliffe Camera & Dreaming Spires
    uk_oxford: {
      back:  "M0,300 L0,228 Q260,192 520,216 Q820,185 1100,214 L1200,220 L1200,300 Z",
      mid:   "M0,300 L0,246 L110,246 L110,196 L124,148 L138,196 L160,196 L160,246 L270,246 L270,198 L286,130 L302,198 L330,198 L330,246 L485,246 L485,186 C495,126 555,102 600,102 C645,102 705,126 715,186 L715,246 L840,246 L840,192 L858,136 L876,192 L920,192 L920,246 L1035,246 L1035,198 L1065,168 L1095,198 L1095,246 L1200,246 L1200,300 Z",
      extra: `<path d="M594,102 L600,72 L606,102 Z" fill="currentColor" opacity="0.88"/>`,
      front: "M0,300 L0,264 L1200,264 L1200,300 Z",
      lamps: [[10,74],[24,72],[45,68],[50,62],[55,68],[72,72],[89,75]]
    },
    // 🇩🇪 GERMANY — Neuschwanstein Fairy-Tale Alpine Castle & Bavarian Peaks
    de_castle: {
      back:  "M0,300 L0,198 L155,122 L295,194 L465,86 L625,176 L795,94 L965,184 L1105,128 L1200,188 L1200,300 Z",
      mid:   "M0,300 L0,242 Q180,202 360,224 L440,218 L440,162 L456,112 L472,162 L500,162 L500,144 L545,144 L545,118 L560,74 L575,118 L575,152 L630,152 L630,126 L644,92 L658,126 L658,176 L695,176 L706,142 L718,176 L735,222 Q940,196 1200,236 L1200,300 Z",
      extra: ``,
      front: "M0,300 L0,256 Q280,232 580,254 Q880,234 1200,252 L1200,300 Z",
      lamps: [[38,62],[45,58],[47,50],[53,58],[58,64]]
    },
    // 🇩🇪 GERMANY — Brandenburg Gate & Berlin TV Tower (Fernsehturm)
    de_berlin: {
      back:  "M0,300 L0,234 L260,220 L540,232 L860,218 L1200,230 L1200,300 Z",
      mid:   "M0,300 L0,248 L120,248 L120,198 L210,198 L210,248 L360,248 L360,168 L395,168 L395,148 L430,148 L430,132 L570,132 L570,148 L605,148 L605,168 L640,168 L640,248 L790,248 L805,198 L875,198 L890,248 L1010,248 L1010,206 L1120,206 L1120,248 L1200,248 L1200,300 Z",
      extra: `<path d="M926,248 L932,126 L938,248 Z M932,90 L932,48" stroke="currentColor" stroke-width="3" fill="currentColor" opacity="0.86"/><circle cx="932" cy="112" r="17" fill="currentColor" opacity="0.9"/><rect x="385" y="176" width="18" height="72" fill="#000" opacity="0.45"/><rect x="425" y="176" width="18" height="72" fill="#000" opacity="0.45"/><rect x="465" y="176" width="22" height="72" fill="#000" opacity="0.45"/><rect x="512" y="176" width="22" height="72" fill="#000" opacity="0.45"/><rect x="556" y="176" width="18" height="72" fill="#000" opacity="0.45"/><rect x="596" y="176" width="18" height="72" fill="#000" opacity="0.45"/>`,
      front: "M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[35,66],[42,66],[49,66],[56,66],[78,38]]
    },
    // 🇫🇷 FRANCE — Eiffel Tower, Arc de Triomphe, Louvre Pyramid & Seine Bridge
    fr_paris: {
      back:  "M0,300 L0,235 Q320,214 640,228 Q940,210 1200,226 L1200,300 Z",
      mid:   "M0,300 L0,248 L110,248 L110,178 L215,178 L215,248 L330,248 L395,186 L460,248 L520,248 Q575,188 594,52 L606,52 Q625,188 680,248 L790,248 L790,184 L828,184 L828,205 L858,205 L858,184 L896,184 L896,248 L1015,248 L1015,212 L1140,212 L1140,248 L1200,248 L1200,300 Z",
      extra: `<path d="M565,248 Q600,204 635,248 Z" fill="#000" opacity="0.52"/><path d="M142,248 L142,212 Q162,192 182,212 L182,248 Z" fill="#000" opacity="0.48"/><line x1="600" y1="52" x2="600" y2="28" stroke="currentColor" stroke-width="3"/><line x1="572" y1="154" x2="628" y2="154" stroke="#fff3c4" stroke-width="2.5" opacity="0.8"/><line x1="552" y1="202" x2="648" y2="202" stroke="#fff3c4" stroke-width="2.5" opacity="0.8"/>`,
      front: "M0,300 L0,262 Q200,256 400,262 Q600,268 800,262 Q1000,256 1200,262 L1200,300 Z",
      lamps: [[13,72],[33,76],[50,24],[50,52],[50,68],[71,72]]
    },
    // 🇫🇷 FRANCE — Mont-Saint-Michel Island Abbey
    fr_mont: {
      back:  "M0,300 L0,240 L1200,240 L1200,300 Z",
      mid:   "M0,300 L0,252 L350,252 L420,215 L475,188 L520,162 L555,142 L585,112 L596,62 L604,112 L635,142 L675,166 L725,194 L795,222 L860,252 L1200,252 L1200,300 Z",
      extra: ``,
      front: "M0,300 L0,262 Q300,254 600,262 Q900,270 1200,262 L1200,300 Z",
      lamps: [[44,68],[49,54],[54,66],[59,74]]
    },
    // 🇮🇹 ITALY — Roman Colosseum & Leaning Tower of Pisa
    it_rome: {
      back:  "M0,300 L0,230 Q260,196 540,222 Q860,192 1200,220 L1200,300 Z",
      mid:   "M0,300 L0,248 L150,248 L165,168 L220,152 L295,146 L465,146 L525,156 L555,186 L585,186 L595,248 L790,248 L825,120 L875,126 L846,248 L965,248 Q1030,195 1095,248 L1200,248 L1200,300 Z",
      extra: `<g fill="#000" opacity="0.48"><rect x="195" y="180" width="22" height="32" rx="11"/><rect x="235" y="180" width="22" height="32" rx="11"/><rect x="275" y="180" width="22" height="32" rx="11"/><rect x="315" y="180" width="22" height="32" rx="11"/><rect x="355" y="180" width="22" height="32" rx="11"/><rect x="395" y="180" width="22" height="32" rx="11"/><rect x="435" y="180" width="22" height="32" rx="11"/><rect x="475" y="180" width="22" height="32" rx="11"/></g>`,
      front: "M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[20,68],[28,68],[36,68],[44,68],[70,56],[72,72]]
    },
    // 🇮🇹 ITALY — Florence Duomo, Ponte Vecchio & Venice Grand Canal Domes
    it_venice: {
      back:  "M0,300 L0,226 Q280,190 580,218 Q880,188 1200,216 L1200,300 Z",
      mid:   "M0,300 L0,248 L100,248 L100,196 Q155,145 210,196 L210,248 L325,248 L325,126 L345,92 L365,126 L365,248 L495,248 L495,180 C505,112 565,86 610,86 C655,86 715,112 725,180 L725,248 L845,248 L845,198 Q915,152 985,198 L985,248 L1200,248 L1200,300 Z",
      extra: `<path d="M604,86 L610,56 L616,86 Z" fill="currentColor" opacity="0.9"/>`,
      front: "M0,300 L0,262 Q180,254 360,262 Q540,270 720,262 Q960,254 1200,262 L1200,300 Z",
      lamps: [[13,72],[29,56],[48,66],[54,66],[76,72]]
    },
    // 🇷🇺 RUSSIA — St. Basil's Cathedral Onion Domes & Moscow Kremlin
    ru_moscow: {
      back:  "M0,300 L0,234 Q300,206 600,224 Q900,204 1200,228 L1200,300 Z",
      mid:   "M0,300 L0,248 L140,248 L140,188 L175,188 L190,118 L205,188 L240,188 L240,248 L360,248 L360,188 C360,158 386,144 398,128 C410,144 436,158 436,188 L460,188 L460,152 C460,126 485,112 496,94 C507,112 532,126 532,152 L552,152 L578,66 L604,152 L624,152 C624,126 649,112 660,94 C671,112 696,126 696,152 L720,152 L720,188 C720,158 746,144 758,128 C770,144 796,158 796,188 L796,248 L920,248 L920,192 L955,192 L970,136 L985,192 L1035,192 L1035,248 L1200,248 L1200,300 Z",
      extra: `<circle cx="190" cy="112" r="5" fill="#f87171" opacity="0.9"/><circle cx="970" cy="130" r="4.5" fill="#f87171" opacity="0.9"/>`,
      front: "M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[16,66],[33,66],[41,54],[48,46],[55,54],[63,66],[81,68]]
    },
    // 🇷🇺 RUSSIA — St. Petersburg Peter & Paul Spire + Winter Palace
    ru_spb: {
      back:  "M0,300 L0,236 L1200,236 L1200,300 Z",
      mid:   "M0,300 L0,248 L110,248 L110,192 L360,192 L360,248 L480,248 L480,182 Q540,130 600,182 L600,248 L740,248 L740,194 L782,194 L794,48 L806,194 L860,194 L860,248 L980,248 L980,202 L1130,202 L1130,248 L1200,248 L1200,300 Z",
      extra: ``,
      front: "M0,300 L0,262 Q300,256 600,262 Q900,268 1200,262 L1200,300 Z",
      lamps: [[15,74],[24,74],[45,68],[66,52],[86,74]]
    },
    // 🇨🇳 CHINA — Great Wall Winding Over Guilin Karst Mountains
    cn_wall: {
      back:  "M0,300 L0,202 Q90,98 180,198 Q290,78 400,192 Q540,86 670,186 Q820,76 960,188 Q1080,104 1200,194 L1200,300 Z",
      mid:   "M0,300 L0,234 L120,214 L120,184 L166,184 L166,208 L360,190 L360,158 L412,158 L412,188 L630,174 L630,138 L688,138 L688,176 L885,196 L885,164 L938,164 L938,204 L1200,232 L1200,300 Z",
      extra: ``,
      front: "M0,300 L0,256 Q280,236 580,252 Q880,234 1200,254 L1200,300 Z",
      lamps: [[12,66],[32,58],[55,52],[76,62]]
    },
    // 🇨🇳 CHINA — Temple of Heaven (Tiantan) & Forbidden City Pagoda
    cn_beijing: {
      back:  "M0,300 L0,224 Q280,168 580,210 Q880,162 1200,208 L1200,300 Z",
      mid:   "M0,300 L0,248 L170,248 L215,222 L202,222 L245,196 L288,222 L275,222 L320,248 L465,248 L495,212 L476,212 L515,178 L498,178 L542,144 L526,144 L600,88 L674,144 L658,144 L702,178 L685,178 L724,212 L705,212 L735,248 L880,248 L925,222 L912,222 L955,196 L998,222 L985,222 L1030,248 L1200,248 L1200,300 Z",
      extra: ``,
      front: "M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[20,74],[46,66],[50,52],[54,66],[80,74]]
    },
    // 🇸🇦 SAUDI — AlUla Hegra Sandstone & Diriyah Mudbrick Citadels
    sa_alula: {
      back:  "M0,300 L0,218 Q180,174 360,208 Q580,148 790,196 Q990,152 1200,198 L1200,300 Z",
      mid:   "M0,300 L0,242 L70,242 L70,204 L85,190 L100,204 L115,190 L130,204 L145,190 L160,204 L160,242 L285,242 L310,164 L335,148 L395,148 L420,164 L445,242 L575,242 L595,134 L695,134 L715,242 L835,242 L835,196 L852,182 L869,196 L886,182 L903,196 L903,242 L1015,242 L1045,168 L1115,168 L1145,242 L1200,242 L1200,300 Z",
      extra: `<rect x="632" y="188" width="26" height="54" fill="#000" opacity="0.5"/>`,
      front: "M0,300 L0,260 Q280,240 580,258 Q880,238 1200,256 L1200,300 Z",
      lamps: [[10,74],[29,64],[54,68],[72,74],[90,68]]
    },
    // 🇸🇦 SAUDI — Riyadh Kingdom Tower, Al Faisaliah & NEOM Energy Horizon
    sa_riyadh: {
      back:  "M0,300 L0,234 Q300,208 600,226 Q900,208 1200,232 L1200,300 Z",
      mid:   "M0,300 L0,248 L120,248 L135,184 L175,184 L190,248 L295,248 L335,88 L375,248 L495,248 L515,172 L560,172 L575,248 L635,248 L650,62 L675,62 L680,104 L705,104 L710,62 L735,62 L750,248 L860,248 L875,148 L920,148 L935,248 L1035,248 L1050,184 L1105,184 L1120,248 L1200,248 L1200,300 Z",
      extra: `<circle cx="335" cy="122" r="9" fill="#fde68a" opacity="0.9"/><path d="M675,104 Q692,130 710,104" fill="none" stroke="#fde68a" stroke-width="3" opacity="0.9"/>`,
      front: "M0,300 L0,262 L1200,262 L1200,300 Z",
      lamps: [[28,44],[58,36],[58,52],[74,60],[90,70]]
    }
  };

  // 100 Authentic Country-Landmark × Living-Climate Interactive Designs (7 Nations, ZERO Birds!)
  const RAW_100 = [
    // 🇸🇦 SAUDI ARABIA & ENERGY UNIVERSITY (16 designs: 1–16)
    ["sa01","sa","sa_alula","🇸🇦 العُلا — صخور الحِجر ونجوم الصحراء","سماء صافية وشُهب ليلية + نسيم رملي ذهبي","sand","#170e09","#3b2314","#f5be63","#fdf1dc","#f4e2c9","#e8c99f","#a8561e","#331e10"],
    ["sa02","sa","sa_riyadh","🇸🇦 الرياض — برج المملكة والفيصلية","أفق العاصمة ليلاً ونهاراً مع سحب ناعمة","clear","#061529","#103059","#f2c14e","#eef6ff","#d6eaf8","#f6ede0","#b87a14","#12263d"],
    ["sa03","sa","sa_alula","🇸🇦 الدرعية — فوانيس الطريف ليلاً","وهج مشاعل طينية دافئة تحت هلال نجد","clear","#1a130c","#362718","#eab663","#faf0de","#f2e5d0","#e4cfa9","#9c5a20","#2e2012"],
    ["sa04","sa","sa_riyadh","🇸🇦 نيوم — أفق الطاقة الشمسية والشفق","شفق طاقة مستقبلي فوق الأبراج","aurora","#031624","#093652","#38bdf8","#e8f7ff","#d5eef9","#f7f2e4","#0369a1","#0e2b3d"],
    ["sa05","sa","sa_riyadh","🇸🇦 الشرقية — مركز أمن الطاقة (GRC)","زمرد قطاع الطاقة السعودي والذهب","clear","#041c14","#0b3d2d","#f0c24f","#e8faf2","#daf0e7","#f4f1e4","#a16207","#0f2e24"],
    ["sa06","sa","sa_alula","🇸🇦 العُلا — مطر الوسم الصحراوي","أمطار خفيفة دافئة فوق جبال الحِجر","rain","#151110","#2d2420","#f0b86c","#f9f1e6","#e6e4de","#d9cfc2","#9a5a24","#2a211c"],
    ["sa07","sa","sa_riyadh","🇸🇦 الرياض — عاصفة رعدية ليلية","برق بعيد ومطر غزير فوق الأفق","storm","#090f1c","#182642","#93c5fd","#eef4ff","#d4dee8","#e8edf2","#1e40af","#142038"],
    ["sa08","sa","sa_alula","🇸🇦 أبها والسودة — ضباب الجبال العالي","غيوم وضباب متدفق بين القمم الخضراء","fog","#081d18","#143f35","#86efac","#ecfaf4","#dfeee9","#f2f7f5","#047857","#123329"],
    ["sa09","sa","sa_alula","🇸🇦 تبوك وجبل اللوز — ثلوج الشمال","ثلوج بيضاء هادئة فوق الصخور","snow","#0e1824","#1f344d","#bae6fd","#f0f9ff","#e4f0f8","#f7fafc","#0369a1","#152b3b"],
    ["sa10","sa","sa_riyadh","🇸🇦 جدة والبحر الأحمر — انعكاس المياه","تموّج بحري دافئ وميناء مضاء","water","#04202e","#0d4259","#f0b768","#eaf7fa","#d2ecf2","#f7ead6","#9c5822","#12343d"],
    ["sa11","sa","sa_alula","🇸🇦 الربع الخالي — شفق الكثبان الذهبية","رمال متوهجة عند الغروب ونجوم ساطعة","sand","#1f1208","#422711","#fb923c","#fff2e6","#f8e8d4","#efd1ac","#c2410c","#381e0b"],
    ["sa12","sa","sa_riyadh","🇸🇦 جامعة الملك فهد (KFUPM) — الفجر","أزرق فجري نقي مع لمعة ذهبية","clear","#051a13","#0e3c2c","#f2c14e","#ecfaf4","#dff0e8","#f5f0e0","#a16207","#102e22"],
    ["sa13","sa","sa_riyadh","🇸🇦 كاوست (KAUST) — نسيم ثول البحري","أمواج البحر الأحمر وضوء صباحي صافٍ","water","#031d26","#0b4052","#38bdf8","#e8f8fc","#d6eff6","#f5f2e8","#0284c7","#0f2f3b"],
    ["sa14","sa","sa_alula","🇸🇦 الطائف — موسم الورد والضباب","بتلات وردية ناعمة فوق ضباب الجبل","blossom","#1a1118","#362232","#f9a8d4","#fdf0f7","#f7e8ef","#eef3f7","#be185d","#361829"],
    ["sa15","sa","sa_riyadh","🇸🇦 مدار الطاقة 2027 — الشفق الزمرّدي","موجات شفق خضراء وزرقاء فوق الشبكة","aurora","#021c1d","#083d40","#34d399","#e6faf6","#d5f2ef","#ebf6f9","#059669","#0d3036"],
    ["sa16","sa","sa_alula","🇸🇦 مَدار × تعز البترولي الملكي","سماء بترولية عميقة وفوانيس ذهبية","clear","#022c38","#084c5e","#f0bf71","#fff3d8","#c9e6f0","#f6ebd6","#9e531d","#143b42"],

    // 🇬🇧 UNITED KINGDOM — ENGLISH C1 (14 designs: 17–30)
    ["uk01","uk","uk_london","🇬🇧 لندن — ساعة بيغ بن ومطر التايمز","مطر بريطاني ناعم وضوء الساعة الذهبي","rain","#091624","#16314a","#f2c46d","#eef6fa","#d8e6f0","#ebf0f4","#8c5f18","#14283b"],
    ["uk02","uk","uk_london","🇬🇧 لندن — ضباب جسر البرج الصباحي","ضباب لندن الأيقوني المنساب على النهر","fog","#0e1720","#1f3040","#e8c37d","#f0f5f8","#dfe7ec","#f1f4f6","#8c631c","#1c2a38"],
    ["uk03","uk","uk_oxford","🇬🇧 أكسفورد — قبة بودليان بالشموع","مكتبة أكسفورد العريقة ودفء الدراسة","clear","#16110d","#2e2219","#e5b45b","#f6ebd8","#f2eadb","#e5d7be","#945a1b","#291d14"],
    ["uk04","uk","uk_oxford","🇬🇧 أكسفورد — خريف الأبراج الحالمة","أوراق خريف ذهبية متساقطة بين الكليات","autumn","#1a120d","#362418","#ea9a4e","#faf0e4","#f4e8da","#e8d4bc","#b45309","#2e1c11"],
    ["uk05","uk","uk_london","🇬🇧 لندن — عاصفة وبرق فوق وستمنستر","برق سينمائي ومطر فوق البرلمان","storm","#080e1a","#15243d","#7dd3fc","#eef6ff","#d0dce8","#e3eaf2","#1d4ed8","#122238"],
    ["uk06","uk","uk_london","🇬🇧 لندن — شتاء وثلج فوق التايمز","ثلوج شتوية هادئة على جسر البرج","snow","#0c1724","#1d334d","#bae6fd","#f2f9ff","#e4eff8","#f6fafd","#0369a1","#162b40"],
    ["uk07","uk","uk_oxford","🇬🇧 كامبريدج — سكون الفجر والضباب","ضباب ناعم فوق ساحات الجامعة","fog","#0b1a20","#193640","#e5be70","#eff7fa","#e4efec","#f5f3ea","#94681c","#162b36"],
    ["uk08","uk","uk_london","🇬🇧 نهر التايمز — انعكاس أضواء الليل","تموّج المياه ولمعان المصابيح الذهبية","water","#061826","#11354f","#f0c270","#ecf6fc","#d7ebf5","#f4eee4","#9c6020","#122d40"],
    ["uk09","uk","uk_oxford","🇬🇧 اسكتلندا — الشفق فوق إدنبرة","شفق قطبي نادر يضيء الأبراج الحجرية","aurora","#061421","#102f4a","#34d399","#ebfaf5","#dceff0","#edf3fa","#059669","#102c38"],
    ["uk10","uk","uk_oxford","🇬🇧 الحدائق الملكية — ربيع الأزهار","بتلات ربيعية ناعمة وسماء صافية","blossom","#15131c","#2c263b","#f9a8d4","#f9f2fa","#f4eaf2","#edf4fa","#a84a65","#291d2e"],
    ["uk11","uk","uk_london","🇬🇧 لندن — الغسق البنفسجي فوق عين لندن","تدرج أرجواني ساحر قبل حلول الليل","clear","#150f24","#2e204d","#f5b971","#f6f0ff","#eae2f7","#f7eae2","#9333ea","#25183d"],
    ["uk12","uk","uk_oxford","🇬🇧 مكتبة ترينيتي — مطر ودفء القراءة","مطر خفيف خارج النوافذ ودفء زمردي","rain","#061c15","#103a2d","#dfc177","#ecf7f1","#dfefe7","#f1efe4","#966b1c","#132e23"],
    ["uk13","uk","uk_london","🇬🇧 سيتي أوف لندن — ليل تنفيذي صافٍ","نجوم وهلال فوق أفق المال والأعمال","clear","#070e1c","#132342","#eab308","#f0f4fc","#e2eaf6","#f4f6fa","#a16207","#142038"],
    ["uk14","uk","uk_oxford","🇬🇧 أكسفورد — شتاء الثلج الصامت","ندف ثلج بيضاء تكسو القبة الكلاسيكية","snow","#101724","#22314a","#e2e8f0","#f4f8fc","#eaeff6","#f8fafc","#2563eb","#19263b"],

    // 🇩🇪 GERMANY — GERMAN GOETHE (14 designs: 31–44)
    ["de01","de","de_castle","🇩🇪 قلعة نويشفانشتاين — ثلوج الألب","أجمل قلعة جبلية في ألمانيا تحت الثلج","snow","#0b1826","#1c3652","#bae6fd","#f0f9ff","#e2eff8","#f7fafc","#0369a1","#152b3b"],
    ["de02","de","de_berlin","🇩🇪 برلين — بوابة براندنبورغ ليلاً","إضاءة ذهبية مهيبة على الأعمدة الكلاسيكية","clear","#0d151c","#1d2f3d","#e8c067","#f0f5f8","#e2eaef","#f4f2eb","#8c651c","#182833"],
    ["de03","de","de_castle","🇩🇪 الغابة السوداء — ضباب الصنوبر","ضباب ألماني كثيف يتسلل بين القمم","fog","#071a15","#11382e","#86efac","#eafaf3","#dceee7","#eff6f3","#047857","#102e24"],
    ["de04","de","de_castle","🇩🇪 هايدلبرغ وبافاريا — خريف ذهبي","أوراق خريف حمراء وذهبية متطايرة","autumn","#1b120c","#382417","#f0a352","#faf0e6","#f5e9dc","#e8d3bc","#b45309","#301d13"],
    ["de05","de","de_berlin","🇩🇪 برلين — مطر على برج التلفزيون","مطر هادئ وانعكاس أضواء المدينة","rain","#0b141c","#192c3d","#7dd3fc","#ebf6fc","#dde8f0","#eff4f7","#0284c7","#152736"],
    ["de06","de","de_castle","🇩🇪 جبال الألب — عاصفة وبرق جبلي","برق أبيض يضيء القمم الشاهقة","storm","#090f1a","#192740","#93c5fd","#eef4ff","#d5e0ec","#e6edf5","#1d4ed8","#142238"],
    ["de07","de","de_berlin","🇩🇪 ميونخ — شروق الفجر الصافي","سماء صافية وهلال يغيب مع شمس الصباح","clear","#0b1829","#1b375c","#f4c97a","#f0f6ff","#dfecf9","#f8ece0","#b57422","#162847"],
    ["de08","de","de_castle","🇩🇪 بحيرة كونيغسي — انعكاس الجبال","تموّج المياه الزمرّدية أسفل الألب","water","#051d24","#0f3f4d","#67e8f9","#e9f9fc","#d6eef4","#f0f7f8","#0891b2","#102f38"],
    ["de09","de","de_berlin","🇩🇪 هامبورغ — الشفق الشمالي النادر","شفق أخضر سماوي فوق الأفق الألماني","aurora","#051422","#0f304d","#4ade80","#ebfff4","#daf2ec","#e8f1fa","#059669","#102d3b"],
    ["de10","de","de_castle","🇩🇪 وادي الراين — أزهار الربيع","بتلات بيضاء ووردية فوق القلاع","blossom","#16121b","#2f253b","#f9a8d4","#f9f0f7","#f5e9f0","#eef4fa","#be185d","#2d1c2e"],
    ["de11","de","de_berlin","🇩🇪 برلين — ثلوج الشتاء فوق البوابة","ثلج ناعم يغمر ساحة براندنبورغ","snow","#0f1722","#203147","#cbd5e1","#f2f7fc","#e8eff7","#f8fafc","#2563eb","#182638"],
    ["de12","de","de_castle","🇩🇪 نويشفانشتاين — ليلة النجوم والشُهب","ألف نجمة وشهاب فوق القلعة الخيالية","clear","#071024","#152a54","#f2c66d","#eef4ff","#e0ebf8","#f5f0e2","#a66f18","#142340"],
    ["de13","de","de_berlin","🇩🇪 فرانكفورت — سماء المطر والعمل","طابع ألماني عصري مريح للمذاكرة","rain","#0e1217","#202833","#e2b857","#f0f3f7","#e6ebf0","#f4f6f8","#996b14","#1b222b"],
    ["de14","de","de_castle","🇩🇪 بافاريا — غسق الشمس البرونزي","دفء مسائي ذهبي فوق الجبال","sand","#1c130d","#3b271a","#f0b467","#fbf1e6","#f6eadc","#ebd7bf","#a85a1c","#301e14"],

    // 🇫🇷 FRANCE — FRENCH DELF (14 designs: 45–58)
    ["fr01","fr","fr_paris","🇫🇷 باريس — برج إيفل وقوس النصر ليلاً","توهج باريس الذهبي فوق نهر السين","clear","#101529","#242f57","#f0c27b","#f1f3fa","#e0e8f5","#f6eae0","#9e5e32","#1d243b"],
    ["fr02","fr","fr_paris","🇫🇷 باريس — مطر شاعري على السين","قطرات مطر هادئة ومصابيح دافئة","rain","#0c1526","#1b2e50","#93c5fd","#eef5fc","#dce8f4","#eff3f8","#2563eb","#172640"],
    ["fr03","fr","fr_mont","🇫🇷 مونت سان ميشيل — ضباب الجزيرة","الدير البحري الأسطوري وسط الضباب","fog","#0b1b24","#18384a","#e5c17b","#edf7fa","#dcecf2","#f2f5f7","#8f651d","#152d3b"],
    ["fr04","fr","fr_paris","🇫🇷 باريس — خريف حدائق اللوكسمبورغ","أوراق كستناء ذهبية تتطاير ببطء","autumn","#1c1310","#3a251f","#f0a65b","#faf0e8","#f6eae0","#ebd6c4","#b45309","#301d17"],
    ["fr05","fr","fr_paris","🇫🇷 نهر السين — انعكاس هرم اللوفر","تموّج أضواء المساء على سطح النهر","water","#09172b","#163359","#f2c672","#eef5fc","#dceaf6","#f5ede3","#9e621c","#142a45"],
    ["fr06","fr","fr_paris","🇫🇷 باريس — ثلج شتوي ناعم على إيفل","ندف ثلج بيضاء فوق أفق باريس","snow","#0e1626","#203152","#dbeafe","#f2f7ff","#e6eef8","#f7f9fc","#1d4ed8","#182742"],
    ["fr07","fr","fr_paris","🇫🇷 باريس — أزهار الربيع حول نوتردام","بتلات وردية تتراقص في سماء باريس","blossom","#1a121c","#36243b","#f9a8d4","#fdf0f8","#f7eaf2","#f2eff8","#be185d","#301b33"],
    ["fr08","fr","fr_mont","🇫🇷 نورماندي — عاصفة المحيط والبرق","برق درامي فوق جزيرة مونت سان ميشيل","storm","#09101c","#18263d","#7dd3fc","#edf6ff","#d3dfe8","#e6eef5","#0369a1","#142436"],
    ["fr09","fr","fr_paris","🇫🇷 الشانزليزيه — شفق الغروب البنفسجي","تدرج أرجواني وذهبي ساحر","clear","#180f29","#362059","#f5b971","#f7f0ff","#eee4fa","#fae9e0","#9333ea","#291845"],
    ["fr10","fr","fr_mont","🇫🇷 الألب الفرنسية (شامونيه) — شفق وثلج","شفق سماوي نادر فوق الساحل والقمم","aurora","#061524","#103454","#34d399","#ebfaf5","#daf1f2","#ebf3fa","#059669","#102e3d"],
    ["fr11","fr","fr_paris","🇫🇷 مقهى السوربون — مطر ودفء ليلي","أجواء القراءة الفرنسية الكلاسيكية","rain","#141218","#292433","#e2bc72","#f6f3ee","#eae8ef","#f5f3ee","#946b24","#211e2b"],
    ["fr12","fr","fr_mont","🇫🇷 الريفييرا الفرنسية — صباح متوسطي","مياه زرقاء مشرقة وضوء دافئ","water","#061d33","#10406b","#7dd3fc","#edf8ff","#d7eefb","#f5f1e6","#0284c7","#102d47"],
    ["fr13","fr","fr_paris","🇫🇷 باريس — ضباب الفجر فوق السين","هدوء الفجر الأزرق قبل استيقاظ المدينة","fog","#0e1726","#1e314d","#e8c584","#f0f5fa","#e2ebf5","#f5f2eb","#9c6d22","#182840"],
    ["fr14","fr","fr_paris","🇫🇷 فرساي — الذهب الملكي الصافي","نجوم وشُهب فوق القصر والبرج","clear","#15120e","#2e261c","#f2c65e","#faf3e6","#f6efe2","#ece0ca","#a16a14","#292116"],

    // 🇮🇹 ITALY — ITALIAN CILS (14 designs: 59–72)
    ["it01","it","it_rome","🇮🇹 روما وبيزا — الكولوسيوم والبرج المائل","شمس روما الدافئة وليلة نجوم إيطالية","clear","#1f120e","#42251c","#f2b866","#fceddc","#f6e6d6","#e9cbb0","#a85223","#331a14"],
    ["it02","it","it_venice","🇮🇹 البندقية وفلورنسا — قبة الدومو والقناة","تلألؤ المياه الهادئة تحت قباب النهضة","water","#071c2b","#143c57","#f0c270","#edf6fa","#d6ebf5","#f5eadb","#9e6322","#143040"],
    ["it03","it","it_venice","🇮🇹 فلورنسا — غروب بونتي فيكيو الذهبي","نسيم توسكانا الدافئ وضوء كهرماني","sand","#21120c","#452618","#f5b056","#fdf1e2","#f8e8d4","#edd0ae","#b8541c","#361c11"],
    ["it04","it","it_rome","🇮🇹 روما — مطر صيفي فوق الكولوسيوم","أمطار خفيفة دافئة تلمّع الحجر الأثري","rain","#16141a","#2e2836","#eab870","#f7f2ec","#e8e6ec","#f2ede6","#9c6020","#26212e"],
    ["it05","it","it_venice","🇮🇹 البندقية — ضباب الصباح على القناة","ضباب ساحر يلفّ القباب والمياه","fog","#0b1c24","#193b4a","#e5c17d","#eef7fa","#dcecf0","#f2f4f2","#946522","#162f3b"],
    ["it06","it","it_rome","🇮🇹 توسكانا — خريف التلال الإيطالية","أوراق خريف دافئة فوق العمارة الرومانية","autumn","#1c120d","#3b251a","#ed9c4e","#fbf0e4","#f5e7d8","#ead3ba","#b45309","#301c13"],
    ["it07","it","it_venice","🇮🇹 ساحل أمالفي — أمواج المتوسط الزرقاء","زرقة البحر الإيطالي وشمس الصباح","water","#051c33","#0f4070","#7dd3fc","#eef8ff","#d6eefb","#f6f1e4","#0284c7","#0f2d47"],
    ["it08","it","it_rome","🇮🇹 ميلانو — عاصفة مسائية وبرق","برق سريع فوق القباب والأعمدة","storm","#0c111e","#1c2842","#93c5fd","#eef4ff","#d6e0ee","#e9eef5","#1d4ed8","#152138"],
    ["it09","it","it_venice","🇮🇹 دولوميت شمال إيطاليا — ثلوج القباب","تساقط ثلج ناعم فوق القباب العريقة","snow","#0d1826","#1e3552","#bae6fd","#f2f9ff","#e4eff8","#f7fafc","#0369a1","#162a40"],
    ["it10","it","it_rome","🇮🇹 صقلية — أزهار الليمون واللوز","بتلات ربيعية رقيقة ودفء متوسطي","blossom","#1a1216","#38242e","#f9a8d4","#fdf0f5","#f8eaef","#f5f0e8","#be185d","#331b24"],
    ["it11","it","it_venice","🇮🇹 فينيسيا — ليلة الشُهب والكرنفال","نجوم وشُهب متساقطة فوق القناة الكبرى","clear","#081426","#152e54","#f5c669","#eff6ff","#dfeBF7","#f5eee2","#a66b18","#142842"],
    ["it12","it","it_rome","🇮🇹 روما — الفجر الذهبي العتيق","أول ضوء صباحي فوق الأقواس الرومانية","clear","#1a1414","#382929","#f0c070","#faf3ec","#f5ece6","#f7f0e6","#a66524","#2e2020"],
    ["it13","it","it_venice","🇮🇹 بحيرة كومو — شفق الليل الأزرق","انعكاسات زرقاء هادئة وموجات ضوء","aurora","#061729","#103559","#38bdf8","#ecf8ff","#d8eef8","#edf4fc","#0284c7","#102b45"],
    ["it14","it","it_rome","🇮🇹 سيينا — المخمل الإيطالي الدافئ","فوانيس مسائية دافئة للقراءة الأدبية","clear","#1a0f12","#361e24","#e8b962","#faedf0","#f5e8ec","#ead6dc","#9e5c1c","#30151c"],

    // 🇷🇺 RUSSIA — RUSSIAN TORFL (14 designs: 73–86)
    ["ru01","ru","ru_moscow","🇷🇺 موسكو — كاتدرائية باسيل والثلج","القباب البصلية الأيقونية تحت ثلج شتوي","snow","#0b1426","#1e3259","#f0c873","#eef4fc","#dfe9f7","#f5f8fc","#8c651c","#17253d"],
    ["ru02","ru","ru_spb","🇷🇺 سانت بطرسبرغ — الليالي البيضاء","قصر الشتاء والبرج الذهبي فوق النهر","water","#0c1629","#1e345c","#e8c77b","#edf3fc","#e2ecf8","#f6f5ee","#8c6922","#17253d"],
    ["ru03","ru","ru_moscow","🇷🇺 شمال روسيا (مورمانسك) — الشفق القطبي","ستائر شفق أخضر وبنفسجي فوق الكرملين","aurora","#041421","#0d334f","#4ade80","#ebfff4","#d8f2ee","#e8f0fa","#059669","#0f2e3b"],
    ["ru04","ru","ru_moscow","🇷🇺 الساحة الحمراء — ليلة النجوم والذهب","نجوم صافية وفوانيس دافئة فوق الكرملين","clear","#190c10","#381822","#f2c462","#fcf0e8","#f6e9ea","#edd8da","#9f2b36","#30141a"],
    ["ru05","ru","ru_spb","🇷🇺 نهر النيفا — ضباب الشمال الصباحي","ضباب بارد وأنيق حول الأبراج الإمبراطورية","fog","#0e1822","#1f3347","#cbd5e1","#eff5fa","#e3ecf2","#f3f6f8","#475569","#1a2a38"],
    ["ru06","ru","ru_moscow","🇷🇺 موسكو — خريف غابات البتولا الذهبي","أوراق خريف ذهبية متساقطة بوقار روسي","autumn","#1c130e","#3b261b","#f0a956","#faf0e6","#f5e9dc","#e8d5bf","#b45309","#301e14"],
    ["ru07","ru","ru_spb","🇷🇺 بطرسبرغ — مطر خفيف على القصور","أجواء دوستويفسكي الأدبية تحت المطر","rain","#0d131d","#1d2a40","#d9b872","#eef3fa","#e2e8f2","#f2f4f8","#8c6922","#182336"],
    ["ru08","ru","ru_moscow","🇷🇺 سيبيريا — عاصفة ثلجية وبرق بعيد","دراما شتوية مهيبة فوق القباب","storm","#09101f","#182747","#7dd3fc","#eef6ff","#d6e2f0","#eaeff5","#1d4ed8","#14223b"],
    ["ru09","ru","ru_spb","🇷🇺 بحيرة بايكال — جليد نقي وثلج","زرقة جليدية كريستالية نقية للغاية","snow","#061829","#10385c","#7dd3fc","#ecf8ff","#daf0fa","#f4fafe","#0284c7","#0f2c45"],
    ["ru10","ru","ru_moscow","🇷🇺 موسكو — ربيع أزهار الكرز","بتلات ناعمة فوق القباب الملونة","blossom","#19111c","#34223b","#f9a8d4","#fdf0f8","#f6e8f2","#f0eef8","#be185d","#2f1a33"],
    ["ru11","ru","ru_spb","🇷🇺 قصر بيترهوف — انعكاس النوافير","تموّج ذهبي وزمرّدي هادئ","water","#061d1c","#10403d","#eab866","#ebfaf8","#d9f0ee","#f3f2e8","#9a6b1c","#10302e"],
    ["ru12","ru","ru_moscow","🇷🇺 ليلة تولستوي — سماء الشُهب الصافية","صفاء سماوي مخصص لقراءة الحرب والسلام","clear","#081124","#162b54","#f5c96e","#f0f5ff","#e2ebf7","#f5f0e2","#a66f18","#142340"],
    ["ru13","ru","ru_spb","🇷🇺 الإرميتاج — فجر الفضة والزمرد","تدرج زمردي ملكي رفيع المستوى","fog","#071c19","#113d37","#6ee7b7","#ecfaf6","#ddf2ee","#eff7f5","#047857","#10302b"],
    ["ru14","ru","ru_moscow","🇷🇺 الكرملين — غسق الشمس الكهرماني","توهج برونزي دافئ على القباب","sand","#1c120d","#3d261a","#f2b462","#fbf1e6","#f6eadc","#ebd5bc","#a85a1c","#301d14"],

    // 🇨🇳 CHINA — MANDARIN HSK (14 designs: 87–100)
    ["cn01","cn","cn_wall","🇨🇳 سور الصين العظيم — ضباب جبال غويلين","قمم صينية أسطورية يلفّها الضباب المنساب","fog","#091a1c","#153c40","#f0c470","#edf8f7","#daeef0","#f3f5ef","#94651c","#123033"],
    ["cn02","cn","cn_beijing","🇨🇳 بكين — معبد السماء والمدينة المحرّمة","قرمزي إمبراطوري وذهب صيني فاخر","clear","#1d0a0c","#3f161b","#f2c65e","#fcf0e3","#f6e7de","#ebd1c0","#b07615","#301214"],
    ["cn03","cn","cn_beijing","🇨🇳 هانغتشو — أزهار الخوخ والساكورا","بتلات وردية تتساقط حول المعبد العتيق","blossom","#191019","#362036","#f9a8d4","#fdf0f7","#f7e8f0","#eef4f7","#be185d","#301a2e"],
    ["cn04","cn","cn_wall","🇨🇳 غويلين — مطر هادئ على النهر والجبال","قطرات مطر شاعرية كلوحة حبر صينية","rain","#0a191f","#173845","#7dd3fc","#ebf7fa","#dcecf0","#f0f5f7","#0284c7","#132c36"],
    ["cn05","cn","cn_wall","🇨🇳 سور الصين — ثلوج الشتاء البيضاء","السور العظيم مغطّى بثلج هادئ متساقط","snow","#0e1722","#20344c","#e2e8f0","#f2f7fc","#e8eff6","#f8fafc","#2563eb","#18283b"],
    ["cn06","cn","cn_beijing","🇨🇳 بكين — خريف أوراق الجنكة الذهبية","أوراق صفراء وذهبية تزين المعبد","autumn","#1c130b","#3b2816","#f5b84e","#fdf3e4","#f7ecda","#ebd7b4","#b45309","#302010"],
    ["cn07","cn","cn_wall","🇨🇳 نهر لي — انعكاس الجبال والقمر","تموّج مائي هادئ تحت ضوء الهلال","water","#051b24","#0f3d4f","#f0c470","#ecf7fa","#d7eef4","#f4f1e6","#9a621c","#102f3b"],
    ["cn08","cn","cn_beijing","🇨🇳 شنغهاي — عاصفة وبرق فوق السقف العتيق","برق مضيء يبرز خطوط العمارة الصينية","storm","#0a101d","#1a2742","#93c5fd","#eef5ff","#d6e1ee","#e9eef5","#1d4ed8","#15233b"],
    ["cn09","cn","cn_wall","🇨🇳 جبال التبت — الشفق والنجوم العالية","سماء عالية صافية وشفق مضيء","aurora","#061224","#112e54","#34d399","#ecfaf5","#daf0f2","#ebf2fa","#059669","#102b3d"],
    ["cn10","cn","cn_beijing","🇨🇳 حبر الزن الصيني — سكون أبيض وأسود","بساطة لوحات الحبر الكلاسيكية الصافية","fog","#121414","#262b2b","#d9c29c","#f5f5f2","#eff1ef","#e6e8e4","#6b5735","#1f2424"],
    ["cn11","cn","cn_wall","🇨🇳 طريق الحرير — رمال الغرب الذهبية","نسيم صحراوي دافئ عند أطراف السور","sand","#1d130b","#3d2716","#f5bc5e","#fdf2e2","#f6e8d4","#ebd4b2","#a85c16","#301f11"],
    ["cn12","cn","cn_beijing","🇨🇳 مهرجان الفوانيس — وهج ليلي ذهبي","سماء نجوم وفوانيس مضيئة فوق المعبد","clear","#180e12","#361c24","#fbbf24","#fcf2e6","#f7ece4","#eedbd0","#b45309","#2e171c"],
    ["cn13","cn","cn_wall","🇨🇳 غابة الخيزران — مطر زمرّدي ناعم","أخضر خيزراني مريح ومطر خفيف","rain","#061c14","#103b2b","#6ee7b7","#eafaf3","#dcf2e8","#eff8f4","#047857","#102e23"],
    ["cn14","cn","cn_beijing","🇨🇳 بكين — شروق الفجر الذهبي الهادئ","شمس صباحية دافئة على أسقف القصر","clear","#14121e","#2d2842","#f5c469","#f9f4eb","#f5ece8","#f9efe0","#a86418","#241e33"]
  ];

  const DESIGNS_100 = RAW_100.map(([id, cat, arch, name, sub, weather, nBg, nSky, nAcc, nInk, dBg, dSky, dAcc, dInk]) => ({
    id, cat, arch, name, sub, weather,
    night: { bg: nBg, sky2: nSky, rail: `linear-gradient(170deg,${nBg}ee,${nSky}e6)`, accent: nAcc, ink: nInk, card: `${nBg}b8` },
    day:   { bg: dBg, sky2: dSky, rail: `linear-gradient(170deg,${nSky}f0,${nBg}eb)`, accent: dAcc, ink: dInk, card: "rgba(255,253,248,0.75)" }
  }));

  const COUNTRY_DEFAULT = { sa: "sa01", en: "uk01", uk: "uk01", de: "de01", fr: "fr01", it: "it01", ru: "ru01", zh: "cn01", cn: "cn01" };

  let st = (() => {
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign({ activeId: "uk01", mode: "night", weatherOverride: "auto", autoLangSync: true, enabled: true }, p);
    } catch (_) {
      return { activeId: "uk01", mode: "night", weatherOverride: "auto", autoLangSync: true, enabled: true };
    }
  })();

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function getDesign(id) { return DESIGNS_100.find((d) => d.id === id) || DESIGNS_100[0]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }

  // ===================== LIVING CLIMATE & NATURE CANVAS ENGINE (ZERO BIRDS!) =====================
  const TAU = Math.PI * 2;

  function createStarField(count, seed) {
    const out = [];
    let x = seed || 1337;
    const rnd = () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; };
    for (let i = 0; i < count; i++) {
      out.push({ x: rnd(), y: rnd() * 0.62, size: 0.7 + rnd() * 1.45, speed: 0.65 + rnd() * 1.85, phase: rnd() * TAU, bright: rnd() > 0.83 });
    }
    return out;
  }

  function buildArchSvgHtml(design, isDay) {
    const lm = LANDMARKS[design.arch] || LANDMARKS.uk_london;
    const cBack  = isDay ? design.day.ink : design.night.sky2;
    const cMid   = isDay ? design.day.ink : design.night.bg;
    const cFront = isDay ? design.day.ink : "#010d14";
    return `
      <svg class="taiz-arch-svg" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" style="color:${cMid};" aria-hidden="true">
        <path d="${lm.back}"  fill="${cBack}"  opacity="${isDay ? "0.14" : "0.52"}" />
        <path d="${lm.mid}"   fill="${cMid}"   opacity="${isDay ? "0.26" : "0.88"}" />
        ${lm.extra || ""}
        <path d="${lm.front}" fill="${cFront}" opacity="${isDay ? "0.34" : "0.96"}" />
      </svg>
    `;
  }

  function buildLampsHtml(design) {
    const lm = LANDMARKS[design.arch] || LANDMARKS.uk_london;
    return (lm.lamps || []).map(([lx, ly], idx) => {
      const sz = 24 + (idx % 4) * 13;
      const spd = (2.6 + (idx % 5) * 0.7).toFixed(2);
      const ph = ((idx * 0.63) % 3).toFixed(2);
      return `<b style="left:${lx}%;top:${ly}%;--diameter:${sz}px;--speed:${spd}s;--phase:-${ph}s;"></b>`;
    }).join("");
  }

  function drawClimateSkyFrame(ctx, w, h, t, mix, design, weatherKey, stars, meteorState, miniMoon) {
    const wx = (weatherKey && weatherKey !== "auto") ? weatherKey : (design.weather || "clear");
    ctx.clearRect(0, 0, w, h);

    // 1. Night Sky Gradient
    const gN = ctx.createLinearGradient(0, 0, 0, h);
    gN.addColorStop(0, design.night.bg);
    gN.addColorStop(0.62, design.night.sky2);
    gN.addColorStop(1, design.night.bg);
    ctx.globalAlpha = 1;
    ctx.fillStyle = gN;
    ctx.fillRect(0, 0, w, h);

    // 2. Day Sky Gradient + Warm Sunlight Rays (NO BIRDS!)
    if (mix > 0.005) {
      const gD = ctx.createLinearGradient(0, 0, 0, h);
      gD.addColorStop(0, design.day.bg);
      gD.addColorStop(0.58, design.day.sky2);
      gD.addColorStop(1, design.day.bg);
      ctx.globalAlpha = mix;
      ctx.fillStyle = gD;
      ctx.fillRect(0, 0, w, h);

      // Soft glowing sun & atmospheric light shafts
      const sunX = w * 0.2, sunY = h * 0.2;
      const sg = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, w * 0.44);
      sg.addColorStop(0, "rgba(255,250,226,0.78)");
      sg.addColorStop(0.35, "rgba(255,224,168,0.28)");
      sg.addColorStop(1, "transparent");
      ctx.globalAlpha = mix * (wx === "storm" ? 0.3 : 0.92);
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);

      // Gentle drifting soft clouds in daylight
      ctx.save();
      for (let c = 0; c < 4; c++) {
        const cx = ((t * (5 + c * 2) + c * (w * 0.31)) % (w + 260)) - 130;
        const cy = h * (0.14 + c * 0.085);
        const cr = Math.max(48, w * (0.09 + c * 0.02));
        const cg = ctx.createRadialGradient(cx, cy, cr * 0.1, cx, cy, cr);
        cg.addColorStop(0, wx === "storm" ? "rgba(100,116,139,0.34)" : "rgba(255,255,255,0.48)");
        cg.addColorStop(1, "transparent");
        ctx.globalAlpha = mix * 0.85;
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.ellipse(cx, cy, cr * 1.6, cr * 0.48, 0, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }

    // 3. Night Stars + Diamond Sparkles + Shooting Meteors
    if (mix < 0.98 && wx !== "storm") {
      ctx.save();
      ctx.fillStyle = "#ffedca";
      const starDim = wx === "fog" ? 0.45 : (wx === "rain" ? 0.55 : 1);
      for (const s of stars) {
        const sx = s.x * w, sy = s.y * h;
        const glow = 0.5 + Math.sin(t * s.speed + s.phase) * 0.42;
        ctx.globalAlpha = (1 - mix) * glow * starDim;
        ctx.beginPath(); ctx.arc(sx, sy, s.size, 0, TAU); ctx.fill();
        if (s.bright) {
          const rad = 2.4 + glow * 5;
          ctx.beginPath();
          ctx.moveTo(sx, sy - rad);
          ctx.quadraticCurveTo(sx + 0.45, sy - 0.5, sx + rad * 0.72, sy);
          ctx.quadraticCurveTo(sx + 0.45, sy + 0.5, sx, sy + rad);
          ctx.quadraticCurveTo(sx - 0.45, sy + 0.5, sx - rad * 0.72, sy);
          ctx.quadraticCurveTo(sx - 0.45, sy - 0.5, sx, sy - rad);
          ctx.fill();
        }
      }
      if (meteorState && (wx === "clear" || wx === "sand" || wx === "aurora" || wx === "water")) {
        const el = (t - meteorState.start) / 1.55;
        if (el > 1) {
          meteorState.x = 0.28 + Math.random() * 0.66;
          meteorState.y = 0.05 + Math.random() * 0.14;
          meteorState.start = t + 4.5 + Math.random() * 7;
        } else if (el >= 0) {
          const len = Math.min(w * 0.32, 280);
          const mx = meteorState.x * w - el * len;
          const my = meteorState.y * h + el * len * 0.42;
          const tx = mx + len * 0.34, ty = my - len * 0.146;
          const tr = ctx.createLinearGradient(mx, my, tx, ty);
          tr.addColorStop(0, "#fff2c0");
          tr.addColorStop(1, "rgba(255,237,204,0)");
          ctx.globalAlpha = Math.sin(el * Math.PI) * 0.9 * (1 - mix);
          ctx.strokeStyle = tr; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.beginPath(); ctx.arc(mx, my, 1.5, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();
    }

    // 4. LIVING CLIMATE & NATURE PHENOMENA
    ctx.save();
    if (wx === "aurora") {
      for (let r = 0; r < 2; r++) {
        ctx.globalAlpha = (1 - mix * 0.65) * (r === 0 ? 0.34 : 0.22);
        const ag = ctx.createLinearGradient(0, h * 0.08, w, h * 0.56);
        ag.addColorStop(0, "transparent");
        ag.addColorStop(0.28, r === 0 ? "#34d399" : "#a78bfa");
        ag.addColorStop(0.65, r === 0 ? "#38bdf8" : "#2dd4bf");
        ag.addColorStop(1, "transparent");
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.moveTo(0, h * (0.34 + r * 0.08));
        for (let px = 0; px <= w; px += 20) {
          ctx.lineTo(px, h * (0.2 + r * 0.09) + Math.sin(px * 0.007 + t * (0.8 + r * 0.3) + r) * (h * 0.08));
        }
        ctx.lineTo(w, h * 0.58);
        ctx.lineTo(0, h * 0.58);
        ctx.closePath();
        ctx.fill();
      }
    } else if (wx === "rain" || wx === "storm") {
      const count = wx === "storm" ? 54 : 34;
      const speed = wx === "storm" ? 310 : 210;
      ctx.strokeStyle = mix > 0.5 ? "rgba(38,90,126,0.34)" : "rgba(186,230,253,0.36)";
      ctx.lineWidth = wx === "storm" ? 1.25 : 1;
      for (let i = 0; i < count; i++) {
        const rx = ((i * 39 + t * (wx === "storm" ? 55 : 28)) % (w + 40)) - 20;
        const ry = ((i * 53 + t * (speed + (i % 5) * 28)) % (h + 20)) - 10;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - (wx === "storm" ? 6 : 3.5), ry + (wx === "storm" ? 18 : 13));
        ctx.stroke();
      }
      // Periodic soft distant lightning flash in storm mode
      if (wx === "storm") {
        const flashPhase = (t * 0.22) % 1;
        if (flashPhase > 0.94 && flashPhase < 0.975) {
          const fl = Math.sin(((flashPhase - 0.94) / 0.035) * Math.PI);
          ctx.fillStyle = "rgba(224,242,254,0.28)";
          ctx.globalAlpha = fl;
          ctx.fillRect(0, 0, w, h);
        }
      }
    } else if (wx === "snow") {
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 42; i++) {
        const depth = (i % 3) + 1;
        const sx = ((i * 0.067 * w + Math.sin(t * (0.5 + depth * 0.2) + i) * 24 + t * 8 * depth) % (w + 20) + w) % w;
        const sy = ((t * (16 + depth * 12) + i * 29) % (h + 10));
        ctx.globalAlpha = 0.32 + depth * 0.2;
        ctx.beginPath(); ctx.arc(sx, sy, 0.9 + depth * 0.85, 0, TAU); ctx.fill();
      }
    } else if (wx === "fog") {
      for (let b = 0; b < 5; b++) {
        const fx = ((t * (9 + b * 3) + b * (w * 0.28)) % (w + 340)) - 170;
        const fy = h * (0.45 + b * 0.09);
        const rad = Math.max(95, w * 0.22);
        const fg = ctx.createRadialGradient(fx, fy, 10, fx, fy, rad);
        fg.addColorStop(0, mix > 0.5 ? "rgba(255,255,255,0.52)" : "rgba(203,225,235,0.22)");
        fg.addColorStop(1, "transparent");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.ellipse(fx, fy, rad * 1.9, rad * 0.42, 0, 0, TAU); ctx.fill();
      }
    } else if (wx === "autumn" || wx === "blossom") {
      const palette = wx === "autumn"
        ? ["#f59e0b", "#ea580c", "#dc2626", "#fbbf24"]
        : ["#fbcfe8", "#f9a8d4", "#fdf2f8", "#f472b6"];
      for (let i = 0; i < 26; i++) {
        const px = ((i * 0.071 * w + t * (16 + (i % 4) * 5) + Math.sin(t + i) * 22) % (w + 30) + w) % w;
        const py = ((t * (18 + (i % 5) * 6) + i * 34) % (h + 20));
        ctx.fillStyle = palette[i % palette.length];
        ctx.globalAlpha = 0.72;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * (1.2 + (i % 3) * 0.4) + i);
        ctx.beginPath();
        ctx.ellipse(0, 0, wx === "autumn" ? 5 : 4, wx === "autumn" ? 2.5 : 2.2, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    } else if (wx === "sand") {
      // Drifting golden desert shimmer motes & warm breeze ribbons
      ctx.fillStyle = mix > 0.5 ? "rgba(217,119,6,0.32)" : "rgba(245,190,99,0.36)";
      for (let i = 0; i < 32; i++) {
        const sx = ((t * (28 + (i % 4) * 12) + i * 47) % (w + 20));
        const sy = h * (0.48 + ((i * 0.037) % 0.46)) + Math.sin(t * 1.2 + i) * 8;
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 2 + i);
        ctx.beginPath(); ctx.arc(sx, sy, 1.3 + (i % 2) * 0.7, 0, TAU); ctx.fill();
      }
    } else if (wx === "water") {
      ctx.strokeStyle = mix > 0.5 ? "rgba(255,255,255,0.52)" : "rgba(240,194,112,0.34)";
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        for (let px = 0; px <= w; px += 18) {
          const py = h * (0.78 + k * 0.052) + Math.sin(px * 0.018 + t * (1.1 + k * 0.25) + k) * 3.8;
          if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
    ctx.restore();

    if (miniMoon && mix < 0.95) {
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

  // ===================== LIVE FULL-BLEED LANDMARK STAGE ON MAIN PLATFORM =====================
  let stageEl = null;
  let bgCanvas = null;
  let bgCtx = null;
  let bgStars = createStarField(95, 2027);
  let bgMeteor = { x: 0.78, y: 0.08, start: 1.8 };
  let bgMix = st.mode === "day" ? 1 : 0;
  let bgClock = 0, bgLast = 0, bgRaf = 0;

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
          drawClimateSkyFrame(bgCtx, window.innerWidth, window.innerHeight, bgClock, bgMix, getDesign(st.activeId), st.weatherOverride, bgStars, bgMeteor, false);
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
    const curWx = st.weatherOverride === "auto" ? d.weather : st.weatherOverride;
    const wxLabel = (WEATHER_MODES.find((w) => w.id === curWx) || WEATHER_MODES[0]).label;
    strip.innerHTML = `
      <div class="tps-left">
        <span class="tps-wordmark">مَدار</span>
        <div class="tps-meta">
          <strong>${esc(d.name)}</strong>
          <small>${isDay ? "☀️ نهاري" : "🌙 ليلي"} • ${esc(wxLabel)} • ${esc(d.sub)}</small>
        </div>
      </div>
      <div class="tps-actions">
        <button type="button" class="tps-btn" onclick="QATMO.cycleWeather()" title="تغيير المناخ والطبيعة لحظياً (مطر، ثلج، ضباب، برق، خريف، أزهار، شفق)">${esc(wxLabel)} ↻</button>
        <button type="button" class="tps-btn tps-primary" onclick="QATMO.toggleDayNight()">${isDay ? "🌙 ليلي" : "☀️ نهاري"}</button>
        <button type="button" class="tps-btn" onclick="QATMO.openStudio()">🌍 معالم الدول (100 تصميم)</button>
        <button type="button" class="tps-btn" onclick="QATMO.openFullscreenPreview('${d.id}')" title="مشاهدة المعلم والمناخ بملء الشاشة">👁️ عرض كامل</button>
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
      fab.title = isDay ? "عرض المعلم ليلاً" : "عرض المعلم نهاراً";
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
    btn.title = "التبديل السينمائي ليلي ⇄ نهاري";
    btn.onclick = () => toggleDayNight();
    document.body.appendChild(btn);
  }

  function toggleDayNight(forceMode) {
    st.mode = forceMode || (st.mode === "day" ? "night" : "day");
    st.enabled = true;
    save();
    applyDesignToPlatform();
  }

  // ===================== FULL-SCREEN LANDMARK & CLIMATE PREVIEW THEATER =====================
  let previewRaf = 0;
  let previewMode = "night";
  let previewWeather = "auto";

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
    previewWeather = "auto";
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
          ${previewMode === "day" ? "🌙 ليلي" : "☀️ نهاري"}
        </button>
        <button type="button" id="taizPrevWxBtn" class="taiz-prev-close" onclick="QATMO.cycleFullPreviewWeather('${d.id}')">🌦️ غيّر الطقس</button>
        <button type="button" class="atmo-apply-hero" onclick="QATMO.applyFromFullPreview('${d.id}')">✨ اعتمد هذا التصميم على مَدار</button>
        <button type="button" class="taiz-prev-close" onclick="QATMO.closeFullscreenPreview()">✕ عودة</button>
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
        drawClimateSkyFrame(ctx, window.innerWidth, window.innerHeight, clk, pMix, d, previewWeather, pStars, pMeteor, false);
      }
      previewRaf = requestAnimationFrame(loop);
    };
    previewRaf = requestAnimationFrame(loop);
  }

  // ===================== INTERACTIVE 100-DESIGN COUNTRY LANDMARKS STUDIO =====================
  let studioCat = "all";
  let studioQuery = "";
  let studioPreviewMode = st.mode;
  let studioWeatherFilter = "auto";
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
    if (cnt) cnt.textContent = `${list.length} / 100 معلم ومناخ تفاعلي حيّ`;

    const isDay = studioPreviewMode === "day";
    grid.innerHTML = list.map((d) => {
      const num = DESIGNS_100.indexOf(d) + 1;
      const isAct = st.enabled && st.activeId === d.id;
      const pal = isDay ? d.day : d.night;
      const wx = studioWeatherFilter === "auto" ? d.weather : studioWeatherFilter;
      const wxMeta = WEATHER_MODES.find((w) => w.id === wx) || WEATHER_MODES[0];
      return `
        <div class="atmo-card ${isAct ? "is-active" : ""}" data-design-id="${d.id}">
          <div class="atmo-stage ${isDay ? "is-day" : ""}" style="background:${pal.bg};" onclick="QATMO.openFullscreenPreview('${d.id}')" title="اضغط للمعاينة بملء الشاشة">
            <canvas class="atmo-mini-canvas" data-did="${d.id}" width="320" height="162"></canvas>
            <div class="atmo-stage-arch">${buildArchSvgHtml(d, isDay)}</div>
            <div class="taiz-lamps atmo-mini-lamps">${buildLampsHtml(d)}</div>
            <span class="atmo-num">#${num}</span>
            <span class="atmo-fx-tag">${esc(wxMeta.label)}</span>
            <div class="atmo-mini-ui" style="color:${pal.ink};">
              <div class="atmo-mini-title">مَدار</div>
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
        cv, ctx: cv.getContext("2d"), design: d,
        stars: createStarField(30, 100 + i * 37),
        meteor: { x: 0.72, y: 0.1, start: 1 + (i % 5) },
        mix: studioPreviewMode === "day" ? 1 : 0
      };
      studioCardAnims.push(item);
      io.observe(cv);
      drawClimateSkyFrame(item.ctx, cv.width, cv.height, 1.4 + i * 0.3, item.mix, item.design, studioWeatherFilter, item.stars, item.meteor, true);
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
          drawClimateSkyFrame(it.ctx, it.cv.width, it.cv.height, clk, it.mix, it.design, studioWeatherFilter, it.stars, it.meteor, true);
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
          <div style="font-size:0.72rem;color:#f0bf71;font-weight:800;letter-spacing:0.06em;">7 NATIONS • ICONIC LANDMARKS × LIVING CLIMATE &amp; NATURE • 100 DESIGNS</div>
          <h2 style="margin:2px 0 0;font-size:1.18rem;">🌍 استوديو معالم دول اللغات الـ 7 وتغيّرات المناخ والطبيعة (100 تصميم حيّ)</h2>
        </div>
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
          <button type="button" id="atmoPrevModeBtn" class="atmo-mode-toggle" onclick="QATMO.toggleStudioPreviewMode()">
            ${studioPreviewMode === "day" ? "☀️ معاينة النهار (بدّل لليل 🌙)" : "🌙 معاينة الليل (بدّل للنهار ☀️)"}
          </button>
          <button type="button" id="atmoAutoLangBtn" class="mini" style="padding:6px 11px;border-radius:99px;background:${st.autoLangSync ? "rgba(16,185,129,0.28)" : "rgba(255,255,255,0.1)"};color:#fff;border:1px solid rgba(52,211,153,0.5);font-weight:800;" onclick="QATMO.toggleAutoLangSync()">
            ${st.autoLangSync ? "🔄 تغيير المعلم تلقائياً مع لغتك: مفعّل" : "🔄 تغيير المعلم تلقائياً: مغلق"}
          </button>
          ${isStandalone
            ? `<a href="./index.html?v=86" class="mini" style="text-decoration:none;padding:7px 13px;border-radius:10px;background:rgba(255,255,255,0.1);color:#fff;font-weight:800;">↩️ فتح منصة مَدار</a>`
            : `<a href="studio_100_taiz.html?v=86" target="_blank" rel="noopener" class="mini" style="text-decoration:none;padding:6px 11px;border-radius:10px;background:rgba(255,255,255,0.1);color:#fde68a;font-weight:800;">↗️ صفحة مستقلة</a>
               <button type="button" class="mini" onclick="QATMO.closeStudio()">✕ إغلاق</button>`}
        </div>
      </div>
      <div class="atmo-studio-bar">
        <input type="search" class="atmo-search" placeholder="🔍 ابحث باسم الدولة أو المعلم أو الطقس (العُلا، الرياض، بيغ بن، أكسفورد، نويشفانشتاين، إيفل، الكولوسيوم، البندقية، الكرملين، سور الصين، ثلج، مطر، برق...)" value="${esc(studioQuery)}" oninput="QATMO.setQuery(this.value)" />
        <span id="atmoStudioCount" style="font-size:0.78rem;font-weight:800;color:#f0bf71;">100 / 100 معلم ومناخ تفاعلي</span>
      </div>
      <div class="atmo-cats">
        ${CATEGORIES.map((c) => `<button type="button" class="atmo-cat-btn ${studioCat === c.id ? "is-on" : ""}" onclick="QATMO.setCat('${c.id}')">${c.ar}</button>`).join("")}
      </div>
      <div class="atmo-cats" style="opacity:0.95;">
        ${WEATHER_MODES.map((w) => `<button type="button" class="atmo-cat-btn atmo-wx-btn ${studioWeatherFilter === w.id ? "is-on" : ""}" onclick="QATMO.setStudioWeather('${w.id}')">${w.label}</button>`).join("")}
      </div>
      <div id="atmoStudioScroll" class="atmo-studio-scroll">
        <div id="atmoStudioGrid" class="atmo-studio-grid"></div>
      </div>
    `;
  }

  function openStudio() {
    closeStudio();
    studioPreviewMode = st.mode;
    studioWeatherFilter = "auto";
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

  // Auto-switch country landmark smoothly when user switches languages or enters University Eclipse!
  function syncToLanguage(langCode) {
    if (!st.autoLangSync || window.__MADAR_STANDALONE_STUDIO__) return;
    const key = String(langCode || "").split("-")[0].toLowerCase();
    const targetId = COUNTRY_DEFAULT[key];
    if (!targetId || st.activeId === targetId) return;
    st.activeId = targetId;
    save();
    applyDesignToPlatform();
  }

  window.QATMO = {
    DESIGNS_100,
    openStudio,
    closeStudio,
    mountStandaloneStudio,
    openFullscreenPreview,
    closeFullscreenPreview,
    syncToLanguage,
    toggleDayNight,
    cycleWeather() {
      const idx = WEATHER_MODES.findIndex((w) => w.id === st.weatherOverride);
      st.weatherOverride = WEATHER_MODES[(idx + 1) % WEATHER_MODES.length].id;
      save();
      renderPortalStrip();
      const lbl = WEATHER_MODES.find((w) => w.id === st.weatherOverride).label;
      if (typeof window.showToast === "function") window.showToast(`🌦️ تم تغيير المناخ الحيّ إلى: ${lbl}`, "ok");
    },
    toggleAutoLangSync() {
      st.autoLangSync = !st.autoLangSync;
      save();
      const btn = document.getElementById("atmoAutoLangBtn");
      if (btn) btn.textContent = st.autoLangSync ? "🔄 تغيير المعلم تلقائياً مع لغتك: مفعّل" : "🔄 تغيير المعلم تلقائياً: مغلق";
    },
    setStudioWeather(wx) {
      studioWeatherFilter = wx;
      document.querySelectorAll(".atmo-wx-btn").forEach((b, i) => b.classList.toggle("is-on", WEATHER_MODES[i].id === wx));
      renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
    },
    toggleFullPreviewMode(id) {
      previewMode = previewMode === "day" ? "night" : "day";
      const ov = document.getElementById("madarTaizFullPreview");
      const btn = document.getElementById("taizPrevModeBtn");
      const arch = document.getElementById("taizPrevArch");
      const d = getDesign(id);
      if (ov) ov.classList.toggle("is-day", previewMode === "day");
      if (btn) btn.textContent = previewMode === "day" ? "🌙 ليلي" : "☀️ نهاري";
      if (arch) arch.innerHTML = buildArchSvgHtml(d, previewMode === "day");
    },
    cycleFullPreviewWeather(id) {
      const idx = WEATHER_MODES.findIndex((w) => w.id === previewWeather);
      previewWeather = WEATHER_MODES[(idx + 1) % WEATHER_MODES.length].id;
      const btn = document.getElementById("taizPrevWxBtn");
      if (btn) btn.textContent = WEATHER_MODES.find((w) => w.id === previewWeather).label + " ↻";
    },
    applyFromFullPreview(id) {
      st.activeId = id;
      st.mode = previewMode;
      st.weatherOverride = previewWeather;
      st.enabled = true;
      save();
      if (!window.__MADAR_STANDALONE_STUDIO__) {
        applyDesignToPlatform();
        closeFullscreenPreview();
        closeStudio();
        if (typeof window.showToast === "function") window.showToast(`🌍 تم اعتماد «${getDesign(id).name}» بنجاح!`, "ok");
      } else {
        window.location.href = "./index.html?v=86";
      }
    },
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
      document.querySelectorAll(".atmo-cat-btn:not(.atmo-wx-btn)").forEach((b, i) => b.classList.toggle("is-on", CATEGORIES[i] && CATEGORIES[i].id === c));
      renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
    },
    setQuery(q) {
      studioQuery = q || "";
      renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
    },
    applyDesign(id) {
      st.activeId = id;
      st.mode = studioPreviewMode;
      st.weatherOverride = studioWeatherFilter;
      st.enabled = true;
      save();
      if (!window.__MADAR_STANDALONE_STUDIO__) {
        applyDesignToPlatform();
        renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
        if (typeof window.showToast === "function") window.showToast(`🌍 تم اعتماد «${getDesign(id).name}» على المنصة بالكامل!`, "ok");
      } else {
        renderStudioGrid("atmoStudioGrid", "atmoStudioScroll");
        alert(`✅ تم اعتماد «${getDesign(id).name}» لمنصة مَدار! سأفتح المنصة الآن.`);
        window.location.href = "./index.html?v=86";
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
