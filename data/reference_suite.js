/* Quinque Linguae — Self-Contained Reference Suite (Conjugator, Grammar Encyclopedia, 5-Language Matrix, Reader Texts, Writing Canvas & Virtual Keyboards) */
window.QUINQUE_REFERENCE = {
  VIRTUAL_KEYBOARDS: {
    de: ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"],
    fr: ["é", "è", "ê", "ë", "à", "â", "ç", "î", "ô", "ù", "û", "œ", "’"],
    it: ["à", "è", "é", "ì", "ò", "ù", "’"],
    ru: ["а", "б", "в", "г", "д", "е", "ё", "ж", "з", "и", "й", "к", "л", "м", "н", "о", "п", "р", "с", "т", "у", "ф", "х", "ц", "ч", "ш", "щ", "ъ", "ы", "ь", "э", "ю", "я"],
    zh: ["ā", "á", "ǎ", "à", "ē", "é", "ě", "è", "ī", "í", "ǐ", "ì", "ō", "ó", "ǒ", "ò", "ū", "ú", "ǔ", "ù", "ǖ", "ǘ", "ǚ", "ǜ"]
  },

  CONJUGATIONS: {
    de: {
      langCode: "de-DE",
      pronouns: ["ich (I)", "du (you)", "er/sie/es", "wir (we)", "ihr (y'all)", "sie/Sie (they/formal)"],
      verbs: [
        { verb: "sein", meaning: "to be", present: ["bin", "bist", "ist", "sind", "seid", "sind"], past: "war (was) / ist gewesen", future: "werde sein", example: "Ich bin bereit und wir sind hier." },
        { verb: "haben", meaning: "to have", present: ["habe", "hast", "hat", "haben", "habt", "haben"], past: "hatte (had) / hat gehabt", future: "werde haben", example: "Ich habe heute Zeit zum Lernen." },
        { verb: "werden", meaning: "to become / will", present: ["werde", "wirst", "wird", "werden", "werdet", "werden"], past: "wurde / ist geworden", future: "wird + Infinitiv", example: "Es wird morgen warm und sonnig." },
        { verb: "gehen", meaning: "to go", present: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"], past: "ging / ist gegangen", future: "werde gehen", example: "Wir gehen geradeaus zum Bahnhof." },
        { verb: "sprechen", meaning: "to speak (e→i)", present: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"], past: "sprach / hat gesprochen", future: "werde sprechen", example: "Er spricht sehr gut Deutsch." },
        { verb: "können", meaning: "can / be able to", present: ["kann", "kannst", "kann", "können", "könnt", "können"], past: "konnte", future: "werde können", example: "Kann ich bitte mit Karte zahlen?" },
        { verb: "möchten", meaning: "would like", present: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], past: "wollte", future: "—", example: "Ich möchte einen Kaffee, bitte." },
        { verb: "lernen", meaning: "to learn (regular)", present: ["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], past: "lernte / hat gelernt", future: "werde lernen", example: "Ich lerne jeden Tag fünf Sprachen." }
      ]
    },
    zh: {
      langCode: "zh-CN",
      pronouns: ["Affirmative (✓)", "Negative (✗)", "Question (?)", "Completed (了)", "Ongoing (在)", "Experience (过)"],
      verbs: [
        { verb: "是 (shì)", meaning: "to be (A = B)", present: ["我是学生", "我不是学生", "你是学生吗？", "— (state)", "— (state)", "—"], past: "以前是 (used to be)", future: "会是 (will be)", example: "我是大学生，不是老师。" },
        { verb: "有 (yǒu)", meaning: "to have / there is", present: ["我有时间", "我没有时间 (uses 没!)", "你有时间吗？", "有了 (now have)", "—", "有过 (have had)"], past: "昨天有", future: "明天会有", example: "请问，你今天有空吗？" },
        { verb: "去 (qù)", meaning: "to go", present: ["我去北京", "我不去北京", "你去不去？", "我去了北京", "我正在去", "我去过北京"], past: "昨天去了", future: "明天打算去", example: "我去过北京，非常漂亮。" },
        { verb: "学 (xué)", meaning: "to study / learn", present: ["我学中文", "我不学", "你学中文吗？", "我学了中文", "我在学中文", "我学过中文"], past: "昨天学了", future: "我想学中文", example: "我现在正在学习中文。" },
        { verb: "要 / 想 (yào/xiǎng)", meaning: "want / would like", present: ["我要一杯茶", "我不要", "你要吗？", "—", "—", "—"], past: "之前想要", future: "我要去旅行", example: "我想喝茶，不要冰水。" },
        { verb: "会 / 可以 (huì/kěyǐ)", meaning: "can (skill / permission)", present: ["我会说中文", "我不会说", "可以刷卡吗？", "学会了 (mastered)", "—", "—"], past: "以前不会", future: "以后会说", example: "我会说一点中文，可以慢一点吗？" }
      ]
    },
    ru: {
      langCode: "ru-RU",
      pronouns: ["я (I)", "ты (you)", "он/она (he/she)", "мы (we)", "вы (you pl/frm)", "они (they)"],
      verbs: [
        { verb: "говорить", meaning: "to speak (2nd conj.)", present: ["говорю", "говоришь", "говорит", "говорим", "говорите", "говорят"], past: "говорил (m) / говорила (f) / говорили (pl)", future: "буду говорить", example: "Вы говорите по-русски?" },
        { verb: "понимать", meaning: "to understand (1st conj.)", present: ["понимаю", "понимаешь", "понимает", "понимаем", "понимаете", "понимают"], past: "понимал / понимала / понимали", future: "буду понимать", example: "Я хорошо понимаю вас." },
        { verb: "знать", meaning: "to know", present: ["знаю", "знаешь", "знает", "знаем", "знаете", "знают"], past: "знал / знала / знали", future: "буду знать", example: "Извините, я не знаю, где вокзал." },
        { verb: "делать", meaning: "to do / make", present: ["делаю", "делаешь", "делает", "делаем", "делаете", "делают"], past: "делал / делала / делали", future: "буду делать", example: "Что ты делаешь сегодня?" },
        { verb: "идти", meaning: "to go (on foot, now)", present: ["иду", "идёшь", "идёт", "идём", "идёте", "идут"], past: "шёл / шла / шли", future: "пойду", example: "Я иду прямо к метро." },
        { verb: "хотеть", meaning: "to want (mixed)", present: ["хочу", "хочешь", "хочет", "хотим", "хотите", "хотят"], past: "хотел / хотела / хотели", future: "захочу", example: "Мы хотим выпить чаю." },
        { verb: "быть", meaning: "to be (omitted in present!)", present: ["— (есть)", "—", "— (есть)", "—", "—", "—"], past: "был / была / было / были", future: "буду, будешь, будет, будем, будете, будут", example: "Вчера был хороший день, завтра будет тепло." }
      ]
    },
    fr: {
      langCode: "fr-FR",
      pronouns: ["je (I)", "tu (you)", "il/elle/on", "nous (we)", "vous (you frm)", "ils/elles (they)"],
      verbs: [
        { verb: "être", meaning: "to be", present: ["suis", "es", "est", "sommes", "êtes", "sont"], past: "j'ai été / j'étais", future: "je serai", example: "Je suis ravi, nous sommes prêts." },
        { verb: "avoir", meaning: "to have", present: ["ai", "as", "a", "avons", "avez", "ont"], past: "j'ai eu / j'avais", future: "j'aurai", example: "J'ai faim et j'ai besoin d'une pause." },
        { verb: "aller", meaning: "to go (+ near future!)", present: ["vais", "vas", "va", "allons", "allez", "vont"], past: "je suis allé(e)", future: "j'irai", example: "Je vais voyager l'année prochaine." },
        { verb: "faire", meaning: "to do / make", present: ["fais", "fais", "fait", "faisons", "faites", "font"], past: "j'ai fait", future: "je ferai", example: "Il fait beau aujourd'hui." },
        { verb: "parler", meaning: "to speak (-er regular)", present: ["parle", "parles", "parle", "parlons", "parlez", "parlent"], past: "j'ai parlé", future: "je parlerai", example: "Parlez-vous français ou anglais ?" },
        { verb: "pouvoir", meaning: "can / may", present: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"], past: "j'ai pu", future: "je pourrai", example: "Je peux payer par carte ?" },
        { verb: "vouloir", meaning: "to want", present: ["veux", "veux", "veut", "voulons", "voulez", "veulent"], past: "j'ai voulu", future: "je voudrai (polite: je voudrais)", example: "Je voudrais un croissant, s'il vous plaît." }
      ]
    },
    it: {
      langCode: "it-IT",
      pronouns: ["io (I)", "tu (you)", "lui/lei/Lei", "noi (we)", "voi (y'all)", "loro (they)"],
      verbs: [
        { verb: "essere", meaning: "to be", present: ["sono", "sei", "è", "siamo", "siete", "sono"], past: "sono stato/a", future: "sarò", example: "Sono felice, la città è bellissima." },
        { verb: "avere", meaning: "to have", present: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"], past: "ho avuto", future: "avrò", example: "Ho una prenotazione per oggi." },
        { verb: "andare", meaning: "to go", present: ["vado", "vai", "va", "andiamo", "andate", "vanno"], past: "sono andato/a", future: "andrò", example: "Va bene, andiamo subito!" },
        { verb: "fare", meaning: "to do / make", present: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"], past: "ho fatto", future: "farò", example: "Faccio colazione e poi studio." },
        { verb: "parlare", meaning: "to speak (-are regular)", present: ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"], past: "ho parlato", future: "parlerò", example: "Scusi, parla inglese?" },
        { verb: "potere", meaning: "can / may", present: ["posso", "puoi", "può", "possiamo", "potete", "possono"], past: "ho potuto", future: "potrò", example: "Posso provarlo, per favore?" },
        { verb: "volere", meaning: "to want", present: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"], past: "ho voluto", future: "vorrò (polite: vorrei)", example: "Vorrei un gelato al pistacchio." }
      ]
    }
  },

  GRAMMAR_GUIDES: {
    de: {
      langCode: "de-DE",
      title: "German A1–A2 Core Grammar Reference",
      titleAr: "مرجع القواعد الأساسية للألمانية (A1–A2)",
      tableTitle: "The 4 German Cases (Articles: der / die / das)",
      tableHeaders: ["Case", "Role", "Masc.", "Fem.", "Neut.", "Plural"],
      tableRows: [
        ["Nominativ", "Subject (Who?)", "der / ein", "die / eine", "das / ein", "die / —"],
        ["Akkusativ", "Direct Object (Whom/What?)", "den / einen", "die / eine", "das / ein", "die / —"],
        ["Dativ", "Indirect Object (To whom?)", "dem / einem", "der / einer", "dem / einem", "den (+n)"],
        ["Genitiv", "Possession (Whose?)", "des (+s)", "der", "des (+s)", "der"]
      ],
      rules: [
        {
          title: "V2 Rule (Verb Always in 2nd Position)",
          desc: "In main statements, the conjugated verb is ALWAYS slot #2 — even if you start with a time or place word!",
          right: "Heute lerne ich Deutsch.",
          wrong: "Heute ich lerne Deutsch."
        },
        {
          title: "Modal Verbs Push Infinitive to the End",
          desc: "With können / möchten / wollen / müssen, conjugate the modal in slot #2 and send the main verb to the very end.",
          right: "Ich möchte einen Kaffee trinken.",
          wrong: "Ich möchte trinken einen Kaffee."
        },
        {
          title: "Separable Prefixes Split in Present Tense",
          desc: "Verbs like aufstehen (get up) or abfahren (depart) send their prefix to the end of the clause.",
          right: "Der Zug fährt um acht Uhr ab.",
          wrong: "Der Zug abfährt um acht Uhr."
        }
      ]
    },
    zh: {
      langCode: "zh-CN",
      title: "Mandarin Chinese Core Grammar Reference",
      titleAr: "مرجع القواعد الأساسية للصينية الماندرين",
      tableTitle: "Essential Measure Words (量词 — Number + Measure + Noun)",
      tableHeaders: ["Measure", "Pinyin", "Used For", "Example"],
      tableRows: [
        ["个", "gè", "General people / objects", "一个人 (one person), 这个 (this one)"],
        ["杯", "bēi", "Cups / glasses of drinks", "一杯咖啡 (a cup of coffee)"],
        ["张", "zhāng", "Flat items (tickets, tables)", "一张票 (one ticket)"],
        ["本", "běn", "Bound books / notebooks", "一本书 (one book)"],
        ["件", "jiàn", "Tops / shirts / matters", "一件衣服 (one piece of clothing)"],
        ["块", "kuài", "Yuan (money) / chunks", "五块 (five yuan)"]
      ],
      rules: [
        {
          title: "Time Always Comes BEFORE the Verb",
          desc: "Never put 'today / tomorrow / at 7' at the end like English. Put it right before or after the subject.",
          right: "我明天去北京。",
          wrong: "我去北京明天。"
        },
        {
          title: "Use 没 (méi) to Negate 有 (have) and Past Actions",
          desc: "Use 不 (bù) for present/habits/adjectives, but ALWAYS use 没 (méi) with 有 (have) or completed past events.",
          right: "我没有时间。",
          wrong: "我不有时间。"
        },
        {
          title: "Adjectives Need 很 (hěn), NOT 是 (shì)",
          desc: "Don't use 是 before adjectives like hot/good/busy. Use 很 as a natural linker.",
          right: "今天很热。",
          wrong: "今天是热。"
        }
      ]
    },
    ru: {
      langCode: "ru-RU",
      title: "Russian Core Grammar & 6 Cases Reference",
      titleAr: "مرجع القواعد الروسية والحالات الإعرابية الست",
      tableTitle: "The 6 Russian Cases at a Glance",
      tableHeaders: ["Case", "Question", "Core Use", "Example (город = city)"],
      tableRows: [
        ["Nominative", "кто? что?", "Subject of sentence", "Это красивый город."],
        ["Genitive", "кого? чего?", "Of / possession / 'no' (нет)", "Центр города / Нет времени."],
        ["Dative", "кому? чему?", "To/for someone (мне = to me)", "Мне нравится этот город."],
        ["Accusative", "кого? что?", "Direct object / direction", "Я люблю этот город."],
        ["Instrumental", "кем? чем?", "With (с) / by means of / job", "Кофе с молоком."],
        ["Prepositional", "о ком? где?", "Location (в/на) / about (о)", "Я живу в городе."]
      ],
      rules: [
        {
          title: "Drop 'to be' in the Present Tense",
          desc: "Russian never uses 'am / is / are' in present statements — just link subject and predicate directly.",
          right: "Я студент. Это мой друг.",
          wrong: "Я есть студент."
        },
        {
          title: "Possession Uses 'У + Genitive + есть'",
          desc: "Literally 'By me there is...' — instead of conjugating a verb 'to have'.",
          right: "У меня есть билет.",
          wrong: "Я имею билет (rare in daily speech)."
        },
        {
          title: "Past Tense Agrees by Gender, Not Person",
          desc: "Replace -ть with -л (masc), -ла (fem), -ло (neut), -ли (plural).",
          right: "Он учил / Она учила / Мы учили.",
          wrong: "Она учил."
        }
      ]
    },
    fr: {
      langCode: "fr-FR",
      title: "French Core Grammar Reference",
      titleAr: "مرجع القواعد الأساسية للفرنسية",
      tableTitle: "Articles & Contractions (Definite / Indefinite / Partitive)",
      tableHeaders: ["Type", "Masc. Sing.", "Fem. Sing.", "Before Vowel", "Plural"],
      tableRows: [
        ["Definite (the)", "le (le café)", "la (la gare)", "l' (l'hôtel)", "les (les amis)"],
        ["Indefinite (a/some)", "un (un thé)", "une (une rue)", "un / une", "des (des livres)"],
        ["Partitive (some)", "du (du pain)", "de la (de la soupe)", "de l' (de l'eau)", "des"],
        ["à + article (to/at)", "au (au parc)", "à la (à la gare)", "à l' (à l'hôtel)", "aux"]
      ],
      rules: [
        {
          title: "Wrap the Verb with ne ... pas for Negation",
          desc: "'ne' (or n' before vowel) goes before the conjugated verb, 'pas' goes right after it.",
          right: "Je ne comprends pas.",
          wrong: "Je ne pas comprends."
        },
        {
          title: "Most Adjectives Follow the Noun",
          desc: "Color, nationality, and descriptive adjectives go AFTER the noun (only short BAGS words like beau/bon/petit/grand go before).",
          right: "Un café chaud / Une ville calme.",
          wrong: "Un chaud café."
        },
        {
          title: "Use 'avoir' for Hunger, Thirst, Age & Need",
          desc: "French says 'I have hunger / 25 years / need' — never 'Je suis faim'.",
          right: "J'ai faim et j'ai besoin d'aide.",
          wrong: "Je suis faim."
        }
      ]
    },
    it: {
      langCode: "it-IT",
      title: "Italian Core Grammar Reference",
      titleAr: "مرجع القواعد الأساسية للإيطالية",
      tableTitle: "Italian Definite Articles ('the') & Noun Endings",
      tableHeaders: ["Category", "Singular", "Plural", "When to Use"],
      tableRows: [
        ["Masc. regular", "il (il caffè)", "i (i libri)", "Before standard consonants"],
        ["Masc. special", "lo (lo studente)", "gli (gli amici)", "Before s+consonant, z, gn, ps"],
        ["Masc. vowel", "l' (l'amico)", "gli (gli hotel)", "Before any vowel (a, e, i, o, u)"],
        ["Fem. regular", "la (la città)", "le (le case)", "Before consonants"],
        ["Fem. vowel", "l' (l'acqua)", "le (le amiche)", "Before any vowel"]
      ],
      rules: [
        {
          title: "Drop Subject Pronouns Unless Emphasizing",
          desc: "Verb endings (-o, -i, -a, -iamo, -ate, -ano) tell you who is acting automatically.",
          right: "Parlo italiano e studio ogni giorno.",
          wrong: "Io parlo italiano e io studio..."
        },
        {
          title: "Negation Is Simply 'non' Before the Verb",
          desc: "Unlike French's two-part ne...pas, Italian just places 'non' right before the verb!",
          right: "Non capisco.",
          wrong: "Capisco non."
        },
        {
          title: "Use Formal 'Lei' (3rd Person) with Strangers",
          desc: "Polite Italian addresses strangers using 'Lei' with the he/she verb form ('Parla inglese?').",
          right: "Scusi, parla inglese?",
          wrong: "Scusa, parli inglese? (informal only)"
        }
      ]
    }
  },

  // 5-Language Side-by-Side Polyglot Matrix (48 High-Frequency Concepts across 6 Categories)
  POLYGLOT_MATRIX: [
    // Greetings & Social
    { cat: "greetings", concept: "Hello / Good day", de: "Guten Tag", zh: "你好", ru: "Здравствуйте", fr: "Bonjour", it: "Buongiorno" },
    { cat: "greetings", concept: "Good morning", de: "Guten Morgen", zh: "早上好", ru: "Доброе утро", fr: "Bonjour", it: "Buongiorno" },
    { cat: "greetings", concept: "Good evening", de: "Guten Abend", zh: "晚上好", ru: "Добрый вечер", fr: "Bonsoir", it: "Buonasera" },
    { cat: "greetings", concept: "Good night", de: "Gute Nacht", zh: "晚安", ru: "Спокойной ночи", fr: "Bonne nuit", it: "Buonanotte" },
    { cat: "greetings", concept: "Thank you very much", de: "Danke schön", zh: "非常感谢", ru: "Большое спасибо", fr: "Merci beaucoup", it: "Grazie mille" },
    { cat: "greetings", concept: "Please / You're welcome", de: "Bitte schön", zh: "请 / 不客气", ru: "Пожалуйста", fr: "S'il vous plaît", it: "Per favore" },
    { cat: "greetings", concept: "Excuse me / Sorry", de: "Entschuldigung", zh: "对不起", ru: "Извините", fr: "Excusez-moi", it: "Scusi" },
    { cat: "greetings", concept: "Goodbye", de: "Auf Wiedersehen", zh: "再见", ru: "До свидания", fr: "Au revoir", it: "Arrivederci" },
    { cat: "greetings", concept: "Nice to meet you", de: "Freut mich", zh: "很高兴认识你", ru: "Очень приятно", fr: "Enchanté", it: "Piacere" },
    { cat: "greetings", concept: "No problem", de: "Kein Problem", zh: "没问题", ru: "Без проблем", fr: "Pas de problème", it: "Nessun problema" },

    // Travel & City
    { cat: "travel", concept: "Where is ...?", de: "Wo ist ...?", zh: "在哪里？", ru: "Где ...?", fr: "Où est ... ?", it: "Dov'è ...?" },
    { cat: "travel", concept: "Train station", de: "Bahnhof", zh: "火车站", ru: "Вокзал", fr: "La gare", it: "La stazione" },
    { cat: "travel", concept: "Straight ahead", de: "geradeaus", zh: "一直走", ru: "Прямо", fr: "Tout droit", it: "Sempre dritto" },
    { cat: "travel", concept: "Left and right", de: "links und rechts", zh: "左边和右边", ru: "Налево и направо", fr: "À gauche et à droite", it: "A sinistra e a destra" },
    { cat: "travel", concept: "Here and there", de: "hier und dort", zh: "这里和那里", ru: "Здесь и там", fr: "Ici et là-bas", it: "Qui e là" },
    { cat: "travel", concept: "One ticket, please", de: "Eine Fahrkarte, bitte", zh: "一张票", ru: "Один билет", fr: "Un billet, s'il vous plaît", it: "Un biglietto, per favore" },
    { cat: "travel", concept: "I have a reservation", de: "Ich habe eine Reservierung", zh: "我预订了房间", ru: "У меня бронь", fr: "J'ai une réservation", it: "Ho una prenotazione" },
    { cat: "travel", concept: "I need help", de: "Ich brauche Hilfe", zh: "请帮帮我", ru: "Мне нужна помощь", fr: "J'ai besoin d'aide", it: "Ho bisogno di aiuto" },

    // Food, Café & Shopping
    { cat: "food", concept: "How much does it cost?", de: "Wie viel kostet das?", zh: "多少钱？", ru: "Сколько стоит?", fr: "Combien ça coûte ?", it: "Quanto costa?" },
    { cat: "food", concept: "Too expensive", de: "Das ist zu teuer", zh: "太贵了", ru: "Слишком дорого", fr: "C'est trop cher", it: "È troppo caro" },
    { cat: "food", concept: "I would like ...", de: "Ich möchte ...", zh: "我要...", ru: "Мне, пожалуйста...", fr: "Je voudrais ...", it: "Vorrei ..." },
    { cat: "food", concept: "One coffee, please", de: "Einen Kaffee, bitte", zh: "一杯咖啡", ru: "Один кофе", fr: "Un café, s'il vous plaît", it: "Un caffè, per favore" },
    { cat: "food", concept: "Water", de: "Wasser", zh: "水", ru: "Вода", fr: "De l'eau", it: "Acqua" },
    { cat: "food", concept: "The bill, please", de: "Die Rechnung, bitte", zh: "买单", ru: "Счёт, пожалуйста", fr: "L'addition, s'il vous plaît", it: "Il conto, per favore" },
    { cat: "food", concept: "Very delicious!", de: "Das schmeckt sehr gut", zh: "很好吃", ru: "Очень вкусно", fr: "C'est délicieux", it: "È buonissimo" },
    { cat: "food", concept: "I am hungry", de: "Ich habe Hunger", zh: "我饿了", ru: "Я голоден", fr: "J'ai faim", it: "Ho fame" },

    // Time, Numbers & Weather
    { cat: "time", concept: "Today", de: "Heute", zh: "今天", ru: "Сегодня", fr: "Aujourd'hui", it: "Oggi" },
    { cat: "time", concept: "Tomorrow", de: "Morgen", zh: "明天", ru: "Завтра", fr: "Demain", it: "Domani" },
    { cat: "time", concept: "Yesterday", de: "Gestern", zh: "昨天", ru: "Вчера", fr: "Hier", it: "Ieri" },
    { cat: "time", concept: "Now", de: "Jetzt", zh: "现在", ru: "Сейчас", fr: "Maintenant", it: "Adesso" },
    { cat: "time", concept: "Every day", de: "Jeden Tag", zh: "每天", ru: "Каждый день", fr: "Tous les jours", it: "Ogni giorno" },
    { cat: "time", concept: "1, 2, 3, 4, 5", de: "eins, zwei, drei, vier, fünf", zh: "一，二，三，四，五", ru: "один, два, три, четыре, пять", fr: "un, deux, trois, quatre, cinq", it: "uno, due, tre, quattro, cinque" },
    { cat: "time", concept: "It is raining", de: "Es regnet", zh: "下雨了", ru: "Идёт дождь", fr: "Il pleut", it: "Piove" },
    { cat: "time", concept: "Hot / Cold", de: "Warm / Kalt", zh: "很热 / 很冷", ru: "Тепло / Холодно", fr: "Il fait chaud / froid", it: "Fa caldo / freddo" },

    // People, Family & Feelings
    { cat: "people", concept: "My name is ...", de: "Ich heiße ...", zh: "我叫...", ru: "Меня зовут ...", fr: "Je m'appelle ...", it: "Mi chiamo ..." },
    { cat: "people", concept: "Family", de: "Familie", zh: "家人", ru: "Семья", fr: "Famille", it: "Famiglia" },
    { cat: "people", concept: "Friend", de: "Freund", zh: "朋友", ru: "Друг", fr: "Ami", it: "Amico" },
    { cat: "people", concept: "Happy", de: "Glücklich", zh: "快乐", ru: "Счастливый", fr: "Heureux", it: "Felice" },
    { cat: "people", concept: "I am tired", de: "Ich bin müde", zh: "我有点累", ru: "Я устал", fr: "Je suis fatigué", it: "Sono stanco" },
    { cat: "people", concept: "I am busy", de: "Ich bin beschäftigt", zh: "我很忙", ru: "Я занят", fr: "Je suis occupé", it: "Sono impegnato" },

    // Core Verbs & Comprehension
    { cat: "actions", concept: "Yes / No", de: "Ja / Nein", zh: "是的 / 不是", ru: "Да / Нет", fr: "Oui / Non", it: "Sì / No" },
    { cat: "actions", concept: "I don't understand", de: "Ich verstehe nicht", zh: "我不懂", ru: "Я не понимаю", fr: "Je ne comprends pas", it: "Non capisco" },
    { cat: "actions", concept: "More slowly, please", de: "Bitte langsam", zh: "慢一点", ru: "Медленнее", fr: "Plus lentement", it: "Più lentamente" },
    { cat: "actions", concept: "I like reading", de: "Ich lese gern", zh: "我喜欢看书", ru: "Я люблю читать", fr: "J'aime lire", it: "Mi piace leggere" },
    { cat: "actions", concept: "Book", de: "Buch", zh: "书", ru: "Книга", fr: "Livre", it: "Libro" },
    { cat: "actions", concept: "In my opinion", de: "Meiner Meinung nach", zh: "我觉得", ru: "По-моему", fr: "À mon avis", it: "Secondo me" },
    { cat: "actions", concept: "Because", de: "Weil", zh: "因为", ru: "Потому что", fr: "Parce que", it: "Perché" },
    { cat: "actions", concept: "Maybe", de: "Vielleicht", zh: "可能", ru: "Может быть", fr: "Peut-être", it: "Forse" }
  ],

  // True Cognates & Shared International Words (المتشابهات الحقيقية عبر اللغات الخمس)
  TRUE_COGNATES: [
    { meaning: "Coffee (قهوة)", de: "Kaffee", zh: "咖啡 (kāfēi)", ru: "Кофе", fr: "Café", it: "Caffè" },
    { meaning: "Music (موسيقى)", de: "Musik", zh: "音乐 (yīnyuè)", ru: "Музыка", fr: "Musique", it: "Musica" },
    { meaning: "Hotel (فندق)", de: "Hotel", zh: "酒店 (jiǔdiàn)", ru: "Отель", fr: "Hôtel", it: "Hotel" },
    { meaning: "Restaurant (مطعم)", de: "Restaurant", zh: "餐厅 (cāntīng)", ru: "Ресторан", fr: "Restaurant", it: "Ristorante" },
    { meaning: "Museum (متحف)", de: "Museum", zh: "博物馆", ru: "Музей", fr: "Musée", it: "Museo" },
    { meaning: "University (جامعة)", de: "Universität", zh: "大学 (dàxué)", ru: "Университет", fr: "Université", it: "Università" },
    { meaning: "Doctor (طبيب)", de: "Doktor", zh: "医生 (yīshēng)", ru: "Доктор", fr: "Docteur", it: "Dottore" },
    { meaning: "Bank (بنك)", de: "Bank", zh: "银行 (yínháng)", ru: "Банк", fr: "Banque", it: "Banca" },
    { meaning: "Park (حديقة)", de: "Park", zh: "公园 (gōngyuán)", ru: "Парк", fr: "Parc", it: "Parco" },
    { meaning: "Problem (مشكلة)", de: "Problem", zh: "问题 (wèntí)", ru: "Проблема", fr: "Problème", it: "Problema" },
    { meaning: "Culture (ثقافة)", de: "Kultur", zh: "文化 (wénhuà)", ru: "Культура", fr: "Culture", it: "Cultura" },
    { meaning: "Information (معلومات)", de: "Information", zh: "信息 (xìnxī)", ru: "Информация", fr: "Information", it: "Informazione" },
    { meaning: "Telephone (هاتف)", de: "Telefon", zh: "电话 (diànhuà)", ru: "Телефон", fr: "Téléphone", it: "Telefono" },
    { meaning: "Center (مركز)", de: "Zentrum", zh: "中心 (zhōngxīn)", ru: "Центр", fr: "Centre", it: "Centro" },
    { meaning: "Taxi (تاكسي)", de: "Taxi", zh: "出租车", ru: "Такси", fr: "Taxi", it: "Taxi" },
    { meaning: "Metro / Subway (مترو)", de: "U-Bahn", zh: "地铁 (dìtiě)", ru: "Метро", fr: "Métro", it: "Metro" },
    { meaning: "Student (طالب)", de: "Student", zh: "学生 (xuésheng)", ru: "Студент", fr: "Étudiant", it: "Studente" },
    { meaning: "Pharmacy (صيدلية)", de: "Apotheke", zh: "药店 (yàodiàn)", ru: "Аптека", fr: "Pharmacie", it: "Farmacia" }
  ],

  FALSE_FRIENDS: [
    { pair: "FR ↔ IT", wordA: "FR: salir (to make dirty)", wordB: "IT: salire (to go up / climb)", tip: "Opposite meanings! Italian 'salire' = French 'monter'." },
    { pair: "FR ↔ IT", wordA: "FR: fermer (to close)", wordB: "IT: fermare (to stop)", tip: "To close in Italian is 'chiudere'; 'fermare' means to stop a bus/person!" },
    { pair: "FR ↔ IT", wordA: "FR: attendre (to wait)", wordB: "IT: attento (careful)", tip: "Daily Italian uses 'aspettare' for waiting; 'attento' means careful!" },
    { pair: "FR ↔ IT", wordA: "FR: caméra (video camera)", wordB: "IT: camera (bedroom / hotel room)", tip: "In an Italian hotel, 'camera' is your room — French 'chambre'!" },
    { pair: "FR ↔ IT", wordA: "FR: regarder (to look at)", wordB: "IT: riguardare (to concern / regard)", tip: "To look at in Italian is 'guardare', not 'riguardare'." },
    { pair: "FR ↔ IT", wordA: "FR: entendre (to hear)", wordB: "IT: intendere (to mean / intend)", tip: "To hear in Italian is 'sentire'!" },
    { pair: "FR ↔ IT", wordA: "FR: parent (parent)", wordB: "IT: parente (relative)", tip: "Italian 'genitori' = parents; 'parenti' = extended relatives!" },
    { pair: "FR ↔ IT", wordA: "FR: magasin (shop / store)", wordB: "IT: magazzino (warehouse)", tip: "An Italian shop is 'negozio'; 'magazzino' is a storage warehouse." },
    { pair: "FR ↔ IT", wordA: "FR: bureau (desk / office)", wordB: "IT: burro (butter!)", tip: "Don't ask for 'burro' when you mean an office ('ufficio')!" },
    { pair: "DE ↔ EN", wordA: "DE: bekommen (to receive / get)", wordB: "EN: become (DE: werden)", tip: "'Ich bekomme einen Kaffee' = I'll get a coffee (NOT I become a coffee!)." },
    { pair: "DE ↔ EN", wordA: "DE: aktuell (current / up-to-date)", wordB: "EN: actual (DE: eigentlich)", tip: "'Aktuelle Nachrichten' means current news, not actual news." },
    { pair: "DE ↔ EN", wordA: "DE: Gift (poison!)", wordB: "EN: gift (DE: Geschenk)", tip: "Huge trap! Always use 'Geschenk' for a present in German." },
    { pair: "DE ↔ EN", wordA: "DE: bald (soon)", wordB: "EN: bald (DE: kahl)", tip: "'Bis bald!' means 'See you soon!'." },
    { pair: "DE ↔ EN", wordA: "DE: Chef (boss / manager)", wordB: "EN: chef / cook (DE: Koch)", tip: "Your 'Chef' in Germany is your office boss, not the kitchen cook!" },
    { pair: "DE ↔ EN", wordA: "DE: fast (almost)", wordB: "EN: fast (DE: schnell)", tip: "'Fast fertig' means 'almost done', not 'quickly done'." },
    { pair: "RU ↔ Latin", wordA: "RU: В, Р, Н, С, У, Х", wordB: "Sounds: V, R, N, S, OO, KH", tip: "Never read Russian 'Ресторан' as 'Pectopah' — it's 'Restoran'!" },
    { pair: "RU ↔ EN", wordA: "RU: магазин (shop / store)", wordB: "EN: magazine (RU: журнал)", tip: "Just like French 'magasin', Russian 'магазин' is a store!" },
    { pair: "RU ↔ EN", wordA: "RU: фамилия (last name / surname)", wordB: "EN: family (RU: семья)", tip: "In Russia, 'фамилия' asks for your surname, while 'семья' means family." }
  ],

  // Interactive Click-to-Translate Reader Library
  READER_TEXTS: [
    {
      id: "rd_de_1",
      langId: "de",
      langCode: "de-DE",
      level: "A1–A2",
      title: "Ein Wochenende in München",
      text: "Hallo! Ich heiße Lukas und ich wohne in Berlin. Am Wochenende plane ich eine Reise nach München. Ich kaufe eine Fahrkarte hin und zurück am Bahnhof. Im Zug trinke ich einen Kaffee und lese ein interessantes Buch. In München ist das Wetter heute wunderbar: die Sonne scheint und es ist warm. Ich gehe zuerst geradeaus in die Altstadt und esse dort eine Suppe. Das schmeckt sehr gut und ist nicht zu teuer! Abends treffe ich meinen Freund Omar in einem ruhigen Café. Wir sprechen Deutsch und machen Pläne für morgen."
    },
    {
      id: "rd_zh_1",
      langId: "zh",
      langCode: "zh-CN",
      level: "HSK 1–2",
      title: "我的一天 (My Day)",
      text: "你好 ！ 我 叫 小明 。 每天 早上 七点 我 起床 ， 然后 吃 早饭 ， 喝 一杯 热茶 。 上午 我 在 公司 工作 ， 今天 很忙 。 中午 我 饿了 ， 和 朋友 一起 去 附近 的 饭馆 吃饭 。 菜 很好吃 ， 也 不贵 。 下午 我 坐 地铁 回家 。 晚上 我 喜欢 看书 ， 听 音乐 ， 还 学习 中文 二十 分钟 。 我 觉得 学习 语言 很有意思 ！"
    },
    {
      id: "rd_ru_1",
      langId: "ru",
      langCode: "ru-RU",
      level: "A1–A2",
      title: "Утро в Санкт-Петербурге",
      text: "Доброе утро! Меня зовут Анна, я студентка и живу в красивом городе. Сегодня солнечно и тепло. Я встаю рано, завтракаю дома и иду в центр. Извините, где здесь ближайшая станция метро? Идите прямо, а потом направо — это очень близко! В кафе я заказываю один кофе и чай. Всё очень вкусно и недорого. Вечером я читаю книгу и учу новые слова каждый день."
    },
    {
      id: "rd_fr_1",
      langId: "fr",
      langCode: "fr-FR",
      level: "A1–A2",
      title: "Un dimanche calme à Lyon",
      text: "Bonjour ! Aujourd'hui, il fait très beau à Lyon. Je me lève tôt et je vais à la boulangerie près d'ici. Je voudrais deux croissants et un café, s'il vous plaît. C'est délicieux ! Ensuite, je vais au parc avec mon ami Karim. Le quartier est calme, propre et historique. Nous parlons de nos projets pour l'année prochaine : je vais voyager et continuer à étudier tous les jours. À mon avis, apprendre cinq langues est passionnant !"
    },
    {
      id: "rd_it_1",
      langId: "it",
      langCode: "it-IT",
      level: "A1–A2",
      title: "Una passeggiata a Firenze",
      text: "Buongiorno! Oggi c'è il sole a Firenze e la piazza è molto vivace. Mi sveglio presto, faccio colazione con un caffè al banco e compro un biglietto per il museo. Scusi, dov'è la stazione? Sempre dritto e poi a sinistra, è qui vicino! A pranzo ho fame e ordino una pasta: è buonissima! Nel pomeriggio preferisco leggere un libro tranquillo e studiare italiano ogni giorno. Avanti così!"
    }
  ],

  // Writing Canvas Guided Practice Characters
  CANVAS_CHARS: {
    zh: [
      { char: "一", pinyin: "yī", strokes: 1, meaning: "one (1 horizontal stroke left→right)" },
      { char: "二", pinyin: "èr", strokes: 2, meaning: "two (short top, longer bottom)" },
      { char: "三", pinyin: "sān", strokes: 3, meaning: "three (top, middle, longest bottom)" },
      { char: "人", pinyin: "rén", strokes: 2, meaning: "person (left sweep, then right sweep)" },
      { char: "大", pinyin: "dà", strokes: 3, meaning: "big (horizontal, then person)" },
      { char: "口", pinyin: "kǒu", strokes: 3, meaning: "mouth (left down, top+right turn, close bottom)" },
      { char: "日", pinyin: "rì", strokes: 4, meaning: "sun / day" },
      { char: "水", pinyin: "shuǐ", strokes: 4, meaning: "water (center hook first, left, then right)" },
      { char: "好", pinyin: "hǎo", strokes: 6, meaning: "good (女 woman + 子 child)" },
      { char: "你", pinyin: "nǐ", strokes: 7, meaning: "you" },
      { char: "我", pinyin: "wǒ", strokes: 7, meaning: "I / me" },
      { char: "中", pinyin: "zhōng", strokes: 4, meaning: "middle / China (box first, center vertical last)" },
      { char: "文", pinyin: "wén", strokes: 4, meaning: "language / script" },
      { char: "学", pinyin: "xué", strokes: 8, meaning: "to study / learn" }
    ],
    ru: [
      { char: "Д", pinyin: "d", strokes: 3, meaning: "Cyrillic D (дом = house)" },
      { char: "Ж", pinyin: "zh", strokes: 4, meaning: "Cyrillic ZH (жизнь = life)" },
      { char: "И", pinyin: "ee", strokes: 3, meaning: "Cyrillic I (имя = name — backwards N!)" },
      { char: "Л", pinyin: "l", strokes: 2, meaning: "Cyrillic L (лампа = lamp)" },
      { char: "П", pinyin: "p", strokes: 3, meaning: "Cyrillic P (привет = hi)" },
      { char: "Ф", pinyin: "f", strokes: 2, meaning: "Cyrillic F (фото = photo)" },
      { char: "Ц", pinyin: "ts", strokes: 4, meaning: "Cyrillic TS (центр = center)" },
      { char: "Ч", pinyin: "ch", strokes: 2, meaning: "Cyrillic CH (чай = tea)" },
      { char: "Ш", pinyin: "sh", strokes: 4, meaning: "Cyrillic SH (школа = school)" },
      { char: "Щ", pinyin: "shch", strokes: 5, meaning: "Cyrillic SHCH (счастье = happiness)" },
      { char: "Ы", pinyin: "y (deep)", strokes: 3, meaning: "Cyrillic Y (вы = you formal)" },
      { char: "Э", pinyin: "eh", strokes: 2, meaning: "Cyrillic E (это = this)" },
      { char: "Ю", pinyin: "yoo", strokes: 3, meaning: "Cyrillic YU (люблю = I love)" },
      { char: "Я", pinyin: "ya", strokes: 3, meaning: "Cyrillic YA (я = I — backwards R!)" }
    ]
  }
};
