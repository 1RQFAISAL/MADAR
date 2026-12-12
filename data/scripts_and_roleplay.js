/* Quinque Linguae — Script Trainers, Graded Stories & Interactive Roleplay Scenarios */
window.QUINQUE_EXTRAS = {
  MANDARIN_TONES: [
    {
      num: 1,
      name: "1st Tone (High Level)",
      nameAr: "النغمة الأولى (عالية مستوية)",
      mark: "ā",
      contour: "55",
      svgPath: "M12 16 L88 16",
      desc: "High, steady, flat pitch — like singing a sustained high note.",
      examples: [
        { hanzi: "妈", pinyin: "mā", meaning: "mother" },
        { hanzi: "一", pinyin: "yī", meaning: "one" },
        { hanzi: "师", pinyin: "shī", meaning: "teacher / master" }
      ]
    },
    {
      num: 2,
      name: "2nd Tone (Rising)",
      nameAr: "النغمة الثانية (صاعدة)",
      mark: "á",
      contour: "35",
      svgPath: "M12 42 Q48 34 88 14",
      desc: "Starts mid and rises sharply — like asking 'What?' in English.",
      examples: [
        { hanzi: "麻", pinyin: "má", meaning: "hemp / numb" },
        { hanzi: "十", pinyin: "shí", meaning: "ten" },
        { hanzi: "茶", pinyin: "chá", meaning: "tea" }
      ]
    },
    {
      num: 3,
      name: "3rd Tone (Dipping)",
      nameAr: "النغمة الثالثة (منخفضة متموجة)",
      mark: "ǎ",
      contour: "214",
      svgPath: "M12 38 Q44 58 88 26",
      desc: "Drops low into the chest and dips up slightly at the end.",
      examples: [
        { hanzi: "马", pinyin: "mǎ", meaning: "horse" },
        { hanzi: "好", pinyin: "hǎo", meaning: "good" },
        { hanzi: "水", pinyin: "shuǐ", meaning: "water" }
      ]
    },
    {
      num: 4,
      name: "4th Tone (Falling)",
      nameAr: "النغمة الرابعة (هابطة حادة)",
      mark: "à",
      contour: "51",
      svgPath: "M12 14 Q48 26 88 54",
      desc: "Sharp, firm drop from high to low — like saying a decisive 'No!'.",
      examples: [
        { hanzi: "骂", pinyin: "mà", meaning: "to scold" },
        { hanzi: "是", pinyin: "shì", meaning: "to be / yes" },
        { hanzi: "四", pinyin: "sì", meaning: "four" }
      ]
    },
    {
      num: 5,
      name: "Neutral Tone (Light)",
      nameAr: "النغمة المحايدة (خفيفة)",
      mark: "a",
      contour: "•",
      svgPath: "M35 34 L65 34",
      desc: "Short, light, unstressed syllable (often grammatical particles).",
      examples: [
        { hanzi: "吗", pinyin: "ma", meaning: "question particle" },
        { hanzi: "呢", pinyin: "ne", meaning: "and what about...?" },
        { hanzi: "吧", pinyin: "ba", meaning: "suggestion particle" }
      ]
    }
  ],

  CYRILLIC_GROUPS: [
    {
      id: "true",
      title: "True Friends (Look & Sound Familiar)",
      titleAr: "الأحرف المشابهة شكلًا وصوتًا",
      letters: [
        { char: "А а", sound: "a (as in father)", example: "Анна", meaning: "Anna" },
        { char: "Е е", sound: "ye (as in yes)", example: "Есть", meaning: "To eat / there is" },
        { char: "К к", sound: "k", example: "Кофе", meaning: "Coffee" },
        { char: "М м", sound: "m", example: "Метро", meaning: "Metro" },
        { char: "О о", sound: "o (or 'a' unstressed)", example: "Окно", meaning: "Window" },
        { char: "Т т", sound: "t", example: "Такси", meaning: "Taxi" }
      ]
    },
    {
      id: "false",
      title: "False Friends (Watch Out!)",
      titleAr: "الأحرف المخادعة (تبدو مألوفة لكن نطقها مختلف!)",
      letters: [
        { char: "В в", sound: "v (NOT b!)", example: "Вода", meaning: "Water" },
        { char: "Н н", sound: "n (NOT h!)", example: "Нет", meaning: "No" },
        { char: "Р р", sound: "rolled r (NOT p!)", example: "Россия", meaning: "Russia" },
        { char: "С с", sound: "s (always s, never k)", example: "Спасибо", meaning: "Thank you" },
        { char: "У у", sound: "oo (NOT y!)", example: "Утро", meaning: "Morning" },
        { char: "Х х", sound: "kh (like Arabic خ)", example: "Хорошо", meaning: "Good / Well" }
      ]
    },
    {
      id: "unique",
      title: "Signature Cyrillic Letters",
      titleAr: "أحرف سيريلية مميزة",
      letters: [
        { char: "Б б", sound: "b", example: "Банк", meaning: "Bank" },
        { char: "Г г", sound: "g", example: "Город", meaning: "City" },
        { char: "Д д", sound: "d", example: "Дом", meaning: "House" },
        { char: "Ж ж", sound: "zh (treasure)", example: "Жизнь", meaning: "Life" },
        { char: "З з", sound: "z", example: "Завтра", meaning: "Tomorrow" },
        { char: "И и", sound: "ee", example: "Имя", meaning: "Name" },
        { char: "Л л", sound: "l", example: "Лампа", meaning: "Lamp" },
        { char: "П п", sound: "p", example: "Привет", meaning: "Hi" },
        { char: "Ф ф", sound: "f", example: "Фото", meaning: "Photo" },
        { char: "Ч ч", sound: "ch", example: "Чай", meaning: "Tea" },
        { char: "Ш ш", sound: "sh", example: "Школа", meaning: "School" },
        { char: "Я я", sound: "ya", example: "Я", meaning: "I / Me" }
      ]
    }
  ],

  EURO_PHONETICS: [
    {
      langId: "de",
      langCode: "de-DE",
      title: "German Key Sound Rules",
      titleAr: "قواعد النطق الأساسية في الألمانية",
      rules: [
        { symbol: "ei / ie", rule: "'ei' sounds like 'eye' (mein); 'ie' sounds like 'ee' (wie).", sample: "Wie heißt mein Freund?" },
        { symbol: "ä / ö / ü", rule: "Umlauts shift vowels forward: ü = 'ee' with rounded lips.", sample: "Danke schön, fünf Äpfel" },
        { symbol: "sp / st", rule: "At the start of a word/syllable, 'sp/st' sound like 'shp/sht'.", sample: "Sprechen Sie Deutsch? Stadt" },
        { symbol: "ß / z", rule: "'ß' is sharp 'ss'; 'z' is always pronounced 'ts'.", sample: "Ich heiße Max, zehn Uhr" }
      ]
    },
    {
      langId: "fr",
      langCode: "fr-FR",
      title: "French Key Sound Rules",
      titleAr: "قواعد النطق الأساسية في الفرنسية",
      rules: [
        { symbol: "Silent endings", rule: "Final -s, -t, -d, -x, -p are usually silent unless linked (liaison).", sample: "Bonjour, très bien, beaucoup" },
        { symbol: "an / en / on / in", rule: "Nasal vowels resonate through the nose without pronouncing a hard 'n'.", sample: "Maintenant, bonjour, demain" },
        { symbol: "oi / eau", rule: "'oi' sounds like 'wah'; 'eau' sounds like 'oh'.", sample: "Au revoir, de l'eau" },
        { symbol: "r (uvular)", rule: "Soft throaty 'r' produced gently at the back of the palate.", sample: "Merci, Paris, rue" }
      ]
    },
    {
      langId: "it",
      langCode: "it-IT",
      title: "Italian Key Sound Rules",
      titleAr: "قواعد النطق الأساسية في الإيطالية",
      rules: [
        { symbol: "c + e/i vs ch", rule: "'ce/ci' = soft 'ch' (Ciao, Piacere); 'che/chi' = hard 'k' (Mi chiamo).", sample: "Ciao, piacere, mi chiamo" },
        { symbol: "Double letters", rule: "Hold double consonants longer — 'notte' vs 'note' changes meaning!", sample: "Caffè, buonanotte, grazie mille" },
        { symbol: "gn / gl", rule: "'gn' = 'ny' (lasagna); 'gli' = soft 'lyee' (famiglia).", sample: "Buongiorno, famiglia, biglietto" },
        { symbol: "Pure vowels", rule: "Every written vowel (a, e, i, o, u) is crisp and never swallowed.", sample: "Arrivederci, per favore" }
      ]
    }
  ],

  GRADED_STORIES: [
    {
      id: "story_de_1",
      langId: "de",
      langCode: "de-DE",
      level: "A1 • Week 1–2",
      title: "Ein Morgen in Berlin",
      titleEn: "A Morning in Berlin",
      lines: [
        { target: "Guten Morgen! Ich heiße Omar und ich wohne jetzt in Berlin.", translit: "GOO-ten MOR-gen! ikh HY-suh OH-mahr oont ikh VO-nuh yetst in Behr-LEEN.", meaning: "Good morning! My name is Omar and I live in Berlin now." },
        { target: "Jeden Morgen gehe ich in ein kleines Café in der Nähe.", translit: "YAY-den MOR-gen GAY-uh ikh in yn KLY-nes kah-FAY in dehr NAY-uh.", meaning: "Every morning I go to a small café nearby." },
        { target: "Ich sage: 'Guten Tag! Ich möchte einen Kaffee und ein Wasser, bitte.'", translit: "ikh ZAH-guh: 'GOO-ten tahk! ikh MURKH-tuh Y-nen KAH-fay oont yn VAHS-ser, BIT-tuh.'", meaning: "I say: 'Hello! I would like a coffee and a water, please.'" },
        { target: "Der Kaffee kostet drei Euro. Das ist nicht teuer!", translit: "dehr KAH-fay KOS-tet dry OY-roh. dahs ist nikht TOY-er!", meaning: "The coffee costs three euros. That is not expensive!" },
        { target: "Ich lerne jeden Tag Deutsch. Es ist sehr interessant!", translit: "ikh LEHR-nuh YAY-den tahk doytsh. es ist zayr in-ter-es-AHNT!", meaning: "I study German every day. It is very interesting!" }
      ]
    },
    {
      id: "story_zh_1",
      langId: "zh",
      langCode: "zh-CN",
      level: "HSK 1 • Week 1–2",
      title: "在北京喝茶",
      titleEn: "Drinking Tea in Beijing",
      lines: [
        { target: "你好！我叫大卫，今天我在北京。", translit: "nǐ hǎo! wǒ jiào Dàwèi, jīntiān wǒ zài Běijīng.", meaning: "Hello! My name is David, today I am in Beijing." },
        { target: "请问，茶馆在哪里？一直走，在右边。", translit: "qǐngwèn, cháguǎn zài nǎlǐ? yīzhí zǒu, zài yòubiān.", meaning: "Excuse me, where is the teahouse? Go straight, on the right." },
        { target: "我要一杯热茶。请问，多少钱？", translit: "wǒ yào yī bēi rè chá. qǐngwèn, duōshao qián?", meaning: "I want a cup of hot tea. Excuse me, how much is it?" },
        { target: "五块！很好，不贵。谢谢你！", translit: "wǔ kuài! hěn hǎo, bù guì. xièxie nǐ!", meaning: "Five yuan! Very good, not expensive. Thank you!" },
        { target: "我现在很喜欢学习中文，明天再来！", translit: "wǒ xiànzài hěn xǐhuan xuéxí Zhōngwén, míngtiān zài lái!", meaning: "I really like studying Chinese now, I'll come again tomorrow!" }
      ]
    },
    {
      id: "story_ru_1",
      langId: "ru",
      langCode: "ru-RU",
      level: "A1 • Week 1–2",
      title: "Поездка в метро",
      titleEn: "A Trip on the Metro",
      lines: [
        { target: "Здравствуйте! Меня зовут Анна. Сегодня хороший день.", translit: "ZDRAST-vooy-tyeh! mee-NYAH zah-VOOT AH-nyah. see-VO-dnyah khah-RO-sheey dyen.", meaning: "Hello! My name is Anna. Today is a nice day." },
        { target: "Я иду в центр города. Извините, где метро?", translit: "yah ee-DOO v tsentr GO-rah-dah. eez-vee-NEE-tyeh, gdyeh mee-TROH?", meaning: "I am going to the city center. Excuse me, where is the metro?" },
        { target: "Идите прямо, а потом направо. Метро здесь рядом.", translit: "ee-DEE-tyeh PRYAH-muh, ah pah-TOM nah-PRAH-vuh. mee-TROH zdyes RYAH-dahm.", meaning: "Go straight ahead, and then right. The metro is right nearby." },
        { target: "Один билет, пожалуйста. Сколько стоит?", translit: "ah-DEEN bee-LYET, pah-ZHAH-loo-stuh. SKOL-kuh STO-eet?", meaning: "One ticket, please. How much does it cost?" },
        { target: "Спасибо большое! До свидания!", translit: "spah-SEE-buh bahl-SHO-yeh! duh svee-DAH-nee-yah!", meaning: "Thank you very much! Goodbye!" }
      ]
    },
    {
      id: "story_fr_1",
      langId: "fr",
      langCode: "fr-FR",
      level: "A1 • Week 1–2",
      title: "À la boulangerie à Paris",
      titleEn: "At the Bakery in Paris",
      lines: [
        { target: "Bonjour madame ! Je voudrais deux croissants, s'il vous plaît.", translit: "bohn-ZHOOR mah-DAHM! zhuh voo-DREH duh krwah-SAHN, seel voo PLEH.", meaning: "Hello madam! I would like two croissants, please." },
        { target: "Bien sûr ! Vous voulez un café aussi ?", translit: "byen SOOR! voo voo-LAY uhn kah-FAY oh-SEE?", meaning: "Of course! Would you like a coffee too?" },
        { target: "Oui, merci beaucoup. Combien ça coûte ?", translit: "wee, mehr-SEE boh-KOO. kohn-BYEN sah KOOT?", meaning: "Yes, thank you very much. How much does it cost?" },
        { target: "Ça fait cinq euros. Voilà !", translit: "sah feh sank uh-ROH. vwah-LAH!", meaning: "That makes five euros. Here you go!" },
        { target: "Merci ! Bonne journée et à bientôt !", translit: "mehr-SEE! bohn zhoor-NAY ay ah byehn-TOH!", meaning: "Thank you! Have a nice day and see you soon!" }
      ]
    },
    {
      id: "story_it_1",
      langId: "it",
      langCode: "it-IT",
      level: "A1 • Week 1–2",
      title: "Un gelato a Roma",
      titleEn: "A Gelato in Rome",
      lines: [
        { target: "Buongiorno! Scusi, c'è una gelateria qui vicino?", translit: "bwohn-JOR-noh! SKOO-zee, cheh OO-nah jeh-lah-teh-REE-ah kwee vee-CHEE-noh?", meaning: "Good morning! Excuse me, is there a gelato shop nearby?" },
        { target: "Sì, sempre dritto e poi a sinistra!", translit: "see, SEM-preh DRIT-toh eh poy ah see-NEES-trah!", meaning: "Yes, straight ahead and then to the left!" },
        { target: "Grazie mille! Vorrei un gelato al cioccolato, per favore.", translit: "GRAH-tsyeh MEEL-leh! vohr-RAY oon jeh-LAH-toh ahl chok-koh-LAH-toh, pehr fah-VO-reh.", meaning: "Thanks a thousand! I would like a chocolate gelato, please." },
        { target: "Quanto costa? Tre euro. Va bene, perfetto!", translit: "KWAHN-toh KOHS-tah? treh EH-oo-roh. vah BEH-neh, pehr-FET-toh!", meaning: "How much does it cost? Three euros. Alright, perfect!" },
        { target: "È buonissimo! Arrivederci e a presto!", translit: "eh bwoh-NEES-see-moh! ah-ree-veh-DEHR-chee eh ah PRES-toh!", meaning: "It's delicious! Goodbye and see you soon!" }
      ]
    }
  ],

  ROLEPLAY_SCENARIOS: [
    {
      id: "rp_de_cafe",
      langId: "de",
      langCode: "de-DE",
      title: "Berlin Café Order",
      titleAr: "طلب قهوة في مقهى ببرلين",
      persona: "Barista Lukas",
      steps: [
        {
          bot: "Guten Morgen! Herzlich willkommen. Was möchten Sie heute trinken?",
          translit: "GOO-ten MOR-gen! HEHRTS-likh vil-KOM-men. vahs MURKH-ten zee HOY-tuh TRING-ken?",
          meaning: "Good morning! Welcome. What would you like to drink today?",
          choices: [
            { text: "Guten Morgen! Ich möchte einen Kaffee, bitte.", feedback: "Spot-on polite German! 'Ich möchte...' is natural and courteous.", ok: true },
            { text: "Wo ist der Bahnhof?", feedback: "That asks where the train station is! Try ordering a drink politely.", ok: false },
            { text: "Guten Tag! Ein Wasser, bitte schön.", feedback: "Great polite order! Clear and concise.", ok: true }
          ]
        },
        {
          bot: "Sehr gern! Möchten Sie auch ein Brötchen oder etwas zu essen?",
          translit: "zayr gehrn! MURKH-ten zee owkh yn BRURT-khen OH-der ET-vahs tsoo ES-sen?",
          meaning: "With pleasure! Would you also like a bread roll or something to eat?",
          choices: [
            { text: "Nein, danke schön. Wie viel kostet das?", feedback: "Natural polite refusal + price question!", ok: true },
            { text: "Ja, gern! Ich nehme das.", feedback: "Friendly and clear acceptance!", ok: true },
            { text: "Gute Nacht!", feedback: "Save 'Gute Nacht' for bedtime — it's morning at the café!", ok: false }
          ]
        },
        {
          bot: "Das kostet vier Euro fünfzig. Hier ist Ihre Bestellung!",
          translit: "dahs KOS-tet feer OY-roh FURNF-tsikh. heer ist EE-ruh beh-SHTEL-loong!",
          meaning: "That costs four euros fifty. Here is your order!",
          choices: [
            { text: "Danke schön! Auf Wiedersehen!", feedback: "Perfect closing! You completed the Berlin café scenario.", ok: true },
            { text: "Vielen Dank und bis bald!", feedback: "Warm and natural farewell! Scenario complete.", ok: true }
          ]
        }
      ]
    },
    {
      id: "rp_zh_shop",
      langId: "zh",
      langCode: "zh-CN",
      title: "Beijing Tea Shop",
      titleAr: "متجر شاي في بكين",
      persona: "Shopkeeper Mei",
      steps: [
        {
          bot: "你好！欢迎光临。你想买什么？",
          translit: "nǐ hǎo! huānyíng guānglín. nǐ xiǎng mǎi shénme?",
          meaning: "Hello! Welcome. What would you like to buy?",
          choices: [
            { text: "你好！我要一杯茶。", feedback: "Clear and natural! '我要...' works great in shops.", ok: true },
            { text: "你好！请问，这个多少钱？", feedback: "Polite question using '请问' (excuse me)!", ok: true },
            { text: "晚安，再见！", feedback: "'晚安' means good night — try greeting and asking about tea!", ok: false }
          ]
        },
        {
          bot: "这个绿茶十块，很好喝！可以吗？",
          translit: "zhège lǜchá shí kuài, hěn hǎohē! kěyǐ ma?",
          meaning: "This green tea is ten yuan, very tasty! Is that okay?",
          choices: [
            { text: "可以，我要这个！谢谢。", feedback: "Awesome! Crisp, polite confirmation.", ok: true },
            { text: "太贵了！有便宜一点的吗？", feedback: "Great real-world bargaining phrase!", ok: true },
            { text: "不懂，在哪里？", feedback: "That asks 'Where is it?' — respond to the price offer instead.", ok: false }
          ]
        },
        {
          bot: "没问题！给你热茶。谢谢光临！",
          translit: "méi wèntí! gěi nǐ rè chá. xièxie guānglín!",
          meaning: "No problem! Here is your hot tea. Thank you for visiting!",
          choices: [
            { text: "谢谢你！再见！", feedback: "Polite and accurate closing! Scenario complete.", ok: true },
            { text: "不客气，明天见！", feedback: "Friendly! (Usually '谢谢' first, then '明天见'). Scenario complete.", ok: true }
          ]
        }
      ]
    },
    {
      id: "rp_ru_metro",
      langId: "ru",
      langCode: "ru-RU",
      title: "Moscow Directions",
      titleAr: "السؤال عن الاتجاهات في موسكو",
      persona: "Local Guide Dmitri",
      steps: [
        {
          bot: "Здравствуйте! Вы ищете что-то? Чем я могу помочь?",
          translit: "ZDRAST-vooy-tyeh! vy EE-shcheh-tyeh SHTO-tah? chyem yah mah-GOO pah-MOCH?",
          meaning: "Hello! Are you looking for something? How can I help?",
          choices: [
            { text: "Здравствуйте! Извините, где метро?", feedback: "Very polite and clear Russian!", ok: true },
            { text: "Извините, вы говорите по-английски?", feedback: "Super practical survival question!", ok: true },
            { text: "Сколько стоит кофе?", feedback: "That asks the price of coffee — try asking for the metro!", ok: false }
          ]
        },
        {
          bot: "Метро здесь близко! Идите прямо, а потом налево.",
          translit: "mee-TROH zdyes BLEEZ-kah! ee-DEE-tyeh PRYAH-muh, ah pah-TOM nah-LYEH-vuh.",
          meaning: "The metro is close by! Go straight ahead, and then left.",
          choices: [
            { text: "Понятно! Прямо и налево. Спасибо большое!", feedback: "Excellent! Confirming directions back is a pro move.", ok: true },
            { text: "Извините, я не понимаю. Медленнее, пожалуйста.", feedback: "Smart! Asking to slow down keeps the conversation going.", ok: true }
          ]
        },
        {
          bot: "Пожалуйста! Хорошего дня!",
          translit: "pah-ZHAH-loo-stuh! khah-RO-sheh-vah dnyah!",
          meaning: "You're welcome! Have a nice day!",
          choices: [
            { text: "Спасибо! До свидания!", feedback: "Polite formal farewell! Scenario complete.", ok: true },
            { text: "Без проблем, до завтра!", feedback: "Friendly farewell! Scenario complete.", ok: true }
          ]
        }
      ]
    },
    {
      id: "rp_fr_bakery",
      langId: "fr",
      langCode: "fr-FR",
      title: "Paris Boulangerie",
      titleAr: "مخبز في باريس",
      persona: "Boulanger Claire",
      steps: [
        {
          bot: "Bonjour ! Qu'est-ce que je vous sers aujourd'hui ?",
          translit: "bohn-ZHOOR! kes-kuh zhuh voo sehr oh-zhoor-DWEE?",
          meaning: "Hello! What can I get for you today?",
          choices: [
            { text: "Bonjour ! Je voudrais un croissant, s'il vous plaît.", feedback: "Classic polite French! Always starting with 'Bonjour' is essential in France.", ok: true },
            { text: "Bonjour ! Combien coûte le pain ?", feedback: "Polite and clear question!", ok: true },
            { text: "Bonne nuit, pardon.", feedback: "It's daytime at the bakery — try 'Bonjour ! Je voudrais...'", ok: false }
          ]
        },
        {
          bot: "Très bien ! Ça coûte deux euros. Autre chose ?",
          translit: "treh BYEN! sah KOOT duh zuh-ROH. OH-truh shohz?",
          meaning: "Very good! That costs two euros. Anything else?",
          choices: [
            { text: "Non, merci beaucoup. C'est parfait !", feedback: "Natural and polite!", ok: true },
            { text: "Oui, un café aussi, s'il vous plaît.", feedback: "Great addition with polite 's'il vous plaît'!", ok: true }
          ]
        },
        {
          bot: "Voilà ! Merci et bonne journée !",
          translit: "vwah-LAH! mehr-SEE ay bohn zhoor-NAY!",
          meaning: "Here you go! Thank you and have a great day!",
          choices: [
            { text: "Merci beaucoup ! Au revoir !", feedback: "Perfect Paris bakery exit! Scenario complete.", ok: true },
            { text: "Merci ! À bientôt !", feedback: "Warm and idiomatic! Scenario complete.", ok: true }
          ]
        }
      ]
    },
    {
      id: "rp_it_gelato",
      langId: "it",
      langCode: "it-IT",
      title: "Rome Gelateria",
      titleAr: "محل جيلاتو في روما",
      persona: "Gelataio Marco",
      steps: [
        {
          bot: "Buongiorno! Benvenuto! Quale gusto desidera?",
          translit: "bwohn-JOR-noh! behn-veh-NOO-toh! KWAH-leh GOOS-toh deh-ZEE-deh-rah?",
          meaning: "Good morning! Welcome! Which flavor would you like?",
          choices: [
            { text: "Buongiorno! Vorrei un gelato al pistacchio, per favore.", feedback: "Bellissimo! 'Vorrei' + 'per favore' is textbook polite Italian.", ok: true },
            { text: "Scusi, quanto costa un gelato?", feedback: "Clear and polite price check!", ok: true },
            { text: "Dov'è la stazione?", feedback: "That asks for the train station — order a gelato instead!", ok: false }
          ]
        },
        {
          bot: "Ottima scelta! Tre euro. Va bene così?",
          translit: "OT-tee-mah SHEHL-tah! treh EH-oo-roh. vah BEH-neh koh-ZEE?",
          meaning: "Excellent choice! Three euros. Is that alright?",
          choices: [
            { text: "Sì, va bene! Grazie mille.", feedback: "Super natural Italian response!", ok: true },
            { text: "Certo, nessun problema!", feedback: "Confident and idiomatic!", ok: true }
          ]
        },
        {
          bot: "Ecco a lei! Buona giornata!",
          translit: "EK-koh ah lay! BWOH-nah jor-NAH-tah!",
          meaning: "Here you are! Have a nice day!",
          choices: [
            { text: "Grazie mille! Arrivederci!", feedback: "Spot-on formal goodbye! Scenario complete.", ok: true },
            { text: "Grazie! A presto!", feedback: "Friendly and natural! Scenario complete.", ok: true }
          ]
        }
      ]
    }
  ]
};
