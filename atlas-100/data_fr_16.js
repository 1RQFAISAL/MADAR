/* MADAR 100-World Atlas — 🇫🇷 FRENCH (16 Handcrafted Interactive Worlds: #37–#52) */
window.MADAR_ATLAS_WORLDS = window.MADAR_ATLAS_WORLDS || [];
window.MADAR_ATLAS_WORLDS.push(
  {
    id: 37, lang: "fr", bcp: "fr-FR", city: "باريس · مخبز حي ماريه (Boulangerie)", titleAr: "مخبز باريس — عدّاد الكرواسون والكمية والتهذيب",
    interest: "مقاهي وطعام", mechanic: "counter", weather: "sun", landmark: "bakery",
    palette: ["#291b1c", "#4b2e31", "#e8bd70", "#fbf6ef"],
    prompt: "غيّر الكمية داخل المخبز الباريسي واسمع كيف تتغير صيغة الطلب والجمع والتذكير والتأنيث:",
    states: [
      { label: "1 كرواسون", phrase: "Bonjour Madame ! Un croissant au beurre, s'il vous plaît.", ar: "صباح الخير سيدتي! كرواسون واحد بالزبدة، من فضلك.", note: "البدء بـ «Bonjour» + «un croissant» (مذكر) + «au beurre»." },
      { label: "2 كرواسون + باغيت", phrase: "Bonjour ! Je voudrais deux croissants et une baguette tradition.", ar: "صباح الخير! أودّ قطعتي كرواسون وخبزة باغيت تقليدية.", note: "«Je voudrais» مهذّبة و«baguette» مؤنثة فتأخذ «une»." },
      { label: "طلب عائلي (4 قطع)", phrase: "Bonjour ! Quatre pains au chocolat, et ce sera tout, merci !", ar: "صباح الخير! أربع قطع بان أو شوكولا، وهذا كل شيء، شكراً!", note: "«ce sera tout» عبارة باريسية أصيلة لإنهاء الطلب." }
    ],
    story: "أصل فكرة الكرواسون جاء من خبز هلالي نمساوي (Kipferl) في فيينا، ونقله خباز نمساوي إلى باريس سنة 1839، ثم حوّله الفرنسيون بعجينة الزبدة المورّقة إلى أيقونة الصباح الفرنسي!",
    tradition: "تقليد محلي حقيقي: خبز «baguette de tradition» محمي بقانون فرنسي يحدد مكوناته الأربع فقط (دقيق، ماء، خميرة، ملح) — أما اختيار croissant أم pain au chocolat فذوق شخصي.",
    vocab: [["au beurre", "بالزبدة النقية", "A2"], ["Je voudrais", "أودّ لو سمحت", "A1"], ["ce sera tout", "هذا كل شيء", "B1"]],
    socratic: { q: "ما أصل فكرة الكرواسون الهلالي تاريخياً قبل تطويره بالزبدة في باريس؟", a: "خبز Kipferl النمساوي في فيينا، ثم أبدعه الخبازون الفرنسيون بالعجينة المورّقة بالزبدة!" }
  },
  {
    id: 38, lang: "fr", bcp: "fr-FR", city: "باريس · مقهى سان جيرمان", titleAr: "سان جيرمان — بوابة Bonjour المقدّسة",
    interest: "حياة يومية", mechanic: "distance", weather: "lanterns", landmark: "cafe",
    palette: ["#152136", "#233659", "#d68a5c", "#f9f6f1"],
    prompt: "حرّك المؤشر لتشاهد كيف تفتح كلمة «Bonjour» القلوب في باريس مقابل الطلب المباشر:",
    states: [
      { label: "بدون تحية (خطأ!)", phrase: "Un café.", ar: "قهوة. (مباشرة وجافة جداً — يُفهم كقلة أدب في فرنسا!)", note: "تذكّر: في فرنسا التحية تسبق أي سؤال أو طلب دائماً." },
      { label: "تحية الصباح (مثالي)", phrase: "Bonjour Monsieur ! Un café allongé, s'il vous plaît.", ar: "صباح الخير سيدي! قهوة مخففة قليلاً، من فضلك.", note: "«Bonjour Monsieur/Madame» تغيّر المعاملة 180 درجة!" },
      { label: "تحية المساء (بعد 18:00)", phrase: "Bonsoir ! Auriez-vous une table tranquille près de la fenêtre ?", ar: "مساء الخير! هل لديكم طاولة هادئة قرب النافذة؟", note: "«Auriez-vous» (صيغة الشرط) قمة الأناقة الباريسية." }
    ],
    story: "في مقاهي سان جيرمان التاريخية، كانت تجلس نخب الأدب والفلسفة؛ التحية في فرنسا ليست روتيناً بل اعتراف بإنسانية الشخص أمامك.",
    tradition: "تقليد محلي راسخ 100%: قول Bonjour (أو Bonsoir مساءً) عند دخول أي متجر أو مقهى قاعدة لا تُكسر في فرنسا.",
    vocab: [["Bonjour", "صباح الخير / تحية النهار", "A1"], ["Bonsoir", "مساء الخير", "A1"], ["tranquille", "هادئ", "A2"]],
    socratic: { q: "ما أول كلمة لا بد أن تقولها عند دخول أي محل في فرنسا حتى لو كنت ستسأل عن الاتجاه فقط؟", a: "«Bonjour» نهاراً أو «Bonsoir» مساءً!" }
  },
  {
    id: 39, lang: "fr", bcp: "fr-FR", city: "باريس · جسر ألكسندر الثالث ونهر السين", titleAr: "نهر السين — جسر الوصل الصوتي (La Liaison)",
    interest: "موسيقى وفن", mechanic: "tone", weather: "glow", landmark: "bridge",
    palette: ["#1e1b2e", "#382f52", "#f0b775", "#faf5ef"],
    prompt: "اضغط لتسمع سحر الوصل الصوتي (Liaison) الذي يجعل الفرنسية تنساب كالموسيقى:",
    states: [
      { label: "les_amis (Z ناعمة)", phrase: "Les amis arrivent au coucher du soleil.", ar: "يصل الأصدقاء عند غروب الشمس.", note: "تُنطق s في les مثل حرف z ناعم: «ليزامي»!" },
      { label: "un_excellent (N متصلة)", phrase: "C'est un excellent roman classique.", ar: "إنها رواية كلاسيكية ممتازة.", note: "تتصل n في un بحرف العلة التالي: «أونيكسيلون»." },
      { label: "vous_avez (Z متصلة)", phrase: "Vous avez une très belle prononciation.", ar: "لديك نطق جميل جداً.", note: "الربط الصوتي هو سرّ انسيابية الفرنسية الساحرة." }
    ],
    story: "لا تُنطق الحروف الأخيرة في الفرنسية عادةً، لكنها تستيقظ فجأة لتصل الكلمة بالكلمة التالية إذا بدأت بحرف علة!",
    tradition: "سرّ النطق الفرنسي: إتقان الوصل (Liaison) يجعل جملك الفرنسية تبدو طبيعية وموسيقية من الأسبوع الأول.",
    vocab: [["coucher du soleil", "غروب الشمس", "B1"], ["roman", "رواية", "A2"], ["liaison", "وصل صوتي", "B2"]],
    socratic: { q: "كيف يُنطق حرف s في عبارة «les amis» بسبب الوصل الصوتي؟", a: "يُنطق كصوت «z» ناعم متصل بالكلمة التالية: لي-زامي!" }
  },
  {
    id: 40, lang: "fr", bcp: "fr-FR", city: "باريس · متحف اللوفر", titleAr: "اللوفر — راديو فن النقاش والتدرّج (Nuancer)",
    interest: "أدب وفكر", mechanic: "radio", weather: "sun", landmark: "spires",
    palette: ["#1d2330", "#333e54", "#e3c07b", "#faf7f2"],
    prompt: "اضبط تردد النقاش الفكري الفرنسي من الموافقة الهادئة إلى الاختلاف الأنيق:",
    states: [
      { label: "تقدير الفكرة", phrase: "Tout à fait — votre analyse est d'une grande finesse.", ar: "تماماً — تحليلك يتميز بدقة ورهافة عالية.", note: "«finesse» كلمة فرنسية عالمية للدقة الراقية." },
      { label: "إضافة تفصيل (Nuancer)", phrase: "C'est juste, mais permettez-moi de nuancer ce point.", ar: "هذا صحيح، لكن اسمح لي بإضافة تفصيل دقيق لهذه النقطة.", note: "الفعل «nuancer» جوهري في الثقافة الفكرية الفرنسية!" },
      { label: "رأي مقابل بلباقة", phrase: "Je comprends votre logique ; cela dit, un autre angle existe.", ar: "أفهم منطقك؛ ومع ذلك توجد زاوية أخرى.", note: "«cela dit» رابط فرنسي أنيق (B2/C1)." }
    ],
    story: "في الثقافة الفرنسية، النقاش ليس صراعاً بل «رياضة عقلية ممتعة» — مخالفة رأيك بأدب تعني أن محاورك يحترم ذكاءك.",
    tradition: "عرف ثقافي حقيقي: يُقدّر الفرنسيون الصراحة الفكرية والـ «esprit critique» (التفكير النقدي) في المقاهي والجامعات.",
    vocab: [["finesse", "دقة ورهافة", "C1"], ["nuancer", "يُبرز الفروق الدقيقة", "C1"], ["cela dit", "ومع ذلك", "B2"]],
    socratic: { q: "هل يعني اختلاف الفرنسي مع رأيك في نقاش أنه غاضب منك؟", a: "لا أبداً! في فرنسا النقاش والاختلاف الفكري دليل اهتمام واحترام لعقلك." }
  },
  {
    id: 41, lang: "fr", bcp: "fr-FR", city: "فرساي · قاعة المرايا", titleAr: "فرساي — مقياس الاحترام بين Vous و Tu",
    interest: "دبلوماسية وأعمال", mechanic: "distance", weather: "lanterns", landmark: "palace",
    palette: ["#211b2b", "#3d3050", "#ebca78", "#fbf8f2"],
    prompt: "حرّك المؤشر لتتقن التمييز الفرنسي الدقيق بين الرسمية (Vouvoiement) والودّ (Tutoiement):",
    states: [
      { label: "رسمي (Vous)", phrase: "Pourriez-vous me conseiller un livre d'histoire ?", ar: "هل يمكنك (حضرتك) أن تنصحني بكتاب تاريخ؟", note: "«Vous» تحفظ الهيبة والاحترام مع كل من لا تعرفه شخصياً." },
      { label: "استئذان للتقارب", phrase: "Si cela ne vous dérange pas, on peut se tutoyer ?", ar: "إن لم يزعجك ذلك، هل يمكننا استخدام صيغة Tu الودية؟", note: "استئذان لطيف ومهذّب جداً." },
      { label: "صداقة (Tu)", phrase: "Tu viens prendre un thé près du jardin ?", ar: "هل تأتي لشرب شاي قرب الحديقة؟", note: "«Tu» بين الأصدقاء والطلاب والعائلة." }
    ],
    story: "للفرنسية فعلان خاصان بهذه الظاهرة: «vouvoyer» (مخاطبة بـ Vous) و«tutoyer» (مخاطبة بـ Tu) — تماماً مثل الألمانية!",
    tradition: "عرف اجتماعي راسخ: استخدام Vous مع أي شخص بالغ غريب قاعدة أمان وذوق في فرنسا.",
    vocab: [["vouvoyer", "يخاطب بصيغة الاحترام Vous", "B2"], ["tutoyer", "يخاطب بصيغة الودّ Tu", "B2"], ["conseiller", "ينصح", "A2"]],
    socratic: { q: "ما الفعل الفرنسي الذي يعني «الانتقال لاستخدام صيغة Tu الودية»؟", a: "«tutoyer» (أو se tutoyer)!" }
  },
  {
    id: 42, lang: "fr", bcp: "fr-FR", city: "ليون · عاصمة المطبخ الفرنسي", titleAr: "ليون — مائدة الآداب الفرنسية والباغيت",
    interest: "مقاهي وطعام", mechanic: "builder", weather: "embers", landmark: "cafe",
    palette: ["#2c181a", "#522b30", "#e6b96c", "#fcf7f0"],
    prompt: "اختر تفصيلة على المائدة الفرنسية لتكتشف التقاليد الحقيقية مقابل العادات الشخصية:",
    states: [
      { label: "كسر الباغيت باليد", phrase: "On rompt la baguette à la main, jamais au couteau.", ar: "يُكسر خبز الباغيت باليد على المائدة ولا يُقطع بالسكين.", note: "تقليد فرنسي أصيل يُظهر احترام الخبز الطازج." },
      { label: "القهوة بعد الأكل", phrase: "Un espresso après le repas, jamais pendant le plat.", ar: "الإسبريسو يُشرب بعد الانتهاء من الطعام، لا أثناء الطبق الرئيسي.", note: "للاستمتاع بكل مرحلة من الوجبة على حدة." },
      { label: "الإشادة بالطباخ", phrase: "C'était absolument délicieux — merci pour l'accueil !", ar: "كان الطعام شهياً للغاية — شكراً على حفاوة الاستقبال!", note: "«l'accueil» = حفاوة الاستقبال." }
    ],
    story: "صنّفت اليونسكو «الوجبة الفرنسية التذوقية» كتراث ثقافي غير مادي للإنسانية لأنها طقس للتواصل والتمهّل والحديث الهادئ.",
    tradition: "تقليد محلي حقيقي: كسر الخبز باليد وعدم الاستعجال أثناء الوجبة من صميم «Savoir-vivre» الفرنسي.",
    vocab: [["à la main", "باليد", "A2"], ["repas", "وجبة طعام", "A1"], ["accueil", "استقبال وترحيب", "B1"]],
    socratic: { q: "كيف يُؤكل خبز الباغيت على طاولة الطعام التقليدية في فرنسا؟", a: "يُكسر باليد قطعاً صغيرة ويُوضع بجانب الطبق لا فوقه!" }
  },
  {
    id: 43, lang: "fr", bcp: "fr-FR", city: "بروفانس · حقول الخزامى", titleAr: "بروفانس — شعاع صيغة الشعور والشك (Le Subjonctif)",
    interest: "قواعد ذكية", mechanic: "beam", weather: "petals", landmark: "mountain",
    palette: ["#241b36", "#423261", "#d9a9f5", "#faf6ff"],
    prompt: "سلّط شعاع الشعور أو الضرورة لترى متى تستخدم الفرنسية صيغة «Subjonctif» الساحرة:",
    states: [
      { label: "حقيقة واضحة (Indicatif)", phrase: "Je sais que la Provence est lumineuse en juin.", ar: "أعلم أن بروفانس مشرقة في شهر يونيو.", note: "اليقين (Je sais que) يأخذ المضارع العادي." },
      { label: "رغبة وشعور (Subjonctif)", phrase: "Je suis ravi que tu viennes découvrir la région.", ar: "يسعدني كثيراً أن تأتي لاكتشاف المنطقة.", note: "المشاعر والرغبات تفعّل صيغة الـ Subjonctif (viennes)!" },
      { label: "ضرورة (Il faut que)", phrase: "Il faut que nous prenions le temps de respirer.", ar: "لا بد أن نأخذ وقتاً للتنفس والهدوء.", note: "«Il faut que» أشهر مفتاح لصيغة الـ Subjonctif." }
    ],
    story: "صيغة Subjonctif هي «العدسة العاطفية» للفرنسية — تميّز بها بين ما تراه كحقيقة صلبة وبين ما تتمنّاه أو تشعر به.",
    tradition: "مفتاح DELF B2: إتقان «Il faut que + subjonctif» يمنح حديثك الفرنسي أناقة فورية.",
    vocab: [["ravi", "مسرور للغاية", "B1"], ["lumineuse", "مشرقة ومضيئة", "B2"], ["Il faut que", "لا بد أن", "B1"]],
    socratic: { q: "أي عبارة تستدعي صيغة Subjonctif في الفرنسية: «Je sais que» أم «Il faut que»؟", a: "«Il faut que» لأنها تعبّر عن ضرورة لا حقيقة واقعة!" }
  },
  {
    id: 44, lang: "fr", bcp: "fr-FR", city: "مونمارتر · ساحة الرسامين", titleAr: "مونمارتر — مقياس الألوان والمزاج الفنّي",
    interest: "موسيقى وفن", mechanic: "meter", weather: "glow", landmark: "spires",
    palette: ["#291c24", "#4d3342", "#f2b272", "#fdf6f0"],
    prompt: "حرّك المؤشر الفني لتتعلّم كيف يصف الفرنسيون الجمال والذائقة بدقة:",
    states: [
      { label: "إعجاب لطيف", phrase: "Ce tableau a un charme discret et apaisant.", ar: "لهذه اللوحة سحر هادئ ومريح للنفس.", note: "«apaisant» صفة رائعة تعني مريح ومهدّئ." },
      { label: "تذوّق فني", phrase: "La lumière dorée révèle toute la profondeur du paysage.", ar: "يكشف الضوء الذهبي كامل عمق المشهد.", note: "«profondeur» = عمق." },
      { label: "تعبير فرنسي أصيل", phrase: "Il y a ici un certain « je ne sais quoi ».", ar: "يوجد هنا سحر خاص يصعب وصفه بالكلمات.", note: "تعبير فرنسي دخل الإنجليزية وكل لغات العالم!" }
    ],
    story: "تلة مونمارتر في باريس جمعت أعظم الرسامين الانطباعيين الذين رسموا الضوء واللحظة العابرة.",
    tradition: "جمال لغوي: عبارة «je ne sais quoi» تُستخدم لوصف جاذبية خفية راقية في الفن أو الأسلوب.",
    vocab: [["apaisant", "مريح ومهدّئ", "B2"], ["profondeur", "عمق", "B2"], ["je ne sais quoi", "سحر خفي لا يُوصف", "C1"]],
    socratic: { q: "ماذا تعني عبارة «un certain je ne sais quoi»؟", a: "جاذبية أو أناقة خفية مميزة يصعب حصرها في كلمة واحدة!" }
  },
  {
    id: 45, lang: "fr", bcp: "fr-FR", city: "مترو باريس · محطة شاتليه", titleAr: "مترو باريس — بوصلة الاتجاهات والحركة",
    interest: "سفر ومدن", mechanic: "compass", weather: "rain", landmark: "metro",
    palette: ["#14242b", "#223f4b", "#75cfb8", "#f4faf8"],
    prompt: "اختر اتجاهك في مترو باريس لتتقن السؤال والفهم السريع للاتجاهات:",
    states: [
      { label: "الاتجاه المباشر", phrase: "Prenez la ligne 1, direction La Défense.", ar: "خذ الخط رقم 1 باتجاه لا ديفونس.", note: "مترو باريس يُعرّف دائماً باسم آخر محطة (Direction...)." },
      { label: "التبديل (Correspondance)", phrase: "Changez à Châtelet pour la ligne 4.", ar: "بدّل في محطة شاتليه إلى الخط 4.", note: "كلمة «Correspondance» تعني تبديل القطار!" },
      { label: "الخروج (Sortie)", phrase: "Suivez la sortie numéro 3 vers la Seine.", ar: "اتبع المخرج رقم 3 نحو نهر السين.", note: "«Sortie» = مخرج (كلمة مفتاحية في كل مكان بفرنسا)." },
      { label: "الشكر السريع", phrase: "Merci infiniment, bonne continuation !", ar: "شكراً جزيلاً بلا حدود، أتمنى لك التوفيق!", note: "«bonne continuation» تحية وداع فرنسية راقية." }
    ],
    story: "مترو باريس يتميز بمداخل فن الآرت نوفو الخضراء الأيقونية وبسهولة التنقل فيه بمجرد حفظ كلمتي Direction و Correspondance.",
    tradition: "معلومة عملية: لا تبحث عن «شمال/جنوب» في مترو باريس — انظر دائماً لاسم المحطة الأخيرة في ذلك الاتجاه!",
    vocab: [["correspondance", "تبديل خط المترو", "B1"], ["sortie", "مخرج", "A1"], ["direction", "باتجاه", "A1"]],
    socratic: { q: "ماذا تعني لافتة «Correspondance» داخل محطة مترو باريس؟", a: "تعني ممر التبديل للانتقال إلى خط مترو آخر!" }
  },
  {
    id: 46, lang: "fr", bcp: "fr-FR", city: "نيس · ساحل الكوت دازور", titleAr: "نيس — ساعة أزمنة الماضي (Passé Composé vs Imparfait)",
    interest: "قواعد ذكية", mechanic: "clock", weather: "sun", landmark: "lighthouse",
    palette: ["#13293d", "#204769", "#f5c469", "#f4f9fd"],
    prompt: "حرّك الساعة بين «الخلفية الوصفية» و«الحدث المفاجئ» في الحكاية الفرنسية:",
    states: [
      { label: "الوصف (Imparfait)", phrase: "La mer brillait doucement et l'air sentait le jasmin.", ar: "كان البحر يتلألأ بنعومة وكان الهواء يفوح بالياسمين.", note: "Imparfait يرسم لوحة الخلفية الهادئة." },
      { label: "الحدث (Passé Composé)", phrase: "Soudain, un voilier blanc a traversé l'horizon.", ar: "فجأةً، عبر قارب شراعي أبيض الأفق.", note: "Passé Composé يسجّل الحدث المحدد المفاجئ." },
      { label: "المزج الكامل", phrase: "Je lisais sur la promenade quand mon ami m'a appelé.", ar: "كنتُ أقرأ على الممشى عندما اتصل بي صديقي.", note: "هذه الثنائية هي قلب السرد القصصي في الفرنسية!" }
    ],
    story: "تخيّل الفيلم: الـ Imparfait هو الديكور والإضاءة والموسيقى الخلفية، والـ Passé Composé هو الفعل الذي يقع أمام الكاميرا!",
    tradition: "قاعدة ذهبية للفرنسية: متى ما تخيّلت الفرق بين «الديكور» و«الحدث»، صار الماضي الفرنسي سهلاً وممتعاً.",
    vocab: [["soudain", "فجأة", "B1"], ["brillait", "كان يتلألأ", "B1"], ["promenade", "ممشى التنزّه", "A2"]],
    socratic: { q: "في جملة «كنت أقرأ حين رنّ الهاتف»، أي فعل نضعه في Imparfait وأيهما في Passé Composé؟", a: "«كنت أقرأ» في Imparfait (خلفية)، و«رنّ الهاتف» في Passé Composé (حدث مفاجئ)!" }
  },
  {
    id: 47, lang: "fr", bcp: "fr-FR", city: "ستراسبورغ · البرلمان الأوروبي", titleAr: "ستراسبورغ — نول لغة الدبلوماسية العالمية",
    interest: "دبلوماسية وأعمال", mechanic: "loom", weather: "fog", landmark: "bridge",
    palette: ["#151e30", "#243452", "#d4b26a", "#f5f7fb"],
    prompt: "ركّب صياغة دبلوماسية فرنسية من لغة المعاهدات والمنظمات الدولية:",
    states: [
      { label: "افتتاح رسمي", phrase: "Il convient de souligner l'importance du dialogue.", ar: "يجدر التأكيد على أهمية الحوار.", note: "«Il convient de souligner» عبارة دبلوماسية فاخرة (C1)." },
      { label: "توازن موضوعي", phrase: "D'une part la tradition, d'autre part l'innovation.", ar: "من جهةٍ الأصالة، ومن جهةٍ أخرى الابتكار.", note: "«D'une part ... d'autre part» توازن بلاغي محكم." },
      { label: "ختام بنّاء", phrase: "En somme, la coopération demeure la voie la plus sage.", ar: "خلاصة القول، يظل التعاون هو المسار الأكثر حكمة.", note: "«demeure» أرقى من reste." }
    ],
    story: "كانت الفرنسية لقرون لغة المعاهدات الدولية والدبلوماسية الأوروبية بسبب وضوح تراكيبها ومنطقها المتماسك.",
    tradition: "معلومة تاريخية: كلمات مثل attaché و communiqué و détente و rapprochement دخلت السياسة العالمية مباشرة من الفرنسية!",
    vocab: [["il convient de", "يجدر أن", "C1"], ["souligner", "يؤكّد على", "B2"], ["en somme", "خلاصة القول", "C1"]],
    socratic: { q: "ما البديل الدبلوماسي الأرقى للفعل «reste» (يبقى) في الفرنسية الرسمية؟", a: "«demeure»!" }
  },
  {
    id: 48, lang: "fr", bcp: "fr-FR", city: "وادي اللوار · القصور التاريخية", titleAr: "وادي اللوار — بوصلة حروف الجر المكانية",
    interest: "سفر ومدن", mechanic: "compass", weather: "sun", landmark: "castle",
    palette: ["#1e2620", "#354539", "#e5c176", "#f8faf5"],
    prompt: "اختر نوع المكان لتختار حرف الجر الفرنسي الصحيح تلقائياً (à / en / au):",
    states: [
      { label: "المدن (à)", phrase: "Nous partons à Paris puis à Lyon.", ar: "ننطلق إلى باريس ثم إلى ليون.", note: "المدن تأخذ دائماً «à»!" },
      { label: "الدول المؤنثة (en)", phrase: "J'étudie en France et en Italie.", ar: "أدرس في فرنسا وفي إيطاليا.", note: "الدول المنتهية بـ e تأخذ «en»." },
      { label: "الدول المذكرة (au)", phrase: "Mon ami travaille au Japon et au Maroc.", ar: "يعمل صديقي في اليابان وفي المغرب.", note: "الدول المذكرة المفردة تأخذ «au»." },
      { label: "الدول الجمع (aux)", phrase: "Les conférences ont lieu aux États-Unis.", ar: "تُعقد المؤتمرات في الولايات المتحدة.", note: "الدول الجمع تأخذ «aux»." }
    ],
    story: "قصر شامبور وقصور وادي اللوار تمثل قمة العمارة الفرنسية؛ وقواعد حروف الجر للدول في الفرنسية واضحة ومنظمة مثل حدائقها الهندسية!",
    tradition: "قاعدة سريعة: مدينة ← à · دولة مؤنثة ← en · دولة مذكرة ← au · دولة جمع ← aux.",
    vocab: [["partons", "ننطلق / نسافر", "A1"], ["château", "قصر تاريخي", "A2"], ["ont lieu", "تُعقد / تقام", "B2"]],
    socratic: { q: "ماذا نقول بالفرنسية: «في باريس» و«في فرنسا»؟", a: "«à Paris» (مدينة) و «en France» (دولة مؤنثة)!" }
  },
  {
    id: 49, lang: "fr", bcp: "fr-FR", city: "السوربون · المدرّج العريق", titleAr: "السوربون — مقياس بنية المقال الفرنسي (Thèse / Antithèse)",
    interest: "أدب وفكر", mechanic: "beam", weather: "rain", landmark: "bookshop",
    palette: ["#1c1e2b", "#31354d", "#d8b46c", "#f8f7fa"],
    prompt: "حرّك الضوء عبر المنهجية الفرنسية الشهيرة (أطروحة ← نقيض ← تركيب):",
    states: [
      { label: "الأطروحة (Thèse)", phrase: "Certes, la technologie accélère l'accès au savoir.", ar: "لا شك أن التقنية تُسرّع الوصول إلى المعرفة.", note: "«Certes» تعني «بالتأكيد/صحيح أن» وتمهّد للنقاش." },
      { label: "النقيض (Antithèse)", phrase: "Toutefois, elle ne remplace jamais la réflexion lente.", ar: "غير أنها لا تحلّ أبداً محل التفكّر الهادئ.", note: "«Toutefois» رابط استدراك فرنسي رفيع." },
      { label: "التركيب (Synthèse)", phrase: "L'équilibre réside dans un usage réfléchi et maîtrisé.", ar: "يكمن التوازن في استخدام واعٍ ومُحكم.", note: "التفكير الفرنسي يعشق «التركيب المتوازن» في الخاتمة." }
    ],
    story: "في الجامعات الفرنسية يتدرّب الطلاب منذ الصغر على المنهج الجدلي ثلاثي الأجزاء (Thèse - Antithèse - Synthèse).",
    tradition: "تقليد تعليمي فرنسي: هذا الهيكل يجعل أي مقال تكتبه بالفرنسية (أو حتى بالإنجليزية!) مقنعاً وشديد التنظيم.",
    vocab: [["certes", "لا شك أن / صحيح أن", "C1"], ["toutefois", "غير أن / ومع ذلك", "B2"], ["réside dans", "يكمن في", "C1"]],
    socratic: { q: "ما الكلمات الثلاث التي تمثل منهجية المقال الفرنسي الكلاسيكي؟", a: "Thèse (أطروحة) ← Antithèse (نقيض) ← Synthèse (تركيب متوازن)!" }
  },
  {
    id: 50, lang: "fr", bcp: "fr-FR", city: "مارسيليا · سوق الميناء", titleAr: "مارسيليا — عدّاد السوق والأسعار والتذوق",
    interest: "حياة يومية", mechanic: "counter", weather: "waves", landmark: "ship",
    palette: ["#122738", "#1f425e", "#f2b863", "#f4f9fc"],
    prompt: "جرّب عبارات التسوّق الودود والسؤال عن الأسعار في أسواق جنوب فرنسا:",
    states: [
      { label: "السؤال عن السعر", phrase: "Bonjour ! Combien coûte ce panier d'olives ?", ar: "صباح الخير! كم سعر سلة الزيتون هذه؟", note: "«Combien coûte...» للسؤال عن المفرد." },
      { label: "طلب التذوق بلطف", phrase: "Est-ce que je pourrais goûter un petit morceau ?", ar: "هل يمكنني تذوّق قطعة صغيرة؟", note: "في الأسواق الشعبية يرحّب الباعة بالتذوّق بسرور." },
      { label: "الدفع والشكر", phrase: "Je vais prendre deux cents grammes, merci beaucoup !", ar: "سآخذ مئتي غرام، شكراً جزيلاً!", note: "«Je vais prendre» العبارة الأشهر للشراء في فرنسا." }
    ],
    story: "أسواق جنوب فرنسا المفعمة بالزيتون والأعشاب والمأكولات المتوسطية تجمع الدفء الجنوبي باللباقة الفرنسية.",
    tradition: "عادة محلية: في الأسواق الفرنسية لا تلمس الفاكهة بيدك قبل استئذان البائع — اسأله وسينتقي لك أفضلها!",
    vocab: [["combien coûte", "كم يكلف", "A1"], ["goûter", "يتذوّق", "A2"], ["Je vais prendre", "سآخذ (عند الشراء)", "A2"]],
    socratic: { q: "ما العبارة الفرنسية الطبيعية التي تعني «سآخذ هذا» عند البائع؟", a: "«Je vais prendre ça / celui-ci.»" }
  },
  {
    id: 51, lang: "fr", bcp: "fr-FR", city: "بوردو · ساحات الحجر الذهبي", titleAr: "بوردو — مقياس التعابير الاصطلاحية الظريفة",
    interest: "حياة يومية", mechanic: "meter", weather: "sun", landmark: "bridge",
    palette: ["#291b1a", "#4c312f", "#e5b869", "#fbf6f0"],
    prompt: "ارفع مستوى طلاقتك بالتعابير الفرنسية الحقيقية التي لا تُترجم حرفياً:",
    states: [
      { label: "التعبير 1", phrase: "C'est dans la poche ! (في الجيب)", ar: "الأمر مضمون ومحسوم 100%!", note: "تعبير حيّ شائع جداً عند النجاح في اختبار." },
      { label: "التعبير 2", phrase: "Petit à petit, l'oiseau fait son nid.", ar: "شيئاً فشيئاً يبني العصفور عشّه (الصبر يصنع الإتقان).", note: "من أجمل الأمثال الفرنسية لتعلّم اللغات!" },
      { label: "التعبير 3", phrase: "Avoir le coup de foudre pour une langue.", ar: "الوقوع في حب لغة من النظرة الأولى!", note: "«coup de foudre» = صاعقة الإعجاب الفوري." }
    ],
    story: "الأمثال والتعابير الفرنسية مليئة بالصور الشعرية المأخوذة من الطبيعة والحياة اليومية.",
    tradition: "إضافة رائعة لمفرداتك: استخدام مثل واحد مثل «Petit à petit, l'oiseau fait son nid» يبهج أي متحدث فرنسي!",
    vocab: [["dans la poche", "مضمون ومحسوم", "B2"], ["nid", "عشّ", "B1"], ["coup de foudre", "إعجاب فوري عميق", "B2"]],
    socratic: { q: "ماذا يقصد الفرنسي عندما يقول «C'est dans la poche»؟", a: "أن النجاح أو المهمة مضمونة ومحسومة!" }
  },
  {
    id: 52, lang: "fr", bcp: "fr-FR", city: "نورماندي · ساحل المطر والكتّاب", titleAr: "نورماندي — نغمة القراءة الأدبية الهادئة",
    interest: "أدب وفكر", mechanic: "tone", weather: "rain", landmark: "lighthouse",
    palette: ["#15222b", "#263d4d", "#a6c9de", "#f4f8fb"],
    prompt: "تدرّب على نغمة القراءة الفرنسية المتأنية في الأدب الكلاسيكي:",
    states: [
      { label: "نغمة التأمل", phrase: "La pluie dessinait des lignes d'argent sur la vitre.", ar: "كان المطر يرسم خطوطاً من الفضة على الزجاج.", note: "إيقاع متناغم هادئ (أسلوب فلوبير)." },
      { label: "نغمة الاستفهام", phrase: "Et si chaque langue nous offrait une seconde vie ?", ar: "وماذا لو منحتنا كل لغة حياةً ثانية؟", note: "ترتفع النغمة بلطف في نهاية السؤال الفرنسي." },
      { label: "نغمة الختام", phrase: "Lire, c'est voyager sans quitter sa chambre.", ar: "القراءة هي أن تسافر دون أن تغادر غرفتك.", note: "حكمة أدبية فرنسية خالدة." }
    ],
    story: "نورماندي هي موطن الروائي غوستاف فلوبير الذي كان يبحث عن «الكلمة الدقيقة الوحيدة» (Le mot juste) لساعات طويلة.",
    tradition: "مبدأ «Le mot juste»: اختيار الكلمة الصحيحة الواحدة يغني عن فقرة كاملة من التطويل.",
    vocab: [["vitre", "زجاج النافذة", "B1"], ["argent", "فضة", "A2"], ["le mot juste", "الكلمة الدقيقة المناسبة", "C1"]],
    socratic: { q: "ما المبدأ الأدبي الذي اشتهر به فلوبير ويعني «الكلمة الدقيقة الوحيدة»؟", a: "«Le mot juste»!" }
  }
);
