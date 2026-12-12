/* Quinque Linguae — Curated Dataset for the 91 Approved World-App Signature Exclusives */
(function () {
  "use strict";

  window.WORLD_91_PACK = {
    // #3 Praktika Profession Avatars
    avatars: [
      { id: "chef", lang: "it", icon: "👨‍🍳", name: "الشيف ماركو — ميلانو", en: "Chef Marco — Milan", greet: "Ciao! Oggi prepariamo un risotto allo zafferano perfetto.", ar: "أهلاً! اليوم نحضّر ريزوتو بالزعفران متقن الصنع." },
      { id: "eng", lang: "de", icon: "👩‍💻", name: "المهندسة كلارا — برلين", en: "Engineer Clara — Berlin", greet: "Hallo! Lass uns das neue Projekt kurz auf Deutsch besprechen.", ar: "مرحباً! لنناقش المشروع الجديد سريعاً بالألمانية." },
      { id: "hist", lang: "fr", icon: "🏛️", name: "المؤرخ جوليان — باريس", en: "Historian Julien — Paris", greet: "Bonjour ! Connaissez-vous l'histoire des ponts de la Seine ?", ar: "مرحباً! هل تعرف تاريخ جسور نهر السين؟" },
      { id: "doc", lang: "ru", icon: "👩‍⚕️", name: "الدكتورة إيلينا — موسكو", en: "Dr. Elena — Moscow", greet: "Здравствуйте! Как вы себя чувствуете сегодня?", ar: "مرحباً! كيف تشعر بصحتك اليوم؟" },
      { id: "arch", lang: "zh", icon: "🏯", name: "المعماري لي — بكين", en: "Architect Li — Beijing", greet: "你好！这座四合院的设计融合了传统与现代。", ar: "مرحباً! تصميم هذا الفناء التقليدي يجمع بين التراث والحداثة." }
    ],

    // #6 Michel Thomas 5->12 Word Sentence Pyramid
    pyramids: {
      de: [
        ["Ich möchte", "أريد"],
        ["Ich möchte wissen", "أريد أن أعرف"],
        ["Ich möchte gern wissen, warum", "أودّ أن أعرف لماذا"],
        ["Ich möchte gern wissen, warum der Zug heute spät ankommt.", "أودّ أن أعرف لماذا يصل القطار متأخراً اليوم."]
      ],
      fr: [
        ["Je voudrais", "أريد"],
        ["Je voudrais savoir", "أريد أن أعرف"],
        ["Je voudrais bien savoir si", "أودّ أن أعرف إن كان"],
        ["Je voudrais bien savoir si le musée reste ouvert ce soir.", "أودّ أن أعرف إن كان المتحف سيبقى مفتوحاً هذا المساء."]
      ],
      it: [
        ["Vorrei", "أودّ"],
        ["Vorrei prenotare", "أودّ أن أحجز"],
        ["Vorrei prenotare un tavolo", "أودّ أن أحجز طاولة"],
        ["Vorrei prenotare un tavolo vicino alla finestra per stasera alle otto.", "أودّ أن أحجز طاولة قرب النافذة لليلة الساعة الثامنة."]
      ],
      ru: [
        ["Я хочу", "أنا أريد"],
        ["Я хочу понять", "أنا أريد أن أفهم"],
        ["Я хочу лучше понять", "أريد أن أفهم بشكل أفضل"],
        ["Я хочу лучше понять эту красивую русскую книгу.", "أريد أن أفهم هذا الكتاب الروسي الجميل بشكل أفضل."]
      ],
      zh: [
        ["我想", "أنا أريد"],
        ["我想去北京", "أريد الذهاب إلى بكين"],
        ["我明年想去北京旅行", "أريد السفر إلى بكين العام القادم"],
        ["我明年春天想去北京旅行并品尝地道的茶。", "أريد السفر إلى بكين في الربيع القادم وتذوق الشاي الأصيل."]
      ]
    },

    // #8 Falou Rapid Emergency/Travel Situations
    falouDrills: [
      { lang: "de", scene: "🧳 حقيبة مفقودة في المطار", prompt: "Mein Koffer ist leider nicht angekommen!", ar: "حقيبتي لم تصل للأسف!" },
      { lang: "fr", scene: "🚕 طلب تاكسي تحت المطر", prompt: "Excusez-moi, pouvez-vous m'emmener à la gare du Nord ?", ar: "عذراً، هل يمكنك أخذي إلى محطة الشمال؟" },
      { lang: "it", scene: "💊 في صيدلية روما", prompt: "Buongiorno, ho bisogno di qualcosa per il mal di testa.", ar: "صباح الخير، أحتاج شيئاً لصداع الرأس." },
      { lang: "ru", scene: "🏨 تأكيد الحجز السريع", prompt: "Здравствуйте, у меня бронь на сегодня, вот мой паспорт.", ar: "مرحباً، لدي حجز لليوم، تفضل جواز سفري." },
      { lang: "zh", scene: "🚆 القطار السريع في شنغهاي", prompt: "请问，去杭州的高铁在几号检票口？", ar: "لو سمحت، من أي بوابة يغادر قطار هانغتشو السريع؟" }
    ],

    // #17 TED 5-Min Bilingual Talks + #18 Dreaming Superbeginner Visual Stories
    tedTalks: [
      { lang: "de", title: "Wie Sprachen unser Denken formen", vid: "c9L_v8m3z60", ar: "كيف تشكّل اللغات طريقة تفكيرنا", lines: ["Jede neue Sprache gibt uns eine neue Perspektive auf die Welt.", "Wenn wir lesen und hören, wächst unser Wortschatz ganz natürlich."] },
      { lang: "fr", title: "Le pouvoir des petites habitudes", vid: "Q3Kvu6Kgp88", ar: "قوة العادات الصغيرة اليومية", lines: ["Dix minutes par jour valent mieux que trois heures une fois par mois.", "La régularité transforme l'effort en plaisir quotidien."] },
      { lang: "it", title: "La bellezza della lentezza", vid: "Z-DVi0ugelc", ar: "جمال التأنّي في التعلم والحياة", lines: ["Imparare senza fretta permette alla memoria di consolidare ogni suono.", "La musica e i libri sono i migliori maestri."] }
    ],

    // #24 Readle 3-Min Daily Stories (A1-C1)
    readleStories: [
      { lang: "de", level: "A1", title: "Ein Morgen in München", text: "Es ist sieben Uhr morgens. Jonas geht zur kleinen Bäckerei an der Ecke. Er kauft zwei warme Brezeln und einen Kaffee. Die Sonne scheint über den Marienplatz.", ar: "الساعة السابعة صباحاً. يذهب يوناس إلى المخبز الصغير على الزاوية. يشتري قطعتي بريتزل دافئتين وقهوة. الشمس تشرق فوق ساحة مارينبلاتز." },
      { lang: "fr", level: "A2", title: "La librairie sous la pluie", text: "Il pleut doucement sur Lyon. Amélie entre dans une vieille librairie qui sent le papier et le bois. Le libraire lui recommande un court roman sur un voyage en train.", ar: "تمطر السماء بهدوء فوق ليون. تدخل أميلي مكتبة عتيقة تفوح منها رائحة الورق والخشب. ينصحها بائع الكتب برواية قصيرة عن رحلة بالقطار." },
      { lang: "it", level: "A2", title: "Il gelato al pistacchio", text: "Dopo una lunga passeggiata nel centro di Bologna, Marco si ferma davanti alla sua gelateria preferita. Sceglie pistacchio e nocciola e sorride al tramonto.", ar: "بعد نزهة طويلة في وسط بولونيا، يتوقف ماركو أمام محل الجيلاتو المفضل لديه. يختار الفستق والبندق ويبتسم عند الغروب." },
      { lang: "ru", level: "A2", title: "Чай в поезде", text: "Поезд медленно едет через зимний лес. В окне белый снег и высокие сосны. Пассажиры пьют горячий чай из стаканов в металлических подстаканниках.", ar: "يسير القطار ببطء عبر الغابة الشتوية. من النافذة يظهر الثلج الأبيض وأشجار الصنوبر العالية. المسافرون يشربون الشاي الساخن في أكواب بحوامل معدنية." },
      { lang: "zh", level: "A1", title: "西湖的清晨 (صباح البحيرة الغربية)", text: "早上六点，西湖边非常安静。老人们在树下打太极拳，微风吹过绿色的湖面。小明喝了一杯热茶，开始读他的中文书。", ar: "الساعة السادسة صباحاً، ضفاف البحيرة الغربية هادئة جداً. الكبار يمارسون التاي تشي تحت الأشجار، ونسيم لطيف يمر فوق صفحة البحيرة الخضراء." }
    ],

    // #28 Todaii Dual-Level News (A2 Easy <-> B2 Native)
    dualNews: [
      { lang: "de", title: "Nachtzüge in Europa", a2: "Viele Menschen fahren jetzt gern mit dem Nachtzug. Man schläft im Zug und wacht morgens in einer neuen Stadt auf.", b2: "Immer mehr europäische Reisende entscheiden sich aus ökologischen und praktischen Gründen für moderne Schlafwagenverbindungen zwischen den Metropolen.", ar: "يفضّل الكثير من المسافرين الآن القطارات الليلية الحديثة للتنقل بين العواصم الأوروبية براحة وصداقة للبيئة." },
      { lang: "fr", title: "Les cafés-librairies à Paris", a2: "À Paris, les cafés avec des livres sont très populaires. On peut boire un thé calme et lire un roman.", b2: "À travers les quartiers parisiens, les cafés-librairies indépendants connaissent un véritable essor, mêlant convivialité littéraire et découvertes éditoriales.", ar: "تشهد مقاهي الكتب المستقلة في أحياء باريس رواجاً متزايداً يجمع بين هدوء القراءة ودفء المقهى." },
      { lang: "it", title: "Musei aperti di sera", a2: "D'estate molti musei a Firenze aprono fino a mezzanotte. I visitatori ascoltano musica nei giardini storici.", b2: "Durante la stagione estiva, numerose istituzioni museali fiorentine prolungano l'orario serale offrendo concerti da camera nei chiostri rinascimentali.", ar: "في الصيف تمدد متاحف فلورنسا ساعاتها حتى منتصف الليل مع حفلات موسيقى كلاسيكية في الأفنية التاريخية." }
    ],

    // #30 Blinkist 5-Min World Book Summaries
    blinkist: [
      { lang: "de", title: "Die Kunst des klaren Denkens", author: "Rolf Dobelli", ar: "فن التفكير الواضح", points: ["Vermeide kognitive Verzerrungen im Alltag.", "Weniger Nachrichten, mehr tiefes Lesen.", "Entscheide ruhig statt impulsiv."] },
      { lang: "fr", title: "Le Petit Prince — 3 leçons", author: "Antoine de Saint-Exupéry", ar: "الأمير الصغير — 3 دروس خالدة", points: ["On ne voit bien qu'avec le cœur.", "L'essentiel est invisible pour les yeux.", "Tu deviens responsable pour toujours de ce que tu as apprivoisé."] },
      { lang: "zh", title: "孙子兵法 — 3句智慧 (فن الحرب)", author: "Sun Tzu", ar: "فن الحرب لسون تزو — 3 حكم", points: ["知己知彼，百战不殆 (اعرف نفسك وخصمك).", "不战而屈人之兵 (أعلى الحكمة النصر بلا صراع).", "静如处女，动如脱兔 (الهدوء عند التخطيط والسرعة عند التنفيذ)."] }
    ],

    // #41 WaniKani Progressive Ladder (Radicals -> Hanzi -> Vocab)
    wanikaniLadder: [
      { lvl: 1, rad: "日 (شمس) + 月 (قمر)", hanzi: "明 (míng — مشرق)", vocab: "明天 (míngtiān — غداً) • 明白 (míngbai — يفهم)" },
      { lvl: 2, rad: "女 (امرأة) + 子 (طفل)", hanzi: "好 (hǎo — جيد)", vocab: "你好 (nǐhǎo — مرحباً) • 好吃 (hǎochī — لذيذ)" },
      { lvl: 3, rad: "亻 (إنسان) + 木 (شجرة)", hanzi: "休 (xiū — يستريح)", vocab: "休息 (xiūxi — يرتاح) • 午休 (wǔxiū — استراحة الظهر)" },
      { lvl: 4, rad: "口 (فم) + 鸟 (طائر)", hanzi: "鸣 (míng — يغرّد)", vocab: "共鸣 (gòngmíng — صدى وتناغم)" }
    ],

    // #42 AnkiHub Curated Community Packs
    ankihubPacks: [
      { id: "cafe", name: "☕ باقة المقاهي الأوروبية (5 لغات)", items: [
        ["de", "Einen Kaffee mit Hafermilch, bitte.", "قهوة بحليب الشوفان من فضلك"],
        ["fr", "L'addition, s'il vous plaît.", "الحساب من فضلك"],
        ["it", "Un espresso al banco.", "إسبريسو عند البار"],
        ["ru", "Можно меню, пожалуйста?", "هل يمكنني رؤية القائمة من فضلك؟"],
        ["zh", "请给我一杯热拿铁。", "أعطني كوب لاتيه ساخناً من فضلك"]
      ]},
      { id: "travel", name: "✈️ باقة المسافر الذكي (5 لغات)", items: [
        ["de", "Wo ist der Ausgang?", "أين المخرج؟"],
        ["fr", "À quelle heure part le train ?", "في أي ساعة يغادر القطار؟"],
        ["it", "Quanto costa il biglietto?", "كم سعر التذكرة؟"],
        ["ru", "Где находится вокзал?", "أين تقع محطة القطار؟"],
        ["zh", "请问洗手间在哪里？", "لو سمحت أين دورة المياه؟"]
      ]}
    ],

    // #55 Bunpro Grammar SRS Roadmap
    bunproGrammar: [
      { id: "g-de-v2", lang: "de", title: "قاعدة المرتبة الثانية للفعل (V2)", ex: "Heute trinke ich Kaffee.", ar: "في الجملة الخبرية الألمانية يظل الفعل المصرف دائماً في الخانة #2." },
      { id: "g-fr-neg", lang: "fr", title: "النفي الفرنسي (ne … pas)", ex: "Je ne comprends pas encore.", ar: "نحيط الفعل بـ ne قبله و pas بعده (وفي الكلام السريع غالباً تُخفف ne)." },
      { id: "g-it-piac", lang: "it", title: "فعل الإعجاب (Mi piace / Mi piacciono)", ex: "Mi piace questo libro. Mi piacciono i libri.", ar: "يُصرّف حسب الشيء المحبوب: مفرد (piace) وجمع (piacciono)." },
      { id: "g-ru-acc", lang: "ru", title: "حالة المفعول به للمؤنث (а → у)", ex: "Я читаю книгу (من книга).", ar: "الأسماء المؤنثة المنتهية بـ а تتغير إلى у عندما تصبح مفعولاً به." },
      { id: "g-zh-le", lang: "zh", title: "أداة الإتمام والتغير (了 le)", ex: "我喝了茶 (شربت الشاي).", ar: "توضع 了 بعد الفعل لإثبات اكتمال الحدث." }
    ],

    // #58 Hack Chinese Phonetic Sets
    phoneticSets: [
      { base: "马 (mǎ)", members: [["妈", "mā", "أم"], ["麻", "má", "خدر"], ["马", "mǎ", "حصان"], ["骂", "mà", "يوبخ"], ["吗", "ma", "هل؟"]] },
      { base: "青 (qīng)", members: [["清", "qīng", "صافٍ"], ["晴", "qíng", "مشمس"], ["请", "qǐng", "من فضلك"], ["情", "qíng", "مشاعر"]] },
      { base: "包 (bāo)", members: [["包", "bāo", "حقيبة"], ["饱", "bǎo", "شبعان"], ["抱", "bào", "يعانق"], ["跑", "pǎo", "يركض"]] }
    ],

    // #66 Mondly Interactive 360 Scene Hotspots
    sceneHotspots: [
      { name: "☕ الفنجان", x: "26%", y: "58%", words: { de: "die Tasse", fr: "la tasse", it: "la tazzina", ru: "чашка", zh: "杯子 (bēizi)" } },
      { name: "📖 الكتاب", x: "52%", y: "66%", words: { de: "das Buch", fr: "le livre", it: "il libro", ru: "книга", zh: "书 (shū)" } },
      { name: "🥐 الكرواسون", x: "74%", y: "54%", words: { de: "das Croissant", fr: "le croissant", it: "il cornetto", ru: "круассан", zh: "牛角包" } },
      { name: "🪟 النافذة", x: "42%", y: "28%", words: { de: "das Fenster", fr: "la fenêtre", it: "la finestra", ru: "окно", zh: "窗户 (chuānghu)" } }
    ],

    // #67 Mango Color-Matched Alignment
    mangoExamples: [
      { lang: "de", pairs: [["Ich", "أنا", "#0f766e"], ["trinke", "أشرب", "#d97706"], ["jeden Morgen", "كل صباح", "#2563eb"], ["warmen Tee.", "شاياً دافئاً.", "#b91c1c"]] },
      { lang: "fr", pairs: [["Je", "أنا", "#0f766e"], ["lis", "أقرأ", "#d97706"], ["un roman", "رواية", "#2563eb"], ["dans le jardin.", "في الحديقة.", "#b91c1c"]] },
      { lang: "it", pairs: [["Noi", "نحن", "#0f766e"], ["ascoltiamo", "نستمع إلى", "#d97706"], ["musica classica", "موسيقى كلاسيكية", "#2563eb"], ["la sera.", "مساءً.", "#b91c1c"]] },
      { lang: "ru", pairs: [["Я", "أنا", "#0f766e"], ["люблю", "أحب", "#d97706"], ["тихие вечера", "الأمسيات الهادئة", "#2563eb"], ["у моря.", "عند البحر.", "#b91c1c"]] },
      { lang: "zh", pairs: [["我", "أنا", "#0f766e"], ["喜欢", "أحب", "#d97706"], ["在茶馆", "في المقهى", "#2563eb"], ["看书。", "القراءة.", "#b91c1c"]] }
    ],

    // #71 Radio Garden Live Streams (free public radio streams across the 5 capitals!)
    radioStations: [
      { lang: "de", city: "برلين • Berlin", name: "FluxFM / Deutschlandfunk Kultur", stream: "https://st02.sslstream.dlf.de/dlf/02/128/mp3/stream.mp3" },
      { lang: "fr", city: "باريس • Paris", name: "FIP Radio France (Eclectic & Chanson)", stream: "https://icecast.radiofrance.fr/fip-midfi.mp3" },
      { lang: "it", city: "روما • Roma", name: "Radio Italia / Rai Radio 3 Classica", stream: "https://icestreaming.rai.it/3.mp3" },
      { lang: "ru", city: "موسكو • Moscow", name: "Radio Orpheus Classical Moscow", stream: "https://orfeyfm.hostingradio.ru:8034/orfeyfm128.mp3" },
      { lang: "zh", city: "بكين/تايبيه • Mandarin", name: "Classical Mandarin & Taiwan Radio", stream: "https://stream.rcs.revma.com/78n37544798uv" }
    ],

    // #77 Real Street & Metro Signs
    streetSigns: [
      { icon: "🚪", ar: "مخرج (Exit)", de: "Ausgang", fr: "Sortie", it: "Uscita", ru: "Выход", zh: "出口 (Chūkǒu)" },
      { icon: "🎟️", ar: "تذاكر (Tickets)", de: "Fahrkarten", fr: "Billets", it: "Biglietti", ru: "Билеты", zh: "售票处 (Shòupiàochù)" },
      { icon: "🔓", ar: "مفتوح / مغلق", de: "Geöffnet / Geschlossen", fr: "Ouvert / Fermé", it: "Aperto / Chiuso", ru: "Открыто / Закрыто", zh: "营业中 / 休息" },
      { icon: "↔️", ar: "ادفع / اسحب", de: "Drücken / Ziehen", fr: "Poussez / Tirez", it: "Spingere / Tirare", ru: "От себя / На себя", zh: "推 / 拉 (Tuī / Lā)" }
    ],

    // #79 Poetry & Haiku Corner + #80 Daily Idioms
    poems: [
      { lang: "zh", title: "静夜思 — لي باي (أفكار ليلة هادئة)", lines: ["床前明月光，", "疑是地上霜。", "举头望明月，", "低头思故乡。"], ar: "أمام سريري ضوء قمر ساطع، حسبته صقيعاً فوق الأرض؛ أرفع رأسي أتأمل القمر المضيء، وأخفضه مشتاقاً إلى وطني." },
      { lang: "de", title: "Wanderers Nachtlied — غوته", lines: ["Über allen Gipfeln", "Ist Ruh,", "In allen Wipfeln", "Spürest du kaum einen Hauch."], ar: "فوق جميع القمم يسود السكون، وفي أعالي الأشجار بالكاد تشعر بنسمة ريح." },
      { lang: "fr", title: "Demain, dès l'aube — فيكتور هوغو", lines: ["Demain, dès l'aube, à l'heure où blanchit la campagne,", "Je partirai. Vois-tu, je sais que tu m'attends."], ar: "غداً عند الفجر، في الساعة التي يبيضّ فيها الريف، سأرحل." },
      { lang: "it", title: "Mattina — جوزيبي أونغاريتي", lines: ["M'illumino", "d'immenso."], ar: "أستنير باللامتناهي — أقصر وأشهر قصيدة في الأدب الإيطالي الحديث!" },
      { lang: "ru", title: "Зимнее утро — بوشكين", lines: ["Мороз и солнце; день чудесный!", "Ещё ты дремлешь, друг прелестный."], ar: "صقيع وشمس؛ يا له من يوم بديع! وما زلت تغفو أيها الصديق العزيز." }
    ],
    idioms: [
      { lang: "fr", expr: "Avoir le coup de foudre", lit: "أن تصيبك صاعقة برق", ar: "الحب من أول نظرة" },
      { lang: "de", expr: "Tomaten auf den Augen haben", lit: "لديك طماطم على عينيك", ar: "لا ترى ما هو واضح أمامك" },
      { lang: "it", expr: "In bocca al lupo!", lit: "في فم الذئب!", ar: "بالتوفيق! (والرد التقليدي: Crepi!)" },
      { lang: "ru", expr: "Ни пуха ни пера!", lit: "لا زغب ولا ريش!", ar: "حظاً سعيداً جداً! (عبارة التمني بالنجاح)" },
      { lang: "zh", expr: "画蛇添足 (Huà shé tiān zú)", lit: "رسم أرجل للثعبان", ar: "إفساد العمل بزيادة غير ضرورية" }
    ]
  };
})();
