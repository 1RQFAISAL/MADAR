/* MADAR v88 — 100 Anti-Clutter Website Architecture & Layout Designs Engine (Structural Layouts + Visual Systems) */
(function () {
  "use strict";

  const STORE_KEY = "madar_layout_design_v88";

  // 10 Structural Families (each physically reshapes navigation, header, spacing, density & visual calm!)
  const FAMILIES = [
    { id: "all",     ar: "الكل (100 تصميم جديد)",       nav: "all" },
    { id: "apple",   ar: "🍎 Apple & Things الهدوء الفائق (10)",  nav: "topnav" },
    { id: "linear",  ar: "⚡ Linear & Raycast الشريط النحيف (10)", nav: "iconrail" },
    { id: "notion",  ar: "📓 Notion & Craft صفحة مركّزة (10)",    nav: "ghost" },
    { id: "folio",   ar: "📖 Kindle & Folio قراءة نقية (10)",     nav: "minimal" },
    { id: "bento",   ar: "🧩 Bento Grid شبكي أنيق (10)",          nav: "topnav" },
    { id: "topnav",  ar: "🧭 قائمة علوية بلا شريط جانبي (10)",    nav: "topnav" },
    { id: "dock",    ar: "📱 iPadOS & Vision شريط سفلي عائم (10)", nav: "dock" },
    { id: "swiss",   ar: "🏛️ سويسري / Dieter Rams هندسي (10)",   nav: "iconrail" },
    { id: "zen",     ar: "🪷 Zen ياباني بمساحات بيضاء (10)",      nav: "minimal" },
    { id: "madar",   ar: "👑 إصدارات مَدار الخالصة (10)",          nav: "hybrid" }
  ];

  // Structural archetypes:
  // "topnav"   -> Zero sidebar! Sleek single horizontal pill nav at top + airy centered content
  // "iconrail" -> Ultra-slim 64px icon-only rail (expands smoothly on hover) + clean razor canvas
  // "dock"     -> Zero sidebar, zero top bloat! Floating glass macOS/iPadOS bottom dock only
  // "ghost"    -> Centered 900px Notion-style pure reading column + slide-over ghost menu button
  // "minimal"  -> Pure Folio/Zen ultra-minimal bar (Brand + 4 tabs + Focus) with maximum whitespace
  // "hybrid"   -> Slim refined sidebar (210px) + stripped top header + zero redundant banners

  // 100 Distinct Website Designs (id, family, navMode, name, tagline, bg, surface, ink, muted, accent, border, radius, maxW, dark)
  const RAW_LAYOUTS = [
    // 1–10: APPLE & THINGS 3 ULTRA-CALM
    ["L01","apple","topnav","Apple Pure White — هدوء آبل المطلق","شريط علوي شفاف رشيق • صفر قوائم جانبية • فراغ بصري مريح","#f5f5f7","#ffffff","#1d1d1f","#6e6e73","#0071e3","rgba(0,0,0,0.08)",20,1040,0],
    ["L02","apple","dock","Things 3 Sanctuary — صفاء المهام","شريط سفلي عائم + بطاقات بلا حدود مزعجة + وضوح تام","#fafbfc","#ffffff","#1c2430","#6b778c","#2b7de9","rgba(28,36,48,0.07)",18,980,0],
    ["L03","apple","topnav","Apple Midnight Pro — أناقة الليل الهادئ","داكن فحمي ناعم مع لمسة زرقاء-فضية بلا أي ازدحام","#0b0c0f","#15171c","#f5f5f7","#8e8e93","#0a84ff","rgba(255,255,255,0.09)",20,1040,1],
    ["L04","apple","ghost","Apple Notes Ivory — دفتر ملاحظات عاجي","عمود مركزي مريح للقراءة والمذاكرة بدون أي تشتيت","#fbf9f5","#ffffff","#22201c","#787268","#c98a1a","rgba(34,32,28,0.08)",18,900,0],
    ["L05","apple","iconrail","macOS Sequoia Frosted — شريط أيقونات زجاجي","شريط أيقونات 64px جانبي + مساحة عمل واسعة 94%","#eff2f6","rgba(255,255,255,0.88)","#161a20","#667080","#0f6cbd","rgba(22,26,32,0.08)",22,1120,0],
    ["L06","apple","topnav","Apple Titanium Slate — رمادي تيتانيوم","وقار تيتانيوم احترافي مناسب لجامعة الطاقة و C1","#14161a","#1d2026","#f2f4f8","#9aa1ae","#e2b857","rgba(255,255,255,0.1)",18,1060,1],
    ["L07","apple","minimal","Apple Books Warm — متعة القراءة الهادئة","لون ورق ناعم وأزرار مختصرة جداً أعلى الصفحة","#f7f3eb","#fffdf9","#26221c","#7a7266","#9c6419","rgba(38,34,28,0.09)",16,880,0],
    ["L08","apple","dock","iOS Minimal Sage — أخضر ميرمية هادئ","درجات أخضر باهت مريح للأعصاب مع شريط سفلي أنيق","#f1f5f3","#ffffff","#152822","#5c736b","#0f6e52","rgba(21,40,34,0.08)",20,1000,0],
    ["L09","apple","topnav","Apple Studio Porcelain — خزف أبيض نقي","تباين فائق النظافة ببطاقات مسطحة وظلال شبه معدومة","#ffffff","#f7f8fa","#111318","#68707d","#0f4c3a","rgba(17,19,24,0.07)",16,1040,0],
    ["L10","apple","iconrail","Apple Obsidian Gold — فخامة داكنة راقية","أيقونات جانبية دقيقة وبطاقات سوداء مخملية بذهب خفيف","#0a0b0e","#14161b","#f5f2eb","#8c8982","#e5be67","rgba(229,190,103,0.18)",18,1100,1],

    // 11–20: LINEAR & RAYCAST COMMAND-FIRST
    ["L11","linear","iconrail","Linear Dark Precision — هندسة Linear","شريط أيقونات فائق النحافة + حدود 1px دقيقة + سرعة خارقة","#0d0e11","#15171c","#f2f4f8","#8a8f98","#6e7bf2","rgba(255,255,255,0.08)",12,1140,1],
    ["L12","linear","iconrail","Linear Light Crisp — نقاء Linear النهاري","أبيض هندسي حاد الخطوط بلا أي عناصر زائدة","#f8f9fb","#ffffff","#181a1f","#6b7280","#5e6ad2","rgba(24,26,31,0.08)",12,1140,0],
    ["L13","linear","topnav","Raycast Command Focus — التركيز عبر ⌘K","شريط علوي رفيع بمركز بحث ⌘K في الوسط وكل شيء مخفي حتى تطلبه","#101114","#191b20","#f4f5f7","#9095a0","#ff6363","rgba(255,255,255,0.09)",14,1020,1],
    ["L14","linear","iconrail","Linear Emerald SOC — هندسة الأمن السيبراني","مثالي لدراسة Security+ و NCA بحدود زمردية دقيقة","#09100e","#111c19","#edf7f3","#7e998f","#10b981","rgba(16,185,129,0.18)",12,1140,1],
    ["L15","linear","topnav","Vercel Monochrome — أبيض وأسود مطلق","تصميم Vercel الأيقوني: صفر ألوان مشتتة ووضوح 1000%","#ffffff","#fafafa","#000000","#666666","#000000","rgba(0,0,0,0.1)",10,1060,0],
    ["L16","linear","topnav","Vercel Pitch Black — أسود نقي للمبرمجين","خلفية سوداء حقيقية OLED لراحة العين ليلاً","#000000","#0d0d0d","#fafafa","#888888","#ffffff","rgba(255,255,255,0.14)",10,1060,1],
    ["L17","linear","iconrail","Stripe Editorial Slate — أناقة Stripe","مساحات متوازنة ولمسة نيلية احترافية رفيعة","#f6f9fc","#ffffff","#0a2540","#52657a","#635bff","rgba(10,37,64,0.08)",14,1120,0],
    ["L18","linear","ghost","Supabase Deep Studio — استوديو المطورين","أخضر تقني هادئ فوق رمادي داكن مع عمود تركيز صافي","#121212","#1c1c1c","#ededed","#8f8f8f","#3ecf8e","rgba(255,255,255,0.09)",12,1020,1],
    ["L19","linear","iconrail","GitHub Clean Minimal — بساطة تقنية","منظم مثل المستودعات الاحترافية بلا أي حشو","#f6f8fa","#ffffff","#1f2328","#656d76","#0969da","rgba(31,35,40,0.1)",10,1140,0],
    ["L20","linear","topnav","Linear Cobalt Gold — أزرق ملكي دقيق","مخصص لمسار C1 والجامعة بتباين مريح جداً","#0b1020","#131b30","#eef3fc","#8b99b5","#f0c259","rgba(240,194,89,0.2)",12,1080,1],

    // 21–30: NOTION & CRAFT DOCUMENT SANCTUARY
    ["L21","notion","ghost","Notion Pure Document — صفحة نوشن الصافية","صفحة واحدة مركّزة بعرض 880px بدون بطاقات متراكبة!","#ffffff","#ffffff","#37352f","#787774","#2f3437","rgba(55,53,47,0.09)",8,880,0],
    ["L22","notion","ghost","Notion Dark Focus — نوشن الليلي الهادئ","فحم دافئ غير مجهد للعين مع عمود مركزي للقراءة والكتابة","#191919","#202020","#e3e2df","#9b9a97","#e0b05c","rgba(255,255,255,0.09)",10,880,1],
    ["L23","notion","ghost","Craft Soft Paper — أناقة Craft الورقية","حواف ناعمة وبطاقات خفيفة جداً فوق خلفية دافئة","#f7f6f3","#ffffff","#22211e","#7a7770","#166534","rgba(34,33,30,0.07)",18,920,0],
    ["L24","notion","hybrid","Obsidian Calm Vault — خزنة المعرفة","شريط جانبي رفيع جداً ومحتوى معرفي منظم بلا زحمة","#14161a","#1b1e24","#e6e8ec","#8c929e","#a78bfa","rgba(255,255,255,0.08)",12,980,1],
    ["L25","notion","ghost","Bear Writer Warm — هدوء الكُتّاب","لون كريمي خفيف وخطوط واضحة مخصصة للروايات والمقالات","#faf8f5","#ffffff","#2b2620","#80786e","#b45309","rgba(43,38,32,0.08)",14,860,0],
    ["L26","notion","minimal","iA Writer Pure — أقصى درجات التركيز","لا أزرار مشتتة؛ فقط النص والمعلومة أمام عينيك","#f7f7f7","#ffffff","#1a1a1a","#737373","#14b8a6","rgba(0,0,0,0.07)",8,820,0],
    ["L27","notion","ghost","Coda Executive Doc — مستند تنفيذي","نقاء مستندات الأعمال مع شريط علوي مختصر جداً","#fcfcfd","#ffffff","#161b26","#64748b","#0f4c3a","rgba(22,27,38,0.08)",14,940,0],
    ["L28","notion","ghost","Substack Editorial — أناقة النشرات الفكرية","تنسيق مجلة رقمية فاخرة مريحة للقراءة الطويلة","#ffffff","#fafaf8","#1a1917","#6e6b65","#c2410c","rgba(26,25,23,0.09)",10,860,0],
    ["L29","notion","ghost","Medium Ivory Flow — تدفق القراءة الصافي","انسيابية تامة بدون صناديق مكدسة","#fefefe","#f9f9f7","#191919","#6b6b6b","#1a8917","rgba(0,0,0,0.07)",10,840,0],
    ["L30","notion","hybrid","Notion Emerald Academic — نوشن الأكاديمي","نسخة نوشن بهوية مَدار الزمردية الخفيفة جداً","#f4f7f5","#ffffff","#14241e","#5c7067","#0f4c3a","rgba(15,76,58,0.1)",14,960,0],

    // 31–40: KINDLE & FOLIO PURE READING
    ["L31","folio","minimal","Kindle Paperwhite — راحة ورق الكيندل","لون رمادي-ورقي مطفأ لا يعكس إضاءة مزعجة أبداً","#f2f1ed","#f9f8f5","#1e1e1c","#6e6d68","#374151","rgba(30,30,28,0.09)",12,860,0],
    ["L32","folio","minimal","Heirloom Parchment — رقّ كلاسيكي نقي","دفء الكتب العتيقة بتصميم واجهة فائق البساطة","#f5efe2","#fcf9f2","#261f16","#786d5e","#9a6714","rgba(154,103,20,0.18)",14,880,0],
    ["L33","folio","minimal","Grand Old Books Sepia — سيبيا فاخرة","تباين دافئ مخصص للروايات الـ 22 والقراءة المسائية","#efe4d2","#f8f1e5","#2c2218","#756452","#9c5319","rgba(156,83,25,0.2)",14,880,0],
    ["L34","folio","minimal","Midnight Library Ink — مكتبة منتصف الليل","أزرق ليلي هادئ وحبر عاجي دافئ بلا أي ضوضاء","#0c1220","#141d30","#f0eadc","#94a0b8","#eab308","rgba(234,179,8,0.2)",14,880,1],
    ["L35","folio","minimal","Oxford Forest Folio — مجلّد أكسفورد","أخضر غابة عميق وهادئ لمذاكرة الإنجليزية C1","#0b1b15","#122920","#eef5f0","#8ea89c","#dfc177","rgba(223,193,119,0.22)",14,880,1],
    ["L36","folio","minimal","Velvet Espresso Read — قراءة القهوة الدافئة","بني مخملي مريح للعين في القراءة الطويلة ليلاً","#1a1412","#241c19","#f2e6d8","#a89888","#d99b52","rgba(217,155,82,0.22)",14,880,1],
    ["L37","folio","minimal","Penguin Editorial Cream — طبعة بنغوين","تصميم دار نشر بريطانية راقية بأقل عناصر ممكنة","#f9f5ee","#ffffff","#1f1d1a","#736d65","#c2410c","rgba(31,29,26,0.09)",10,860,0],
    ["L38","folio","minimal","Le Monde Slate — أناقة الصحافة الفرنسية","خطوط دقيقة وهدوء بصري لمتعلمي الفرنسية","#f7f7f5","#ffffff","#1b222c","#646e7a","#1d4ed8","rgba(27,34,44,0.09)",10,880,0],
    ["L39","folio","minimal","Kindle Oasis Dark — كيندل الليلي الصامت","أسود مطفأ ناعم مع خط رمادي دافئ مريح جداً","#121212","#1b1b1b","#dcdad5","#8a8882","#d4af37","rgba(255,255,255,0.09)",12,860,1],
    ["L40","folio","minimal","Al-Shorouk Royal — دار النشر الملكية","تصميم عربي أدبي نظيف يبرز جمال الخط العربي والإنجليزي","#f8f4ec","#fffdf8","#1e1a14","#756b5c","#0f4c3a","rgba(15,76,58,0.14)",14,900,0],

    // 41–50: BENTO EXECUTIVE GRID
    ["L41","bento","topnav","Apple Bento Light — شبكة بينتو النظيفة","بطاقات متناسقة بفجوات واسعة وأرقام واضحة فقط","#f2f4f7","#ffffff","#111827","#64748b","#0f4c3a","rgba(17,24,39,0.06)",22,1140,0],
    ["L42","bento","topnav","Apple Bento Dark — شبكة بينتو الليلية","بطاقات داكنة مصقولة بمسافات مريحة للعين","#0b0e14","#141923","#f1f5f9","#94a3b8","#f0bf71","rgba(255,255,255,0.08)",22,1140,1],
    ["L43","bento","dock","Bento Emerald Gold — بينتو مَدار التنفيذي","توزيع شبكي عصري بألوان مَدار الزمردية والذهبية","#eef4f1","#ffffff","#0f2920","#567066","#0f4c3a","rgba(15,76,58,0.1)",22,1120,0],
    ["L44","bento","topnav","Bento Cyber Navy — بينتو جامعة الطاقة","لوحة قيادة هندسية نظيفة لـ Security+ و GRC","#080e1c","#111a2e","#e8f0fe","#8ea0bd","#38bdf8","rgba(56,189,248,0.18)",20,1140,1],
    ["L45","bento","iconrail","Bento Sand & Ink — بينتو الرمل والحبر","درجات رملية هادئة بدون أي توهج مزعج","#f4f0e8","#fffdf9","#211c16","#786f64","#9e5c1b","rgba(33,28,22,0.08)",22,1120,0],
    ["L46","bento","topnav","Bento Nordic Ice — بينتو الشمال الجليدي","أزرق ثلجي خفيف للغاية ومنظم جداً","#eef4f9","#ffffff","#132436","#5f738a","#0284c7","rgba(19,36,54,0.07)",22,1140,0],
    ["L47","bento","dock","Bento Graphite Pro — غرافيت احترافي","رمادي غرافيتي أنيق مع لمسة خضراء زمردية","#131518","#1c1f24","#f3f4f6","#9ca3af","#34d399","rgba(255,255,255,0.08)",20,1120,1],
    ["L48","bento","topnav","Bento Warm Stone — الحجر الدافئ","بطاقات ناعمة فوق خلفية حجرية مريحة جداً","#f3f2ef","#ffffff","#1f1e1c","#706d67","#b45309","rgba(31,30,28,0.07)",20,1120,0],
    ["L49","bento","iconrail","Bento Royal Indigo — نيلي أكاديمي","مثالي للتحليلات والتقارير الأسبوعية","#0e1224","#171e38","#eef2ff","#94a3cc","#818cf8","rgba(129,140,248,0.18)",20,1140,1],
    ["L50","bento","topnav","Bento Minimal Pearl — لؤلؤي فائق البساطة","انسيابية بيضاء ناعمة بحدود شبه مخفية","#f7f8fa","#ffffff","#18181b","#71717a","#18181b","rgba(24,24,27,0.06)",24,1120,0],

    // 51–60: TOP-NAV CLEAN EDITORIAL (ZERO SIDEBAR!)
    ["L51","topnav","topnav","Zero-Sidebar Ivory — بلا قائمة جانبية نهائياً","كل الشاشة لك! شريط علوي واحد أنيق فيه 5 روابط فقط","#faf9f6","#ffffff","#1c1b18","#6f6c64","#0f4c3a","rgba(28,27,24,0.08)",16,1080,0],
    ["L52","topnav","topnav","Zero-Sidebar Taiz Teal — بترولي تعز الهادئ","شريط علوي مصقول بدون أي قائمة جانبية وبلون taiz.info الراقي","#03242e","#083644","#fff3d8","#a8c7cf","#f0bf71","rgba(240,191,113,0.22)",18,1080,1],
    ["L53","topnav","topnav","Floating Pill Header — كبسولة علوية عائمة","شريط تنقل عائم صغير أعلى المنتصف وباقي الصفحة فارغة للمحتوى","#f4f6f9","#ffffff","#151c28","#647082","#2563eb","rgba(21,28,40,0.08)",20,1060,0],
    ["L54","topnav","topnav","Executive Dark Ribbon — شريط ليلي رفيع","مساحة عمل كاملة بدون شريط جانبي للتركيز التام","#0c1017","#151c26","#edf2f7","#8d99ae","#eab308","rgba(255,255,255,0.09)",16,1080,1],
    ["L55","topnav","topnav","Emerald Top Bar — شريط زمردي أنيق","شريط علوي بلون مَدار الزمردي مع صفحة بيضاء ناصعة","#f5f7f6","#ffffff","#122620","#5c736b","#0f4c3a","rgba(15,76,58,0.1)",16,1080,0],
    ["L56","topnav","topnav","AlUla Sandstone Ribbon — رملي العُلا النقي","تدرج رملي فاتح مع قائمة علوية مختصرة جداً","#f6f0e6","#fffdf9","#2e2115","#7d6a56","#a8561e","rgba(168,86,30,0.15)",16,1060,0],
    ["L57","topnav","topnav","Oxford Navy Topbar — كحلي أكسفورد","شريط علوي أكاديمي رصين بلا شريط جانبي","#f5f7fa","#ffffff","#14213d","#5b6982","#14213d","rgba(20,33,61,0.1)",14,1080,0],
    ["L58","topnav","topnav","Espresso Gallery — معرض القهوة الليلي","داكن دافئ بمساحة كاملة للروايات والدروس","#161210","#211b18","#f5ece2","#9e9082","#e0a958","rgba(224,169,88,0.18)",16,1060,1],
    ["L59","topnav","topnav","Pure Mist Blue — أزرق ضبابي مريح","لون هادئ يمنع إرهاق العين في الجلسات الطويلة","#eff4f8","#ffffff","#142838","#5f7587","#0369a1","rgba(20,40,56,0.08)",18,1080,0],
    ["L60","topnav","topnav","Burgundy Reserve — عنابي ملكي راقٍ","أناقة فندقية فاخرة مع شريط علوي رفيع","#180e12","#24161b","#faf0f2","#a68d95","#e8ba66","rgba(232,186,102,0.2)",16,1060,1],

    // 61–70: iPadOS & VisionOS FLOATING BOTTOM DOCK
    ["L61","dock","dock","VisionOS Glass Light — زجاج آبل العائم","لا شريط جانبي ولا ترويسة ثقيلة — شريط سفلي زجاجي عائم فقط!","#eef2f7","rgba(255,255,255,0.88)","#161e2b","#647084","#0071e3","rgba(22,30,43,0.08)",24,1020,0],
    ["L62","dock","dock","VisionOS Glass Dark — زجاج ليلي عائم","شريط سفلي شفاف كالبلور فوق خلفية ليلية هادئة","#0a0f18","rgba(20,28,42,0.86)","#f1f5f9","#94a3b8","#60a5fa","rgba(255,255,255,0.12)",24,1020,1],
    ["L63","dock","dock","iPadOS Study Desk — مكتب الآيباد المثالي","مصمم خصيصاً للآيباد والماك: كل المساحة للمذاكرة فقط","#f6f5f2","#ffffff","#1e1e1c","#6e6d68","#0f4c3a","rgba(30,30,28,0.08)",22,1000,0],
    ["L64","dock","dock","macOS Emerald Dock — دوك مَدار الزمردي","شريط سفلي بأيقونات واضحة وسريعة الوصول","#081914","#102620","#edf7f2","#8ca89d","#f0bf71","rgba(240,191,113,0.22)",22,1020,1],
    ["L65","dock","dock","Floating Cream Capsule — كبسولة عاجية","نعومة كاملة وحواف دائرية مريحة جداً","#faf6ee","#ffffff","#262018","#7a7062","#b45309","rgba(38,32,24,0.08)",24,980,0],
    ["L66","dock","dock","Midnight Cobalt Dock — دوك الطاقة الليلي","مثالي لمذاكرة Security+ و NCA بتركيز 100%","#070d1d","#101a33","#edf3ff","#8d9ec2","#38bdf8","rgba(56,189,248,0.2)",22,1040,1],
    ["L67","dock","dock","Soft Lavender Mist — لافندر هادئ","درجات هادئة جداً ولطيفة للقراءة المسائية","#f4f2f8","#ffffff","#211b30","#6f6782","#6d28d9","rgba(33,27,48,0.08)",22,1000,0],
    ["L68","dock","dock","Taiz Dock Night — دوك تعز الليلي","البترولي الذهبي الأيقوني لكن بتخطيط دوك سفلي خفيف جداً","#022530","#073746","#fff3d8","#a3c2cb","#f0bf71","rgba(240,191,113,0.24)",22,1020,1],
    ["L69","dock","dock","Carbon Stealth Dock — دوك الكربون","أقل عناصر ممكنة على شاشة داكنة فخمة","#0d0e11","#17191e","#f4f5f7","#8d929c","#e2e8f0","rgba(255,255,255,0.1)",20,1020,1],
    ["L70","dock","dock","Mint Morning Dock — صباح النعناع الصافي","إشراقة صباحية نظيفة جداً ومنعشة","#eff7f4","#ffffff","#112921","#5b756c","#059669","rgba(17,41,33,0.08)",22,1000,0],

    // 71–80: SWISS & DIETER RAMS PRECISION
    ["L71","swiss","iconrail","Dieter Rams Braun — هندسة براون الكلاسيكية","أبيض دافئ + رمادي + نقطة برتقالية واحدة • صفر زخرفة زائدة","#f4f3ef","#ffffff","#1a1a1a","#666666","#ea580c","rgba(0,0,0,0.12)",6,1080,0],
    ["L72","swiss","iconrail","Swiss Grid Monochrome — الشبكة السويسرية","خطوط مستقيمة وتباين حاد بلا ظلال ولا تدرجات","#ffffff","#f7f7f7","#0a0a0a","#595959","#0a0a0a","rgba(0,0,0,0.14)",4,1080,0],
    ["L73","swiss","topnav","Zurich Editorial — مجلة زيورخ الهندسية","تنظيم مطبعي سويسري دقيق ومريح للعين","#f5f5f3","#ffffff","#141414","#636363","#b91c1c","rgba(0,0,0,0.1)",4,1040,0],
    ["L74","swiss","iconrail","Bauhaus Primary — باوهاوس العملي","بساطة وظيفية مع لمسة ذهبية واحدة فقط","#f6f5f0","#ffffff","#16181c","#646870","#ca8a04","rgba(22,24,28,0.12)",6,1080,0],
    ["L75","swiss","iconrail","Swiss Night Blueprint — المخطط الهندسي الليلي","خطوط هندسية دقيقة فوق أزرق داكن مطفأ","#0b1220","#121c30","#edf2fa","#8999b5","#60a5fa","rgba(96,165,250,0.22)",6,1100,1],
    ["L76","swiss","topnav","Minimalist Museum — صالة المتحف الأبيض","مساحات بيضاء شاسعة تجعل المحتوى يبدو كلوحة فنية","#fafafa","#ffffff","#171717","#737373","#171717","rgba(0,0,0,0.08)",8,980,0],
    ["L77","swiss","iconrail","Architect Drafting — طاولة المهندس","رمادي فاتح دقيق مع خطوط 1px نظيفة","#eef0f2","#ffffff","#1c2127","#636c76","#0f4c3a","rgba(28,33,39,0.11)",6,1100,0],
    ["L78","swiss","topnav","Industrial Titanium — صناعي مصقول","تصميم صارم بلا أي تشتيت لمهام الأمن السيبراني","#121417","#1b1e23","#f0f2f5","#8c939e","#eab308","rgba(255,255,255,0.1)",6,1080,1],
    ["L79","swiss","iconrail","Geneva Academic — جنيف الأكاديمي","تنظيم جامعي سويسري بلمسة زمردية رقيقة","#f4f6f5","#ffffff","#13241e","#5c6e67","#0f766e","rgba(19,36,30,0.1)",8,1080,0],
    ["L80","swiss","topnav","Noir Press — المطبعة السوداء","أبيض ناصع فوق أسود مطفأ بتباين مطبعي فخم","#0c0c0d","#161618","#f5f5f5","#8e8e93","#f0bf71","rgba(255,255,255,0.12)",6,1040,1],

    // 81–90: JAPANESE ZEN & WABI-SABI SPACE
    ["L81","zen","minimal","Kyoto Washi Zen — سكون ورق الواشي","أكبر مساحة تنفس بصري في المنصة • هدوء ياباني نقي","#f6f4ee","#fcfbf8","#262420","#7c776e","#6b5735","rgba(38,36,32,0.08)",14,880,0],
    ["L82","zen","minimal","Sumi Ink Night — حبر السومي الليلي","رمادي فحمي ناعم بلا قسوة الأسود الصارخ","#161716","#1f211f","#ebeae4","#94938b","#a7f3d0","rgba(255,255,255,0.08)",14,880,1],
    ["L83","zen","ghost","Matcha Calm — هدوء شاي الماتشا","أخضر ياباني مطفأ مريح جداً للتركيز الطويل","#f1f4ef","#fafcf9","#1f291e","#667364","#3f6212","rgba(31,41,30,0.08)",16,900,0],
    ["L84","zen","minimal","Bamboo Mist — ضباب الخيزران","صفاء فاتح وخفيف كالريشة بلا صناديق ثقيلة","#f3f6f4","#ffffff","#1a2620","#64756c","#047857","rgba(26,38,32,0.07)",16,880,0],
    ["L85","zen","ghost","Tokyo Minimal Slate — بساطة طوكيو","توازن عصري هادئ بدرجات الأردواز الناعم","#f2f4f7","#ffffff","#1c2430","#697586","#334155","rgba(28,36,48,0.07)",14,920,0],
    ["L86","zen","minimal","Warm Hinoki Wood — خشب الهينوكي الدافئ","درجات خشب فاتح دافئ ومريح للقراءة","#f7f1e7","#fdfaf4","#2c231a","#7d6f60","#9c5a20","rgba(44,35,26,0.08)",14,880,0],
    ["L87","zen","minimal","Indigo Aizome — النيلي الياباني العميق","نيلي تقليدي هادئ بكتابة عاجية واضحة","#0f1826","#182436","#f0ece1","#91a0b5","#d9b872","rgba(217,184,114,0.2)",14,880,1],
    ["L88","zen","ghost","Sakura Quiet — ساكورا بلا صخب","لمسة وردية خفيفة جداً على أبيض ناعم","#faf6f7","#ffffff","#291f23","#7c6c72","#be185d","rgba(41,31,35,0.07)",16,900,0],
    ["L89","zen","minimal","Stone Garden — حديقة الحجر الصامتة","رمادي حجري متوازن يخفي كل المشتتات","#efefec","#f9f9f7","#222220","#70706b","#4b5563","rgba(34,34,32,0.08)",12,880,0],
    ["L90","zen","minimal","Zen Tea House Night — بيت الشاي الليلي","إضاءة دافئة خافتة مخصصة للمذاكرة قبل النوم","#171412","#221e1a","#f2ebe0","#9e9487","#d4a853","rgba(212,168,83,0.18)",14,880,1],

    // 91–100: MADAR CLEAN FLAGSHIP ARCHITECTURES (TAILORED FOR LANGUAGES + ENERGY UNIVERSITY!)
    ["L91","madar","topnav","👑 مَدار الصافي (Top-Nav Emerald Gold)","تصميم مَدار الأنظف: بلا قائمة جانبية، شريط علوي ملكي ومحتوى صافي 100%","#f6f5f0","#ffffff","#13241d","#5c7067","#0f4c3a","rgba(15,76,58,0.11)",18,1080,0],
    ["L92","madar","topnav","👑 مَدار × تعز الصافي (Clean Taiz Night)","ألوان taiz.info الأسطورية (بترولي وذهبي) بتخطيط فائق النظافة بلا زحمة","#022530","#063544","#fff3d8","#a3c2cb","#f0bf71","rgba(240,191,113,0.24)",18,1080,1],
    ["L93","madar","iconrail","👑 مَدار الأيقوني النحيف (64px Rail)","شريط أيقونات 64px فائق الترتيب يترك 94% من الشاشة للتعلّم","#f4f6f5","#ffffff","#14241e","#5f7069","#0f4c3a","rgba(15,76,58,0.1)",18,1140,0],
    ["L94","madar","dock","👑 مَدار الدوك العائم (Zero-Chrome Dock)","صفحة نقية تماماً مع شريط عائم سفلي أنيق للغات والجامعة","#f7f6f2","#ffffff","#18221e","#66736d","#0f4c3a","rgba(24,34,30,0.08)",22,1020,0],
    ["L95","madar","hybrid","👑 مَدار المتوازن (Slim 208px Rail)","نفس هوية مَدار الأصلية لكن بعد حذف كل الزحمة وتنحيف القائمة وتصفية البطاقات","#f5f4ef","#ffffff","#14241d","#5f7068","#0f4c3a","rgba(15,76,58,0.1)",16,1100,0],
    ["L96","madar","iconrail","👑 مَدار الكسوف النقي (Energy Cyber 2027)","داكن كحلي زمردي نقي ومرتب جداً لمسار Security+ و NCA GRC","#07101f","#0f1c33","#eef4ff","#8ea2c2","#f0c24f","rgba(240,194,79,0.22)",16,1140,1],
    ["L97","madar","ghost","👑 مَدار القارئ الهادئ (C1 Reading Focus)","عمود مركزي أنيق بعرض 900px للغوص في الروايات و C1 بدون أي مشتت","#faf7f0","#ffffff","#211c16","#756c60","#9e6218","rgba(158,98,24,0.16)",16,900,0],
    ["L98","madar","dock","👑 مَدار الليلي الملكي (Emerald Midnight Dock)","زمرد ليلي عميق مع دوك سفلي مذهّب — مريح جداً لساعات الليل","#061a14","#0d2920","#eef8f3","#8ba89d","#f0bf71","rgba(240,191,113,0.22)",22,1020,1],
    ["L99","madar","topnav","👑 مَدار العُلا التنفيذي (Saudi Sandstone Clean)","هوية سعودية عصرية فائقة النظافة بدرجات الحجر الذهبي والعاج","#f7f2e8","#fffdf9","#291f15","#786857","#a85a1c","rgba(168,90,28,0.14)",18,1080,0],
    ["L100","madar","minimal","👑 مَدار الألماسي المطلق (Zero-Noise Pure)","أقصى درجات الصفاء والفخامة: أبيض نقي وزمرد وذهب بلا أي عنصر زائد","#ffffff","#f8f9f8","#111815","#62706a","#0f4c3a","rgba(15,76,58,0.09)",18,980,0]
  ];

  const LAYOUTS_100 = RAW_LAYOUTS.map(([id, family, navMode, name, tagline, bg, surface, ink, muted, accent, border, radius, maxW, dark]) => ({
    id, family, navMode, name, tagline, bg, surface, ink, muted, accent, border, radius, maxW, dark: Boolean(dark)
  }));

  const NAV_LABELS = {
    topnav:   "🧭 شريط علوي فقط (بلا قائمة جانبية)",
    iconrail: "⚡ شريط أيقونات نحيف (64px)",
    dock:     "📱 دوك سفلي عائم فقط",
    ghost:    "📓 صفحة مركّزة + قائمة مخفية",
    minimal:  "📖 وضع قراءة نقي بلا زحمة",
    hybrid:   "✨ قائمة جانبية رشيقة ومصفّاة"
  };

  let st = (() => {
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign({ activeId: "" }, p);
    } catch (_) {
      return { activeId: "" };
    }
  })();

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function getLayout(id) { return LAYOUTS_100.find((x) => x.id === id) || null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }

  // ===================== APPLY STRUCTURAL ANTI-CLUTTER LAYOUT TO REAL MADAR SITE =====================
  function ensureCleanNavChrome(layout) {
    // Remove previous chrome if resetting
    const oldTop = document.getElementById("madarCleanTopNav");
    const oldDock = document.getElementById("madarCleanBottomDock");
    if (!layout) {
      if (oldTop) oldTop.remove();
      if (oldDock) oldDock.remove();
      return;
    }

    const needTop = (layout.navMode === "topnav" || layout.navMode === "minimal" || layout.navMode === "ghost");
    const needDock = (layout.navMode === "dock");

    if (needTop) {
      let bar = oldTop;
      if (!bar) {
        bar = document.createElement("header");
        bar.id = "madarCleanTopNav";
        bar.className = "madar-clean-topnav";
        document.body.prepend(bar);
      }
      bar.innerHTML = `
        <div class="mct-inner">
          <div class="mct-brand" onclick="switchView && switchView('englishC1')">
            <img src="assets/madar_logo_sun.png?v=48" alt="MADAR" />
            <strong>مَدار</strong>
          </div>
          <nav class="mct-links">
            <button type="button" onclick="switchView('englishC1')">🇬🇧 الإنجليزية C1</button>
            <button type="button" onclick="switchView('curriculum')">🌍 اللغات الخمس</button>
            <button type="button" onclick="switchView('lounge')">📖 الروايات</button>
            <button type="button" onclick="QSOC && QSOC.open()">🏛️ السقراطي</button>
            <button type="button" onclick="QSE ? QSE.toggleRealm() : switchView('university')">🌑 الجامعة</button>
          </nav>
          <div class="mct-actions">
            <button type="button" class="mct-icon-btn" onclick="QP && QP.openCmdPalette()" title="بحث سريع ⌘K">🔍</button>
            <button type="button" class="mct-icon-btn" onclick="QLAYOUT.toggleGhostMenu()" title="القائمة الكاملة">☰</button>
            <button type="button" class="mct-studio-pill" onclick="QLAYOUT.openStudio()">🎨 التصاميم (100)</button>
          </div>
        </div>
      `;
    } else if (oldTop) {
      oldTop.remove();
    }

    if (needDock) {
      let dock = oldDock;
      if (!dock) {
        dock = document.createElement("nav");
        dock.id = "madarCleanBottomDock";
        dock.className = "madar-clean-dock";
        document.body.appendChild(dock);
      }
      dock.innerHTML = `
        <button type="button" onclick="switchView('englishC1')" title="الإنجليزية C1"><span>🇬🇧</span><small>C1</small></button>
        <button type="button" onclick="switchView('curriculum')" title="اللغات الخمس"><span>🌍</span><small>اللغات</small></button>
        <button type="button" onclick="switchView('lounge')" title="الروايات والصالون"><span>📖</span><small>الروايات</small></button>
        <button type="button" onclick="QSOC && QSOC.open()" title="المعلّم السقراطي"><span>🏛️</span><small>سقراط</small></button>
        <button type="button" onclick="QSE ? QSE.toggleRealm() : switchView('university')" title="جامعة أمن الطاقة"><span>🌑</span><small>الجامعة</small></button>
        <button type="button" onclick="QLAYOUT.toggleGhostMenu()" title="القائمة الكاملة"><span>☰</span><small>المزيد</small></button>
        <button type="button" class="mcd-accent" onclick="QLAYOUT.openStudio()" title="100 تصميم للموقع"><span>🎨</span><small>100</small></button>
      `;
    } else if (oldDock) {
      oldDock.remove();
    }
  }

  function applyLayoutToPlatform(id) {
    const layout = getLayout(id);
    const root = document.documentElement;
    if (!layout) {
      root.removeAttribute("data-madar-layout");
      root.removeAttribute("data-madar-navmode");
      ensureCleanNavChrome(null);
      return;
    }
    // Disable heavy atmospheric backdrop when a clean anti-clutter layout is active so it looks razor-clean!
    root.setAttribute("data-madar-atmo", "off");
    const stg = document.getElementById("madarTaizStage");
    if (stg) stg.style.opacity = "0";
    const strip = document.getElementById("madarTaizPortalStrip");
    if (strip) strip.style.display = "none";

    root.setAttribute("data-madar-layout", layout.id);
    root.setAttribute("data-madar-navmode", layout.navMode);
    root.setAttribute("data-theme", layout.dark ? "dark" : "light");
    root.style.setProperty("--ml-bg", layout.bg);
    root.style.setProperty("--ml-surface", layout.surface);
    root.style.setProperty("--ml-ink", layout.ink);
    root.style.setProperty("--ml-muted", layout.muted);
    root.style.setProperty("--ml-accent", layout.accent);
    root.style.setProperty("--ml-border", layout.border);
    root.style.setProperty("--ml-radius", layout.radius + "px");
    root.style.setProperty("--ml-maxw", layout.maxW + "px");
    ensureCleanNavChrome(layout);
  }

  // ===================== VISUAL MINI-WIREFRAME RENDERER FOR EACH OF THE 100 DESIGNS =====================
  function renderWireframePreview(l) {
    const isTop = l.navMode === "topnav" || l.navMode === "minimal";
    const isRail = l.navMode === "iconrail";
    const isDock = l.navMode === "dock";
    const isGhost = l.navMode === "ghost";
    const isHybrid = l.navMode === "hybrid";
    const cardBg = l.surface;
    const subtle = l.dark ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.06)";
    const textBar = l.dark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.16)";

    return `
      <div class="ml-wf" style="background:${l.bg};color:${l.ink};border-bottom:1px solid ${l.border};">
        ${isTop ? `
          <div class="ml-wf-top" style="background:${cardBg};border-bottom:1px solid ${l.border};">
            <span class="ml-wf-dot" style="background:${l.accent};"></span>
            <div class="ml-wf-pills">
              <i style="background:${l.accent};width:26px;"></i>
              <i style="background:${textBar};width:20px;"></i>
              <i style="background:${textBar};width:22px;"></i>
              <i style="background:${textBar};width:18px;"></i>
            </div>
            <span class="ml-wf-btn" style="background:${subtle};">⌘K</span>
          </div>
        ` : ""}

        <div class="ml-wf-body ${isRail ? "wf-rail" : (isHybrid ? "wf-hybrid" : (isGhost ? "wf-ghost" : ""))}">
          ${isRail ? `
            <div class="ml-wf-iconrail" style="background:${cardBg};border-inline-start:1px solid ${l.border};">
              <i style="background:${l.accent};"></i>
              <i style="background:${textBar};"></i>
              <i style="background:${textBar};"></i>
              <i style="background:${textBar};"></i>
            </div>
          ` : ""}
          ${isHybrid ? `
            <div class="ml-wf-slimrail" style="background:${cardBg};border-inline-start:1px solid ${l.border};">
              <b style="background:${l.accent};width:70%;"></b>
              <b style="background:${textBar};width:82%;"></b>
              <b style="background:${textBar};width:65%;"></b>
              <b style="background:${textBar};width:74%;"></b>
            </div>
          ` : ""}

          <div class="ml-wf-main" style="${isGhost || l.navMode === "minimal" ? "max-width:74%;margin:0 auto;" : ""}">
            <div class="ml-wf-hero" style="background:${cardBg};border:1px solid ${l.border};border-radius:${Math.min(12, Math.round(l.radius * 0.6))}px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="display:inline-block;height:7px;width:44%;border-radius:99px;background:${l.ink};opacity:0.85;"></span>
                <span style="display:inline-block;height:10px;width:28px;border-radius:99px;background:${l.accent};"></span>
              </div>
              <span style="display:block;height:4px;width:68%;border-radius:99px;background:${textBar};margin-top:6px;"></span>
            </div>

            ${l.family === "bento" ? `
              <div class="ml-wf-bento">
                <div style="background:${cardBg};border:1px solid ${l.border};border-radius:${Math.min(10, Math.round(l.radius * 0.5))}px;"><i style="background:${l.accent};"></i></div>
                <div style="background:${cardBg};border:1px solid ${l.border};border-radius:${Math.min(10, Math.round(l.radius * 0.5))}px;"><i style="background:${textBar};"></i></div>
                <div style="background:${cardBg};border:1px solid ${l.border};border-radius:${Math.min(10, Math.round(l.radius * 0.5))}px;"><i style="background:${textBar};"></i></div>
              </div>
            ` : `
              <div class="ml-wf-grid2">
                <div style="background:${cardBg};border:1px solid ${l.border};border-radius:${Math.min(10, Math.round(l.radius * 0.5))}px;">
                  <span style="background:${l.accent};width:45%;height:5px;"></span>
                  <span style="background:${textBar};width:86%;height:4px;"></span>
                  <span style="background:${textBar};width:70%;height:4px;"></span>
                </div>
                <div style="background:${cardBg};border:1px solid ${l.border};border-radius:${Math.min(10, Math.round(l.radius * 0.5))}px;">
                  <span style="background:${textBar};width:52%;height:5px;"></span>
                  <span style="background:${textBar};width:82%;height:4px;"></span>
                  <span style="background:${textBar};width:62%;height:4px;"></span>
                </div>
              </div>
            `}
          </div>
        </div>

        ${isDock ? `
          <div class="ml-wf-dock" style="background:${cardBg};border:1px solid ${l.border};">
            <i style="background:${l.accent};"></i>
            <i style="background:${textBar};"></i>
            <i style="background:${textBar};"></i>
            <i style="background:${textBar};"></i>
            <i style="background:${textBar};"></i>
          </div>
        ` : ""}
      </div>
    `;
  }

  // ===================== LIVE FULL-SCREEN INTERACTIVE DEMO PREVIEW OF ANY LAYOUT =====================
  function closePreview() {
    const el = document.getElementById("madarLayoutPreview");
    if (el) el.remove();
  }

  function openLivePreview(id) {
    closePreview();
    const l = getLayout(id);
    if (!l) return;
    const ov = document.createElement("div");
    ov.id = "madarLayoutPreview";
    ov.style.cssText = `position:fixed;inset:0;z-index:100060;background:${l.bg};color:${l.ink};overflow-y:auto;direction:rtl;font-family:"IBM Plex Sans Arabic",sans-serif;`;
    const r = l.radius + "px";
    const isTop = l.navMode === "topnav" || l.navMode === "minimal" || l.navMode === "ghost";
    const isRail = l.navMode === "iconrail" || l.navMode === "hybrid";
    const isDock = l.navMode === "dock";

    ov.innerHTML = `
      ${isTop ? `
        <header style="position:sticky;top:0;z-index:5;background:${l.surface};border-bottom:1px solid ${l.border};padding:12px 24px;">
          <div style="max-width:${l.maxW}px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <img src="assets/madar_logo_sun.png?v=48" alt="" style="width:30px;height:30px;border-radius:8px;" />
              <strong style="font-size:1.05rem;">مَدار | MADAR</strong>
            </div>
            <div style="display:flex;gap:16px;font-size:0.84rem;font-weight:700;color:${l.muted};">
              <span style="color:${l.accent};font-weight:900;">الإنجليزية C1</span>
              <span>اللغات الخمس</span>
              <span>الروايات (22)</span>
              <span>المعلّم السقراطي</span>
              <span>جامعة الطاقة</span>
            </div>
            <span style="padding:5px 11px;border-radius:99px;border:1px solid ${l.border};font-size:0.74rem;color:${l.muted};">⌘K بحث</span>
          </div>
        </header>
      ` : ""}

      <div style="display:flex;min-height:calc(100vh - 60px);">
        ${isRail ? `
          <aside style="width:${l.navMode === "iconrail" ? "68px" : "206px"};flex-shrink:0;background:${l.surface};border-inline-end:1px solid ${l.border};padding:18px 10px;display:flex;flex-direction:column;gap:10px;align-items:${l.navMode === "iconrail" ? "center" : "stretch"};">
            <img src="assets/madar_logo_sun.png?v=48" alt="" style="width:34px;height:34px;border-radius:10px;margin-bottom:8px;" />
            ${[["🇬🇧","الإنجليزية C1",1],["🌍","اللغات الخمس",0],["📖","الروايات",0],["🏛️","السقراطي",0],["🌑","الجامعة",0]].map(([ic,tx,act]) => `
              <div style="padding:9px 10px;border-radius:${Math.min(12, l.radius)}px;background:${act ? l.accent : "transparent"};color:${act ? (l.dark ? "#09111f" : "#ffffff") : l.ink};font-size:0.82rem;font-weight:700;display:flex;align-items:center;gap:8px;justify-content:${l.navMode === "iconrail" ? "center" : "flex-start"};">
                <span>${ic}</span>${l.navMode === "iconrail" ? "" : `<span>${tx}</span>`}
              </div>
            `).join("")}
          </aside>
        ` : ""}

        <main style="flex:1;padding:32px clamp(16px,4vw,42px) 110px;">
          <div style="max-width:${l.maxW}px;margin:0 auto;display:flex;flex-direction:column;gap:22px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;">
              <div>
                <div style="font-size:0.74rem;font-weight:800;color:${l.accent};margin-bottom:4px;">${esc(NAV_LABELS[l.navMode])} • تصميم #${LAYOUTS_100.indexOf(l) + 1}</div>
                <h1 style="margin:0;font-size:1.75rem;font-weight:800;color:${l.ink};">صباح الخير يا فيصل — جلسة اليوم</h1>
              </div>
              <span style="padding:8px 14px;border-radius:999px;background:${l.accent};color:${l.dark ? "#09111f" : "#fff"};font-weight:800;font-size:0.82rem;">▶ ابدأ جلسة C1 (25 د)</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;">
              ${[
                ["🇬🇧 الإنجليزية → C1","50/100 (B1+)","الهدف: C1 Advanced"],
                ["📖 رواية اليوم","الحرب والسلام","الفصل 1 • 11 دقيقة"],
                ["🏛️ المعلّم السقراطي","خريطة 0 → 5","Inversion & Zero Trust"],
                ["🌑 جامعة الطاقة 2027","Security+ & NCA","اختباراتك تنتهي 29 ديسمبر"]
              ].map(([t,v,s]) => `
                <div style="padding:20px;background:${l.surface};border:1px solid ${l.border};border-radius:${r};">
                  <div style="font-size:0.76rem;color:${l.muted};font-weight:700;">${t}</div>
                  <div style="font-size:1.2rem;font-weight:800;margin:6px 0 4px;color:${l.ink};">${v}</div>
                  <div style="font-size:0.76rem;color:${l.accent};font-weight:700;">${s}</div>
                </div>
              `).join("")}
            </div>

            <div style="padding:24px;background:${l.surface};border:1px solid ${l.border};border-radius:${r};">
              <div style="font-size:0.75rem;font-weight:800;color:${l.accent};margin-bottom:8px;">مثال على هدوء القراءة والكتابة في هذا التصميم (صفر زحمة!)</div>
              <p style="margin:0;font-size:1.05rem;line-height:2;color:${l.ink};">
                لاحظ الفارق الفوري: لا بطاقات مكدّسة، لا أشرطة مكرّرة، لا تشتيت بصري — فقط مساحة تنفّس راقية تضع تركيزك 100% على تعلّم اللغات وجامعة أمن الطاقة.
              </p>
            </div>
          </div>
        </main>
      </div>

      ${isDock ? `
        <div style="position:fixed;bottom:78px;left:50%;transform:translateX(-50%);display:flex;gap:14px;padding:10px 18px;border-radius:999px;background:${l.surface};border:1px solid ${l.border};box-shadow:0 16px 40px rgba(0,0,0,0.22);font-size:0.8rem;font-weight:800;">
          <span style="color:${l.accent};">🇬🇧 C1</span><span>🌍 اللغات</span><span>📖 الروايات</span><span>🏛️ سقراط</span><span>🌑 الجامعة</span>
        </div>
      ` : ""}

      <div style="position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:10;display:flex;gap:8px;align-items:center;padding:8px 14px;border-radius:999px;background:#0f172a;color:#fff;border:1.5px solid rgba(240,191,113,0.6);box-shadow:0 18px 48px rgba(0,0,0,0.45);">
        <strong style="font-size:0.78rem;color:#fde68a;padding:0 6px;">${esc(l.name)}</strong>
        <button type="button" style="padding:7px 14px;border-radius:99px;border:0;background:#10b981;color:#fff;font-weight:900;font-size:0.78rem;cursor:pointer;" onclick="QLAYOUT.selectAndApply('${l.id}')">✨ اعتمد هذا التصميم على موقعي</button>
        <button type="button" style="padding:7px 12px;border-radius:99px;border:1px solid rgba(255,255,255,0.25);background:transparent;color:#fff;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="QLAYOUT.closePreview()">✕ عودة للـ 100</button>
      </div>
    `;
    document.body.appendChild(ov);
  }

  // ===================== INTERACTIVE 100-LAYOUTS STUDIO RENDERER =====================
  let filterFam = "all";
  let filterMode = "all"; // all | light | dark
  let filterQ = "";

  function renderStudioCards(hostId) {
    const grid = document.getElementById(hostId || "mlStudioGrid");
    if (!grid) return;
    const q = filterQ.trim().toLowerCase();
    const list = LAYOUTS_100.filter((l) => {
      if (filterFam !== "all" && l.family !== filterFam) return false;
      if (filterMode === "light" && l.dark) return false;
      if (filterMode === "dark" && !l.dark) return false;
      if (q && !(l.name.toLowerCase().includes(q) || l.tagline.toLowerCase().includes(q) || l.id.toLowerCase().includes(q) || (NAV_LABELS[l.navMode] || "").includes(q))) return false;
      return true;
    });
    const cnt = document.getElementById("mlStudioCount");
    if (cnt) cnt.textContent = `${list.length} / 100 تصميم معماري نظيف`;

    grid.innerHTML = list.map((l) => {
      const num = LAYOUTS_100.indexOf(l) + 1;
      const isAct = st.activeId === l.id;
      return `
        <article class="ml-card ${isAct ? "is-active" : ""}">
          <div class="ml-card-preview" onclick="QLAYOUT.openLivePreview('${l.id}')" title="اضغط لمعاينة هذا التصميم حياً بملء الشاشة">
            ${renderWireframePreview(l)}
            <span class="ml-badge-num">#${num}</span>
            <span class="ml-badge-nav">${esc(NAV_LABELS[l.navMode])}</span>
          </div>
          <div class="ml-card-info">
            <div style="min-width:0;flex:1;">
              <strong>${esc(l.name)}</strong>
              <p>${esc(l.tagline)}</p>
            </div>
            <div class="ml-card-btns">
              <button type="button" class="ml-btn-ghost" onclick="QLAYOUT.openLivePreview('${l.id}')">👁️ جرّب</button>
              <button type="button" class="ml-btn-apply ${isAct ? "is-on" : ""}" onclick="QLAYOUT.selectAndApply('${l.id}')">${isAct ? "✅ مُعتمد" : "✨ اعتمد"}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function buildStudioHtml(isStandalone) {
    return `
      <div class="ml-studio-head">
        <div>
          <div class="ml-eyebrow">ANTI-CLUTTER UI ARCHITECTURE • 100 STRUCTURAL WEBSITE DESIGNS</div>
          <h1>🎨 100 تصميم جديد ونظيف لموقع مَدار (بلا زحمة!)</h1>
          <p>كل تصميم يغيّر <strong>هيكلة الموقع بالكامل</strong> (شريط علوي بلا قائمة جانبية • شريط أيقونات 64px • دوك سفلي عائم • صفحة نوشن مركّزة • قراءة كيندل • شبكة بينتو • سويسري هندسي) — اضغط <strong>👁️ جرّب</strong> للمعاينة الحية أو <strong>✨ اعتمد</strong> لتطبيقه فوراً!</p>
        </div>
        <div class="ml-head-actions">
          <button type="button" class="ml-pill-btn ${filterMode === "all" ? "is-on" : ""}" onclick="QLAYOUT.setTone('all')">الكل</button>
          <button type="button" class="ml-pill-btn ${filterMode === "light" ? "is-on" : ""}" onclick="QLAYOUT.setTone('light')">☀️ فاتح</button>
          <button type="button" class="ml-pill-btn ${filterMode === "dark" ? "is-on" : ""}" onclick="QLAYOUT.setTone('dark')">🌙 داكن</button>
          ${st.activeId ? `<button type="button" class="ml-pill-btn" onclick="QLAYOUT.resetDefault()">↺ الافتراضي</button>` : ""}
          ${isStandalone
            ? `<a href="./index.html?v=88" class="ml-back-link">↩️ فتح منصة مَدار</a>`
            : `<a href="studio_100_layouts.html?v=88" target="_blank" rel="noopener" class="ml-back-link">↗️ صفحة مستقلة</a>
               <button type="button" class="ml-pill-btn" onclick="QLAYOUT.closeStudio()">✕ إغلاق</button>`}
        </div>
      </div>

      <div class="ml-search-row">
        <input type="search" class="ml-search-in" placeholder="🔍 ابحث باسم الأسلوب أو الهيكلة (Apple، Linear، Notion، Kindle، Bento، دوك سفلي، بلا قائمة جانبية، سويسري، Zen، مَدار...)" value="${esc(filterQ)}" oninput="QLAYOUT.setQuery(this.value)" />
        <span id="mlStudioCount" class="ml-count-tag">100 / 100 تصميم معماري نظيف</span>
      </div>

      <div class="ml-fam-bar">
        ${FAMILIES.map((f) => `<button type="button" class="ml-fam-btn ${filterFam === f.id ? "is-on" : ""}" onclick="QLAYOUT.setFamily('${f.id}')">${f.ar}</button>`).join("")}
      </div>

      <div id="mlStudioGrid" class="ml-studio-grid"></div>
    `;
  }

  function closeStudio() {
    const m = document.getElementById("madarLayoutStudioModal");
    if (m) m.remove();
  }

  function openStudio() {
    closeStudio();
    const wrap = document.createElement("div");
    wrap.id = "madarLayoutStudioModal";
    wrap.className = "ml-modal-backdrop";
    wrap.onclick = closeStudio;
    wrap.innerHTML = `<div class="ml-modal-shell" onclick="event.stopPropagation()">${buildStudioHtml(false)}</div>`;
    document.body.appendChild(wrap);
    renderStudioCards("mlStudioGrid");
  }

  function mountStandalone(hostId) {
    const host = document.getElementById(hostId);
    if (!host) return;
    host.innerHTML = buildStudioHtml(true);
    renderStudioCards("mlStudioGrid");
  }

  window.QLAYOUT = {
    LAYOUTS_100,
    openStudio,
    closeStudio,
    mountStandalone,
    openLivePreview,
    closePreview,
    toggleGhostMenu() {
      document.documentElement.classList.toggle("madar-ghost-rail-open");
    },
    setFamily(f) {
      filterFam = f;
      document.querySelectorAll(".ml-fam-btn").forEach((b, i) => b.classList.toggle("is-on", FAMILIES[i] && FAMILIES[i].id === f));
      renderStudioCards("mlStudioGrid");
    },
    setTone(m) {
      filterMode = m;
      document.querySelectorAll(".ml-head-actions .ml-pill-btn").forEach((b) => b.classList.remove("is-on"));
      renderStudioCards("mlStudioGrid");
    },
    setQuery(q) {
      filterQ = q || "";
      renderStudioCards("mlStudioGrid");
    },
    selectAndApply(id) {
      st.activeId = id;
      save();
      const l = getLayout(id);
      if (!window.__MADAR_STANDALONE_LAYOUTS__) {
        applyLayoutToPlatform(id);
        closePreview();
        closeStudio();
        if (typeof window.showToast === "function" && l) {
          window.showToast(`✨ تم تطبيق تصميم «${l.name}» الخالي من الزحمة بنجاح!`, "ok");
        }
      } else {
        renderStudioCards("mlStudioGrid");
        closePreview();
        window.location.href = `./index.html?v=88&layout=${encodeURIComponent(id)}`;
      }
    },
    resetDefault() {
      st.activeId = "";
      save();
      if (!window.__MADAR_STANDALONE_LAYOUTS__) {
        applyLayoutToPlatform("");
        closeStudio();
        if (typeof window.showToast === "function") window.showToast("↺ تم استعادة التخطيط الافتراضي.", "info");
      } else {
        renderStudioCards("mlStudioGrid");
      }
    }
  };

  function boot() {
    if (window.__MADAR_STANDALONE_LAYOUTS__) return;
    try {
      const qs = new URLSearchParams(window.location.search);
      const fromUrl = qs.get("layout");
      if (fromUrl && getLayout(fromUrl)) {
        st.activeId = fromUrl;
        save();
      }
    } catch (_) {}
    if (st.activeId) applyLayoutToPlatform(st.activeId);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
