/* MADAR 2.0 — Calm Academic OS: Complete Multilingual, Cultural, Etymology, C1 & University Data Engine */
(function (global) {
  "use strict";

  const LANGS = {
    en: {
      code: "EN", nameAr: "الإنجليزية", native: "English · C1 Mastery", flag: "🇬🇧",
      status: "التركيز الأساسي", held: false, progress: 68, level: "B1+ → C1",
      climateLabel: "مطر أوكسفورد الهادئ", climateKind: "rain",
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
          story: "الحديث عن الطقس (Small Talk) في بريطانيا ليس تبادل معلومات بل «إشارة سلام اجتماعية» لاختبار مزاج الطرف الآخر وفتح الحوار بلطف دون اقتحام خصوصيته. الرد الصحيح هو الموافقة الودودة حتى لو كان الجو جميلاً!",
          phrase: "Bit brisk out today, isn't it?",
          phraseAr: "الجو منعش وبارد قليلاً اليوم، أليس كذلك؟",
          tip: "القاعدة الاجتماعية: لا تشتكِ بجدية حادة ولا ترفض الملاحظة — شارك الإيقاع بلطف.",
          scenarioId: "sc-en-oxford"
        },
        {
          id: "en-3", icon: "⚖️", title: "الاقتصاد في الكلمات هو علامة C1 الحقيقية",
          teaser: "لماذا يتجنب الأكاديميون الجمل المطوّلة المليئة بـ very و really؟",
          story: "الفرق بين متحدث B2 ومتحدث C1 ليس حفظ كلمات نادرة غريبة، بل اختيار فعل واحد دقيق يغني عن 5 كلمات: بدلاً من «make the problem less bad» تقول «mitigate the risk».",
          phrase: "Proactive segmentation substantially mitigates systemic risk.",
          phraseAr: "العزل الاستباقي يقلّل المخاطر النظامية بشكل ملموس.",
          tip: "استبدل (very + صفة) بصفة قوية واحدة: very big → substantial، very clear → unmistakable.",
          scenarioId: "sc-en-oxford"
        }
      ],
      domainBridge: [
        { term: "Defense-in-Depth", ar: "الدفاع المتعدد الطبقات", note: "مصطلح معياري في ضوابط NCA OTCC وتقارير أمن الطاقة.", ex: "Defense-in-depth ensures no single failure compromises grid telemetry." },
        { term: "Substantiate", ar: "يُثبت بالأدلة القاطعة", note: "من أقوى أفعال C1 الأكاديمية في الأبحاث والتقارير.", ex: "Empirical benchmarks substantiate the zero-trust architecture." },
        { term: "Operational Resilience", ar: "المرونة التشغيلية للاستمرارية", note: "الهدف الأعلى في البنية التحتية الحساسة (CNI).", ex: "Substation upgrades prioritize operational resilience over raw throughput." }
      ]
    },

    de: {
      code: "DE", nameAr: "الألمانية", native: "Deutsch · Goethe", flag: "🇩🇪",
      status: "محفوظ (هولد)", held: true, progress: 24, level: "A1 → A2",
      climateLabel: "ضباب غابات بافاريا", climateKind: "mist",
      themeName: "باوهاوس الهندسي (حجري دافئ × صنوبر × كهرماني)",
      passportStamp: "MÜNCHEN · DE", passportMotto: "Ordnung & Präzision",
      greeting: "Ordnung schafft Klarheit im Denken.",
      greetingAr: "النظام يصنع الوضوح في التفكير.",
      speechLang: "de-DE",
      secrets: [
        {
          id: "de-1", icon: "⏱️", title: "قدسية المواعيد (Pünktlichkeit)",
          teaser: "لماذا يعني الوصول في الموعد تماماً أنك «كِدت تتأخر»؟",
          story: "في ألمانيا، المثل الشعبي يقول: «خمس دقائق قبل الموعد هي دقة الألماني الحقيقية». التأخر بلا اعتذار مسبق يُقرأ كعدم تقدير لوقت الآخرين، سواء في اجتماع هندسي في ميونخ أو موعد قهوة مع صديق.",
          phrase: "Fünf Minuten vor der Zeit ist des Deutschen Pünktlichkeit.",
          phraseAr: "الوصول قبل الموعد بخمس دقائق هو دقة الألماني.",
          tip: "إن تأخرت ولو 5 دقائق، أرسل رسالة قصيرة مسبقاً مع الوقت الدقيق لوصولك.",
          scenarioId: "sc-de-munich"
        },
        {
          id: "de-2", icon: "🤝", title: "الحدّ الصارم بين Sie و Du",
          teaser: "خطأ صغير قد يربك زميلك الألماني في العمل!",
          story: "تستخدم «Sie» مع كل غريب أو أستاذ أو زميل عمل رسمي، ولا تنتقل إلى «Du» إلا عندما يعرضها عليك الطرف الأكبر سناً أو الأعلى منصباً بعبارة «Wollen wir uns duzen؟».",
          phrase: "Guten Tag, Herr Weber. Darf ich Ihnen eine Frage stellen?",
          phraseAr: "طاب يومك سيد فيبر. هل تسمح لي أن أطرح عليك سؤالاً؟",
          tip: "في المراسلات الجامعية والهندسية في ألمانيا ابدأ دائماً بـ Sie حتى يُقال لك غير ذلك.",
          scenarioId: "sc-de-munich"
        },
        {
          id: "de-3", icon: "🌲", title: "كلمات ألمانية عبقرية لا توجد في لغات أخرى",
          teaser: "كيف تختصر الألمانية شعوراً كاملاً في كلمة واحدة؟",
          story: "الألمانية لغة تركيبية منطقية تشبه البرمجة: كلمة «Fernweh» تعني الحنين الشديد لمكان بعيد لم تزره قط! وكلمة «Feierabend» تعني قدسية لحظة انتهاء العمل وبداية راحتك المسائية.",
          phrase: "Nach intensiver Arbeit genieße ich einen ruhigen Feierabend.",
          phraseAr: "بعد عمل مكثّف أستمتع بأمسية راحة هادئة.",
          tip: "تعلّم تقسيم الكلمات الألمانية الطويلة لجذورها الصغيرة — ستفهم 70% منها فوراً!",
          scenarioId: "sc-de-munich"
        }
      ],
      domainBridge: [
        { term: "Industrie 4.0", ar: "الثورة الصناعية الرابعة", note: "مصطلح ألماني الأصل يشمل الأتمتة و PLC و SCADA.", ex: "Industrie 4.0 verbindet Automatisierung mit Cybersicherheit." },
        { term: "Netzwerksegmentierung", ar: "تقسيم وعزل الشبكات", note: "كلمة مركّبة واضحة: Netzwerk (شبكة) + Segmentierung (تقسيم).", ex: "Strenge Netzwerksegmentierung schützt kritische Kraftwerke." },
        { term: "Betriebssicherheit", ar: "السلامة التشغيلية للأنظمة", note: "Betrieb (تشغيل) + Sicherheit (أمان/سلامة).", ex: "Betriebssicherheit hat im Energiesektor oberste Priorität." }
      ]
    },

    fr: {
      code: "FR", nameAr: "الفرنسية", native: "Français · DELF", flag: "🇫🇷",
      status: "محفوظ (هولد)", held: true, progress: 18, level: "A1",
      climateLabel: "غروب نهر السين الدافئ", climateKind: "glow",
      themeName: "الصالون الباريسي (حجر هاوسمان × كحلي × عنّابي)",
      passportStamp: "PARIS · FR", passportMotto: "Savoir-vivre & Clarté",
      greeting: "La clarté est la politesse de l'esprit.",
      greetingAr: "الوضوح هو أدب العقل ورقيّه.",
      speechLang: "fr-FR",
      secrets: [
        {
          id: "fr-1", icon: "🥐", title: "المفارقة التاريخية للكرواسون الفرنسي!",
          teaser: "هل تعلم أن أصل الكرواسون ليس فرنسياً؟",
          story: "أصل الكرواسون هو خبز هلالي نمساوي اسمه «Kipferl» جاء من فيينا، ونقله خباز نمساوي إلى باريس عام 1839. لكن عبقريّة الخبازين الفرنسيين حوّلته بعجينة الزبدة المورّقة (Pâte feuilletée) إلى أيقونة صباحية عالمية!",
          phrase: "Bonjour ! Un croissant au beurre, s'il vous plaît.",
          phraseAr: "صباح الخير! كرواسون بالزبدة من فضلك.",
          tip: "في المخابز الفرنسية (Boulangerie)، اطلب دائماً «croissant au beurre» لتحصل على النسخة الأصلية بالزبدة النقية.",
          scenarioId: "sc-fr-paris"
        },
        {
          id: "fr-2", icon: "🎩", title: "قاعدة Bonjour المقدّسة في فرنسا",
          teaser: "لماذا قد يبدو البائع الفرنسي بارداً لو نسيت كلمة واحدة؟",
          story: "الدخول إلى متجر أو مقهى في فرنسا وقول طلبك مباشرة دون افتتاح الحديث بـ «Bonjour» يُعدّ إهانة غير مقصودة، لأنك تعامل الشخص كآلة بيع لا كإنسان. كلمة «Bonjour» الواحدة تغيّر المعاملة 180 درجة!",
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
          tip: "الفعل «nuancer» (إضافة تدرّج ودقة للفكرة) محبوب جداً في الفرنسية الأكاديمية!",
          scenarioId: "sc-fr-paris"
        }
      ],
      domainBridge: [
        { term: "Souveraineté numérique", ar: "السيادة الرقمية", note: "مصطلح استراتيجي أساسي في أوروبا والمنظمات الدولية.", ex: "La souveraineté numérique protège les données stratégiques." },
        { term: "Infrastructure critique", ar: "البنية التحتية الحساسة", note: "مطابق لمجال الطاقة والكهرباء والأمن السيبراني.", ex: "La sécurité des infrastructures critiques exige une vigilance constante." },
        { term: "Algorithme", ar: "خوارزمية", note: "مشتقة تاريخياً من العالم العربي محمد بن موسى الخوارزمي!", ex: "Cet algorithme détecte les anomalies réseau en temps réel." }
      ]
    },

    it: {
      code: "IT", nameAr: "الإيطالية", native: "Italiano · CILS", flag: "🇮🇹",
      status: "محفوظ (هولد)", held: true, progress: 15, level: "A1",
      climateLabel: "شمس توسكانا الدافئة", climateKind: "sun",
      themeName: "رخام توسكانا (ترافرتين × تيراكوتا × زيتوني)",
      passportStamp: "ROMA · IT", passportMotto: "Armonia & Bellezza",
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
          tip: "في إيطاليا، شرب القهوة واقفاً عند البار (al banco) أرخص وأسرع وأقرب لأهل البلد.",
          scenarioId: "sc-it-rome"
        },
        {
          id: "it-3", icon: "🎻", title: "لماذا الإيطالية هي لغة الموسيقى العالمية؟",
          teaser: "كيف تحوّلت كلمات يومية إلى مصطلحات موسيقية عالمية؟",
          story: "أغلب الكلمات الإيطالية تنتهي بحروف علة مفتوحة تعطيها إيقاعاً غنائياً سلساً، وخلال عصر النهضة وضع المؤلفون الإيطاليون علامات الأداء الموسيقي (Piano = هادئ، Forte = قوي، Allegro = مبهج) فاعتمدها العالم كله!",
          phrase: "La dolce far niente — l'arte di respirare con calma.",
          phraseAr: "حلاوة التوقف الهادئ — فنّ أن تتنفس بصفاء.",
          tip: "انطق حروف العلة الإيطالية بوضوح كامل وبدون اختصار لتكتسب النغمة الإيطالية بسرعة.",
          scenarioId: "sc-it-rome"
        }
      ],
      domainBridge: [
        { term: "Sicurezza informatica", ar: "الأمن السيبراني / المعلوماتي", note: "تركيب سلس يسهل تذكره.", ex: "La sicurezza informatica protegge le reti elettriche nazionali." },
        { term: "Architettura di sistema", ar: "معمارية الأنظمة", note: "إيطاليا موطن مفهوم العمارة (Architettura) الكلاسيكي والرقمي.", ex: "Una buona architettura di sistema riduce la complessità." },
        { term: "Rete energetica", ar: "شبكة الطاقة", note: "Rete = شبكة (مثل Network).", ex: "Monitoriamo la rete energetica con sensori intelligenti." }
      ]
    },

    ru: {
      code: "RU", nameAr: "الروسية", native: "Русский · TORFL", flag: "🇷🇺",
      status: "محفوظ (هولد)", held: true, progress: 12, level: "A1",
      climateLabel: "ثلج بطرسبرغ الهادئ", climateKind: "snow",
      themeName: "شتاء بطرسبرغ (عاجي جليدي × أردوازي × ذهبي)",
      passportStamp: "SANKT-PETERBURG · RU", passportMotto: "Глубина и Мысль",
      greeting: "Знание — это свет в долгой зиме.",
      greetingAr: "المعرفة نورٌ يضيء في الشتاء الطويل.",
      speechLang: "ru-RU",
      secrets: [
        {
          id: "ru-1", icon: "📚", title: "لماذا اشتهر الروس بالأدب العميق والفن والباليه؟",
          teaser: "كيف تحوّلت الرواية إلى «ضمير الأمة» في القرن التاسع عشر؟",
          story: "خلال العصر القيصري (زمن تولستوي ودوستويفسكي وتشيخوف وبوشكين)، كانت الصحافة والسياسة خاضعة لرقابة صارمة؛ فتحوّل الأدب والمسرح إلى الساحة الوحيدة لمناقشة أسئلة الوجود والعدالة والنفس البشرية بعمق جراحي. ومع طول الشتاء القارس، أصبحت القراءة والباليه والموسيقى الكلاسيكية ملاذ الروح!",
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
          tip: "العقل الهادئ قبل بداية أي مشروع أو اختبار هو سرّ الأداء الرفيع.",
          scenarioId: "sc-ru-spb"
        }
      ],
      domainBridge: [
        { term: "Кибербезопасность", ar: "الأمن السيبراني", note: "المدرسة الروسية من أقوى مدارس الخوارزميات والأمن السيبراني عالمياً.", ex: "Кибербезопасность критической инфраструктуры требует точности." },
        { term: "Алгоритм", ar: "خوارزمية", note: "نفس الجذر العربي (الخوارزمي) منتشر في كل اللغات الست!", ex: "Новый алгоритм ускоряет анализ сетевого трафика." },
        { term: "Криптография", ar: "علم التشفير", note: "من ركائز أمن الاتصالات والأنظمة الحساسة.", ex: "Современная криптография защищает каналы управления." }
      ]
    },

    zh: {
      code: "ZH", nameAr: "الصينية", native: "中文 · Mandarin HSK", flag: "🇨🇳",
      status: "محفوظ (هولد)", held: true, progress: 10, level: "HSK 1",
      climateLabel: "نسيم البامبو وورق الأرز", climateKind: "leaves",
      themeName: "الحبر واليشم (ورق أرز × حبر × يشم × ختم قرمزي)",
      passportStamp: "BEIJING · CN", passportMotto: "学而不思则罔 · حكمة وتأمل",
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
      ],
      domainBridge: [
        { term: "人工智能 (Réntōng zhìnéng / AI)", ar: "الذكاء الاصطناعي", note: "人工 (اصطناعي) + 智能 (ذكاء).", ex: "人工智能正在重塑能源网络。(AI is reshaping energy grids.)" },
        { term: "网络安全 (Wǎngluò ānquán)", ar: "الأمن السيبراني", note: "网络 (شبكة) + 安全 (أمان).", ex: "网络安全是关键基础设施的核心。" },
        { term: "算法 (Suànfǎ)", ar: "خوارزمية", note: "算 (حساب) + 法 (منهج/طريقة) — واضحة ومنطقية!", ex: "高效的算法能即时发现异常。" }
      ]
    }
  };

  // Etymology & Shared Roots Map (Showing how one root unlocks 4–6 languages + Arabic origins!)
  const ETYMOLOGY = {
    algorithm: {
      word: "algorithm", ar: "خوارزمية", cefr: "C1", ipa: "/ˈæl.ɡə.rɪ.ðəm/",
      origin: "أصلها عربي أصيل! مشتقة من اسم العالم المسلم محمد بن موسى الخوارزمي (القرن التاسع الميلادي) عبر اللاتينية Algoritmi.",
      cognates: "🇬🇧 algorithm · 🇩🇪 Algorithmus · 🇫🇷 algorithme · 🇮🇹 algoritmo · 🇷🇺 алгоритм · 🇨🇳 算法 (منهج الحساب)"
    },
    diplomacy: {
      word: "diplomacy", ar: "دبلوماسية / فن التفاوض", cefr: "C1", ipa: "/dɪˈpləʊ.mə.si/",
      origin: "من اليونانية القديمة «diploma» (الورقة المطوية مرتين — وثيقة الاعتماد الرسمية)، وانتقلت عبر الفرنسية لكل العالم.",
      cognates: "🇬🇧 diplomacy · 🇩🇪 Diplomatie · 🇫🇷 diplomatie · 🇮🇹 diplomazia · 🇷🇺 дипломатия · 🇨🇳 外交"
    },
    resilience: {
      word: "resilience", ar: "مرونة الصمود والارتداد القوي", cefr: "C1", ipa: "/rɪˈzɪl.jəns/",
      origin: "من اللاتينية «re-» (للخلف) + «salire» (يقفز) — أي القدرة على النهوض والارتداد بعد الصدمة أو الهجوم السيبراني.",
      cognates: "🇬🇧 resilience · 🇩🇪 Resilienz · 🇫🇷 résilience · 🇮🇹 resilienza · 🇷🇺 устойчивость · 🇨🇳 韧性"
    },
    perpetrated: {
      word: "perpetrated", ar: "ارتكبَ (فعلاً جسيماً)", cefr: "C1", ipa: "/ˈpɜː.pə.treɪ.tɪd/",
      origin: "من اللاتينية «per-» (بالكامل) + «patrare» (ينفّذ/يُتمّ)، وتُستخدم اليوم في الإنجليزية C1 للأفعال الخطيرة والانتهاكات.",
      cognates: "🇬🇧 perpetrate · 🇫🇷 perpétrer · 🇮🇹 perpetrare · 🇩🇪 verüben · 🇷🇺 совершить"
    },
    estates: {
      word: "estates", ar: "إقطاعات / أملاك كبرى", cefr: "C1", ipa: "/ɪˈsteɪts/",
      origin: "من اللاتينية «status» (الحالة والمكانة) عبر الفرنسية القديمة «estat» — نفس الجذر الذي أنتج كلمة State (دولة)!",
      cognates: "🇬🇧 estate · 🇫🇷 état/domaine · 🇮🇹 stato/tenuta · 🇩🇪 Gut/Staat"
    },
    infamies: {
      word: "infamies", ar: "فظائع / أعمال شائنة", cefr: "C2", ipa: "/ˈɪn.fə.miz/",
      origin: "من اللاتينية «in-» (نفي) + «fama» (سمعة حسنة) — أي السوء البالغ الذي يُخلَّد بالعار في التاريخ.",
      cognates: "🇬🇧 infamy · 🇫🇷 infamie · 🇮🇹 infamia · 🇩🇪 Infamie"
    },
    languidly: {
      word: "languidly", ar: "بفتور وتراخٍ أرستقراطي", cefr: "C2", ipa: "/ˈlæŋ.ɡwɪd.li/",
      origin: "من اللاتينية «languere» (يضعف أو يهدأ ببطء) — يصف بها تولستوي الحديث المتعالي الهادئ للأرستقراطيين.",
      cognates: "🇬🇧 languid · 🇫🇷 languide · 🇮🇹 languido · 🇩🇪 träge"
    },
    vocation: {
      word: "vocation", ar: "رسالة حياتية / شغف مهني", cefr: "C1", ipa: "/vəʊˈkeɪ.ʃən/",
      origin: "من اللاتينية «vocare» (ينادي) — نفس جذر Voice و Vocabulary! أي العمل الذي تشعر أنه «نداء» لروحك.",
      cognates: "🇬🇧 vocation · 🇫🇷 vocation · 🇮🇹 vocazione · 🇩🇪 Berufung · 🇷🇺 призвание"
    },
    mitigate: {
      word: "mitigate", ar: "يُخفف المخاطر ويحتوي أثرها", cefr: "C1", ipa: "/ˈmɪt.ɪ.ɡeɪt/",
      origin: "من اللاتينية «mitis» (لطيف/هادئ) + «agere» (يفعل) — جعل الخطر أقل حدة عبر ضوابط وقائية.",
      cognates: "🇬🇧 mitigate · 🇫🇷 atténuer/mitiger · 🇮🇹 mitigare · 🇩🇪 mindern · 🇷🇺 смягчать"
    },
    coffee: {
      word: "coffee", ar: "قهوة", cefr: "A1", ipa: "/ˈkɒf.i/",
      origin: "أصلها عربي 100%! من «قهوة» ← التركية «kahve» ← الإيطالية «caffè» ← كل لغات العالم!",
      cognates: "🇸🇦 قهوة · 🇬🇧 coffee · 🇩🇪 Kaffee · 🇫🇷 café · 🇮🇹 caffè · 🇷🇺 кофе · 🇨🇳 咖啡 (kāfēi)"
    }
  };

  // 6-Language Prism (Compare Literal vs Native Everyday Elegance!)
  const PRISM = [
    {
      title: "التأدب والاختلاف الذكي في النقاش",
      ar: "أحترم وجهة نظرك، لكن أرى الأمر من زاوية مختلفة.",
      items: [
        { code: "EN", flag: "🇬🇧", lang: "en-GB", text: "With respect, I see it somewhat differently.", note: "أسلوب بريطاني راقٍ لـ C1 — هادئ وحاسم معاً." },
        { code: "DE", flag: "🇩🇪", lang: "de-DE", text: "Ich schätze Ihren Punkt, sehe es jedoch anders.", note: "صريح، محترم، ومباشر بالصيغة الرسمية (Ihren)." },
        { code: "FR", flag: "🇫🇷", lang: "fr-FR", text: "Je comprends votre avis, mais permettez-moi de nuancer.", note: "تعبير باريسي دبلوماسي محبوب في النقاش الفكري." },
        { code: "IT", flag: "🇮🇹", lang: "it-IT", text: "Rispetto la tua opinione, ma la vedo in modo diverso.", note: "دافئ وواضح ومباشر بنغمة إيطالية لطيفة." },
        { code: "RU", flag: "🇷🇺", lang: "ru-RU", text: "Я уважаю вашу точку зрения, но смотрю на это иначе.", note: "رسمي وعميق ويبرز احترام الرأي الآخر." },
        { code: "ZH", flag: "🇨🇳", lang: "zh-CN", text: "我尊重您的看法，但我的角度稍有不同。", note: "يحفظ ماء الوجه (Mianzi) بلفظ «稍有不同» (مختلف قليلاً)." }
      ]
    },
    {
      title: "الأمن السيبراني وحماية البنية التحتية للطاقة",
      ar: "حماية شبكات الطاقة تتطلب عزلاً ذكياً ويقظة دائمة.",
      items: [
        { code: "EN", flag: "🇬🇧", lang: "en-GB", text: "Protecting power grids demands strict segmentation and constant vigilance.", note: "صياغة C1 احترافية لتقارير CNI و NCA." },
        { code: "DE", flag: "🇩🇪", lang: "de-DE", text: "Der Schutz von Stromnetzen erfordert strikte Segmentierung.", note: "لغة الهندسة الصناعية في قطاع الطاقة الألماني." },
        { code: "FR", flag: "🇫🇷", lang: "fr-FR", text: "La protection des réseaux électriques exige une vigilance constante.", note: "أسلوب رسمي دقيق للمنظمات الدولية." },
        { code: "IT", flag: "🇮🇹", lang: "it-IT", text: "Proteggere le reti energetiche richiede vigilanza costante.", note: "سلسة وقريبة من الجذور اللاتينية." },
        { code: "RU", flag: "🇷🇺", lang: "ru-RU", text: "Защита энергосетей требует строгой изоляции и бдительности.", note: "دقة مصطلحات هندسية روسية." },
        { code: "ZH", flag: "🇨🇳", lang: "zh-CN", text: "保护能源网络需要严格的隔离与持续的警惕。", note: "موجزة ومباشرة في التقنية الصينية." }
      ]
    },
    {
      title: "الهدوء والتركيز في التعلّم",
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

  // Live C1 Writing Upgrade Rules
  const C1_UPGRADES = [
    { weak: "very big", c1: "substantial / profound", why: "استبدال (very + صفة بسيطة) بصفة أكاديمية واحدة يرفع درجة المعجم في IELTS فوراً." },
    { weak: "make", c1: "precipitate / yield / foster", why: "الفعل make عام جداً (B1) — اختر فعلاً يصف نوع التأثير بدقة." },
    { weak: "makes", c1: "fundamentally reshapes / fosters", why: "أقوى بكثير في المقالات الأكاديمية والتقارير التقنية." },
    { weak: "a lot", c1: "substantially / considerably", why: "عبارة «a lot» شفوية (Informal) — تجنّبها تماماً في الكتابة الأكاديمية C1." },
    { weak: "good", c1: "compelling / robust / exemplary", why: "كلمة «good» ضعيفة الوصف؛ «robust» مثالية للأنظمة و«compelling» للحجج." },
    { weak: "bad", c1: "detrimental / severe", why: "«detrimental» من أكثر صفات C1 احترافية لوصف الأضرار والمخاطر." },
    { weak: "show", c1: "substantiate / demonstrate", why: "«substantiate» تعني يثبت بالدليل العلمي لا مجرد العرض." },
    { weak: "fix", c1: "mitigate / remediate", why: "في الأمن السيبراني والهندسة تُستخدم «remediate» أو «mitigate» بدلاً من «fix»." },
    { weak: "important", c1: "paramount / pivotal", why: "«of paramount importance» تركيب ذهبي معتمد في C1." },
    { weak: "think", c1: "contend / maintain", why: "تجنّب تكرار «I think»؛ استخدم «It is contended that» أو «One may maintain»." }
  ];

  // Classic Novels (Multi-language support — War & Peace + Pinocchio + Le Petit Prince style original excerpt)
  const NOVELS = [
    {
      id: "war-peace", lang: "en", speechLang: "en-GB", badge: "🇬🇧 English · C1 Classic",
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
          orig: "Quiet diplomacy and inner resilience often accomplish more than loud ambition. Every great algorithm of history turns on a single deliberate choice.",
          ar: "«الدبلوماسية الهادئة والمرونة الداخلية تحققان في كثير من الأحيان أكثر مما يحققه الطموح الصاخب. وكل خوارزمية كبرى في التاريخ تدور حول قرار واعٍ واحد.»",
          highlights: ["diplomacy", "resilience", "algorithm"]
        }
      ]
    },
    {
      id: "pinocchio", lang: "it", speechLang: "it-IT", badge: "🇮🇹 Italiano · Classic",
      titleAr: "مغامرات بينوكيو — كارلو كولودي", titleOrig: "Le avventure di Pinocchio · Cap. I",
      pages: [
        {
          orig: "C'era una volta... — Un re! — diranno subito i miei piccoli lettori. No, ragazzi, avete sbagliato. C'era una volta un pezzo di legno.",
          ar: "«كان يا ما كان... — ملك! — سيقول قرّائي الصغار فوراً. لا يا أبنائي، لقد أخطأتم. كان يا ما كان قطعة من الخشب.»",
          highlights: ["volta", "legno"]
        }
      ]
    }
  ];

  // University & C1 Lectures (Eclipse Mode automatically activates for University OT/CS!)
  const LECTURES = [
    {
      id: "ot-purdue", realm: "eclipse", track: "⚡ مدار الجامعة · Energy Cybersecurity (OT / NCA OTCC)",
      speaker: "مختبر البنية التحتية الحساسة — قطاع الطاقة",
      titleAr: "نموذج بوردو وعزل شبكات التحكم الصناعي (Purdue & OTCC)",
      slides: [
        {
          tag: "SLIDE 01 · ARCHITECTURE",
          headingAr: "لماذا لا يجوز أبداً ربط شبكة المكاتب IT مباشرة بمحطة الكهرباء OT؟",
          headingEn: "Zero Direct IT-to-PLC Pathways in Critical Energy Grids",
          points: [
            { ar: "المستويات 0–2: الحساسات والمحولات وأجهزة PLC و RTU المسؤولة عن السلامة الفيزيائية.", en: "Levels 0–2: Physical relays, PLCs, RTUs, and local substation HMIs." },
            { ar: "المستوى 3.5 (IDMZ): منطقة العزل الصناعي الإلزامية — كل اتصال يعبرها ويتوقف فيها.", en: "Level 3.5 (IDMZ): Mandatory industrial demilitarized zone terminating all sessions." },
            { ar: "ضوابط NCA OTCC-1:2022 تشترط بوابات أحادية الاتجاه (Data Diodes) لنقل القياسات.", en: "NCA OTCC mandates unidirectional gateways to preserve operational resilience." }
          ],
          subEn: "Strict segmentation at Level 3.5 mitigates lateral movement and protects grid resilience.",
          subAr: "العزل الصارم عند المستوى 3.5 يمنع الحركة الجانبية للمهاجم ويحمي مرونة شبكة الطاقة."
        },
        {
          tag: "SLIDE 02 · DETECTION",
          headingAr: "رصد الشذوذ في بروتوكول Modbus TCP و IEC 61850 بدون أي تأخير",
          headingEn: "Passive OT Anomaly Detection Without Protection Relay Latency",
          points: [
            { ar: "استخدام النسخ السلبي (Passive TAP) يضمن صفر تأثير على زمن استجابة القواطع.", en: "Passive TAP mirroring prevents any latency impact on protection relays." },
            { ar: "التنبيه الفوري عند أي أمر كتابة (Write Coil) خارج نافذة الصيانة المعتمدة.", en: "Trigger high-priority alerts on unauthorized Write Coil commands." },
            { ar: "ربط سجلات OT بمركز العمليات الأمنية (SOC SIEM) لرؤية موحّدة.", en: "Correlate industrial telemetry with SOC SIEM to substantiate incidents quickly." }
          ],
          subEn: "In critical energy systems, physical safety and availability always remain paramount.",
          subAr: "في أنظمة الطاقة الحساسة، السلامة الفيزيائية واستمرارية التشغيل هما الأولوية القصوى دائماً."
        }
      ]
    },
    {
      id: "en-c1-lec", realm: "sun", track: "🇬🇧 English C1 Academy · Academic Precision",
      speaker: "Dr. Eleanor Vance · C1 Mastery Track",
      titleAr: "كيف تنتقل فعلياً من B2 إلى C1 في الكتابة والمحادثة؟",
      slides: [
        {
          tag: "SLIDE 01 · LEXICAL UPGRADE",
          headingAr: "قاعدة الأفعال الدقيقة والمتلازمات الأكاديمية (Collocations)",
          headingEn: "Replacing Generic Verbs with Authoritative C1 Collocations",
          points: [
            { ar: "توقف عن تكرار (make / do / get / very big) في المقالات والتقارير.", en: "Eliminate generic B1 fillers like 'make big changes' or 'a lot of problems'." },
            { ar: "استخدم أفعالاً تحمل الدقة في ذاتها: mitigate, substantiate, foster, reshape.", en: "Deploy exact verbs: mitigate risks, substantiate claims, foster resilience." },
            { ar: "ابدأ فقرة الرأي المقابل دائماً باستدراك متزن: While short-term costs remain substantial...", en: "Open counter-arguments with measured concession clauses." }
          ],
          subEn: "Precision and diplomatic understatement substantiate true C1 fluency far better than rare words.",
          subAr: "الدقة والأسلوب الدبلوماسي المتزن يُثبتان إتقانك الحقيقي لـ C1 أكثر بكثير من الكلمات المتكلّفة."
        }
      ]
    }
  ];

  // Real-Life Cultural Scenarios for Interactive Roleplay in AI Drawer
  const SCENARIOS = {
    "sc-en-oxford": {
      title: "🎭 موقف واقعي: نقاش أكاديمي في أوكسفورد (C1)",
      intro: "أنت في حلقة نقاش بجامعة أوكسفورد، وأستاذك اقترح فكرة تراها غير عملية. كيف تعترض عليه بأسلوب بريطاني راقٍ (Understatement) دون فظاظة؟",
      options: [
        { text: "No, that's totally wrong and won't work.", ok: false, fb: "مباشرة وحادة جداً للثقافة البريطانية الأكاديمية! جرّب التخفيف الدبلوماسي." },
        { text: "With respect, I see it somewhat differently — could we mitigate the risk first?", ok: true, fb: "ممتاز! استخدام «With respect» + «somewhat differently» + «mitigate» هو قمة الأسلوب البريطاني C1!" }
      ]
    },
    "sc-fr-paris": {
      title: "🎭 موقف واقعي: مخبز باريسي صباحاً (Boulangerie)",
      intro: "دخلت مخبزاً صغيراً في باريس صباحاً وتريد طلب كرواسون بالزبدة. كيف تبدأ حديثك مع البائعة؟",
      options: [
        { text: "Give me one croissant, please.", ok: false, fb: "تذكّر قاعدة فرنسا الذهبية! نسيان «Bonjour» في البداية يُعدّ قلة ذوق حقيقية." },
        { text: "Bonjour Madame ! Un croissant au beurre, s'il vous plaît.", ok: true, fb: "رائع! بدأت بـ Bonjour Madame وطلبت الكرواسون بالزبدة النقية — ستبتسم لك البائعة فوراً!" }
      ]
    },
    "sc-it-rome": {
      title: "🎭 موقف واقعي: مقهى ومطعم في روما الساعة 2 ظهراً",
      intro: "انتهيت للتو من وجبة غداء رائعة في روما وتريد طلب قهوة الآن (الساعة 2:30 ظهراً). ماذا تطلب لتبدو كأهل روما؟",
      options: [
        { text: "Un cappuccino grande e ketchup per la pizza!", ok: false, fb: "يا ساتر! كابتشينو بعد الظهر وكاتشب على البيتزا؟ الشيف الإيطالي سيُصاب بصدمة! 😂" },
        { text: "Un espresso, grazie! E la pizza Margherita era perfetta.", ok: true, fb: "برافو! إسبريسو بعد الغداء ومدح البيتزا الكلاسيكية النقية — أنت الآن تتصرف كإيطالي أصيل!" }
      ]
    },
    "sc-de-munich": {
      title: "🎭 موقف واقعي: اجتماع هندسي أول في ميونخ (Siemens)",
      intro: "أول لقاء لك مع المهندس المسؤول Herr Weber في ميونخ، وصلت قبل الموعد بـ 5 دقائق. كيف تحيّيه؟",
      options: [
        { text: "Hey Weber! Wie geht's dir?", ok: false, fb: "غير رسمي جداً لأول لقاء هندسي! لا تستخدم «Du/dir» إلا بعد أن يعرضها عليك." },
        { text: "Guten Tag, Herr Weber. Schön, Sie kennenzulernen.", ok: true, fb: "ممتاز 100%! وصول مبكر 5 دقائق + تحية رسمية بـ Sie = انطباع ألماني مثالي!" }
      ]
    },
    "sc-ru-spb": {
      title: "🎭 موقف واقعي: مكتبة تاريخية في سانت بطرسبرغ",
      intro: "تلتقي بأستاذ أدب روسي لأول مرة، ولاحظت أنه يبدو جاداً ولا يبتسم كثيراً. كيف تتصرف؟",
      options: [
        { text: "أفترض أنه منزعج مني وأنسحب.", ok: false, fb: "لا! تذكّر أن الابتسامة في روسيا لا تُمنح للغرباء، والجدية تعني الاحترام لا الغضب." },
        { text: "Здравствуйте! Я очень ценю русскую литературу.", ok: true, fb: "رائع! تحية وقورة وتقدير صادق للأدب الروسي — هنا ستفتح قلب الأستاذ الروسي فوراً!" }
      ]
    },
    "sc-zh-shanghai": {
      title: "🎭 موقف واقعي: اجتماع تقني في شنغهاي (حفظ ماء الوجه)",
      intro: "لاحظت خطأً صغيراً في عرض زميلك الصيني أمام الفريق. كيف تتعامل معه وفق ثقافة Mianzi؟",
      options: [
        { text: "أوقفه فوراً أمام الجميع وأقول له رقمك خاطئ!", ok: false, fb: "هذا يكسر «ماء الوجه (Mianzi)» أمام الفريق ويسبب حرجاً عميقاً." },
        { text: "أشكره على جهده ثم أقول له على انفراد: 我们可以私下讨论这个细节。", ok: true, fb: "حكمة عالية! حفظت ماء وجهه أمام الفريق وناقشت التفصيلة بلطف على انفراد — كسبت ثقته للأبد!" }
      ]
    }
  };

  // Socratic Tutor Steps
  const SOCRATIC = [
    {
      level: 1, tag: "C1 Precision · التشخيص السقراطي",
      q: "فيصل، لنختبر حسّك في C1: في جملة «This policy makes a very big change in energy»، ما الكلمتان اللتان تكشفان فوراً أنها مستوى B1، وبماذا تستبدلهما لتصبح C1؟",
      hint: "انظر إلى (makes) و (very big) — تذكّر أفعال مثل fundamentally reshapes أو substantial.",
      eval: "استنتاج رائع! استبدال «makes a very big change» بـ «fundamentally reshapes» أو «yields a substantial shift» ينقل الجملة فوراً لمستوى C1."
    },
    {
      level: 2, tag: "OT Cybersecurity · نموذج بوردو",
      q: "سؤال هندسي سقراطي: لماذا يُمنع ربط محطة هندسية واحدة بشبكة المكاتب IT وبجهاز PLC في نفس الوقت حتى لو كان عليها مضاد فيروسات؟",
      hint: "فكّر في مفهوم «الجسر المباشر» الذي يتجاوز منطقة العزل IDMZ (Level 3.5).",
      eval: "تحليل هندسي ممتاز! الجهاز ثنائي الاتصال (Dual-homed) يكسر عزل IDMZ ويفتح مسار حركة جانبية مباشر من البريد الإلكتروني إلى أجهزة التحكم الفيزيائية."
    },
    {
      level: 3, tag: "Cultural Intelligence · ذكاء الثقافات",
      q: "بناءً على خبايا اللغات التي استكشفناها: لو كنت في اجتماع بباريس، ثم انتقلت لاجتماع في ميونخ، ثم شنغهاي — ما «قاعدة الذهب» السريعة في كل مدينة؟",
      hint: "تذكّر: Bonjour في باريس · الدقة و Sie في ميونخ · حفظ ماء الوجه Mianzi في شنغهاي.",
      eval: "ممتاز! هذا هو الفرق بين من يحفظ قاموساً ومن يمتلك «ذكاءً حضارياً حقيقياً» في 6 ثقافات!"
    }
  ];

  // Procedural Web Audio Ambient + Speech Engine
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.nodes = [];
      this.ambient = "off";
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
      this.nodes.forEach((n) => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (_) {} });
      this.nodes = []; this.ambient = "off";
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
        ch[i] = kind === "rain" ? w * 0.22 + prev * 1.3 : prev * 2.0;
      }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filt = ctx.createBiquadFilter(), g = ctx.createGain();
      if (kind === "rain") { filt.type = "bandpass"; filt.frequency.value = 1050; g.gain.value = 0.13; }
      else if (kind === "fire") { filt.type = "lowpass"; filt.frequency.value = 330; g.gain.value = 0.2; }
      else { filt.type = "bandpass"; filt.frequency.value = 480; g.gain.value = 0.11; }
      src.connect(filt); filt.connect(g); g.connect(ctx.destination); src.start();
      this.nodes.push(src, filt, g);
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
    for (const k of Object.keys(ETYMOLOGY)) {
      if (k.includes(clean) || clean.includes(k)) return ETYMOLOGY[k];
    }
    return {
      word: raw, ar: "مفردة سياقية (C1) — جاهزة للحفظ في بطاقات كورنيل SRS",
      cefr: "C1", ipa: "/" + clean.slice(0, 12) + "/",
      origin: "مفردة أكاديمية/أدبية متقدمة — اضغط حفظ لإضافتها لجدول المراجعة المتباعدة.",
      cognates: "🇬🇧 " + raw
    };
  }

  global.MADAR_V2_DATA = {
    LANGS, ETYMOLOGY, PRISM, C1_UPGRADES, NOVELS, LECTURES, SCENARIOS, SOCRATIC,
    audio: new AudioEngine(),
    lookupWord
  };
})(window);
