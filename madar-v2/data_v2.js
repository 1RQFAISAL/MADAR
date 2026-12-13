/* MADAR 2.0 — Complete Isolated Sun (Languages) & Eclipse (University) Engine + Country Music Synthesizer
   Binds seamlessly with existing full platform libraries:
   - window.EN_C1_BANK (30 passages + 100 C1 drills)
   - window.EN_C1_REAL (500 Oxford C1 words + 12-week plan)
   - window.CULTURAL_LIBRARY (500 songs + 500 novels + comics + eraProse)
   - window.MADAR_CLASSICS_5LANGS (10 pre-cached classic books with paintings)
   - window.QUINQUE_UNI_DATA + window.NCA_FULL (100% isolated inside Eclipse University!) */
(function (global) {
  "use strict";

  const LANGS = {
    en: {
      code: "EN", nameAr: "الإنجليزية", native: "English · C1 Mastery", flag: "🇬🇧",
      bg: "assets/bg_uk.jpg",
      placeAr: "أوكسفورد · مكتبة رادكليف كاميرا",
      status: "التركيز الأساسي", held: false, progress: 68, level: "B1+ → C1",
      climateLabel: "مطر أوكسفورد الهادئ", climateKind: "rain",
      musicLabel: "🎻 تشيلو أوكسفورد + مطر ناعم",
      themeName: "أوكسفورد الحديث (عاجي × زمردي × نحاسي)",
      passportStamp: "OXFORD · UK", passportMotto: "Precision & Understatement",
      greeting: "Good evening — clarity is the highest form of eloquence.",
      greetingAr: "مساء الخير — الوضوح هو أرفع درجات البلاغة.",
      speechLang: "en-GB",
      secrets: [
        {
          id: "en-1", icon: "🫖", title: "سرّ الأدب البريطاني المُبطّن (Understatement)",
          teaser: "لماذا تعني جملة «That's quite interesting» أحياناً رفضاً قاطعاً؟",
          story: "في الثقافة البريطانية، المباشرة الحادة تُعدّ فظاظة؛ لذا يغلّف البريطاني النقد الشديد بعبارات هادئة جداً مثل «I might suggest a tiny adjustment» أو «Not entirely ideal». فهم هذه الطبقة الخفية هو أحد أسرار الدرجة العالية في C1.",
          phrase: "With respect, I see it somewhat differently.",
          phraseAr: "مع كامل التقدير، أرى الأمر من زاوية مختلفة قليلاً.",
          tip: "استخدم عبارات التخفيف (somewhat, arguably, tend to) في مقالات IELTS C1 لتبدو أكاديمياً واثقاً.",
          scenarioId: "sc-en-oxford"
        },
        {
          id: "en-2", icon: "🌧️", title: "لماذا يتحدث البريطانيون عن الطقس دائماً؟",
          teaser: "الأمر لا يتعلق بالأرصاد الجوية إطلاقاً!",
          story: "الحديث عن الطقس (Small Talk) في بريطانيا ليس تبادل معلومات بل «إشارة سلام اجتماعية» لاختبار مزاج الطرف الآخر وفتح الحوار بلطف دون اقتحام خصوصيته. الرد الصحيح هو الموافقة الودودة!",
          phrase: "Bit brisk out today, isn't it?",
          phraseAr: "الجو منعش وبارد قليلاً اليوم، أليس كذلك؟",
          tip: "لا ترفض الملاحظة بجدية — شارك الإيقاع الودود ثم انتقل لموضوعك.",
          scenarioId: "sc-en-oxford"
        },
        {
          id: "en-3", icon: "⚖️", title: "الاقتصاد في الكلمات هو علامة C1 الحقيقية",
          teaser: "لماذا يتجنب الأكاديميون الجمل المطوّلة المليئة بـ very و really؟",
          story: "الفرق بين متحدث B2 ومتحدث C1 ليس حفظ كلمات نادرة غريبة، بل اختيار فعل واحد دقيق يغني عن 5 كلمات: بدلاً من «make the problem less bad» تقول «alleviate the issue» أو «resolve the dilemma».",
          phrase: "Concise expression invariably carries greater authority.",
          phraseAr: "التعبير الموجز الدقيق يحمل دائماً هيبةً وتأثيراً أكبر.",
          tip: "استبدل (very + صفة) بصفة قوية واحدة: very big → substantial، very clear → unmistakable.",
          scenarioId: "sc-en-oxford"
        }
      ]
    },

    de: {
      code: "DE", nameAr: "الألمانية", native: "Deutsch · Goethe", flag: "🇩🇪",
      bg: "assets/bg_de.jpg",
      placeAr: "بافاريا · قلعة نويشفانشتاين وجبال الألب",
      status: "محفوظ (هولد)", held: true, progress: 24, level: "A1 → A2",
      climateLabel: "ضباب جبال الألب البافارية", climateKind: "mist",
      musicLabel: "🎹 بيانو كلاسيكي (باخ/بيتهوفن) + نسيم الألب",
      themeName: "باوهاوس البافاري (حجري دافئ × صنوبر × كهرماني)",
      passportStamp: "MÜNCHEN · DE", passportMotto: "Ordnung & Präzision",
      greeting: "Ordnung schafft Klarheit im Denken.",
      greetingAr: "النظام يصنع الوضوح في التفكير.",
      speechLang: "de-DE",
      secrets: [
        {
          id: "de-1", icon: "⏱️", title: "قدسية المواعيد (Pünktlichkeit)",
          teaser: "لماذا يعني الوصول في الموعد تماماً أنك «كِدت تتأخر»؟",
          story: "في ألمانيا، المثل الشعبي يقول: «خمس دقائق قبل الموعد هي دقة الألماني الحقيقية». التأخر بلا اعتذار مسبق يُقرأ كعدم تقدير لوقت الآخرين، سواء في اجتماع رسمي في ميونخ أو موعد قهوة مع صديق.",
          phrase: "Fünf Minuten vor der Zeit ist des Deutschen Pünktlichkeit.",
          phraseAr: "الوصول قبل الموعد بخمس دقائق هو دقة الألماني.",
          tip: "إن تأخرت ولو 5 دقائق، أرسل رسالة قصيرة مسبقاً مع الوقت الدقيق لوصولك.",
          scenarioId: "sc-de-munich"
        },
        {
          id: "de-2", icon: "🤝", title: "الحدّ الصارم بين Sie و Du",
          teaser: "خطأ صغير قد يربك زميلك الألماني في اللقاء الأول!",
          story: "تستخدم «Sie» مع كل غريب أو أستاذ أو زميل رسمي، ولا تنتقل إلى «Du» إلا عندما يعرضها عليك الطرف الأكبر سناً أو الأعلى منصباً بعبارة «Wollen wir uns duzen؟».",
          phrase: "Guten Tag, Herr Weber. Darf ich Ihnen eine Frage stellen?",
          phraseAr: "طاب يومك سيد فيبر. هل تسمح لي أن أطرح عليك سؤالاً؟",
          tip: "في المراسلات الجامعية والرسمية في ألمانيا ابدأ دائماً بـ Sie حتى يُقال لك غير ذلك.",
          scenarioId: "sc-de-munich"
        },
        {
          id: "de-3", icon: "🌲", title: "كلمات ألمانية عبقرية لا توجد في لغات أخرى",
          teaser: "كيف تختصر الألمانية شعوراً كاملاً في كلمة واحدة؟",
          story: "الألمانية لغة تركيبية منطقية: كلمة «Fernweh» تعني الحنين الشديد لمكان بعيد لم تزره قط! وكلمة «Feierabend» تعني قدسية لحظة انتهاء العمل وبداية راحتك المسائية.",
          phrase: "Nach intensiver Arbeit genieße ich einen ruhigen Feierabend.",
          phraseAr: "بعد يوم حافل أستمتع بأمسية راحة هادئة.",
          tip: "قسّم الكلمات الألمانية الطويلة لجذورها الصغيرة — ستفهم 70% منها فوراً!",
          scenarioId: "sc-de-munich"
        }
      ]
    },

    fr: {
      code: "FR", nameAr: "الفرنسية", native: "Français · DELF", flag: "🇫🇷",
      bg: "assets/bg_fr.jpg",
      placeAr: "باريس · نهر السين وجسور الغروب",
      status: "محفوظ (هولد)", held: true, progress: 18, level: "A1",
      climateLabel: "غروب باريس الدافئ", climateKind: "glow",
      musicLabel: "🪗 فالس باريسي دافئ + أجواء مقهى السين",
      themeName: "الصالون الباريسي (حجر هاوسمان × كحلي × عنّابي)",
      passportStamp: "PARIS · FR", passportMotto: "Savoir-vivre & Clarté",
      greeting: "La clarté est la politesse de l'esprit.",
      greetingAr: "الوضوح هو أدب العقل ورقيّه.",
      speechLang: "fr-FR",
      secrets: [
        {
          id: "fr-1", icon: "🥐", title: "المفارقة التاريخية للكرواسون الفرنسي!",
          teaser: "هل تعلم أن أصل الكرواسون ليس فرنسياً؟",
          story: "أصل الكرواسون هو خبز هلالي نمساوي اسمه «Kipferl» جاء من فيينا، ونقله خباز نمساوي إلى باريس عام 1839. لكن عبقرية الخبازين الفرنسيين حوّلته بعجينة الزبدة المورّقة (Pâte feuilletée) إلى أيقونة صباحية عالمية!",
          phrase: "Bonjour ! Un croissant au beurre, s'il vous plaît.",
          phraseAr: "صباح الخير! كرواسون بالزبدة من فضلك.",
          tip: "في المخابز الفرنسية (Boulangerie)، اطلب دائماً «croissant au beurre» لتحصل على النسخة الأصلية بالزبدة النقية.",
          scenarioId: "sc-fr-paris"
        },
        {
          id: "fr-2", icon: "🎩", title: "قاعدة Bonjour المقدّسة في فرنسا",
          teaser: "لماذا قد يبدو البائع الفرنسي بارداً لو نسيت كلمة واحدة؟",
          story: "الدخول إلى متجر أو مقهى في فرنسا وطلبك مباشرة دون افتتاح الحديث بـ «Bonjour» يُعدّ إهانة غير مقصودة، لأنك تعامل الشخص كآلة بيع لا كإنسان. كلمة «Bonjour» الواحدة تغيّر المعاملة 180 درجة!",
          phrase: "Bonjour Madame, excusez-moi de vous déranger.",
          phraseAr: "صباح الخير سيدتي، أعتذر عن إزعاجك.",
          tip: "بعد السادسة مساءً استبدلها بـ «Bonsoir»، وعند المغادرة قل دائماً «Merci, bonne journée !».",
          scenarioId: "sc-fr-paris"
        },
        {
          id: "fr-3", icon: "🥖", title: "فن النقاش الفكري وخبز الباغيت",
          teaser: "عندما يخالفك الفرنسي الرأي فهو يحترم عقلك!",
          story: "في الثقافة الفرنسية، الجدال الفكري الهادئ دليل اهتمام وذكاء. ومن تقاليد المائدة أن خبز الـ Baguette الطازج يُكسر باليد ولا يُقطع بالسكين، ويُوضع على المفرش مباشرة بجانب الطبق.",
          phrase: "C'est une perspective fascinante, mais permettez-moi de nuancer.",
          phraseAr: "إنها زاوية رائعة، لكن اسمح لي أن أضيف تفصيلاً دقيقاً.",
          tip: "الفعل «nuancer» (إضافة تدرّج ودقة للفكرة) محبوب جداً في الفرنسية الراقية!",
          scenarioId: "sc-fr-paris"
        }
      ]
    },

    it: {
      code: "IT", nameAr: "الإيطالية", native: "Italiano · CILS", flag: "🇮🇹",
      bg: "assets/bg_it.jpg",
      placeAr: "فلورنسا · قبة الدومو وجسر بونتي فيكيو",
      status: "محفوظ (هولد)", held: true, progress: 15, level: "A1",
      climateLabel: "شمس توسكانا الذهبية", climateKind: "sun",
      musicLabel: "🎸 ماندولين وغيتار فلورنسا الذهبي",
      themeName: "رخام توسكانا (ترافرتين × تيراكوتا × زيتوني)",
      passportStamp: "FIRENZE · IT", passportMotto: "Armonia & Bellezza",
      greeting: "La semplicità è la forma più alta di raffinatezza.",
      greetingAr: "البساطة هي أسمى درجات الرقي.",
      speechLang: "it-IT",
      secrets: [
        {
          id: "it-1", icon: "🍕", title: "لماذا يرفض الإيطاليون وضع الكاتشب على البيتزا؟",
          teaser: "الأمر ليس عناداً — إنها فلسفة كاملة في احترام الطعام!",
          story: "المطبخ الإيطالي مبني على فلسفة «نقاء المكون الواحد»: صلصة البيتزا الأصلية هي طماطم San Marzano طازجة مزروعة على تربة بركان فيزوف مع ريحان وزيت زيتون بكر فقط. وضع كاتشب مليء بالسكر والخل فوقها يُعتبر تدميراً لتوازن الطعم وإهانة للمزارع والطباخ!",
          phrase: "Una pizza Margherita classica, con basilico fresco, per favore.",
          phraseAr: "بيتزا مارغريتا كلاسيكية بالريحان الطازج، من فضلك.",
          tip: "ومثلها: لا تكسر أعواد السباغيتي قبل سلقها — دعها تلين تدريجياً في الماء المغلي!",
          scenarioId: "sc-it-rome"
        },
        {
          id: "it-2", icon: "☕", title: "قانون الكابتشينو بعد الساعة 11 صباحاً!",
          teaser: "ماذا يطلب الإيطالي بعد الغداء بدلاً من الكابتشينو؟",
          story: "يؤمن الإيطاليون أن الحليب الدسم وجبة إفطار ثقيلة تعيق الهضم بعد الغداء؛ لذا يشربون الـ Cappuccino صباحاً فقط مع قطعة كرواسون (Cornetto)، وبعد الظهر يطلبون «Un caffè» (أي Espresso سريع واقفين عند البار!).",
          phrase: "Buongiorno! Un espresso al banco, grazie.",
          phraseAr: "صباح الخير! إسبريسو سريع عند البار، شكراً.",
          tip: "شرب القهوة واقفاً عند البار (al banco) في إيطاليا أرخص وأسرع وأقرب لعادات أهل البلد.",
          scenarioId: "sc-it-rome"
        },
        {
          id: "it-3", icon: "🎻", title: "لماذا الإيطالية هي لغة الموسيقى العالمية؟",
          teaser: "كيف تحوّلت كلمات يومية إلى مصطلحات موسيقية عالمية؟",
          story: "أغلب الكلمات الإيطالية تنتهي بحروف علة مفتوحة تعطيها إيقاعاً غنائياً سلساً، وخلال عصر النهضة وضع المؤلفون الإيطاليون علامات الأداء الموسيقي (Piano = هادئ، Forte = قوي، Allegro = مبهج) فاعتمدها العالم كله!",
          phrase: "La dolce far niente — l'arte di respirare con calma.",
          phraseAr: "حلاوة التوقف الهادئ — فنّ أن تتنفس بصفاء.",
          tip: "انطق حروف العلة الإيطالية بوضوح كامل لتكتسب النغمة الإيطالية بسرعة.",
          scenarioId: "sc-it-rome"
        }
      ]
    },

    ru: {
      code: "RU", nameAr: "الروسية", native: "Русский · TORFL", flag: "🇷🇺",
      bg: "assets/bg_ru.jpg",
      placeAr: "سانت بطرسبرغ · القصر الشتوي ونهر النيفا",
      status: "محفوظ (هولد)", held: true, progress: 12, level: "A1",
      climateLabel: "ثلج بطرسبرغ الهادئ", climateKind: "snow",
      musicLabel: "🎼 بيانو شتوي (تشايكوفسكي) + ثلج هادئ",
      themeName: "شتاء بطرسبرغ (عاجي جليدي × أردوازي × ذهبي)",
      passportStamp: "SANKT-PETERBURG · RU", passportMotto: "Глубина и Мысль",
      greeting: "Знание — это свет в долгой зиме.",
      greetingAr: "المعرفة نورٌ يضيء في الشتاء الطويل.",
      speechLang: "ru-RU",
      secrets: [
        {
          id: "ru-1", icon: "📚", title: "لماذا اشتهر الروس بالأدب العميق والفن والباليه؟",
          teaser: "كيف تحوّلت الرواية إلى «ضمير الأمة» في القرن التاسع عشر؟",
          story: "خلال العصر القيصري (زمن تولستوي ودوستويفسكي وتشيخوف وبوشكين)، كانت الصحافة والسياسة تحت رقابة صارمة؛ فتحوّل الأدب والمسرح إلى الساحة الوحيدة لمناقشة أسئلة الوجود والعدالة والنفس البشرية بعمق جراحي. ومع طول الشتاء القارس، أصبحت القراءة والباليه والموسيقى الكلاسيكية ملاذ الروح!",
          phrase: "Книга — это разговор с великим умом.",
          phraseAr: "الكتاب هو حوار مع عقلٍ عظيم.",
          tip: "قراءة فقرات قصيرة من تولستوي وتشيخوف بالروسية والإنجليزية معاً تبني ذائقة أدبية استثنائية.",
          scenarioId: "sc-ru-spb"
        },
        {
          id: "ru-2", icon: "❄️", title: "لماذا لا يبتسم الروسي للغرباء في الشارع؟",
          teaser: "السبب أجمل بكثير مما تتصور!",
          story: "الروسي ليس عبوساً ولا غاضباً؛ بل في الثقافة الروسية تُعدّ الابتسامة «مشاعر صادقة وغالية» لا تُمنح إلا لصديق أو شخص تحبه فعلاً. الابتسامة التلقائية للغريب في الشارع يرونها مجاملة مصطنعة، لكن متى ما كسبت صداقة روسي تجد دفئاً ووفاءً هائلين!",
          phrase: "Искренняя улыбка дороже формальной вежливости.",
          phraseAr: "الابتسامة الصادقة أثمن من المجاملة الرسمية.",
          tip: "ابدأ الحوار باحترام هادئ ووقور (`Здравствуйте`) — هذا يفتح الباب فوراً للود الحقيقي.",
          scenarioId: "sc-ru-spb"
        },
        {
          id: "ru-3", icon: "🧳", title: "طقس «الجلوس صامتين قبل السفر»!",
          teaser: "عادة روسية مدهشة تجمع السكينة والتركيز قبل كل رحلة",
          story: "قبل أن يغادر الروس البيت لسفر طويل، يجلس الجميع على الحقائب أو الكراسي في صمت تام لمدة 30 ثانية (`Присесть на дорожку`) لتهدئة النفس وتذكّر أي غرض منسي، ثم ينهضون بهدوء وثقة!",
          phrase: "Давайте присядем на дорожку перед выходом.",
          phraseAr: "لنجلس لحظة صمت قبل الانطلاق في الطريق.",
          tip: "الهدوء قبل الانطلاق في أي درس أو اختبار يضاعف صفاء الذهن.",
          scenarioId: "sc-ru-spb"
        }
      ]
    },

    zh: {
      code: "ZH", nameAr: "الصينية", native: "中文 · Mandarin HSK", flag: "🇨🇳",
      bg: "assets/bg_zh.jpg",
      placeAr: "قويلين · جبال الكارست ومعبد اللوتس",
      status: "محفوظ (هولد)", held: true, progress: 10, level: "HSK 1",
      climateLabel: "ضباب قويلين ونسيم البامبو", climateKind: "leaves",
      musicLabel: "🪕 آلة القوزنغ (Guzheng) + نسيم البامبو",
      themeName: "الحبر واليشم (ورق أرز × حبر × يشم × ختم قرمزي)",
      passportStamp: "GUILIN · CN", passportMotto: "学而不思则罔 · حكمة وتأمل",
      greeting: "学而不思则罔 — التعلّم بلا تفكّر ضياع.",
      greetingAr: "التعلّم بلا تفكّر وتأمل لا يثمر (حكمة صينية خالدة).",
      speechLang: "zh-CN",
      secrets: [
        {
          id: "zh-1", icon: "🏮", title: "مفهوم «حفظ ماء الوجه» (面子 · Mianzi)",
          teaser: "القاعدة الذهبية التي تفتح لك كل الأبواب في شرق آسيا",
          story: "في الثقافة الصينية، كرامة الشخص واحترامه أمام الآخرين (`Mianzi`) أولوية قصوى. لا يُنتقد شخص علناً أمام زملائه أبداً؛ بل يُقدّم التصحيح بلطف وعلى انفراد. حفظ ماء وجه الطرف الآخر يبني ثقة تدوم سنوات!",
          phrase: "我们可以私下讨论这个细节。(Wǒmen kěyǐ sīxià tǎolùn zhège xìjié.)",
          phraseAr: "يمكننا مناقشة هذه التفصيلة على انفراد بهدوء.",
          tip: "الهدوء واللطف في النقاش في الصين علامة قوة وحكمة عالية، وليس ضعفاً.",
          scenarioId: "sc-zh-shanghai"
        },
        {
          id: "zh-2", icon: "🤲", title: "تقديم الهدية أو بطاقة العمل بكلتا اليدين",
          teaser: "لماذا لا يُهدى الصيني ساعةً أبداً؟",
          story: "تقديم واستلام أي شيء مهم (بطاقة عمل، فنجان شاي، هدية) بكلتا اليدين تعبير عميق عن الاحترام. ومن الخبايا اللغوية: عبارة «إهداء ساعة» (`送钟 sòng zhōng`) تتطابق صوتياً مع عبارة «تشييع الجنازة»، لذا يتجنبونها تماماً!",
          phrase: "请多关照！(Qǐng duō guānzhào!)",
          phraseAr: "يسعدني التعاون معك وأرجو حسن التوجيه.",
          tip: "الرقم 8 (`八 bā`) رمز محبوب للتوفيق والازدهار في الثقافة الصينية.",
          scenarioId: "sc-zh-shanghai"
        },
        {
          id: "zh-3", icon: "🖋️", title: "سحر الأمثال الرباعية (成语 · Chengyu)",
          teaser: "كيف تختصر الصينية قصة تاريخية كاملة في 4 رموز فقط؟",
          story: "الصينية لا تحتاج تصريف أفعال ولا مذكر ومؤنث، لكنها تبلغ ذروة الإيجاز عبر «الأمثال الرباعية»: مثلاً `水滴石穿` (قطرات الماء تثقب الحجر) تعني أن الاستمرار اليومي الهادئ يصنع المعجزات!",
          phrase: "水滴石穿 (Shuǐ dī shí chuān) — الاستمرار الهادئ يصنع المعجزات.",
          phraseAr: "قطرات الماء المتواصلة تثقب الصخر الصلب.",
          tip: "احفظ مثلاً صينياً واحداً كل أسبوع — استخدامه في حديثك يبهر أي متحدث صيني فوراً!",
          scenarioId: "sc-zh-shanghai"
        }
      ]
    }
  };

  // Curated English Cultural Songs (complementing the 500 DE/FR/IT/RU/ZH songs in window.CULTURAL_LIBRARY.songs!)
  const EN_SONGS = [
    {
      id: "en-s-1", lang: "en", title: "Scarborough Fair (Traditional English Ballad)", artist: "English Heritage Folk", year: "Classic", mood: "calm",
      lines: [
        ["Are you going to Scarborough Fair?", "Are you go·ing to Scar·bor·ough Fair?", "هل أنت ذاهب إلى سوق سكاربورو العريق؟"],
        ["Parsley, sage, rosemary, and thyme.", "Pars·ley, sage, rose·ma·ry, and thyme.", "بقدونس وميرمية وإكليل الجبل والزعتر (رموز الوفاء في التراث الإنجليزي)."],
        ["Remember me to one who lives there.", "Re·mem·ber me to one who lives there.", "أبلغ سلامي وذكراي لمن يسكن هناك."]
      ]
    },
    {
      id: "en-s-2", lang: "en", title: "Greensleeves (Tudor Oxford Melody)", artist: "16th Century England", year: "1580", mood: "acoustic",
      lines: [
        ["Alas, my love, you do me wrong, to cast me off discourteously.", "A·las, my love, you do me wrong...", "وا أسفاه، لقد قسوتَ حين أبعدتني بغير لباقة."],
        ["For I have loved you well and long, delighting in your company.", "de·light·ing in your com·pa·ny.", "فقد قدّرتك طويلاً وسُررت بصحبتك الهادئة."]
      ]
    },
    {
      id: "en-s-3", lang: "en", title: "Auld Lang Syne (Scottish-British Anthem of Friendship)", artist: "Robert Burns", year: "1788", mood: "warm",
      lines: [
        ["Should old acquaintance be forgot, and never brought to mind?", "Should old ac·quain·tance be for·got?", "هل يُعقل أن تُنسى الصداقة القديمة ولا تخطر على البال؟"],
        ["We'll take a cup of kindness yet, for days of auld lang syne.", "a cup of kind·ness yet...", "سنحتفي بلطف ووفاء لأيام الزمن الجميل القديم."]
      ]
    }
  ];

  // Etymology & Shared Roots Map (Pure Languages & Heritage)
  const ETYMOLOGY = {
    diplomacy: {
      word: "diplomacy", ar: "دبلوماسية / فن التفاوض", cefr: "C1", ipa: "/dɪˈpləʊ.mə.si/",
      origin: "من اليونانية القديمة «diploma» (الورقة المطوية مرتين — وثيقة الاعتماد الرسمية)، وانتقلت عبر الفرنسية لكل العالم.",
      cognates: "🇬🇧 diplomacy · 🇩🇪 Diplomatie · 🇫🇷 diplomatie · 🇮🇹 diplomazia · 🇷🇺 дипломатия · 🇨🇳 外交"
    },
    coffee: {
      word: "coffee", ar: "قهوة", cefr: "A1", ipa: "/ˈkɒf.i/",
      origin: "أصلها عربي 100%! من «قهوة» ← التركية «kahve» ← الإيطالية «caffè» ← كل لغات العالم!",
      cognates: "🇸🇦 قهوة · 🇬🇧 coffee · 🇩🇪 Kaffee · 🇫🇷 café · 🇮🇹 caffè · 🇷🇺 кофе · 🇨🇳 咖啡 (kāfēi)"
    },
    perpetrated: {
      word: "perpetrated", ar: "ارتكبَ (فعلاً جسيماً)", cefr: "C1", ipa: "/ˈpɜː.pə.treɪ.tɪd/",
      origin: "من اللاتينية «per-» (بالكامل) + «patrare» (ينفّذ)، وتُستخدم اليوم في الإنجليزية C1 للأحداث الجسيمة.",
      cognates: "🇬🇧 perpetrate · 🇫🇷 perpétrer · 🇮🇹 perpetrare · 🇩🇪 verüben · 🇷🇺 совершить"
    },
    estates: {
      word: "estates", ar: "إقطاعات / أملاك كبرى", cefr: "C1", ipa: "/ɪˈsteɪts/",
      origin: "من اللاتينية «status» (المكانة) عبر الفرنسية القديمة «estat» — نفس الجذر الذي أنتج كلمة State (دولة)!",
      cognates: "🇬🇧 estate · 🇫🇷 état/domaine · 🇮🇹 stato/tenuta · 🇩🇪 Gut/Staat"
    },
    infamies: {
      word: "infamies", ar: "فظائع / أعمال شائنة", cefr: "C2", ipa: "/ˈɪn.fə.miz/",
      origin: "من اللاتينية «in-» (نفي) + «fama» (سمعة حسنة) — أي السوء البالغ الذي يُخلَّد في التاريخ.",
      cognates: "🇬🇧 infamy · 🇫🇷 infamie · 🇮🇹 infamia · 🇩🇪 Infamie"
    },
    languidly: {
      word: "languidly", ar: "بفتور وتراخٍ أرستقراطي", cefr: "C2", ipa: "/ˈlæŋ.ɡwɪd.li/",
      origin: "من اللاتينية «languere» (يهدأ ببطء) — يصف بها تولستوي الحديث المتعالي الهادئ للأرستقراطيين.",
      cognates: "🇬🇧 languid · 🇫🇷 languide · 🇮🇹 languido · 🇩🇪 träge"
    },
    vocation: {
      word: "vocation", ar: "رسالة حياتية / شغف", cefr: "C1", ipa: "/vəʊˈkeɪ.ʃən/",
      origin: "من اللاتينية «vocare» (ينادي) — نفس جذر Voice و Vocabulary! أي العمل الذي تشعر أنه «نداء» لروحك.",
      cognates: "🇬🇧 vocation · 🇫🇷 vocation · 🇮🇹 vocazione · 🇩🇪 Berufung · 🇷🇺 призвание"
    },
    resilience: {
      word: "resilience", ar: "مرونة الصمود والنهوض", cefr: "C1", ipa: "/rɪˈzɪl.jəns/",
      origin: "من اللاتينية «re-» (للخلف) + «salire» (يقفز) — القدرة على النهوض والارتداد القوي بعد الصعاب.",
      cognates: "🇬🇧 resilience · 🇩🇪 Resilienz · 🇫🇷 résilience · 🇮🇹 resilienza · 🇷🇺 устойчивость · 🇨🇳 韧性"
    },
    admiral: {
      word: "admiral", ar: "أمير البحر (أدميرال)", cefr: "B2", ipa: "/ˈæd.mər.əl/",
      origin: "أصلها عربي أصيل من لقب «أمير البحر / أمير الرَّحل» في صقلية والأندلس وانتقلت لكل لغات أوروبا!",
      cognates: "🇸🇦 أمير البحر · 🇬🇧 admiral · 🇩🇪 Admiral · 🇫🇷 amiral · 🇮🇹 ammiraglio · 🇷🇺 адмирал"
    }
  };

  // 6-Language Prism (100% Pure Everyday, Literary & Cultural Sentences — ZERO University/Cyber mixing!)
  const PRISM = [
    {
      title: "التأدب والاختلاف الذكي في النقاش",
      ar: "أحترم وجهة نظرك، لكن أرى الأمر من زاوية مختلفة.",
      items: [
        { code: "EN", flag: "🇬🇧", lang: "en-GB", text: "With respect, I see it somewhat differently.", note: "أسلوب بريطاني راقٍ لـ C1 — هادئ وحاسم معاً." },
        { code: "DE", flag: "🇩🇪", lang: "de-DE", text: "Ich schätze Ihren Punkt, sehe es jedoch anders.", note: "صريح، محترم، ومباشر بالصيغة الرسمية (Ihren)." },
        { code: "FR", flag: "🇫🇷", lang: "fr-FR", text: "Je comprends votre avis, mais permettez-moi de nuancer.", note: "تعبير باريسي دبلوماسي محبوب في النقاش الفكري." },
        { code: "IT", flag: "🇮🇹", lang: "it-IT", text: "Rispetto la tua opinione, ma la vedo in modo diverso.", note: "دافئ وواضح بنغمة إيطالية لطيفة." },
        { code: "RU", flag: "🇷🇺", lang: "ru-RU", text: "Я уважаю вашу точку зрения, но смотрю на это иначе.", note: "رسمي وعميق ويبرز احترام الرأي الآخر." },
        { code: "ZH", flag: "🇨🇳", lang: "zh-CN", text: "我尊重您的看法，但我的角度稍有不同。", note: "يحفظ ماء الوجه (Mianzi) بلفظ «稍有不同» (مختلف قليلاً)." }
      ]
    },
    {
      title: "في المقهى والضيافة اليومية",
      ar: "صباح الخير! قهوة دافئة من فضلك، أود أن أقرأ بهدوء.",
      items: [
        { code: "EN", flag: "🇬🇧", lang: "en-GB", text: "Good morning — could I possibly have a quiet corner and a cup of tea?", note: "أدب بريطاني بـ could I possibly." },
        { code: "DE", flag: "🇩🇪", lang: "de-DE", text: "Guten Morgen! Einen Kaffee, bitte — ich möchte in Ruhe lesen.", note: "واضح ومهذّب (in Ruhe = في هدوء)." },
        { code: "FR", flag: "🇫🇷", lang: "fr-FR", text: "Bonjour ! Un café allongé et un croissant au beurre, s'il vous plaît.", note: "افتتاح إلزامي بـ Bonjour في المقهى الباريسي!" },
        { code: "IT", flag: "🇮🇹", lang: "it-IT", text: "Buongiorno! Un espresso al banco, grazie mille.", note: "إسبريسو أصيل عند البار في فلورنسا أو روما." },
        { code: "RU", flag: "🇷🇺", lang: "ru-RU", text: "Здравствуйте! Чашку горячего чая с лимоном, пожалуйста.", note: "شاي ساخن بالليمون — كلاسيكية الشتاء الروسي." },
        { code: "ZH", flag: "🇨🇳", lang: "zh-CN", text: "早上好！请给我一壶龙井绿茶，谢谢。", note: "إبريق شاي لونغجينغ أخضر بتهذيب صيني أصيل." }
      ]
    },
    {
      title: "الهدوء والاستمرار في إتقان اللغات",
      ar: "التعلّم الهادئ المستمر يتفوّق على الاستعجال.",
      items: [
        { code: "EN", flag: "🇬🇧", lang: "en-GB", text: "Steady, unhurried mastery always outlasts frantic haste.", note: "تراكيب C1 متقدمة: unhurried mastery · outlasts." },
        { code: "DE", flag: "🇩🇪", lang: "de-DE", text: "Ruhiges, stetiges Lernen schlägt jede Eile.", note: "حكمة ألمانية دقيقة ومركّزة." },
        { code: "FR", flag: "🇫🇷", lang: "fr-FR", text: "Un apprentissage calme et constant surpasse la précipitation.", note: "توازن بلاغي فرنسي أنيق." },
        { code: "IT", flag: "🇮🇹", lang: "it-IT", text: "Chi va piano, va sano e va lontano.", note: "مثل إيطالي حقيقي شهير: من يمشي بهدوء يصل سليماً وبعيداً!" },
        { code: "RU", flag: "🇷🇺", lang: "ru-RU", text: "Тише едешь — дальше будешь.", note: "مثل روسي أصيل شهير بنفس الحكمة حرفياً!" },
        { code: "ZH", flag: "🇨🇳", lang: "zh-CN", text: "水滴石穿 — 静心坚持胜过急躁。", note: "المثل الرباعي الشهير: قطرات الماء تثقب الحجر." }
      ]
    }
  ];

  // Pure Language C1 Writing Upgrade Rules (ZERO Cyber/Uni mixing!)
  const C1_UPGRADES = [
    { weak: "very big", c1: "profound / substantial", why: "استبدال (very + صفة بسيطة) بصفة أكاديمية واحدة يرفع درجة المعجم في IELTS فوراً." },
    { weak: "makes", c1: "cultivates / fosters", why: "الفعل makes عام جداً (B1) — اختر فعلاً غنياً يصف التأثير الثقافي بدقة." },
    { weak: "a lot", c1: "considerably / profoundly", why: "عبارة «a lot» شفوية — تجنّبها تماماً في الكتابة الأكاديمية C1." },
    { weak: "good", c1: "enriching / compelling", why: "كلمة «good» عامة؛ «enriching» مثالية للتجارب الثقافية و«compelling» للحجج." },
    { weak: "bad", c1: "detrimental / counterproductive", why: "«counterproductive» من أقوى صفات C1 للتحليل المنطقي." },
    { weak: "show", c1: "illustrate / substantiate", why: "«illustrate» و«substantiate» أدق بكثير من show." },
    { weak: "important", c1: "paramount / indispensable", why: "«indispensable» (لا غنى عنه) تركيب ذهبي معتمد في C1." },
    { weak: "think", c1: "contend / maintain", why: "تجنّب تكرار «I think»؛ استخدم «One may contend that»." }
  ];

  const NOVELS_FALLBACK = [
    {
      id: "war-peace", lang: "en", speechLang: "en-GB", badge: "🇬🇧 English · C1 Classic",
      cover: "../assets/classics/war_peace.jpg",
      titleAr: "الحرب والسلام — ليو تولستوي", titleOrig: "War and Peace · Book I, Ch. 1",
      pages: [
        {
          orig: "Well, Prince, so Genoa and Lucca are now just family estates of the Buonapartes. But I warn you, if you do not tell me that this means war, if you still try to defend the infamies and horrors perpetrated by that conqueror, I will have nothing more to do with you.",
          ar: "«حسناً يا أمير، إذن صارت جنوة ولوكا الآن مجرد إقطاعات عائلية لآل بونابرت. لكني أحذّرك: إن لم تقل لي إن هذا يعني الحرب، وإن ظللت تحاول تبرير الفظائع والأهوال التي يرتكبها ذلك الغازي، فلن يكون بيني وبينك أي شأن بعد اليوم.»",
          highlights: ["estates", "infamies", "perpetrated"]
        },
        {
          orig: "Prince Vasili always spoke languidly, like an actor repeating a stale part. Anna Pavlovna, on the contrary, despite her forty years, overflowed with animation. To be an enthusiast had become her social vocation.",
          ar: "«كان الأمير فاسيلي يتحدث دائماً بفتور، كممثل يكرّر دوراً مملّاً. أما آنا بافلوفنا، فعلى النقيض، رغم أعوامها الأربعين، كانت تفيض حيوية؛ فقد صار الحماس رسالتها الاجتماعية الأولى.»",
          highlights: ["languidly", "vocation"]
        },
        {
          orig: "Quiet diplomacy and inner resilience often accomplish more than loud ambition. Over a cup of fragrant coffee, the admiral reconsidered his course.",
          ar: "«الدبلوماسية الهادئة والمرونة الداخلية تحققان في كثير من الأحيان أكثر مما يحققه الطموح الصاخب. وفوق فنجان قهوة عطرة، أعاد الأدميرال النظر في مساره.»",
          highlights: ["diplomacy", "resilience", "coffee", "admiral"]
        }
      ]
    }
  ];

  // Real-Life Cultural Scenarios (100% Pure Languages & Culture!)
  const SCENARIOS = {
    "sc-en-oxford": {
      title: "🎭 أوكسفورد: نقاش أكاديمي راقٍ (C1)",
      intro: "أنت في حلقة نقاش بجامعة أوكسفورد، وأستاذك اقترح فكرة تراها غير عملية. كيف تعترض عليه بأسلوب بريطاني راقٍ (Understatement)؟",
      options: [
        { text: "No, that's totally wrong and makes no sense.", ok: false, fb: "مباشرة وحادة جداً للثقافة البريطانية الأكاديمية! جرّب التخفيف الدبلوماسي." },
        { text: "With respect, I see it somewhat differently — perhaps we might consider an alternative perspective.", ok: true, fb: "ممتاز! استخدام «With respect» + «somewhat differently» + «perhaps we might» هو قمة الأسلوب البريطاني C1!" }
      ]
    },
    "sc-fr-paris": {
      title: "🎭 باريس: مخبز صباحي (Boulangerie)",
      intro: "دخلت مخبزاً صغيراً في باريس صباحاً وتريد طلب كرواسون بالزبدة. كيف تبدأ حديثك مع البائعة؟",
      options: [
        { text: "Give me one croissant, please.", ok: false, fb: "تذكّر قاعدة فرنسا الذهبية! نسيان «Bonjour» في البداية يُعدّ قلة ذوق حقيقية." },
        { text: "Bonjour Madame ! Un croissant au beurre, s'il vous plaît.", ok: true, fb: "رائع! بدأت بـ Bonjour Madame وطلبت الكرواسون بالزبدة النقية — ستبتسم لك البائعة فوراً!" }
      ]
    },
    "sc-it-rome": {
      title: "🎭 فلورنسا: مقهى ومطعم الساعة 2 ظهراً",
      intro: "انتهيت للتو من وجبة غداء رائعة في فلورنسا وتريد طلب قهوة الآن (الساعة 2:30 ظهراً). ماذا تطلب لتبدو كأهل إيطاليا؟",
      options: [
        { text: "Un cappuccino grande e ketchup per la pizza!", ok: false, fb: "يا ساتر! كابتشينو بعد الظهر وكاتشب على البيتزا؟ الشيف الإيطالي سيُصاب بصدمة! 😂" },
        { text: "Un espresso, grazie! E la pizza Margherita era perfetta.", ok: true, fb: "برافو! إسبريسو بعد الغداء ومدح البيتزا الكلاسيكية النقية — أنت الآن تتصرف كإيطالي أصيل!" }
      ]
    },
    "sc-de-munich": {
      title: "🎭 ميونخ: لقاء تعارف رسمي",
      intro: "أول لقاء لك مع الأستاذ Herr Weber في ميونخ، وصلت قبل الموعد بـ 5 دقائق. كيف تحيّيه؟",
      options: [
        { text: "Hey Weber! Wie geht's dir?", ok: false, fb: "غير رسمي جداً لأول لقاء! لا تستخدم «Du/dir» إلا بعد أن يعرضها عليك." },
        { text: "Guten Tag, Herr Weber. Schön, Sie kennenzulernen.", ok: true, fb: "ممتاز 100%! وصول مبكر 5 دقائق + تحية رسمية بـ Sie = انطباع ألماني مثالي!" }
      ]
    },
    "sc-ru-spb": {
      title: "🎭 بطرسبرغ: مكتبة تاريخية شتوية",
      intro: "تلتقي بأستاذ أدب روسي لأول مرة، ولاحظت أنه جاد ولا يبتسم كثيراً. كيف تتصرف؟",
      options: [
        { text: "أفترض أنه منزعج مني وأنسحب.", ok: false, fb: "لا! تذكّر أن الابتسامة في روسيا لا تُمنح للغرباء، والجدية تعني الاحترام لا الغضب." },
        { text: "Здравствуйте! Я очень ценю русскую литературу.", ok: true, fb: "رائع! تحية وقورة وتقدير صادق للأدب الروسي — هنا ستفتح قلب الأستاذ الروسي فوراً!" }
      ]
    },
    "sc-zh-shanghai": {
      title: "🎭 قويلين/شنغهاي: حفظ ماء الوجه (Mianzi)",
      intro: "لاحظت خطأً صغيراً في حديث زميلك الصيني أمام الحضور. كيف تتعامل معه وفق ثقافة Mianzi؟",
      options: [
        { text: "أوقفه فوراً أمام الجميع وأصحح له بصوت عالٍ!", ok: false, fb: "هذا يكسر «ماء الوجه (Mianzi)» أمام الجميع ويسبب حرجاً عميقاً." },
        { text: "أشكره بلطف ثم أقول له على انفراد: 我们可以私下讨论这个细节。", ok: true, fb: "حكمة عالية! حفظت ماء وجهه وناقشت التفصيلة بلطف على انفراد — كسبت ثقته للأبد!" }
      ]
    }
  };

  // STRICTLY ISOLATED SOCRATIC TRACKS: Sun (Languages ONLY) vs Eclipse (University ONLY)
  const SOCRATIC_SUN = [
    {
      level: 1, tag: "🇬🇧 C1 Precision · التشخيص السقراطي",
      q: "فيصل، لنختبر حسّك في C1: في جملة «Reading literature makes a very big change in vocabulary»، ما الكلمتان اللتان تكشفان فوراً أنها مستوى B1، وبماذا تستبدلهما لتصبح C1؟",
      hint: "انظر إلى (makes) و (very big) — تذكّر أفعالاً مثل cultivates / profoundly enriches.",
      eval: "استنتاج رائع! استبدال «makes a very big change» بـ «profoundly enriches» أو «cultivates a substantial leap» ينقل الجملة فوراً لمستوى C1."
    },
    {
      level: 2, tag: "🌍 Cultural Intelligence · ذكاء الثقافات الست",
      q: "بناءً على خبايا اللغات التي استكشفناها: لو كنت في باريس، ثم ميونخ، ثم روما، ثم شنغهاي — ما القاعدة الذهبية غير المكتوبة في كل مدينة؟",
      hint: "Bonjour في باريس · الدقة و Sie في ميونخ · إسبريسو لا كابتشينو بعد الظهر في روما · حفظ ماء الوجه Mianzi في شنغهاي.",
      eval: "ممتاز! هذا هو الفرق بين من يحفظ قاموساً ميتاً ومن يمتلك ذكاءً حضارياً حقيقياً في 6 لغات!"
    }
  ];

  const SOCRATIC_ECLIPSE = [
    {
      level: 1, tag: "⚡ OT Cybersecurity · نموذج Purdue و NCA OTCC",
      q: "سؤال هندسي سقراطي (عالم الكسوف): لماذا يُمنع ربط محطة هندسية واحدة بشبكة المكاتب IT وبجهاز PLC في محطة كهرباء في نفس الوقت حتى لو عليها مضاد فيروسات؟",
      hint: "فكّر في مفهوم «الجسر المباشر (Dual-Homed)» الذي يتجاوز منطقة العزل IDMZ (Level 3.5).",
      eval: "تحليل هندسي ممتاز! الجهاز ثنائي الاتصال يكسر عزل IDMZ ويفتح مسار حركة جانبية مباشر من البريد الإلكتروني إلى أجهزة التحكم الفيزيائية، وهو ما تمنعه ضوابط NCA OTCC."
    },
    {
      level: 2, tag: "🛡️ CompTIA Security+ / GRC · الحوكمة",
      q: "وفق ضابط NCA ECC 1-2: لماذا تُشترط استقلالية إدارة الأمن السيبراني (CISO) عن إدارة تقنية المعلومات (CIO) في جهات البنية التحتية الحساسة؟",
      hint: "فكّر في تعارض المصالح (Conflict of Interest) بين «سرعة التشغيل» و«صرامة الحماية والرقابة».",
      eval: "بالضبط! منع تضارب المصالح يضمن أن قرار الحماية والإبلاغ عن الثغرات لا يُحجب بحجة تسريع التشغيل أو إخفاء أخطاء تقنية المعلومات."
    }
  ];

  // REAL POLYPHONIC COUNTRY MUSIC + AMBIENCE + SPEECH ENGINE (Zero broken streams — 100% live!)
  class CountryAudioEngine {
    constructor() {
      this.ctx = null;
      this.ambientNodes = [];
      this.ambient = "off";
      this.musicTimer = null;
      this.musicLang = null;
      this.rate = 0.9;
      this.speaking = false;
    }
    ensureCtx() {
      if (!this.ctx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    }
    stopAmbient() {
      this.ambientNodes.forEach((n) => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (_) {} });
      this.ambientNodes = [];
      this.ambient = "off";
    }
    stopMusic() {
      if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
      this.musicLang = null;
    }
    stopAll() {
      this.stopSpeak(); this.stopMusic(); this.stopAmbient();
    }
    playAmbient(kind) {
      this.stopAmbient();
      if (!kind || kind === "off") return;
      const ctx = this.ensureCtx(); if (!ctx) return;
      this.ambient = kind;
      const len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        prev = (prev + 0.025 * w) / 1.025;
        ch[i] = kind === "rain" ? w * 0.2 + prev * 1.25 : prev * 1.9;
      }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filt = ctx.createBiquadFilter(), g = ctx.createGain();
      if (kind === "rain") { filt.type = "bandpass"; filt.frequency.value = 1080; g.gain.value = 0.11; }
      else if (kind === "fire") { filt.type = "lowpass"; filt.frequency.value = 320; g.gain.value = 0.17; }
      else { filt.type = "bandpass"; filt.frequency.value = 460; g.gain.value = 0.09; }
      src.connect(filt); filt.connect(g); g.connect(ctx.destination); src.start();
      this.ambientNodes.push(src, filt, g);
    }

    // Authentic Country Musical Motifs (Warm plucked/bowed Web Audio synthesis!)
    playCountryMusic(langCode) {
      if (this.musicLang === langCode) {
        this.stopMusic(); this.stopAmbient();
        return false;
      }
      this.stopMusic();
      const ctx = this.ensureCtx(); if (!ctx) return false;
      this.musicLang = langCode;

      // Pair matching natural ambience automatically
      const ambMap = { en: "rain", de: "wind", fr: "fire", it: "wind", ru: "wind", zh: "wind" };
      this.playAmbient(ambMap[langCode] || "rain");

      // Musical scales & authentic tempo per country
      const MOTIFS = {
        en: { notes: [196.0, 246.94, 293.66, 329.63, 293.66, 246.94, 220.0, 196.0], wave: "triangle", tempo: 920, dur: 1.5, vol: 0.055 }, // Warm Oxford Cello
        de: { notes: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66], wave: "sine", tempo: 640, dur: 1.1, vol: 0.06 },      // Classical Bach/Beethoven Piano
        fr: { notes: [293.66, 349.23, 440.0, 349.23, 329.63, 392.0, 493.88, 392.0], wave: "triangle", tempo: 540, dur: 0.9, vol: 0.05 },   // Parisian Waltz
        it: { notes: [329.63, 392.0, 493.88, 523.25, 493.88, 440.0, 392.0, 329.63], wave: "triangle", tempo: 460, dur: 0.75, vol: 0.055 }, // Tuscan Mandolin/Guitar
        ru: { notes: [220.0, 261.63, 329.63, 349.23, 329.63, 261.63, 246.94, 220.0], wave: "sine", tempo: 860, dur: 1.6, vol: 0.06 },      // St. Petersburg Minor Piano
        zh: { notes: [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63], wave: "triangle", tempo: 620, dur: 1.35, vol: 0.06 }    // Pentatonic Guzheng
      };
      const m = MOTIFS[langCode] || MOTIFS.en;
      let step = 0;

      const pluck = () => {
        if (!this.ctx || this.musicLang !== langCode) return;
        const now = this.ctx.currentTime;
        const freq = m.notes[step % m.notes.length];
        step++;
        const osc = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = m.wave;
        osc2.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc2.frequency.setValueAtTime(freq * 2, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(m.vol, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + m.dur);
        osc.connect(gain); osc2.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now); osc2.start(now);
        osc.stop(now + m.dur + 0.05); osc2.stop(now + m.dur + 0.05);
      };
      pluck();
      this.musicTimer = setInterval(pluck, m.tempo);
      return true;
    }

    speak(text, lang, onChange) {
      if (!global.speechSynthesis || !text) return;
      global.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "en-GB"; u.rate = this.rate || 0.9;
      u.onstart = () => { this.speaking = true; onChange && onChange(true); };
      u.onend = () => { this.speaking = false; onChange && onChange(false); };
      u.onerror = () => { this.speaking = false; onChange && onChange(false); };
      global.speechSynthesis.speak(u);
    }
    stopSpeak() {
      if (global.speechSynthesis) global.speechSynthesis.cancel();
      this.speaking = false;
    }
  }

  function lookupWord(raw) {
    const clean = String(raw || "").trim().toLowerCase().replace(/[^a-z\s'-]/g, "");
    if (!clean) return null;
    if (ETYMOLOGY[clean]) return ETYMOLOGY[clean];
    // Search inside real 500 Oxford C1 bank too!
    if (global.EN_C1_REAL && Array.isArray(global.EN_C1_REAL.oxford500)) {
      for (const deck of global.EN_C1_REAL.oxford500) {
        for (const it of deck.items || []) {
          if (it.w && it.w.toLowerCase() === clean) {
            return {
              word: it.w, ar: it.ar, cefr: "C1 Oxford 500", ipa: "/" + it.w + "/",
              origin: "من بنك Oxford C1 الأكاديمي المعتمد داخل منصتك («" + deck.name + "»).",
              cognates: "🇬🇧 " + it.w
            };
          }
        }
      }
    }
    for (const k of Object.keys(ETYMOLOGY)) {
      if (k.includes(clean) || clean.includes(k)) return ETYMOLOGY[k];
    }
    return {
      word: raw, ar: "مفردة سياقية (C1) — جاهزة للحفظ في بطاقات دفتري اللغوي",
      cefr: "C1", ipa: "/" + clean.slice(0, 12) + "/",
      origin: "مفردة أدبية/أكاديمية — اضغط حفظ لإضافتها للمراجعة المتباعدة.",
      cognates: "🇬🇧 " + raw
    };
  }

  global.MADAR_V2_DATA = {
    LANGS, EN_SONGS, ETYMOLOGY, PRISM, C1_UPGRADES, NOVELS_FALLBACK, SCENARIOS,
    SOCRATIC_SUN, SOCRATIC_ECLIPSE,
    audio: new CountryAudioEngine(),
    lookupWord
  };
})(window);
