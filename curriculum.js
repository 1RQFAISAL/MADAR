/* Quinque Linguae — Aligned 7-Day Polyglot Curriculum Data */
window.QUINQUE_DATA = {
  TOTAL_DAYS: 7,
  ROMAN: ["I", "II", "III", "IV", "V", "VI", "VII"],
  DAY_META: {
    1: {
      title: "First Encounters & Foundational Phonetics",
      titleAr: "اللقاءات الأولى والأساس الصوتي",
      desc: "Establish German A1 core structures, Mandarin 4 primary tones, Cyrillic script reading, and separated French & Italian survival greetings.",
      descAr: "بناء تراكيب الألمانية A1 الأساسية، ونغمات الصينية الأربع، وقراءة الأبجدية السيريلية، وتحيات الفرنسية والإيطالية مع الفصل الزمني بينهما."
    },
    2: {
      title: "Comprehension, Origin & Core Responses",
      titleAr: "الفهم والأصل والردود الأساسية",
      desc: "Handle real-world comprehension gaps: yes/no answers, asking people to slow down, checking for English, and stating understanding.",
      descAr: "التعامل مع مواقف التواصل اليومي: نعم ولا، طلب التحدث ببطء، السؤال عن اللغة الإنجليزية، والتعبير عن الفهم أو عدمه."
    },
    3: {
      title: "Introductions & Social Courtesies",
      titleAr: "التعريف بالنفس والمجاملات الاجتماعية",
      desc: "Introduce yourself smoothly, ask names, express how you are doing, and use polite social connectors across all five languages.",
      descAr: "تقديم نفسك بسلاسة، السؤال عن الاسم والحال، واستخدام عبارات المجاملة والتواصل الاجتماعي في اللغات الخمس."
    },
    4: {
      title: "Spatial Orientation & Directions",
      titleAr: "الاتجاهات والمكان والتنقل",
      desc: "Ask where places are and decode essential navigation anchors: left, right, straight ahead, here, there, and nearby.",
      descAr: "السؤال عن الأماكن وفهم مفاتيح التوجيه الأساسية: يمين، يسار، للأمام مباشرة، هنا، هناك، وبالقرب."
    },
    5: {
      title: "Numbers, Transactions & Essentials",
      titleAr: "الأرقام والمعاملات والاحتياجات اليومية",
      desc: "Count 1–5, ask prices, react to costs, and make polite requests when shopping or ordering essentials.",
      descAr: "العد من 1 إلى 5، السؤال عن الأسعار، التعبير عن التكلفة، وتقديم طلبات مهذبة أثناء التسوق أو الطلب."
    },
    6: {
      title: "Time Anchors & Daily Intentions",
      titleAr: "الوقت والخطط والنوايا اليومية",
      desc: "Anchor conversations in time (today, tomorrow, now) and express everyday plans, learning goals, and scheduling.",
      descAr: "ربط الحديث بالزمن (اليوم، غدًا، الآن) والتعبير عن الخطط اليومية وأهداف التعلم والمواعيد."
    },
    7: {
      title: "Weekly Consolidation & Active Recall",
      titleAr: "تثبيت الأسبوع والاستدعاء النشط",
      desc: "Lock in Days 1–6 through active recall, polite closings, and high-frequency phrases without relying on transliteration.",
      descAr: "تثبيت حصيلة الأيام الستة السابقة عبر الاستدعاء النشط وعبارات الوداع واللباقة دون الاعتماد على النطق الحرفي."
    }
  },
  LANGUAGES: [
    {
      id: "de",
      order: 1,
      name: "German (A1)",
      nameAr: "الألمانية (A1)",
      defaultMins: 20,
      langCode: "de-DE",
      role: "Core A1 foundation: grammar patterns, everyday phrases, mini-dialogues, and listening",
      roleAr: "الأساس المحوري A1: القواعد اليومية، العبارات الأساسية، الحوارات القصيرة، والاستماع",
      days: {
        1: {
          note: "A1 Tip: German nouns are always capitalized and carry grammatical gender (der/die/das). Formal 'Sie' is always capitalized.",
          vocab: [
            { target: "Guten Morgen", translit: "GOO-ten MOR-gen", meaning: "Good morning (polite morning greeting)", example: "Guten Morgen, Frau Weber!" },
            { target: "Guten Tag", translit: "GOO-ten tahk", meaning: "Good day / Hello (standard daytime)", example: "Guten Tag, wie kann ich helfen?" },
            { target: "Wie geht es Ihnen?", translit: "vee gate es EE-nen", meaning: "How are you? (formal)", example: "Guten Morgen! Wie geht es Ihnen?" },
            { target: "Danke schön", translit: "DAN-kuh shurn", meaning: "Thank you very much", example: "Danke schön für Ihre Hilfe." },
            { target: "Bitte schön", translit: "BIT-tuh shurn", meaning: "Please / You're welcome", example: "Bitte schön, gern geschehen!" },
            { target: "Auf Wiedersehen", translit: "owf VEE-der-zayn", meaning: "Goodbye (formal departure)", example: "Danke und auf Wiedersehen!" }
          ],
          dialogue: [
            { speaker: "A", target: "Guten Morgen! Wie geht es Ihnen?", translit: "GOO-ten MOR-gen! vee gate es EE-nen?", meaning: "Good morning! How are you?" },
            { speaker: "B", target: "Danke schön, sehr gut! Und Ihnen?", translit: "DAN-kuh shurn, zayr goot! oont EE-nen?", meaning: "Thank you very much, very well! And you?" },
            { speaker: "A", target: "Auch gut. Auf Wiedersehen!", translit: "owkh goot. owf VEE-der-zayn!", meaning: "Good too. Goodbye!" }
          ],
          quizzes: [
            { q: "Which phrase is the standard formal way to ask 'How are you?' in German?", options: ["Wie geht es Ihnen?", "Auf Wiedersehen", "Bitte schön"], answer: 0 },
            { q: "In German writing, which words must always be capitalized?", options: ["All nouns and formal 'Sie'", "Only verbs", "Only adjectives"], answer: 0 }
          ]
        },
        2: {
          note: "A1 Tip: In standard German statements, the conjugated verb always sits in the second position (V2 rule): 'Ich komme aus ...'",
          vocab: [
            { target: "Ja / Nein", speak: "Ja. Nein.", translit: "yah / nyn", meaning: "Yes / No", example: "Ja, das stimmt. Nein, danke." },
            { target: "Ich komme aus ...", speak: "Ich komme aus Deutschland", translit: "ikh KOM-muh ows ...", meaning: "I come from ... (stating origin)", example: "Ich komme aus Kairo." },
            { target: "Ich wohne in ...", speak: "Ich wohne in Berlin", translit: "ikh VO-nuh in ...", meaning: "I live in ... (stating residence)", example: "Ich wohne in Berlin." },
            { target: "Sprechen Sie Englisch?", translit: "SHPREKH-en zee ENG-lish", meaning: "Do you speak English? (formal)", example: "Entschuldigung, sprechen Sie Englisch?" },
            { target: "Ich verstehe nicht", translit: "ikh fer-SHTAY-uh nikht", meaning: "I do not understand", example: "Tut mir leid, ich verstehe nicht." },
            { target: "Bitte langsam", translit: "BIT-tuh LAHNG-zahm", meaning: "Slowly, please", example: "Sprechen Sie bitte langsam." }
          ],
          dialogue: [
            { speaker: "A", target: "Sprechen Sie Englisch?", translit: "SHPREKH-en zee ENG-lish?", meaning: "Do you speak English?" },
            { speaker: "B", target: "Ein bisschen. Woher kommen Sie?", translit: "yn BIS-khen. vo-HEHR KOM-men zee?", meaning: "A little. Where do you come from?" },
            { speaker: "A", target: "Ich komme aus Riad und wohne hier.", translit: "ikh KOM-muh ows Ree-AHT oont VO-nuh heer.", meaning: "I come from Riyadh and live here." }
          ],
          quizzes: [
            { q: "What does 'Ich verstehe nicht' mean in English?", options: ["I speak slowly", "I do not understand", "I come from here"], answer: 1 },
            { q: "Where does the conjugated verb sit in a normal German statement (V2 rule)?", options: ["At the very end", "In the second position", "Always first"], answer: 1 }
          ]
        },
        3: {
          note: "A1 Tip: 'Ich heiße ...' uses the letter ß (Eszett), pronounced like a sharp 'ss'. 'Freut mich' is short for 'Es freut mich' (Pleased to meet you).",
          vocab: [
            { target: "Ich heiße ...", speak: "Ich heiße Lukas", translit: "ikh HY-suh ...", meaning: "My name is ... (standard introduction)", example: "Hallo, ich heiße Sara." },
            { target: "Wie heißen Sie?", translit: "vee HY-sen zee", meaning: "What is your name? (formal)", example: "Guten Tag, wie heißen Sie?" },
            { target: "Freut mich", translit: "froyt mikh", meaning: "Nice to meet you", example: "Freut mich sehr!" },
            { target: "Mir geht es gut", translit: "meer gate es goot", meaning: "I am doing well", example: "Danke, mir geht es gut." },
            { target: "Entschuldigung", translit: "ent-SHOOL-dee-goong", meaning: "Excuse me / Sorry", example: "Entschuldigung, eine Frage bitte." },
            { target: "Kein Problem", translit: "kyn proh-BLAYM", meaning: "No problem", example: "Das ist kein Problem!" }
          ],
          dialogue: [
            { speaker: "A", target: "Hallo! Ich heiße Anna. Wie heißen Sie?", translit: "HAH-loh! ikh HY-suh AH-nah. vee HY-sen zee?", meaning: "Hello! My name is Anna. What is your name?" },
            { speaker: "B", target: "Ich heiße Omar. Freut mich!", translit: "ikh HY-suh OH-mahr. froyt mikh!", meaning: "My name is Omar. Nice to meet you!" },
            { speaker: "A", target: "Freut mich auch! Wie geht es Ihnen?", translit: "froyt mikh owkh! vee gate es EE-nen?", meaning: "Nice to meet you too! How are you?" }
          ],
          quizzes: [
            { q: "How do you introduce yourself saying 'My name is ...' in German?", options: ["Ich heiße ...", "Freut mich", "Kein Problem"], answer: 0 },
            { q: "How is the German letter 'ß' pronounced in 'heiße'?", options: ["Like a soft 'z'", "Like a sharp 'ss'", "Like 'sh'"], answer: 1 }
          ]
        },
        4: {
          note: "A1 Tip: 'Wo' asks 'Where (location)', while 'Wohin' asks 'Where to (direction)'. Nouns like 'Bahnhof' take masculine 'der'.",
          vocab: [
            { target: "Wo ist der Bahnhof?", translit: "vo ist dehr BAHN-hof", meaning: "Where is the train station?", example: "Entschuldigung, wo ist der Bahnhof?" },
            { target: "links und rechts", translit: "links oont rekhts", meaning: "left and right", example: "Gehen Sie zuerst links, dann rechts." },
            { target: "geradeaus", translit: "guh-RAH-duh-ows", meaning: "straight ahead", example: "Immer geradeaus, 200 Meter." },
            { target: "hier und dort", translit: "heer oont dort", meaning: "here and there", example: "Das Hotel ist dort rechts." },
            { target: "in der Nähe", translit: "in dehr NAY-uh", meaning: "nearby / in the vicinity", example: "Gibt es ein Café in der Nähe?" }
          ],
          dialogue: [
            { speaker: "A", target: "Entschuldigung, wo ist der Bahnhof?", translit: "ent-SHOOL-dee-goong, vo ist dehr BAHN-hof?", meaning: "Excuse me, where is the train station?" },
            { speaker: "B", target: "Gehen Sie geradeaus und dann links.", translit: "GAY-en zee guh-RAH-duh-ows oont dahn links.", meaning: "Go straight ahead and then left." },
            { speaker: "A", target: "Ist es in der Nähe? Danke schön!", translit: "ist es in dehr NAY-uh? DAN-kuh shurn!", meaning: "Is it nearby? Thank you very much!" }
          ],
          quizzes: [
            { q: "What does 'geradeaus' mean?", options: ["Nearby", "Straight ahead", "To the left"], answer: 1 },
            { q: "What is the difference between 'Wo' and 'Wohin'?", options: ["'Wo' is location; 'Wohin' is destination/direction", "They mean 'when' and 'why'", "No difference at all"], answer: 0 }
          ]
        },
        5: {
          note: "A1 Tip: 'Ich möchte ...' (I would like) is much more polite than 'Ich will ...' when ordering or buying items.",
          vocab: [
            { target: "eins, zwei, drei", translit: "yns, tsvy, dry", meaning: "one, two, three", example: "Ich möchte zwei Kaffee, bitte." },
            { target: "vier, fünf, sechs", translit: "feer, furnf, zeks", meaning: "four, five, six", example: "Das kostet fünf Euro." },
            { target: "Wie viel kostet das?", translit: "vee feel KOS-tet dahs", meaning: "How much does that cost?", example: "Entschuldigung, wie viel kostet das?" },
            { target: "Das ist zu teuer", translit: "dahs ist tsoo TOY-er", meaning: "That is too expensive", example: "Oh, das ist zu teuer für mich." },
            { target: "Ich möchte ...", speak: "Ich möchte einen Kaffee", translit: "ikh MURKH-tuh ...", meaning: "I would like ...", example: "Ich möchte ein Wasser, bitte." },
            { target: "Ich nehme das", translit: "ikh NAY-muh dahs", meaning: "I will take that", example: "Gut, ich nehme das." }
          ],
          dialogue: [
            { speaker: "A", target: "Guten Tag! Wie viel kostet das?", translit: "GOO-ten tahk! vee feel KOS-tet dahs?", meaning: "Hello! How much does that cost?" },
            { speaker: "B", target: "Das kostet fünf Euro.", translit: "dahs KOS-tet furnf OY-roh.", meaning: "That costs five euros." },
            { speaker: "A", target: "Gut, ich nehme das. Danke schön!", translit: "goot, ikh NAY-muh dahs. DAN-kuh shurn!", meaning: "Good, I'll take it. Thank you!" }
          ],
          quizzes: [
            { q: "Which phrase asks 'How much does that cost?'", options: ["Wie viel kostet das?", "Das ist zu teuer", "Ich nehme das"], answer: 0 },
            { q: "Which is the polite way to say 'I would like ...' at a shop?", options: ["Ich möchte ...", "Ich verstehe", "Ich wohne"], answer: 0 }
          ]
        },
        6: {
          note: "A1 Tip: Put 'gern' after a verb to say you enjoy doing it ('Ich lerne gern Deutsch'). Time words often go right after the verb or at the start.",
          vocab: [
            { target: "Wie spät ist es?", translit: "vee shpayt ist es", meaning: "What time is it?", example: "Entschuldigung, wie spät ist es?" },
            { target: "heute und morgen", translit: "HOY-tuh oont MOR-gen", meaning: "today and tomorrow", example: "Heute lerne ich, morgen reise ich." },
            { target: "jetzt", translit: "yetst", meaning: "now", example: "Ich habe jetzt Zeit." },
            { target: "jeden Tag", translit: "YAY-den tahk", meaning: "every day", example: "Ich übe jeden Tag zwanzig Minuten." },
            { target: "Ich lerne Deutsch", translit: "ikh LEHR-nuh doytsh", meaning: "I am learning German", example: "Ich lerne gern Deutsch." },
            { target: "Vielleicht später", translit: "feer-LYKHT SHPAY-ter", meaning: "Maybe later", example: "Jetzt nicht, vielleicht später." }
          ],
          dialogue: [
            { speaker: "A", target: "Hast du heute Zeit?", translit: "hahst doo HOY-tuh tsyt?", meaning: "Do you have time today?" },
            { speaker: "B", target: "Jetzt nicht, vielleicht später. Ich lerne Deutsch.", translit: "yetst nikht, feer-LYKHT SHPAY-ter. ikh LEHR-nuh doytsh.", meaning: "Not now, maybe later. I am learning German." },
            { speaker: "A", target: "Super! Dann bis morgen!", translit: "ZOO-per! dahn bis MOR-gen!", meaning: "Great! See you tomorrow then!" }
          ],
          quizzes: [
            { q: "How do you say 'every day' in German?", options: ["heute und morgen", "jeden Tag", "vielleicht später"], answer: 1 },
            { q: "What does 'gern' add to 'Ich lerne Deutsch'?", options: ["Negation (not)", "Past tense", "Liking/enjoying the action"], answer: 2 }
          ]
        },
        7: {
          note: "A1 Review: Combine greetings, questions, directions, prices, and time into one fluid check without peeking at transliteration.",
          vocab: [
            { target: "Alles klar", translit: "AH-les klahr", meaning: "All clear / Got it", example: "Alles klar, danke für die Info!" },
            { target: "Einverstanden", translit: "YN-fehr-shtahn-den", meaning: "Agreed / Sounds good", example: "Morgen um zehn? Einverstanden." },
            { target: "Ich habe keine Zeit", translit: "ikh HAH-buh KY-nuh tsyt", meaning: "I have no time", example: "Tut mir leid, ich habe keine Zeit." },
            { target: "Bis bald", translit: "bis bahlt", meaning: "See you soon", example: "Tschüss und bis bald!" },
            { target: "Gute Nacht", translit: "GOO-tuh nahkht", meaning: "Good night", example: "Schlaf gut, gute Nacht!" }
          ],
          dialogue: [
            { speaker: "A", target: "Wir treffen uns morgen am Bahnhof?", translit: "veer TREF-fen oons MOR-gen ahm BAHN-hof?", meaning: "We meet tomorrow at the station?" },
            { speaker: "B", target: "Einverstanden! Alles klar.", translit: "YN-fehr-shtahn-den! AH-les klahr.", meaning: "Agreed! All clear." },
            { speaker: "A", target: "Super, bis bald und gute Nacht!", translit: "ZOO-per, bis bahlt oont GOO-tuh nahkht!", meaning: "Great, see you soon and good night!" }
          ],
          quizzes: [
            { q: "Which phrase means 'Agreed / Sounds good'?", options: ["Einverstanden", "Bis bald", "Gute Nacht"], answer: 0 },
            { q: "What does 'Ich habe keine Zeit' mean?", options: ["I have no time", "I am learning German", "Everything is clear"], answer: 0 }
          ]
        }
      }
    },
    {
      id: "zh",
      order: 2,
      name: "Mandarin Chinese",
      nameAr: "الصينية الماندرين",
      defaultMins: 10,
      langCode: "zh-CN",
      role: "Tones, Pinyin clarity, and high-frequency daily syllables",
      roleAr: "النغمات الصوتية، وضوح البينيين، والمقاطع اليومية الأكثر شيوعًا",
      days: {
        1: {
          note: "Tone Note: Mandarin has 4 main tones plus a neutral tone. When two 3rd tones meet ('nǐ hǎo'), the first rises like a 2nd tone ('ní hǎo').",
          vocab: [
            { target: "你好", translit: "nǐ hǎo (3rd + 3rd tone)", meaning: "Hello", example: "你好！很高兴认识你。" },
            { target: "谢谢", translit: "xièxie (4th + neutral)", meaning: "Thank you", example: "谢谢你的帮助！" },
            { target: "不客气", translit: "bù kèqi", meaning: "You're welcome", example: "不客气，小事一桩。" },
            { target: "对不起", translit: "duìbuqǐ", meaning: "Sorry", example: "对不起，我迟到了。" },
            { target: "再见", translit: "zàijiàn (4th + 4th)", meaning: "Goodbye", example: "明天见，再见！" }
          ],
          dialogue: [
            { speaker: "A", target: "你好！谢谢你。", translit: "nǐ hǎo! xièxie nǐ.", meaning: "Hello! Thank you." },
            { speaker: "B", target: "不客气！再见。", translit: "bù kèqi! zàijiàn.", meaning: "You're welcome! Goodbye." }
          ],
          quizzes: [
            { q: "What is the Pinyin for '你好' (Hello)?", options: ["nǐ hǎo", "xièxie", "zàijiàn"], answer: 0 },
            { q: "What happens in natural speech when two 3rd tones appear together like 'nǐ hǎo'?", options: ["Both become silent", "The first shifts to a 2nd rising tone", "The second disappears"], answer: 1 }
          ]
        },
        2: {
          note: "Tone Note: '不' (bù) shifts to 2nd tone (bú) before a 4th-tone syllable like '是' (shì -> bú shì). Adding '吗' (ma) creates a yes/no question.",
          vocab: [
            { target: "是的", translit: "shì de", meaning: "Yes / That is right", example: "是的，我同意。" },
            { target: "不是", translit: "bú shì (tone sandhi)", meaning: "No / It is not", example: "不是，那是我的。" },
            { target: "懂吗？", translit: "dǒng ma?", meaning: "Do you understand?", example: "你听懂吗？" },
            { target: "不懂", translit: "bù dǒng", meaning: "Don't understand", example: "不好意思，我不懂。" },
            { target: "慢一点", translit: "màn yīdiǎn", meaning: "A bit slower", example: "请说慢一点。" }
          ],
          dialogue: [
            { speaker: "A", target: "懂吗？", translit: "dǒng ma?", meaning: "Do you understand?" },
            { speaker: "B", target: "对不起，不懂。请慢一点。", translit: "duìbuqǐ, bù dǒng. qǐng màn yīdiǎn.", meaning: "Sorry, I don't understand. A bit slower, please." }
          ],
          quizzes: [
            { q: "What does '不懂' mean?", options: ["Very good", "Don't understand", "A bit slower"], answer: 1 },
            { q: "What does the particle '吗' (ma) do at the end of a Mandarin sentence?", options: ["Makes it past tense", "Turns it into a yes/no question", "Makes it plural"], answer: 1 }
          ]
        },
        3: {
          note: "Tone Note: Pronouns keep consistent tones: 我 (wǒ, 3rd), 你 (nǐ, 3rd), 他/她 (tā, 1st). '叫' (jiào) introduces your name.",
          vocab: [
            { target: "我叫...", speak: "我叫安娜", translit: "wǒ jiào ...", meaning: "My name is ...", example: "你好，我叫大卫。" },
            { target: "你好吗？", translit: "nǐ hǎo ma?", meaning: "How are you?", example: "最近你好吗？" },
            { target: "我很好", translit: "wǒ hěn hǎo", meaning: "I am very well", example: "谢谢，我很好。" },
            { target: "很高兴认识你", translit: "hěn gāoxìng rènshi nǐ", meaning: "Nice to meet you", example: "我叫莉莉，很高兴认识你。" },
            { target: "没问题", translit: "méi wèntí", meaning: "No problem", example: "没问题，交给我吧。" }
          ],
          dialogue: [
            { speaker: "A", target: "你好！我叫小明。你好吗？", translit: "nǐ hǎo! wǒ jiào Xiǎomíng. nǐ hǎo ma?", meaning: "Hello! My name is Xiaoming. How are you?" },
            { speaker: "B", target: "我很好！很高兴认识你。", translit: "wǒ hěn hǎo! hěn gāoxìng rènshi nǐ.", meaning: "I'm very well! Nice to meet you." }
          ],
          quizzes: [
            { q: "How do you say 'My name is ...' in Mandarin?", options: ["我叫...", "我很好", "没问题"], answer: 0 },
            { q: "What does '很高兴认识你' mean?", options: ["How much is it?", "Nice to meet you", "See you tomorrow"], answer: 1 }
          ]
        },
        4: {
          note: "Tone Note: '哪里' (nǎlǐ) asks 'Where?' with 3rd tone 'nǎ'; '这里' (zhèlǐ = here) and '那里' (nàlǐ = there) start with 4th falling tones.",
          vocab: [
            { target: "在哪里？", translit: "zài nǎlǐ?", meaning: "Where is it?", example: "地铁站在哪里？" },
            { target: "这里", translit: "zhèlǐ", meaning: "Here", example: "请坐这里。" },
            { target: "那里", translit: "nàlǐ", meaning: "There", example: "商店在那里。" },
            { target: "左边和右边", translit: "zuǒbiān hé yòubiān", meaning: "Left and right", example: "左边是公园，右边是银行。" },
            { target: "一直走", translit: "yīzhí zǒu", meaning: "Go straight ahead", example: "一直走就到了。" }
          ],
          dialogue: [
            { speaker: "A", target: "请问，车站 在哪里？", translit: "qǐngwèn, chēzhàn zài nǎlǐ?", meaning: "Excuse me, where is the station?" },
            { speaker: "B", target: "一直走，在右边。", translit: "yīzhí zǒu, zài yòubiān.", meaning: "Go straight ahead, it's on the right." }
          ],
          quizzes: [
            { q: "Which phrase asks 'Where is it?'", options: ["在哪里？", "这里", "一直走"], answer: 0 },
            { q: "What does '一直走' mean?", options: ["Turn left", "Go straight ahead", "Over there"], answer: 1 }
          ]
        },
        5: {
          note: "Tone Note: Numbers 1–5 have distinct tones: 一 (yī, 1st), 二 (èr, 4th), 三 (sān, 1st), 四 (sì, 4th), 五 (wǔ, 3rd).",
          vocab: [
            { target: "一，二，三", translit: "yī, èr, sān", meaning: "one, two, three", example: "我要三个苹果。" },
            { target: "四，五", translit: "sì, wǔ", meaning: "four, five", example: "一共五块。" },
            { target: "多少钱？", translit: "duōshao qián?", meaning: "How much money / How much is it?", example: "这个多少钱？" },
            { target: "太贵了", translit: "tài guì le", meaning: "Too expensive", example: "这个太贵了！" },
            { target: "我要这个", translit: "wǒ yào zhège", meaning: "I want this one", example: "好的，我要这个。" }
          ],
          dialogue: [
            { speaker: "A", target: "请问，这个多少钱？", translit: "qǐngwèn, zhège duōshao qián?", meaning: "Excuse me, how much is this one?" },
            { speaker: "B", target: "五块。", translit: "wǔ kuài.", meaning: "Five yuan." },
            { speaker: "A", target: "可以，我要这个。", translit: "kěyǐ, wǒ yào zhège.", meaning: "Okay, I'll take this one." }
          ],
          quizzes: [
            { q: "How do you ask 'How much is it?' in Mandarin?", options: ["多少钱？", "太贵了", "我要这个"], answer: 0 },
            { q: "What tone is the number 四 (sì, four)?", options: ["1st tone", "3rd tone", "4th falling tone"], answer: 2 }
          ]
        },
        6: {
          note: "Tone Note: In Mandarin, time words ('今天', '明天', '现在') sit before the verb — never at the very end of the sentence.",
          vocab: [
            { target: "今天", translit: "jīntiān", meaning: "Today", example: "今天天气很好。" },
            { target: "明天", translit: "míngtiān", meaning: "Tomorrow", example: "我们明天见。" },
            { target: "现在", translit: "xiànzài", meaning: "Now", example: "我现在在学习。" },
            { target: "我想学中文", translit: "wǒ xiǎng xué Zhōngwén", meaning: "I want to study Chinese", example: "我每天都想学中文。" },
            { target: "可以", translit: "kěyǐ", meaning: "Okay / Can / Possible", example: "明天可以吗？" }
          ],
          dialogue: [
            { speaker: "A", target: "你现在忙吗？", translit: "nǐ xiànzài máng ma?", meaning: "Are you busy now?" },
            { speaker: "B", target: "我现在想学中文，明天可以！", translit: "wǒ xiànzài xiǎng xué Zhōngwén, míngtiān kěyǐ!", meaning: "I want to study Chinese now, tomorrow works!" }
          ],
          quizzes: [
            { q: "What does '现在' mean?", options: ["Tomorrow", "Now", "Today"], answer: 1 },
            { q: "Where do time words like '今天' (today) belong in a Mandarin sentence?", options: ["Before the verb", "Always after the object", "Only after '吗'"], answer: 0 }
          ]
        },
        7: {
          note: "Tone Review: Test your ear on rising (2nd), dipping (3rd), and falling (4th) tones across greetings and polite closings.",
          vocab: [
            { target: "早上好", translit: "zǎoshang hǎo", meaning: "Good morning", example: "大家早上好！" },
            { target: "晚安", translit: "wǎn'ān", meaning: "Good night", example: "早点休息，晚安。" },
            { target: "请", translit: "qǐng", meaning: "Please / Invite", example: "请进，请坐。" },
            { target: "明白", translit: "míngbai", meaning: "Clear / Understood", example: "我明白了，谢谢。" },
            { target: "好吧", translit: "hǎo ba", meaning: "Alright / Okay then", example: "好吧，我们走吧。" }
          ],
          dialogue: [
            { speaker: "A", target: "明天早上见，明白吗？", translit: "míngtiān zǎoshang jiàn, míngbai ma?", meaning: "See you tomorrow morning, understood?" },
            { speaker: "B", target: "明白！晚安。", translit: "míngbai! wǎn'ān.", meaning: "Understood! Good night." }
          ],
          quizzes: [
            { q: "How do you say 'Good night' in Mandarin?", options: ["晚安", "早上好", "好吧"], answer: 0 },
            { q: "What does '明白' mean?", options: ["Please", "Understood / Clear", "Too expensive"], answer: 1 }
          ]
        }
      }
    },
    {
      id: "ru",
      order: 3,
      name: "Russian",
      nameAr: "الروسية",
      defaultMins: 10,
      langCode: "ru-RU",
      role: "Cyrillic script recognition, pronunciation, and core expressions",
      roleAr: "قراءة الأبجدية السيريلية، النطق الصحيح، والعبارات اليومية الأساسية",
      days: {
        1: {
          note: "Cyrillic Note: Watch for 'false friends' — в looks like B but sounds like 'v', р looks like P but is a rolled 'r', and н sounds like 'n'.",
          vocab: [
            { target: "Привет", translit: "pree-VYET", meaning: "Hi / Hello (informal)", example: "Привет! Как дела?" },
            { target: "Здравствуйте", translit: "ZDRAST-vooy-tyeh", meaning: "Hello (formal / polite)", example: "Здравствуйте, добро пожаловать!" },
            { target: "Спасибо", translit: "spah-SEE-buh", meaning: "Thank you", example: "Большое спасибо!" },
            { target: "Пожалуйста", translit: "pah-ZHAH-loo-stuh", meaning: "Please / You're welcome", example: "Пожалуйста, проходите." },
            { target: "Пока", translit: "pah-KAH", meaning: "Bye (informal)", example: "Пока, до встречи!" }
          ],
          dialogue: [
            { speaker: "A", target: "Здравствуйте! Спасибо большое.", translit: "ZDRAST-vooy-tyeh! spah-SEE-buh bahl-SHO-yeh.", meaning: "Hello! Thank you very much." },
            { speaker: "B", target: "Пожалуйста! Пока!", translit: "pah-ZHAH-loo-stuh! pah-KAH!", meaning: "You're welcome! Bye!" }
          ],
          quizzes: [
            { q: "How do you say 'Thank you' in Russian?", options: ["Спасибо", "Привет", "Пока"], answer: 0 },
            { q: "What sound does the Cyrillic letter 'в' make?", options: ["b", "v", "p"], answer: 1 }
          ]
        },
        2: {
          note: "Cyrillic Note: Unstressed 'о' in Russian softens to an 'a' sound (called 'akanie'): 'спасибо' sounds like 'spah-SEE-buh'.",
          vocab: [
            { target: "Да", translit: "dah", meaning: "Yes", example: "Да, конечно." },
            { target: "Нет", translit: "nyet", meaning: "No", example: "Нет, спасибо." },
            { target: "Я понимаю", translit: "yah pah-nee-MAH-yoo", meaning: "I understand", example: "Да, я понимаю." },
            { target: "Я не понимаю", translit: "yah nyeh pah-nee-MAH-yoo", meaning: "I do not understand", example: "Извините, я не понимаю." },
            { target: "Извините", translit: "eez-vee-NEE-tyeh", meaning: "Excuse me / Sorry", example: "Извините, вы говорите по-английски?" }
          ],
          dialogue: [
            { speaker: "A", target: "Вы понимаете?", translit: "vy pah-nee-MAH-yeh-tyeh?", meaning: "Do you understand?" },
            { speaker: "B", target: "Извините, я не понимаю.", translit: "eez-vee-NEE-tyeh, yah nyeh pah-nee-MAH-yoo.", meaning: "Excuse me, I don't understand." }
          ],
          quizzes: [
            { q: "What does 'Я не понимаю' mean?", options: ["I understand", "I do not understand", "Excuse me"], answer: 1 },
            { q: "How is an unstressed 'о' typically pronounced in Russian?", options: ["Like 'oo'", "Closer to 'a'", "Silent"], answer: 1 }
          ]
        },
        3: {
          note: "Cyrillic Note: 'Я' at the start of a word sounds like 'ya' (and means 'I'). 'Меня зовут' literally means 'They call me'.",
          vocab: [
            { target: "Меня зовут ...", speak: "Меня зовут Иван", translit: "mee-NYAH zah-VOOT ...", meaning: "My name is ...", example: "Привет, меня зовут Аня." },
            { target: "Как вас зовут?", translit: "kahk vahs zah-VOOT", meaning: "What is your name? (formal)", example: "Здравствуйте, как вас зовут?" },
            { target: "Очень приятно", translit: "O-chyen pree-YAHT-nuh", meaning: "Nice to meet you", example: "Очень приятно познакомиться!" },
            { target: "Хорошо", translit: "khah-rah-SHO", meaning: "Good / Fine / Well", example: "Всё хорошо, спасибо." },
            { target: "Плохо", translit: "PLO-khuh", meaning: "Bad / Poorly", example: "Сегодня погода плохая." }
          ],
          dialogue: [
            { speaker: "A", target: "Здравствуйте! Как вас зовут?", translit: "ZDRAST-vooy-tyeh! kahk vahs zah-VOOT?", meaning: "Hello! What is your name?" },
            { speaker: "B", target: "Меня зовут Марк. Очень приятно!", translit: "mee-NYAH zah-VOOT Mahrk. O-chyen pree-YAHT-nuh!", meaning: "My name is Mark. Nice to meet you!" }
          ],
          quizzes: [
            { q: "Which phrase means 'Nice to meet you'?", options: ["Очень приятно", "Плохо", "Как вас зовут?"], answer: 0 },
            { q: "What does 'Меня зовут ...' literally translate to?", options: ["I am ...", "They call me ...", "My friend is ..."], answer: 1 }
          ]
        },
        4: {
          note: "Cyrillic Note: 'Где' (where) begins with hard 'г' (g) and 'д' (d) followed by 'е' (ye). Notice Russian omits 'is' in 'Где вокзал?'",
          vocab: [
            { target: "Где ...?", speak: "Где метро?", translit: "gdyeh ...", meaning: "Where is ...?", example: "Извините, где метро?" },
            { target: "Здесь", translit: "zdyes", meaning: "Here", example: "Остановка здесь." },
            { target: "Там", translit: "tahm", meaning: "There", example: "Музей там, справа." },
            { target: "Налево и направо", translit: "nah-LYEH-vuh ee nah-PRAH-vuh", meaning: "Left and right", example: "Поверните налево, потом направо." },
            { target: "Прямо", translit: "PRYAH-muh", meaning: "Straight ahead", example: "Идите прямо." }
          ],
          dialogue: [
            { speaker: "A", target: "Извините, где метро?", translit: "eez-vee-NEE-tyeh, gdyeh mee-TROH?", meaning: "Excuse me, where is the metro?" },
            { speaker: "B", target: "Прямо, а потом налево.", translit: "PRYAH-muh, ah pah-TOM nah-LYEH-vuh.", meaning: "Straight ahead, and then left." }
          ],
          quizzes: [
            { q: "What does 'Где ...?' mean?", options: ["Where is ...?", "There", "Straight ahead"], answer: 0 },
            { q: "Which word means 'Straight ahead'?", options: ["Здесь", "Прямо", "Там"], answer: 1 }
          ]
        },
        5: {
          note: "Cyrillic Note: Russian has no present-tense verb 'to be' — 'Это что?' literally reads 'This what?' ('What is this?').",
          vocab: [
            { target: "Один, два, три", translit: "ah-DEEN, dvah, tree", meaning: "one, two, three", example: "Один чай, пожалуйста." },
            { target: "Четыре, пять", translit: "chyeh-TY-ryeh, pyaht", meaning: "four, five", example: "Пять минут, пожалуйста." },
            { target: "Сколько стоит?", translit: "SKOL-kuh STO-eet", meaning: "How much does it cost?", example: "Сколько стоит этот билет?" },
            { target: "Дорого", translit: "DO-ruh-goh", meaning: "Expensive", example: "Это слишком дорого." },
            { target: "Это что?", translit: "EH-tuh shto", meaning: "What is this?", example: "Извините, это что?" }
          ],
          dialogue: [
            { speaker: "A", target: "Сколько стоит этот кофе?", translit: "SKOL-kuh STO-eet EH-taht KO-fyeh?", meaning: "How much does this coffee cost?" },
            { speaker: "B", target: "Недорого — двести рублей.", translit: "nyeh-DO-ruh-goh — DVYES-tee roob-LYEY.", meaning: "Inexpensive — two hundred rubles." }
          ],
          quizzes: [
            { q: "How do you ask 'How much does it cost?'", options: ["Сколько стоит?", "Это что?", "Дорого"], answer: 0 },
            { q: "Why does 'Это что?' have no word for 'is'?", options: ["Russian drops 'to be' in the present tense", "It's slang only", "It's a typo"], answer: 0 }
          ]
        },
        6: {
          note: "Cyrillic Note: 'Можно' (MOZH-nuh) is super handy — it covers 'May I?', 'Is it allowed?', and 'Can I have...?'.",
          vocab: [
            { target: "Сегодня", translit: "see-VO-dnyah", meaning: "Today", example: "Сегодня хороший день." },
            { target: "Завтра", translit: "ZAHF-trah", meaning: "Tomorrow", example: "Увидимся завтра." },
            { target: "Сейчас", translit: "syey-CHAHS", meaning: "Right now", example: "Я учу русский сейчас." },
            { target: "Можно?", translit: "MOZH-nuh", meaning: "May I? / Is it allowed?", example: "Можно войти?" },
            { target: "Нельзя", translit: "nyel-ZYAH", meaning: "Not allowed / Forbidden", example: "Здесь курить нельзя." }
          ],
          dialogue: [
            { speaker: "A", target: "Можно сейчас?", translit: "MOZH-nuh syey-CHAHS?", meaning: "Is now okay?" },
            { speaker: "B", target: "Сегодня нельзя, давай завтра.", translit: "see-VO-dnyah nyel-ZYAH, dah-VY ZAHF-trah.", meaning: "Not today, let's do tomorrow." }
          ],
          quizzes: [
            { q: "What does 'Завтра' mean?", options: ["Today", "Tomorrow", "Right now"], answer: 1 },
            { q: "What is the opposite of 'Можно' (allowed)?", options: ["Сейчас", "Нельзя", "Сегодня"], answer: 1 }
          ]
        },
        7: {
          note: "Cyrillic Review: Read each Cyrillic word aloud first before checking the transliteration.",
          vocab: [
            { target: "До свидания", translit: "duh svee-DAH-nee-yah", meaning: "Goodbye (formal)", example: "Спасибо, до свидания!" },
            { target: "Спокойной ночи", translit: "spah-KOY-noy NO-chee", meaning: "Good night", example: "Спокойной ночи, до завтра." },
            { target: "Без проблем", translit: "byes prahb-LYEM", meaning: "No problem", example: "Конечно, без проблем!" },
            { target: "Помогите", translit: "pah-mah-GEE-tyeh", meaning: "Help (polite/plural)", example: "Помогите, пожалуйста." },
            { target: "До завтра", translit: "duh ZAHF-trah", meaning: "See you tomorrow", example: "Пока, до завтра!" }
          ],
          dialogue: [
            { speaker: "A", target: "Спасибо за помощь!", translit: "spah-SEE-buh zah PO-mahshch!", meaning: "Thanks for the help!" },
            { speaker: "B", target: "Без проблем! До завтра.", translit: "byes prahb-LYEM! duh ZAHF-trah.", meaning: "No problem! See you tomorrow." }
          ],
          quizzes: [
            { q: "Which phrase means 'Good night'?", options: ["Спокойной ночи", "Без проблем", "До завтра"], answer: 0 },
            { q: "How do you say formal 'Goodbye' in Russian?", options: ["Привет", "До свидания", "Помогите"], answer: 1 }
          ]
        }
      }
    },
    {
      id: "fr",
      order: 4,
      name: "French",
      nameAr: "الفرنسية",
      defaultMins: 5,
      langCode: "fr-FR",
      role: "Light daily vocabulary & rapid flashcards (spaced away from Italian)",
      roleAr: "مفردات يومية خفيفة وبطاقات سريعة (مفصولة زمنيًا عن الإيطالية)",
      guardNote: "Romance Pair A: Complete at least 60 min apart from Italian so cognates don't blur.",
      guardNoteAr: "الزوج اللاتيني (أ): ادرسها منفصلة بساعة على الأقل عن الإيطالية لمنع تداخل المفردات.",
      days: {
        1: {
          note: "French Note: Final consonants like 's', 't', 'x', and 'd' are usually silent unless linked to a following vowel (liaison).",
          vocab: [
            { target: "Bonjour", translit: "bohn-ZHOOR", meaning: "Hello / Good day", example: "Bonjour madame!" },
            { target: "Bonsoir", translit: "bohn-SWAHR", meaning: "Good evening", example: "Bonsoir tout le monde." },
            { target: "Merci beaucoup", translit: "mehr-SEE boh-KOO", meaning: "Thank you very much", example: "Merci beaucoup pour votre aide." },
            { target: "S'il vous plaît", translit: "seel voo PLEH", meaning: "Please (formal/plural)", example: "Un café, s'il vous plaît." },
            { target: "Au revoir", translit: "oh ruh-VWAHR", meaning: "Goodbye", example: "Merci et au revoir!" }
          ],
          dialogue: [
            { speaker: "A", target: "Bonjour ! Un café, s'il vous plaît.", translit: "bohn-ZHOOR! uhn kah-FAY, seel voo PLEH.", meaning: "Hello! One coffee, please." },
            { speaker: "B", target: "Voilà ! Bonne journée.", translit: "vwah-LAH! bohn zhoor-NAY.", meaning: "Here you go! Have a nice day." }
          ],
          quizzes: [
            { q: "How do you say 'Thank you very much' in French?", options: ["Merci beaucoup", "Au revoir", "Bonsoir"], answer: 0 },
            { q: "In French, how are final 's', 't', 'x', and 'd' usually pronounced?", options: ["Strongly stressed", "Usually silent unless linked", "Always rolled"], answer: 1 }
          ]
        },
        2: {
          note: "French Note: Standard negation wraps the verb with 'ne ... pas' ('Je ne comprends pas').",
          vocab: [
            { target: "Oui / Non", speak: "Oui. Non.", translit: "wee / nohn", meaning: "Yes / No", example: "Oui, merci. Non, désolé." },
            { target: "Je ne comprends pas", translit: "zhuh nuh kohn-PRAHN pah", meaning: "I don't understand", example: "Désolé, je ne comprends pas." },
            { target: "Parlez-vous anglais ?", translit: "pahr-lay voo ahn-GLEH", meaning: "Do you speak English?", example: "Excusez-moi, parlez-vous anglais ?" },
            { target: "Excusez-moi", translit: "eks-kew-zay MWAH", meaning: "Excuse me", example: "Excusez-moi, un instant." },
            { target: "D'accord", translit: "dah-KOR", meaning: "Agreed / Okay", example: "D'accord, c'est parfait." }
          ],
          dialogue: [
            { speaker: "A", target: "Excusez-moi, parlez-vous anglais ?", translit: "eks-kew-zay MWAH, pahr-lay voo ahn-GLEH?", meaning: "Excuse me, do you speak English?" },
            { speaker: "B", target: "Un peu. Je parle lentement, d'accord ?", translit: "uhn puh. zhuh pahrl lahn-tuh-MAHN, dah-KOR?", meaning: "A little. I'll speak slowly, okay?" }
          ],
          quizzes: [
            { q: "What does 'D'accord' mean?", options: ["Excuse me", "Agreed / Okay", "I don't understand"], answer: 1 },
            { q: "Which two words form standard French negation around a verb?", options: ["ne ... pas", "si ... non", "de ... à"], answer: 0 }
          ]
        },
        3: {
          note: "French Note: 'Je m'appelle ...' literally means 'I call myself ...'. 'Enchanté' adds an 'e' in writing for women ('Enchantée').",
          vocab: [
            { target: "Je m'appelle ...", speak: "Je m'appelle Claire", translit: "zhuh mah-PEL ...", meaning: "My name is ...", example: "Bonjour, je m'appelle Karim." },
            { target: "Enchanté", translit: "ahn-shahn-TAY", meaning: "Pleased to meet you", example: "Enchanté de vous rencontrer." },
            { target: "Très bien", translit: "treh BYEN", meaning: "Very well", example: "Ça va très bien, merci." },
            { target: "Comme ci, comme ça", translit: "kohm see kohm SAH", meaning: "So-so", example: "Aujourd'hui, comme ci, comme ça." },
            { target: "Pas de problème", translit: "pah duh proh-BLEM", meaning: "No problem", example: "Pas de problème, avec plaisir !" }
          ],
          dialogue: [
            { speaker: "A", target: "Bonjour, je m'appelle Léa. Enchantée !", translit: "bohn-ZHOOR, zhuh mah-PEL Lay-AH. ahn-shahn-TAY!", meaning: "Hello, my name is Léa. Nice to meet you!" },
            { speaker: "B", target: "Enchanté ! Comment allez-vous ?", translit: "ahn-shahn-TAY! koh-MAHN tah-lay voo?", meaning: "Nice to meet you! How are you?" }
          ],
          quizzes: [
            { q: "How do you say 'My name is ...' in French?", options: ["Je m'appelle ...", "Très bien", "Pas de problème"], answer: 0 },
            { q: "What does 'Comme ci, comme ça' mean?", options: ["Very well", "So-so", "Goodbye"], answer: 1 }
          ]
        },
        4: {
          note: "French Note: The grave accent on 'où' (where) distinguishes it from 'ou' (or), even though both sound like 'oo'.",
          vocab: [
            { target: "Où est ... ?", speak: "Où est la gare ?", translit: "oo eh ...", meaning: "Where is ...?", example: "Où est la station de métro ?" },
            { target: "À gauche et à droite", translit: "ah GOHSH ay ah DRWAHT", meaning: "To the left and to the right", example: "Tournez à gauche, puis à droite." },
            { target: "Tout droit", translit: "too DRWAH", meaning: "Straight ahead", example: "Continuez tout droit." },
            { target: "Ici et là-bas", translit: "ee-SEE ay lah-BAH", meaning: "Here and over there", example: "C'est ici, pas là-bas." },
            { target: "Près d'ici", translit: "preh dee-SEE", meaning: "Near here", example: "Le musée est près d'ici." }
          ],
          dialogue: [
            { speaker: "A", target: "Excusez-moi, où est la gare ?", translit: "eks-kew-zay MWAH, oo eh lah gahr?", meaning: "Excuse me, where is the train station?" },
            { speaker: "B", target: "Tout droit, c'est près d'ici.", translit: "too DRWAH, seh preh dee-SEE.", meaning: "Straight ahead, it's near here." }
          ],
          quizzes: [
            { q: "What does 'Tout droit' mean?", options: ["Straight ahead", "Near here", "To the left"], answer: 0 },
            { q: "Why does 'où' (where) have a grave accent in French?", options: ["To distinguish it from 'ou' (or)", "To make it plural", "To make it silent"], answer: 0 }
          ]
        },
        5: {
          note: "French Note: 'Je voudrais ...' (I would like) is the polite conditional form used everywhere in shops and cafés.",
          vocab: [
            { target: "Un, deux, trois", translit: "uhn, duh, trwah", meaning: "one, two, three", example: "Deux croissants, s'il vous plaît." },
            { target: "Quatre, cinq", translit: "KAH-truh, sank", meaning: "four, five", example: "Ça fait cinq euros." },
            { target: "Combien ça coûte ?", translit: "kohn-BYEN sah KOOT", meaning: "How much does it cost?", example: "Bonjour, combien ça coûte ?" },
            { target: "C'est trop cher", translit: "seh troh SHEHR", meaning: "It's too expensive", example: "Merci, mais c'est trop cher." },
            { target: "Je voudrais ...", speak: "Je voudrais un thé", translit: "zhuh voo-DREH ...", meaning: "I would like ...", example: "Je voudrais de l'eau, s'il vous plaît." }
          ],
          dialogue: [
            { speaker: "A", target: "Je voudrais un croissant. Combien ça coûte ?", translit: "zhuh voo-DREH uhn krwah-SAHN. kohn-BYEN sah KOOT?", meaning: "I'd like a croissant. How much does it cost?" },
            { speaker: "B", target: "Deux euros, s'il vous plaît.", translit: "duh zuh-ROH, seel voo PLEH.", meaning: "Two euros, please." }
          ],
          quizzes: [
            { q: "Which phrase means 'I would like ...'?", options: ["Je voudrais ...", "C'est trop cher", "Combien ça coûte ?"], answer: 0 },
            { q: "What does 'C'est trop cher' mean?", options: ["It's nearby", "It's too expensive", "It's very good"], answer: 1 }
          ]
        },
        6: {
          note: "French Note: Keep nasal vowels crisp in 'maintenant' (now) and 'demain' (tomorrow) so they stay distinct from Italian.",
          vocab: [
            { target: "Aujourd'hui", translit: "oh-zhoor-DWEE", meaning: "Today", example: "Aujourd'hui, j'étudie le français." },
            { target: "Demain", translit: "duh-MEN", meaning: "Tomorrow", example: "À demain matin !" },
            { target: "Maintenant", translit: "men-t-NAHN", meaning: "Now", example: "Je commence maintenant." },
            { target: "Peut-être", translit: "puh-TET-ruh", meaning: "Maybe", example: "Peut-être demain soir." },
            { target: "À bientôt", translit: "ah byehn-TOH", meaning: "See you soon", example: "Merci et à bientôt !" }
          ],
          dialogue: [
            { speaker: "A", target: "Tu es libre aujourd'hui ?", translit: "tew eh LEE-bruh oh-zhoor-DWEE?", meaning: "Are you free today?" },
            { speaker: "B", target: "Peut-être demain ! À bientôt.", translit: "puh-TET-ruh duh-MEN! ah byehn-TOH.", meaning: "Maybe tomorrow! See you soon." }
          ],
          quizzes: [
            { q: "What does 'Demain' mean?", options: ["Today", "Tomorrow", "Maybe"], answer: 1 },
            { q: "Which phrase means 'See you soon'?", options: ["À bientôt", "Maintenant", "Aujourd'hui"], answer: 0 }
          ]
        },
        7: {
          note: "French Review: Notice French nasal endings ('Pardon', 'Bon') and silent final letters — keep them mentally separate from Italian open vowels.",
          vocab: [
            { target: "Bonne nuit", translit: "bohn NWEE", meaning: "Good night", example: "Bonne nuit, dors bien." },
            { target: "Pardon", translit: "pahr-DOHN", meaning: "Pardon / Sorry", example: "Pardon, je passe." },
            { target: "Bien sûr", translit: "byen SOOR", meaning: "Of course", example: "Oui, bien sûr !" },
            { target: "Plus lentement", translit: "ploo lahn-tuh-MAHN", meaning: "More slowly", example: "Plus lentement, s'il vous plaît." },
            { target: "Bon courage", translit: "bohn koo-RAHZH", meaning: "Good luck / Hang in there", example: "Bon courage pour ton travail !" }
          ],
          dialogue: [
            { speaker: "A", target: "Pardon, plus lentement s'il vous plaît.", translit: "pahr-DOHN, ploo lahn-tuh-MAHN seel voo PLEH.", meaning: "Sorry, more slowly please." },
            { speaker: "B", target: "Bien sûr ! Bon courage.", translit: "byen SOOR! bohn koo-RAHZH.", meaning: "Of course! Good luck." }
          ],
          quizzes: [
            { q: "How do you say 'Of course' in French?", options: ["Bien sûr", "Bonne nuit", "Pardon"], answer: 0 },
            { q: "What does 'Plus lentement' mean?", options: ["Good luck", "More slowly", "Good night"], answer: 1 }
          ]
        }
      }
    },
    {
      id: "it",
      order: 5,
      name: "Italian",
      nameAr: "الإيطالية",
      defaultMins: 5,
      langCode: "it-IT",
      role: "Light listening/one-line habit (kept separate from French)",
      roleAr: "استماع خفيف وعادة سريعة (مفصولة زمنيًا عن الفرنسية)",
      guardNote: "Romance Pair B: Do not study back-to-back with French in the same sit-down (60 min gap).",
      guardNoteAr: "الزوج اللاتيني (ب): تجنّب دراستها مباشرة بعد الفرنسية في نفس الجلسة (فاصل 60 دقيقة).",
      days: {
        1: {
          note: "Italian Note: Vowels in Italian are pure and crisp — every written vowel at the end of a word is pronounced clearly.",
          vocab: [
            { target: "Buongiorno", translit: "bwohn-JOR-noh", meaning: "Good morning / Good day", example: "Buongiorno a tutti!" },
            { target: "Buonasera", translit: "bwoh-nah-SEH-rah", meaning: "Good evening", example: "Buonasera, signora." },
            { target: "Grazie mille", translit: "GRAH-tsyeh MEEL-leh", meaning: "Thanks a thousand / Thank you very much", example: "Grazie mille per l'aiuto!" },
            { target: "Per favore", translit: "pehr fah-VO-reh", meaning: "Please", example: "Un espresso, per favore." },
            { target: "Arrivederci", translit: "ah-ree-veh-DEHR-chee", meaning: "Goodbye", example: "Grazie e arrivederci!" }
          ],
          dialogue: [
            { speaker: "A", target: "Buongiorno! Un caffè, per favore.", translit: "bwohn-JOR-noh! oon kahf-FEH, pehr fah-VO-reh.", meaning: "Good morning! One coffee, please." },
            { speaker: "B", target: "Ecco a lei! Arrivederci.", translit: "EK-koh ah lay! ah-ree-veh-DEHR-chee.", meaning: "Here you are! Goodbye." }
          ],
          quizzes: [
            { q: "How do you say 'Please' in Italian?", options: ["Per favore", "Buonasera", "Arrivederci"], answer: 0 },
            { q: "How are final vowels treated in Italian pronunciation?", options: ["Usually silent", "Pronounced clearly and purely", "Turned into nasal sounds"], answer: 1 }
          ]
        },
        2: {
          note: "Italian Note: Double consonants are held slightly longer than single ones (e.g., 'notte', 'caffè', 'arrivo').",
          vocab: [
            { target: "Sì / No", speak: "Sì. No.", translit: "see / noh", meaning: "Yes / No", example: "Sì, grazie. No, scusi." },
            { target: "Non capisco", translit: "nohn kah-PEES-koh", meaning: "I don't understand", example: "Mi dispiace, non capisco." },
            { target: "Parla inglese?", translit: "PAHR-lah een-GLAY-zeh", meaning: "Do you speak English? (formal)", example: "Scusi, parla inglese?" },
            { target: "Scusi", translit: "SKOO-zee", meaning: "Excuse me (formal)", example: "Scusi, posso chiedere una cosa?" },
            { target: "Va bene", translit: "vah BEH-neh", meaning: "Alright / Sounds good", example: "Va bene, grazie!" }
          ],
          dialogue: [
            { speaker: "A", target: "Scusi, parla inglese?", translit: "SKOO-zee, PAHR-lah een-GLAY-zeh?", meaning: "Excuse me, do you speak English?" },
            { speaker: "B", target: "Sì, un poco! Va bene?", translit: "see, oon PO-koh! vah BEH-neh?", meaning: "Yes, a little! Is that alright?" }
          ],
          quizzes: [
            { q: "What does 'Non capisco' mean?", options: ["Sounds good", "I don't understand", "Excuse me"], answer: 1 },
            { q: "How should double consonants in Italian (like 'caffè') be pronounced?", options: ["Held slightly longer", "Dropped completely", "Pronounced like 'sh'"], answer: 0 }
          ]
        },
        3: {
          note: "Italian Note: 'ch' before 'i' or 'e' is always a hard 'k' sound ('Mi chiamo' -> mee KYAH-moh), whereas 'c' before 'i'/'e' is soft 'ch' ('Piacere').",
          vocab: [
            { target: "Mi chiamo ...", speak: "Mi chiamo Marco", translit: "mee KYAH-moh ...", meaning: "My name is ...", example: "Ciao, mi chiamo Elena." },
            { target: "Piacere", translit: "pyah-CHEH-reh", meaning: "Nice to meet you", example: "Piacere di conoscerti!" },
            { target: "Molto bene", translit: "MOHL-toh BEH-neh", meaning: "Very well", example: "Sto molto bene, grazie." },
            { target: "Così così", translit: "koh-ZEE koh-ZEE", meaning: "So-so", example: "Oggi va così così." },
            { target: "Nessun problema", translit: "nes-SOON proh-BLEH-mah", meaning: "No problem", example: "Nessun problema, figurati!" }
          ],
          dialogue: [
            { speaker: "A", target: "Ciao! Mi chiamo Luca. Piacere!", translit: "chow! mee KYAH-moh LOO-kah. pyah-CHEH-reh!", meaning: "Hi! My name is Luca. Nice to meet you!" },
            { speaker: "B", target: "Piacere! Come stai? Molto bene?", translit: "pyah-CHEH-reh! KO-meh sty? MOHL-toh BEH-neh?", meaning: "Nice to meet you! How are you? Very well?" }
          ],
          quizzes: [
            { q: "Which phrase means 'Nice to meet you'?", options: ["Piacere", "Molto bene", "Così così"], answer: 0 },
            { q: "How is 'ch' pronounced in 'Mi chiamo'?", options: ["Soft 'ch' as in cheese", "Hard 'k' sound", "Silent"], answer: 1 }
          ]
        },
        4: {
          note: "Italian Note: 'Dov'è ...?' contracts 'Dove è ...?' (Where is...?). Pronounce the 'è' with an open 'eh' stress.",
          vocab: [
            { target: "Dov'è ...?", speak: "Dov'è la stazione?", translit: "doh-VEH ...", meaning: "Where is ...?", example: "Scusi, dov'è la stazione?" },
            { target: "A sinistra e a destra", translit: "ah see-NEES-trah eh ah DES-trah", meaning: "To the left and to the right", example: "Giri a sinistra, poi a destra." },
            { target: "Sempre dritto", translit: "SEM-preh DRIT-toh", meaning: "Straight ahead", example: "Vada sempre dritto." },
            { target: "Qui e là", translit: "kwee eh lah", meaning: "Here and there", example: "Il bar è qui, il parco è là." },
            { target: "Qui vicino", translit: "kwee vee-CHEE-noh", meaning: "Near here", example: "C'è una farmacia qui vicino?" }
          ],
          dialogue: [
            { speaker: "A", target: "Scusi, dov'è la stazione?", translit: "SKOO-zee, doh-VEH lah stah-TSYO-neh?", meaning: "Excuse me, where is the station?" },
            { speaker: "B", target: "Sempre dritto, è qui vicino.", translit: "SEM-preh DRIT-toh, eh kwee vee-CHEE-noh.", meaning: "Straight ahead, it's near here." }
          ],
          quizzes: [
            { q: "What does 'Sempre dritto' mean?", options: ["Straight ahead", "Near here", "Here and there"], answer: 0 },
            { q: "What is 'Dov'è' a contraction of?", options: ["Dove è (Where is)", "Due e (Two and)", "Dopo è (After is)"], answer: 0 }
          ]
        },
        5: {
          note: "Italian Note: 'Vorrei ...' is the polite way to order or request anything. 'Quanto costa?' works for any singular item.",
          vocab: [
            { target: "Uno, due, tre", translit: "OO-noh, DOO-eh, treh", meaning: "one, two, three", example: "Due biglietti, per favore." },
            { target: "Quattro, cinque", translit: "KWAHT-troh, CHEEN-kweh", meaning: "four, five", example: "Costa cinque euro." },
            { target: "Quanto costa?", translit: "KWAHN-toh KOHS-tah", meaning: "How much does it cost?", example: "Scusi, quanto costa questo?" },
            { target: "È troppo caro", translit: "eh TROP-poh KAH-roh", meaning: "It's too expensive", example: "Grazie, ma è troppo caro." },
            { target: "Vorrei ...", speak: "Vorrei un gelato", translit: "vohr-RAY ...", meaning: "I would like ...", example: "Vorrei un'acqua minerale." }
          ],
          dialogue: [
            { speaker: "A", target: "Vorrei un gelato. Quanto costa?", translit: "vohr-RAY oon jeh-LAH-toh. KWAHN-toh KOHS-tah?", meaning: "I would like an ice cream. How much does it cost?" },
            { speaker: "B", target: "Tre euro, per favore.", translit: "treh EH-oo-roh, pehr fah-VO-reh.", meaning: "Three euros, please." }
          ],
          quizzes: [
            { q: "How do you say 'I would like ...' in Italian?", options: ["Vorrei ...", "Quanto costa?", "È troppo caro"], answer: 0 },
            { q: "What number is 'cinque'?", options: ["Three", "Four", "Five"], answer: 2 }
          ]
        },
        6: {
          note: "Italian Note: 'gg' before 'i' in 'Oggi' (today) has a doubled soft 'j' sound ('OJD-jee').",
          vocab: [
            { target: "Oggi", translit: "OJD-jee", meaning: "Today", example: "Oggi studio italiano." },
            { target: "Domani", translit: "doh-MAH-nee", meaning: "Tomorrow", example: "Ci vediamo domani." },
            { target: "Adesso", translit: "ah-DES-soh", meaning: "Now", example: "Adesso ho cinque minuti." },
            { target: "Forse", translit: "FOHR-seh", meaning: "Maybe", example: "Forse più tardi." },
            { target: "A presto", translit: "ah PRES-toh", meaning: "See you soon", example: "Grazie di tutto, a presto!" }
          ],
          dialogue: [
            { speaker: "A", target: "Hai tempo oggi?", translit: "eye TEM-poh OJD-jee?", meaning: "Do you have time today?" },
            { speaker: "B", target: "Adesso no, forse domani! A presto.", translit: "ah-DES-soh noh, FOHR-seh doh-MAH-nee! ah PRES-toh.", meaning: "Not now, maybe tomorrow! See you soon." }
          ],
          quizzes: [
            { q: "What does 'Oggi' mean?", options: ["Today", "Tomorrow", "Maybe"], answer: 0 },
            { q: "Which phrase means 'See you soon'?", options: ["Adesso", "Forse", "A presto"], answer: 2 }
          ]
        },
        7: {
          note: "Italian Review: Practice open vowels and clear rhythmic double consonants across all everyday closings.",
          vocab: [
            { target: "Buonanotte", translit: "bwoh-nah-NOT-teh", meaning: "Good night", example: "Buonanotte, sogni d'oro!" },
            { target: "Scusa", translit: "SKOO-zah", meaning: "Sorry / Excuse me (informal)", example: "Scusa il ritardo!" },
            { target: "Certo", translit: "CHEHR-toh", meaning: "Certainly / Of course", example: "Sì, certo, nessun problema." },
            { target: "Più lentamente", translit: "pyoo lehn-tah-MEN-teh", meaning: "More slowly", example: "Può parlare più lentamente?" },
            { target: "Ciao", translit: "chow", meaning: "Hi / Bye (informal)", example: "Ciao, a domani!" }
          ],
          dialogue: [
            { speaker: "A", target: "Scusa, più lentamente per favore.", translit: "SKOO-zah, pyoo lehn-tah-MEN-teh pehr fah-VO-reh.", meaning: "Sorry, more slowly please." },
            { speaker: "B", target: "Certo! Ciao e buonanotte.", translit: "CHEHR-toh! chow eh bwoh-nah-NOT-teh.", meaning: "Of course! Bye and good night." }
          ],
          quizzes: [
            { q: "What does 'Certo' mean?", options: ["Good night", "Certainly / Of course", "More slowly"], answer: 1 },
            { q: "What is the informal version of 'Scusi'?", options: ["Scusa", "Ciao", "Certo"], answer: 0 }
          ]
        }
      }
    }
  ]
};
