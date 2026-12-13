/* MADAR 100-World Atlas — 🇮🇹 ITALIAN (16 Handcrafted Interactive Worlds: #53–#68) */
window.MADAR_ATLAS_WORLDS = window.MADAR_ATLAS_WORLDS || [];
window.MADAR_ATLAS_WORLDS.push(
  {
    id: 53, lang: "it", bcp: "it-IT", city: "نابولي · فرن البيتزا الحجري", titleAr: "نابولي — لوحة بيتزا مارغريتا وسرّ رفض الكاتشب!",
    interest: "مقاهي وطعام", mechanic: "builder", weather: "embers", landmark: "bakery",
    palette: ["#2e1512", "#59261f", "#f0b454", "#fdf6ee"],
    prompt: "اختر مكونات البيتزا لتشاهد ردّة فعل شيف نابولي وتفهم الفرق بين التقليد والذوق الشخصي:",
    states: [
      { label: "🍅 طماطم San Marzano", phrase: "Perfetto! Pomodoro San Marzano fresco dal Vesuvio.", ar: "مثالي! طماطم سان مارزانو الطازجة من تربة بركان فيزوف.", note: "جوهر وصفة نابولي المسجّلة في اليونسكو." },
      { label: "🌿 ريحان + موزاريلا", phrase: "Mozzarella di bufala e basilico: i colori d'Italia!", ar: "موزاريلا الجاموس والريحان: ألوان إيطاليا النقية!", note: "ثلاثة مكونات بسيطة متوازنة بلا تعقيد." },
      { label: "⚠️ إضافة الكاتشب!", phrase: "Mamma mia, no! Il ketchup copre il gusto vero del pomodoro!", ar: "يا إلهي لا! الكاتشب يغطي الطعم الحقيقي للطماطم الطازجة!", note: "الكاتشب فيه سكر وخل يقتلان التوازن الدقيق لصلصة نابولي." }
    ],
    story: "في نابولي، وُلدت البيتزا النابولية كفن شعبي رفيع يعتمد على نقاء المكونات الطازجة وخبزها 90 ثانية في فرن حطب.",
    tradition: "تقليد محلي أم ذوق شخصي؟ وصفة نابولي الكلاسيكية (طماطم طازجة + موزاريلا + ريحان) تقليد محلي محمي؛ لكن في النهاية الطعام ذوق شخصي — المهم أن تفهم لماذا يستغرب الإيطالي طلب الكاتشب!",
    vocab: [["fresco", "طازج", "A1"], ["gusto", "مذاق / نكهة", "A2"], ["basilico", "ريحان", "A2"]],
    socratic: { q: "لماذا يستغرب الإيطاليون وضع الكاتشب على البيتزا النابولية؟", a: "لأن الوصفة تعتمد على طماطم طازجة نقية والكاتشب المليء بالسكر والخل يطغى على توازن نكهتها!" }
  },
  {
    id: 54, lang: "it", bcp: "it-IT", city: "روما · مقهى الصباح والظهيرة", titleAr: "روما — ساعة الكابتشينو والإسبريسو!",
    interest: "مقاهي وطعام", mechanic: "clock", weather: "sun", landmark: "cafe",
    palette: ["#2c1d15", "#4e3325", "#e8b968", "#fbf5ec"],
    prompt: "أدر ساعة روما لترى القهوة المناسبة لكل وقت من اليوم عند أهل إيطاليا:",
    states: [
      { label: "08:30 ص · إفطار", phrase: "Buongiorno! Un cappuccino e un cornetto, per favore.", ar: "صباح الخير! كابتشينو وكرواسون إيطالي، من فضلك.", note: "الصباح هو الوقت الذهبي للكابتشينو الدافئ." },
      { label: "14:00 م · بعد الغداء", phrase: "Un caffè al banco, grazie!", ar: "إسبريسو سريع عند البار، شكراً!", note: "«Un caffè» في إيطاليا تعني دائماً إسبريسو مركّز." },
      { label: "17:00 م · عصراً", phrase: "Un caffè macchiato caldo, per favore.", ar: "إسبريسو مع قطرة حليب دافئ، من فضلك.", note: "«macchiato» = مُنقط بقطرة حليب خفيفة." }
    ],
    story: "في إيطاليا، شرب القهوة واقفاً عند البار (al banco) طقس يومي سريع ومليء بالحيوية والابتسامة.",
    tradition: "تقليد محلي أم ذوق شخصي؟ عدم شرب الكابتشينو بعد الظهر عادة هضمية شائعة جداً في إيطاليا، لكن المقاهي ستقدمه لك لو طلبته — فقط قد يبتسم الباريستا بلطف!",
    vocab: [["al banco", "عند البار (واقفاً)", "B1"], ["cornetto", "كرواسون إيطالي", "A2"], ["grazie", "شكراً", "A1"]],
    socratic: { q: "إذا طلبت في روما «Un caffè» بدون تفصيل، ماذا سيقدّم لك الباريستا؟", a: "فنجان Espresso إيطالي مركّز!" }
  },
  {
    id: 55, lang: "it", bcp: "it-IT", city: "فلورنسا · قبة الدومو", titleAr: "فلورنسا — نحّات التصغير والتكبير (-ino / -one)",
    interest: "قواعد ذكية", mechanic: "builder", weather: "sun", landmark: "duomo",
    palette: ["#331d17", "#61362a", "#ebb96c", "#fdf7f0"],
    prompt: "أضف لاحقة إيطالية لكلمة «Libro» (كتاب) أو «Caffè» وشاهد كيف تتغيّر العاطفة والحجم:",
    states: [
      { label: "-ino (لطيف/صغير)", phrase: "Ho comprato un librino tascabile a Firenze.", ar: "اشتريتُ كُتيّباً لطيفاً بحجم الجيب في فلورنسا.", note: "اللاحقة «-ino» تضيف دفئاً ولطفاً رائعاً!" },
      { label: "-one (ضخم/فخم)", phrase: "Questo è un librone antico di architettura!", ar: "هذا مجلّد ضخم عريق في العمارة!", note: "اللاحقة «-one» تعني كبيراً وفخماً." },
      { label: "-uccio (محبّب)", phrase: "Un caffeuccio veloce prima della passeggiata!", ar: "فنجان قهوة صغير محبّب قبل النزهة!", note: "اللواحق العاطفية تجعل الإيطالية أكثر اللغات دفئاً!" }
    ],
    story: "مثلما نحت مايكل أنجلو الرخام في فلورنسا، تنحت الإيطالية الكلمات باللواحق (-ino / -one / -etto) لتنقل الحجم والشعور معاً!",
    tradition: "جمال لغوي فريد: الإيطالية تسمح لك بتصغير حتى الأسماء والأوقات (مثل un attimino = لحظة صغيرة جداً!).",
    vocab: [["tascabile", "بحجم الجيب", "B2"], ["passeggiata", "نزهة مسائية هادئة", "B1"], ["un attimino", "لحظة قصيرة جداً", "B1"]],
    socratic: { q: "ماذا تعني عبارة «Un attimino» مقارنة بـ «Un attimo»؟", a: "لحظة قصيرة جداً وبنبرة أكثر لطفاً ووداً!" }
  },
  {
    id: 56, lang: "it", bcp: "it-IT", city: "البندقية · القناة الكبرى", titleAr: "البندقية — موجة الموسيقى والنطق المفتوح",
    interest: "موسيقى وفن", mechanic: "tone", weather: "waves", landmark: "bridge",
    palette: ["#132833", "#214659", "#e6b96d", "#f5f9fb"],
    prompt: "تذوّق الإيقاع الغنائي للإيطالية والفرق الحاسم بين الحرف المفرد والمشدّد (Doppie):",
    states: [
      { label: "nono vs nonno", phrase: "Il nono capitolo parla di mio nonno.", ar: "الفصل التاسع يتحدث عن جدّي.", note: "تشديد حرف n يغيّر المعنى كلياً (التاسع ← الجدّ)!" },
      { label: "casa vs cassa", phrase: "Torno a casa dopo aver pagato alla cassa.", ar: "أعود للبيت بعد الدفع عند الصندوق.", note: "نطق الحروف المزدوجة (الشدّة مثل العربية!) سرّ الإيطالية!" },
      { label: "لحن البندقية", phrase: "L'acqua riflette i palazzi dorati al tramonto.", ar: "يعكس الماء القصور الذهبية عند الغروب.", note: "وضوح حروف العلة يمنح الجملة موسيقى ساحرة." }
    ],
    story: "المتحدث العربي يملك ميزة خارقة في الإيطالية: وجود «الشدّة» في العربية يجعله ينطق الحروف الإيطالية المزدوجة (nn / ss / ll) بسهولة فطرية!",
    tradition: "ميزة للمتعلّم العربي: نطق الشدّة (Doppie) بدقة هو ما يميّز المتقن للإيطالية عن المبتدئ فوراً.",
    vocab: [["nonno", "جدّ", "A1"], ["tramonto", "غروب الشمس", "B1"], ["riflette", "يعكس", "B2"]],
    socratic: { q: "ما الفرق في المعنى بين «casa» و «cassa» في الإيطالية؟", a: "«casa» تعني بيت، بينما «cassa» (بشدّة على s) تعني صندوق الدفع!" }
  },
  {
    id: 57, lang: "it", bcp: "it-IT", city: "ميلانو · أسبوع التصميم", titleAr: "ميلانو — مقياس الرسمية بين Lei و Tu",
    interest: "دبلوماسية وأعمال", mechanic: "distance", weather: "sun", landmark: "spires",
    palette: ["#1e1e24", "#363642", "#d9a760", "#f9f8f6"],
    prompt: "حرّك المؤشر في ميلانو بين الأسلوب الرسمي (Lei) والأسلوب الودي (Tu):",
    states: [
      { label: "رسمي أنيق (Lei)", phrase: "Buongiorno! Come posso aiutarLa oggi?", ar: "صباح الخير! كيف يمكنني مساعدة حضرتك اليوم؟", note: "في الإيطالية، ضمير الاحترام هو «Lei» (للذكر والأنثى معاً)!" },
      { label: "شراكة عمل", phrase: "Piacere di conoscerLa — il progetto è molto chiaro.", ar: "يسرّني التعرّف بحضرتك — المشروع واضح جداً.", note: "لغة أنيقة في عالم التصميم والأعمال بميلانو." },
      { label: "ودي (Tu)", phrase: "Ciao! Come va il nuovo progetto?", ar: "أهلاً! كيف يسير المشروع الجديد؟", note: "«Ciao» تُستخدم مع الأصدقاء فقط لا في اللقاءات الرسمية!" }
    ],
    story: "انتبه! كثير من السياح يقولون «Ciao» للجميع، لكن في ميلانو وروما تُقال «Buongiorno / Buonasera» مع الغرباء وكبار السن و«Ciao» للأصدقاء.",
    tradition: "عرف اجتماعي لطيف: استخدام «Buongiorno» مع الغرباء يفتح لك أبواب الاحترام فوراً في كل إيطاليا.",
    vocab: [["Lei", "حضرتك (رسمي للمذكر والمؤنث)", "A2"], ["Piacere", "تشرّفتُ", "A1"], ["progetto", "مشروع", "B1"]],
    socratic: { q: "هل نقول «Ciao» لأستاذ أو مدير نلتقيه لأول مرة في ميلانو؟", a: "الأفضل والأرقى قول «Buongiorno» نهاراً أو «Buonasera» مساءً واستخدام صيغة Lei!" }
  },
  {
    id: 58, lang: "it", bcp: "it-IT", city: "ميلانو · مسرح لا سكالا", titleAr: "لا سكالا — بوصلة مصطلحات الموسيقى الإيطالية",
    interest: "موسيقى وفن", mechanic: "compass", weather: "lanterns", landmark: "opera",
    palette: ["#291117", "#521f2b", "#f0c76e", "#fdf6ee"],
    prompt: "اختر اتجاه البوصلة الموسيقية لترى كيف أهدت الإيطالية العالم لغة الإيقاع:",
    states: [
      { label: "Piano (هادئ)", phrase: "Parla piano, per favore — questa sala è silenziosa.", ar: "تحدّث بهدوء من فضلك — هذه القاعة صامتة.", note: "«piano» تعني هادئاً أو ببطء — ومنها جاء اسم آلة البيانو!" },
      { label: "Allegro (مبهج)", phrase: "Un ritmo allegro riempie la piazza di energia.", ar: "إيقاع مبهج يملأ الساحة بالحيوية.", note: "«allegro» = سعيد ومشرق." },
      { label: "Adagio (بتمهّل)", phrase: "Procediamo adagio per gustare ogni dettaglio.", ar: "لنمضِ بتمهّل لنتذوق كل تفصيلة.", note: "«adagio» = ببطء وتمهّل جميل." },
      { label: "Bravo! (إشادة)", phrase: "Bravissimo! Hai pronunciato ogni parola con grazia.", ar: "أحسنتَ للغاية! نطقتَ كل كلمة برشاقة.", note: "للمذكر Bravo، للمؤنث Brava، وللجمع Bravi!" }
    ],
    story: "أغلب مصطلحات الموسيقى العالمية (Piano, Forte, Tempo, Opera, Solo, Crescendo) هي كلمات إيطالية يومية تماماً!",
    tradition: "ثروة مجانية: أنت تعرف فعلاً عشرات الكلمات الإيطالية من عالم الموسيقى — فقط استخدمها في جمل يومية!",
    vocab: [["piano", "بهدوء / ببطء", "A1"], ["allegro", "مبهج وسعيد", "A2"], ["grazia", "رشاقة ولطف", "B2"]],
    socratic: { q: "ماذا تعني كلمة «piano» في الإيطالية اليومية خارج عالم الموسيقى؟", a: "تعني «بهدوء» أو «ببطء» (وأيضاً «طابق» في المبنى)!" }
  },
  {
    id: 59, lang: "it", bcp: "it-IT", city: "بولونيا · أقدم جامعة في أوروبا", titleAr: "بولونيا — نول المطبخ والتعابير الحية",
    interest: "مقاهي وطعام", mechanic: "loom", weather: "sun", landmark: "spires",
    palette: ["#2d1814", "#572f26", "#e8a85c", "#fcf6ef"],
    prompt: "انسج عبارات المائدة الإيطالية الحقيقية في بولونيا (المدينة العلمية والطعامية):",
    states: [
      { label: "قوام الباستا (Al dente)", phrase: "La pasta deve essere sempre al dente.", ar: "يجب أن تكون الباستا دائماً متماسكة القوام (غير مهترئة).", note: "«al dente» حرفياً «تحت السن» — علامة الطهي المتقن." },
      { label: "شهية طيبة", phrase: "Buon appetito a tutti!", ar: "بالهناء والشفاء للجميع!", note: "تُقال دائماً قبل بدء الطعام." },
      { label: "المديح الصادق", phrase: "Complimenti allo chef — che bontà!", ar: "تحية وتقدير للشيف — يا له من مذاق رائع!", note: "«che bontà!» تعبير إيطالي دافئ عن اللذة." }
    ],
    story: "تضم بولونيا أقدم جامعة في العالم الغربي (1088م) وتُعرف بلقب «العالمة والشهية» لجمعها العلم والأدب والمطبخ الأصيل.",
    tradition: "تقليد محلي: عدم كسر السباغيتي قبل السلق وطهيها «al dente» عادة مطبخية راسخة في إيطاليا.",
    vocab: [["al dente", "متماسكة القوام", "B1"], ["Buon appetito", "بالهناء والشفاء", "A1"], ["che bontà", "يا لروعة المذاق!", "B1"]],
    socratic: { q: "ماذا يعني مصطلح «al dente» عند طهي الباستا الإيطالية؟", a: "أن تكون ناضجة مع بقاء تماسك لطيف غير مهترئ عند المضغ." }
  },
  {
    id: 60, lang: "it", bcp: "it-IT", city: "توسكانا · تلال السرو والزيتون", titleAr: "توسكانا — شعاع فن التوقّف الهادئ (Dolce Far Niente)",
    interest: "مناخ وطبيعة", mechanic: "beam", weather: "sun", landmark: "mountain",
    palette: ["#25291a", "#414a2d", "#e3b764", "#faf8f0"],
    prompt: "وجّه شعاع الشمس التوسكانية على أجمل مفاهيم الهدوء الإيطالية:",
    states: [
      { label: "La dolce far niente", phrase: "A volte serve la dolce far niente per ritrovare le idee.", ar: "أحياناً نحتاج إلى «حلاوة التوقف الهادئ» لنستعيد صفاء أفكارنا.", note: "ليست كسلاً — بل فن الراحة الواعية لتجديد الإبداع." },
      { label: "La passeggiata", phrase: "Ogni sera il borgo si anima per la passeggiata.", ar: "كل مساء تدبّ الحياة في البلدة لنزهة المشي الهادئة.", note: "المشي المسائي الجماعي طقس اجتماعي ساحر في إيطاليا." },
      { label: "Calma e chiarezza", phrase: "Chi va piano, va sano e va lontano.", ar: "من يمشي بهدوء يصل سليماً وبعيداً.", note: "أجمل مثل إيطالي للاستمرارية في تعلّم اللغات!" }
    ],
    story: "في تلال توسكانا الهادئة، وُلدت اللغة الإيطالية الفصحى نفسها من لهجة فلورنسا وأعمال دانتي وبترارك.",
    tradition: "حكمة حياتية: طقس «la passeggiata» المسائي عادة حقيقية يومية في المدن والقرى الإيطالية.",
    vocab: [["borgo", "بلدة تاريخية صغيرة", "B2"], ["sano", "سليم ومعافى", "A2"], ["lontano", "بعيداً", "A2"]],
    socratic: { q: "ما المعنى الحقيقي للمثل الإيطالي «Chi va piano, va sano e va lontano»؟", a: "من يتقدم بهدوء وتأنٍّ يصل سليماً وإلى أبعد مدى!" }
  },
  {
    id: 61, lang: "it", bcp: "it-IT", city: "فيرونا · شرفة الشعراء", titleAr: "فيرونا — راديو العواطف والتعجّب الإيطالي",
    interest: "أدب وفكر", mechanic: "radio", weather: "lanterns", landmark: "castle",
    palette: ["#261922", "#472c3f", "#f0b478", "#fcf6f2"],
    prompt: "اضبط التردد لتسمع كيف تعبّر الإيطالية عن الدهشة والجمال بأقل كلمات:",
    states: [
      { label: "91.2 · دهشة لطيفة", phrase: "Che meraviglia questa piazza illuminata!", ar: "يا لروعة هذه الساحة المضاءة!", note: "«Che + اسم» أسهل وأجمل صيغة تعجب في الإيطالية!" },
      { label: "98.0 · إعجاب عميق", phrase: "Magari potessimo restare qui fino a domani.", ar: "ليتنا نستطيع البقاء هنا حتى الغد!", note: "كلمة «Magari!» السحرية تعني «يا ليت!» وهي محبوبة جداً!" },
      { label: "103.5 · شاعرية", phrase: "Le parole gentili riscaldano anche la sera più fredda.", ar: "الكلمات اللطيفة تُدفئ حتى أبرد الأمسيات.", note: "«gentili» = لطيفة ومهذبة." }
    ],
    story: "كلمة «Magari!» من أروع الكلمات الإيطالية؛ كلمة واحدة تختصر «يا ليت / أتمنى من قلبي / يا حبذا!».",
    tradition: "لمسة أصالة: استخدام «Magari!» و«Che meraviglia!» يجعل حديثك الإيطالي حياً ومفعماً بالروح.",
    vocab: [["Magari!", "يا ليت! / يا حبذا!", "B1"], ["meraviglia", "روعة وأعجوبة", "B1"], ["gentili", "لطيفة ومهذبة", "A2"]],
    socratic: { q: "ماذا تعني الكلمة الإيطالية المحبوبة «Magari!»؟", a: "«يا ليت! / أتمنى ذلك بشدة!»" }
  },
  {
    id: 62, lang: "it", bcp: "it-IT", city: "ساحل أمالفي · الشرفات البحرية", titleAr: "أمالفي — مقياس حماس التعبير ولغة الجسد",
    interest: "مناخ وطبيعة", mechanic: "meter", weather: "waves", landmark: "lighthouse",
    palette: ["#102938", "#1d4b66", "#f5ca5c", "#f4fafe"],
    prompt: "ارفع حيوية الجملة الإيطالية من الهدوء إلى الحماس المتوسطي:",
    states: [
      { label: "هادئ", phrase: "Il mare oggi è davvero calmo e limpido.", ar: "البحر اليوم هادئ وصافٍ حقاً.", note: "«limpido» = صافٍ كالبلور." },
      { label: "متحمس", phrase: "Che spettacolo! Guarda questo azzurro incredibile!", ar: "يا له من مشهد مذهل! انظر لهذا الأزرق الخيالي!", note: "«Che spettacolo!» تعبير إيطالي شائع جداً للانبهار." },
      { label: "تعجب أصيل", phrase: "Ma dai! Non ci posso credere, è splendido!", ar: "معقول! لا أصدق، إنه بديع للغاية!", note: "«Ma dai!» تعني «معقول؟! / حقاً؟!» بروح ودودة." }
    ],
    story: "يتحدث الإيطاليون بعيونهم وأيديهم بقدر ألسنتهم — والإيماءات الإيطالية ليست فوضى بل قاموس بصري منظم له معانٍ دقيقة!",
    tradition: "ثقافة حية: الإيطالية لغة دافئة ومعبّرة؛ ابتسامتك ونبرة صوتك تضيفان نصف المعنى.",
    vocab: [["limpido", "صافٍ كالبلور", "B2"], ["Che spettacolo!", "يا له من مشهد مذهل!", "B1"], ["Ma dai!", "معقول؟ / حقاً؟", "B1"]],
    socratic: { q: "متى يستخدم الإيطالي عبارة «Ma dai!»؟", a: "عند الدهشة الودودة أو التعجب اللطيف بمعنى «معقول؟ / حقاً؟!»" }
  },
  {
    id: 63, lang: "it", bcp: "it-IT", city: "صقلية · سوق باليرمو", titleAr: "صقلية — عدّاد السوق والتأثير العربي في الإيطالية!",
    interest: "سفر ومدن", mechanic: "counter", weather: "sun", landmark: "bakery",
    palette: ["#2c1b12", "#523221", "#f2b84b", "#fdf7ee"],
    prompt: "تسوّق في صقلية واكتشف الكلمات الإيطالية ذات الأصل العربي الصريح:",
    states: [
      { label: "سكر وزعفران", phrase: "Vorrei un po' di zucchero, zafferano e pistacchi.", ar: "أودّ قليلاً من السكر والزعفران والفستق.", note: "«zucchero» (سكر) و«zafferano» (زعفران) من أصل عربي مباشر!" },
      { label: "البرتقال والمشمش", phrase: "Queste arance e albicocche profumano di sole.", ar: "هذا البرتقال والمشمش يفوح بعبق الشمس.", note: "«arancia» (نارنج) و«albicocca» (البرقوق) من العربية!" },
      { label: "المخزن والحساب", phrase: "Il magazzino del porto apre presto ogni mattina.", ar: "يفتح مخزن الميناء مبكراً كل صباح.", note: "«magazzino» = مخزن (بالعربية نفسها)!" }
    ],
    story: "تركت الحضارة العربية في صقلية مئات الكلمات الجميلة في قلب الإيطالية: magazzino (مخزن)، zucchero (سكر)، zafferano (زعفران)، ammiraglio (أمير البحر)!",
    tradition: "جسر حضاري رائع: ربط الكلمات الإيطالية بأصولها العربية يسهّل حفظها ويشعرك بقرب اللغتين.",
    vocab: [["zucchero", "سكّر", "A1"], ["magazzino", "مخزن", "B1"], ["profumano", "يفوح عبقها", "B2"]],
    socratic: { q: "اذكر 3 كلمات إيطالية شائعة أصلها عربي مباشر!", a: "zucchero (سكر)، zafferano (زعفران)، magazzino (مخزن)، caffè (قهوة)!" }
  },
  {
    id: 64, lang: "it", bcp: "it-IT", city: "تورينو · مقاهي الشوكولاتة العريقة", titleAr: "تورينو — عدّاد الطلبات المهذّبة (Condizionale)",
    interest: "مقاهي وطعام", mechanic: "counter", weather: "rain", landmark: "cafe",
    palette: ["#241612", "#452921", "#dfb06c", "#fbf5ee"],
    prompt: "حوّل الطلب العادي إلى طلب إيطالي فائق الرقي باستخدام صيغة الشرط (Vorrei / Potrei):",
    states: [
      { label: "طلب 1 · Vorrei", phrase: "Vorrei un bicerin caldo, per favore.", ar: "أودّ مشروب بيتشيرين ساخن (تخصص تورينو)، من فضلك.", note: "«Vorrei» (أودّ) أرقى دائماً من «Voglio» (أريد)." },
      { label: "طلب 2 · Potrei", phrase: "Potrei avere un bicchiere d'acqua naturale?", ar: "هل يمكنني الحصول على كوب ماء عادي؟", note: "في إيطاليا يُسأل دائماً: عادي (naturale) أم فوار (frizzante)؟" },
      { label: "طلب 3 · الحساب", phrase: "Mi scusi, potrebbe portarmi il conto, grazie?", ar: "عفواً، هل يمكنك إحضار الحساب من فضلك؟", note: "في إيطاليا لا يُحضر النادل الحساب إلا إذا طلبته كي لا يُشعرك بالاستعجال!" }
    ],
    story: "في إيطاليا، عدم إحضار الفاتورة تلقائياً هو قمة الضيافة — يتركونك تتحدث وترتاح ما شئت حتى تطلب «il conto» بنفسك!",
    tradition: "تقليد محلي حقيقي: النادل الإيطالي ينتظر طلبك لـ «il conto» احتراماً لوقتك وجلستك.",
    vocab: [["Vorrei", "أودّ (مهذّبة)", "A1"], ["il conto", "الحساب / الفاتورة", "A2"], ["naturale", "ماء غير فوار", "A2"]],
    socratic: { q: "لماذا لا يحضر النادل الإيطالي الفاتورة فور انتهائك من الطعام؟", a: "احتراماً لجلستك حتى لا تشعر أنه يستعجلك على المغادرة — ينتظر أن تطلب «il conto» بنفسك!" }
  },
  {
    id: 65, lang: "it", bcp: "it-IT", city: "سيينا · ساحة إل كامبو", titleAr: "سيينا — ساعة التحيات الإيطالية على مدار اليوم",
    interest: "حياة يومية", mechanic: "clock", weather: "sun", landmark: "duomo",
    palette: ["#301a16", "#593028", "#ebb865", "#fcf7ef"],
    prompt: "أدر ساعة ساحة سيينا لتختار التحية الإيطالية الدقيقة لكل ساعة:",
    states: [
      { label: "صباحاً (07:00–13:00)", phrase: "Buongiorno! Che bella giornata di sole!", ar: "صباح الخير! يا له من يوم مشمس جميل!", note: "التحية الرسمية الودودة طوال الصباح." },
      { label: "عصراً ومساءً (15:00+)", phrase: "Buonasera! Benvenuti a Siena.", ar: "مساء الخير! أهلاً بكم في سيينا.", note: "تبدأ «Buonasera» مبكراً في إيطاليا (بعد الظهر/العصر)!" },
      { label: "قبل النوم (ليلاً)", phrase: "Buonanotte e sogni d'oro!", ar: "تصبح على خير وأحلاماً ذهبية!", note: "«sogni d'oro» = أحلام ذهبية (عبارة إيطالية دافئة)." }
    ],
    story: "ساحة سيينا المصممة على شكل صدفة بحرية هي قلب الحياة الاجتماعية للمدينة منذ العصور الوسطى.",
    tradition: "معلومة لطيفة: يبدأ الإيطاليون قول «Buonasera» في وقت أبكر مما تتوقع — أحياناً منذ الساعة 3 أو 4 عصراً!",
    vocab: [["Buongiorno", "صباح الخير / طاب يومك", "A1"], ["Buonasera", "مساء الخير", "A1"], ["sogni d'oro", "أحلام ذهبية", "A2"]],
    socratic: { q: "ما العبارة الإيطالية الدافئة التي تقال مع «Buonanotte» وتعني «أحلاماً ذهبية»؟", a: "«Sogni d'oro!»" }
  },
  {
    id: 66, lang: "it", bcp: "it-IT", city: "تشينكوي تيري · القطار الساحلي", titleAr: "تشينكوي تيري — محطة قطار الساحل (Viaggio)",
    interest: "سفر ومدن", mechanic: "compass", weather: "waves", landmark: "train",
    palette: ["#152b36", "#234a5c", "#f2a65a", "#f5fafc"],
    prompt: "اختر خطوة السفر بالقطار الإيطالي لتتقن مصطلحات المحطات:",
    states: [
      { label: "التذكرة والختم", phrase: "Ricorda di convalidare il biglietto prima di salire!", ar: "تذكّر ختم التذكرة الورقية قبل الصعود للقطار!", note: "قاعدة ذهبية في القطارات الإقليمية الإيطالية لتجنب الغرامة!" },
      { label: "الرصيف (Binario)", phrase: "Il treno regionale parte dal binario quattro.", ar: "ينطلق القطار الإقليمي من الرصيف رقم أربعة.", note: "«Binario» = رصيف القطار." },
      { label: "ذهاب وعودة", phrase: "Un biglietto di andata e ritorno per Monterosso.", ar: "تذكرة ذهاب وعودة إلى مونتيروسو.", note: "«andata e ritorno» = ذهاب وعودة." },
      { label: "إطلالة البحر", phrase: "Che vista mozzafiato tra i borghi sul mare!", ar: "يا لها من إطلالة تحبس الأنفاس بين القرى المطلة على البحر!", note: "«mozzafiato» = تحبس الأنفاس!" }
    ],
    story: "القرى الخمس الملوّنة على جروف البحر الليغوري يربطها قطار ساحلي صغير يخرج من نفق جبلي ليطل فجأة على البحر الأزرق.",
    tradition: "نصيحة سفر حقيقية: في إيطاليا لا تنسَ ختم (convalidare) التذكرة الإقليمية الورقية في الجهاز الأخضر/الأصفر قبل ركوب القطار!",
    vocab: [["binario", "رصيف القطار", "A2"], ["convalidare", "يختم التذكرة", "B1"], ["mozzafiato", "يحبس الأنفاس", "B2"]],
    socratic: { q: "ما معنى كلمة «Binario» على لوحة محطة القطار في إيطاليا؟", a: "رصيف القطار (Platform)!" }
  },
  {
    id: 67, lang: "it", bcp: "it-IT", city: "بومبي وروما · التاريخ الحي", titleAr: "روما القديمة — طبقات التاريخ والماضي (Passato Prossimo)",
    interest: "أدب وفكر", mechanic: "beam", weather: "sun", landmark: "duomo",
    palette: ["#2b2119", "#4f3c2d", "#e3be76", "#faf6ef"],
    prompt: "سلّط الضوء على الفرق بين الفعلين المساعدين (avere و essere) في الماضي الإيطالي:",
    states: [
      { label: "مع avere (أغلب الأفعال)", phrase: "Ho visitato il Colosseo e ho letto la sua storia.", ar: "زرتُ الكولوسيوم وقرأتُ تاريخه.", note: "أغلب الأفعال المتعدية تأخذ المساعد «avere» (Ho)." },
      { label: "مع essere (الحركة)", phrase: "Sono arrivato a Roma ieri mattina.", ar: "وصلتُ إلى روما صباح أمس.", note: "أفعال الحركة والانتقال (andare, arrivare, partire) تأخذ «essere»!" },
      { label: "توافق الجمع مع essere", phrase: "Siamo partiti presto per evitare la folla.", ar: "انطلقنا مبكراً لتجنب الزحام.", note: "مع «essere» يتطابق اسم المفعول مع الفاعل (partiti)!" }
    ],
    story: "المشي في روما كالسير داخل كتاب تاريخ مفتوح — ونظام الفعلين المساعدين (avere / essere) في الإيطالية يشبه تماماً الفرنسية والألمانية!",
    tradition: "ميزة تعدد اللغات: عندما تفهم قاعدة (avere vs essere) في الإيطالية، تكون قد أتقنت تلقائياً نفس القاعدة في الفرنسية (avoir vs être) والألمانية (haben vs sein)!",
    vocab: [["folla", "زحام", "B1"], ["storia", "تاريخ / قصة", "A1"], ["presto", "مبكراً", "A1"]],
    socratic: { q: "أي فعل مساعد نستخدمه مع الفعل «arrivare» (يصل) في الماضي الإيطالي؟", a: "«essere» ← «Sono arrivato» (لأنه فعل حركة وانتقال)!" }
  },
  {
    id: 68, lang: "it", bcp: "it-IT", city: "بحيرة كومو · شرفة الهدوء", titleAr: "بحيرة كومو — نغمة الامتنان والختام الإيطالي",
    interest: "مناخ وطبيعة", mechanic: "tone", weather: "waves", landmark: "mountain",
    palette: ["#122430", "#1e3d52", "#8fd4c9", "#f4fafb"],
    prompt: "اختم يومك الإيطالي بألطف عبارات الشكر والوداع الأصيلة:",
    states: [
      { label: "شكر دافئ", phrase: "Grazie mille per la tua pazienza e gentilezza!", ar: "ألف شكر على صبرك ولطفك!", note: "«Grazie mille» (ألف شكر) دافئة وشائعة جداً." },
      { label: "الردّ الأنيق", phrase: "Ma figurati, è stato un vero piacere!", ar: "لا شكر على واجب إطلاقاً، كان من دواعي سروري!", note: "«Figurati!» أرقى وألطف من «Prego» بين الأصدقاء." },
      { label: "إلى اللقاء", phrase: "A presto! Ti auguro una splendida serata.", ar: "إلى لقاء قريب! أتمنى لك أمسية رائعة.", note: "«A presto» = إلى لقاء قريب." }
    ],
    story: "الدفء الإنساني في اللغة الإيطالية يجعلك تشعر بالترحيب من أول جملة — و«Figurati!» من أكثر الكلمات التي تحبّبك في الإيطالية.",
    tradition: "ذوق لغوي: استخدام «Figurati!» عند الرد على شكر صديق يجعلك تبدو متمكناً جداً من الإيطالية الحية.",
    vocab: [["Figurati!", "لا شكر على واجب!", "B1"], ["gentilezza", "لطف ونُبل", "B2"], ["A presto", "إلى لقاء قريب", "A1"]],
    socratic: { q: "ما الرد الإيطالي الدافئ الذي يعني «لا شكر على واجب أبداً» بين الأصدقاء؟", a: "«Figurati!»" }
  }
);
