/* Quinque Linguae — Complete Alphabets, Syllables/Stress & Word Families (Morphology) */
window.QUINQUE_LINGUISTICS = {
  ALPHABETS: {
    de: {
      title: "German Complete Alphabet & Special Sounds (30 Letters + Digraphs)",
      titleAr: "الأبجدية الألمانية الكاملة والأصوات المركبة (30 حرفًا)",
      langCode: "de-DE",
      summary: "German uses the 26 Latin letters plus 3 umlauts (Ä, Ö, Ü) and Eszett (ß). Spelling is highly phonetic once you learn key letter pairs.",
      summaryAr: "تستخدم الألمانية 26 حرفًا لاتينيًا + 3 أحرف ممالة (Ä, Ö, Ü) وحرف (ß). النطق منتظم جدًا بمجرد حفظ التراكيب الأساسية.",
      items: [
        { char: "A a", ipa: "/aː/", sound: "ah (father)", ex: "Apfel", meaning: "apple" },
        { char: "Ä ä", ipa: "/ɛː/", sound: "eh (care)", ex: "Äpfel", meaning: "apples" },
        { char: "B b", ipa: "/b/ (end: /p/)", sound: "b (p at end)", ex: "Buch", meaning: "book" },
        { char: "C c", ipa: "/ts/ or /k/", sound: "ts / k", ex: "Café", meaning: "café" },
        { char: "D d", ipa: "/d/ (end: /t/)", sound: "d (t at end)", ex: "Danke", meaning: "thanks" },
        { char: "E e", ipa: "/eː/ or /ə/", sound: "ay / uh", ex: "Essen", meaning: "food" },
        { char: "F f", ipa: "/f/", sound: "f", ex: "Freund", meaning: "friend" },
        { char: "G g", ipa: "/ɡ/", sound: "hard g (go)", ex: "Guten", meaning: "good" },
        { char: "H h", ipa: "/h/ (silent mid)", sound: "h (lengthens vowel)", ex: "Haus", meaning: "house" },
        { char: "I i", ipa: "/iː/ or /ɪ/", sound: "ee / ih", ex: "Ich", meaning: "I" },
        { char: "J j", ipa: "/j/", sound: "y (yes)", ex: "Ja", meaning: "yes" },
        { char: "K k", ipa: "/k/", sound: "k", ex: "Kaffee", meaning: "coffee" },
        { char: "L l", ipa: "/l/", sound: "clear l", ex: "Lernen", meaning: "to learn" },
        { char: "M m", ipa: "/m/", sound: "m", ex: "Morgen", meaning: "morning" },
        { char: "N n", ipa: "/n/", sound: "n", ex: "Nacht", meaning: "night" },
        { char: "O o", ipa: "/oː/", sound: "oh", ex: "Oft", meaning: "often" },
        { char: "Ö ö", ipa: "/øː/", sound: "ur (rounded lips)", ex: "Schön", meaning: "beautiful" },
        { char: "P p", ipa: "/p/", sound: "p", ex: "Park", meaning: "park" },
        { char: "Q q", ipa: "/kv/", sound: "kv (with u)", ex: "Quelle", meaning: "source" },
        { char: "R r", ipa: "/ʁ/", sound: "soft uvular r", ex: "Rechts", meaning: "right" },
        { char: "S s", ipa: "/z/ or /s/", sound: "z before vowel", ex: "Sonne", meaning: "sun" },
        { char: "ß", ipa: "/s/", sound: "sharp ss (after long vowel)", ex: "Heißen", meaning: "to be called" },
        { char: "T t", ipa: "/t/", sound: "t", ex: "Tag", meaning: "day" },
        { char: "U u", ipa: "/uː/", sound: "oo (moon)", ex: "Uhr", meaning: "clock/o'clock" },
        { char: "Ü ü", ipa: "/yː/", sound: "ee with rounded lips", ex: "Übung", meaning: "practice" },
        { char: "V v", ipa: "/f/", sound: "f (usually)", ex: "Vater", meaning: "father" },
        { char: "W w", ipa: "/v/", sound: "v (water -> vasser)", ex: "Wasser", meaning: "water" },
        { char: "X x", ipa: "/ks/", sound: "ks", ex: "Taxi", meaning: "taxi" },
        { char: "Y y", ipa: "/yː/", sound: "ü / ee", ex: "Typ", meaning: "type" },
        { char: "Z z", ipa: "/ts/", sound: "ts (cats)", ex: "Zeit", meaning: "time" }
      ],
      combos: [
        { char: "ei", ipa: "/aɪ̯/", sound: "eye", ex: "Eins", meaning: "one" },
        { char: "ie", ipa: "/iː/", sound: "long ee", ex: "Wie", meaning: "how" },
        { char: "eu / äu", ipa: "/ɔʏ̯/", sound: "oy", ex: "Deutsch", meaning: "German" },
        { char: "ch", ipa: "/ç/ or /x/", sound: "soft kh / Arabic خ", ex: "Ich / Buch", meaning: "I / book" },
        { char: "sch", ipa: "/ʃ/", sound: "sh", ex: "Schule", meaning: "school" },
        { char: "sp / st", ipa: "/ʃp/ /ʃt/", sound: "shp / sht (at start)", ex: "Stadt", meaning: "city" }
      ]
    },

    zh: {
      title: "Mandarin Pinyin Sound System (Initials + Key Finals)",
      titleAr: "نظام أصوات البينيين الصيني (البدايات والنهايات)",
      langCode: "zh-CN",
      summary: "Mandarin has no alphabet — characters represent syllables built from an Initial (consonant) + Final (vowel/ending) + Tone. Watch tricky letters: q, x, zh, c, z!",
      summaryAr: "الصينية لا تستخدم أبجدية بل مقاطع صوتية (بداية + نهاية + نغمة). انتبه للحروف ذات النطق الخاص مثل q وx وzh وc وz.",
      items: [
        { char: "b / p", ipa: "/p/ /pʰ/", sound: "unaspirated b / airy p", ex: "爸爸 / 朋友", meaning: "dad / friend", speak: "爸爸" },
        { char: "m / f", ipa: "/m/ /f/", sound: "m / f", ex: "妈妈 / 方便", meaning: "mom / convenient", speak: "妈妈" },
        { char: "d / t", ipa: "/t/ /tʰ/", sound: "clean d / airy t", ex: "大 / 他", meaning: "big / he", speak: "大" },
        { char: "n / l", ipa: "/n/ /l/", sound: "n / l", ex: "你 / 累", meaning: "you / tired", speak: "你" },
        { char: "g / k / h", ipa: "/k/ /kʰ/ /x/", sound: "g / airy k / strong h (خ)", ex: "高兴 / 好", meaning: "happy / good", speak: "好" },
        { char: "j", ipa: "/tɕ/", sound: "soft 'j' (tongue flat)", ex: "今天", meaning: "today", speak: "今天" },
        { char: "q", ipa: "/tɕʰ/", sound: "airy 'ch' (cheese)", ex: "请", meaning: "please", speak: "请" },
        { char: "x", ipa: "/ɕ/", sound: "soft 'sh' (sheep)", ex: "谢谢", meaning: "thank you", speak: "谢谢" },
        { char: "zh", ipa: "/ʈʂ/", sound: "curled-tongue 'j'", ex: "中文", meaning: "Chinese", speak: "中文" },
        { char: "ch", ipa: "/ʈʂʰ/", sound: "curled-tongue 'ch'", ex: "茶", meaning: "tea", speak: "茶" },
        { char: "sh", ipa: "/ʂ/", sound: "curled-tongue 'sh'", ex: "是", meaning: "yes / to be", speak: "是" },
        { char: "r", ipa: "/ʐ/", sound: "curled 'r/zh' blend", ex: "热", meaning: "hot", speak: "热" },
        { char: "z", ipa: "/ts/", sound: "dz (reads)", ex: "再见", meaning: "goodbye", speak: "再见" },
        { char: "c", ipa: "/tsʰ/", sound: "ts (cats)", ex: "菜单", meaning: "menu", speak: "菜单" },
        { char: "s", ipa: "/s/", sound: "s (sun)", ex: "三", meaning: "three", speak: "三" },
        { char: "y / w", ipa: "/j/ /w/", sound: "y / w", ex: "一 / 我", meaning: "one / I", speak: "我" }
      ],
      combos: [
        { char: "a / o / e", ipa: "/a/ /o/ /ɤ/", sound: "ah / aw / uh", ex: "大 / 我 / 饿", meaning: "big / I / hungry", speak: "我饿了" },
        { char: "i / u / ü", ipa: "/i/ /u/ /y/", sound: "ee / oo / rounded ee", ex: "一 / 五 / 绿", meaning: "1 / 5 / green", speak: "绿茶" },
        { char: "ai / ei / ao / ou", ipa: "/aɪ/ /eɪ/ /aʊ/ /oʊ/", sound: "eye / ay / ow / oh", ex: "太 / 没 / 好 / 都", meaning: "too / not / good / all", speak: "太好了" },
        { char: "an / en / ang / eng", ipa: "/an/ /ən/ /ɑŋ/ /əŋ/", sound: "ahn / un / ahng / ung", ex: "看 / 很 / 忙 / 冷", meaning: "see / very / busy / cold", speak: "很忙" }
      ]
    },

    ru: {
      title: "Russian Complete Cyrillic Alphabet (All 33 Letters)",
      titleAr: "الأبجدية السيريلية الروسية الكاملة (جميع الـ 33 حرفًا)",
      langCode: "ru-RU",
      summary: "All 33 Cyrillic letters in alphabetical order. Note the two silent signs: Ъ (hard sign) and Ь (soft sign, palatalizes the preceding consonant).",
      summaryAr: "جميع أحرف الأبجدية السيريلية الـ 33 بالترتيب. لاحظ علامتي النطق الصامتتين: Ъ (التفخيم) وЬ (الترقيق).",
      items: [
        { char: "А а", ipa: "/a/", sound: "a (father)", ex: "Аптека", meaning: "pharmacy" },
        { char: "Б б", ipa: "/b/", sound: "b", ex: "Билет", meaning: "ticket" },
        { char: "В в", ipa: "/v/", sound: "v (NOT b!)", ex: "Вода", meaning: "water" },
        { char: "Г г", ipa: "/ɡ/", sound: "g (go)", ex: "Город", meaning: "city" },
        { char: "Д д", ipa: "/d/", sound: "d", ex: "Да", meaning: "yes" },
        { char: "Е е", ipa: "/je/", sound: "ye (yes)", ex: "Есть", meaning: "to eat" },
        { char: "Ё ё", ipa: "/jo/", sound: "yo (always stressed!)", ex: "Всё", meaning: "everything" },
        { char: "Ж ж", ipa: "/ʐ/", sound: "zh (treasure)", ex: "Жизнь", meaning: "life" },
        { char: "З з", ipa: "/z/", sound: "z", ex: "Завтра", meaning: "tomorrow" },
        { char: "И и", ipa: "/i/", sound: "ee", ex: "Имя", meaning: "name" },
        { char: "Й й", ipa: "/j/", sound: "short y (boy)", ex: "Чай", meaning: "tea" },
        { char: "К к", ipa: "/k/", sound: "k", ex: "Кофе", meaning: "coffee" },
        { char: "Л л", ipa: "/l/", sound: "l", ex: "Лампа", meaning: "lamp" },
        { char: "М м", ipa: "/m/", sound: "m", ex: "Метро", meaning: "metro" },
        { char: "Н н", ipa: "/n/", sound: "n (NOT h!)", ex: "Нет", meaning: "no" },
        { char: "О о", ipa: "/o/ or /ɐ/", sound: "o (a when unstressed)", ex: "Окно", meaning: "window" },
        { char: "П п", ipa: "/p/", sound: "p", ex: "Привет", meaning: "hi" },
        { char: "Р р", ipa: "/r/", sound: "rolled r (NOT p!)", ex: "Россия", meaning: "Russia" },
        { char: "С с", ipa: "/s/", sound: "s (always s)", ex: "Спасибо", meaning: "thank you" },
        { char: "Т т", ipa: "/t/", sound: "t", ex: "Там", meaning: "there" },
        { char: "У у", ipa: "/u/", sound: "oo (NOT y!)", ex: "Утро", meaning: "morning" },
        { char: "Ф ф", ipa: "/f/", sound: "f", ex: "Фото", meaning: "photo" },
        { char: "Х х", ipa: "/x/", sound: "kh (Arabic خ)", ex: "Хорошо", meaning: "good" },
        { char: "Ц ц", ipa: "/ts/", sound: "ts (cats)", ex: "Центр", meaning: "center" },
        { char: "Ч ч", ipa: "/tɕ/", sound: "ch (cheese)", ex: "Час", meaning: "hour" },
        { char: "Ш ш", ipa: "/ʂ/", sound: "hard sh", ex: "Школа", meaning: "school" },
        { char: "Щ щ", ipa: "/ɕː/", sound: "long soft shch", ex: "Счастье", meaning: "happiness" },
        { char: "Ъ ъ", ipa: "—", sound: "hard sign (brief break)", ex: "Объект", meaning: "object" },
        { char: "Ы ы", ipa: "/ɨ/", sound: "deep 'ih/oo' back vowel", ex: "Вы", meaning: "you (formal)" },
        { char: "Ь ь", ipa: "/ʲ/", sound: "soft sign (softens consonant)", ex: "День", meaning: "day" },
        { char: "Э э", ipa: "/ɛ/", sound: "eh (met)", ex: "Это", meaning: "this" },
        { char: "Ю ю", ipa: "/ju/", sound: "yoo (you)", ex: "Люблю", meaning: "I love" },
        { char: "Я я", ipa: "/ja/", sound: "ya (yard)", ex: "Я", meaning: "I / me" }
      ],
      combos: []
    },

    fr: {
      title: "French Alphabet, Accents & Nasal Combinations",
      titleAr: "الأبجدية الفرنسية وعلامات النطق والأنفية",
      langCode: "fr-FR",
      summary: "French uses 26 letters plus accent marks (é, è, ê, ç) that change vowel sounds. Final consonants (except c, r, f, l — 'CaReFuL') are usually silent.",
      summaryAr: "تستخدم الفرنسية 26 حرفًا مع علامات تغيّر صوت الحرف (é, è, ê, ç). غالبًا الحروف الساكنة في نهاية الكلمة تكون صامتة عدا (c, r, f, l).",
      items: [
        { char: "A a", ipa: "/a/", sound: "ah", ex: "Ami", meaning: "friend" },
        { char: "B b", ipa: "/b/", sound: "b", ex: "Bonjour", meaning: "hello" },
        { char: "C c / Ç ç", ipa: "/k/ or /s/", sound: "k (s before e/i or ç)", ex: "Café / Ça", meaning: "coffee / that" },
        { char: "D d", ipa: "/d/", sound: "d (silent at end)", ex: "Demain", meaning: "tomorrow" },
        { char: "E e", ipa: "/ə/", sound: "uh (silent at end)", ex: "Petit", meaning: "small" },
        { char: "É é", ipa: "/e/", sound: "ay (café)", ex: "Café", meaning: "coffee" },
        { char: "È è / Ê ê", ipa: "/ɛ/", sound: "eh (bet)", ex: "Très / Être", meaning: "very / to be" },
        { char: "F f", ipa: "/f/", sound: "f", ex: "Famille", meaning: "family" },
        { char: "G g", ipa: "/ɡ/ or /ʒ/", sound: "g (zh before e/i)", ex: "Gare / Rouge", meaning: "station / red" },
        { char: "H h", ipa: "—", sound: "ALWAYS silent!", ex: "Hôtel", meaning: "hotel" },
        { char: "I i", ipa: "/i/", sound: "ee", ex: "Ici", meaning: "here" },
        { char: "J j", ipa: "/ʒ/", sound: "zh (measure)", ex: "Jour", meaning: "day" },
        { char: "K k / L l", ipa: "/k/ /l/", sound: "k / clear l", ex: "Lire", meaning: "to read" },
        { char: "M m / N n", ipa: "/m/ /n/", sound: "m / n (or nasalizes)", ex: "Merci", meaning: "thank you" },
        { char: "O o", ipa: "/o/ or /ɔ/", sound: "oh", ex: "Oui / Bon", meaning: "yes / good" },
        { char: "P p / Q q", ipa: "/p/ /k/", sound: "p / k (qu = k)", ex: "Pourquoi", meaning: "why" },
        { char: "R r", ipa: "/ʁ/", sound: "soft back-of-throat r", ex: "Rue", meaning: "street" },
        { char: "S s / T t", ipa: "/s/ /t/", sound: "s / t (often silent at end)", ex: "Salut", meaning: "hi" },
        { char: "U u", ipa: "/y/", sound: "ee with pursed lips", ex: "Tu", meaning: "you" },
        { char: "V v / W w", ipa: "/v/", sound: "v", ex: "Ville", meaning: "city" },
        { char: "X x / Y y / Z z", ipa: "/ks/ /i/ /z/", sound: "ks / ee / z", ex: "Zéro", meaning: "zero" }
      ],
      combos: [
        { char: "ou", ipa: "/u/", sound: "oo (boot)", ex: "Bonjour", meaning: "hello" },
        { char: "au / eau", ipa: "/o/", sound: "oh", ex: "Beaucoup", meaning: "a lot" },
        { char: "oi", ipa: "/wa/", sound: "wah", ex: "Au revoir", meaning: "goodbye" },
        { char: "an / en / on / in", ipa: "/ɑ̃/ /ɔ̃/ /ɛ̃/", sound: "nasal vowels", ex: "Maintenant", meaning: "now" },
        { char: "ch", ipa: "/ʃ/", sound: "sh (NOT English ch!)", ex: "Chaud", meaning: "hot" },
        { char: "gn", ipa: "/ɲ/", sound: "ny (canyon)", ex: "Montagne", meaning: "mountain" }
      ]
    },

    it: {
      title: "Italian Alphabet & Pure Phonetic Rules (21 + 5 Letters)",
      titleAr: "الأبجدية الإيطالية وقواعد النطق الصافي",
      langCode: "it-IT",
      summary: "Italian is one of the most phonetic languages in the world: every letter is pronounced clearly, vowels are pure, and double consonants are held twice as long.",
      summaryAr: "الإيطالية من أوضح اللغات نطقًا: كل حرف يُنطق بوضوح، وحروف العلة صافية، والحرف المشدّد يُمد ضعف المدة.",
      items: [
        { char: "A a", ipa: "/a/", sound: "ah (always pure)", ex: "Amico", meaning: "friend" },
        { char: "B b", ipa: "/b/", sound: "b", ex: "Bene", meaning: "well" },
        { char: "C c", ipa: "/k/ or /tʃ/", sound: "ch before e/i; k otherwise", ex: "Ciao / Caffè", meaning: "hi / coffee" },
        { char: "D d", ipa: "/d/", sound: "d", ex: "Domani", meaning: "tomorrow" },
        { char: "E e", ipa: "/e/ or /ɛ/", sound: "eh / ay", ex: "Ecco", meaning: "here is" },
        { char: "F f", ipa: "/f/", sound: "f", ex: "Felice", meaning: "happy" },
        { char: "G g", ipa: "/ɡ/ or /dʒ/", sound: "j before e/i; g otherwise", ex: "Gelato / Grazie", meaning: "gelato / thanks" },
        { char: "H h", ipa: "—", sound: "ALWAYS silent (hardens c/g)", ex: "Hotel / Ho", meaning: "hotel / I have" },
        { char: "I i", ipa: "/i/", sound: "ee", ex: "Italia", meaning: "Italy" },
        { char: "L l", ipa: "/l/", sound: "clear l", ex: "Libro", meaning: "book" },
        { char: "M m / N n", ipa: "/m/ /n/", sound: "m / n", ex: "Mattina", meaning: "morning" },
        { char: "O o", ipa: "/o/ or /ɔ/", sound: "oh", ex: "Oggi", meaning: "today" },
        { char: "P p / Q q", ipa: "/p/ /kw/", sound: "p / kw (qu)", ex: "Quando", meaning: "when" },
        { char: "R r", ipa: "/r/", sound: "lightly rolled r", ex: "Roma", meaning: "Rome" },
        { char: "S s", ipa: "/s/ or /z/", sound: "s (or z between vowels)", ex: "Sole / Scusi", meaning: "sun / excuse me" },
        { char: "T t", ipa: "/t/", sound: "crisp t", ex: "Treno", meaning: "train" },
        { char: "U u", ipa: "/u/", sound: "oo", ex: "Uno", meaning: "one" },
        { char: "V v", ipa: "/v/", sound: "v", ex: "Vicino", meaning: "near" },
        { char: "Z z", ipa: "/ts/ or /dz/", sound: "ts (pizza) / dz", ex: "Grazie", meaning: "thanks" }
      ],
      combos: [
        { char: "ch / gh", ipa: "/k/ /ɡ/", sound: "hard k / hard g before e/i", ex: "Mi chiamo", meaning: "my name is" },
        { char: "ci / ce / gi / ge", ipa: "/tʃ/ /dʒ/", sound: "ch / j", ex: "Piacere / Giorno", meaning: "pleasure / day" },
        { char: "gn", ipa: "/ɲ/", sound: "ny (lasagna)", ex: "Ogni", meaning: "every" },
        { char: "gl + i", ipa: "/ʎ/", sound: "soft lyee", ex: "Famiglia", meaning: "family" },
        { char: "sc + e/i", ipa: "/ʃ/", sound: "sh", ex: "Uscita", meaning: "exit" },
        { char: "Double tt / ff / ll", ipa: "/tː/ /fː/", sound: "hold sound longer!", ex: "Caffè / Notte", meaning: "coffee / night" }
      ]
    }
  },

  // Syllables & Word Stress Breakdown (السيليبلز والنبر)
  SYLLABLES: {
    de: {
      langCode: "de-DE",
      rule: "German Stress Rule: Native German words almost always stress the FIRST syllable (or the root syllable after unstressed prefixes like be-, ge-, ver-, ent-).",
      ruleAr: "قاعدة النبر في الألمانية: النبر غالبًا على المقطع الأول، أو على جذر الكلمة إذا سبقته بادئة غير منبورة مثل (be-, ge-, ver-, ent-).",
      words: [
        { word: "Entschuldigung", syllables: ["Ent", "schul", "di", "gung"], stress: 1, ipa: "/ɛntˈʃʊldɪɡʊŋ/", meaning: "Excuse me / Sorry" },
        { word: "Wiedersehen", syllables: ["Wie", "der", "se", "hen"], stress: 0, ipa: "/ˈviːdɐˌzeːən/", meaning: "Seeing again (Goodbye)" },
        { word: "Bahnhof", syllables: ["Bahn", "hof"], stress: 0, ipa: "/ˈbaːnhoːf/", meaning: "Train station" },
        { word: "verstehen", syllables: ["ver", "ste", "hen"], stress: 1, ipa: "/fɛɐ̯ˈʃteːən/", meaning: "to understand" },
        { word: "interessant", syllables: ["in", "te", "res", "sant"], stress: 3, ipa: "/ɪntəʁɛˈsant/", meaning: "interesting (loanword -> end stress)" },
        { word: "Frühstück", syllables: ["Früh", "stück"], stress: 0, ipa: "/ˈfʁyːʃtʏk/", meaning: "Breakfast" }
      ]
    },
    zh: {
      langCode: "zh-CN",
      rule: "Mandarin Syllable Rule: Every Chinese character = exactly 1 syllable! Instead of English stress, pitch contour (Tones 1–4 + Neutral) defines meaning.",
      ruleAr: "قاعدة المقاطع في الصينية: كل رمز صيني = مقطع صوتي واحد تمامًا! النغمة (1–4 أو محايدة) تحدد المعنى بدل النبر الإنجليزي.",
      words: [
        { word: "对不起", syllables: ["duì (4)", "bu (0)", "qǐ (3)"], stress: 0, ipa: "/tweɪ˥˩ pu tɕʰi˨˩˦/", meaning: "Sorry (3 characters = 3 syllables)" },
        { word: "不客气", syllables: ["bù (4)", "kè (4)", "qi (0)"], stress: 1, ipa: "/pu˥˩ kʰɤ˥˩ tɕʰi/", meaning: "You're welcome" },
        { word: "图书馆", syllables: ["tú (2)", "shū (1)", "guǎn (3)"], stress: 2, ipa: "/tʰu˧˥ ʂu˥˥ kwan˨˩˦/", meaning: "Library (picture-book-hall)" },
        { word: "咖啡馆", syllables: ["kā (1)", "fēi (1)", "guǎn (3)"], stress: 0, ipa: "/kʰa˥˥ feɪ˥˥ kwan˨˩˦/", meaning: "Café" },
        { word: "明白", syllables: ["míng (2)", "bai (0)"], stress: 0, ipa: "/miŋ˧˥ paɪ/", meaning: "Clear / Understood" },
        { word: "谢谢", syllables: ["xiè (4)", "xie (0)"], stress: 0, ipa: "/ɕjɛ˥˩ ɕjɛ/", meaning: "Thank you (2nd syllable neutral)" }
      ]
    },
    ru: {
      langCode: "ru-RU",
      rule: "Russian Stress Rule: Stress is unpredictable and MUST be learned per word — unstressed 'о' reduces to 'a', and unstressed 'е/я' soften toward 'i'!",
      ruleAr: "قاعدة النبر في الروسية: موضع النبر متغيّر ويؤثر على النطق مباشرة! حرف (о) غير المنبور يُنطق أقرب إلى (а).",
      words: [
        { word: "Спасибо", syllables: ["Спа", "си", "бо"], stress: 1, ipa: "/spɐˈsʲibə/", meaning: "Thank you (spah-SEE-buh)" },
        { word: "Пожалуйста", syllables: ["По", "жа", "луй", "ста"], stress: 1, ipa: "/pɐˈʐalʊjstə/", meaning: "Please / You're welcome" },
        { word: "Хорошо", syllables: ["Хо", "ро", "шо"], stress: 2, ipa: "/xərɐˈʂo/", meaning: "Good (notice first two 'о' -> 'a'!)" },
        { word: "Понимаю", syllables: ["По", "ни", "ма", "ю"], stress: 2, ipa: "/pənʲɪˈmajʊ/", meaning: "I understand" },
        { word: "Извините", syllables: ["Из", "ви", "ни", "те"], stress: 2, ipa: "/ɪzvʲɪˈnʲitʲe/", meaning: "Excuse me" },
        { word: "Счастливый", syllables: ["Счаст", "ли", "вый"], stress: 1, ipa: "/ɕːɪsˈlʲivɨj/", meaning: "Happy" }
      ]
    },
    fr: {
      langCode: "fr-FR",
      rule: "French Stress Rule: Easiest stress rule in Europe! Syllables have even rhythm, with a gentle lift ALWAYS on the FINAL pronounced syllable of a word or phrase.",
      ruleAr: "قاعدة النبر في الفرنسية: الأسهل على الإطلاق! الإيقاع متساوٍ مع نبر خفيف دائمًا على آخر مقطع منطوق في الكلمة أو العبارة.",
      words: [
        { word: "Bonjour", syllables: ["Bon", "jour"], stress: 1, ipa: "/bɔ̃ˈʒuʁ/", meaning: "Hello" },
        { word: "Merci beaucoup", syllables: ["Mer", "ci", "beau", "coup"], stress: 3, ipa: "/mɛʁsi boˈku/", meaning: "Thank you very much" },
        { word: "Aujourd'hui", syllables: ["Au", "jour", "d'hui"], stress: 2, ipa: "/oʒuʁˈdɥi/", meaning: "Today" },
        { word: "Maintenant", syllables: ["Main", "te", "nant"], stress: 2, ipa: "/mɛ̃tˈnɑ̃/", meaning: "Now" },
        { word: "Félicitations", syllables: ["Fé", "li", "ci", "ta", "tions"], stress: 4, ipa: "/felisitaˈsjɔ̃/", meaning: "Congratulations" },
        { word: "Heureusement", syllables: ["Heu", "reu", "se", "ment"], stress: 3, ipa: "/øʁøzˈmɑ̃/", meaning: "Happily / Fortunately" }
      ]
    },
    it: {
      langCode: "it-IT",
      rule: "Italian Stress Rule: About 80% of Italian words stress the SECOND-TO-LAST syllable (penultimate). Words with a written final accent ('città', 'perché') stress the last syllable.",
      ruleAr: "قاعدة النبر في الإيطالية: نحو 80% من الكلمات يكون النبر فيها على المقطع قبل الأخير، إلا إذا وُجدت علامة نبرة على آخر حرف مثل (città).",
      words: [
        { word: "Buongiorno", syllables: ["Buon", "gior", "no"], stress: 1, ipa: "/bwɔnˈdʒorno/", meaning: "Good morning" },
        { word: "Arrivederci", syllables: ["Ar", "ri", "ve", "der", "ci"], stress: 3, ipa: "/arːiveˈdertʃi/", meaning: "Goodbye" },
        { word: "Felicità", syllables: ["Fe", "li", "ci", "tà"], stress: 3, ipa: "/felitʃiˈta/", meaning: "Happiness (accent -> final stress!)" },
        { word: "Stazione", syllables: ["Sta", "zio", "ne"], stress: 1, ipa: "/statˈtsjone/", meaning: "Station" },
        { word: "Lentamente", syllables: ["Len", "ta", "men", "te"], stress: 2, ipa: "/lentaˈmente/", meaning: "Slowly" },
        { word: "Buonanotte", syllables: ["Buo", "na", "not", "te"], stress: 2, ipa: "/bwɔnaˈnɔtːe/", meaning: "Good night" }
      ]
    }
  },

  // Word Families & Morphology (مصادر وجذور الكلمات — مثل happy / unhappy / happiness)
  WORD_FAMILIES: {
    de: {
      langCode: "de-DE",
      affixes: [
        { affix: "un-", type: "Prefix", role: "Negates adjective (like English un-)", ex: "glücklich → unglücklich (unhappy)" },
        { affix: "-lich / -ig", type: "Suffix", role: "Turns noun into adjective (-ful / -ly)", ex: "Glück → glücklich (happy)" },
        { affix: "-heit / -keit", type: "Suffix", role: "Turns adjective into abstract noun (-ness)", ex: "frei → Freiheit (freedom)" },
        { affix: "-schaft", type: "Suffix", role: "Creates state/group noun (-ship)", ex: "Freund → Freundschaft (friendship)" },
        { affix: "-er / -in", type: "Suffix", role: "Person who does the verb (m / f)", ex: "lehren → Lehrer / Lehrerin (teacher)" }
      ],
      families: [
        {
          root: "Glück",
          rootMeaning: "happiness / luck (جذر السعادة)",
          members: [
            { parts: [{ t: "Glück", k: "root" }], pos: "Noun", translit: "glurk", meaning: "happiness / luck" },
            { parts: [{ t: "glück", k: "root" }, { t: "lich", k: "suf" }], pos: "Adj", translit: "GLURK-likh", meaning: "happy" },
            { parts: [{ t: "un", k: "pre" }, { t: "glück", k: "root" }, { t: "lich", k: "suf" }], pos: "Adj (Neg)", translit: "OON-glurk-likh", meaning: "unhappy" },
            { parts: [{ t: "Glück", k: "root" }, { t: "lich", k: "suf" }, { t: "keit", k: "suf" }], pos: "Noun (-ness)", translit: "GLURK-likh-kyt", meaning: "happiness / bliss" }
          ]
        },
        {
          root: "Freund",
          rootMeaning: "friend (جذر الصداقة)",
          members: [
            { parts: [{ t: "Freund", k: "root" }], pos: "Noun", translit: "froynt", meaning: "friend" },
            { parts: [{ t: "freund", k: "root" }, { t: "lich", k: "suf" }], pos: "Adj", translit: "FROYNT-likh", meaning: "friendly" },
            { parts: [{ t: "un", k: "pre" }, { t: "freund", k: "root" }, { t: "lich", k: "suf" }], pos: "Adj (Neg)", translit: "OON-froynt-likh", meaning: "unfriendly" },
            { parts: [{ t: "Freund", k: "root" }, { t: "schaft", k: "suf" }], pos: "Noun (-ship)", translit: "FROYNT-shahft", meaning: "friendship" }
          ]
        },
        {
          root: "sprech / sprach",
          rootMeaning: "speak / language (جذر الكلام)",
          members: [
            { parts: [{ t: "sprech", k: "root" }, { t: "en", k: "suf" }], pos: "Verb", translit: "SHPREKH-en", meaning: "to speak" },
            { parts: [{ t: "Sprach", k: "root" }, { t: "e", k: "suf" }], pos: "Noun", translit: "SHPRAH-khuh", meaning: "language" },
            { parts: [{ t: "Ge", k: "pre" }, { t: "spräch", k: "root" }], pos: "Noun", translit: "guh-SHPRAYKH", meaning: "conversation" },
            { parts: [{ t: "Aus", k: "pre" }, { t: "sprach", k: "root" }, { t: "e", k: "suf" }], pos: "Noun", translit: "OWS-shprah-khuh", meaning: "pronunciation" }
          ]
        }
      ]
    },

    zh: {
      langCode: "zh-CN",
      affixes: [
        { affix: "不 (bù)", type: "Prefix", role: "Negates adjective/verb (un- / not)", ex: "快乐 → 不快乐 (unhappy)" },
        { affix: "…地 (de)", type: "Suffix", role: "Turns adjective into adverb (-ly)", ex: "快乐 → 快乐地 (happily)" },
        { affix: "…生 / …者 / …家", type: "Suffix", role: "Person / student / specialist (-er / -ist)", ex: "学 → 学生 (student); 音乐 → 音乐家 (musician)" },
        { affix: "…馆 / …店", type: "Suffix", role: "Hall / shop building", ex: "茶 → 茶馆 (teahouse); 书 → 书店 (bookstore)" }
      ],
      families: [
        {
          root: "快乐 (kuàilè)",
          rootMeaning: "happy / joyful (جذر السعادة)",
          members: [
            { parts: [{ t: "快乐", k: "root" }], pos: "Adj / Noun", translit: "kuàilè", meaning: "happy / happiness" },
            { parts: [{ t: "不", k: "pre" }, { t: "快乐", k: "root" }], pos: "Adj (Neg)", translit: "bú kuàilè", meaning: "unhappy" },
            { parts: [{ t: "快乐", k: "root" }, { t: "地", k: "suf" }], pos: "Adverb (-ly)", translit: "kuàilè de", meaning: "happily" },
            { parts: [{ t: "生日", k: "pre" }, { t: "快乐", k: "root" }], pos: "Phrase", translit: "shēngrì kuàilè", meaning: "Happy Birthday!" }
          ]
        },
        {
          root: "学 (xué)",
          rootMeaning: "study / learn (جذر التعلّم)",
          members: [
            { parts: [{ t: "学", k: "root" }, { t: "习", k: "suf" }], pos: "Verb", translit: "xuéxí", meaning: "to study / learn" },
            { parts: [{ t: "学", k: "root" }, { t: "生", k: "suf" }], pos: "Noun", translit: "xuésheng", meaning: "student" },
            { parts: [{ t: "学", k: "root" }, { t: "校", k: "suf" }], pos: "Noun", translit: "xuéxiào", meaning: "school" },
            { parts: [{ t: "大", k: "pre" }, { t: "学", k: "root" }], pos: "Noun", translit: "dàxué", meaning: "university ('big study')" }
          ]
        },
        {
          root: "电 (diàn)",
          rootMeaning: "electric (جذر الكهرباء/التقنية)",
          members: [
            { parts: [{ t: "电", k: "root" }, { t: "话", k: "suf" }], pos: "Noun", translit: "diànhuà", meaning: "telephone ('electric speech')" },
            { parts: [{ t: "电", k: "root" }, { t: "脑", k: "suf" }], pos: "Noun", translit: "diànnǎo", meaning: "computer ('electric brain')" },
            { parts: [{ t: "电", k: "root" }, { t: "影", k: "suf" }], pos: "Noun", translit: "diànyǐng", meaning: "movie ('electric shadow')" },
            { parts: [{ t: "电", k: "root" }, { t: "视", k: "suf" }], pos: "Noun", translit: "diànshì", meaning: "television ('electric vision')" }
          ]
        }
      ]
    },

    ru: {
      langCode: "ru-RU",
      affixes: [
        { affix: "не-", type: "Prefix", role: "Negates adjective/noun (un- / non-)", ex: "счастливый → несчастливый (unhappy)" },
        { affix: "-тель", type: "Suffix", role: "Doer / profession (-er)", ex: "учить → учитель (teacher)" },
        { affix: "-ость / -ие", type: "Suffix", role: "Abstract noun (-ness / -ity)", ex: "радость (joy), счастье (happiness)" },
        { affix: "-о", type: "Suffix", role: "Turns adjective into adverb (-ly)", ex: "счастливый → счастливо (happily)" }
      ],
      families: [
        {
          root: "счаст- (schast-)",
          rootMeaning: "happiness / fortune (جذر السعادة)",
          members: [
            { parts: [{ t: "счаст", k: "root" }, { t: "ье", k: "suf" }], pos: "Noun", translit: "SHCHAHS-tyeh", meaning: "happiness" },
            { parts: [{ t: "счаст", k: "root" }, { t: "ливый", k: "suf" }], pos: "Adj", translit: "shchahs-LEE-vy", meaning: "happy" },
            { parts: [{ t: "не", k: "pre" }, { t: "счаст", k: "root" }, { t: "ливый", k: "suf" }], pos: "Adj (Neg)", translit: "nyeh-shchahs-LEE-vy", meaning: "unhappy" },
            { parts: [{ t: "счаст", k: "root" }, { t: "ливо", k: "suf" }], pos: "Adverb (-ly)", translit: "shchahs-LEE-vah", meaning: "happily" }
          ]
        },
        {
          root: "уч- (uch-)",
          rootMeaning: "teach / learn (جذر التعليم)",
          members: [
            { parts: [{ t: "уч", k: "root" }, { t: "ить", k: "suf" }], pos: "Verb", translit: "oo-CHEET", meaning: "to learn / teach" },
            { parts: [{ t: "уч", k: "root" }, { t: "итель", k: "suf" }], pos: "Noun (-er)", translit: "oo-CHEE-tyel", meaning: "teacher" },
            { parts: [{ t: "уч", k: "root" }, { t: "еник", k: "suf" }], pos: "Noun", translit: "oo-chyeh-NEEK", meaning: "pupil / learner" },
            { parts: [{ t: "уч", k: "root" }, { t: "ебник", k: "suf" }], pos: "Noun", translit: "oo-CHYEB-neek", meaning: "textbook" }
          ]
        },
        {
          root: "вод- (vod-)",
          rootMeaning: "water (جذر الماء)",
          members: [
            { parts: [{ t: "вод", k: "root" }, { t: "а", k: "suf" }], pos: "Noun", translit: "vah-DAH", meaning: "water" },
            { parts: [{ t: "вод", k: "root" }, { t: "ный", k: "suf" }], pos: "Adj", translit: "VOD-ny", meaning: "aquatic / water-" },
            { parts: [{ t: "под", k: "pre" }, { t: "вод", k: "root" }, { t: "ный", k: "suf" }], pos: "Adj", translit: "pahd-VOD-ny", meaning: "underwater ('under-water')" },
            { parts: [{ t: "на", k: "pre" }, { t: "вод", k: "root" }, { t: "нение", k: "suf" }], pos: "Noun", translit: "nah-vahd-NYEH-nee-yeh", meaning: "flood" }
          ]
        }
      ]
    },

    fr: {
      langCode: "fr-FR",
      affixes: [
        { affix: "mal- / in-", type: "Prefix", role: "Negates / opposite (un- / bad-)", ex: "heureux → malheureux (unhappy)" },
        { affix: "-ment", type: "Suffix", role: "Turns adjective into adverb (-ly)", ex: "heureuse → heureusement (happily)" },
        { affix: "-té / -tion", type: "Suffix", role: "Abstract noun (-ty / -tion)", ex: "libre → liberté (freedom)" },
        { affix: "re-", type: "Prefix", role: "Again / back (re-)", ex: "voir → revoir (to see again)" }
      ],
      families: [
        {
          root: "heur- (fortune)",
          rootMeaning: "happiness / fortune (جذر السعادة)",
          members: [
            { parts: [{ t: "bon", k: "pre" }, { t: "heur", k: "root" }], pos: "Noun", translit: "bohn-UHR", meaning: "happiness ('good fortune')" },
            { parts: [{ t: "heur", k: "root" }, { t: "eux", k: "suf" }], pos: "Adj", translit: "uh-RUH", meaning: "happy" },
            { parts: [{ t: "mal", k: "pre" }, { t: "heur", k: "root" }, { t: "eux", k: "suf" }], pos: "Adj (Neg)", translit: "mahl-uh-RUH", meaning: "unhappy" },
            { parts: [{ t: "heur", k: "root" }, { t: "eusement", k: "suf" }], pos: "Adverb (-ly)", translit: "uh-ruhz-MAHN", meaning: "happily / fortunately" }
          ]
        },
        {
          root: "ami-",
          rootMeaning: "friend (جذر الصداقة)",
          members: [
            { parts: [{ t: "ami", k: "root" }], pos: "Noun", translit: "ah-MEE", meaning: "friend" },
            { parts: [{ t: "ami", k: "root" }, { t: "tié", k: "suf" }], pos: "Noun", translit: "ah-mee-TYAY", meaning: "friendship" },
            { parts: [{ t: "ami", k: "root" }, { t: "cal", k: "suf" }], pos: "Adj", translit: "ah-mee-KAHL", meaning: "friendly" },
            { parts: [{ t: "in", k: "pre" }, { t: "ami", k: "root" }, { t: "cal", k: "suf" }], pos: "Adj (Neg)", translit: "een-ah-mee-KAHL", meaning: "unfriendly" }
          ]
        },
        {
          root: "libr-",
          rootMeaning: "free (جذر الحرية)",
          members: [
            { parts: [{ t: "libr", k: "root" }, { t: "e", k: "suf" }], pos: "Adj", translit: "LEE-bruh", meaning: "free" },
            { parts: [{ t: "lib", k: "root" }, { t: "erté", k: "suf" }], pos: "Noun (-ty)", translit: "lee-behr-TAY", meaning: "freedom / liberty" },
            { parts: [{ t: "libr", k: "root" }, { t: "ement", k: "suf" }], pos: "Adverb (-ly)", translit: "lee-bruh-MAHN", meaning: "freely" },
            { parts: [{ t: "lib", k: "root" }, { t: "érer", k: "suf" }], pos: "Verb", translit: "lee-bay-RAY", meaning: "to free / liberate" }
          ]
        }
      ]
    },

    it: {
      langCode: "it-IT",
      affixes: [
        { affix: "in- / s-", type: "Prefix", role: "Negates / opposite (un- / dis-)", ex: "felice → infelice (unhappy)" },
        { affix: "-tà", type: "Suffix", role: "Abstract noun (-ness / -ity)", ex: "felice → felicità (happiness)" },
        { affix: "-mente", type: "Suffix", role: "Turns adjective into adverb (-ly)", ex: "felice → felicemente (happily)" },
        { affix: "ri-", type: "Prefix", role: "Again (re-)", ex: "scrivere → riscrivere (to rewrite)" }
      ],
      families: [
        {
          root: "felic-",
          rootMeaning: "happy (جذر السعادة)",
          members: [
            { parts: [{ t: "felic", k: "root" }, { t: "e", k: "suf" }], pos: "Adj", translit: "feh-LEE-cheh", meaning: "happy" },
            { parts: [{ t: "in", k: "pre" }, { t: "felic", k: "root" }, { t: "e", k: "suf" }], pos: "Adj (Neg)", translit: "een-feh-LEE-cheh", meaning: "unhappy" },
            { parts: [{ t: "felic", k: "root" }, { t: "ità", k: "suf" }], pos: "Noun (-ness)", translit: "feh-lee-chee-TAH", meaning: "happiness" },
            { parts: [{ t: "felic", k: "root" }, { t: "emente", k: "suf" }], pos: "Adverb (-ly)", translit: "feh-lee-cheh-MEN-teh", meaning: "happily" }
          ]
        },
        {
          root: "amic-",
          rootMeaning: "friend (جذر الصداقة)",
          members: [
            { parts: [{ t: "amic", k: "root" }, { t: "o", k: "suf" }], pos: "Noun", translit: "ah-MEE-koh", meaning: "friend" },
            { parts: [{ t: "amic", k: "root" }, { t: "izia", k: "suf" }], pos: "Noun", translit: "ah-mee-CHEE-tsyah", meaning: "friendship" },
            { parts: [{ t: "amic", k: "root" }, { t: "hevole", k: "suf" }], pos: "Adj", translit: "ah-mee-KEH-voh-leh", meaning: "friendly" },
            { parts: [{ t: "in", k: "pre" }, { t: "amic", k: "root" }, { t: "hevole", k: "suf" }], pos: "Adj (Neg)", translit: "een-ah-mee-KEH-voh-leh", meaning: "unfriendly" }
          ]
        },
        {
          root: "scriv / scrit",
          rootMeaning: "write (جذر الكتابة)",
          members: [
            { parts: [{ t: "scriv", k: "root" }, { t: "ere", k: "suf" }], pos: "Verb", translit: "SKREE-veh-reh", meaning: "to write" },
            { parts: [{ t: "scrit", k: "root" }, { t: "tore", k: "suf" }], pos: "Noun (-er)", translit: "skreet-TOH-reh", meaning: "writer" },
            { parts: [{ t: "scrit", k: "root" }, { t: "tura", k: "suf" }], pos: "Noun", translit: "skreet-TOO-rah", meaning: "writing" },
            { parts: [{ t: "ri", k: "pre" }, { t: "scriv", k: "root" }, { t: "ere", k: "suf" }], pos: "Verb (re-)", translit: "ree-SKREE-veh-reh", meaning: "to rewrite" }
          ]
        }
      ]
    }
  }
};
