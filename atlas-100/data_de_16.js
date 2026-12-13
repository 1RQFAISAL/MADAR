/* MADAR 100-World Atlas — 🇩🇪 GERMAN (16 Handcrafted Interactive Worlds: #21–#36) */
window.MADAR_ATLAS_WORLDS = window.MADAR_ATLAS_WORLDS || [];
window.MADAR_ATLAS_WORLDS.push(
  {
    id: 21, lang: "de", bcp: "de-DE", city: "ميونخ · محطة قطار ICE", titleAr: "ميونخ — ساعة الدقة في المواعيد (Pünktlichkeit)",
    interest: "دبلوماسية وأعمال", mechanic: "clock", weather: "mist", landmark: "train",
    palette: ["#152422", "#233e3a", "#e0a143", "#f6f5f0"],
    prompt: "حرّك عقرب وقت وصولك إلى الاجتماع الألماني لتشاهد العبارة المناسبة وردّة الفعل:",
    states: [
      { label: "قبل الموعد بـ 5 د", phrase: "Guten Tag! Ich bin fünf Minuten früher da.", ar: "طاب يومك! أنا هنا قبل الموعد بخمس دقائق.", note: "القمة في الاحترافية الألمانية — المثل يقول: 5 دقائق مبكراً هي الدقة الحقيقية." },
      { label: "في الدقيقة تماماً", phrase: "Guten Tag, schön dass wir pünktlich starten.", ar: "طاب يومك، رائع أننا نبدأ في الموعد تماماً.", note: "مقبول وممتاز بشرط أن تكون جاهزاً للبدء فوراً." },
      { label: "تأخر 10 دقائق", phrase: "Entschuldigen Sie bitte die Verspätung — mein Zug hatte zehn Minuten Verzug.", ar: "أعتذر بشدة عن التأخر — تأخر قطاري عشر دقائق.", note: "الاعتذار المسبق بالرسالة + سبب واضح يخفف أثر التأخر فوراً." }
    ],
    story: "في ألمانيا، احترام الوقت يعني احترام الإنسان نفسه؛ لذا يرسل الألماني رسالة اعتذار فورية حتى لو كان سيتأخر خمس دقائق فقط.",
    tradition: "تقليد محلي راسخ: الدقة في المواعيد الرسمية والأكاديمية قاعدة جدّية في ألمانيا، مع تسامح أكبر قليلاً في اللقاءات الودية العائلية.",
    vocab: [["pünktlich", "دقيق في الموعد", "B1"], ["Verspätung", "تأخّر", "B1"], ["früher", "مبكراً", "A2"]],
    socratic: { q: "ماذا تفعل إذا شعرت أنك ستتأخر 7 دقائق عن موعد في ألمانيا؟", a: "أرسل رسالة قصيرة قبل الموعد بالوقت الدقيق المتوقع للوصول مع اعتذار واضح." }
  },
  {
    id: 22, lang: "de", bcp: "de-DE", city: "برلين · مقهى ميتّه", titleAr: "برلين — مقياس المسافة بين Sie و Du",
    interest: "حياة يومية", mechanic: "distance", weather: "fog", landmark: "cafe",
    palette: ["#1e1f24", "#333640", "#d99b4e", "#f7f6f2"],
    prompt: "اسحب مقياس العلاقة الاجتماعية لتنتقل بدقة بين الصيغة الرسمية (Sie) والودية (Du):",
    states: [
      { label: "لقاء أول / رسمي (Sie)", phrase: "Guten Tag, wie geht es Ihnen heute?", ar: "طاب يومك، كيف حال حضرتك اليوم؟", note: "«Sie / Ihnen» إلزامية مع الغرباء والأساتذة والجهات الرسمية." },
      { label: "عرض الانتقال لـ Du", phrase: "Wollen wir uns duzen? Ich bin Lukas.", ar: "هل ننتقل لصيغة الأصدقاء (Du)؟ أنا لوكاس.", note: "عادةً يبادر بها الطرف الأكبر سناً أو الأعلى منصباً." },
      { label: "صديق مقرّب (Du)", phrase: "Hallo! Schön, dich wiederzusehen!", ar: "أهلاً! يسعدني رؤيتك مجدداً!", note: "«dich» تعكس الدفء والقرب الحقيقي." }
    ],
    story: "الانتقال من «Sie» إلى «Du» لحظة اجتماعية مميزة في ألمانيا تسمى «das Du anbieten»، وتُعدّ علامة ثقة وقرب صادق.",
    tradition: "عرف اجتماعي متغيّر: في الشركات الناشئة ببرلين يستخدمون Du بسرعة، لكن في الجامعات والجهات الرسمية يظل Sie هو الأساس.",
    vocab: [["duzen", "يخاطب بصيغة Du الودية", "B2"], ["Ihnen", "لحضرتك (رسمي)", "A1"], ["wiederzusehen", "رؤية مجدداً", "B1"]],
    socratic: { q: "هل تبدأ رسالة بريد إلكتروني لأستاذ جامعي ألماني بـ «Du» أم «Sie»؟", a: "دائماً بـ «Sie» (Sehr geehrter Herr Professor...) حتى يطلب منك غير ذلك." }
  },
  {
    id: 23, lang: "de", bcp: "de-DE", city: "الغابة السوداء · ورشة الكلمات", titleAr: "الغابة السوداء — مصنع الكلمات المركّبة (Komposita)",
    interest: "قواعد ذكية", mechanic: "builder", weather: "mist", landmark: "mountain",
    palette: ["#10241b", "#1e4031", "#9ec98a", "#f4f8f4"],
    prompt: "ادمج جذرين ألمانيين لترى كيف تصنع الألمانية كلمات عبقرية دقيقة في ثوانٍ:",
    states: [
      { label: "Wald + Einsamkeit", phrase: "Waldeinsamkeit — die tiefe Ruhe allein im Wald.", ar: "«وحدة الغابة» — السكينة الساحرة وأنت وحيد بين الأشجار.", note: "تأخذ الكلمة المركّبة دائماً أداة التعريف للكلمة الأخيرة!" },
      { label: "Fern + Weh", phrase: "Fernweh — die Sehnsucht nach fernen Ländern.", ar: "«ألم البُعد» — الحنين لبلاد بعيدة لم تزرها بعد!", note: "عكس «Heimweh» (الحنين للوطن)." },
      { label: "Feier + Abend", phrase: "Endlich Feierabend! Zeit zum Lesen.", ar: "أخيراً وقت انتهاء العمل! حان وقت القراءة الهادئة.", note: "كلمة مقدّسة في ثقافة توازن الحياة الألمانية." },
      { label: "Sprach + Gefühl", phrase: "Durch Lesen wächst das echte Sprachgefühl.", ar: "بالقراءة ينمو الحسّ اللغوي الفطري الحقيقي.", note: "Sprache (لغة) + Gefühl (شعور/حس)." }
    ],
    story: "تبدو الكلمات الألمانية طويلة مخيفة في البداية، لكنها في الحقيقة مثل مكعبات ليغو شفافة: بمجرد تفكيكها تفهم المعنى فوراً!",
    tradition: "عبقرية لغوية: الأداة (der / die / das) في أي كلمة مركّبة تتبع دائماً الجزء الأخير فقط.",
    vocab: [["Fernweh", "الحنين للسفر لمكان بعيد", "C1"], ["Feierabend", "نهاية الدوام وبداية الراحة", "B1"], ["Sprachgefühl", "الحسّ اللغوي الفطري", "C1"]],
    socratic: { q: "إذا كانت كلمة «Abend» مذكّرة (der Abend)، فما أداة «Feierabend»؟", a: "«der Feierabend» — لأن الأداة تتبع الكلمة الأخيرة دائماً!" }
  },
  {
    id: 24, lang: "de", bcp: "de-DE", city: "بافاريا · قلعة نويشفانشتاين", titleAr: "بافاريا — بوصلة الحالات الإعرابية الأربع (Kasus)",
    interest: "قواعد ذكية", mechanic: "compass", weather: "mist", landmark: "castle",
    palette: ["#172536", "#27415e", "#e5be6d", "#f5f7fa"],
    prompt: "اختر اتجاه الحالة الإعرابية لترى كيف تتغيّر أداة «القصر» (das Schloss) بوضوح:",
    states: [
      { label: "Nominativ (الفاعل)", phrase: "Das Schloss thront hoch über dem See.", ar: "القصر يتربّع عالياً فوق البحيرة.", note: "الفاعل يأخذ حالة الرفع (Nominativ)." },
      { label: "Akkusativ (المفعول)", phrase: "Wir fotografieren das Schloss im Morgenlicht.", ar: "نحن نصوّر القصر في ضوء الصباح.", note: "المفعول المباشر يأخذ حالة النصب (Akkusativ)." },
      { label: "Dativ (الجر المكاني)", phrase: "Der Weg führt direkt zu dem Schloss.", ar: "يقود الطريق مباشرة نحو القصر.", note: "حرف الجر «zu» يطلب دائماً حالة الجر (Dativ: dem)." },
      { label: "Genitiv (الملكية)", phrase: "Die Türme des Schlosses glänzen im Nebel.", ar: "أبراج القصر تتلألأ وسط الضباب.", note: "حالة الملكية الراقية (Genitiv: des Schlosses)." }
    ],
    story: "لأن الألمانية تحفظ الإعراب في أداة التعريف (مثل العربية تماماً!)، يمكنك فهم من الفاعل ومن المفعول بوضوح تام.",
    tradition: "ميزة للمتحدث العربي: المتعلم العربي يفهم الحالات الأربع في الألمانية أسرع من غيره لأنها تشبه الرفع والنصب والجر والإضافة في العربية!",
    vocab: [["thront", "يتربّع بشموخ", "C1"], ["Morgenlicht", "ضوء الصباح", "B1"], ["Nebel", "ضباب", "A2"]],
    socratic: { q: "ما الحالة الإعرابية التي تُشبه «المضاف إليه» في اللغة العربية؟", a: "حالة الـ Genitiv (مثل: die Türme des Schlosses)!" }
  },
  {
    id: 25, lang: "de", bcp: "de-DE", city: "كولونيا · مخبز الصباح", titleAr: "كولونيا — عدّاد المخبز الألماني (Bäckerei)",
    interest: "مقاهي وطعام", mechanic: "counter", weather: "sun", landmark: "bakery",
    palette: ["#2d1f16", "#4e3626", "#e6b35c", "#fbf6ee"],
    prompt: "اختر عدد قطع البريتزل والخبز لتسمع صيغة الطلب الألمانية المهذّبة والجمع الصحيح:",
    states: [
      { label: "قطعة واحدة", phrase: "Guten Morgen! Eine frische Brezel, bitte.", ar: "صباح الخير! قطعة بريتزل طازجة، من فضلك.", note: "«Brezel» مؤنثة فتأخذ «eine»." },
      { label: "قطعتان + خبز", phrase: "Ich hätte gern zwei Brötchen und ein Vollkornbrot.", ar: "أودّ قطعتين من الخبز الصغير ورغيف خبز كامل الحبوب.", note: "«Ich hätte gern» (أودّ) أكثر تهذيباً من «Ich will»!" },
      { label: "الختام الودود", phrase: "Das wäre alles, vielen Dank — schönen Tag noch!", ar: "هذا كل شيء، شكراً جزيلاً — أتمنى لك يوماً سعيداً!", note: "«Das wäre alles» عبارة أصيلة يومية في كل متجر ألماني." }
    ],
    story: "في ألمانيا أكثر من 3,000 نوع خبز مسجّل كتراث ثقافي لدى اليونسكو؛ والمخبز الصباحي (Bäckerei) قلب الحي الألماني.",
    tradition: "تقليد محلي حقيقي: يُحفظ الخبز طازجاً يومياً، وقول «Ich hätte gern» بدل «Ich will» علامة ذوق رفيع.",
    vocab: [["Ich hätte gern", "أودّ لو سمحت", "A2"], ["Vollkornbrot", "خبز كامل الحبوب", "B1"], ["Das wäre alles", "هذا كل شيء", "B1"]],
    socratic: { q: "أيهما أكثر تهذيباً في المخبز الألماني: «Ich will ein Brot» أم «Ich hätte gern ein Brot»؟", a: "«Ich hätte gern ein Brot» بالتأكيد!" }
  },
  {
    id: 26, lang: "de", bcp: "de-DE", city: "هامبورغ · الميناء العريق", titleAr: "هامبورغ — رافعة ترتيب الفعل في الجملة (Verbklammer)",
    interest: "قواعد ذكية", mechanic: "loom", weather: "waves", landmark: "ship",
    palette: ["#112233", "#1d3a54", "#7ac0d9", "#f2f8fb"],
    prompt: "شاهد كيف يُغلق الفعل الألماني الجملة كالمِشبك المعدني المحكم:",
    states: [
      { label: "الفعل في المركز 2", phrase: "Heute lerne ich konzentriert Deutsch.", ar: "اليوم أتعلم الألمانية بتركيز.", note: "القاعدة الذهبية: الفعل المصرف يحتل المركز الثاني دائماً!" },
      { label: "مع فعل مساعد (Modal)", phrase: "Ich möchte heute ein neues Kapitel lesen.", ar: "أودّ اليوم أن أقرأ فصلاً جديداً.", note: "الفعل الرئيسي (lesen) يقفز إلى آخر الجملة تماماً!" },
      { label: "جملة ثانوية (weil)", phrase: "Ich lese gern, weil die Sprache logisch ist.", ar: "أحب القراءة لأن اللغة منطقية.", note: "بعد «weil» يذهب الفعل المصرف (ist) للنهاية." }
    ],
    story: "يُسمى أسلوب إرسال الفعل للنهاية في الألمانية «المشبك الفعلي»؛ يجعلك تستمع للجملة كاملة بانتباه حتى آخر كلمة!",
    tradition: "قاعدة ذهبية: لا تترجم كلمة بكلمة — انتظر نهاية الجملة الألمانية لأن الفعل الحاسم غالباً ينتظرك هناك.",
    vocab: [["konzentriert", "بتركيز عالٍ", "B1"], ["Kapitel", "فصل من كتاب", "A2"], ["weil", "لأنّ", "A2"]],
    socratic: { q: "أين يذهب الفعل المصرف بعد أداة الربط «weil» (لأن)؟", a: "يذهب إلى نهاية الجملة تماماً!" }
  },
  {
    id: 27, lang: "de", bcp: "de-DE", city: "هايدلبرغ · ممشى الفلاسفة", titleAr: "هايدلبرغ — موجات جزيئات النبرة (Modalpartikeln)",
    interest: "أدب وفكر", mechanic: "tone", weather: "sun", landmark: "bridge",
    palette: ["#261d17", "#473428", "#d99d66", "#faf5ef"],
    prompt: "أضف «جزيئات النبرة الألمانية» (doch / mal / ja) لتسمع كيف تلطف الجملة وتبث فيها الروح:",
    states: [
      { label: "بلا جزيء (جاف)", phrase: "Komm herein und setz dich.", ar: "ادخل واجلس.", note: "صحيح لكنه يبدو كأمر عسكري!" },
      { label: "مع «doch mal» (دافئ)", phrase: "Komm doch mal herein und setz dich!", ar: "تفضّل ادخل واجلس من فضلك!", note: "«doch mal» تحوّل الأمر الجاف إلى دعوة دافئة ومحبّبة!" },
      { label: "مع «ja» (إعجاب)", phrase: "Das ist ja eine brillante Idee!", ar: "يا لها حقاً من فكرة عبقرية!", note: "«ja» هنا ليست «نعم» بل تعجب وإشادة لطيفة." }
    ],
    story: "كلمات صغيرة مثل doch و mal و ja لا تُترجم حرفياً، لكنها هي التي تجعل ألمانيتك تبدو بشرية دافئة وليست ترجمة آلية!",
    tradition: "سرّ الطلاقة الألمانية: إضافة «mal» عند الطلب (Kannst du mal...?) تجعله لطيفاً ومحبوباً فوراً.",
    vocab: [["doch mal", "تلطيف ودود للدعوة", "B2"], ["brillant", "عبقري / لامع", "B2"], ["herein", "إلى الداخل", "B1"]],
    socratic: { q: "ما تأثير كلمة «mal» عند إضافتها لفعل أمر مثل «Schau mal!»؟", a: "تُحوّله من أمر جاف إلى دعوة ودودة بمعنى «ألقِ نظرة سريعة من فضلك»!" }
  },
  {
    id: 28, lang: "de", bcp: "de-DE", city: "فرانكفورت · برج الأعمال", titleAr: "فرانكفورت — مقياس الصراحة المهنية الألمانية",
    interest: "دبلوماسية وأعمال", mechanic: "distance", weather: "fog", landmark: "spires",
    palette: ["#151d29", "#243347", "#6fb1e8", "#f4f8fc"],
    prompt: "قارن بين الصراحة الألمانية البناءة والأسلوب الدبلوماسي غير المباشر:",
    states: [
      { label: "نقد مهني صريح", phrase: "Dieser Entwurf hat zwei klare Schwachstellen.", ar: "هذا المخطط فيه نقطتا ضعف واضحتان.", note: "في ألمانيا هذا نقد مهني محترم ومفيد — وليس هجوماً شخصياً!" },
      { label: "اقتراح عملي مباشر", phrase: "Lassen Sie uns Punkt zwei sofort vereinfachen.", ar: "دعنا نبسّط النقطة الثانية فوراً.", note: "التركيز على الحل المباشر (Sachlichkeit = الموضوعية)." },
      { label: "إشادة صادقة", phrase: "Das haben Sie hervorragend strukturiert.", ar: "لقد نظّمتَ هذا بشكل متميّز للغاية.", note: "الإشادة الألمانية أقل تكراراً لكنها عندما تأتي تكون صادقة 100%." }
    ],
    story: "في ثقافة العمل الألمانية، تُسمى الموضوعية «Sachlichkeit» — يفصلون تماماً بين نقد «الفكرة» واحترام «الشخص».",
    tradition: "عرف مهني: لا تأخذ الصراحة الألمانية بحساسية شخصية؛ هم يعتبرون الوضوح أسرع طريق للثقة والجودة.",
    vocab: [["Schwachstellen", "نقاط ضعف", "C1"], ["Sachlichkeit", "الموضوعية المهنية", "C1"], ["hervorragend", "متميّز للغاية", "B2"]],
    socratic: { q: "لماذا قد يبدو الزميل الألماني أكثر مباشرة من البريطاني في الاجتماعات؟", a: "لأن الثقافة الألمانية تقدّس الموضوعية (Sachlichkeit) وترى الصراحة الواضحة شكلاً من أشكال الاحترام وتوفير الوقت." }
  },
  {
    id: 29, lang: "de", bcp: "de-DE", city: "دريسدن · دار الأوبرا (Semperoper)", titleAr: "دريسدن — مازج الأفعال المنفصلة (Trennbare Verben)",
    interest: "موسيقى وفن", mechanic: "builder", weather: "lanterns", landmark: "opera",
    palette: ["#241819", "#422c2e", "#e5b963", "#faf5ef"],
    prompt: "ركّب البادئة مع الفعل «machen» وشاهد كيف تنفصل وتقفز لآخر الجملة:",
    states: [
      { label: "auf + machen (يفتح)", phrase: "Der Saal macht um sieben Uhr auf.", ar: "تفتح القاعة أبوابها الساعة السابعة.", note: "البادئة «auf» تنفصل وتختم الجملة!" },
      { label: "zu + machen (يغلق)", phrase: "Bitte mach das Fenster leise zu.", ar: "من فضلك أغلق النافذة بهدوء.", note: "«zumachen» = يغلق." },
      { label: "mit + machen (يشارك)", phrase: "Alle Zuhörer machen begeistert mit.", ar: "يشارك جميع الحاضرين بحماس.", note: "«mitmachen» = يشارك بفعالية." }
    ],
    story: "دريسدن عاصمة الموسيقى الباروكية الألمانية؛ ومثل النوتة الموسيقية التي تبدأ بلحن وتختمه بقرار، تبدأ الجملة بالفعل وتختمه ببادئته.",
    tradition: "مفتاح الفهم السماعي: في الأخبار والمحادثات الألمانية، استمع دائماً للكلمة الأخيرة فقد تكون البادئة التي تقلب المعنى كلياً!",
    vocab: [["aufmachen", "يفتح", "A1"], ["mitmachen", "يشارك", "A2"], ["begeistert", "متحمس ومنبهر", "B2"]],
    socratic: { q: "أين توضع «auf» عند تصريف الفعل «aufmachen» في المضارع؟", a: "تنفصل وتُوضع في نهاية الجملة (Ich mache das Buch auf)." }
  },
  {
    id: 30, lang: "de", bcp: "de-DE", city: "وادي الراين · القلاع والأنهار", titleAr: "الراين — راديو الأجواء الرومانسية والأدبية",
    interest: "سفر ومدن", mechanic: "radio", weather: "waves", landmark: "castle",
    palette: ["#15242c", "#24404d", "#d4b46c", "#f5f8fa"],
    prompt: "حرّك التردد على ضفاف الراين لتستمع لنبرة السفر والتأمل الألمانية:",
    states: [
      { label: "90.1 · رحالة", phrase: "Die Burgen am Rhein sehen wie aus einem Märchen aus.", ar: "تبدو القلاع على نهر الراين وكأنها من حكاية خيالية.", note: "«Märchen» = حكاية شعبية (مثل الأخوين غريم)." },
      { label: "98.4 · تأمل", phrase: "Der Fluss fließt ruhig durch jahrhundertealte Täler.", ar: "يجري النهر بهدوء عبر وديان عمرها قرون.", note: "«jahrhundertealte» صفة مركّبة بليغة." },
      { label: "105.0 · حكمة", phrase: "Reisen öffnet den Blick für das Wesentliche.", ar: "السفر يفتح البصيرة على الجوهري والأهم.", note: "«das Wesentliche» = الجوهر الأساسي." }
    ],
    story: "ضفاف الراين ألهمت الشاعر هاينه والمؤلفين الكلاسيكيين بأجمل قصائد الطبيعة الألمانية.",
    tradition: "تراث أدبي: حكايات الأخوين غريم والأدب الرومانسي جعلا الغابات والقلاع رمزاً أساسياً في الخيال الألماني.",
    vocab: [["Märchen", "حكاية شعبية", "B1"], ["fließt", "يجري / يتدفق", "B1"], ["das Wesentliche", "الجوهر الأساسي", "C1"]],
    socratic: { q: "ما معنى «das Wesentliche» في الألمانية الرفيعة؟", a: "الجوهري أو الشيء الأهم على الإطلاق." }
  },
  {
    id: 31, lang: "de", bcp: "de-DE", city: "نورنبرغ · ورشة الساعات", titleAr: "نورنبرغ — ساعة الماضي اليومي (Perfekt vs Präteritum)",
    interest: "قواعد ذكية", mechanic: "clock", weather: "embers", landmark: "spires",
    palette: ["#251c16", "#423126", "#e6b45a", "#fbf6ef"],
    prompt: "اختر سياق الحديث لترى أي زمن ماضٍ يستخدمه الألمان فعلاً:",
    states: [
      { label: "حديث يومي (Perfekt)", phrase: "Ich habe gestern ein spannendes Buch gelesen.", ar: "قرأتُ أمس كتاباً مشوّقاً.", note: "في الحديث اليومي يفضّل الألمان دائماً Perfekt (habe + gelesen)!" },
      { label: "أفعال استثناء (war/hatte)", phrase: "Es war ruhig und ich hatte viel Zeit.", ar: "كان الجو هادئاً وكان لديّ وقت طويل.", note: "مع sein و haben يُستخدم Präteritum حتى في المحادثة!" },
      { label: "رواية وصحافة (Präteritum)", phrase: "Der Uhrmacher prüfte jedes Zahnrad mit Geduld.", ar: "فحص صانع الساعات كل ترس بصبرٍ ودقة.", note: "في الروايات والأخبار المكتوبة يسود زمن Präteritum." }
    ],
    story: "اشتهرت نورنبرغ تاريخياً بصناعة أدق الساعات الميكانيكية؛ والأزمنة الألمانية تعمل بنفس الدقة الساعية الواضحة.",
    tradition: "سرّ مهم للمتعلّم: لا ترهق نفسك بالـ Präteritum في الكلام اليومي — استخدم Perfekt دائماً ما عدا war و hatte والأفعال الناقصة!",
    vocab: [["spannend", "مشوّق", "A2"], ["Geduld", "صبر", "B1"], ["prüfte", "فحصَ", "B2"]],
    socratic: { q: "أي زمن ماضٍ يستخدمه الألمان في المحادثة اليومية مع الفعل «lesen»؟", a: "زمن Perfekt: «Ich habe gelesen»!" }
  },
  {
    id: 32, lang: "de", bcp: "de-DE", city: "فايمار · بيت غوته", titleAr: "فايمار — شعاع الحكمة في الأدب الألماني",
    interest: "أدب وفكر", mechanic: "beam", weather: "sun", landmark: "bookshop",
    palette: ["#211b15", "#3d3226", "#dfb569", "#faf6ef"],
    prompt: "سلّط الضوء على اقتباسات الأدب الألماني الكلاسيكي وتراكيبها البليغة:",
    states: [
      { label: "شعاع 1 · اللغة", phrase: "Wer fremde Sprachen nicht kennt, weiß nichts von seiner eigenen.", ar: "من لا يعرف لغات أجنبية لا يعرف شيئاً عن لغته الأم (غوته).", note: "أشهر مقولة للأديب الألماني يوهان غوته!" },
      { label: "شعاع 2 · المعرفة", phrase: "Es ist nicht genug zu wissen, man muss auch anwenden.", ar: "لا يكفي أن تعرف، بل لا بد أن تطبّق.", note: "«anwenden» = يطبّق عملياً." },
      { label: "شعاع 3 · الإتقان", phrase: "In der Beschränkung zeigt sich erst der Meister.", ar: "في الإيجاز وضبط النفس يظهر الأستاذ الحقيقي.", note: "فلسفة الإيجاز والصفاء التي تناسب التعلّم الهادئ." }
    ],
    story: "فايمار مدينة صغيرة لكنها كانت قلب الأدب والفلسفة الأوروبية بفضل غوته وشيلر وموسيقى باخ وليست.",
    tradition: "قيمة ثقافية: تقدّس الثقافة الألمانية مفهوم «Bildung» — أي بناء العقل والذائقة والأخلاق معاً وليس مجرد حفظ معلومات.",
    vocab: [["anwenden", "يطبّق عملياً", "B2"], ["Meister", "أستاذ متقن", "B1"], ["Bildung", "التكوين الثقافي والعقلي", "C1"]],
    socratic: { q: "ما معنى مقولة غوته عن تعلّم اللغات الأجنبية؟", a: "أن تعلّم لغة جديدة يكشف لك جماليات وبنية لغتك الأم نفسها بشكل أعمق!" }
  },
  {
    id: 33, lang: "de", bcp: "de-DE", city: "شتوتغارت · مختبر الهندسة", titleAr: "شتوتغارت — مقياس الدقة التقنية والمنطق",
    interest: "دبلوماسية وأعمال", mechanic: "meter", weather: "fog", landmark: "spires",
    palette: ["#151c24", "#263342", "#75c2d9", "#f4f8fb"],
    prompt: "ارفع دقة التعبير المنطقي في الوصف والتفسير بالألمانية:",
    states: [
      { label: "سبب بسيط", phrase: "Das System läuft stabil, denn es ist einfach.", ar: "يعمل النظام بثبات لأنه بسيط.", note: "«denn» لا تغيّر ترتيب الفعل." },
      { label: "شرط دقيق", phrase: "Je klarer die Struktur, desto leichter das Lernen.", ar: "كلما كانت البنية أوضح، كان التعلّم أسهل.", note: "«Je ..., desto ...» تركيب ألماني أنيق جداً (B2/C1)!" },
      { label: "خلاصة محكمة", phrase: "Zusammenfassend lässt sich sagen: Qualität braucht Ruhe.", ar: "وختاماً يمكن القول: الجودة تحتاج هدوءاً.", note: "«lässt sich sagen» صيغة مبني للمجهول راقية جداً." }
    ],
    story: "اشتهرت شتوتغارت بالدقة الهندسية؛ وهذه العقلية واضحة في بنية الجملة الألمانية المحكمة مثل «Je ..., desto ...».",
    tradition: "ذوق لغوي: التركيب «Je ... desto ...» يرفع مستوى حديثك الألماني فوراً بدرجة كاملة.",
    vocab: [["Je... desto...", "كلما... كلما...", "B2"], ["stabil", "ثابت ومستقر", "B1"], ["Zusammenfassend", "وختاماً / تلخيصاً", "C1"]],
    socratic: { q: "كيف تقول بالألمانية: «كلما قرأتُ أكثر، فهمتُ أفضل»؟", a: "«Je mehr ich lese, desto besser verstehe ich.»" }
  },
  {
    id: 34, lang: "de", bcp: "de-DE", city: "لايبزيغ · معرض الكتاب", titleAr: "لايبزيغ — نول الروابط المزدوجة (Doppelkonjunktionen)",
    interest: "أدب وفكر", mechanic: "loom", weather: "sun", landmark: "bookshop",
    palette: ["#1d1d26", "#313142", "#e3a85b", "#f8f7fa"],
    prompt: "انسج جملتين متكاملتين باستخدام الروابط المزدوجة الألمانية:",
    states: [
      { label: "sowohl ... als auch", phrase: "Ich liebe sowohl Literatur als auch Musik.", ar: "أحب كلاً من الأدب والموسيقى.", note: "تعادل «both ... and ...» وتمنح الجملة رصانة." },
      { label: "nicht nur ... sondern auch", phrase: "Sprachen öffnen nicht nur Türen, sondern auch Herzen.", ar: "اللغات لا تفتح الأبواب فحسب، بل القلوب أيضاً.", note: "من أجمل التراكيب المقنعة في المقالات." },
      { label: "entweder ... oder", phrase: "Wir lesen entweder am Morgen oder vor dem Schlafen.", ar: "نقرأ إما في الصباح أو قبل النوم.", note: "للتخيير الواضح بين خيارين." }
    ],
    story: "معرض لايبزيغ للكتاب من أعرق معارض أوروبا منذ القرن السابع عشر، وهو ملتقى القرّاء والمترجمين.",
    tradition: "مهارة كتابية: الروابط المزدوجة مطلوبة بقوة في اختبارات Goethe B2 و C1.",
    vocab: [["sowohl... als auch", "كلّ من... و...", "B2"], ["sondern auch", "بل أيضاً", "B1"], ["entweder... oder", "إما... أو...", "B1"]],
    socratic: { q: "ما الرابط المزدوج الألماني الذي يعني «ليس فقط... بل أيضاً»؟", a: "«nicht nur ..., sondern auch ...»" }
  },
  {
    id: 35, lang: "de", bcp: "de-DE", city: "قمة تسوغشبيتسه · الألب", titleAr: "تسوغشبيتسه — مقياس الطقس والأفعال الانعكاسية",
    interest: "مناخ وطبيعة", mechanic: "meter", weather: "snow", landmark: "mountain",
    palette: ["#132230", "#223b54", "#8fd3ff", "#f3f9ff"],
    prompt: "اختر درجة ارتفاعك في جبال الألب الألمانية مع العبارة المناسبة للطقس والشعور:",
    states: [
      { label: "الوادي الدافئ", phrase: "Ich freue mich auf eine ruhige Wanderung.", ar: "أتطلع بشوق إلى نزهة جبلية هادئة.", note: "«sich freuen auf» = يتطلع لشيء قادم." },
      { label: "المنحدر الضبابي", phrase: "Das Wetter kühlt sich oben schnell ab.", ar: "يبرد الطقس سريعاً في الأعلى.", note: "فعل انعكاسي ومنفصل معاً (sich abkühlen)." },
      { label: "القمة الثلجية", phrase: "Hier oben fühlt man sich wie über den Wolken.", ar: "هنا في الأعلى يشعر المرء كأنه فوق السحاب.", note: "«sich fühlen» = يشعر." }
    ],
    story: "المشي الجبلي في الطبيعة (Wandern) من أحب الهوايات للألمان في كل الفصول، وتجد لها لافتات ومسارات منظمة بدقة مدهشة.",
    tradition: "تقليد محلي حقيقي: يحيّي المتنزهون بعضهم في الجبال بعبارة «Grüß Gott!» في بافاريا حتى لو كانوا غرباء تماماً!",
    vocab: [["Wanderung", "نزهة مشي جبلية", "B1"], ["sich freuen auf", "يتطلع بشوق لـ", "A2"], ["Wolken", "سحب / غيوم", "A2"]],
    socratic: { q: "ما الفرق بين «sich freuen auf» و «sich freuen über»؟", a: "«auf» لشيء قادم في المستقبل، أما «über» فلشيء حدث بالفعل أو موجود الآن!" }
  },
  {
    id: 36, lang: "de", bcp: "de-DE", city: "ميونخ · الحديقة الإنجليزية", titleAr: "ميونخ — مفتاح توازن الحياة (Feierabend & Ruhe)",
    interest: "حياة يومية", mechanic: "radio", weather: "sun", landmark: "pavilion",
    palette: ["#1a2b20", "#2d4c38", "#e0bc6c", "#f7faf5"],
    prompt: "استمع لعبارات الهدوء والسكينة بعد يوم دراسي مثمر في بافاريا:",
    states: [
      { label: "تحية بافاريا", phrase: "Grüß Gott! Ein wunderbarer Nachmittag im Park.", ar: "تحية بافارية دافئة! ما أجمل هذه الظهيرة في الحديقة.", note: "«Grüß Gott» التحية اليومية الدافئة في جنوب ألمانيا." },
      { label: "احترام الراحة", phrase: "Am Sonntag bleiben die Geschäfte ruhig geschlossen.", ar: "يوم الأحد تبقى المتاجر مغلقة في هدوء تام.", note: "قانون «Sonntagsruhe» يحمي هدوء يوم الأحد في ألمانيا!" },
      { label: "وداع لطيف", phrase: "Schönen Feierabend und bis morgen!", ar: "أمسية راحة سعيدة وإلى اللقاء غداً!", note: "أكثر جملة وداع محبوبة بين الألمان مساءً." }
    ],
    story: "في ألمانيا، الهدوء حقٌّ محفوظ بالقانون (Ruhezeit)؛ يوم الأحد تغلق المحلات ويعمّ السكون الحدائق والبيوت.",
    tradition: "تقليد محلي وقانون فعلي: إغلاق المتاجر يوم الأحد واحترام ساعات الهدوء المسائية قاعدة حقيقية في ألمانيا كلها.",
    vocab: [["Grüß Gott", "تحية جنوب ألمانيا", "A2"], ["Ruhe", "هدوء وسكينة", "A2"], ["geschlossen", "مغلق", "A1"]],
    socratic: { q: "هل تفتح معظم المتاجر العادية في ألمانيا يوم الأحد؟", a: "لا، تغلق احتراماً لقانون هدوء الأحد (Sonntagsruhe)!" }
  }
);
