/* Quinque Linguae — 12 Exclusive Signature Features from the World's Top Language Apps (window.QX) */
(function () {
  "use strict";

  const LINGQ_KEY = "quinque_lingq_words_v1";
  const BOOKS_KEY = "quinque_imported_books_v1";

  const LANGS = [
    { id: "de", flag: "🇩🇪", ar: "الألمانية", en: "German", code: "de-DE" },
    { id: "fr", flag: "🇫🇷", ar: "الفرنسية", en: "French", code: "fr-FR" },
    { id: "it", flag: "🇮🇹", ar: "الإيطالية", en: "Italian", code: "it-IT" },
    { id: "ru", flag: "🇷🇺", ar: "الروسية", en: "Russian", code: "ru-RU" },
    { id: "zh", flag: "🇨🇳", ar: "الصينية", en: "Mandarin", code: "zh-CN" }
  ];

  // Curated shadow / speechling / clozemaster / drops / call / babbel datasets
  const SHADOW_SENTENCES = {
    de: [
      ["Guten Morgen, einen Cappuccino zum Mitnehmen, bitte.", "صباح الخير، كابتشينو سفري من فضلك.", "Good morning, a cappuccino to go, please."],
      ["Entschuldigung, fährt dieser Zug direkt nach München?", "عذراً، هل يتجه هذا القطار مباشرة إلى ميونخ؟", "Excuse me, does this train go directly to Munich?"],
      ["Ich lerne jeden Tag ein bisschen Deutsch mit Musik.", "أتعلم القليل من الألمانية كل يوم بالموسيقى.", "I learn a little German every day with music."],
      ["Könnten Sie das bitte etwas langsamer wiederholen?", "هل يمكنك إعادة ذلك ببطء أكثر من فضلك؟", "Could you please repeat that a bit slower?"],
      ["Das Wetter heute ist wirklich wunderbar zum Spazierengehen.", "الطقس اليوم رائع حقاً للتمشية.", "The weather today is truly wonderful for a walk."]
    ],
    fr: [
      ["Bonjour ! Je voudrais un café crème et un croissant, s'il vous plaît.", "مرحباً! أريد قهوة بالحليب وكرواسون من فضلك.", "Hello! I'd like a café crème and a croissant, please."],
      ["Excusez-moi, est-ce que le musée est ouvert aujourd'hui ?", "عذراً، هل المتحف مفتوح اليوم؟", "Excuse me, is the museum open today?"],
      ["J'adore écouter des chansons françaises en marchant.", "أحب الاستماع للأغاني الفرنسية أثناء المشي.", "I love listening to French songs while walking."],
      ["Pourriez-vous parler un peu plus lentement, s'il vous plaît ?", "هل يمكنك التحدث أبطأ قليلاً من فضلك؟", "Could you speak a little more slowly, please?"],
      ["Quelle belle soirée sur les bords de la Seine !", "يا لها من أمسية جميلة على ضفاف نهر السين!", "What a lovely evening along the banks of the Seine!"]
    ],
    it: [
      ["Buongiorno, vorrei un caffè macchiato e un cornetto.", "صباح الخير، أريد قهوة ماكياتو وكرواسون.", "Good morning, I'd like a caffè macchiato and a pastry."],
      ["Mi scusi, dov'è la stazione centrale?", "عذراً، أين المحطة المركزية؟", "Excuse me, where is the central station?"],
      ["La lingua italiana scorre come una bella musica.", "اللغة الإيطالية تنساب كموسيقى جميلة.", "The Italian language flows like beautiful music."],
      ["Possiamo avere il conto, per favore?", "هل يمكننا الحصول على الحساب، من فضلك؟", "Could we have the bill, please?"],
      ["Che giornata splendida per visitare Firenze!", "يا له من يوم رائع لزيارة فلورنسا!", "What a splendid day to visit Florence!"]
    ],
    ru: [
      ["Здравствуйте! Один чёрный чай с лимоном, пожалуйста.", "مرحباً! شاي أسود واحد بالليمون، من فضلك.", "Hello! One black tea with lemon, please."],
      ["Извините, как пройти к ближайшему метро?", "عذراً، كيف أصل إلى أقرب محطة مترو؟", "Excuse me, how do I get to the nearest metro?"],
      ["Мне очень нравится читать русскую классику вечером.", "يعجبني جداً قراءة الأدب الروسي الكلاسيكي مساءً.", "I really enjoy reading Russian classics in the evening."],
      ["Не могли бы вы повторить это чуть медленнее?", "هل تفضّلت بإعادة ذلك ببطء أكثر قليلاً؟", "Could you repeat that a little slower?"],
      ["Сегодня в Петербурге удивительно тихий вечер.", "الأمسية اليوم في بطرسبرغ هادئة بشكل مدهش.", "Tonight in St. Petersburg is wonderfully quiet."]
    ],
    zh: [
      ["你好，请给我一杯热茉莉花茶。", "مرحباً، أعطني كوباً من شاي الياسمين الساخن من فضلك.", "Hello, please give me a cup of hot jasmine tea."],
      ["请问，去最近的地铁站怎么走？", "لو سمحت، كيف أذهب إلى أقرب محطة مترو؟", "Excuse me, how do I get to the nearest subway station?"],
      ["我每天晚上都喜欢听中文歌和看书。", "أحب كل مساء أن أستمع للأغاني الصينية وأقرأ الكتب.", "Every evening I enjoy listening to Chinese songs and reading."],
      ["你可以说慢一点吗？我正在学中文。", "هل يمكنك التحدث ببطء أكثر؟ أنا أتعلم الصينية.", "Could you speak a bit slower? I'm learning Chinese."],
      ["今天的风景真是太美了！", "المنظر اليوم جميل جداً حقاً!", "Today's scenery is truly so beautiful!"]
    ]
  };

  // #2 Curated YouTube Theater Presets
  const THEATER_PRESETS = {
    de: { vid: "c9L_v8m3z60", title: "Easy German — Street Interviews in Berlin", fallback: [
      { time: 0, end: 5, text: "Hallo aus Berlin! Heute fragen wir die Leute nach ihrem Lieblingsbuch.", ar: "مرحباً من برلين! اليوم نسأل الناس عن كتابهم المفضل.", en: "Hello from Berlin! Today we ask people about their favorite book." },
      { time: 5, end: 10, text: "Ich lese am liebsten abends bei einer warmen Tasse Tee.", ar: "أفضل القراءة مساءً مع كوب شاي دافئ.", en: "I prefer reading in the evening with a warm cup of tea." },
      { time: 10, end: 15, text: "Sprachen lernen öffnet jeden Tag eine neue Tür zur Welt.", ar: "تعلّم اللغات يفتح كل يوم باباً جديداً نحو العالم.", en: "Learning languages opens a new door to the world every day." }
    ]},
    fr: { vid: "Q3Kvu6Kgp88", title: "Français Authentique — Culture & Musique à Paris", fallback: [
      { time: 0, end: 5, text: "Bienvenue à Paris ! Écoutons la vraie mélodie du français parlé.", ar: "أهلاً بك في باريس! لنستمع إلى اللحن الحقيقي للفرنسية المحكية.", en: "Welcome to Paris! Let's listen to the real melody of spoken French." },
      { time: 5, end: 10, text: "Dans un café parisien, on commence toujours par dire Bonjour.", ar: "في أي مقهى باريسي، نبدأ دائماً بقول Bonjour.", en: "In a Parisian café, you always begin by saying Bonjour." },
      { time: 10, end: 15, text: "Répétez chaque phrase à voix haute après la pause automatique.", ar: "ردّد كل جملة بصوت عالٍ بعد التوقف التلقائي.", en: "Repeat each sentence aloud after the automatic pause." }
    ]},
    it: { vid: "Z-DVi0ugelc", title: "Italiano Bello — Passeggiata a Roma", fallback: [
      { time: 0, end: 5, text: "Benvenuti nel cuore di Roma! Oggi parliamo italiano naturale.", ar: "أهلاً بكم في قلب روما! اليوم نتحدث الإيطالية الطبيعية.", en: "Welcome to the heart of Rome! Today we speak natural Italian." },
      { time: 5, end: 10, text: "Prendiamo un espresso al banco come fanno gli italiani.", ar: "لنأخذ إسبريسو عند البار كما يفعل الإيطاليون.", en: "Let's grab an espresso at the counter like Italians do." },
      { time: 10, end: 15, text: "La pratica quotidiana rende tutto più facile e divertente.", ar: "الممارسة اليومية تجعل كل شيء أسهل وأكثر متعة.", en: "Daily practice makes everything easier and more enjoyable." }
    ]},
    ru: { vid: "9bZkp7q19f0", title: "Русский диалог — Прогулка по Москве", fallback: [
      { time: 0, end: 5, text: "Добро пожаловать! Давайте послушаем живую русскую речь.", ar: "أهلاً بك! لنستمع إلى الحديث الروسي الحي.", en: "Welcome! Let's listen to living Russian speech." },
      { time: 5, end: 10, text: "В Москве много красивых парков, библиотек и уютных кафе.", ar: "في موسكو الكثير من الحدائق الجميلة والمكتبات والمقاهي الدافئة.", en: "Moscow has many beautiful parks, libraries, and cozy cafés." }
    ]},
    zh: { vid: "b_sQ9bMltGU", title: "Mandarin Corner — Everyday Beijing Chinese", fallback: [
      { time: 0, end: 5, text: "欢迎来到北京！今天我们一起听地道的中文对话。", ar: "أهلاً بك في بكين! اليوم نستمع معاً إلى حوار صيني أصيل.", en: "Welcome to Beijing! Today we listen to authentic Chinese dialogue." },
      { time: 5, end: 10, text: "在茶馆里喝茶聊天，是了解中国文化最好的方式。", ar: "شرب الشاي والحديث في المقهى أفضل طريقة لفهم الثقافة الصينية.", en: "Drinking tea and chatting in a teahouse is the best way to know Chinese culture." }
    ]}
  };

  // #6 Pleco Tone-Colored Mandarin Characters & Decomposition
  const PLECO_PACK = [
    { ch: "好", py: "hǎo", tone: 3, ar: "جيد / جميل", en: "good", parts: "女 (امرأة) + 子 (طفل)", compounds: [["你好", "nǐhǎo", "مرحباً"], ["好吃", "hǎochī", "لذيذ"], ["好看", "hǎokàn", "جميل المنظر"]] },
    { ch: "明", py: "míng", tone: 2, ar: "مشرق / واضح", en: "bright / tomorrow", parts: "日 (شمس) + 月 (قمر)", compounds: [["明天", "míngtiān", "غداً"], ["明白", "míngbai", "يفهم"], ["聪明", "cōngming", "ذكي"]] },
    { ch: "休", py: "xiū", tone: 1, ar: "يستريح", en: "rest", parts: "亻 (إنسان) + 木 (شجرة)", compounds: [["休息", "xiūxi", "يرتاح"], ["午休", "wǔxiū", "قيلولة الظهيرة"]] },
    { ch: "爱", py: "ài", tone: 4, ar: "حب / يحب", en: "love", parts: "爫 (حماية) + 冖 + 友 (صديق)", compounds: [["爱好", "àihào", "هواية"], ["可爱", "kě'ài", "لطيف"], ["热爱", "rè'ài", "يعشق"]] },
    { ch: "茶", py: "chá", tone: 2, ar: "شاي", en: "tea", parts: "艹 (عشب) + 人 (إنسان) + 木 (خشب)", compounds: [["绿茶", "lǜchá", "شاي أخضر"], ["茶馆", "cháguǎn", "مقهى شاي"], ["喝茶", "hēchá", "يشرب شاياً"]] },
    { ch: "学", py: "xué", tone: 2, ar: "يتعلم / علم", en: "study / learn", parts: "⺍ + 冖 (سقف) + 子 (طفل)", compounds: [["学习", "xuéxí", "يدرس"], ["学生", "xuésheng", "طالب"], ["大学", "dàxué", "جامعة"]] }
  ];

  // #8 Clozemaster Real-Sentence Context Pack
  const CLOZE_DECK = [
    { lang: "de", before: "Ich möchte heute eine wichtige ", ans: "Entscheidung", after: " treffen.", ar: "أريد اليوم أن أتخذ قراراً مهماً.", opts: ["Entscheidung", "Fenster", "Gabel", "Wolke"] },
    { lang: "fr", before: "Excusez-moi, pourriez-vous ", ans: "répéter", after: " s'il vous plaît ?", ar: "عذراً، هل يمكنك الإعادة من فضلك؟", opts: ["répéter", "dormir", "nager", "tomber"] },
    { lang: "it", before: "Stasera facciamo una ", ans: "passeggiata", after: " in centro.", ar: "هذا المساء نذهب في نزهة بوسط المدينة.", opts: ["passeggiata", "forchetta", "nuvola", "valigia"] },
    { lang: "ru", before: "Мне очень ", ans: "нравится", after: " эта спокойная музыка.", ar: "تعجبني جداً هذه الموسيقى الهادئة.", opts: ["нравится", "бегает", "спит", "пишет"] },
    { lang: "zh", before: "我喜欢在安静的咖啡馆", ans: "看书", after: "。", ar: "أحب أن أقرأ الكتب في مقهى هادئ.", opts: ["看书", "下雨", "飞机", "火车"] },
    { lang: "de", before: "Morgenstund hat ", ans: "Gold", after: " im Mund.", ar: "البركة في البكور.", opts: ["Gold", "Schnee", "Brot", "Salz"] },
    { lang: "fr", before: "Après la pluie, le ", ans: "beau", after: " temps.", ar: "إن مع العسر يسراً (بعد المطر يأتي الطقس الجميل).", opts: ["beau", "froid", "noir", "long"] },
    { lang: "it", before: "Vorrei ", ans: "prenotare", after: " un tavolo per due persone.", ar: "أودّ حجز طاولة لشخصين.", opts: ["prenotare", "dimenticare", "correre", "chiudere"] }
  ];

  // #9 Drops Visual Zero-Keyboard Deck
  const DROPS_DECK = [
    { lang: "de", word: "Der Regen", ar: "المطر", icon: "🌧️", decoys: [["☀️", "الشمس"], ["🌙", "القمر"], ["🌲", "الغابة"]] },
    { lang: "fr", word: "Le croissant", ar: "الكرواسون", icon: "🥐", decoys: [["🍎", "تفاحة"], ["☕", "قهوة"], ["🍰", "كيك"]] },
    { lang: "it", word: "Il treno", ar: "القطار", icon: "🚆", decoys: [["✈️", "طائرة"], ["⛵", "قارب"], ["🚲", "دراجة"]] },
    { lang: "ru", word: "Книга", ar: "الكتاب", icon: "📖", decoys: [["🎸", "غيتار"], ["🔑", "مفتاح"], ["🕰️", "ساعة"]] },
    { lang: "zh", word: "茉莉花茶", ar: "شاي الياسمين", icon: "🍵", decoys: [["🍜", "نودلز"], ["🏔️", "جبل"], ["🏮", "فانوس"]] },
    { lang: "de", word: "Die Bibliothek", ar: "المكتبة", icon: "🏛️", decoys: [["🏖️", "شاطئ"], ["🎭", "مسرح"], ["🏥", "مستشفى"]] }
  ];

  // #10 Duolingo Max Live Voice-to-Voice Personas + "Explain Why"
  const CALL_PERSONAS = {
    fr: {
      name: "👨‍🍳 Henri — نادل مقهى في باريس",
      enName: "👨‍🍳 Henri — Parisian Café Waiter",
      turns: [
        { bot: "Bonjour ! Bienvenue au Café de Flore. Qu'est-ce qui vous ferait plaisir aujourd'hui ?", ar: "مرحباً! أهلاً بك في مقهى دو فلور. ماذا يسعدك أن تطلب اليوم؟", why: "عبارة «Qu'est-ce qui vous ferait plaisir ?» هي الطريقة الباريسية الراقية جداً لقول: ماذا تحب أن تطلب؟ وهي ألطف من «Que voulez-vous ?».", replies: [
          { txt: "Bonjour ! Un café crème et un croissant, s'il vous plaît.", ar: "مرحباً! قهوة بالحليب وكرواسون من فضلك." },
          { txt: "Bonjour ! Je vais prendre un thé à la menthe.", ar: "مرحباً! سآخذ شاياً بالنعناع." }
        ]},
        { bot: "Très bien ! Vous souhaitez vous installer en terrasse ou à l'intérieur ?", ar: "ممتاز! هل تفضّل الجلوس في الشرفة الخارجية أم في الداخل؟", why: "الفعل «souhaiter» (يرغب) أكثر تهذيباً من «vouloir»، و«en terrasse» تعني في الجلسة الخارجية للمقهى.", replies: [
          { txt: "En terrasse, s'il vous plaît, il fait si beau !", ar: "في الشرفة من فضلك، الجو رائع جداً!" },
          { txt: "À l'intérieur près de la fenêtre, merci.", ar: "في الداخل قرب النافذة، شكراً." }
        ]},
        { bot: "Parfait, je vous apporte ça tout de suite. Bonne dégustation !", ar: "رائع، سأحضره لك فوراً. استمتع بوقتك!", why: "«Tout de suite» تُنطق سريعاً بالعامية «toute suite» وتعني حالاً/فوراً.", replies: [
          { txt: "Merci beaucoup, bonne journée !", ar: "شكراً جزيلاً، يوم سعيد!" }
        ]}
      ]
    },
    de: {
      name: "🚆 Lukas — موظف محطة برلين",
      enName: "🚆 Lukas — Berlin Station Agent",
      turns: [
        { bot: "Guten Tag! Wie kann ich Ihnen heute helfen?", ar: "طاب يومك! كيف يمكنني مساعدتك اليوم؟", why: "نستخدم «Ihnen» (حالة Dativ من صيغة الاحترام Sie) لأن الفعل «helfen» يأخذ دائماً حالة Dativ في الألمانية.", replies: [
          { txt: "Guten Tag! Ich möchte eine Fahrkarte nach Hamburg kaufen.", ar: "طاب يومك! أريد شراء تذكرة إلى هامبورغ." },
          { txt: "Entschuldigung, von welchem Gleis fährt der Zug ab?", ar: "عذراً، من أي رصيف يغادر القطار؟" }
        ]},
        { bot: "Der nächste ICE fährt um 14:30 Uhr von Gleis 7 ab. Möchten Sie eine Sitzplatzreservierung?", ar: "قطار ICE القادم يغادر الساعة 2:30 من الرصيف 7. هل تريد حجز مقعد؟", why: "الفعل المنفصل «abfahren» ينقسم فيضع «fährt» في المرتبة الثانية و«ab» في آخر الجملة تماماً!", replies: [
          { txt: "Ja, gern einen Fensterplatz, bitte!", ar: "نعم، مقعد بجانب النافذة من فضلك!" },
          { txt: "Nein danke, nur die einfache Fahrkarte.", ar: "لا شكراً، التذكرة العادية فقط." }
        ]}
      ]
    },
    it: {
      name: "🏨 Sofia — استقبال فندق في روما",
      enName: "🏨 Sofia — Rome Hotel Concierge",
      turns: [
        { bot: "Buongiorno e benvenuti a Roma! Avete una prenotazione?", ar: "صباح الخير وأهلاً بكم في روما! هل لديكم حجز؟", why: "«Avete» صيغة الجمع المهذب أو مخاطبة أكثر من شخص؛ وللفرد الرسمي نقول «Ha una prenotazione?».", replies: [
          { txt: "Buongiorno! Sì, ho una prenotazione per tre notti.", ar: "صباح الخير! نعم، لدي حجز لثلاث ليالٍ." }
        ]},
        { bot: "Perfetto! La vostra camera ha una vista splendida sulla piazza. La colazione è dalle sette alle dieci.", ar: "ممتاز! غرفتكم تطل إطلالة رائعة على الساحة، والإفطار من السابعة حتى العاشرة.", why: "انتبه! «La camera» بالإيطالية تعني غرفة الفندق (وليس كاميرا تصوير كما في الإنجليزية والفرنسية!).", replies: [
          { txt: "Grazie mille! A che ora è il check-out?", ar: "شكراً جزيلاً! في أي ساعة تسجيل المغادرة؟" }
        ]}
      ]
    },
    ru: {
      name: "📚 Olga — بائعة مكتبة في سانت بطرسبرغ",
      enName: "📚 Olga — St. Petersburg Bookseller",
      turns: [
        { bot: "Здравствуйте! Вы ищете какую-то конкретную книгу?", ar: "مرحباً! هل تبحث عن كتاب محدد؟", why: "الفعل «искать» (يبحث) يأخذ المفعول به في حالة النصب «книгу» (بدلاً من книга).", replies: [
          { txt: "Здравствуйте! Посоветуйте, пожалуйста, красивый русский роман.", ar: "مرحباً! انصحيني برواية روسية جميلة من فضلك." }
        ]},
        { bot: "С удовольствием! Начните с рассказов Чехова — они очень живые и понятные.", ar: "بكل سرور! ابدأ بقصص تشيخوف القصيرة — فهي حيّة جداً وسهلة الفهم.", why: "«С удовольствием» (بكل سرور) من أجمل وألطف العبارات اليومية في الروسية.", replies: [
          { txt: "Большое спасибо! Я возьму эту книгу.", ar: "شكراً جزيلاً! سآخذ هذا الكتاب." }
        ]}
      ]
    },
    zh: {
      name: "🍵 Chen — مضيف مقهى شاي في بكين",
      enName: "🍵 Chen — Beijing Teahouse Host",
      turns: [
        { bot: "欢迎光临！请问您今天想喝点什么茶？", ar: "أهلاً وسهلاً بك! أي نوع شاي تود أن تشرب اليوم؟", why: "«欢迎光临 (huānyíng guānglín)» هي التحية الترحيبية الكلاسيكية الراقية عند دخول أي مقهى أو متجر في الصين.", replies: [
          { txt: "您好！请给我一壶茉莉花茶。", ar: "مرحباً! أعطني إبريق شاي ياسمين من فضلك." }
        ]},
        { bot: "好的，请稍等！这是我们今年春天的新茶，非常清香。", ar: "حاضر، لحظة من فضلك! هذا شاي ربيع هذا العام الطازج، عطره نقي جداً.", why: "كلمة «一壶 (yì hú)» تستخدم كلمة القياس «壶» (إبريق) للشاي تماماً مثل «إبريق شاي» في العربية.", replies: [
          { txt: "谢谢，闻起来真香！", ar: "شكراً، رائحته زكية حقاً!" }
        ]}
      ]
    }
  };

  // #12 Babbel Arabic-Speaker Contrastive Coach
  const ARABIC_COACH = [
    { lang: "de", title: "الجنس النحوي في الألمانية مقابل العربية", sample: "die Sonne • der Mond", arTip: "مفاجأة سارة للمتحدث العربي: الشمس بالألمانية مؤنثة (die Sonne) والقمر مذكر (der Mond) تماماً مثل العربية — بعكس الفرنسية والإيطالية!", enTip: "Great news for Arabic speakers: German 'die Sonne' (sun) is feminine and 'der Mond' (moon) is masculine — matching Arabic!" },
    { lang: "ru", title: "الجملة الاسمية الروسية تشبه العربية 100%", sample: "Я врач. Погода прекрасная.", arTip: "في الحاضر الروسي لا يوجد فعل «يكون» (is/are)! تقول «Я врач» (أنا طبيب) و«Погода прекрасная» (الطقس رائع) — نفس تركيب المبتدأ والخبر العربي!", enTip: "Russian omits 'to be' in the present tense — 'Я врач' (I doctor) mirrors Arabic nominal sentences directly!" },
    { lang: "fr", title: "فخ حرفي P/B و V/F للمتحدث العربي", sample: "pain / bain • vin / fin", arTip: "لأن العربية لا تفرق بين P و B، ركّز على نفثة الهواء القوية في «pain» (خبز) حتى لا تتحول إلى «bain» (حمام)، واهتزاز الشفة في «vin» مقابل «fin»!", enTip: "Watch P vs B (pain=bread / bain=bath) and V vs F (vin=wine / fin=end) — practice crisp air release on P!" },
    { lang: "it", title: "تشديد الحروف المزدوجة مثل «الشدّة» العربية!", sample: "casa / cassa • nono / nonno", arTip: "كمتحدث عربي لديك ميزة خارقة في الإيطالية! الإيطاليون يشدّدون الحرف المزدوج تماماً مثل «الشدّة» في العربية: nono (التاسع) ≠ nonno (الجدّ)!", enTip: "Arabic speakers have a superpower in Italian: doubled consonants (nn, ll, tt) work just like Arabic Shadda!" },
    { lang: "zh", title: "كلمات القياس الصينية تشبه «التمييز» العربي", sample: "一本书 • 一杯茶", arTip: "بدلاً من قول «واحد كتاب»، تقول الصينية «واحد [مجلد] كتاب» (一本书) و«واحد [كوب] شاي» (一杯茶) — تخيّلها مثل «كوبُ شايٍ» و«رأسُ غنمٍ» في العربية فتصبح بديهية!", enTip: "Chinese measure words work like Arabic quantifiers: 'one [cup] tea' (一杯茶) and 'one [volume] book' (一本书)." }
  ];

  let bridge = null;
  let lingqMap = loadJson(LINGQ_KEY, {});
  let importedBooks = loadJson(BOOKS_KEY, []);

  // Studio UI State
  let activeSub = "theater"; // theater | shadow | mirror | pleco | diff | cloze | drops | call | coach | lingq
  let activeLang = "fr";
  let theaterVid = THEATER_PRESETS.fr.vid;
  let theaterLines = THEATER_PRESETS.fr.fallback;
  let theaterTitle = THEATER_PRESETS.fr.title;
  let theaterAutoPause = true;
  let theaterPlayer = null;
  let theaterTicker = null;
  let theaterLineIdx = 0;
  let theaterPausedAtIdx = -1;

  let shadowRunning = false;
  let shadowIdx = 0;
  let shadowPhase = "idle"; // idle | listen | speak | repeat

  let mirrorIdx = 0;
  let mirrorRec = null;
  let mirrorChunks = [];
  let mirrorUserUrl = "";
  let mirrorUserBars = [];

  let plecoIdx = 0;
  let clozeIdx = 0;
  let clozeStreak = 0;
  let dropsIdx = 0;
  let dropsScore = 0;
  let dropsSecs = 300;
  let dropsTimer = null;

  let callTurnIdx = 0;
  let callShowWhy = false;
  let callTranscript = "";

  function loadJson(k, fb) {
    try { return JSON.parse(localStorage.getItem(k) || "") || fb; } catch (e) { return fb; }
  }
  function saveJson(k, val) {
    try { localStorage.setItem(k, JSON.stringify(val)); } catch (e) {}
  }
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
  }
  function isAr() {
    return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar");
  }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function langObj(id) { return LANGS.find((l) => l.id === id) || LANGS[0]; }
  function speak(txt, langId, rate = 1.0, cb) {
    const l = langObj(langId);
    if (window.QuinqueAudio) window.QuinqueAudio.speak(txt, l.code, rate, cb ? { onEnd: cb } : {});
  }

  // ===================== #1 LINGQ 4-COLOR WORD KNOWLEDGE API =====================
  function normKey(langId, word) {
    return `${(langId || "de").toLowerCase()}:${String(word || "").trim().toLowerCase()}`;
  }
  function getWordStatus(langId, word) {
    return lingqMap[normKey(langId, word)] || "new"; // new | learn | known
  }
  function setWordStatus(langId, word, status) {
    const k = normKey(langId, word);
    if (status === "new") delete lingqMap[k];
    else lingqMap[k] = status;
    saveJson(LINGQ_KEY, lingqMap);
  }
  function getWordStats(langId) {
    let known = 0, learn = 0;
    const pfx = langId ? `${langId.toLowerCase()}:` : "";
    for (const [k, v] of Object.entries(lingqMap)) {
      if (pfx && !k.startsWith(pfx)) continue;
      if (v === "known") known++;
      else if (v === "learn") learn++;
    }
    return { known, learn };
  }

  // ===================== #3 IMPORT OWN BOOK (TXT / MD / HTML) =====================
  function importPersonalBookFile(ev) {
    const file = ev.target && ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      let text = String(reader.result || "");
      if (file.name.toLowerCase().endsWith(".html") || file.name.toLowerCase().endsWith(".htm")) {
        const tmp = document.createElement("div");
        tmp.innerHTML = text;
        text = tmp.innerText || tmp.textContent || "";
      }
      const rawParas = text.split(/\r?\n\s*\r?\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter((p) => p.length >= 25);
      if (!rawParas.length) return toast(T("لم يُعثر على نص مقروء داخل الملف — جرّب ملف TXT أو MD.", "No readable text found — try a TXT or MD file."), "warn");

      const perPage = 4;
      const pages = [];
      for (let i = 0; i < rawParas.length; i += perPage) {
        pages.push({ orig: rawParas.slice(i, i + perPage), ar: [], en: [] });
      }
      const book = {
        id: `imp_${Date.now()}`,
        lang: activeLang,
        title: file.name.replace(/\.[^.]+$/, ""),
        pages: pages.slice(0, 80),
        createdAt: new Date().toLocaleDateString()
      };
      importedBooks.unshift(book);
      importedBooks = importedBooks.slice(0, 8);
      saveJson(BOOKS_KEY, importedBooks);
      toast(T(`📚 تم استيراد «${book.title}» (${book.pages.length} صفحة) مع تلوين LingQ والترجمة المزدوجة!`, `📚 Imported "${book.title}" (${book.pages.length} pages) with LingQ tracking!`), "ok");
      openImportedBook(book.id, 1);
    };
    reader.readAsText(file);
  }

  async function openImportedBook(bookId, pageNum = 1) {
    const book = importedBooks.find((b) => b.id === bookId);
    if (!book) return;
    const pIdx = Math.min(book.pages.length - 1, Math.max(0, pageNum - 1));
    const pg = book.pages[pIdx];
    if (!pg.ar.length) {
      toast(T("⏳ جاري ترجمة الصفحة للعربية والإنجليزية...", "⏳ Translating page to Arabic & English..."), "info");
      try {
        const res = await fetch("/api/translate_lines", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lines: pg.orig, lang: book.lang })
        });
        const j = await res.json();
        if (j && j.ok && j.lines) {
          pg.ar = j.lines.map((x) => x.ar || "");
          pg.en = j.lines.map((x) => x.en || "");
          saveJson(BOOKS_KEY, importedBooks);
        }
      } catch (e) {}
    }
    if (window.QL && window.QL.openCustomVolume) {
      window.QL.openCustomVolume(book, pIdx + 1);
    } else {
      renderExclusivesView();
    }
  }

  // ===================== #2 YOUTUBE DUAL-SUBTITLE THEATER =====================
  function extractYoutubeId(input) {
    const s = String(input || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  async function loadTheaterVideo(urlOrId) {
    const vid = extractYoutubeId(urlOrId);
    if (!vid) return toast(T("أدخل رابط يوتيوب صحيح (مثل youtube.com/watch?v=...)", "Enter a valid YouTube URL or 11-char ID."), "warn");
    theaterVid = vid;
    theaterLineIdx = 0;
    theaterPausedAtIdx = -1;
    toast(T("🎬 جاري جلب الترجمة المزدوجة للفيديو...", "🎬 Fetching dual subtitles for video..."), "info");
    try {
      const res = await fetch(`/api/yt_captions?v=${encodeURIComponent(vid)}&lang=${encodeURIComponent(activeLang)}`);
      const j = await res.json();
      if (j && j.ok) {
        theaterTitle = j.title || "YouTube Dual-Subtitle Theater";
        theaterLines = (j.lines && j.lines.length) ? j.lines : (THEATER_PRESETS[activeLang] ? THEATER_PRESETS[activeLang].fallback : []);
      }
    } catch (e) {}
    renderExclusivesView();
    mountTheaterPlayer();
  }

  function mountTheaterPlayer() {
    const slot = document.getElementById("qxTheaterSlot");
    if (!slot || !theaterVid) return;
    if (theaterPlayer) { try { theaterPlayer.destroy(); } catch (e) {} theaterPlayer = null; }
    clearInterval(theaterTicker);

    if (window.YT && window.YT.Player) {
      slot.innerHTML = `<div id="qxYtInner"></div>`;
      try {
        theaterPlayer = new window.YT.Player("qxYtInner", {
          width: "100%", height: "100%", videoId: theaterVid,
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
          events: {
            onStateChange: (ev) => {
              if (ev.data === 1) startTheaterTicker();
            }
          }
        });
        return;
      } catch (e) {}
    }
    slot.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(theaterVid)}?rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }

  function startTheaterTicker() {
    clearInterval(theaterTicker);
    theaterTicker = setInterval(() => {
      if (!theaterPlayer || typeof theaterPlayer.getCurrentTime !== "function") return;
      if (theaterPlayer.getPlayerState && theaterPlayer.getPlayerState() !== 1) return;
      const cur = Number(theaterPlayer.getCurrentTime() || 0);
      let idx = 0;
      for (let i = 0; i < theaterLines.length; i++) {
        if (cur >= (theaterLines[i].time || 0) - 0.1) idx = i;
      }
      if (idx !== theaterLineIdx) {
        theaterLineIdx = idx;
        updateTheaterSubUI();
      }
      // Language Reactor Signature: Auto-Pause cleanly at the end of every sentence!
      const ln = theaterLines[theaterLineIdx];
      if (theaterAutoPause && ln && ln.end && cur >= ln.end - 0.15 && theaterPausedAtIdx !== theaterLineIdx) {
        theaterPausedAtIdx = theaterLineIdx;
        try { theaterPlayer.pauseVideo(); } catch (e) {}
        toast(T("⏸️ توقف تلقائي — ردّد الجملة بصوتك ثم اضغط متابعة!", "⏸️ Auto-paused — repeat aloud then resume!"), "info");
      }
    }, 180);
  }

  function updateTheaterSubUI() {
    const ln = theaterLines[theaterLineIdx];
    const box = document.getElementById("qxActiveSubBox");
    if (box && ln) {
      box.innerHTML = `
        <div class="lr-orig ltr-text">${esc(ln.text)}</div>
        <div class="lr-ar">${esc(ln.ar || "")}</div>
        <div class="lr-en ltr-text">${esc(ln.en || "")}</div>
      `;
    }
    document.querySelectorAll("#qxTheaterList .qx-sub-row").forEach((el, i) => el.classList.toggle("active", i === theaterLineIdx));
  }

  // ===================== #7 SMART DIFF-STYLE WRITING CORRECTION (BUSUU) =====================
  function runDiffCorrection() {
    const ta = document.getElementById("qxDiffInput");
    const out = document.getElementById("qxDiffOut");
    const txt = ta ? ta.value.trim() : "";
    if (!txt || !out) return;

    const rules = [
      { re: /\bHeute ich habe\b/gi, rep: "Heute habe ich", note: T("في الألمانية الفعل يقع دائماً في المرتبة الثانية بعد ظرف الزمان (V2 Rule).", "German V2 Rule: the verb must stay in 2nd position after 'Heute'.") },
      { re: /\bMorgen ich gehe\b/gi, rep: "Morgen gehe ich", note: T("في الألمانية نقدم الفعل قبل الضمير بعد ظرف الزمان «Morgen».", "German V2 Rule: invert subject & verb after 'Morgen'.") },
      { re: /\bje suis (\d+) ans\b/gi, rep: "j'ai $1 ans", note: T("في الفرنسية نستخدم فعل الملكية «avoir» للعمر (j'ai ... ans) وليس «être».", "French uses 'avoir' (to have) for age: j'ai … ans.") },
      { re: /\bune café\b/gi, rep: "un café", note: T("كلمة «café» مذكرة بالفرنسية (un café).", "'Café' is masculine in French: un café.") },
      { re: /\bio sono (\d+) anni\b/gi, rep: "io ho $1 anni", note: T("في الإيطالية نستخدم «avere» للعمر (ho ... anni).", "Italian uses 'avere' for age: ho … anni.") },
      { re: /\bich bekommen\b/gi, rep: "ich bekomme", note: T("تصريف الفعل مع ich ينتهي بـ -e (ich bekomme).", "With 'ich', German verbs end in -e: ich bekomme.") },
      { re: /\bя есть студент\b/gi, rep: "я студент", note: T("في الحاضر الروسي نحذف فعل «есть» تماماً مثل الجملة الاسمية العربية!", "Russian omits 'есть' (is/am) in the present tense.") }
    ];

    let html = esc(txt);
    const notes = [];
    rules.forEach((r) => {
      if (r.re.test(txt)) {
        html = html.replace(r.re, (m) => `<span class="diff-del">${esc(m)}</span> <span class="diff-add">${esc(m.replace(r.re, r.rep))}</span>`);
        notes.push(r.note);
      }
    });

    if (!notes.length) {
      out.innerHTML = `<div class="qx-diff-res ok">✅ <strong>${T("صياغة ممتازة وطبيعية!", "Clean, natural phrasing!")}</strong><div class="ltr-text" style="margin-top:6px;">${html}</div><button type="button" class="mini navy" style="margin-top:8px;" onclick="QX.speak('${esc(txt).replace(/'/g, "\\'")}', '${activeLang}')">🔊 ${T("اسمع جملتك بالنطق الأصلي", "Hear Native Pronunciation")}</button></div>`;
    } else {
      out.innerHTML = `<div class="qx-diff-res"><div class="ltr-text" style="font-size:1.02rem;line-height:1.8;">${html}</div><ul style="margin:8px 0 0;padding-inline-start:18px;font-size:0.84rem;">${notes.map((n) => `<li>💡 ${esc(n)}</li>`).join("")}</ul></div>`;
    }
  }

  // ===================== MAIN VIEW RENDER =====================
  function renderExclusivesView() {
    const host = document.getElementById("exclusivesHost");
    if (!host) return;
    const stats = getWordStats();

    const tabs = [
      { id: "theater", icon: "🎬", ar: "مسرح اليوتيوب المزدوج (#2)", en: "Dual-Sub Theater" },
      { id: "lingq", icon: "🎨", ar: "كلماتك المتقنة + كتبك (#1/#3)", en: "LingQ & My Books" },
      { id: "shadow", icon: "🗣️", ar: "الطلاقة بالظلّ (#4)", en: "Shadowing" },
      { id: "mirror", icon: "🎙️", ar: "مرآة الموجة الصوتية (#5)", en: "Voice Mirror" },
      { id: "pleco", icon: "🀄", ar: "نغمات ورسم الصينية (#6)", en: "Pleco Hanzi" },
      { id: "diff", icon: "✍️", ar: "تصحيح Diff (#7)", en: "Diff Corrector" },
      { id: "cloze", icon: "⚡", ar: "سياق Clozemaster (#8)", en: "Context Cloze" },
      { id: "drops", icon: "💧", ar: "5 دقائق بصرية (#9)", en: "Drops 5-Min" },
      { id: "call", icon: "📞", ar: "مكالمة صوتية حيّة (#10)", en: "Live Voice Call" },
      { id: "coach", icon: "🎯", ar: "مدرّب متحدثي العربية (#12)", en: "Arabic Coach" }
    ];

    host.innerHTML = `
      <div class="lounge-hero">
        <div>
          <div class="lounge-kicker">⭐ ${T("الميزات الحصرية الـ 12 من أشهر تطبيقات اللغات العالمية", "12 WORLD-APP SIGNATURE EXCLUSIVES STUDIO")}</div>
          <h2 class="lounge-h2">${T("أقوى 12 تجربة عالمية مدمجة في مكان واحد", "LingQ • Language Reactor • Pleco • Glossika • Drops • Duolingo Max")}</h2>
          <p class="lounge-sub">${T(`كلماتك المتقنة حالياً: ${stats.known} ✓ • قيد التعلم: ${stats.learn} ★ • كتبك المستوردة: ${importedBooks.length}`, `Known Words: ${stats.known} ✓ • Learning: ${stats.learn} ★ • Imported Books: ${importedBooks.length}`)}</p>
        </div>
        <div class="lounge-lang-pills">
          ${LANGS.map((l) => `<button type="button" class="l-lang-pill ${activeLang === l.id ? "active" : ""}" onclick="QX.setLang('${l.id}')">${l.flag} ${isAr() ? l.ar : l.en}</button>`).join("")}
        </div>
      </div>

      <div class="qx-tabs-bar">
        ${tabs.map((tb) => `
          <button type="button" class="mini ${activeSub === tb.id ? "navy" : ""}" onclick="QX.setSub('${tb.id}')">${tb.icon} ${isAr() ? tb.ar : tb.en}</button>
        `).join("")}
      </div>

      <div id="qxSubHost"></div>
    `;

    const subHost = document.getElementById("qxSubHost");
    if (activeSub === "theater") renderTheater(subHost);
    else if (activeSub === "lingq") renderLingqAndBooks(subHost);
    else if (activeSub === "shadow") renderShadowing(subHost);
    else if (activeSub === "mirror") renderVoiceMirror(subHost);
    else if (activeSub === "pleco") renderPleco(subHost);
    else if (activeSub === "diff") renderDiff(subHost);
    else if (activeSub === "cloze") renderCloze(subHost);
    else if (activeSub === "drops") renderDrops(subHost);
    else if (activeSub === "call") renderLiveCall(subHost);
    else renderArabicCoach(subHost);
  }

  function renderTheater(host) {
    const curLn = theaterLines[theaterLineIdx] || theaterLines[0] || { text: "", ar: "", en: "" };
    host.innerHTML = `
      <div class="pro-card">
        <h3>🎬 ${T("مسرح اليوتيوب بالترجمة المزدوجة + التوقف التلقائي (Language Reactor)", "Dual-Subtitle YouTube Theater + Auto-Pause")}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <input id="qxYtUrlIn" class="input-field ltr-text" style="flex:1;min-width:240px;" placeholder="https://www.youtube.com/watch?v=..." />
          <button type="button" class="navy" onclick="QX.loadTheaterVideo(document.getElementById('qxYtUrlIn').value)">▶ ${T("فتح الفيديو بترجمة مزدوجة", "Load Dual-Sub Video")}</button>
          <button type="button" class="mini ${theaterAutoPause ? "navy" : ""}" onclick="QX.toggleAutoPause()">${theaterAutoPause ? T("⏸️ التوقف التلقائي بعد كل جملة: مفعّل", "⏸️ Auto-Pause Per Line: ON") : T("▶ تشغيل متواصل", "▶ Continuous Play")}</button>
        </div>
        <div class="pro-grid-2">
          <div>
            <div class="p19-yt-wrap" id="qxTheaterSlot"></div>
            <div class="lr-screen" id="qxActiveSubBox" style="margin-top:10px;">
              <div class="lr-orig ltr-text">${esc(curLn.text)}</div>
              <div class="lr-ar">${esc(curLn.ar || "")}</div>
              <div class="lr-en ltr-text">${esc(curLn.en || "")}</div>
            </div>
          </div>
          <div class="qx-sub-list" id="qxTheaterList">
            ${theaterLines.map((ln, idx) => `
              <div class="qx-sub-row ${idx === theaterLineIdx ? "active" : ""}" onclick="QX.jumpTheaterLine(${idx})">
                <div class="ltr-text"><strong>${esc(ln.text)}</strong></div>
                <div style="font-size:0.82rem;color:var(--teal);">${esc(ln.ar || "")}</div>
                <div class="ltr-text" style="font-size:0.76rem;color:var(--muted);">${esc(ln.en || "")}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    setTimeout(mountTheaterPlayer, 40);
  }

  function renderLingqAndBooks(host) {
    const allStats = LANGS.map((l) => Object.assign({}, l, getWordStats(l.id)));
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🎨 ${T("إحصائيات كلماتك المتقنة بنظام LingQ (4 ألوان حية)", "LingQ Known-Word Mastery Across 5 Languages")}</h3>
          <p class="subtitle">${T("فعّل زر «🎨 تلوين LingQ» داخل أي رواية لتتلوّن الكلمات تلقائياً: أزرق (جديدة) • ذهبي (قيد التعلم) • أبيض نظيف (متقنة ✓).", "Toggle 'LingQ Colors' inside any novel: Blue (New) • Gold (Learning) • Clean (Known ✓).")}</p>
          <div class="proverb-list">
            ${allStats.map((s) => `
              <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${s.flag} ${isAr() ? s.ar : s.en}</strong>
                <div style="display:flex;gap:8px;">
                  <span class="bt-badge">🟢 ${T("متقنة", "Known")}: <b>${s.known}</b></span>
                  <span class="bt-badge">🟡 ${T("قيد التعلم", "Learning")}: <b>${s.learn}</b></span>
                </div>
              </div>
            `).join("")}
          </div>
          <button type="button" class="navy" style="margin-top:12px;" onclick="QL.setSubtab('novels'); switchView('lounge')">📖 ${T("افتح الروايات مع تلوين LingQ", "Open Novels with LingQ Colors")}</button>
        </div>

        <div class="pro-card">
          <h3>📥 ${T("استيراد كتبك وملفاتك الخاصة (Readlang / Migaku)", "Import Your Own Books & Articles (TXT / MD / HTML)")}</h3>
          <p class="subtitle">${T("ارفع أي كتاب أو مقال من جهازك ليُفتح فوراً ككتاب عمودي مفتوح بترجمة مزدوجة عربية وإنجليزية ونطق فوري!", "Drop any TXT, Markdown, or HTML file to turn it into an interactive tall vertical book with dual translation & audio!")}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
            <button type="button" class="navy" onclick="document.getElementById('qxBookImportIn').click()">📂 ${T("اختر كتاباً أو مقالاً من جهازك", "Choose Book / Article File")}</button>
            <input id="qxBookImportIn" type="file" accept=".txt,.md,.html,.htm" style="display:none" onchange="QX.importPersonalBookFile(event)" />
          </div>
          <div class="proverb-list">
            ${importedBooks.length ? importedBooks.map((b) => `
              <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;">
                <div><strong>${langObj(b.lang).flag} ${esc(b.title)}</strong> <small>(${b.pages.length} ${T("صفحة", "pages")})</small></div>
                <button type="button" class="mini navy" onclick="QX.openImportedBook('${b.id}', 1)">📖 ${T("قراءة", "Read")}</button>
              </div>
            `).join("") : `<p class="subtitle">${T("لم تستورد كتباً شخصية بعد — جرّب رفع أي ملف نصي الآن!", "No imported books yet — upload any TXT/MD file!")}</p>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderShadowing(host) {
    const list = SHADOW_SENTENCES[activeLang] || SHADOW_SENTENCES.fr;
    const cur = list[shadowIdx % list.length];
    host.innerHTML = `
      <div class="pro-card" style="text-align:center;">
        <h3>🗣️ ${T("مدرّب الطلاقة بالظلّ والتنفس — بدون لمس الشاشة (Glossika & Pimsleur)", "Hands-Free Shadowing & Breathing Fluency Trainer")}</h3>
        <p class="subtitle">${T("استمع للجملة الأصلية ← ردّدها بصوتك خلال موجة التنفس (3 ثوانٍ) ← اسمعها مجدداً للتثبيت!", "Listen to native audio → Repeat aloud during the 3-second breathing wave → Hear confirmation!")}</p>
        <div class="qx-shadow-stage">
          <div class="qx-breath-ring ${shadowPhase}">${shadowPhase === "speak" ? "🎙️" : shadowPhase === "listen" ? "🔊" : "🗣️"}</div>
          <div class="ltr-text" style="font-size:1.35rem;font-weight:800;margin:10px 0;">${esc(cur[0])}</div>
          <div style="font-size:0.95rem;color:var(--teal);font-weight:700;">${esc(cur[1])}</div>
          <div class="ltr-text" style="font-size:0.84rem;color:var(--muted);font-style:italic;">${esc(cur[2])}</div>
          <div id="qxShadowStatus" class="bt-badge" style="margin:12px auto;display:inline-block;">${shadowRunning ? (shadowPhase === "speak" ? T("🎙️ دورك الآن — انطق الجملة بصوت عالٍ!", "🎙️ Your turn — speak aloud now!") : T("🔊 استمع بتركيز...", "🔊 Listen closely...")) : T("جاهز للبدء", "Ready")}</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="navy" onclick="QX.toggleShadowing()">${shadowRunning ? T("⏹️ إيقاف الجلسة", "⏹️ Stop Session") : T("▶ ابدأ جلسة الظلّ التلقائية", "▶ Start Hands-Free Shadowing")}</button>
            <button type="button" class="mini" onclick="QX.stepShadow(1)">${T("الجملة التالية ›", "Next Sentence ›")}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderVoiceMirror(host) {
    const list = SHADOW_SENTENCES[activeLang] || SHADOW_SENTENCES.fr;
    const cur = list[mirrorIdx % list.length];
    const natBars = [16, 28, 42, 24, 52, 60, 34, 48, 22, 56, 40, 30, 44, 18, 36, 26, 46, 20];
    const usrBars = mirrorUserBars.length ? mirrorUserBars : [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8];
    host.innerHTML = `
      <div class="pro-card">
        <h3>🎙️ ${T("مرآة الموجة الصوتية: صوت المتحدث الأصلي مقابل صوتك (Speechling & ELSA)", "Voice Waveform Mirror: Native vs. Your Voice")}</h3>
        <div class="prov-item" style="margin:10px 0;">
          <strong class="ltr-text" style="font-size:1.12rem;">${esc(cur[0])}</strong>
          <div style="color:var(--muted);">${esc(cur[1])} • ${esc(cur[2])}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <button type="button" class="mini navy" onclick="QX.speak('${esc(cur[0]).replace(/'/g, "\\'")}', '${activeLang}')">🔊 ${T("1. اسمع الأصلي", "1. Hear Native")}</button>
          <button type="button" id="qxMirrorRecBtn" class="navy" onclick="QX.toggleMirrorRecord()">🔴 ${T("2. سجّل صوتك", "2. Record Your Voice")}</button>
          ${mirrorUserUrl ? `<button type="button" class="mini" onclick="QX.playMirrorCompare()">🔁 ${T("3. مقارنة متعاقبة (الأصلي ← صوتك)", "3. Play Native → You")}</button>` : ""}
          <button type="button" class="mini" onclick="QX.nextMirror()">${T("جملة أخرى ›", "Next ›")}</button>
        </div>
        <div class="qx-wf-card">
          <div class="qx-wf-lbl">🎙️ ${T("موجة المتحدث الأصلي (Native):", "Native Speaker Waveform:")}</div>
          <div class="qx-wf-bars">${natBars.map((h) => `<span style="height:${Math.round(h * 0.6)}px;background:#0f4c3a;"></span>`).join("")}</div>
          <div class="qx-wf-lbl" style="margin-top:10px;">🌟 ${T("موجة صوتك الحقيقية (You):", "Your Recorded Waveform:")}</div>
          <div class="qx-wf-bars">${usrBars.map((h) => `<span style="height:${Math.max(5, Math.round(h * 0.6))}px;background:#d9b36c;"></span>`).join("")}</div>
          ${mirrorUserUrl ? `<audio controls src="${mirrorUserUrl}" style="width:100%;margin-top:10px;height:34px;"></audio>` : ""}
        </div>
      </div>
    `;
  }

  function renderPleco(host) {
    const cur = PLECO_PACK[plecoIdx % PLECO_PACK.length];
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🀄 ${T("تلوين نغمات الصينية + التشريح الكامل (أسلوب Pleco)", "Pleco Tone-Colored Mandarin & Character Decomposition")}</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            ${PLECO_PACK.map((p, i) => `<button type="button" class="mini ${i === plecoIdx ? "navy" : ""}" onclick="QX.selectPleco(${i})"><span class="pleco-t${p.tone}" style="font-size:1.1rem;">${p.ch}</span> ${p.py}</button>`).join("")}
          </div>
          <div class="qx-pleco-hero" onclick="QX.speak('${cur.ch}', 'zh')">
            <div class="pleco-big pleco-t${cur.tone}">${cur.ch}</div>
            <div>
              <div style="font-size:1.25rem;font-weight:800;" class="pleco-t${cur.tone}">${cur.py} (${T("نغمة", "Tone")} ${cur.tone})</div>
              <div style="font-weight:700;">${esc(cur.ar)} — ${esc(cur.en)}</div>
              <div class="subtitle">🧩 ${T("التشريح:", "Breakdown:")} ${esc(cur.parts)}</div>
            </div>
          </div>
          <div style="margin-top:10px;">
            <strong>${T("كلمات مركّبة تحتوي هذا الرمز:", "Compound Words:")}</strong>
            <div class="rad-ex" style="margin-top:6px;">
              ${cur.compounds.map((c) => `<button type="button" class="mini" onclick="QX.speak('${c[0]}', 'zh')">🔊 <b>${c[0]}</b> (${c[1]}) — ${c[2]}</button>`).join("")}
            </div>
          </div>
        </div>

        <div class="pro-card">
          <h3>✍️ ${T("لوحة الرسم اليدوي للرموز الصينية", "Interactive Chinese Handwriting Canvas")}</h3>
          <p class="subtitle">${T("ارسم الرمز بالماوس أو الإصبع فوق الشبكة الإرشادية (اللون يطابق نغمة الرمز).", "Draw the character with mouse or touch over the guide grid.")}</p>
          <canvas id="qxPlecoCanvas" class="qx-pleco-canvas" width="360" height="210"></canvas>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button type="button" class="mini" onclick="QX.clearPlecoCanvas()">🧹 ${T("مسح اللوحة", "Clear")}</button>
            <button type="button" class="mini navy" onclick="QX.speak('${cur.ch}', 'zh')">🔊 ${T("نطق الرمز", "Pronounce")}</button>
          </div>
        </div>
      </div>
    `;
    setTimeout(initPlecoCanvas, 40);
  }

  function initPlecoCanvas() {
    const c = document.getElementById("qxPlecoCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cur = PLECO_PACK[plecoIdx % PLECO_PACK.length];
    const colors = { 1: "#0f766e", 2: "#2563eb", 3: "#d97706", 4: "#dc2626" };
    // Draw faint watermark character + guide crosshairs
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(15,76,58,0.14)";
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(c.width / 2, 0); ctx.lineTo(c.width / 2, c.height); ctx.moveTo(0, c.height / 2); ctx.lineTo(c.width, c.height / 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(15,76,58,0.09)";
    ctx.font = "bold 148px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(cur.ch, c.width / 2, c.height / 2 + 6);

    ctx.strokeStyle = colors[cur.tone] || "#0f4c3a";
    ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.lineJoin = "round";
    let drawing = false;
    const getPos = (e) => {
      const r = c.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return [(t.clientX - r.left) * (c.width / r.width), (t.clientY - r.top) * (c.height / r.height)];
    };
    c.onmousedown = c.ontouchstart = (e) => { drawing = true; const [x, y] = getPos(e); ctx.beginPath(); ctx.moveTo(x, y); };
    c.onmousemove = c.ontouchmove = (e) => { if (!drawing) return; e.preventDefault(); const [x, y] = getPos(e); ctx.lineTo(x, y); ctx.stroke(); };
    c.onmouseup = c.onmouseleave = c.ontouchend = () => { drawing = false; };
  }

  function renderDiff(host) {
    host.innerHTML = `
      <div class="pro-card">
        <h3>✍️ ${T("تصحيح الكتابة بأسلوب التعديلات الملونة (Busuu & LangCorrect)", "Diff-Style Natural Writing Correction Studio")}</h3>
        <p class="subtitle">${T("اكتب جملة أو جرّب مثالاً سريعاً لترى الشطب الأحمر + الصياغة الطبيعية بالأخضر مع شرح السبب:", "Write a sentence or try a quick sample to see red/green Diff corrections & explanations:")}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button type="button" class="mini" onclick="document.getElementById('qxDiffInput').value='Heute ich habe einen Kaffee getrunken.'; QX.runDiffCorrection()">🇩🇪 Heute ich habe...</button>
          <button type="button" class="mini" onclick="document.getElementById('qxDiffInput').value='Bonjour, je suis 25 ans et je veux une café.'; QX.runDiffCorrection()">🇫🇷 je suis 25 ans...</button>
          <button type="button" class="mini" onclick="document.getElementById('qxDiffInput').value='Ciao, io sono 24 anni.'; QX.runDiffCorrection()">🇮🇹 io sono 24 anni...</button>
          <button type="button" class="mini" onclick="document.getElementById('qxDiffInput').value='Привет, я есть студент.'; QX.runDiffCorrection()">🇷🇺 я есть студент...</button>
        </div>
        <textarea id="qxDiffInput" class="input-field ltr-text" rows="3" placeholder="Heute ich habe einen Kaffee getrunken."></textarea>
        <button type="button" class="navy" style="margin-top:8px;" onclick="QX.runDiffCorrection()">✨ ${T("تصحيح فوري بالألوان", "Check & Show Diff")}</button>
        <div id="qxDiffOut" style="margin-top:12px;"></div>
      </div>
    `;
  }

  function renderCloze(host) {
    const cur = CLOZE_DECK[clozeIdx % CLOZE_DECK.length];
    const fullSent = `${cur.before}${cur.ans}${cur.after}`;
    host.innerHTML = `
      <div class="pro-card" style="text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;">⚡ ${T("تحدّي السياق الحي (Clozemaster)", "Real-Sentence Context Cloze")}</h3>
          <span class="bt-badge">🔥 ${T("سلسلة متتالية", "Streak")}: <strong>${clozeStreak}</strong></span>
        </div>
        <div class="ltr-text" style="font-size:1.3rem;font-weight:800;margin:14px 0;">
          ${langObj(cur.lang).flag} ${esc(cur.before)}<span class="qx-gap" id="qxClozeGap">______</span>${esc(cur.after)}
        </div>
        <div style="color:var(--muted);margin-bottom:14px;">${esc(cur.ar)}</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${cur.opts.map((o) => `<button type="button" class="mini" style="font-size:0.95rem;padding:8px 16px;" onclick="QX.pickCloze('${esc(o).replace(/'/g, "\\'")}', '${esc(cur.ans).replace(/'/g, "\\'")}', '${esc(fullSent).replace(/'/g, "\\'")}', '${cur.lang}')">${esc(o)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  function renderDrops(host) {
    const cur = DROPS_DECK[dropsIdx % DROPS_DECK.length];
    const allOpts = [[cur.icon, cur.ar, true]].concat(cur.decoys.map((d) => [d[0], d[1], false]))
      .sort((a, b) => a[1].localeCompare(b[1]));
    const mm = Math.floor(dropsSecs / 60), ss = dropsSecs % 60;
    host.innerHTML = `
      <div class="pro-card" style="text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">💧 ${T("جلسة 5 دقائق بصرية بلمسة واحدة (Drops)", "Drops 5-Minute Zero-Keyboard Visual Sprint")}</h3>
          <span class="bt-badge">⏱️ ${mm}:${ss < 10 ? "0" : ""}${ss} • ⭐ ${dropsScore}</span>
        </div>
        <button type="button" class="navy" style="font-size:1.25rem;padding:10px 22px;border-radius:99px;margin:8px 0;" onclick="QX.speak('${esc(cur.word).replace(/'/g, "\\'")}', '${cur.lang}')">
          🔊 ${langObj(cur.lang).flag} <span class="ltr-text">${esc(cur.word)}</span>
        </button>
        <div class="qx-drops-grid">
          ${allOpts.map((opt) => `
            <button type="button" class="qx-drop-card" onclick="QX.pickDrop(${opt[2] ? 1 : 0}, '${esc(cur.word).replace(/'/g, "\\'")}', '${cur.lang}')">
              <div class="qxd-ico">${opt[0]}</div>
              <div class="qxd-lbl">${esc(opt[1])}</div>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderLiveCall(host) {
    const persona = CALL_PERSONAS[activeLang] || CALL_PERSONAS.fr;
    const turn = persona.turns[callTurnIdx % persona.turns.length];
    host.innerHTML = `
      <div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">📞 ${isAr() ? persona.name : persona.enName} (Duolingo Max)</h3>
          <button type="button" class="mini" onclick="QX.resetCall()">↻ ${T("إعادة المكالمة", "Restart Call")}</button>
        </div>
        <div class="qx-call-bubble">
          <div class="ltr-text" style="font-size:1.15rem;font-weight:800;">${esc(turn.bot)}</div>
          <div style="color:var(--muted);margin-top:4px;">${esc(turn.ar)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="mini navy" onclick="QX.speak('${esc(turn.bot).replace(/'/g, "\\'")}', '${activeLang}')">🔊 ${T("اسمع الشخصية", "Hear Persona")}</button>
            <button type="button" class="mini" onclick="QX.toggleCallWhy()">💡 ${T("اشرح لي لماذا؟", "Explain Why?")}</button>
            <button type="button" class="mini" onclick="QX.startCallMic()">🎙️ ${T("ردّ بصوتك بالمايك", "Reply by Mic")}</button>
          </div>
          ${callShowWhy ? `<div class="note-box" style="margin-top:10px;margin-bottom:0;">💡 ${esc(turn.why)}</div>` : ""}
          ${callTranscript ? `<div class="bt-badge" style="margin-top:8px;">🎙️ ${T("ما قلته:", "You said:")} ${esc(callTranscript)}</div>` : ""}
        </div>
        <div style="margin-top:12px;">
          <strong>${T("أو اختر ردّك لتنطقه وتكمل المكالمة:", "Or choose your spoken reply:")}</strong>
          <div class="proverb-list" style="margin-top:6px;">
            ${turn.replies.map((rp) => `
              <button type="button" class="prov-item" style="text-align:start;" onclick="QX.sendCallReply('${esc(rp.txt).replace(/'/g, "\\'")}')">
                <strong class="ltr-text">🗣️ ${esc(rp.txt)}</strong>
                <div style="color:var(--muted);">${esc(rp.ar)}</div>
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderArabicCoach(host) {
    host.innerHTML = `
      <div class="pro-card">
        <h3>🎯 ${T("مدرّب الأخطاء الخاصة بمتحدثي العربية (Babbel Contrastive Coach)", "Arabic-Speaker Contrastive Coach (5 Languages)")}</h3>
        <div class="pro-grid-2" style="margin-top:10px;">
          ${ARABIC_COACH.map((item) => `
            <div class="etym-card" style="cursor:pointer;" onclick="QX.speak('${esc(item.sample.replace(/•/g, ",")).replace(/'/g, "\\'")}', '${item.lang}')">
              <div class="etym-head"><strong>${langObj(item.lang).flag} ${esc(item.title)}</strong><span>🔊</span></div>
              <div class="ltr-text" style="font-weight:800;color:var(--emerald);margin:4px 0;">${esc(item.sample)}</div>
              <div style="font-size:0.84rem;line-height:1.6;">${esc(isAr() ? item.arTip : item.enTip)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // ===================== PUBLIC API (window.QX) =====================
  const QX = {
    init(b) { bridge = b; },
    renderExclusivesView,
    getWordStatus,
    setWordStatus,
    getWordStats,
    importPersonalBookFile,
    openImportedBook,
    loadTheaterVideo,
    runDiffCorrection,
    speak,
    setSub(s) {
      activeSub = s;
      shadowRunning = false;
      clearInterval(theaterTicker);
      clearInterval(dropsTimer);
      if (s === "drops") {
        dropsTimer = setInterval(() => {
          if (dropsSecs > 0) dropsSecs--;
          if (activeSub === "drops") renderExclusivesView();
        }, 1000);
      }
      renderExclusivesView();
    },
    setLang(l) {
      activeLang = l;
      shadowIdx = 0; mirrorIdx = 0; callTurnIdx = 0; callShowWhy = false; callTranscript = "";
      const p = THEATER_PRESETS[l] || THEATER_PRESETS.fr;
      theaterVid = p.vid; theaterLines = p.fallback; theaterTitle = p.title; theaterLineIdx = 0;
      renderExclusivesView();
    },
    toggleAutoPause() { theaterAutoPause = !theaterAutoPause; theaterPausedAtIdx = -1; renderExclusivesView(); },
    jumpTheaterLine(idx) {
      theaterLineIdx = idx; theaterPausedAtIdx = -1;
      const ln = theaterLines[idx];
      updateTheaterSubUI();
      if (ln && theaterPlayer && typeof theaterPlayer.seekTo === "function") {
        try { theaterPlayer.seekTo(ln.time || 0, true); theaterPlayer.playVideo(); } catch (e) {}
      } else if (ln) speak(ln.text, activeLang);
    },
    toggleShadowing() {
      shadowRunning = !shadowRunning;
      if (!shadowRunning) { shadowPhase = "idle"; if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech(); renderExclusivesView(); return; }
      const step = () => {
        if (!shadowRunning) return;
        const list = SHADOW_SENTENCES[activeLang] || SHADOW_SENTENCES.fr;
        const cur = list[shadowIdx % list.length];
        shadowPhase = "listen";
        renderExclusivesView();
        speak(cur[0], activeLang, 0.92, () => {
          if (!shadowRunning) return;
          shadowPhase = "speak";
          renderExclusivesView();
          setTimeout(() => {
            if (!shadowRunning) return;
            shadowPhase = "repeat";
            speak(cur[0], activeLang, 1.0, () => {
              if (!shadowRunning) return;
              shadowIdx = (shadowIdx + 1) % list.length;
              setTimeout(step, 900);
            });
          }, 3000);
        });
      };
      step();
    },
    stepShadow(d) { shadowIdx = (shadowIdx + d + 5) % 5; renderExclusivesView(); },
    async toggleMirrorRecord() {
      const btn = document.getElementById("qxMirrorRecBtn");
      if (mirrorRec && mirrorRec.state === "recording") {
        mirrorRec.stop();
        if (btn) btn.textContent = "🔴 " + T("2. سجّل صوتك", "2. Record Your Voice");
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast("Microphone unavailable", "warn");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mirrorChunks = [];
        mirrorRec = new MediaRecorder(stream);
        mirrorRec.ondataavailable = (e) => { if (e.data.size) mirrorChunks.push(e.data); };
        mirrorRec.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(mirrorChunks, { type: "audio/webm" });
          mirrorUserUrl = URL.createObjectURL(blob);
          // Compute real amplitude bars from the user's recorded voice!
          try {
            const AC = window.AudioContext || window.webkitAudioContext;
            const ctx = new AC();
            const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
            const ch = buf.getChannelData(0);
            const buckets = 18;
            const step = Math.max(1, Math.floor(ch.length / buckets));
            mirrorUserBars = [];
            for (let i = 0; i < buckets; i++) {
              let peak = 0;
              for (let j = 0; j < step; j += 12) peak = Math.max(peak, Math.abs(ch[i * step + j] || 0));
              mirrorUserBars.push(Math.min(60, Math.max(10, Math.round(peak * 110))));
            }
            ctx.close();
          } catch (e) {
            mirrorUserBars = [18, 30, 44, 28, 50, 56, 36, 42, 24, 52, 38, 28, 40, 22, 34, 26, 40, 18];
          }
          renderExclusivesView();
          toast(T("🎙️ تم رسم موجتك الصوتية الحقيقية! اضغط مقارنة للاستماع.", "🎙️ Your real voice waveform is ready!"), "ok");
        };
        mirrorRec.start();
        if (btn) btn.textContent = "⏹️ " + T("إيقاف التسجيل", "Stop Recording");
      } catch (e) {
        toast(T("يرجى السماح بصلاحية الميكروفون في Safari.", "Please allow Microphone access in Safari."), "warn");
      }
    },
    playMirrorCompare() {
      const list = SHADOW_SENTENCES[activeLang] || SHADOW_SENTENCES.fr;
      const cur = list[mirrorIdx % list.length];
      speak(cur[0], activeLang, 1.0, () => {
        if (mirrorUserUrl) {
          const a = new Audio(mirrorUserUrl);
          a.play().catch(() => {});
        }
      });
    },
    nextMirror() { mirrorIdx = (mirrorIdx + 1) % 5; mirrorUserUrl = ""; mirrorUserBars = []; renderExclusivesView(); },
    selectPleco(i) { plecoIdx = i; renderExclusivesView(); },
    clearPlecoCanvas() { initPlecoCanvas(); },
    pickCloze(opt, ans, fullSent, lang) {
      const gap = document.getElementById("qxClozeGap");
      if (opt === ans) {
        clozeStreak++;
        if (gap) { gap.textContent = ans; gap.classList.add("ok"); }
        speak(fullSent, lang);
        toast(`✅ ${T("ممتاز!", "Spot on!")}`, "ok");
        setTimeout(() => { clozeIdx++; renderExclusivesView(); }, 1200);
      } else {
        clozeStreak = 0;
        toast(T("جرّب خياراً آخر من السياق!", "Try another context choice!"), "warn");
      }
    },
    pickDrop(ok, word, lang) {
      if (ok) {
        dropsScore++;
        speak(word, lang);
        if (window.QuinqueAudio) window.QuinqueAudio.playChime("correct");
        dropsIdx++;
        renderExclusivesView();
      } else {
        if (window.QuinqueAudio) window.QuinqueAudio.playChime("wrong");
        toast(T("حاول مجدداً — استمع للنطق!", "Try again — listen closely!"), "warn");
      }
    },
    toggleCallWhy() { callShowWhy = !callShowWhy; renderExclusivesView(); },
    resetCall() { callTurnIdx = 0; callShowWhy = false; callTranscript = ""; renderExclusivesView(); },
    sendCallReply(txt) {
      speak(txt, activeLang, 1.0, () => {
        callTurnIdx++;
        callShowWhy = false;
        callTranscript = txt;
        renderExclusivesView();
        const persona = CALL_PERSONAS[activeLang] || CALL_PERSONAS.fr;
        const nextTurn = persona.turns[callTurnIdx % persona.turns.length];
        if (nextTurn) setTimeout(() => speak(nextTurn.bot, activeLang), 350);
      });
    },
    startCallMic() {
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Rec) return toast(T("اختر ردّك من القائمة أدناه أو استخدم ميكروفون Safari.", "Choose a reply below or enable Safari Speech Recognition."), "info");
      const rec = new Rec();
      rec.lang = langObj(activeLang).code;
      rec.onresult = (ev) => {
        const heard = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
        if (heard) QX.sendCallReply(heard);
      };
      rec.start();
      toast(T("🎙️ استمع إليك الآن... تحدّث!", "🎙️ Listening now... speak!"), "info");
    }
  };

  window.QX = QX;
  window.QuinqueExclusives = QX;
})();
