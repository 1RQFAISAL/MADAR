/* Quinque Linguae — Curated Linguistics, Writing & Cultural Immersion Dataset (#2,#6,#8,#31-#40,#51-#57,#71-#80) */
(function () {
  "use strict";

  window.IMMERSION_PACK = {
    // #6 Audited Regional Dialects Map (All 6 languages + official recommended exam standards)
    dialects: {
      en: [
        { id: "en-GB", label: "البريطانية القياسية (RP • Oxford / BBC)", en: "British Standard (RP)", flag: "🇬🇧", recommended: true, examNote: "المعيار الأفضل لـ IELTS و Cambridge C1", sample: "Good morning! Clear pronunciation makes advanced English effortless." },
        { id: "en-US", label: "الأمريكية القياسية (General American)", en: "General American (US)", flag: "🇺🇸", recommended: true, examNote: "المعيار العالمي لـ TOEFL وقطاع التقنية والأعمال", sample: "Hello! Standard American English is widely understood worldwide." },
        { id: "en-AU", label: "الأسترالية (سيدني وملبورن)", en: "Australian English", flag: "🇦🇺", recommended: false, examNote: "لتدريب الأذن على تنوّع اختبارات IELTS", sample: "G'day! Thanks for joining the briefing today." },
        { id: "en-CA", label: "الكندية (تورنتو)", en: "Canadian English", flag: "🇨🇦", recommended: false, examNote: "نطق متزن قريب من الأمريكية القياسية", sample: "Good afternoon, let's review the schedule together." }
      ],
      de: [
        { id: "de-DE", label: "الألمانية الفصحى القياسية (Hochdeutsch)", en: "Standard German (Germany)", flag: "🇩🇪", recommended: true, examNote: "المعيار الرسمي المعتمد لاختبارات Goethe و TestDaF", sample: "Guten Tag, wie geht es Ihnen heute?" },
        { id: "de-AT", label: "الألمانية النمساوية (فيينا / Österreich)", en: "Austrian German (Vienna)", flag: "🇦🇹", recommended: false, examNote: "مفيدة للفهم السماعي في النمسا (تختلف بعض المفردات)", sample: "Grüß Gott! Eine Melange, bitte." },
        { id: "de-CH", label: "الألمانية السويسرية القياسية (زيورخ)", en: "Swiss Standard German (Zurich)", flag: "🇨🇭", recommended: false, examNote: "للفهم السماعي في سويسرا (مناسبة بعد مستوى B1)", sample: "Grüezi mitenand, wie gaht es Ihne?" }
      ],
      fr: [
        { id: "fr-FR", label: "الفرنسية القياسية (باريس / Français standard)", en: "Metropolitan French (Paris)", flag: "🇫🇷", recommended: true, examNote: "المعيار الرسمي المعتمد لاختبارات DELF و DALF", sample: "Bonjour, un café crème s'il vous plaît." },
        { id: "fr-CA", label: "الفرنسية الكندية (كيبيك / مونتريال)", en: "Québécois French (Canada)", flag: "🇨🇦", recommended: false, examNote: "لهجة إقليمية ثرية (يفضّل تعلّمها بعد إتقان القياسية)", sample: "Allô ! Comment ça va aujourd'hui ?" },
        { id: "fr-BE", label: "الفرنسية البلجيكية (بروكسل)", en: "Belgian French (Brussels)", flag: "🇧🇪", recommended: false, examNote: "قريبة جداً من القياسية مع أرقام أبسط (septante / nonante)", sample: "Bonjour, ça coûte septante euros, merci beaucoup !" },
        { id: "fr-CH", label: "الفرنسية السويسرية (جنيف)", en: "Swiss French (Geneva)", flag: "🇨🇭", recommended: false, examNote: "نطق واضح ومتمهّل مع أرقام septante / huitante / nonante", sample: "Bonjour, cela fait huitante francs, s'il vous plaît." }
      ],
      it: [
        { id: "it-IT", label: "الإيطالية القياسية (فلورنسا وروما)", en: "Standard Italian (Florence / Rome)", flag: "🇮🇹", recommended: true, examNote: "المعيار الرسمي المعتمد لاختبارات CILS و CELI", sample: "Buongiorno, un caffè macchiato per favore." },
        { id: "it-IT-north", label: "إيطالية الشمال والأعمال (ميلانو)", en: "Northern Business Italian (Milan)", flag: "🇮🇹", recommended: false, examNote: "سريعة وحديثة — شائعة في الإعلام والأعمال", sample: "Ciao! Ci vediamo alle sei per un caffè?" },
        { id: "it-CH", label: "الإيطالية السويسرية (لوغانو / تيتشينو)", en: "Swiss Italian (Ticino)", flag: "🇨🇭", recommended: false, examNote: "واضحة ومتمهّلة جداً للمستمعين", sample: "Buongiorno, il treno arriva tra cinque minuti." }
      ],
      ru: [
        { id: "ru-RU", label: "الروسية القياسية الأدبية (موسكو)", en: "Standard Russian (Moscow)", flag: "🇷🇺", recommended: true, examNote: "المعيار الرسمي المعتمد لاختبارات TORFL (ТРКИ)", sample: "Здравствуйте! Как ваши дела сегодня?" },
        { id: "ru-RU-spb", label: "الروسية الأكاديمية (سانت بطرسبرغ)", en: "Literary Russian (St. Petersburg)", flag: "🇷🇺", recommended: false, examNote: "نطق كلاسيكي متأنٍّ وواضح المخارج جداً", sample: "Доброе утро! Очень приятно познакомиться." }
      ],
      zh: [
        { id: "zh-CN", label: "الماندرين القياسية (بكين / 普通话 Putonghua)", en: "Standard Mandarin (Beijing)", flag: "🇨🇳", recommended: true, examNote: "المعيار الرسمي المعتمد لاختبارات HSK واللغة الصينية الموحّدة", sample: "你好，很高兴认识你。" },
        { id: "zh-TW", label: "الماندرين التايوانية (تايبيه / 國語)", en: "Taiwan Mandarin (Taipei)", flag: "🇹🇼", recommended: false, examNote: "مفهومة تماماً لكنها أنعم نبرةً وتستخدم الخط التقليدي", sample: "早安，請問這個多少錢？" },
        { id: "zh-HK", label: "الكانتونية (هونغ كونغ / 粵語)", en: "Hong Kong Cantonese", flag: "🇭🇰", recommended: false, examNote: "لغة/لهجة مختلفة بـ 6–9 نغمات (ليست لـ HSK)", sample: "你好，多謝晒！" }
      ]
    },

    // #8 Minimal Pairs Ear Lab (pairs that sound close)
    minimalPairs: [
      { lang: "de", a: "Staat", aTr: "شْتات (طويلة)", aAr: "دولة", b: "Stadt", bTr: "شْتَت (قصيرة)", bAr: "مدينة", tip: "الفرق بين المدّ الطويل (aa) والقصير (a)" },
      { lang: "de", a: "Biene", aTr: "بِينه", aAr: "نحلة", b: "Bühne", bTr: "بُيْنه (ü)", bAr: "مسرح", tip: "ضمّ الشفتين عند نطق حرف ü" },
      { lang: "de", a: "schon", aTr: "شُون", aAr: "بالفعل", b: "schön", bTr: "شُويْن (ö)", bAr: "جميل", tip: "نطق ö بضمّ الشفتين مع اللسان للأمام" },
      { lang: "fr", a: "tu", aTr: "تُو (u)", aAr: "أنت", b: "tout", bTr: "تُو (ou)", bAr: "الكل", tip: "الفرق الكلاسيكي الفرنسي بين u و ou" },
      { lang: "fr", a: "beau", aTr: "بو", aAr: "جميل", b: "bon", bTr: "بُونْ (أنفية)", bAr: "جيد", tip: "الغُنّة الأنفية في on مقابل o الصافية" },
      { lang: "fr", a: "poisson", aTr: "بْواسّون (s)", aAr: "سمك", b: "poison", bTr: "بْوازون (z)", bAr: "سُمّ", tip: "s المشددة (ss) مقابل z الرنانة" },
      { lang: "zh", a: "妈 mā", aTr: "نغمة 1 (ثابتة عالية)", aAr: "أم", b: "马 mǎ", bTr: "نغمة 3 (هابطة صاعدة)", bAr: "حصان", tip: "النغمة الأولى ثابتة عالية، والثالثة تنخفض ثم تصعد" },
      { lang: "zh", a: "买 mǎi", aTr: "نغمة 3", aAr: "يشتري", b: "卖 mài", bTr: "نغمة 4 (حادة هابطة)", bAr: "يبيع", tip: "نغمة واحدة تغيّر الفعل إلى عكسه تماماً!" },
      { lang: "zh", a: "水饺 shuǐjiǎo", aTr: "نغمة 3+3", aAr: "زلابية", b: "睡觉 shuìjiào", bTr: "نغمة 4+4", bAr: "ينام", tip: "احذر في المطاعم الصينية بين النغمة الثالثة والرابعة!" },
      { lang: "ru", a: "мат", aTr: "مات (صلب)", aAr: "كش ملك / حصيرة", b: "мать", bTr: "ماتْي (مُرقّق ь)", bAr: "أم", tip: "علامة الترقيق ь تجعل التاء ناعمة قريبة من الياء" },
      { lang: "ru", a: "был", aTr: "بِيل (ы)", aAr: "كان", b: "бил", bTr: "بِيل (и)", bAr: "ضرب", tip: "حرف ы يُنطق من عمق الحلق عكس и الأمامية" },
      { lang: "it", a: "pala", aTr: "بالا (l واحدة)", aAr: "مجرفة", b: "palla", bTr: "بالّا (ll مشددة)", bAr: "كرة", tip: "تشديد الحرف المزدوج يغيّر المعنى في الإيطالية تماماً" },
      { lang: "it", a: "caro", aTr: "كارو (r واحدة)", aAr: "عزيز / غالٍ", b: "carro", bTr: "كارّو (rr مشددة)", bAr: "عربة", tip: "تكرير الراء المشددة rr بوضوح" }
    ],

    // #2 Mandarin Pitch Contours
    mandarinTones: [
      { tone: 1, name: "النغمة الأولى (عالية مستوية)", mark: "ā", sample: "妈 mā", ar: "أم", en: "Mother", path: "M 18 28 L 182 28", color: "#0f766e", desc: "مستوى صوتي عالٍ وثابت كأنك تغنّي نوتة مستقيمة (5-5)." },
      { tone: 2, name: "النغمة الثانية (صاعدة)", mark: "á", sample: "麻 má", ar: "قنّب / خدر", en: "Hemp / Numb", path: "M 18 76 Q 100 54 182 24", color: "#2563eb", desc: "ترتفع سريعاً وكأنك تسأل بدهشة: «ماذا؟» (3-5)." },
      { tone: 3, name: "النغمة الثالثة (منخفضة ثم صاعدة)", mark: "ǎ", sample: "马 mǎ", ar: "حصان", en: "Horse", path: "M 18 62 Q 95 96 182 40", color: "#c2410c", desc: "تنخفض للعمق ثم تصعد قليلاً (2-1-4)." },
      { tone: 4, name: "النغمة الرابعة (هابطة حادة)", mark: "à", sample: "骂 mà", ar: "يوبّخ", en: "To scold", path: "M 18 22 L 182 88", color: "#b91c1c", desc: "هبوط حاد وسريع كأمرٍ حازم: «لا!» (5-1)." }
    ],

    // #31 Etymology Tree across the 5 languages
    etymologies: [
      {
        concept: "الليل (Night)",
        root: "PIE *nókʷts (الهندو-أوروبية الأم)",
        de: { w: "Nacht", note: "جرمانية قديمة naht" },
        fr: { w: "Nuit", note: "لاتينية noctem" },
        it: { w: "Notte", note: "لاتينية noctem (تشديد ct→tt)" },
        ru: { w: "Ночь (Noch)", note: "سلافية قديمة *noktь" },
        zh: { w: "夜 (Yè)", note: "جذر صيني مستقل: صورة قمر تحت إبط إنسان" }
      },
      {
        concept: "الأم (Mother)",
        root: "PIE *méh₂tēr",
        de: { w: "Mutter", note: "جرمانية muoter" },
        fr: { w: "Mère", note: "لاتينية māter" },
        it: { w: "Madre", note: "لاتينية māter" },
        ru: { w: "Мать (Mat')", note: "سلافية *mati" },
        zh: { w: "母亲 / 妈妈 (Māma)", note: "جذر إنساني كوني لصوت الرضيع ma" }
      },
      {
        concept: "الشمس (Sun)",
        root: "PIE *sóh₂wl̥",
        de: { w: "Sonne", note: "جرمانية sunnōn" },
        fr: { w: "Soleil", note: "لاتينية sōliculus (تصغير sōl)" },
        it: { w: "Sole", note: "لاتينية sōl" },
        ru: { w: "Солнце (Solntse)", note: "سلافية *sъlnьce" },
        zh: { w: "太阳 (Tàiyáng)", note: "أعظم يانغ / النور الأعظم" }
      },
      {
        concept: "الاسم (Name)",
        root: "PIE *h₁nómn̥",
        de: { w: "Name", note: "جرمانية namō" },
        fr: { w: "Nom", note: "لاتينية nōmen" },
        it: { w: "Nome", note: "لاتينية nōmen" },
        ru: { w: "Имя (Imya)", note: "سلافية *jьmę" },
        zh: { w: "名字 (Míngzi)", note: "رمز 明/夕+口 (النداء في المساء)" }
      },
      {
        concept: "الشقيق / الأخ (Brother)",
        root: "PIE *bʰréh₂tēr",
        de: { w: "Bruder", note: "جرمانية brōþēr" },
        fr: { w: "Frère", note: "لاتينية frāter" },
        it: { w: "Fratello", note: "لاتينية متأخرة frātellus" },
        ru: { w: "Брат (Brat)", note: "سلافية *bratrъ" },
        zh: { w: "兄弟 (Xiōngdì)", note: "الأخ الأكبر 兄 + الأصغر 弟" }
      },
      {
        concept: "الماء (Water)",
        root: "PIE *wódr̥ / Lat. aqua",
        de: { w: "Wasser", note: "جرمانية *watōr" },
        fr: { w: "Eau", note: "تطوّرت من اللاتينية aqua" },
        it: { w: "Acqua", note: "مباشرة من اللاتينية aqua" },
        ru: { w: "Вода (Voda)", note: "سلافية *voda (توأم Wasser!)" },
        zh: { w: "水 (Shuǐ)", note: "تصوير مباشر لمجرى النهر والقطرات" }
      }
    ],

    // #32 False Friends Radar (especially FR vs IT & DE vs EN/FR)
    falseFriends: [
      { pair: "FR ↔ IT", w1: "Salir (فرنسي)", m1: "يُوسّخ / يلطّخ", w2: "Salire (إيطالي)", m2: "يصعد (الدرج/القطار)", tip: "إياك أن تقول لصديقك الإيطالي أنك تريد «توسيخ» القطار!" },
      { pair: "FR ↔ IT", w1: "Attendre (فرنسي)", m1: "ينتظر", w2: "Attendere (إيطالي رسمي) / Aspettare", m2: "ينتظر (الشائع Aspettare)", tip: "انتبه: Fermer (يغلق بالفرنسية) ≠ Fermare (يُوقف بالإيطالية)!" },
      { pair: "FR ↔ IT", w1: "Fermer (فرنسي)", m1: "يُغلق (الباب)", w2: "Fermare (إيطالي)", m2: "يُوقف (الحافلة/السيارة)", tip: "لإغلاق الباب بالإيطالية نقول Chiudere." },
      { pair: "FR ↔ IT", w1: "Caldo ≠ Chaud? لا — Froid / Freddo!", m1: "بارد (متشابهان)، لكن: Camera (إيطالي)", w2: "غرفة نوم (إيطالي) ≠ Caméra (فرنسي)", m2: "كاميرا تصوير (فرنسي)", tip: "La camera في الفندق الإيطالي هي غرفتك وليست كاميرا!" },
      { pair: "DE ↔ EN", w1: "Gift (ألماني)", m1: "سُمّ! (Poison)", w2: "Gift (إنجليزي)", m2: "هدية (بالألمانية Geschenk)", tip: "كلمة das Gift تعني سُمّاً في الألمانية — تذكّر أن الهدية هي Geschenk." },
      { pair: "DE ↔ EN", w1: "Bekommen (ألماني)", m1: "يحصل على (To receive)", w2: "Become (إنجليزي)", m2: "يصبح (بالألمانية werden)", tip: "Ich bekomme einen Kaffee = أريد/سأحصل على قهوة (وليس: سأصبح قهوة!)." },
      { pair: "RU ↔ EN", w1: "Магазин (روسي)", m1: "متجر / محل تسوّق", w2: "Magazine (إنجليزي)", m2: "مجلة (بالروسية Журнал)", tip: "عندما يقول الروسي «أنا ذاهب إلى Магазин» فهو ذاهب للتسوّق." },
      { pair: "RU ↔ EN", w1: "Фамилия (روسي)", m1: "اللقب / اسم العائلة", w2: "Family (إنجليزي)", m2: "العائلة (بالروسية Семья)", tip: "في الاستمارات الروسية: Фамилия تعني اللقب فقط." },
      { pair: "FR ↔ EN", w1: "Actuellement (فرنسي)", m1: "حالياً (Currently)", w2: "Actually (إنجليزي)", m2: "في الواقع (بالفرنسية En fait)", tip: "من أكثر الأخطاء شيوعاً لدى متعلمي الفرنسية." }
    ],

    // #36 Hanzi Radicals Tree
    hanziRadicals: [
      { rad: "氵", name: "ثلاث قطرات ماء (Water)", pinyin: "shuǐ", examples: [
        { ch: "海", py: "hǎi", ar: "بحر", breakdown: "ماء 氵 + كل 每 = المياه المجتمعة" },
        { ch: "河", py: "hé", ar: "نهر", breakdown: "ماء 氵 + صوت كِه 可" },
        { ch: "茶 / 汤", py: "tāng", ar: "حساء (汤)", breakdown: "ماء 氵 + ساخن 易" },
        { ch: "洗", py: "xǐ", ar: "يغسل", breakdown: "ماء 氵 + أولاً 先" }
      ]},
      { rad: "心 / 忄", name: "القلب والمشاعر (Heart)", pinyin: "xīn", examples: [
        { ch: "想", py: "xiǎng", ar: "يفكر / يشتاق", breakdown: "صورة 相 + قلب 心" },
        { ch: "爱", py: "ài", ar: "حب", breakdown: "مودة وحماية وعاطفة" },
        { ch: "快", py: "kuài", ar: "سريع / سعيد", breakdown: "قلب 忄 + انطلاق 夬" },
        { ch: "忙", py: "máng", ar: "مشغول", breakdown: "قلب 忄 + ضائع 亡 (فقدان هدوء القلب)" }
      ]},
      { rad: "口", name: "الفم والكلام والطعام (Mouth)", pinyin: "kǒu", examples: [
        { ch: "吃", py: "chī", ar: "يأكل", breakdown: "فم 口 + يطلب 乞" },
        { ch: "喝", py: "hē", ar: "يشرب", breakdown: "فم 口 + عطش 曷" },
        { ch: "听", py: "tīng", ar: "يستمع", breakdown: "فم 口 + وزن 斤" },
        { ch: "唱", py: "chàng", ar: "يغنّي", breakdown: "فم 口 + نور متألق 昌" }
      ]},
      { rad: "木", name: "الشجرة والخشب (Wood)", pinyin: "mù", examples: [
        { ch: "林", py: "lín", ar: "غابة صغيرة", breakdown: "شجرتان معاً 木 + 木" },
        { ch: "森", py: "sēn", ar: "غابة كثيفة", breakdown: "ثلاث أشجار 木 + 木 + 木" },
        { ch: "休", py: "xiū", ar: "يستريح", breakdown: "إنسان 亻 يتكئ على شجرة 木!" },
        { ch: "本", py: "běn", ar: "أصل / كتاب", breakdown: "شجرة 木 مع خط عند جذرها" }
      ]},
      { rad: "日", name: "الشمس والزمن (Sun)", pinyin: "rì", examples: [
        { ch: "明", py: "míng", ar: "مشرق / غداً", breakdown: "شمس 日 + قمر 月 = إشراق!" },
        { ch: "早", py: "zǎo", ar: "صباح / مبكر", breakdown: "الشمس 日 ترتفع فوق العشب 十" },
        { ch: "时", py: "shí", ar: "وقت", breakdown: "شمس 日 + قياس 寸" }
      ]}
    ],

    // #37 Synonym Nuance Spectrum
    synonyms: [
      { lang: "de", concept: "جميل / رائع", items: [
        { w: "hübsch", level: "لطيف المظهر", desc: "جمال ناعم وأنيق (للأشخاص أو التفاصيل الصغيرة)." },
        { w: "schön", level: "جميل (عام)", desc: "الكلمة الأكثر استخداماً للجمال اليومي والطقس والموسيقى." },
        { w: "wunderschön", level: "فائق الجمال", desc: "جمال ساحر يثير الإعجاب والدهشة." },
        { w: "herrlich", level: "بديع / مهيب", desc: "تُستخدم للطبيعة واللحظات الفاخرة والأجواء الراقية." }
      ]},
      { lang: "fr", concept: "يحب / يعشق", items: [
        { w: "apprécier", level: "يُقدّر (رسمي)", desc: "إعجاب مهذّب ومتزن في العمل والمحادثات الراقية." },
        { w: "aimer bien", level: "يرتاح لـ / يُعجب بـ", desc: "مع الأشخاص تعني صداقة ومودّة (تخفف من قوة الحب الرومانسي!)." },
        { w: "aimer", level: "يحب", desc: "للأشياء «يحب»، ومع الأشخاص «يحب بعمق»." },
        { w: "adorer", level: "يعشق بجنون", desc: "حماس شديد لطعام أو أغنية أو مكان." }
      ]},
      { lang: "it", concept: "سعيد / فرحان", items: [
        { w: "contento", level: "راضٍ ومسرور", desc: "سعادة هادئة لنتيجة أو موقف يومي." },
        { w: "felice", level: "سعيد بعمق", desc: "سعادة قلبية حقيقية وطويلة الأمد." },
        { w: "entusiasta", level: "متحمّس جداً", desc: "فرح ممزوج بالطاقة والحماس لمشروع جديد." }
      ]},
      { lang: "ru", concept: "كبير / عظيم", items: [
        { w: "большой", level: "كبير (حجم)", desc: "اللفظ القياسي للحجم المادي (بيت كبير، مدينة كبيرة)." },
        { w: "огромный", level: "ضخم / هائل", desc: "أكبر بكثير من المعتاد — يثير الدهشة." },
        { w: "великий", level: "عظيم (قيمة)", desc: "للعظمة التاريخية والأدبية (كاتب عظيم، موسيقار عظيم)." }
      ]},
      { lang: "zh", concept: "ينظر / يشاهد", items: [
        { w: "看 (kàn)", level: "ينظر / يقرأ / يشاهد", desc: "الفعل الأشمل للنظر والقراءة ومشاهدة الأفلام." },
        { w: "欣赏 (xīnshǎng)", level: "يتذوّق / يستمتع بـ", desc: "تأمّل الفن أو الموسيقى أو الأدب بإعجاب." },
        { w: "观察 (guānchá)", level: "يُلاحظ بدقة", desc: "مراقبة علمية أو تفصيلية دقيقة." }
      ]}
    ],

    // #38 Proverb Matcher with Arabic
    proverbs: [
      { lang: "de", orig: "Übung macht den Meister.", tr: "Ü-bung macht den Meis-ter", arEquiv: "التكرار يعلّم الشطّار / الممارسة تصنع الإتقان", literal: "التدريب يصنع الأستاذ الماهر" },
      { lang: "de", orig: "Morgenstund hat Gold im Mund.", tr: "Mor-gen-stund hat Gold im Mund", arEquiv: "البركة في البكور", literal: "ساعة الصباح تحمل ذهباً في فمها" },
      { lang: "fr", orig: "Petit à petit, l'oiseau fait son nid.", tr: "Pe-tit à pe-tit, l'oi-seau fait son nid", arEquiv: "قطرة فوق قطرة تصبح بحراً", literal: "شيئاً فشيئاً يبني الطائر عشّه" },
      { lang: "fr", orig: "Après la pluie, le beau temps.", tr: "A-près la pluie, le beau temps", arEquiv: "إن مع العسر يسراً", literal: "بعد المطر يأتي الطقس الجميل" },
      { lang: "it", orig: "Chi va piano, va sano e va lontano.", tr: "Chi va pia-no, va sa-no e va lon-ta-no", arEquiv: "في التأني السلامة", literal: "من يمشي بهدوء يصل سالماً ويذهب بعيداً" },
      { lang: "it", orig: "L'appetito vien mangiando.", tr: "L'ap-pe-ti-to vien man-gian-do", arEquiv: "الشهية تأتي مع الأكل (والحماس يأتي بالبدء)", literal: "تفتح الشهية أثناء الأكل" },
      { lang: "ru", orig: "Повторение — мать учения.", tr: "Pov-to-re-ni-ye — mat' u-che-ni-ya", arEquiv: "التكرار أمّ التعلّم", literal: "المراجعة هي أمّ العلم" },
      { lang: "ru", orig: "Тише едешь — дальше будешь.", tr: "Ti-she ye-desh — dal-she bu-desh", arEquiv: "من تأنّى نال ما تمنّى", literal: "كلما قدتَ أهدأ وصلتَ أبعد" },
      { lang: "zh", orig: "千里之行，始于足下。", tr: "Qiān lǐ zhī xíng, shǐ yú zú xià", arEquiv: "رحلة الألف ميل تبدأ بخطوة واحدة", literal: "مسيرة الألف ميل تبدأ من تحت قدمك" },
      { lang: "zh", orig: "温故而知新。", tr: "Wēn gù ér zhī xīn", arEquiv: "مراجعة القديم تفتح أبواب الجديد", literal: "بتدفئة القديم تكتشف الجديد (كونفوشيوس)" }
    ],

    // #40 Collocations Dictionary
    collocations: [
      { lang: "de", phrase: "eine Entscheidung treffen", wrong: "❌ eine Entscheidung machen", ar: "يتخذ قراراً", ex: "Wir müssen heute eine Entscheidung treffen." },
      { lang: "de", phrase: "eine Frage stellen", wrong: "❌ eine Frage fragen", ar: "يطرح سؤالاً", ex: "Darf ich Ihnen eine Frage stellen?" },
      { lang: "fr", phrase: "prendre une décision", wrong: "❌ faire une décision", ar: "يتخذ قراراً", ex: "Il est temps de prendre une décision." },
      { lang: "fr", phrase: "poser une question", wrong: "❌ demander une question", ar: "يطرح سؤالاً", ex: "Puis-je vous poser une question ?" },
      { lang: "it", phrase: "fare una passeggiata", wrong: "❌ prendere una passeggiata", ar: "يذهب في نزهة مشياً", ex: "Stasera facciamo una passeggiata in centro." },
      { lang: "it", phrase: "prendere un caffè", wrong: "❌ bere un caffè (أقل طبيعية للطلب)", ar: "يتناول قهوة", ex: "Andiamo a prendere un caffè insieme?" },
      { lang: "ru", phrase: "принять решение", wrong: "❌ сделать решение", ar: "يتخذ قراراً", ex: "Мне нужно принять важное решение." },
      { lang: "ru", phrase: "задать вопрос", wrong: "❌ спросить вопрос", ar: "يطرح سؤالاً", ex: "Можно задать вам один вопрос?" },
      { lang: "zh", phrase: "做决定 (zuò juédìng)", wrong: "❌ 拿决定", ar: "يتخذ قراراً", ex: "我已经做好决定了。" },
      { lang: "zh", phrase: "看书 (kàn shū)", wrong: "❌ 读书 (رسمية للدراسة)", ar: "يقرأ كتاباً", ex: "我喜欢在安静的咖啡馆看书。" }
    ],

    // #51 Hanzi Stroke Order Guide (interactive SVG paths)
    hanziStrokes: [
      { ch: "人", py: "rén", ar: "إنسان", strokes: ["M 52 16 Q 44 58 20 86", "M 47 46 Q 62 68 82 86"] },
      { ch: "大", py: "dà", ar: "كبير", strokes: ["M 18 42 L 82 42", "M 50 14 Q 46 58 18 86", "M 50 44 Q 65 68 84 86"] },
      { ch: "日", py: "rì", ar: "شمس / يوم", strokes: ["M 28 18 L 28 84", "M 28 18 L 72 18 L 72 84", "M 28 50 L 72 50", "M 28 84 L 72 84"] },
      { ch: "水", py: "shuǐ", ar: "ماء", strokes: ["M 50 14 L 50 86 L 40 76", "M 18 46 L 38 46 L 20 76", "M 78 34 L 56 50", "M 52 46 Q 68 68 84 80"] },
      { ch: "心", py: "xīn", ar: "قلب", strokes: ["M 22 52 Q 18 68 14 76", "M 32 48 Q 36 82 68 80 L 74 68", "M 50 32 L 56 46", "M 76 42 L 86 58"] },
      { ch: "山", py: "shān", ar: "جبل", strokes: ["M 50 16 L 50 82", "M 22 44 L 22 82 L 78 82", "M 78 44 L 78 86"] }
    ],

    // #52 Russian Cursive (Пропись) vs Printed Trainer
    russianCursive: [
      { print: "т", cursive: "т", trap: "في الخط المتصل تبدو كحرف m الإنجليزي!", ex: "тетрадь (دفتر)" },
      { print: "г", cursive: "г", trap: "تبدو كقوس ناعم مائل مثل r المقلوبة!", ex: "город (مدينة)" },
      { print: "д", cursive: "д", trap: "تُكتب كحرف g اللاتيني بذيل للأسفل!", ex: "дом (منزل)" },
      { print: "и", cursive: "и", trap: "تبدو مثل حرف u الإنجليزي!", ex: "мир (سلام / عالم)" },
      { print: "п", cursive: "п", trap: "تبدو مثل حرف n الإنجليزي!", ex: "привет (مرحباً)" },
      { print: "ш", cursive: "ш", trap: "ثلاثة أقواس مفتوحة للأعلى مثل w عريضة!", ex: "школа (مدرسة)" },
      { print: "лилия", cursive: "лилия", trap: "تحدّي مشهور في الخط الروسي: زنبق!", ex: "تدرّب على تمييز سنّ البداية في л" },
      { print: "шиншилла", cursive: "шиншилла", trap: "أشهر كلمة اختبار للخط الروسي المتصل (شينشيلا)!", ex: "عدّ الأقواس بدقة!" }
    ],

    // #57 Real-Life Message Templates
    templates: [
      {
        title: "حجز طاولة في مطعم (Restaurant Reservation)",
        de: "Guten Tag, ich möchte gern einen Tisch für zwei Personen heute Abend um 19 Uhr reservieren.",
        fr: "Bonjour, je voudrais réserver une table pour deux personnes ce soir à 19 heures, s'il vous plaît.",
        it: "Buongiorno, vorrei prenotare un tavolo per due persone stasera alle 19, per favore.",
        ru: "Здравствуйте! Я хотел(а) бы забронировать столик на двоих сегодня на 19:00.",
        zh: "您好，我想预订今晚七点钟两个人的座位，谢谢。"
      },
      {
        title: "رسالة تعارف مهذبة في العمل (Professional Intro)",
        de: "Sehr geehrte Damen und Herren, mein Name ist … Ich freue mich sehr auf unsere Zusammenarbeit.",
        fr: "Bonjour, je m'appelle … Je suis ravi(e) de collaborer avec vous sur ce projet.",
        it: "Gentile team, mi chiamo … È un vero piacere iniziare questa collaborazione con voi.",
        ru: "Добрый день! Меня зовут … Очень рад(а) нашему сотрудничеству.",
        zh: "您好，我叫……，非常高兴能与您合作这个项目。"
      },
      {
        title: "السؤال عن الطريق بلطف (Asking Directions)",
        de: "Entschuldigung, könnten Sie mir bitte sagen, wie ich zum Hauptbahnhof komme?",
        fr: "Excusez-moi, pourriez-vous m'indiquer le chemin vers la gare, s'il vous plaît ?",
        it: "Mi scusi, potrebbe indicarmi la strada per la stazione centrale?",
        ru: "Извините, не подскажете, как пройти к главному вокзалу?",
        zh: "打扰一下，请问去中央火车站怎么走？"
      },
      {
        title: "الاعتذار اللبق عن التأخير (Polite Apology)",
        de: "Es tut mir sehr leid für die Verspätung! Ich bin in zehn Minuten da.",
        fr: "Je suis vraiment désolé(e) pour le retard ! J'arrive dans dix minutes.",
        it: "Mi dispiace moltissimo per il ritardo! Arrivo tra dieci minuti.",
        ru: "Прошу прощения за опоздание! Буду через десять минут.",
        zh: "非常抱歉迟到了！我十分钟后就到。"
      }
    ],

    // #71 Restaurant Menu Decoder
    menus: {
      de: [
        { dish: "Wiener Schnitzel", cat: "طبق رئيسي", ar: "شريحة لحم مقرمشة على الطريقة الفييناوية", tip: "غالباً من لحم العجل الأصلي إذا كُتب Wiener Schnitzel (بدون كلمة Schwein)." },
        { dish: "Käsespätzle", cat: "نباتي", ar: "معكرونة ألمانية بالجبن الذائب والبصل المحمّر", tip: "طبق دافئ وشهير جداً في جنوب ألمانيا." },
        { dish: "Apfelstrudel", cat: "حلويات", ar: "فطيرة التفاح بالقرفة مع صلصة الفانيليا", tip: "أشهر حلوى في مقاهي فيينا وميونخ." },
        { dish: "Stilles Wasser", cat: "مشروبات", ar: "ماء غير غازي", tip: "مهم جداً! لو طلبت «Wasser» فقط في ألمانيا سيحضرون ماءً فواراً!" }
      ],
      fr: [
        { dish: "Soupe à l'oignon", cat: "مقبلات", ar: "شوربة البصل الفرنسية بالجبن المحمّص", tip: "تُقدّم ساخنة مع قطعة خبز مقرمش فوقها." },
        { dish: "Ratatouille", cat: "نباتي", ar: "يخنة خضار بروفنسال (باذنجان، كوسة، طماطم)", tip: "طبق متوسطي صحي ولذيذ من جنوب فرنسا." },
        { dish: "Crème brûlée", cat: "حلويات", ar: "كريم كراميل فرنسي بطبقة سكر محروق مقرمش", tip: "اكسر طبقة السكر بالملعقة برفق." },
        { dish: "Une carafe d'eau", cat: "مشروبات", ar: "إبريق ماء مجاني للطاولة", tip: "حق مجاني في جميع مطاعم فرنسا." }
      ],
      it: [
        { dish: "Cacio e Pepe", cat: "باستا", ar: "باستا بجبن البيكورينو والفلفل الأسود فقط", tip: "كلاسيكية روما الخالدة — بسيطة وعبقرية." },
        { dish: "Risotto allo Zafferano", cat: "طبق أول", ar: "ريزوتو ميلانو بالزعفران الذهبي", tip: "تؤكل الباستا والريزوتو كـ Primo (طبق أول)." },
        { dish: "Tiramisù", cat: "حلويات", ar: "تيراميسو بالماسكاربوني والقهوة (تعني حرفياً: ارفع معنوياتي!)", tip: "تأكد من خلوه من الكحول بسؤال: Senza alcol?" },
        { dish: "Acqua naturale", cat: "مشروبات", ar: "ماء عادي غير غازي", tip: "عكس Acqua frizzante (غازي)." }
      ],
      ru: [
        { dish: "Борщ (Borscht)", cat: "شوربة", ar: "حساء الشمندر الأحمر التقليدي مع القشدة الحامضة", tip: "اسأل إن كان نباتياً أو بلحم البقر (говядина)." },
        { dish: "Блины (Blini)", cat: "مقبلات / حلوى", ar: "فطائر روسية رقيقة بالعسل أو المربى أو السلمون", tip: "مثالية للإفطار مع الشاي الأسود." },
        { dish: "Сырники (Syrniki)", cat: "إفطار / حلوى", ar: "فطائر الجبن القريش الدافئة بالعسل والتوت", tip: "أشهر إفطار روسي في المقاهي!" },
        { dish: "Чай с лимоном", cat: "مشروبات", ar: "شاي أسود ساخن بشريحة ليمون", tip: "طقس يومي أساسي في الضيافة الروسية." }
      ],
      zh: [
        { dish: "北京烤鸭 (Běijīng kǎoyā)", cat: "طبق رئيسي", ar: "بط بكين المشوي المقرمش مع الرقائق", tip: "يُلف مع البصل الأخضر وصلصة حلوة." },
        { dish: "小笼包 (Xiǎolóngbāo)", cat: "ديم سوم", ar: "زلابية شنغهاي المطهوة بالبخار المحشوة بالمرق", tip: "اقضم طرفها أولاً لتشرب المرق الساخن دون أن تحرق لسانك!" },
        { dish: "番茄炒蛋 (Fānqié chǎodàn)", cat: "طبق منزلي", ar: "بيض مقلي بالطماطم — الطبق المريح رقم 1 في الصين", tip: "طبق بسيط، نباتي، ومحبوب في كل بيت صيني." },
        { dish: "茉莉花茶 (Mòlìhuā chá)", cat: "مشروبات", ar: "شاي الياسمين العطري الدافئ", tip: "أرقى وألطف شاي صيني للمبتدئين." }
      ]
    },

    // #72 Virtual Audio Walks in the 5 Capitals
    cityWalks: [
      { city: "برلين • Berlin", lang: "de", spot: "من بوابة براندنبورغ إلى مقهى كرويتسبرغ", lines: [
        { orig: "Willkommen in Berlin! Wir stehen direkt vor dem Brandenburger Tor.", ar: "أهلاً بك في برلين! نقف الآن أمام بوابة براندنبورغ مباشرة." },
        { orig: "Hörst du die Straßenbahn? Links liegt ein kleines Buchcafé mit frischem Kaffee.", ar: "هل تسمع الترام؟ على اليسار مقهى كتب صغير تفوح منه رائحة القهوة الطازجة." },
        { orig: "Hier sagen die Berliner einfach: Einen Kaffee zum Mitnehmen, bitte!", ar: "هنا يقول أهل برلين ببساطة: قهوة سفري، من فضلك!" }
      ]},
      { city: "باريس • Paris", lang: "fr", spot: "على ضفاف نهر السين في الحي اللاتيني", lines: [
        { orig: "Bienvenue à Paris. Nous marchons doucement le long de la Seine au coucher du soleil.", ar: "أهلاً بك في باريس. نسير بهدوء بمحاذاة نهر السين عند غروب الشمس." },
        { orig: "Les bouquinistes ouvrent leurs boîtes vertes remplies de vieux romans français.", ar: "بائعو الكتب القدماء يفتحون صناديقهم الخضراء المليئة بالروايات الفرنسية العتيقة." },
        { orig: "Un croissant chaud sort de la boulangerie du coin — quelle soirée magnifique !", ar: "كرواسون دافئ يخرج من المخبز على الزاوية — يا لها من أمسية رائعة!" }
      ]},
      { city: "روما • Roma", lang: "it", spot: "من نافورة تريفي إلى ساحة نافونا", lines: [
        { orig: "Benvenuti a Roma! Senti il suono dell'acqua che scorre dalla Fontana di Trevi.", ar: "أهلاً بكم في روما! استمع لصوت الماء المتدفق من نافورة تريفي." },
        { orig: "Ogni vicolo nasconde una gelateria artigianale e una chiesa del Rinascimento.", ar: "كل زقاق يخفي محل جيلاتو يدوي وكنيسة من عصر النهضة." },
        { orig: "Prendiamo un gelato al pistacchio e guardiamo la piazza illuminata.", ar: "لنأخذ جيلاتو بالفستق ونتأمل الساحة المضاءة." }
      ]},
      { city: "سانت بطرسبرغ • Санкт-Петербург", lang: "ru", spot: "جادة نيفسكي في الليالي البيضاء", lines: [
        { orig: "Добро пожаловать в Санкт-Петербург! Сегодня белая ночь над рекой Невой.", ar: "أهلاً بك في سانت بطرسبرغ! الليلة ليلة بيضاء فوق نهر نيفا." },
        { orig: "Мосты медленно разводятся, а в окнах старинных дворцов горит мягкий свет.", ar: "الجسور تُرفع ببطء، وفي نوافذ القصور العتيقة يتوهّج ضوء دافئ." },
        { orig: "Зайдём в книжный магазин «Дом книги» и выпьем горячего чая.", ar: "لندخل مكتبة «بيت الكتاب» ونشرب شاياً ساخناً." }
      ]},
      { city: "بكين • 北京", lang: "zh", spot: "أزقة الهوتونغ العريقة قرب بحيرة هوهي", lines: [
        { orig: "欢迎来到北京！我们正走在一座安静的老胡同里。", ar: "أهلاً بك في بكين! نحن نسير الآن في زقاق هوتونغ قديم وهادئ." },
        { orig: "院子里的红灯笼轻轻摇晃，空气里有茉莉花茶的香味。", ar: "الفوانيس الحمراء في الفناء تتمايل برفق، وفي الهواء عبير شاي الياسمين." },
        { orig: "傍晚的湖边有人在拉二胡，听起来像一首古老的诗。", ar: "وعند البحيرة مساءً يعزف أحدهم على الإرهو، فيبدو الصوت كقصيدة قديمة." }
      ]}
    ],

    // #73 Slow Daily News Briefs
    slowNews: [
      { lang: "de", tag: "علوم وبيئة", title: "Mehr Nachtzüge verbinden europäische Städte", text: "Immer mehr Reisende in Deutschland wählen den Nachtzug statt des Flugzeugs. Es ist ruhig, bequem und besser für das Klima.", ar: "يزداد عدد المسافرين في ألمانيا الذين يختارون القطارات الليلية بدلاً من الطائرات لأنها هادئة ومريحة وصديقة للمناخ." },
      { lang: "fr", tag: "ثقافة وأدب", title: "Les librairies indépendantes attirent les jeunes lecteurs", text: "À Paris et à Lyon, les jeunes redécouvrent le plaisir des livres en papier et des clubs de lecture du week-end.", ar: "في باريس وليون، يعيد الشباب اكتشاف متعة الكتب الورقية ونوادي القراءة في عطلة نهاية الأسبوع." },
      { lang: "it", tag: "فنون وتراث", title: "Nuovi musei serali aperti sotto le stelle a Firenze", text: "Quest'estate, molti musei storici di Firenze aprono fino a mezzanotte con musica classica dal vivo nei cortili.", ar: "هذا الصيف تفتح متاحف تاريخية في فلورنسا أبوابها حتى منتصف الليل مع موسيقى كلاسيكية حية في الأفنية." },
      { lang: "ru", tag: "موسيقى ومسرح", title: "Сезон классической музыки открылся в Петербурге", text: "В этом месяце филармония приглашает слушателей на вечера Чайковского и Рахманинова при свечах.", ar: "هذا الشهر تدعو الأوركسترا الفيلهارمونية المستمعين لأمسيات تشايكوفسكي ورحمانينوف على ضوء الشموع." },
      { lang: "zh", tag: "تكنولوجيا وحياة", title: "高速列车让城市之间的周末旅行更轻松", text: "现在从上海到杭州只需要不到一个小时，许多家庭喜欢在周末去西湖喝茶散步。", ar: "أصبح السفر من شنغهاي إلى هانغتشو يستغرق أقل من ساعة، وتحب الكثير من العائلات شرب الشاي والمشي حول البحيرة الغربية." }
    ],

    // #74 Movie Scene Breakdowns
    movieScenes: [
      { lang: "fr", film: "Le Fabuleux Destin d'Amélie Poulain (2001)", quote: "Sans toi, les émotions d'aujourd'hui ne seraient que la peau morte des émotions d'autrefois.", ar: "بدونك، لن تكون مشاعر اليوم سوى قشرة ذابلة لمشاعر الأمس.", note: "تعبير «ne … que» يعني «فقط / ليس إلا» — من أجمل التراكيب الأدبية الفرنسية!" },
      { lang: "it", film: "Nuovo Cinema Paradiso (1988)", quote: "Qualunque cosa farai, amala, come amavi la cabina del Paradiso quando eri picciriddu.", ar: "مهما كان ما ستفعله، أحبّه كما أحببت غرفة العرض حين كنت صغيراً.", note: "كلمة «picciriddu» من اللهجة الصقلية وتعني «طفل صغير» (بالإيطالية القياسية: piccolo)." },
      { lang: "de", film: "Das Leben der Anderen (2006)", quote: "Kann jemand, der diese Musik wirklich gehört hat, ein schlechter Mensch sein?", ar: "هل يمكن لشخص استمع حقاً لهذه الموسيقى أن يكون إنساناً سيئاً؟", note: "لاحظ كيف يذهب الفعل المساعد (sein) إلى آخر الجملة بسبب الفعل الناقص (Kann)." },
      { lang: "ru", film: "Солярис • Solaris (1972)", quote: "Человеку нужен человек.", ar: "الإنسان يحتاج إلى إنسان.", note: "الحالة المقصودة (Dative): Человеку (للإنسان) + нужен (يحتاج) — أوجز وأعمق جملة في السينما الروسية." },
      { lang: "zh", film: "花样年华 • In the Mood for Love (2000)", quote: "如果我多一张船票，你会不会跟我一起走？", ar: "لو كان لدي تذكرة سفينة إضافية، هل كنتِ ستأتين معي؟", note: "تركيب «会不会 (huì bu huì)» صيغة راقية ومهذبة للسؤال عن الاحتمال والرغبة." }
    ],

    // #75 Cultural Etiquette
    etiquette: [
      { lang: "de", icon: "🇩🇪", title: "آداب المواعيد والمخاطبة في ألمانيا", rules: ["الدقة في الموعد تعني الحضور قبل 5 دقائق؛ التأخير يُعد قلة احترام.", "استخدم صيغة الاحترام «Sie» مع الغرباء وزملاء العمل حتى يعرضوا عليك «Du».", "لا تُهنئ شخصاً بعيد ميلاده قبل اليوم نفسه أبداً — يُعتقد أنه يجلب سوء الحظ!"] },
      { lang: "fr", icon: "🇫🇷", title: "قاعدة «Bonjour» الذهبية في فرنسا", rules: ["ابدأ كل دخول لمحل أو مطعم بكلمة «Bonjour» قبل أي سؤال — وإلا سيبدو كلامك جافاً.", "استخدم «Vous» مع الجميع خارج دائرة الأصدقاء المقربين.", "تناول الخبز بيدك بقطعه لقماً صغيرة بدلاً من قضمه كاملاً على المائدة."] },
      { lang: "it", icon: "🇮🇹", title: "طقوس القهوة والمائدة في إيطاليا", rules: ["الكابتشينو مشروب صباحي فقط (قبل 11 صباحاً)؛ بعد الغداء اطلب Espresso أو Macchiato.", "احتفظ بالتواصل البصري والابتسامة الدافئة — الإيطاليون يقدّرون الحضور الحيوي.", "لا تضع جبن البارميزان فوق أطباق المأكولات البحرية!"] },
      { lang: "ru", icon: "🇷🇺", title: "الضيافة والصدق في الثقافة الروسية", rules: ["لا يبتسم الروس للغرباء في الشارع بشكل مصطنع، لكن ابتسامتهم للأصدقاء دافئة وصادقة جداً.", "اخلع حذاءك عند دخول أي منزل روسي، وخذ معك حلوى أو شوكولاتة أو زهوراً فردية العدد.", "إياك أن تهدي عدداً زوجياً من الزهور (العدد الزوجي للجنازات فقط — أهدِ 3 أو 5 أو 7!)."] },
      { lang: "zh", icon: "🇨🇳", title: "الأدب والاحترام في الصين", rules: ["قدّم واستلم بطاقات العمل أو الهدايا بكلتا يديك احتراماً.", "لا تغرز عيدان الأكل عمودياً في وعاء الأرز أبداً (تشبه طقوس البخور الجنائزية).", "عند سكب الشاي لك، انقر برفق بإصبعين على الطاولة كإشارة صامتة للشكر!"] }
    ],

    // #76 Formal vs Casual Register Switcher
    registers: [
      { lang: "de", formal: "Könnten Sie mir bitte helfen?", casual: "Kannst du mir kurz helfen?", ar: "هل يمكنك مساعدتي من فضلك؟" },
      { lang: "de", formal: "Wie geht es Ihnen?", casual: "Wie geht's? / Alles klar?", ar: "كيف حالك؟" },
      { lang: "fr", formal: "Pourriez-vous répéter, s'il vous plaît ?", casual: "Tu peux répéter, s'te plaît ?", ar: "هل يمكنك الإعادة؟" },
      { lang: "fr", formal: "Je suis enchanté de faire votre connaissance.", casual: "Ravi de te rencontrer !", ar: "سعيد جداً بلقائك!" },
      { lang: "it", formal: "Mi scusi, può parlare più lentamente?", casual: "Scusa, puoi parlare più piano?", ar: "عذراً، هل يمكنك التحدث أبطأ؟" },
      { lang: "ru", formal: "Вы не могли бы подсказать?", casual: "Слушай, подскажи пожалуйста?", ar: "هل تفضّلت بإرشادي؟" },
      { lang: "zh", formal: "请问，您贵姓？ (Qǐngwèn, nín guìxìng?)", casual: "你叫什么名字？ (Nǐ jiào shénme míngzi?)", ar: "ما اسمك الكريم؟" }
    ],

    // #77 Cultural Festivals Calendar
    festivals: [
      { month: "يناير / فبراير", lang: "zh", name: "رأس السنة الصينية (春节 Chūnjié)", desc: "أكبر عيد عائلي في الصين: الفوانيس الحمراء، الزلابية، وعبارة 新年快乐 (سنة سعيدة)." },
      { month: "فبراير", lang: "it", name: "كرنفال البندقية (Carnevale di Venezia)", desc: "أقنعة تاريخية ساحرة وأزياء عصر النهضة على ضفاف القنوات." },
      { month: "مارس", lang: "ru", name: "ماسلينيتسا (Масленица)", desc: "مهرجان توديع الشتاء واستقبال الربيع بفطائر «بليني» الذهبية كقرص الشمس." },
      { month: "يونيو", lang: "fr", name: "عيد الموسيقى (Fête de la Musique)", desc: "في 21 يونيو تتحول كل شوارع وساحات فرنسا إلى مسارح موسيقية مجانية حية!" },
      { month: "سبتمبر / أكتوبر", lang: "de", name: "مهرجان الخريف الثقافي ومعرض فرانكفورت للكتاب", desc: "أكبر معرض عالمي للكتب في فرانكفورت، وموسم القراءة والمقاهي الدافئة." }
    ],

    // #78 Native Podcasts Directory
    podcasts: [
      { lang: "de", name: "Easy German Podcast", level: "A2–B2", topic: "الحياة اليومية في ألمانيا بنطق واضح وطبيعي", url: "https://www.easygerman.org/podcast" },
      { lang: "de", name: "Slow German mit Annik Rubens", level: "A1–B1", topic: "ثقافة وتاريخ ألمانيا بسرعة مريحة للمبتدئين", url: "https://slowgerman.com/" },
      { lang: "fr", name: "InnerFrench (Hugo Cotton)", level: "A2–B2", topic: "أشهر بودكاست فرنسي بوضوح استثنائي ومواضيع عميقة", url: "https://innerfrench.com/podcast/" },
      { lang: "it", name: "Podcast Italiano (Davide Gemello)", level: "A2–B2", topic: "الثقافة والأدب والحياة الإيطالية ببطء ووضوح", url: "https://podcastitaliano.com/" },
      { lang: "ru", name: "Russian With Max", level: "A2–B2", topic: "حكايات يومية وثقافة روسية بلغة حيّة وطبيعية", url: "https://russianwithmax.com/" },
      { lang: "zh", name: "TeaTime Chinese (茶歇中文)", level: "A2–B1", topic: "حلقات هادئة وقصيرة بالماندرين الصافي حول الحياة والثقافة", url: "https://teatimechinese.com/" }
    ],

    // #79 Interactive Travel Scenarios
    travelScenarios: [
      {
        id: "airport",
        title: "✈️ في المطار والجوازات",
        steps: [
          { prompt: "يسألك موظف الجوازات عن غرض الزيارة:", options: [
            { lang: "de", text: "Ich bin als Tourist hier und bleibe eine Woche.", ar: "أنا هنا للسياحة وسأبقى أسبوعاً." },
            { lang: "fr", text: "Je suis ici pour le tourisme pendant une semaine.", ar: "أنا هنا للسياحة لمدة أسبوع." },
            { lang: "it", text: "Sono qui per turismo e resto una settimana.", ar: "أنا هنا للسياحة وسأبقى أسبوعاً." },
            { lang: "ru", text: "Я приехал(а) как турист на одну неделю.", ar: "جئت كسائح لمدة أسبوع واحد." },
            { lang: "zh", text: "我是来旅游的，会待一个星期。", ar: "جئت للسياحة وسأبقى أسبوعاً." }
          ]}
        ]
      },
      {
        id: "hotel",
        title: "🏨 تسجيل الدخول في الفندق",
        steps: [
          { prompt: "تخبر الاستقبال أن لديك حجزاً مسبقاً:", options: [
            { lang: "de", text: "Guten Tag, ich habe eine Reservierung auf meinen Namen.", ar: "طاب يومك، لدي حجز باسمي." },
            { lang: "fr", text: "Bonjour, j'ai une réservation à mon nom.", ar: "مرحباً، لدي حجز باسمي." },
            { lang: "it", text: "Buongiorno, ho una prenotazione a mio nome.", ar: "صباح الخير، لدي حجز باسمي." },
            { lang: "ru", text: "Здравствуйте, у меня забронирован номер.", ar: "مرحباً، لدي غرفة محجوزة." },
            { lang: "zh", text: "您好，我提前预订了房间。", ar: "مرحباً، حجزت غرفة مسبقاً." }
          ]}
        ]
      },
      {
        id: "cafe",
        title: "☕ في مقهى كلاسيكي",
        steps: [
          { prompt: "تطلب قهوتك وكتابك بيدك:", options: [
            { lang: "de", text: "Einen Cappuccino und ein Stück Apfelkuchen, bitte.", ar: "كابتشينو وقطعة كيك تفاح، من فضلك." },
            { lang: "fr", text: "Un café allongé et un croissant, s'il vous plaît.", ar: "قهوة أمريكانو وكرواسون، من فضلك." },
            { lang: "it", text: "Un caffè macchiato e un cornetto, per favore.", ar: "قهوة ماكياتو وكرواسون، من فضلك." },
            { lang: "ru", text: "Капучино и один сырник, пожалуйста.", ar: "كابتشينو وفطيرة جبن دافئة، من فضلك." },
            { lang: "zh", text: "请给我一杯拿铁和一壶茉莉花茶。", ar: "من فضلك كوب لاتيه وإبريق شاي ياسمين." }
          ]}
        ]
      }
    ],

    // #80 Interactive Regional Dialect Map Cards
    dialectMap: [
      { region: "🇩🇪 ألمانيا • برلين ↔ ميونخ ↔ فيينا ↔ زيورخ", phraseAr: "«مرحباً»", variants: [
        { place: "برلين (شمال)", say: "Hallo / Moin!", lang: "de-DE" },
        { place: "ميونخ وفيينا", say: "Servus! / Grüß Gott!", lang: "de-AT" },
        { place: "زيورخ (سويسرا)", say: "Grüezi!", lang: "de-CH" }
      ]},
      { region: "🇫🇷 الفرانكوفونية • باريس ↔ مونتريال ↔ بروكسل", phraseAr: "«رقم 90 / صباح الخير»", variants: [
        { place: "باريس", say: "Quatre-vingt-dix (4×20+10)", lang: "fr-FR" },
        { place: "بلجيكا وسويسرا", say: "Nonante (أسهل بكثير!)", lang: "fr-BE" },
        { place: "كيبيك (كندا)", say: "Allô! Bienvenue!", lang: "fr-CA" }
      ]},
      { region: "🇮🇹 إيطاليا • ميلانو ↔ روما ↔ نابولي", phraseAr: "«كيف الحال / رائع»", variants: [
        { place: "روما", say: "Daje! Come stai?", lang: "it-IT" },
        { place: "ميلانو (الشمال)", say: "Ciao, tutto bene?", lang: "it-IT" },
        { place: "نابولي (الجنوب)", say: "Guagliò! Che bello!", lang: "it-IT" }
      ]},
      { region: "🇨🇳 الصين • بكين ↔ تايبيه ↔ هونغ كونغ", phraseAr: "«شكراً / كيف حالك»", variants: [
        { place: "بكين (ماندرين)", say: "谢谢 (Xièxie) / 你好", lang: "zh-CN" },
        { place: "تايبيه (تايوان)", say: "謝謝你喔 (نبرة ناعمة)", lang: "zh-TW" },
        { place: "هونغ كونغ (كانتونية)", say: "唔該 / 多謝 (M̀hgōi)", lang: "zh-HK" }
      ]},
      { region: "🇷🇺 روسيا • موسكو ↔ سانت بطرسبرغ", phraseAr: "«مدخل البناية / الكعكة»", variants: [
        { place: "موسكو", say: "Подъезд (مدخل) • Пончик", lang: "ru-RU" },
        { place: "سانت بطرسبرغ", say: "Парадная (مدخل فخم) • Пышка", lang: "ru-RU" }
      ]}
    ]
  };
})();
