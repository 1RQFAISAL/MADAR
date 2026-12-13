/* MADAR 100-World Atlas — 🇬🇧 ENGLISH C1 (20 Handcrafted Interactive Worlds: #1–#20) */
window.MADAR_ATLAS_WORLDS = window.MADAR_ATLAS_WORLDS || [];
window.MADAR_ATLAS_WORLDS.push(
  {
    id: 1, lang: "en", bcp: "en-GB", city: "اسكتلندا · منارة نيست بوينت", titleAr: "منارة اسكتلندا — شعاع اليقين والاحتمال (C1)",
    interest: "قواعد ذكية", mechanic: "beam", weather: "fog", landmark: "lighthouse",
    palette: ["#091726", "#163554", "#f5c451", "#f4f7fb"],
    prompt: "حرّك شعاع المنارة عبر الضباب ليتحوّل المعنى من الاحتمال الحذر إلى الترجيح ثم اليقين القاطع:",
    states: [
      { label: "احتمال حذر (25%)", phrase: "The storm might arguably delay the northern ferry.", ar: "قد تؤخّر العاصفة العبّارة الشمالية على الأرجح.", note: "«might arguably» قمة التخفيف الأكاديمي في C1." },
      { label: "ترجيح قوي (65%)", phrase: "The weather system is poised to disrupt coastal routes.", ar: "المنظومة الجوية توشك أن تُربك المسارات الساحلية.", note: "«is poised to» تركيب C1 راقٍ للتوقع الوشيك." },
      { label: "يقين قاطع (100%)", phrase: "The gale unequivocally confirms an overnight suspension.", ar: "العاصفة تؤكد بلا أدنى شك تعليق الرحلات طوال الليل.", note: "«unequivocally confirms» أقوى صيغة يقين رسمي." }
    ],
    story: "على جروف جزيرة سكاي الاسكتلندية، يتبدّل الطقس كل عشر دقائق؛ لذا طوّرت الإنجليزية البريطانية درجات دقيقة جداً للتعبير عن الشك واليقين دون مبالغة.",
    tradition: "عرف لغوي أكاديمي: البريطانيون يفضّلون التدرّج الدقيق في الجزم، بينما المبالغة العاطفية تُعدّ أقل احترافية في تقارير C1.",
    vocab: [["arguably", "على نحو قابل للنقاش", "C1"], ["poised to", "على وشك أن", "C1"], ["unequivocally", "بلا أدنى لبس", "C2"]],
    socratic: { q: "أي عبارة أنسب لتقرير رسمي حذر: «will definitely» أم «is poised to»؟", a: "«is poised to» لأنها تنقل قوة التوقع بأناقة أكاديمية دون مجازفة مطلقة." }
  },
  {
    id: 2, lang: "en", bcp: "en-GB", city: "أوكسفورد · مكتبة بودليان", titleAr: "مكتبة أوكسفورد — ميزان الأدب البريطاني المُبطّن",
    interest: "أدب وفكر", mechanic: "distance", weather: "rain", landmark: "spires",
    palette: ["#10241c", "#1e4334", "#d9a954", "#f7f3ea"],
    prompt: "اسحب مؤشر اللباقة البريطانية لتلاحظ كيف يتحوّل الرفض المباشر إلى «Understatement» نخبوي:",
    states: [
      { label: "مباشر (B1)", phrase: "I do not agree with your main point at all.", ar: "لا أتفق مع نقطتك الرئيسية إطلاقاً.", note: "صحيح نحوياً لكنه يبدو حاداً جداً في نقاش أوكسفورد." },
      { label: "متوازن (B2)", phrase: "I see your reasoning, though I have some reservations.", ar: "أفهم منطقك، غير أن لديّ بعض التحفظات.", note: "«reservations» كلمة مهذّبة ممتازة للاعتراض." },
      { label: "أوكسفورد C1", phrase: "With respect, that conclusion strikes me as somewhat premature.", ar: "مع كامل التقدير، يبدو لي هذا الاستنتاج متسرّعاً بعض الشيء.", note: "«strikes me as somewhat premature» رفض قاطع بغلاف حريري!" }
    ],
    story: "في قاعات المناظرات بأوكسفورد، القوة ليست في رفع الصوت بل في هدوء العبارة؛ كلما كان نقدك أهدأ وأدقّ كان أثره أعمق.",
    tradition: "تقليد ثقافي بريطاني: اللباقة المبطّنة (Understatement) متجذّرة في الأكاديميا البريطانية، لكنها قد تختلف في البيئات الأمريكية المباشرة.",
    vocab: [["reservations", "تحفّظات", "C1"], ["premature", "سابق لأوانه", "C1"], ["with respect", "مع كامل التقدير", "B2"]],
    socratic: { q: "ماذا يقصد أستاذ بريطاني حين يقول «That's a rather brave assumption»؟", a: "يقصد غالباً أن الافتراض محفوف بالمخاطر أو غير مدعوم بأدلة كافية، لكن بأسلوب مهذّب!" }
  },
  {
    id: 3, lang: "en", bcp: "en-GB", city: "لندن · مترو الأنفاق (Tube)", titleAr: "مترو لندن — بوصلة الاعتذار والازدحام",
    interest: "حياة يومية", mechanic: "compass", weather: "rain", landmark: "metro",
    palette: ["#161b29", "#283149", "#e05252", "#f5f7fa"],
    prompt: "اختر اتجاه الموقف داخل مترو لندن لترى العبارة الأصيلة التي يقولها أهل لندن:",
    states: [
      { label: "عبور ممر مزدحم", phrase: "Sorry — just squeezing past you there, cheers!", ar: "عفواً — سأمرّ من جانبك بسرعة، شكراً!", note: "«cheers» في لندن تعني شكراً الودودة في اليوميات." },
      { label: "اصطدام خفيف", phrase: "Oh, terribly sorry — my fault entirely!", ar: "أوه، أعتذر بشدة — خطئي بالكامل!", note: "في لندن يعتذر الطرفان حتى لو لم يكن أحدهما المخطئ!" },
      { label: "سؤال عن المحطة", phrase: "Excuse me, does this branch call at South Kensington?", ar: "عفواً، هل يتوقف هذا المسار في ساوث كنسينغتون؟", note: "الفعل «call at» هو اللفظ البريطاني الأصيل لتوقف القطار." },
      { label: "الوقوف على السلم", phrase: "Mind standing on the right? Folks are rushing through.", ar: "هلا وقفت على اليمين؟ الناس يمرون مسرعين من اليسار.", note: "الوقوف يميناً والمشي يساراً قاعدة مقدّسة في لندن." }
    ],
    story: "مترو لندن هو أقدم شبكة أنفاق في العالم (1863)، وله لغة صامتة من الاحترام الصارم للمساحة الشخصية والوقوف على يمين السلم الكهربائي.",
    tradition: "تقليد محلي صارم: الوقوف على يمين السلم الكهربائي وتجنّب التحديق في الغرباء قاعدة اجتماعية حقيقية في لندن، وليست مجرد ذوق شخصي.",
    vocab: [["call at", "يتوقف عند (محطة)", "C1"], ["squeezing past", "المرور من ممر ضيق", "B2"], ["cheers", "شكراً (بريطانية يومية)", "B1"]],
    socratic: { q: "ما الفعل البريطاني الأصيل الذي يُستخدم في إعلانات القطارات بمعنى «يتوقف في المحطة»؟", a: "«call at» — مثل: This train calls at Oxford and Reading." }
  },
  {
    id: 4, lang: "en", bcp: "en-GB", city: "إدنبرة · مكتبة فيكتوريا القديمة", titleAr: "إدنبرة — راديو مستويات اللغة (شارع ← أدب)",
    interest: "أدب وفكر", mechanic: "radio", weather: "fog", landmark: "bookshop",
    palette: ["#20171d", "#3d2b36", "#d89c60", "#f8f2eb"],
    prompt: "حرّك مؤشر التردد الثقافي لتسمع كيف تتبدل الفكرة نفسها من الشارع إلى الأدب الرفيع:",
    states: [
      { label: "88.0 · محادثة ودودة", phrase: "That book really got me hooked from page one.", ar: "هذا الكتاب شدّني بقوة من الصفحة الأولى.", note: "«got me hooked» طبيعية جداً للمحادثة اليومية." },
      { label: "96.5 · مراجعة صحفية", phrase: "The novel captivates readers with remarkable economy of style.", ar: "تأسر الرواية القرّاء باقتصاد مدهش في الأسلوب.", note: "«economy of style» مصطلح نقدي رفيع (C1)." },
      { label: "104.2 · نثر أدبي C2", phrase: "Its prose lingers like lantern-light over rain-slicked cobbles.", ar: "يبقى نثرها عالقاً كضوء فانوس فوق الحجارة المبللة بالمطر.", note: "استعارة حسية راقية مناسبة للكتابة الإبداعية." }
    ],
    story: "إدنبرة أول مدينة في العالم تُختار «مدينة للأدب» لدى اليونسكو؛ شوارعها الحجرية ألهمت أجيالاً من الروائيين والكتّاب.",
    tradition: "ذوق وتنوّع لغوي: لا يوجد مستوى واحد «صحيح» دائماً — براعة C1 هي اختيار التردد المناسب للموقف.",
    vocab: [["captivates", "يأسر الانتباه", "C1"], ["economy of style", "إيجاز الأسلوب ودقته", "C2"], ["lingers", "يبقى أثره طويلاً", "C1"]],
    socratic: { q: "هل نستخدم «got me hooked» في مقال أكاديمي أم في حديث ودي؟", a: "في حديث ودي فقط؛ أما في المقال الأكاديمي فنستخدم «captivates» أو «compels»." }
  },
  {
    id: 5, lang: "en", bcp: "en-GB", city: "كامبريدج · قاعة المناظرات", titleAr: "كامبريدج — نول الاستدراك والبرهان (IELTS 8)",
    interest: "دبلوماسية وأعمال", mechanic: "loom", weather: "sun", landmark: "spires",
    palette: ["#132632", "#224459", "#69c2b0", "#f3f8fa"],
    prompt: "ركّب خيوط الحجة الأكاديمية ثلاثية الطبقات لتصنع جملة بمستوى Band 8.5:",
    states: [
      { label: "الاستدراك (Concession)", phrase: "While short-term disruption remains undeniable,", ar: "في حين يظل الإرباك قصير المدى أمراً لا يُنكر،", note: "البدء بـ While يعطي توازناً وموضوعية فورية." },
      { label: "التحول (Pivot)", phrase: "the long-term intellectual dividend far outweighs it.", ar: "فإن العائد المعرفي بعيد المدى يفوقه بمراحل.", note: "«far outweighs» متلازمة C1 ذهبية." },
      { label: "البرهان (Evidence)", phrase: "Longitudinal evidence substantiates this trajectory consistently.", ar: "وتُثبت الدراسات الممتدة هذا المسار بثبات.", note: "«substantiates» أقوى من proves/shows." }
    ],
    story: "في كامبريدج، الحجة القوية لا تتجاهل الرأي المقابل بل تعترف بجزئيته أولاً ثم تتجاوزه ببرهان أعمق.",
    tradition: "معيار أكاديمي عالمي: بناء الفقرة بـ (استدراك ← تحول ← دليل) هو سرّ الدرجة العليا في كتابة C1 و IELTS.",
    vocab: [["undeniable", "لا يُنكر", "C1"], ["outweighs", "يفوق وزناً وأهمية", "C1"], ["substantiates", "يُثبت بالدليل", "C2"]],
    socratic: { q: "لماذا يرفع البدء بـ «While...» درجة مقالك في IELTS؟", a: "لأنه يُظهر جملة مركّبة وتفكيراً نقدياً متوازناً يعترف بوجهات النظر المتعددة." }
  },
  {
    id: 6, lang: "en", bcp: "en-GB", city: "يورك · بيت الشاي الإنجليزي", titleAr: "يورك — ساعة طقوس شاي الظهيرة (Afternoon Tea)",
    interest: "مقاهي وطعام", mechanic: "clock", weather: "sun", landmark: "cafe",
    palette: ["#2c1d18", "#50352a", "#e4b86a", "#fbf5ec"],
    prompt: "حرّك عقرب الساعة الإنجليزية لتعرف الفرق بين «Afternoon Tea» و«High Tea» والطلب المناسب:",
    states: [
      { label: "10:30 ص · Elevenses", phrase: "Shall we pause for a quick brew and a biscuit?", ar: "هل نأخذ استراحة سريعة لكوب شاي وبسكويت؟", note: "«a brew» لفظة بريطانية محبّبة لكوب الشاي." },
      { label: "15:30 م · Afternoon Tea", phrase: "May I have Earl Grey with warm scones and clotted cream?", ar: "هل لي بشاي إيرل غراي مع السكونز الدافئة والقشطة؟", note: "شاي الظهيرة الراقي يقدّم بين 3 و 5 عصراً." },
      { label: "18:30 م · High Tea", phrase: "We are having a hearty supper after a long day.", ar: "سنتناول عشاءً دسماً بعد يوم طويل.", note: "تاريخياً، High Tea وجبة عشاء كاملة للعمال لا شاي فاخراً!" }
    ],
    story: "كثيرون يخلطون بين High Tea و Afternoon Tea؛ في الأصل كان Afternoon Tea للصالونات الأرستقراطية الساعة 4 عصراً، بينما High Tea كان وجبة عشاء دسمة على طاولة عالية!",
    tradition: "تقليد محلي وذوق شخصي: هل تضع المربى أولاً أم القشطة على السكونز؟ في ديفون القشطة أولاً وفي كورنوال المربى أولاً — مجرد ذوق إقليمي لطيف!",
    vocab: [["brew", "كوب شاي طازج", "B2"], ["hearty", "مشبع ودافئ", "C1"], ["clotted cream", "قشطة إنجليزية كثيفة", "B2"]],
    socratic: { q: "أي التوقيتين يخص طقس شاي الظهيرة الكلاسيكي مع السكونز؟", a: "Afternoon Tea بين الساعة 3 و 5 عصراً." }
  },
  {
    id: 7, lang: "en", bcp: "en-GB", city: "غرينتش · المرصد الملكي", titleAr: "غرينتش — ساعة الأزمنة الدقيقة (Perfect Aspect)",
    interest: "قواعد ذكية", mechanic: "clock", weather: "stars", landmark: "spires",
    palette: ["#0b1324", "#182848", "#65d2ff", "#eef6ff"],
    prompt: "أدر عقرب غرينتش لترى كيف يغيّر الزمن التام (Perfect) معنى الجملة بالكامل:",
    states: [
      { label: "ماضٍ منتهٍ", phrase: "I studied English intensively in 2024.", ar: "درستُ الإنجليزية بشكل مكثّف عام 2024.", note: "حدث انتهى تماماً في زمن محدد بالماضي." },
      { label: "مضارع تام مستمر", phrase: "I have been refining my C1 style for months.", ar: "ما زلت أصقل أسلوبي في C1 منذ أشهر وحتى الآن.", note: "يربط الجهد الماضي بالحاضر المستمر." },
      { label: "مستقبل تام (C1)", phrase: "By December, I will have mastered academic writing.", ar: "بحلول ديسمبر سأكون قد أتقنتُ الكتابة الأكاديمية.", note: "«By + وقت + will have + V3» صيغة C1 رائعة للأهداف!" }
    ],
    story: "من خط طول الصفر في غرينتش يُقاس توقيت العالم؛ وفي الإنجليزية، اختيار الزمن الصحيح هو خط الطول الذي يحدد موقع الحدث في ذهن المستمع.",
    tradition: "قاعدة لغوية دقيقة: الإنجليزية البريطانية تستخدم المضارع التام (have just done) أكثر بكثير من الأمريكية.",
    vocab: [["refining", "يصقل ويحسّن بدقة", "C1"], ["intensively", "بشكل مكثّف", "B2"], ["trajectory", "مسار تطوّر", "C1"]],
    socratic: { q: "أكمل بهدفك: «By next year, I ___ reached C1 fluency.»", a: "«will have» — لأن الحدث سيكتمل قبل نقطة زمنية مستقبلية." }
  },
  {
    id: 8, lang: "en", bcp: "en-GB", city: "كورنوال · ساحل المدّ والجزر", titleAr: "كورنوال — مقياس تعبيرات البحر والحياة (Idioms)",
    interest: "مناخ وطبيعة", mechanic: "meter", weather: "waves", landmark: "lighthouse",
    palette: ["#0d222e", "#194357", "#5cd6c8", "#f0fbfa"],
    prompt: "ارفع منسوب المدّ لتنتقل من تعبير هادئ إلى عاصفة من التعابير الإنجليزية البحرية الأصيلة:",
    states: [
      { label: "مدّ هادئ", phrase: "It has been smooth sailing since we aligned our plan.", ar: "سارت الأمور بسلاسة تامة منذ أن وحّدنا خطتنا.", note: "«smooth sailing» تعبير بحري لليسر والانسيابية." },
      { label: "تيّار متقلّب", phrase: "We need to weather the storm before expanding.", ar: "نحتاج أن نصمد في وجه العاصفة قبل التوسّع.", note: "«weather the storm» الصمود الذكي حتى تمر الأزمة." },
      { label: "ذروة العاصفة", phrase: "All hands on deck — the tide is turning fast.", ar: "ليتكاتف الجميع الآن — مجرى الأمور يتغير بسرعة.", note: "«the tide is turning» تعبير راقٍ لتحول موازين القوى." }
    ],
    story: "لأن بريطانيا جزيرة بحرية، تسلّلت مئات التعبيرات البحرية إلى قلب الإنجليزية اليومية والتجارية والأدبية.",
    tradition: "تراث لغوي: فهم الاستعارات البحرية يفتح لك فهم الصحف البريطانية مثل The Economist و Financial Times.",
    vocab: [["weather the storm", "يصمد أمام الأزمة", "C1"], ["tide is turning", "تغيّر مجرى الأمور", "C1"], ["smooth sailing", "سير سلس بلا عقبات", "B2"]],
    socratic: { q: "ما معنى «weather» كفعل في عبارة «weather a crisis»؟", a: "تعني «يصمد ويعبر الأزمة بسلام»." }
  },
  {
    id: 9, lang: "en", bcp: "en-GB", city: "لندن · المتحف البريطاني", titleAr: "المتحف البريطاني — لوحة جذور الكلمات العربية والعالمية",
    interest: "أدب وفكر", mechanic: "builder", weather: "sun", landmark: "spires",
    palette: ["#1e1b16", "#3b3428", "#d4ae5e", "#faf6ee"],
    prompt: "اختر جذراً تاريخياً لتكتشف كيف دخلت هذه الكلمات إلى الإنجليزية ولغات العالم:",
    states: [
      { label: "Algorithm (عربي)", phrase: "Every modern algorithm honors Al-Khwarizmi's legacy.", ar: "كل خوارزمية حديثة تخلّد إرث العالم محمد بن موسى الخوارزمي.", note: "انتقلت من «الخوارزمي» عبر اللاتينية Algoritmi." },
      { label: "Admiral (عربي)", phrase: "The admiral charted a resilient maritime strategy.", ar: "رسم الأدميرال (أمير البحر) استراتيجية بحرية مرنة.", note: "من اللقب العربي «أمير البحر / أمير الرّحل»." },
      { label: "Tariff (عربي)", phrase: "The revised tariff reshaped continental trade.", ar: "أعادت التعرفة الجمركية المعدّلة تشكيل التجارة القارية.", note: "من العربية «تعريفة» عبر الإيطالية والفرنسية!" },
      { label: "Zenith (عربي)", phrase: "Her eloquence reached its zenith in the final chapter.", ar: "بلغت بلاغتها ذروتها (سمت الرأس) في الفصل الأخير.", note: "من العربية الفلكية «سمت الرأس» (samt)!" }
    ],
    story: "الإنجليزية لغة إسفنجية استوعبت آلاف الكلمات من العربية والفرنسية واللاتينية واليونانية — معرفة الجذر يثبّت الكلمة في ذاكرتك للأبد.",
    tradition: "حقيقة لغوية تاريخية: كثير من مفردات C1 الرفيعة (مثل zenith, nadir, cipher, algebra) تحمل جذوراً عربية أصيلة.",
    vocab: [["zenith", "الذروة / القمة", "C2"], ["legacy", "إرث تاريخي", "C1"], ["charted", "رسم مساراً بدقة", "C1"]],
    socratic: { q: "ما الكلمة الإنجليزية بمستوى C2 التي تعني «الذروة» وأصلها «سمت» العربي؟", a: "«zenith»!" }
  },
  {
    id: 10, lang: "en", bcp: "en-GB", city: "لندن · شارع الصحافة (Fleet St)", titleAr: "فليت ستريت — محرّر عناوين الصحف البريطانية",
    interest: "أدب وفكر", mechanic: "loom", weather: "rain", landmark: "bridge",
    palette: ["#191a1c", "#2d3035", "#c8a258", "#f6f5f0"],
    prompt: "حوّل الجملة العادية إلى عنوان صحيفة بريطانية رصينة (الاقتصاد اللغوي المكثّف):",
    states: [
      { label: "جملة مطوّلة (B1)", phrase: "The committee is going to start a very big review soon.", ar: "اللجنة ستبدأ مراجعة كبيرة جداً قريباً.", note: "طويلة ومليئة بكلمات حشو." },
      { label: "صياغة إخبارية (B2)", phrase: "Committee set to launch major inquiry.", ar: "اللجنة تستعد لإطلاق تحقيق رئيسي.", note: "استخدام «set to» يختصر الزمن المستقبلي." },
      { label: "عنوان رفيع (C1)", phrase: "Panel poised to spearhead landmark inquiry.", ar: "الهيئة توشك أن تقود مراجعة تاريخية فارقة.", note: "«spearhead» + «landmark» قوة إيجاز صحفي استثنائية." }
    ],
    story: "الصحافة البريطانية الراقية علّمت العالم فن «الإيجاز الذكي» — إسقاط الأدوات الزائدة واستخدام أفعال حادّة مثل spearhead و curb و bolster.",
    tradition: "أسلوب مهني: صحف مثل The Guardian و FT تعتمد التورية والاختصار؛ قراءة 3 عناوين يومياً ترفع مفردات C1 بسرعة مذهلة.",
    vocab: [["spearhead", "يقود مبادرة رائدة", "C1"], ["landmark", "فارق / تاريخي", "C1"], ["curb", "يكبح / يحدّ من", "C1"]],
    socratic: { q: "ماذا تعني عبارة «set to» في عناوين الأخبار الإنجليزية؟", a: "تعني «تستعد لـ / من المقرر أن تبدأ قريباً»." }
  },
  {
    id: 11, lang: "en", bcp: "en-GB", city: "ستراتفورد · مسرح شكسبير", titleAr: "ستراتفورد — موجة نبرة الصوت والتوكيد (Intonation)",
    interest: "موسيقى وفن", mechanic: "tone", weather: "lanterns", landmark: "opera",
    palette: ["#251218", "#471e2b", "#f0c26c", "#fdf5eb"],
    prompt: "حرّك النبرة على نفس الجملة («I didn't say he took the book») لتشاهد كيف يتغير المعنى بالكامل:",
    states: [
      { label: "توكيد «I»", phrase: "I didn't say he took the book — someone else did.", ar: "«أنا» لم أقل إنه أخذ الكتاب — شخص آخر قال ذلك.", note: "النبر على الفاعل ينفي أنك القائل." },
      { label: "توكيد «say»", phrase: "I didn't SAY he took it — I merely implied it.", ar: "لم «أقلها صراحة» — بل لمّحتُ فقط.", note: "النبر على الفعل يميّز التصريح عن التلميح." },
      { label: "توكيد «book»", phrase: "I didn't say he took the BOOK — he took the manuscript.", ar: "لم أقل إنه أخذ «الكتاب» — بل أخذ المخطوطة.", note: "النبر على المفعول يغيّر الشيء المقصود كلياً." }
    ],
    story: "الإنجليزية لغة «نبر وإيقاع» (Stress-timed)؛ تغيير الكلمة المشدّدة في جملة من 7 كلمات يولّد 7 معانٍ مختلفة تماماً!",
    tradition: "سرّ الطلاقة: إتقان النبر (Sentence Stress) يجعلك مفهوماً كمتحدث أصلي حتى أكثر من إتقان كل حرف على حدة.",
    vocab: [["merely implied", "لمّح فحسب", "C1"], ["intonation", "تنغيم الصوت", "C1"], ["nuance", "فارق دقيق في المعنى", "C1"]],
    socratic: { q: "إذا شدّدت صوتك على كلمة «HE» في «I didn't say HE took it»، فماذا تقصد؟", a: "تقصد أن شخصاً آخر غيره هو من أخذه!" }
  },
  {
    id: 12, lang: "en", bcp: "en-GB", city: "منطقة البحيرات · وادي وردزورث", titleAr: "منطقة البحيرات — مقياس الوصف الحسّي الرفيع",
    interest: "مناخ وطبيعة", mechanic: "meter", weather: "rain", landmark: "mountain",
    palette: ["#142725", "#244742", "#9dd4a9", "#f4faf5"],
    prompt: "ارفع عمق الوصف الأدبي من جملة بسيطة إلى لوحة لغوية بمستوى C1:",
    states: [
      { label: "وصف بسيط (B1)", phrase: "The lake is very quiet and pretty in the morning.", ar: "البحيرة هادئة جداً وجميلة في الصباح.", note: "واضح لكنه عام ومستهلك." },
      { label: "وصف حيّ (B2)", phrase: "A tranquil lake mirrors the misty hills at dawn.", ar: "تعكس البحيرة الهادئة التلال الضبابية عند الفجر.", note: "الفعل «mirrors» يبثّ الحياة في الجملة." },
      { label: "لوحة C1", phrase: "At daybreak, mist unfurls across a glass-still tarn.", ar: "عند انبلاج الفجر، ينبسط الضباب فوق بحيرة جبلية ساكنة كالزجاج.", note: "«unfurls» + «tarn» مفردات طبيعة بريطانية بديعة." }
    ],
    story: "استلهم الشعراء الرومانسيون الإنجليز من ضباب منطقة البحيرات لغة دقيقة للضوء والماء والهدوء.",
    tradition: "إلهام أدبي: استخدام فعل حركي دقيق (مثل unfurls أو mirrors) يغني عن ثلاث صفات عادية.",
    vocab: [["tranquil", "ساكن هادئ", "C1"], ["unfurls", "ينبسط ويتكشّف ببطء", "C2"], ["daybreak", "انبلاج الفجر", "B2"]],
    socratic: { q: "لماذا كانت جملة «mirrors the hills» أقوى من «is pretty»؟", a: "لأن الفعل الحسي يرسم صورة ذهنية مباشرة بدل صفة عامة باهتة." }
  },
  {
    id: 13, lang: "en", bcp: "en-GB", city: "باث · الصالون الجورجي", titleAr: "باث — عدّاد الطلبات الراقية (Polite Modals)",
    interest: "حياة يومية", mechanic: "counter", weather: "sun", landmark: "cafe",
    palette: ["#2b241b", "#4c3f30", "#e3c083", "#faf6ef"],
    prompt: "ارفع درجة التهذيب عند طلب خدمة أو معروف في بيئة بريطانية راقية:",
    states: [
      { label: "درجة 1 · عملي", phrase: "Could you pass me that ledger, please?", ar: "هل يمكنك مناولتي ذلك الدفتر من فضلك؟", note: "مهذّب ومناسب جداً بين الزملاء." },
      { label: "درجة 2 · رسمي", phrase: "Would you mind sharing the annotated draft?", ar: "هل تمانع مشاركة المسودة المشروحة؟", note: "لاحظ أن «Would you mind» يتبعها فعل + ing." },
      { label: "درجة 3 · دبلوماسي C1", phrase: "I was wondering if you might possibly spare a moment.", ar: "كنت أتساءل إن كان بوسعك التفضّل بلحظة من وقتك.", note: "استخدام الماضي المستمر «I was wondering» قمة التلطف البريطاني!" }
    ],
    story: "في الإنجليزية، استخدام صيغة الماضي (Could / Would / I was wondering) لا يعني الماضي الزمني — بل يصنع «مسافة احترام» نفسية لطيفة!",
    tradition: "عرف اجتماعي: قول «I want» مباشرة لموظف أو زميل يبدو جافاً في بريطانيا؛ استبدلها دائماً بـ «Could I» أو «I'd love to».",
    vocab: [["spare a moment", "يمنح لحظة من وقته", "B2"], ["annotated", "مشروح بالحواشي", "C1"], ["would you mind", "هل تمانع", "B2"]],
    socratic: { q: "هل نقول «Would you mind to help me» أم «Would you mind helping me»؟", a: "«Would you mind helping me» — دائماً بصيغة -ing!" }
  },
  {
    id: 14, lang: "en", bcp: "en-GB", city: "دبلن · مقهى الأدباء", titleAr: "دبلن — ميزان الدعابة والذكاء اللغوي (Wit & Irony)",
    interest: "أدب وفكر", mechanic: "distance", weather: "rain", landmark: "cafe",
    palette: ["#12261e", "#1d4234", "#d9924c", "#f5f8f4"],
    prompt: "حرّك المؤشر لتفهم كيف يمزج الأدب الأيرلندي والإنجليزي الجدّ بالدعابة الذكية:",
    states: [
      { label: "جدّي مباشر", phrase: "It is raining heavily again today.", ar: "إنها تمطر بغزارة مجدداً اليوم.", note: "وصف حرفي مباشر." },
      { label: "سخرية لطيفة", phrase: "Splendid — another glorious Irish summer afternoon!", ar: "رائع — عصر صيفي أيرلندي مجيد آخر (تحت المطر)!", note: "تضاد ساخر لطيف (Irony) شائع جداً في دبلن ولندن." },
      { label: "حكمة أدبية", phrase: "Conversation here is never merely small talk; it is theatre.", ar: "المحادثة هنا ليست ثرثرة عابرة قط؛ إنها مسرح حي.", note: "أسلوب أوسكار وايلد في المفارقة الذكية." }
    ],
    story: "دبلن أنجبت عمالقة الإنجليزية (أوسكار وايلد، جيمس جويس، برنارد شو)، وروح الدعابة الذكية جزء أصيل من طريقتهم في الحديث.",
    tradition: "ذوق ثقافي: الدعابة الساخرة من الذات (Self-deprecating humour) محبوبة جداً في بريطانيا وأيرلندا وتكسر الجليد فوراً.",
    vocab: [["splendid", "بديع / رائع", "C1"], ["merely", "مجرد / فحسب", "C1"], ["irony", "مفارقة ساخرة", "C1"]],
    socratic: { q: "لماذا يتفوق متعلّم C1 عندما يفهم «Irony» في السماع؟", a: "لأن المتحدث قد يقول كلمة إيجابية بنبرة ساخرة ويقصد عكسها تماماً — وفهم النبرة ينقذك من سوء الفهم!" }
  },
  {
    id: 15, lang: "en", bcp: "en-GB", city: "مانشستر · متجر أسطوانات الفينيل", titleAr: "مانشستر — إيقاع الروابط الكلامية (Connected Speech)",
    interest: "موسيقى وفن", mechanic: "tone", weather: "embers", landmark: "opera",
    palette: ["#1c1524", "#352547", "#f28c5c", "#f9f5ff"],
    prompt: "اختبر سرعة النطق الطبيعي لتسمع كيف تندمج الكلمات الإنجليزية في الحديث الحقيقي:",
    states: [
      { label: "نطق منفصل (0.7×)", phrase: "What do you want to do tonight?", ar: "ماذا تريد أن تفعل الليلة؟", note: "كل كلمة تُنطق واضحة منفصلة." },
      { label: "إيقاع طبيعي (1.0×)", phrase: "Next time, let's pick a quieter vinyl lounge.", ar: "في المرة القادمة، لنختر صالة موسيقى أهدأ.", note: "لاحظ اندماج «Next time» فتُنطق الـ t مرة واحدة فقط!" },
      { label: "طلاقة حية (C1)", phrase: "Could've sworn I'd heard that melody somewhere before.", ar: "كِدت أجزم أنني سمعت هذا اللحن في مكان ما من قبل.", note: "إسقاط الفاعل «I» + اختصار «Could've» طبيعي جداً في التحدث الطليق." }
    ],
    story: "كثير من متعلمي الإنجليزية يفهمون القراءة ولا يفهمون الأفلام؛ السبب ليس قلة المفردات بل «الترابط الصوتي» (Elision & Linking) بين الكلمات.",
    tradition: "مهارة استماع حقيقية: التدرّب على الربط الصوتي (مثل next_time و could've) يرفع درجة الاستماع في IELTS بسرعة كبيرة.",
    vocab: [["sworn", "أقسم / جزم", "C1"], ["melody", "لحن موسيقي", "B2"], ["elision", "إسقاط صوتي للتسهيل", "C2"]],
    socratic: { q: "لماذا لا نسمع حرف t مرتين في عبارة «next time» عند المتحدثين الأصليين؟", a: "بسبب الإدغام الصوتي (Gemination/Elision) الذي يدمج الصوتين المتماثلين لنطق سلس." }
  },
  {
    id: 16, lang: "en", bcp: "en-GB", city: "لندن · حدائق كيو النباتية", titleAr: "حدائق كيو — نول الصفات الدقيقة للطبيعة والضوء",
    interest: "مناخ وطبيعة", mechanic: "loom", weather: "petals", landmark: "pavilion",
    palette: ["#152b22", "#264d3d", "#c8df7a", "#f6fbf4"],
    prompt: "استبدل الصفات المستهلكة (nice / good / pretty) بمفردات حسّية فائقة الدقة:",
    states: [
      { label: "الضوء والهواء", phrase: "Dappled sunlight filters through the Victorian glasshouse.", ar: "يتسلل ضوء الشمس المرقط عبر البيت الزجاجي الفيكتوري.", note: "«dappled» كلمة ساحرة لوصف الضوء المتخلل للأوراق." },
      { label: "الرائحة والنبات", phrase: "Aromatic botanicals thrive in the humid conservatory.", ar: "تزدهر النباتات العطرية داخل الدفيئة الرطبة.", note: "«thrive» تعني ينمو ويزدهر بقوة." },
      { label: "الهدوء المكاني", phrase: "The sanctuary offers rare respite from urban clamour.", ar: "يمنح هذا الملاذ راحةً نادرة من صخب المدينة.", note: "«respite» + «clamour» مفردات C2 مصقولة." }
    ],
    story: "حدائق كيو في لندن تضم أكبر مجموعة نباتية حية في العالم داخل بيوت زجاجية معمارية مذهلة.",
    tradition: "إتقان الوصف: الكلمات الحسية الدقيقة هي الفارق بين وصف عام ووصف لا يُنسى في اختبار التحدث.",
    vocab: [["dappled", "مرقّط بالضوء والظل", "C2"], ["respite", "مهلة راحة وسكينة", "C2"], ["clamour", "صخب وضجيج", "C2"]],
    socratic: { q: "ما الكلمة الرفيعة التي تعني «فترة راحة مؤقتة من الضغط أو الضجيج»؟", a: "«respite»!" }
  },
  {
    id: 17, lang: "en", bcp: "en-GB", city: "دوفر · المنحدرات البيضاء", titleAr: "منحدرات دوفر — بوصلة الأفعال المركّبة (Phrasal Verbs)",
    interest: "قواعد ذكية", mechanic: "compass", weather: "waves", landmark: "lighthouse",
    palette: ["#162638", "#2b4969", "#f2d28b", "#f7f9fc"],
    prompt: "اختر اتجاه البوصلة لترى كيف يغيّر حرف الجر معنى الفعل «bring» بالكامل:",
    states: [
      { label: "bring about", phrase: "Consistent habits bring about remarkable transformation.", ar: "العادات المستمرة تُحدث تحوّلاً مدهشاً.", note: "بمعنى «يُحدث / يسبّب نتيجة» (C1)." },
      { label: "bring forward", phrase: "They decided to bring the seminar forward by two days.", ar: "قرروا تقديم موعد الندوة يومين إلى الأمام.", note: "بمعنى «يقدّم موعداً»." },
      { label: "bring up", phrase: "She brought up a compelling cultural nuance.", ar: "طرحت للنقاش تفصيلة ثقافية مقنعة.", note: "بمعنى «يطرح موضوعاً للنقاش»." },
      { label: "bring off", phrase: "Against all odds, the team brought it off.", ar: "رغم كل الصعاب، نجح الفريق في إنجازه.", note: "بمعنى «ينجح في إنجاز مهمة صعبة» (C1)." }
    ],
    story: "الأفعال المركّبة (Phrasal Verbs) هي العمود الفقري للإنجليزية الحية — إتقانها ينقلك فوراً من إنجليزية الكتب المدرسية إلى الطلاقة الأصيلة.",
    tradition: "قاعدة ذكية: اربط الفعل المركّب بجملة حقيقية واحدة بدلاً من حفظ قائمة طويلة مجردة.",
    vocab: [["bring about", "يُحدث تغييراً", "C1"], ["bring forward", "يقدّم موعداً", "B2"], ["bring off", "ينجح في مهمة صعبة", "C1"]],
    socratic: { q: "أي فعل مركّب نستخدمه بمعنى «يُحدث تغييراً جذرياً»؟", a: "«bring about»!" }
  },
  {
    id: 18, lang: "en", bcp: "en-GB", city: "وستمنستر · قاعة الدبلوماسية", titleAr: "وستمنستر — ميزان القلب النحوي البلاغي (Inversion C1)",
    interest: "دبلوماسية وأعمال", mechanic: "beam", weather: "lanterns", landmark: "bridge",
    palette: ["#141926", "#232d45", "#e2b857", "#f8f6f0"],
    prompt: "وجّه الضوء على بداية الجملة لترى سحر «القلب النحوي» (Negative Inversion) الذي يبهر مصححي C1:",
    states: [
      { label: "ترتيب عادي (B1)", phrase: "I have rarely seen such clarity in a speech.", ar: "نادراً ما رأيتُ مثل هذا الوضوح في خطاب.", note: "صحيح تماماً لكنه عادي التأثير." },
      { label: "قلب بلاغي (C1)", phrase: "Rarely have I encountered such clarity of thought.", ar: "نادراً ما صادفتُ مثل هذا الصفاء في الفكر!", note: "تقديم «Rarely» + قلب الفعل المساعد «have I» = فخامة C1!" },
      { label: "ذروة البلاغة (C2)", phrase: "Not only did the proposal persuade critics, but it also inspired consensus.", ar: "لم يقتصر المقترح على إقناع النقاد، بل ألهم إجماعاً واسعاً.", note: "«Not only did... but it also...» سلاح ذهبي في مقالات IELTS 8+." }
    ],
    story: "في خطب وستمنستر الرفيعة، تقديم الظرف النافي (Rarely / Seldom / Not only) مع قلب الفعل المساعد يمنح الجملة هيبة موسيقية فورية.",
    tradition: "قاعدة C1 ذهبية: استخدام قلب نحوي واحد فقط في المقال يرفع تقييم القواعد (Grammatical Range) بوضوح.",
    vocab: [["encountered", "صادفَ / واجهَ", "C1"], ["consensus", "إجماع متفق عليه", "C1"], ["eloquence", "فصاحة وبلاغة", "C2"]],
    socratic: { q: "صحّح: «Rarely I have heard such a story.»", a: "«Rarely have I heard such a story.» — نقلب الفعل المساعد قبل الفاعل!" }
  },
  {
    id: 19, lang: "en", bcp: "en-GB", city: "المرتفعات الاسكتلندية · قطار جلينفينان", titleAr: "المرتفعات — مقياس الروابط المنطقية (Discourse Markers)",
    interest: "سفر ومدن", mechanic: "radio", weather: "fog", landmark: "train",
    palette: ["#15221e", "#283e37", "#d98d54", "#f6f5f0"],
    prompt: "انتقل بين الروابط المنطقية لتتخلص نهائياً من تكرار (but / so / also):",
    states: [
      { label: "التقابل (Nonetheless)", phrase: "The ascent was arduous; nonetheless, the view repaid every step.", ar: "كان الصعود شاقاً؛ ومع ذلك، كافأ المنظر كل خطوة.", note: "«nonetheless» بديل C1 راقٍ لـ but." },
      { label: "النتيجة (Consequently)", phrase: "Fog enveloped the viaduct; consequently, the train slowed to a crawl.", ar: "لفّ الضباب الجسر؛ وبناءً عليه أبطأ القطار سيره.", note: "«consequently» بديل أكاديمي لـ so." },
      { label: "الإضافة (Moreover)", phrase: "The route is historic; moreover, it showcases timeless engineering.", ar: "المسار تاريخي؛ وعلاوة على ذلك يعرض هندسة خالدة.", note: "«moreover» أو «furthermore» بدل also." }
    ],
    story: "الروابط المنطقية هي الجسور الحجرية التي تصل أفكارك ببعضها؛ كلما كانت جسورك أدق، انساب كلامك كالقطار السريع.",
    tradition: "معيار C1: جودة الترابط (Coherence & Cohesion) تشكل 25% كاملة من درجة الكتابة والتحدث في IELTS.",
    vocab: [["arduous", "شاق ومُجهد", "C2"], ["nonetheless", "ومع ذلك", "C1"], ["consequently", "وبناءً عليه", "C1"]],
    socratic: { q: "ما البديل الأكاديمي الأرقى لكلمة «so» في منتصف الفقرة؟", a: "«consequently» أو «therefore»." }
  },
  {
    id: 20, lang: "en", bcp: "en-GB", city: "لندن · جسر التايمز عند الشفق", titleAr: "التايمز — موازنة الإنجليزيتين (UK vs US Nuance)",
    interest: "سفر ومدن", mechanic: "builder", weather: "lanterns", landmark: "bridge",
    palette: ["#121c2b", "#20334f", "#f2b866", "#f8f9fc"],
    prompt: "اضغط على المفهوم لتقارن بين التعبير البريطاني (UK) والأمريكي (US) وتفهم كليهما بثقة:",
    states: [
      { label: "الانتظار في الصف", phrase: "UK: Join the queue · US: Get in line.", ar: "انضم إلى الطابور — «queue» بريطانية أصيلة.", note: "في بريطانيا احترام الـ queue قاعدة مقدّسة." },
      { label: "الإجازة والسفر", phrase: "UK: Going on holiday · US: Going on vacation.", ar: "الذهاب في إجازة — «holiday» في بريطانيا.", note: "كلاهما مقبول في IELTS بشرط الثبات على أسلوب واحد." },
      { label: "الطابق الأرضي", phrase: "UK: Ground floor (then First) · US: First floor.", ar: "الطابق الأرضي في بريطانيا يسبق الطابق الأول!", note: "فرق مهم جداً عند استخدام المصعد (Lift / Elevator)!" },
      { label: "الخريف", phrase: "UK: Autumn foliage · US: Fall foliage.", ar: "أوراق الخريف — «Autumn» شاعرية وبريطانية.", note: "كلمة Autumn مفضّلة في الكتابة الأدبية العالمية." }
    ],
    story: "فهمك للفروق الدقيقة بين الإنجليزية البريطانية والأمريكية يمنحك مرونة عالمية كاملة سواء كنت تقرأ الصحافة اللندنية أو الأبحاث الأمريكية.",
    tradition: "توضيح عملي: في الاختبارات الدولية (IELTS / Cambridge) يُسمح بأي من اللكنتين، والأهم هو الثبات والاتساق.",
    vocab: [["queue", "طابور انتظار (بريطاني)", "B2"], ["foliage", "أوراق الشجر", "C1"], ["consistency", "اتساق وثبات", "C1"]],
    socratic: { q: "إذا صعدت إلى «First Floor» في فندق بلندن، هل أنت في الطابق الأرضي أم الذي يعلوه؟", a: "في الطابق الذي يعلو الأرضي (لأن الأرضي اسمه Ground Floor في بريطانيا)!" }
  }
);
