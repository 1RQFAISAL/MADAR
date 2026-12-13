/* ============================================================================
 * MADAR GRAND CLASSIC READER — COMPLETE 10-BOOK DIFFICULTY-INDEXED EDITION (v75)
 *   - ALL 10 Full Classics Pre-Loaded locally in data/classics/*.json (737 Chapters!)
 *   - Auto-Matched Signature Book Themes (6 Luxury Editorial Palettes)
 *   - Difficulty-Indexed Library (B1 -> B2 -> C1 -> C2 with 1-10 Difficulty Meters)
 *   - 700+ Auto-Merged C1/C2 Words Spotlight (Inline Arabic Glosses + Chapter C1 Card + 1-Click SRS!)
 *   - 16 Original Museum Oil Paintings & Portraits + Drop Caps + 2-Page Spread + Cinema Mode + Phonon 24kHz
 * ============================================================================ */
(function () {
  "use strict";

  const STORE_KEY = "madar_classic_reader_v75";
  const SRS_KEY = "madar_anki_imported_v48";

  const THEMES = {
    parchment: { id: "parchment", name: "ورق مطبوع", swatch: "#FAF6EE", bg: "#FAF6EE", surface: "#F3EBDC", ink: "#1F1A14", muted: "#6B5E4F", accent: "#B8860B", border: "rgba(184,134,11,0.34)", arBg: "rgba(184,134,11,0.08)", isDark: false },
    sepia:     { id: "sepia",     name: "بردي كلاسيكي", swatch: "#F1E6D0", bg: "#F1E6D0", surface: "#E7D7B9", ink: "#2B2118", muted: "#6E5A44", accent: "#9A6B2F", border: "rgba(154,107,47,0.40)", arBg: "rgba(154,107,47,0.10)", isDark: false },
    forest:    { id: "forest",    name: "صالون بطرسبرغ", swatch: "#0D1F1A", bg: "#0D1F1A", surface: "#132C25", ink: "#ECE5D5", muted: "#A3B8AE", accent: "#D4AF37", border: "rgba(212,175,55,0.38)", arBg: "rgba(212,175,55,0.10)", isDark: true },
    midnight:  { id: "midnight",  name: "منتصف الليل", swatch: "#0B1120", bg: "#0B1120", surface: "#131C31", ink: "#E2E8F0", muted: "#94A3B8", accent: "#EAB308", border: "rgba(234,179,8,0.34)", arBg: "rgba(234,179,8,0.10)", isDark: true },
    velvet:    { id: "velvet",    name: "مخمل الشموع", swatch: "#1B1412", bg: "#1B1412", surface: "#271D1A", ink: "#F3E5D0", muted: "#BFA993", accent: "#D99B52", border: "rgba(217,155,82,0.38)", arBg: "rgba(217,155,82,0.11)", isDark: true },
    clean:     { id: "clean",     name: "أبيض أكاديمي", swatch: "#FFFFFF", bg: "#FFFFFF", surface: "#F8FAFC", ink: "#111827", muted: "#64748B", accent: "#0F4C3A", border: "rgba(15,23,42,0.14)", arBg: "rgba(15,76,58,0.06)", isDark: false }
  };

  const FONTS = {
    caveat:       { id: "caveat",       label: "Caveat ✍️ (المعتمد)",              css: "'Caveat', 'Source Serif 4', cursive", boost: 0.28 },
    source_serif: { id: "source_serif", label: "Source Serif 4 (Grand Old Books)", css: "'Source Serif 4', Georgia, serif",    boost: 0 },
    georgia:      { id: "georgia",      label: "Georgia Heirloom",                 css: "Georgia, 'Times New Roman', serif",   boost: 0 },
    amiri:        { id: "amiri",        label: "Amiri Literary",                   css: "'Amiri', Georgia, serif",             boost: 0.06 },
    plex:         { id: "plex",         label: "IBM Plex Clean",                   css: "'IBM Plex Sans Arabic', -apple-system, sans-serif", boost: 0 }
  };

  const CHARACTERS = {
    war_and_peace: [
      {
        id: "anna", name: "Anna Pávlovna Schérer", nameAr: "آنا بافلوفنا شيرير",
        roleAr: "مضيفة أشهر صالون أرستقراطي بسانت بطرسبرغ (1805)",
        img: "assets/classics/portrait_anna.jpg",
        bioAr: "سيدة بلاط في الأربعين تفيض حماساً مصطنعاً؛ تفتتح الرواية بهجوم لاذع على نابليون وتدير أحاديث النخبة بدقة مسرحية.",
        quoteEn: "If you don’t tell me that this means war, you are no longer my friend!",
        quoteAr: "«إن لم تقل لي إن هذا يعني الحرب، فلن تعود صديقي بعد اليوم!»",
        essayAngleAr: "زاوية كتابة C1: نموذج ممتاز لتحليل «الأداء الاجتماعي المصطنع» (performative enthusiasm) وكيف تصنع النخب رأياً عاماً عبر اللغة.",
        c1Words: ["virulent", "vocation", "indignation", "sovereign"]
      },
      {
        id: "vasili", name: "Prince Vasíli Kurágin", nameAr: "الأمير فاسيلي كوراغين",
        roleAr: "دبلوماسي بارد ورجل بلاط براغماتي",
        img: "assets/classics/portrait_vasili.jpg",
        bioAr: "يتحدث بفتور كممثل يكرر دوراً محفوظاً؛ لا يهمه مصير أوروبا بقدر تأمين مناصب وميراث لأبنائه.",
        quoteEn: "Heavens! What a virulent attack! Set your friend’s mind at rest.",
        quoteAr: "«يا إلهي! يا له من هجوم لاذع! طمئني بال صديقك.»",
        essayAngleAr: "زاوية كتابة C1: يمثّل النفعية السياسية (political pragmatism) والبرود الدبلوماسي خلف لغة المجاملات الراقية.",
        c1Words: ["disconcerted", "languidly", "patronizing", "complacently"]
      },
      {
        id: "pierre", name: "Pierre Bezúkhov", nameAr: "بيير بيزوخوف",
        roleAr: "الشاب العفوي المثقف والوريث المرتقب لأضخم ثروة في روسيا",
        img: "assets/classics/portrait_pierre.jpg",
        bioAr: "عاد من الخارج بنظارته المستديرة وعفويته الصادقة؛ يثير قلق آنا بافلوفنا لأنه يكسر قواعد التصنّع بصراحته.",
        quoteEn: "His observant and natural expression distinguished him from everyone else in that drawing room.",
        quoteAr: "«كانت نظرته المتأملة العفوية تميّزه عن كل من في الصالون.»",
        essayAngleAr: "زاوية كتابة C1: يجسّد الصراع الكلاسيكي بين الأصالة الفردية (authenticity) وتوقعات المجتمع التقليدي (conformity).",
        c1Words: ["observant", "illegitimate", "grandee", "hierarchy"]
      },
      {
        id: "andrew", name: "Prince Andrew Bolkónski", nameAr: "الأمير أندريه بولكونسكي",
        roleAr: "ضابط أرستقراطي وسيم وياور الجنرال كوتوزوف",
        img: "assets/classics/portrait_andrew.jpg",
        bioAr: "يضجر بشدة من سطحية الصالونات ويتوق لمجد حقيقي في الميدان؛ ولا تصفو ابتسامته إلا لصديقه الصادق بيير.",
        quoteEn: "Suddenly Prince Andrew’s face changed completely as his eyes met Pierre’s.",
        quoteAr: "«وفجأة تغيّر وجه الأمير أندريه تماماً حين التقت عيناه بعيني بيير.»",
        essayAngleAr: "زاوية كتابة C1: مثال بارز على خيبة الأمل الوجودية (disillusionment) والبحث عن المعنى والرسالة الحقيقية.",
        c1Words: ["tedious", "grimace", "evident", "striking"]
      }
    ]
  };

  // Exclude common A1/A2 everyday words that also have rare C1 business verb senses (e.g. "bridge" = جسر in novels!)
  const COMMON_NON_C1 = new Set([
    "bridge","address","chair","book","table","house","face","back","hand","head","room","step","place","point",
    "light","sound","water","time","state","power","mind","heart","part","side","line","form","work","order",
    "force","scale","drive","check","claim","draft","watch","plant","store","field","ground","charge","figure",
    "match","matter","object","present","record","return","school","season","second","spring","square","strike",
    "subject","train","treat","trust","bank","clear","close","cover","cross","deal","drop","edge","fall","fast",
    "fine","firm","flat","free","full","good","hard","high","hold","just","keep","kind","last","late","lead",
    "left","live","long","look","lost","love","make","mean","meet","miss","move","name","near","need","note",
    "open","pass","past","pick","play","poor","post","pull","push","rate","read","real","rest","rich","rise",
    "roll","rule","safe","save","seat","seek","seem","self","send","sense","serve","settle","shape","share",
    "sharp","shift","short","show","shut","sign","simple","single","size","slow","small","smooth","soft","solid",
    "sort","space","spare","speak","speed","spend","split","spot","spread","stage","stand","start","stay","steady",
    "still","stock","stone","stop","story","straight","strange","street","strong","study","style","suit","sure",
    "sweet","take","talk","tall","taste","teach","team","tell","term","test","thick","thin","thing","think",
    "throw","tight","touch","tough","tower","track","trade","travel","trial","trick","trip","true","turn","type",
    "unit","value","view","visit","voice","wait","wake","walk","wall","want","warm","warn","wash","waste","wave",
    "weak","wear","weight","well","wide","wild","will","wind","window","wing","winter","wise","wish","wood",
    "word","world","worry","worth","write","wrong","young","interest","court","company","party","letter","spirit",
    "nature","manner","fortune","reason","public","private","general","service","country","morning","evening",
    "moment","minute","family","friend","father","mother","brother","sister","people","person","woman","child",
    "night","world","paper","glass","green","white","black","brown","great","little","small","large","other"
  ]);

  // Build unified 600+ TRUE C1/C2 Glossary (Literary Glossary + filtered Oxford 500 C1 bank!)
  let mergedGlossaryCache = null;
  function getC1Glossary() {
    if (mergedGlossaryCache) return mergedGlossaryCache;
    const map = Object.assign({}, window.MADAR_C1_GLOSSARY || {});
    try {
      const oxDecks = (window.EN_C1_REAL && window.EN_C1_REAL.oxford500) || [];
      oxDecks.forEach((dk) => {
        (dk.items || []).forEach((it) => {
          const w = String(it.w || "").trim().toLowerCase();
          if (w && w.length >= 6 && !w.includes(" ") && !COMMON_NON_C1.has(w) && !map[w]) {
            map[w] = { ar: it.ar || "", level: "C1", note: it.ex || "Oxford 5000 C1 Academic/Executive word" };
          }
        });
      });
    } catch (_) {}
    mergedGlossaryCache = map;
    return map;
  }

  // 10 COMPLETE CLASSICS — SORTED STRICTLY BY DIFFICULTY (B1 -> B2 -> C1 -> C2), EACH WITH ITS OWN SIGNATURE THEME!
  const BOOKS = [
    {
      id: "alice_wonderland",
      gutenbergId: 11,
      title: "Alice's Adventures in Wonderland",
      titleAr: "أليس في بلاد العجائب",
      author: "Lewis Carroll",
      authorAr: "لويس كارول",
      year: "1865",
      cefr: "B1",
      diffRank: 1,
      diffScore: 3,
      diffBadge: "🟢 B1 • بداية سلسة وممتعة",
      whyAr: "أسهل نقطة انطلاق لبناء عادة القراءة الإنجليزية الطويلة بسرعة (12 فصلاً كاملاً محمّلاً).",
      defaultTheme: "parchment",
      audioHrs: "3h audio",
      totalChaptersHint: 12,
      coverImg: "assets/classics/book_alice.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "al_1", part: "Chapter I", num: 1, title: "Down the Rabbit-Hole", titleAr: "النزول إلى جحر الأرنب",
          img: "assets/classics/book_alice.jpg", imgCaption: "A golden English garden afternoon — the White Rabbit glances at his pocket watch.",
          readMin: 11, pages: 8, summaryAr: "تبدأ أليس رحلتها الخيالية خلف الأرنب الأبيض ذي ساعة الجيب — نص ممتع يرفع سرعة القراءة WPM.",
          paragraphs: [
            { en: "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice “without pictures or conversations?”", ar: "بدأت أليس تشعر بملل شديد من الجلوس بجوار أختها على الضفة بلا عمل؛ اختلست النظر مرة أو مرتين إلى الكتاب الذي تقرؤه أختها فلم تجد فيه صوراً ولا حوارات، فقالت في نفسها: «وما فائدة كتاب بلا صور ولا حوارات؟»" },
            { en: "There was nothing so very remarkable in that; nor did Alice think it so very much out of the way to hear the Rabbit say to itself, “Oh dear! Oh dear! I shall be late!” But when the Rabbit actually took a watch out of its waistcoat-pocket, and looked at it, and then hurried on, Alice started to her feet, burning with curiosity.", ar: "لم يكن في الأمر ما يثير الدهشة كثيراً، ولم تستغرب أليس سماع الأرنب يتمتم: «يا إلهي! سأتأخر!» ولكن حين أخرج الأرنب ساعة حقيقية من جيب صدريته ونظر إليها ثم أسرع، قفزت أليس واقفةً وهي تشتعل فضولاً." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "art_of_war",
      gutenbergId: 132,
      title: "The Art of War",
      titleAr: "فن الحرب",
      author: "Sun Tzu",
      authorAr: "سون تزو",
      year: "5th c. BC",
      cefr: "B1",
      diffRank: 2,
      diffScore: 4,
      diffBadge: "🟢 B1+ • جمل قصيرة استراتيجية",
      whyAr: "جمل مركّزة قصيرة وممتازة لمفردات التخطيط والقيادة الاستراتيجية والأمن السيبراني (16 فصلاً كاملاً).",
      defaultTheme: "sepia",
      audioHrs: "2h audio",
      totalChaptersHint: 16,
      coverImg: "assets/classics/book_artofwar.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "aow_1", part: "Chapter I", num: 1, title: "Laying Plans", titleAr: "وضع الخطط والتقدير الاستراتيجي",
          img: "assets/classics/book_artofwar.jpg", imgCaption: "Misty mountain ridges overlooking a serene river valley — classical strategic reflection.",
          readMin: 6, pages: 4, summaryAr: "المبادئ الخمسة للاستراتيجية والتخطيط قبل أي تحرك — ممتاز لمفردات القيادة والإدارة العليا C1.",
          paragraphs: [
            { en: "Sun Tzu said: The art of war is of vital importance to the State. It is a matter of life and death, a road either to safety or to ruin. Hence it is a subject of inquiry which can on no account be neglected.", ar: "قال سون تزو: فن الحرب ذو أهمية حيوية للدولة؛ إنه مسألة حياة أو موت، وطريق إما إلى السلامة أو إلى الهلاك، ولذلك فهو موضوع دراسة لا يجوز إهماله بأي حال." },
            { en: "The art of war, then, is governed by five constant factors, to be taken into account in one’s deliberations, when seeking to determine the conditions obtaining in the field.", ar: "وبناءً على ذلك، تحكم فنَّ الحرب خمسة عوامل ثابتة يجب أخذها في الحسبان عند التخطيط لتقدير ظروف الميدان." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "sherlock_holmes",
      gutenbergId: 1661,
      title: "The Adventures of Sherlock Holmes",
      titleAr: "مغامرات شيرلوك هولمز",
      author: "Arthur Conan Doyle",
      authorAr: "آرثر كونان دويل",
      year: "1892",
      cefr: "B2",
      diffRank: 3,
      diffScore: 5,
      diffBadge: "🔵 B2 • مثالي لمستواك الحالي (EF 50)",
      whyAr: "أقوى كتاب للانتقال السلس من B1+ إلى B2+ بفضل الحوارات المشوّقة ومنطق الاستنتاج التحليلي (15 فصلاً كاملاً).",
      defaultTheme: "velvet",
      audioHrs: "11h audio",
      totalChaptersHint: 15,
      coverImg: "assets/classics/book_sherlock.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "sh_1", part: "Adventure I", num: 1, title: "A Scandal in Bohemia", titleAr: "فضيحة في بوهيميا — فن الملاحظة والاستنتاج",
          img: "assets/classics/book_sherlock.jpg", imgCaption: "Gaslamp mist along Victorian Baker Street as a hansom cab draws near 221B.",
          readMin: 12, pages: 9, summaryAr: "الفرق الشهير بين «الرؤية» و«الملاحظة الدقيقة» — نص إنجليزي رائع لبناء دقة القراءة الاستنتاجية C1.",
          paragraphs: [
            { en: "To Sherlock Holmes she is always THE woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex.", ar: "بالنسبة لشيرلوك هولمز، كانت دائماً «المرأة»؛ ونادراً ما سمعته يذكرها بأي اسم آخر، ففي عينيه كانت تتفوق على سائر بنات جنسها." },
            { en: "“You see, but you do not observe. The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room. How many are there?”", ar: "«أنت ترى لكنك لا تلاحظ، والفرق واضح! على سبيل المثال، لقد رأيت مراراً الدرجات التي تصعد من الردهة إلى هذه الغرفة — كم عددها؟»" }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "dorian_gray",
      gutenbergId: 174,
      title: "The Picture of Dorian Gray",
      titleAr: "صورة دوريان غراي",
      author: "Oscar Wilde",
      authorAr: "أوسكار وايلد",
      year: "1890",
      cefr: "B2",
      diffRank: 4,
      diffScore: 6,
      diffBadge: "🔵 B2+ • بلاغة وسخرية ذكية",
      whyAr: "مليء بالتراكيب البلاغية والأقوال المأثورة الراقية التي ترفع أسلوبك في الكتابة والمحادثة إلى C1 (23 فصلاً كاملاً).",
      defaultTheme: "forest",
      audioHrs: "9h audio",
      totalChaptersHint: 23,
      coverImg: "assets/classics/book_dorian.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "dg_1", part: "Chapter I", num: 1, title: "The Studio of Basil Hallward", titleAr: "مرسم بازل هولوارد — عطر الورود وسحر اللوحة",
          img: "assets/classics/book_dorian.jpg", imgCaption: "Sunlight pours into Basil Hallward's Victorian London studio beside the draped gilded easel.",
          readMin: 12, pages: 8, summaryAr: "في مرسم فني فاخر بلندن يناقش اللورد هنري الساخر والرسام بازل سر الجمال والفن والغرور.",
          paragraphs: [
            { en: "The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.", ar: "كان المرسم يعبق برائحة الورود الغنية، وحين كانت نسمة الصيف الخفيفة تحرك أشجار الحديقة، يتسلل عبر الباب المفتوح شذى الليلك الكثيف أو العطر الرقيق لأزهار الزعرور الوردية." },
            { en: "“There is only one thing in the world worse than being talked about, and that is not being talked about. A portrait like this would set you far above all the young men in England, and make the old men quite jealous.”", ar: "«هناك شيء واحد فقط في العالم أسوأ من أن يتحدث الناس عنك، وهو ألا يتحدثوا عنك إطلاقاً! لوحة كهذه سترفعك فوق كل شباب إنجلترا وتثير غيرة كبارها.»" }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "great_gatsby",
      gutenbergId: 64317,
      title: "The Great Gatsby",
      titleAr: "غاتسبي العظيم",
      author: "F. Scott Fitzgerald",
      authorAr: "فرنسيس سكوت فيتسجيرالد",
      year: "1925",
      cefr: "B2",
      diffRank: 5,
      diffScore: 6,
      diffBadge: "🔵 B2+ • أيقونة الأدب الأمريكي (Grand Old Books)",
      whyAr: "رواية قصيرة مكثّفة من 9 فصول فقط بلغة حديثة ساحرة ومفردات C1 ذهبية — ممتازة جداً لمستواك الحالي!",
      defaultTheme: "midnight",
      audioHrs: "5h audio",
      totalChaptersHint: 9,
      coverImg: "assets/classics/book_gatsby.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "gg_1", part: "Chapter I", num: 1, title: "In My Younger and More Vulnerable Years", titleAr: "في سنوات شبابي الأكثر حساسية — نصيحة أبي والضوء الأخضر",
          img: "assets/classics/book_gatsby.jpg", imgCaption: "Across the shimmering Long Island bay, Gatsby reaches toward the distant emerald green dock light.",
          readMin: 16, pages: 12, summaryAr: "يفتتح نيك كاراواي الرواية بنصيحة والده الشهيرة حول عدم التسرّع في الحكم على الناس، ثم ينتقل إلى ويست إيغ بجوار قصر غاتسبي الغامض.",
          paragraphs: [
            { en: "In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since. “Whenever you feel like criticizing any one,” he told me, “just remember that all the people in this world haven’t had the advantages that you’ve had.”", ar: "في سنوات شبابي الأولى والأكثر تأثراً، أسدى إليّ والدي نصيحةً ظللت أقلّبها في ذهني منذ ذلك الحين: «كلما راودتك الرغبة في انتقاد أحد، تذكّر فحسب أن ليس كل الناس في هذا العالم قد حظوا بالمزايا التي حظيت بها.»" },
            { en: "In consequence, I’m inclined to reserve all judgements, a habit that has opened up many curious natures to me and also made me the victim of not a few veteran bores.", ar: "ونتيجةً لذلك، أميل إلى تعليق جميع الأحكام؛ وهي عادة فتحت أمامي طبائع بشرية غريبة كثيرة، كما جعلتني ضحيةً لعدد غير قليل من الثرثارين المملّين." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "monte_cristo",
      gutenbergId: 1184,
      title: "The Count of Monte Cristo",
      titleAr: "الكونت دي مونت كريستو",
      author: "Alexandre Dumas",
      authorAr: "ألكسندر دوما",
      year: "1844",
      cefr: "B2",
      diffRank: 6,
      diffScore: 6,
      diffBadge: "🔵 B2+ • ملحمة مشوّقة لا تُمل",
      whyAr: "أعظم رواية مغامرة وتخطيط في التاريخ — لغتها سلسة ومشوقة تجعلك تقرأ لساعات بلا تعب (69 فصلاً كاملاً).",
      defaultTheme: "midnight",
      audioHrs: "52h audio",
      totalChaptersHint: 69,
      coverImg: "assets/classics/book_montecristo.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "mc_1", part: "Chapter 1", num: 1, title: "Marseilles — The Arrival", titleAr: "مرسيليا — وصول السفينة «فرعون»",
          img: "assets/classics/book_montecristo.jpg", imgCaption: "The three-masted Pharaon enters Marseille harbor past the sunlit limestone fortress of Château d'If.",
          readMin: 9, pages: 6, summaryAr: "وصول الشاب إدموند دانتيس إلى ميناء مرسيليا عام 1815 وبداية أعظم قصة صبر وتخطيط في الأدب العالمي.",
          paragraphs: [
            { en: "On the 24th of February, 1815, the look-out at Notre-Dame de la Garde signalled the three-master, the Pharaon from Smyrna, Trieste, and Naples.", ar: "في الرابع والعشرين من فبراير عام 1815، أعلن برج المراقبة في نوتردام دو لا غارد قدوم السفينة ذات الصواري الثلاث «فرعون» القادمة من إزمير وترييستي ونابولي." },
            { en: "As usual, a pilot put off immediately, and rounding the Château d’If, got on board the vessel between Cape Morgion and Rion island.", ar: "وكالعادة، انطلق مرشد بحري فوراً ودار حول قلعة «إيف» وصعد على متن السفينة بين رأس مورجيون وجزيرة ريون." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "pride_and_prejudice",
      gutenbergId: 1342,
      title: "Pride and Prejudice",
      titleAr: "كبرياء وتحامل",
      author: "Jane Austen",
      authorAr: "جين أوستن",
      year: "1813",
      cefr: "C1",
      diffRank: 7,
      diffScore: 7,
      diffBadge: "🟠 C1 • بوابة C1 بالسخرية الراقية",
      whyAr: "مثالية لاكتساب مفردات التهذيب والإقناع والسخرية الدقيقة في اختبارات C1 / IELTS (63 فصلاً كاملاً).",
      defaultTheme: "parchment",
      audioHrs: "13h audio",
      totalChaptersHint: 63,
      coverImg: "assets/classics/book_pride.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "pp_1", part: "Volume I", num: 1, title: "A Truth Universally Acknowledged", titleAr: "حقيقة معترف بها عالمياً — وصول السيد بينغلي",
          img: "assets/classics/book_pride.jpg", imgCaption: "An English Regency country estate bathed in golden evening light.",
          readMin: 6, pages: 4, summaryAr: "تبدأ جين أوستن بأشهر جملة ساخرة في الأدب الإنجليزي وحوار لاذع بين السيد والسيدة بينيت حول الجار الثري الجديد.",
          paragraphs: [
            { en: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", ar: "إنها حقيقة معترف بها عالمياً: أن أي رجل أعزب يملك ثروة طائلة لا بد أنه يبحث عن زوجة." },
            { en: "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.", ar: "ومهما كانت مشاعر هذا الرجل أو آراؤه مجهولة عند أول دخوله إلى الحي، فإن هذه الحقيقة راسخة في أذهان الأسر المجاورة حتى يعدّونه ملكاً مشروعاً لإحدى بناتهم." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "meditations",
      gutenbergId: 2680,
      title: "Meditations",
      titleAr: "التأملات",
      author: "Marcus Aurelius",
      authorAr: "ماركوس أوريليوس",
      year: "180 AD",
      cefr: "C1",
      diffRank: 8,
      diffScore: 8,
      diffBadge: "🟠 C1 • فلسفة القيادة والحكمة",
      whyAr: "مكثّف بمفردات C1 الفلسفية وضبط النفس والقيادة — فقرات قصيرة لكنها عميقة جداً (16 كتاباً/فصلاً كاملاً).",
      defaultTheme: "sepia",
      audioHrs: "5h audio",
      totalChaptersHint: 16,
      coverImg: "assets/classics/book_meditations.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "med_1", part: "Book II", num: 1, title: "Begin the Morning by Saying to Thyself", titleAr: "ابدأ صباحك بمخاطبة نفسك — الحكمة الرواقية",
          img: "assets/classics/book_meditations.jpg", imgCaption: "By oil lamp inside an imperial campaign tent on the northern frontier, Marcus Aurelius writes to himself.",
          readMin: 5, pages: 3, summaryAr: "مذكرة الإمبراطور الفيلسوف اليومية للتحكم في الانفعالات والتعامل بحكمة وهدوء مع ضغوط القيادة والناس.",
          paragraphs: [
            { en: "Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil.", ar: "ابدأ صباحك بقولك لنفسك: سألتقي اليوم بالفضولي والجاحد والمتعجرف والمخادع والحسود والمنغلق. وكل ذلك يقع منهم بسبب جهلهم بحقيقة الخير والشر." },
            { en: "You have power over your mind—not outside events. Realize this, and you will find strength.", ar: "أنت تملك السيطرة على عقلك لا على الأحداث الخارجية؛ أدرك هذه الحقيقة وستجد القوة الحقيقية." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "crime_and_punishment",
      gutenbergId: 2554,
      title: "Crime and Punishment",
      titleAr: "الجريمة والعقاب",
      author: "Fyodor Dostoevsky",
      authorAr: "فيودور دوستويفسكي",
      year: "1866",
      cefr: "C1",
      diffRank: 10,
      diffScore: 8,
      diffBadge: "🟠 C1+ • عمق نفسي ومفردات دقيقة",
      whyAr: "يدرّب عقلك على قراءة التحليل النفسي والحجج الجدلية المعقدة — نقلة حقيقية لـ EF SET Reading 65+ (41 فصلاً كاملاً).",
      defaultTheme: "velvet",
      audioHrs: "22h audio",
      totalChaptersHint: 41,
      coverImg: "assets/classics/book_crime.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "cp_1", part: "Part I", num: 1, title: "The Heat of July in Petersburg", titleAr: "قيظ يوليو في بطرسبرغ — خروج راسكولنيكوف",
          img: "assets/classics/book_crime.jpg", imgCaption: "A brooding student walks along a sun-baked St. Petersburg canal bridge at dusk, July 1865.",
          readMin: 10, pages: 7, summaryAr: "يخرج الطالب الفقير راسكولنيكوف من غرفته الضيقة في بطرسبرغ وهو غارق في أفكاره القلقة متجنباً صاحبة السكن.",
          paragraphs: [
            { en: "On an exceptionally hot evening early in July a young man came out of the garret in which he lodged in S. Place and walked slowly, as though in hesitation, towards K. bridge.", ar: "في مساء شديد الحرارة من أوائل يوليو، خرج شاب من العلية الضيقة التي يستأجرها في شارع «س»، ومشى ببطء وكأنه متردد نحو جسر «ك»." },
            { en: "He had successfully avoided meeting his landlady on the staircase. His garret was under the roof of a high, five-storied house and was more like a cupboard than a room. He was hopelessly in debt to his landlady, and was afraid of meeting her.", ar: "نجح في تجنّب لقاء صاحبة المنزل على الدرج. كانت عليّته تحت سطح مبنى مرتفع من خمسة طوابق، أشبه بخزانة منها بغرفة؛ وكان غارقاً في الديون لصاحبة السكن ويخشى مواجهتها." },
            { en: "This was not because he was cowardly and abject, quite the contrary; but for some time past he had been in an overstrained irritable condition, verging on hypochondria. He had become so completely absorbed in himself, and isolated from his fellows that he dreaded meeting, not only his landlady, but anyone at all.", ar: "ولم يكن ذلك لأنه جبان أو ذليل، بل على العكس تماماً؛ غير أنه كان منذ مدة في حالة توتر حاد وهياج تقارب الوسواس، وقد استغرق في ذاته وانعزل عن الناس حتى بات يخشى لقاء أي إنسان." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "anna_karenina",
      gutenbergId: 1399,
      title: "Anna Karenina",
      titleAr: "آنا كارينينا",
      author: "Leo Tolstoy",
      authorAr: "ليو تولستوي",
      year: "1878",
      cefr: "C1",
      diffRank: 9,
      diffScore: 8,
      diffBadge: "🟠 C1+ • التحفة النفسية (Grand Old Books)",
      whyAr: "توأم «الحرب والسلام» لتولستوي بأسلوب أكثر سلاسة وعمقاً اجتماعياً (243 فصلاً كاملاً محمّلاً!).",
      defaultTheme: "velvet",
      audioHrs: "35h audio",
      totalChaptersHint: 243,
      coverImg: "assets/classics/book_anna_karenina.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "ak_1", part: "Part One • Chapter I", num: 1, title: "Happy Families Are All Alike", titleAr: "كل الأسر السعيدة متشابهة — أزمة بيت أوبلونسكي",
          img: "assets/classics/book_anna_karenina.jpg", imgCaption: "Falling Moscow snow and warm railway station lanterns — Tolstoy's timeless opening.",
          readMin: 7, pages: 5, summaryAr: "تبدأ الرواية بأشهر جملة افتتاحية في الأدب الروسي والعالمي حول السعادة والشقاء داخل الأسرة الأرستقراطية في موسكو.",
          paragraphs: [
            { en: "Happy families are all alike; every unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys’ house.", ar: "جميع الأسر السعيدة متشابهة، أما كل أسرة تعيسة فتعاستها على طريقتها الخاصة. كان كل شيء في حالة اضطراب وفوضى في بيت آل أوبلونسكي." },
            { en: "The wife had discovered that the husband was carrying on an intrigue with a French girl, who had been a governess in their family, and she had announced to her husband that she could not go on living in the same house with him.", ar: "فقد اكتشفت الزوجة خيانة زوجها مع المربية الفرنسية السابقة لأطفالهم، وأعلنت لزوجها أنها لن تستطيع الاستمرار في العيش معه تحت سقف واحد." }
          ],
          quiz: []
        }
      ]
    },
    {
      id: "war_and_peace",
      gutenbergId: 2600,
      title: "War and Peace",
      titleAr: "الحرب والسلام",
      author: "Leo Tolstoy",
      authorAr: "ليو تولستوي",
      year: "1869",
      cefr: "C2",
      diffRank: 11,
      diffScore: 9,
      diffBadge: "🟣 C1–C2 • التحفة الكبرى (Grand Old Books)",
      whyAr: "روايتك المختارة من Grand Old Books — غنية بالدبلوماسية والتاريخ وعبارات C1/C2 (374 فصلاً كاملاً محمّلاً!).",
      defaultTheme: "forest",
      audioHrs: "61h audio",
      totalChaptersHint: 374,
      coverImg: "assets/classics/wp_ch1.jpg",
      sourceUrl: "https://grandoldbooks.com/read/war-and-peace/1/book-one-part-1/1/antichrist-in-petersburg",
      chapters: [
        {
          id: "b1_p1_c1", part: "Book One • Part 1", num: 1, title: "Antichrist in Petersburg", titleAr: "المسيح الدجال في بطرسبرغ — أمسية آنا بافلوفنا (يوليو 1805)",
          img: "assets/classics/wp_ch1.jpg", imgCaption: "Anna Pávlovna Schérer's candlelit St. Petersburg drawing room, July 1805 — Prince Vasíli Kurágin arrives first.",
          readMin: 11, pages: 8, summaryAr: "تفتتح الرواية في صالون آنا بافلوفنا شيرير الأرستقراطي بسانت بطرسبرغ عام 1805، حيث تهاجم نابليون وتناقش مع الأمير فاسيلي كوراغين مستقبل أوروبا ومصالح أبنائه الأرستقراطية.",
          paragraphs: [
            { en: "“Well, Prince, so Genoa and Lucca are now just family estates of the Buonapartes. But I warn you, if you don’t tell me that this means war, if you still try to defend the infamies and horrors perpetrated by that Antichrist—I really believe he is Antichrist—I will have nothing more to do with you and you are no longer my friend, no longer my ‘faithful slave,’ as you call yourself! But how do you do? I see I have frightened you—sit down and tell me all the news.”", ar: "«حسناً يا أمير، إذن صارت جنوة ولوكا الآن مجرد إقطاعات عائلية لآل بونابرت! لكنني أحذرك: إن لم تقل لي إن هذا يعني الحرب، وإن ظللت تحاول تبرير الفظائع والأهوال التي يرتكبها ذلك الدجال — فأنا أؤمن حقاً أنه الدجال — فلن يكون بيني وبينك أي شأن بعد اليوم، ولن تعود صديقي ولا «عبدي المخلص» كما تسمي نفسك! ولكن كيف حالك؟ أرى أنني أخفتك — اجلس وحدّثني بكل الأخبار.»" },
            { en: "It was in July, 1805, and the speaker was the well-known Anna Pávlovna Schérer, maid of honor and favorite of the Empress Márya Fëdorovna. With these words she greeted Prince Vasíli Kurágin, a man of high rank and importance, who was the first to arrive at her reception. Anna Pávlovna had had a cough for some days. She was, as she said, suffering from la grippe; grippe being then a new word in St. Petersburg, used only by the elite.", ar: "كان ذلك في يوليو عام 1805، والمتحدثة هي آنا بافلوفنا شيرير الشهيرة، وصيفة الشرف والمقرّبة من الإمبراطورة ماريا فيودوروفنا. بهذه الكلمات استقبلت الأمير فاسيلي كوراغين، الرجل ذو المكانة الرفيعة والنفوذ، والذي كان أول الواصلين إلى أمسيتها. كانت آنا بافلوفنا تعاني سعالاً منذ بضعة أيام؛ أو كما كانت تقول، كانت مصابة بـ «لا غريب» (الإنفلونزا)، وكانت تلك كلمة جديدة آنذاك في سانت بطرسبرغ لا يستخدمها إلا علية القوم." },
            { en: "All her invitations without exception, written in French, and delivered by a scarlet-liveried footman that morning, ran as follows: “If you have nothing better to do, Count (or Prince), and if the prospect of spending an evening with a poor invalid is not too terrible, I shall be very charmed to see you tonight between seven and ten—Annette Schérer.”", ar: "وقد جاءت جميع دعواتها بلا استثناء مكتوبة بالفرنسية، وحملها خادم يرتدي زياً قرمزيّاً في ذلك الصباح، ونصّها: «إن لم يكن لديك ما هو أفضل لتفعله يا كونت (أو يا أمير)، وإن لم تكن فكرة قضاء أمسية مع مريضة مسكينة أمراً مريعاً جداً، فسأكون مسرورة للغاية برؤيتك الليلة بين السابعة والعاشرة — أنيت شيرير.»" },
            { en: "“Heavens! what a virulent attack!” replied the prince, not in the least disconcerted by this reception. He had just entered, wearing an embroidered court uniform, knee breeches, and shoes, and had stars on his breast and a serene expression on his flat face. He spoke in that refined French in which our grandfathers not only spoke but thought, and with the gentle, patronizing intonation natural to a man of importance who had grown old in society and at court.", ar: "أجاب الأمير غير مرتبك على الإطلاق من هذا الاستقبال العاصف: «يا إلهي! يا له من هجوم لاذع!» كان قد دخل للتو مرتدياً زي البلاط المطرز وسروال الركبة والأحذية الرسمية، وعلى صدره أوسمة النجوم، وتعلو وجهه العريض تعبيرات هادئة. وتحدث بتلك الفرنسية الراقية التي لم يكن أجدادنا يتكلمون بها فحسب بل يفكرون بها أيضاً، وبنبرة لطيفة متعالية تليق برجل ذي شأن شابَ في أروقة المجتمع والبلاط." },
            { en: "He went up to Anna Pávlovna, kissed her hand, presenting to her his bald, scented, and shining head, and complacently seated himself on the sofa. “First of all, dear friend, tell me how you are. Set your friend’s mind at rest,” said he without altering his tone, beneath the politeness and affected sympathy of which indifference and even irony could be discerned.", ar: "تقدّم نحو آنا بافلوفنا وقبّل يدها وهو يحني أمامها رأسه الأصلع المعطّر اللامع، ثم جلس برضاً على الأريكة وقال دون أن يغيّر نبرته التي كان يشفّ من تحت أدبها وتعاطفها المتكلّف قدرٌ من اللامبالاة بل والسخرية: «أولاً يا صديقتي العزيزة، أخبريني كيف حالكِ؟ طمئني بال صديقك.»" },
            { en: "“Can one be well while suffering morally? Can one be calm in times like these if one has any feeling?” said Anna Pávlovna. “You are staying the whole evening, I hope?” “And the fete at the English ambassador’s? Today is Wednesday. I must put in an appearance there,” said the prince. “My daughter is coming for me to take me there.”", ar: "قالت آنا بافلوفنا: «وهل يمكن للمرء أن يكون بخير وهو يتألم معنوياً؟ وهل يمكن أن يهدأ بال أحد في أزمنة كهذه إن كان لديه ذرة شعور؟ أرجو أن تبقى طوال الأمسية؟» فأجاب الأمير: «وماذا عن الحفل في سفارة إنجلترا؟ اليوم الأربعاء، لا بد أن أظهر هناك؛ ابنتي قادمة لتأخذني إليه.»" },
            { en: "“I thought today’s fete had been canceled. I confess all these festivities and fireworks are becoming wearisome.” “If they had known that you wished it, the entertainment would have been put off,” said the prince, who, like a wound-up clock, by force of habit said things he did not even wish to be believed.", ar: "فقالت: «ظننت أن حفل اليوم قد أُلغي؛ أعترف أن كل هذه الاحتفالات والألعاب النارية باتت مملة.» فأجاب الأمير — الذي كان كالساعة المعبّأة يقول بحكم العادة مجاملات لا يرجو حتى أن يصدقها أحد —: «لو علموا أنكِ ترغبين في ذلك لأجّلوا الحفل فوراً.»" },
            { en: "“Don’t tease! Well, and what has been decided about Novosíltsev’s dispatch? You know everything.” “What can one say about it?” replied the prince in a cold, listless tone. “What has been decided? They have decided that Buonaparte has burnt his boats, and I believe that we are ready to burn ours.”", ar: "قالت: «لا تمازحني! حسناً، ماذا تقرّر بشأن برقية نوفوسيلتسيف؟ أنت تعرف كل شيء.» فردّ الأمير بنبرة باردة فاترة: «ماذا عسى المرء أن يقول؟ لقد قرروا أن بونابرت قد أحرق سفنه، وأعتقد أننا مستعدون لإحراق سفننا أيضاً.»" },
            { en: "Prince Vasíli always spoke languidly, like an actor repeating a stale part. Anna Pávlovna Schérer on the contrary, despite her forty years, overflowed with animation and impulsiveness. To be an enthusiast had become her social vocation and, sometimes even when she did not feel like it, she became enthusiastic in order not to disappoint the expectations of those who knew her.", ar: "كان الأمير فاسيلي يتحدث دائماً بفتور كممثل يردد دوراً مستهلكاً، وعلى النقيض تماماً كانت آنا بافلوفنا شيرير — رغم بلوغها الأربعين — تفيض بالحيوية والاندفاع. لقد صار الحماس رسالتها الاجتماعية؛ فكانت تتحمس أحياناً حتى حين لا تشعر بذلك، فقط كي لا تخيّب توقعات من يعرفونها." },
            { en: "“Oh, don’t speak to me of Austria. Perhaps I don’t understand things, but Austria never has wished, and does not wish, for war. She is betraying us! Russia alone must save Europe. Our gracious sovereign recognizes his high vocation and will be true to it. That is the one thing I have faith in! Our good and wonderful sovereign has to perform the noblest role on earth, and he is so virtuous and noble that God will not forsake him.”", ar: "«أوه، لا تحدثني عن النمسا! ربما لا أفهم السياسة، لكن النمسا لم تُرد الحرب قط ولا تريدها الآن؛ إنها تخوننا! روسيا وحدها يجب أن تنقذ أوروبا. إن مليكنا الكريم يدرك رسالته السامية وسيبقى وفياً لها — هذا هو الشيء الوحيد الذي أؤمن به! على مليكنا الطيب الرائع أن يؤدي أنبل دور على وجه الأرض، وهو من الفضيلة والنبل بحيث لن يتخلى الله عنه.»" }
          ],
          quiz: [
            { q: "Why does Anna Pávlovna spell Napoleon's surname as 'Buonaparte'?", opts: ["She forgot the French spelling", "To subtly belittle him by emphasizing his Corsican/Italian origins", "Because she is speaking Italian", "It was his official imperial title"], ans: 1, exp: "C1 Nuance: Russian aristocrats deliberately used the older Italian form 'Buonaparte' to portray Napoleon as an illegitimate foreign usurper." },
            { q: "What does 'disconcerted' mean in 'not in the least disconcerted by this reception'?", opts: ["Delighted and flattered", "Unsettled, embarrassed, or thrown off balance", "Exhausted from travel", "Furious and aggressive"], ans: 1, exp: "C1 Vocabulary: 'Disconcerted' means unsettled or ruffled—Prince Vasíli remains completely calm." },
            { q: "How does Tolstoy contrast Prince Vasíli and Anna Pávlovna?", opts: ["Both are equally passionate reformers", "Vasíli speaks languidly like a bored actor, while Anna performs constant enthusiasm", "Anna is shy and silent while Vasíli dominates", "Vasíli supports war passionately while Anna opposes it"], ans: 1, exp: "C1 Inference: Tolstoy highlights Vasíli's 'wound-up clock' languidness vs. Anna's curated 'social vocation' of enthusiasm." }
          ]
        },
        {
          id: "b1_p1_c2", part: "Book One • Part 1", num: 2, title: "The Salon Fills & Pierre's Arrival", titleAr: "امتلاء الصالون ووصول بيير بيزوخوف",
          img: "assets/classics/wp_ch2.jpg", imgCaption: "Pierre Bezúkhov steps across the threshold of Petersburg's most glittering aristocratic salon.",
          readMin: 9, pages: 6, summaryAr: "تتوافد الشخصيات الأرستقراطية إلى صالون آنا بافلوفنا، ويدخل الشاب الضخم الخجول بيير بيزوخوف مسبباً قلقاً خفياً للمضيفة بسبب صراحته وعفويته.",
          paragraphs: [
            { en: "Anna Pávlovna’s drawing room was gradually filling. The highest Petersburg society was assembled there: people differing widely in age and character but alike in the social circle to which they belonged. Prince Vasíli’s daughter, the beautiful Hélène, came to take her father to the ambassador’s entertainment; she wore a ball dress and her badge as maid of honor.", ar: "أخذ صالون آنا بافلوفنا يمتلئ تدريجياً؛ فقد اجتمعت فيه أرقى نخبة بطرسبرغ: أناس يختلفون كثيراً في العمر والطبع، لكنهم متشابهون في الطبقة الاجتماعية التي ينتمون إليها. وجاءت هيلين الجميلة ابنة الأمير فاسيلي لتصحب والدها إلى حفل السفير، وهي ترتدي فستان سهرة وشارة وصيفة الشرف." },
            { en: "Just then another visitor entered the drawing room: Prince Andrew’s friend, Pierre, the illegitimate son of Count Bezúkhov. He was a stout, heavily built young man with close-cropped hair, spectacles, the light-colored breeches fashionable at that time, a very high ruffle, and a brown dress coat. This stout young man was an illegitimate son of Count Bezúkhov, a well-known grandee of Catherine’s time who now lay dying in Moscow.", ar: "وفي تلك اللحظة دخل زائر آخر إلى الصالون: بيير، صديق الأمير أندريه والابن غير الشرعي للكونت بيزوخوف. كان شاباً ممتلئ البنية ضخم الجثة، قصير الشعر، يرتدي نظارة وسروالاً فاتحاً على الموضة ومعطف سهرة بنيّاً. وكان أبوه الكونت بيزوخوف من أشهر عظماء عهد كاترين، وهو يحتضر الآن في موسكو." },
            { en: "Pierre had not yet entered either the military or civil service, as he had only just returned from abroad where he had been educated, and this was his first appearance in society. Anna Pávlovna greeted him with the nod she accorded to the lowest hierarchy in her drawing room. But in spite of this lowest-grade greeting, a look of anxiety and fear, as at the sight of something too large and unsuited to the place, came over her face when she saw Pierre enter.", ar: "لم يكن بيير قد التحق بعد بالخدمة العسكرية أو المدنية لأنه عاد للتو من الخارج حيث تلقى تعليمه، وكان هذا أول ظهور له في المجتمع. استقبلته آنا بافلوفنا بتلك الإيماءة التي تخصّ بها أدنى المراتب في صالونها؛ لكن رغم ذلك الاستقبال البارد، ارتسمت على وجهها نظرة قلق وخوف — كمن يرى شيئاً أضخم وأكثر غرابة مما يناسب المكان — حين رأت بيير يدخل." },
            { en: "Though he was certainly rather bigger than the other men in the room, her anxiety could only have reference to the clever though shy, but observant and natural, expression which distinguished him from everyone else in that drawing room.", ar: "ورغم أنه كان بالفعل أضخم قامةً من سائر الرجال في القاعة، فإن قلقها كان نابعاً من تلك النظرة الذكية الخجولة — المتأملة والعفوية في آنٍ واحد — التي ميّزته عن كل من في الصالون." }
          ],
          quiz: [{ q: "Why did Anna Pávlovna feel 'anxiety and fear' upon seeing Pierre enter?", opts: ["He was rude and shouted at guests", "His natural, observant, unscripted demeanor clashed with the artificial salon etiquette", "He was an officer in Napoleon's army", "He refused to speak French"], ans: 1, exp: "C1 Analysis: Anna feared authentic, spontaneous behavior that could disrupt her choreographed aristocratic salon." }]
        },
        {
          id: "b1_p1_c3", part: "Book One • Part 1", num: 3, title: "Prince Andrew Arrives", titleAr: "وصول الأمير أندريه بولكونسكي",
          img: "assets/classics/wp_ch3.jpg", imgCaption: "By the palace window overlooking twilight St. Petersburg, Prince Andrew's weary reserve melts into a genuine smile for Pierre.",
          readMin: 10, pages: 7, summaryAr: "يدخل الأمير أندريه بولكونسكي بملامحه الحادة ونظرته الساخرة الملل من حياة الصالونات الفارغة، لكنه يبتسم بصدق ودفء حين يلتقي بصديقه بيير.",
          paragraphs: [
            { en: "Anna Pávlovna’s reception was in full swing. The spindles hummed steadily and ceaselessly on all sides. With the exception of the aunt, beside whom sat only one elderly lady, who with her thin careworn face was rather out of place in this brilliant society, the whole company had settled into three groups.", ar: "كانت أمسية آنا بافلوفنا في أوجها؛ وكانت المغازل الاجتماعية تدور بثبات ولا تتوقف من كل جانب. وباستثناء العمة التي لم يجلس بجانبها سوى سيدة مسنة ذات وجه نحيل متعب بدا غريباً عن هذا المجتمع البراق، توزّع الحضور جميعاً في ثلاث مجموعات." },
            { en: "Just then a handsome young man of medium height, with firm, clear-cut features, entered the drawing room. Everything about him, from his weary, bored expression to his quiet, measured step, offered a most striking contrast to his quiet, little wife. It was evident that he not only knew everyone in the drawing room, but had found them to be so tiresome that it wearied him to look at or listen to them.", ar: "وفي تلك اللحظة دخل الصالون شاب وسيم متوسط القامة، ذو ملامح حازمة واضحة القسمات. كان كل شيء فيه — من تعبيره المتعب المليء بالسأم إلى خطواته الهادئة المتزنة — يشكّل تناقضاً صارخاً مع زوجته الصغيرة. وكان واضحاً أنه وجدهم من السخف والملل بحيث يرهقه حتى النظر إليهم." },
            { en: "And among all these faces that he found so tedious, none seemed to bore him so much as that of his pretty wife. He turned away from her with a grimace that distorted his handsome face, kissed Anna Pávlovna’s hand, and screwing up his eyes scanned the whole company.", ar: "وبين كل تلك الوجوه التي وجدها مملة، لم يكن يضجره شيء بقدر وجه زوجته الجميلة؛ فأشاح عنها بتكشيرة شوهت ملامحه الوسيمة، وقبّل يد آنا بافلوفنا، ثم ضيّق عينيه وهو يتفحص الحاضرين." },
            { en: "Suddenly Prince Andrew’s face changed completely as his eyes met Pierre’s. His smile became surprisingly kind, pleasant, and sincere. “Well, are you still thinking of what career to choose?” he asked Pierre warmly, as the two friends drew aside from the glittering, artificial crowd to speak freely.", ar: "وفجأة تغيّر وجه الأمير أندريه تماماً حين التقت عيناه بعيني بيير؛ فصارت ابتسامته طيبة ولطيفة وصادقة على نحو مدهش، وسأل بيير بدفء وهما ينتحيان جانباً بعيداً عن الزحام المتصنّع: «حسناً، هل ما زلت تفكر أي مسار ستختار لحياتك؟»" }
          ],
          quiz: [{ q: "What makes Prince Andrew's expression change completely?", opts: ["Anna Pávlovna's compliment", "News of Napoleon's defeat", "Meeting the eyes of his genuine friend, Pierre", "His wife entering the salon"], ans: 2, exp: "C1 Insight: Amidst aristocratic artificiality, Andrew's sincere warmth emerges exclusively with Pierre." }]
        }
      ]
    },
    {
      id: "brothers_karamazov",
      gutenbergId: 28054,
      title: "The Brothers Karamazov",
      titleAr: "الإخوة كارامازوف",
      author: "Fyodor Dostoevsky",
      authorAr: "فيودور دوستويفسكي",
      year: "1880",
      cefr: "C2",
      diffRank: 12,
      diffScore: 10,
      diffBadge: "🟣 C2 • قمة التحدي الفلسفي والأدبي",
      whyAr: "الاختبار النهائي لإتقان C2 — مناظرات أخلاقية وفلسفية عميقة ومفردات عالية الندرة (108 فصول كاملة محمّلة!).",
      defaultTheme: "midnight",
      audioHrs: "37h audio",
      totalChaptersHint: 108,
      coverImg: "assets/classics/book_karamazov.jpg",
      sourceUrl: "https://grandoldbooks.com",
      chapters: [
        {
          id: "bk_1", part: "Book I • Chapter I", num: 1, title: "Fyodor Pavlovitch Karamazov", titleAr: "فيودور بافلوفيتش كارامازوف — جذور العائلة",
          img: "assets/classics/book_karamazov.jpg", imgCaption: "Snow-dusted Russian monastery domes glowing under twilight lanterns.",
          readMin: 9, pages: 6, summaryAr: "مقدمة دوستويفسكي الفلسفية لأعظم ملحمة عائلية وأخلاقية في الأدب العالمي.",
          paragraphs: [
            { en: "Alexey Fyodorovitch Karamazov was the third son of Fyodor Pavlovitch Karamazov, a land owner well known in our district in his own day, and still remembered among us owing to his gloomy and tragic death, which happened thirteen years ago.", ar: "كان أليكسي فيودوروفيتش كارامازوف الابن الثالث لفيودور بافلوفيتش كارامازوف، وهو مالك أراضٍ معروف في منطقتنا في زمانه ولا يزال يُذكر بيننا بسبب وفاته المأساوية الكئيبة قبل ثلاثة عشر عاماً." },
            { en: "He was one of those senseless persons who are very well capable of looking after their worldly affairs, and, apparently, after nothing else. Yet his sons would inherit not merely his estate, but a profound moral struggle.", ar: "كان من أولئك الأشخاص الطائشين القادرين ببراعة على إدارة شؤونهم الدنيوية، دون أي شيء آخر على ما يبدو؛ غير أن أبناءه لن يرثوا أملاكه فحسب، بل صراعاً أخلاقياً عميقاً." }
          ],
          quiz: []
        }
      ]
    }
  ];

  let st = (() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      if (!parsed.fontV78Applied) {
        parsed.font = "caveat";
        parsed.fontV78Applied = true;
      }
      if (!parsed.arFontV84Applied) {
        parsed.arFont = "amiri";
        parsed.arFontV84Applied = true;
      }
      return Object.assign({
        bookId: "war_and_peace",
        chIdx: 0,
        showAr: true,
        showC1Inline: true, // Clarify ALL C1 words right inside the text!
        autoBookTheme: true,
        diffFilter: "all", // all | B1 | B2 | C1 | C2
        langFilter: "en", // en | de | fr | it | ru | zh
        theme: "forest",
        layout: "single",
        font: "caveat",
        arFont: "amiri",
        arFontV84Applied: true,
        fontV78Applied: true,
        fontSize: 1.14,
        lineHeight: 1.85,
        pageWidth: 760,
        readRate: 0.96,
        doneChapters: {},
        wordStatus: {},
        wordEncounters: {}, // #8 Cross-Book Vocabulary Radar: word -> [{bookId, titleAr, chNum}]
        recallPicks: {},    // #5 Active Recall Micro-Check answers
        showC1Strip: false, // #4 Streamlined collapsible C1 strip (clean header!)
        showCharsStrip: false,
        highlights: {},
        quizPicks: {}
      }, parsed);
    } catch (_) {
      return { bookId: "war_and_peace", chIdx: 0, showAr: true, showC1Inline: true, autoBookTheme: true, diffFilter: "all", langFilter: "en", theme: "forest", layout: "single", font: "caveat", arFont: "ruqaa", fontV78Applied: true, fontSize: 1.14, lineHeight: 1.85, pageWidth: 760, readRate: 0.96, doneChapters: {}, wordStatus: {}, wordEncounters: {}, recallPicks: {}, showC1Strip: false, showCharsStrip: false, highlights: {}, quizPicks: {} };
    }
  })();

  // #2 SMART STOP-WORD GUARD (Prevents accidental yellow highlight on ultra-common A1 words like 'and', 'the', 'is'!)
  const STOP_WORDS_A1 = new Set([
    "the","and","for","are","but","not","you","all","any","can","had","her","was","one","our","out","day","get","has","him","his","how","man","new","now","old","see","two","way","who","did","its","let","put","say","she","too","use",
    "that","with","have","this","will","your","from","they","know","want","been","good","much","some","time","very","when","come","here","just","like","long","make","many","more","only","over","such","take","than","them","well","were",
    "what","about","after","again","also","back","because","before","being","both","could","down","each","even","every","first","give","going","great","into","little","look","made","most","must","never","other","people","right","same",
    "should","still","tell","their","there","these","think","those","three","through","under","upon","where","which","while","without","would","years","yourself","myself","himself","herself","itself","really","always","once","said","went",
    "der","die","das","und","ist","ein","eine","nicht","mit","auf","für","von","den","dem","des","sich","auch","als","wie","aber","aus","bei","noch","nach",
    "les","des","une","est","que","qui","dans","pour","pas","sur","plus","avec","tout","mais","par","son","ses","aux","ont","elle","nous","vous","ils","elles",
    "che","non","per","una","con","del","della","sono","gli","nel","alla","anche","come","più","suo","sua","loro","questo","questa","era","aveva",
    "что","как","его","она","они","это","все","так","для","или","был","была","были","при","уже","еще","нет","мне","тебе","него"
  ]);
  // Auto-clean any previously stained A1 stop words on load!
  (() => {
    let cleaned = false;
    Object.keys(st.wordStatus || {}).forEach((w) => {
      if (STOP_WORDS_A1.has(w) && st.wordStatus[w] === "learning") {
        delete st.wordStatus[w];
        cleaned = true;
      }
    });
    if (cleaned) { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  })();

  let hostEl = null;
  let selectedWord = null;
  let selectedChar = null;
  let drawerMode = ""; // "" | "shelf" | "toc" | "chars" | "design" | "highlights" | "c1list"
  let activeParaIdx = -1;
  let activeSentIdx = -1; // #3 Live Karaoke Sentence Sync!
  let openXrayPara = -1;  // #1 Sentence X-Ray active paragraph!
  let pureBookMode = false; // #4 Pure Fullscreen Book Mode!
  let cinemaIdx = 0;
  let readAlongActive = false;
  let readAlongToken = 0;
  let loadingBookId = "";
  let translatingParaIdx = -1;
  const loadedFullBooks = {}; // bookId -> full chapters array from data/classics/<id>.json

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }
  const LANGS_6 = [
    { code: "en", bcp: "en-GB", flag: "🇬🇧", ar: "الإنجليزية", mt: "en" },
    { code: "de", bcp: "de-DE", flag: "🇩🇪", ar: "الألمانية", mt: "de" },
    { code: "fr", bcp: "fr-FR", flag: "🇫🇷", ar: "الفرنسية", mt: "fr" },
    { code: "it", bcp: "it-IT", flag: "🇮🇹", ar: "الإيطالية", mt: "it" },
    { code: "ru", bcp: "ru-RU", flag: "🇷🇺", ar: "الروسية", mt: "ru" },
    { code: "zh", bcp: "zh-CN", flag: "🇨🇳", ar: "الصينية", mt: "zh-CN" }
  ];

  let activeScope = "en"; // "en" (inside English C1!) | "five" (inside Cultural Lounge 5 langs!) | "all"

  function getAllBooks() {
    const enBooks = BOOKS.map((b) => Object.assign({ lang: "en", bcp: "en-GB" }, b));
    const extra = Array.isArray(window.MADAR_CLASSICS_5LANGS) ? window.MADAR_CLASSICS_5LANGS : [];
    return enBooks.concat(extra);
  }
  function getScopedBooks() {
    const all = getAllBooks();
    if (activeScope === "en") return all.filter((b) => (b.lang || "en") === "en");
    if (activeScope === "five") return all.filter((b) => (b.lang || "en") !== "en");
    return all;
  }
  function getScopedLangs() {
    if (activeScope === "en") return LANGS_6.filter((l) => l.code === "en");
    if (activeScope === "five") return LANGS_6.filter((l) => l.code !== "en");
    return LANGS_6;
  }
  function getBook() {
    const scoped = getScopedBooks();
    const hit = scoped.find((b) => b.id === st.bookId);
    if (hit) return hit;
    return scoped.find((b) => b.id === "war_and_peace") || scoped[0] || getAllBooks()[0];
  }
  function getLangInfo(code) {
    return LANGS_6.find((l) => l.code === code) || LANGS_6[0];
  }
  function getChapters(book) {
    const full = loadedFullBooks[book.id];
    return (full && full.length >= book.chapters.length) ? full : book.chapters;
  }
  const AR_FONTS = {
    amiri: { id: "amiri", label: "أميري الأدبي الملكي 📖 (المعتمد)", css: "'Amiri', Georgia, serif", boost: 0.08 },
    ibm:   { id: "ibm",   label: "IBM Plex العصري الصافي",           css: "'IBM Plex Sans Arabic', sans-serif", boost: -0.04 },
    ruqaa: { id: "ruqaa", label: "الرقعة اليدوي ✍️",                  css: "'Aref Ruqaa', 'Amiri', serif", boost: 0.1 }
  };
  function getArFont() { return AR_FONTS[st.arFont] || AR_FONTS.amiri; }
  function getTheme() { return THEMES[st.theme] || THEMES.parchment; }
  function getFont() { return FONTS[st.font] || FONTS.caveat; }
  // Caveat handwritten font is ONLY for English! Newer languages (DE/FR/IT/RU/ZH) use ultra-legible print typography!
  function getEffectiveFont(book) {
    const lang = (book && book.lang) || "en";
    if (lang === "en") return getFont();
    if (lang === "zh") return { id: "zh_print", label: "Chinese Print", css: "'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', sans-serif", boost: 0.04 };
    return { id: "source_serif", label: "Source Serif 4 (واضح للقراءة)", css: "'Source Serif 4', Georgia, serif", boost: 0 };
  }

  // Automatically load the FULL pre-cached local JSON (data/classics/<bookId>.json) seamlessly!
  async function ensureFullBookLoaded(book, silent) {
    if (!book || loadedFullBooks[book.id]) return loadedFullBooks[book.id] || book.chapters;
    if (loadingBookId === book.id) return book.chapters;
    loadingBookId = book.id;
    if (!silent) render();
    try {
      const resp = await fetch(`data/classics/${book.id}.json`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const rawChs = (data && Array.isArray(data.chapters)) ? data.chapters : [];
      if (rawChs.length) {
        const merged = [];
        // Keep our curated Arabic-translated opening chapters first!
        const curatedCount = book.chapters.length;
        book.chapters.forEach((c) => merged.push(c));
        rawChs.slice(curatedCount).forEach((rc, i) => {
          merged.push({
            id: `${book.id}_full_${curatedCount + i + 1}`,
            part: book.title,
            num: curatedCount + i + 1,
            title: rc.title || `Chapter ${curatedCount + i + 1}`,
            titleAr: `الفصل ${curatedCount + i + 1} من ${book.titleAr}`,
            img: book.coverImg,
            imgCaption: `${book.title} — ${rc.title || ""}`,
            readMin: rc.readMin || 6,
            pages: rc.pages || 4,
            summaryAr: "فصل كامل محفوظ محلياً — كل كلمات C1 موضّحة تلقائياً، واضغط أي كلمة للنطق والترجمة أو «🌍 ترجم الفقرة»!",
            paragraphs: (rc.paragraphs || []).map((en) => ({ en, ar: "" })),
            quiz: []
          });
        });
        loadedFullBooks[book.id] = merged;
        if (!silent) toast(`📚 تم فتح كامل الكتاب «${book.titleAr}» (${merged.length} فصل جاهز أوفلاين!)`, "ok");
      }
    } catch (_) {}
    loadingBookId = "";
    render();
    return loadedFullBooks[book.id] || book.chapters;
  }

  function speak(text, onEnd, overrideRate) {
    const b = getBook();
    const isEn = !b || (b.lang || "en") === "en";
    const bcp = (isEn && window.QEN && typeof window.QEN.getAccent === "function")
      ? window.QEN.getAccent()
      : ((b && b.bcp) || "en-GB");
    const rate = typeof overrideRate === "number" ? overrideRate : (st.readRate || 0.96);
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(text, bcp, rate, { onEnd });
    } else if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = bcp;
      u.rate = rate;
      if (onEnd) u.onend = onEnd;
      window.speechSynthesis.speak(u);
    }
  }

  // #8 CROSS-BOOK VOCABULARY RADAR HELPERS
  function recordWordEncounter(low, book, chNum) {
    if (!low || STOP_WORDS_A1.has(low) || !book) return;
    if (!st.wordEncounters) st.wordEncounters = {};
    const list = st.wordEncounters[low] || [];
    if (!list.some((x) => x.bookId === book.id)) {
      list.push({ bookId: book.id, titleAr: book.titleAr || book.title, chNum: chNum || 1 });
      st.wordEncounters[low] = list.slice(-8);
    }
  }
  function getOtherBookEncounters(low, curBookId) {
    const list = (st.wordEncounters && st.wordEncounters[low]) || [];
    return list.filter((x) => x.bookId !== curBookId);
  }
  function indexChapterRadar(book, ch, c1Words) {
    if (!book || !ch || !c1Words || !c1Words.length) return;
    let changed = false;
    c1Words.forEach((w) => {
      const before = (st.wordEncounters && st.wordEncounters[w.low] || []).length;
      recordWordEncounter(w.low, book, ch.num || (st.chIdx + 1));
      if (((st.wordEncounters && st.wordEncounters[w.low]) || []).length > before) changed = true;
    });
    if (changed) save();
  }

  // #3 SENTENCE SPLITTER FOR KARAOKE SYNC
  function splitSentences(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const parts = raw.match(/[^.!?。！？]+[.!?。！？]+["”’»)]*|[^.!?。！？]+$/g);
    return (parts || [raw]).map((s) => s.trim()).filter(Boolean);
  }

  // #1 SENTENCE X-RAY LITERARY & GRAMMAR ANATOMY ENGINE (100% OFFLINE!)
  const C1_CONNECTORS = /\b(although|though|however|nevertheless|nonetheless|whereas|notwithstanding|despite|moreover|furthermore|consequently|therefore|indeed|yet|albeit|lest|insofar|meanwhile|otherwise|hence|thus|in spite of|on the contrary|even though|as though)\b/gi;
  const PHRASAL_VERBS = /\b(turn|give|take|put|bring|set|carry|break|hold|come|go|look|draw|make|keep|fall|stand|run|work|call|cut|pick|pass|step|burst|sink|slip|drift|cling|cast|bear|lay|pay|speak|wait|wake|weep|throw|catch|grow|send)(?:s|ed|ing|en|t|e)?\s+(away|off|out|up|down|in|on|back|aside|forth|over|through|into|about|upon|apart|behind)\b/gi;

  function renderSentenceXray(enText, book, th) {
    const sents = splitSentences(enText);
    const words = String(enText || "").trim().split(/\s+/).filter(Boolean);
    const avgLen = sents.length ? Math.round(words.length / sents.length) : words.length;
    const isEn = !book || (book.lang || "en") === "en";
    const connectors = isEn ? Array.from(new Set((enText.match(C1_CONNECTORS) || []).map((x) => x.toLowerCase()))) : [];
    const phrasals = isEn ? Array.from(new Set((enText.match(PHRASAL_VERBS) || []).map((x) => x.trim()))) : [];
    const gloss = isEn ? getC1Glossary() : {};
    const c1Found = [];
    const seen = new Set();
    if (isEn) {
      (enText.match(/[A-Za-zÀ-ÿ'-]{4,}/g) || []).forEach((raw) => {
        const low = raw.toLowerCase();
        if (!seen.has(low) && gloss[low]) { seen.add(low); c1Found.push({ w: raw, ar: gloss[low].ar, lvl: gloss[low].level }); }
      });
    }
    const patterns = [];
    if (isEn) {
      if (/\bhad\s+[a-z]+(?:ed|en|wn|ht|id|pt|nt|lt)\b/i.test(enText)) patterns.push({ tag: "Past Perfect (الماضي التام)", tip: "يستخدمه الكاتب لإظهار حدث سبق حدثاً آخر في السرد — سمة أساسية في كتابة C1." });
      if (/\b(?:was|were|been|being|is|are)\s+[a-z]+(?:ed|en|wn|ht|pt)\b/i.test(enText)) patterns.push({ tag: "Passive Voice (المبني للمجهول)", tip: "يركّز على الحدث والأثر بدل الفاعل — شائع جداً في الكتابة الأكاديمية والرسمية." });
      if (/\b(?:would|could|should|might)\s+have\b/i.test(enText)) patterns.push({ tag: "Modal Perfect (الاحتمال/الشرط المتقدم)", tip: "يعبّر عن استنتاج أو افتراض في الماضي — صيغة ذهبية لاختبار IELTS Writing." });
      if (/[“"«]/.test(enText)) patterns.push({ tag: "Direct Literary Dialogue (حوار سردي مباشر)", tip: "لاحظ كيف ينتقل الكاتب بين الحوار المباشر ووصف النبرة لإظهار المشاعر الضمنية." });
      if (avgLen >= 22) patterns.push({ tag: "Complex Periodic Sentence (جملة مركّبة طويلة)", tip: `متوسط طول الجملة ${avgLen} كلمة — درّب عينك على فصل الفكرة الرئيسية عن الجمل الاعتراضية.` });
    } else {
      patterns.push({ tag: `بنية الجملة (${sents.length} جُمل • ${words.length} كلمة)`, tip: "قسّم الفقرة إلى جُمل قصيرة، استمع لكل جملة على حدة بسرعة 0.75× ثم أعدها بسرعة 1.0×." });
    }
    if (!patterns.length) patterns.push({ tag: "Narrative Clarity (سرد مباشر متزن)", tip: "بنية سردية صافية — ركّز على إيقاع الربط بين الجُمل والنبرة الصوتية." });

    const colorized = isEn
      ? esc(enText)
          .replace(C1_CONNECTORS, '<mark class="qr-xr-conn">$&</mark>')
          .replace(PHRASAL_VERBS, '<mark class="qr-xr-phrasal">$&</mark>')
      : esc(enText);

    return `
      <div class="qr-xray-box" style="margin-top:12px;padding:13px 15px;border-radius:14px;background:${th.surface};border:1.5px solid ${th.accent};direction:rtl;text-align:right;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <strong style="font-size:0.84rem;color:${th.accent};">🔬 تشريح الفقرة اللغوي والنحوي (Sentence X-Ray)</strong>
          <div style="display:flex;gap:6px;align-items:center;font-size:0.7rem;color:${th.muted};">
            <span>${sents.length} جُمل</span> • <span>${words.length} كلمة</span> • <span>متوسط ${avgLen} كلمة/جملة</span>
            <button type="button" class="qr-btn" style="padding:2px 8px;font-size:0.7rem;" onclick="QREADER.toggleXray(-1)">✕</button>
          </div>
        </div>
        ${isEn ? `
          <div style="direction:ltr;text-align:left;font-family:'Source Serif 4',Georgia,serif;font-size:0.9rem;line-height:1.8;padding:9px 12px;border-radius:10px;background:${th.bg};border:1px solid ${th.border};margin-bottom:10px;">
            ${colorized}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:0.72rem;margin-bottom:9px;">
            <span class="qr-xr-legend"><i style="background:#38bdf8;"></i> أدوات الربط (${connectors.length}): ${connectors.length ? `<b dir="ltr">${esc(connectors.join(", "))}</b>` : "—"}</span>
            <span class="qr-xr-legend"><i style="background:#c084fc;"></i> أفعال مركّبة (${phrasals.length}): ${phrasals.length ? `<b dir="ltr">${esc(phrasals.join(", "))}</b>` : "—"}</span>
          </div>
        ` : ""}
        ${c1Found.length ? `
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px;">
            ${c1Found.map((x) => `<span style="font-size:0.72rem;padding:2px 8px;border-radius:8px;background:rgba(234,179,8,0.16);border:1px solid ${th.accent};"><b dir="ltr">${esc(x.w)}</b> (${esc(x.lvl)}): ${esc(x.ar.split("/")[0].trim())}</span>`).join("")}
          </div>
        ` : ""}
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${patterns.map((pt) => `<div style="font-size:0.75rem;line-height:1.55;padding:6px 10px;border-radius:9px;background:${th.bg};border-inline-start:3px solid #10b981;"><strong>🧬 ${esc(pt.tag)}:</strong> ${esc(pt.tip)}</div>`).join("")}
        </div>
      </div>
    `;
  }

  // #5 ACTIVE RECALL MICRO-CHECK BUILDER (Every 4 paragraphs!)
  function buildMicroRecall(book, ch, upToIdx) {
    if (!book || (book.lang || "en") !== "en") return null;
    const gloss = getC1Glossary();
    const allEntries = Object.entries(gloss);
    if (allEntries.length < 6) return null;
    const slice = (ch.paragraphs || []).slice(Math.max(0, upToIdx - 3), upToIdx + 1);
    let hit = null;
    for (let i = slice.length - 1; i >= 0 && !hit; i--) {
      const toks = String(slice[i].en || "").match(/[A-Za-zÀ-ÿ'-]{4,}/g) || [];
      for (const raw of toks) {
        const low = raw.toLowerCase();
        if (gloss[low] && st.wordStatus[low] !== "known") {
          hit = { word: raw, low, ar: gloss[low].ar.split("/")[0].trim(), level: gloss[low].level || "C1", ctx: slice[i].en };
          break;
        }
      }
    }
    if (!hit) return null;
    // Deterministic distractors based on word hash so options don't jump on re-render!
    const seed = hit.low.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const distractors = [];
    for (let step = 1; distractors.length < 2 && step < 40; step++) {
      const cand = allEntries[(seed * 7 + step * 19) % allEntries.length];
      const ar = cand[1].ar.split("/")[0].trim();
      if (cand[0] !== hit.low && ar !== hit.ar && !distractors.includes(ar)) distractors.push(ar);
    }
    const opts = [hit.ar, distractors[0] || "متردد ومرتبك", distractors[1] || "عظيم الشأن"];
    const correctIdx = seed % 3;
    if (correctIdx !== 0) {
      const tmp = opts[0]; opts[0] = opts[correctIdx]; opts[correctIdx] = tmp;
    }
    return { key: `${book.id}:${ch.id}:mc_${upToIdx}`, word: hit.word, low: hit.low, ar: hit.ar, level: hit.level, opts, ans: correctIdx };
  }

  // Extract ALL unique C1/C2 words found inside the active chapter!
  function extractChapterC1Words(ch) {
    const gloss = getC1Glossary();
    const seen = new Set();
    const found = [];
    (ch.paragraphs || []).forEach((p) => {
      const toks = String(p.en || "").match(/[A-Za-zÀ-ÿ'-]{4,}/g) || [];
      toks.forEach((raw) => {
        const low = raw.toLowerCase();
        if (!seen.has(low) && gloss[low]) {
          seen.add(low);
          found.push({ word: raw, low, ar: gloss[low].ar, level: gloss[low].level || "C1", note: gloss[low].note || "" });
        }
      });
    });
    return found;
  }

  function ensureReaderStyles() {
    if (document.getElementById("madarClassicReaderCss")) return;
    const s = document.createElement("style");
    s.id = "madarClassicReaderCss";
    s.textContent = `
      .qr-root { display:flex; flex-direction:column; gap:12px; }
      .qr-card { border-radius: 18px; padding: 18px; box-shadow: 0 10px 30px rgba(0,0,0,0.08); transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease; }
      .qr-btn {
        display:inline-flex; align-items:center; gap:5px; padding:7px 12px; border-radius:10px;
        font-size:0.79rem; font-weight:700; cursor:pointer; transition:all 0.16s ease;
        background: var(--qr-btn-bg, rgba(15,23,42,0.06)) !important;
        color: var(--qr-ink, #1f1a14) !important;
        border: 1px solid var(--qr-border, rgba(184,134,11,0.34)) !important;
      }
      .qr-btn:hover { filter: brightness(1.12); transform: translateY(-1px); }
      .qr-btn:disabled { opacity: 0.42; cursor: not-allowed; transform: none; }
      .qr-btn-active {
        display:inline-flex; align-items:center; gap:5px; padding:7px 13px; border-radius:10px;
        font-size:0.79rem; font-weight:800; cursor:pointer; transition:all 0.16s ease;
        background: var(--qr-accent, #B8860B) !important;
        color: #0b1120 !important;
        border: 1px solid var(--qr-accent, #B8860B) !important;
        box-shadow: 0 4px 14px rgba(0,0,0,0.2);
      }
      .qr-book-p, .qr-book-p .qr-word { font-family: var(--qr-font, 'Caveat', 'Source Serif 4', cursive) !important; font-weight: 500; }
      .qr-ar-book-p {
        font-family: var(--qr-ar-font, 'Amiri', Georgia, serif) !important;
        font-weight: 400 !important;
        line-height: 2.02 !important;
        letter-spacing: 0 !important;
        word-spacing: 0.03em;
        color: var(--qr-ink, #1f1a14);
      }
      .qr-ar-lead-mark {
        display: inline-block;
        color: var(--qr-accent, #B8860B);
        font-family: 'Amiri', serif !important;
        font-size: 1.45em;
        line-height: 1;
        margin-inline-end: 6px;
        vertical-align: -2px;
      }
      .qr-dropcap-p::first-letter {
        float: left;
        font-family: var(--qr-font, 'Caveat', 'Source Serif 4', cursive) !important;
        font-size: 3.1em;
        line-height: 0.82;
        padding: 3px 8px 0 0;
        margin: 0;
        font-weight: 700;
        color: var(--qr-accent, #B8860B);
      }
      .qr-word:hover { filter: brightness(1.08); text-decoration: underline; }
      .qr-c1-sup { font-family: 'IBM Plex Sans Arabic', sans-serif !important; }
      .qr-karaoke-sent { border-radius: 6px; transition: background 0.25s ease, box-shadow 0.25s ease; padding: 0 2px; }
      .qr-karaoke-sent-active { background: rgba(234, 179, 8, 0.28) !important; box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.45); }
      .qr-xr-conn { background: rgba(56, 189, 248, 0.24); color: inherit; padding: 1px 4px; border-radius: 5px; border-bottom: 1.5px solid #38bdf8; }
      .qr-xr-phrasal { background: rgba(192, 132, 252, 0.24); color: inherit; padding: 1px 4px; border-radius: 5px; border-bottom: 1.5px solid #c084fc; }
      .qr-xr-legend { display: inline-flex; align-items: center; gap: 5px; }
      .qr-xr-legend i { width: 9px; height: 9px; border-radius: 99px; display: inline-block; }
    `;
    document.head.appendChild(s);
  }

  function renderClickableWords(enText, useDropCap, th, paraIdx) {
    const b = getBook();
    const isZh = b && b.lang === "zh";
    const renderWordTokens = (segText) => {
      if (isZh) {
        return segText.split(/([，。！？；：、“”‘’（）\s]+)/).map((seg) => {
          if (!seg || /^[，。！？；：、“”‘’（）\s]+$/.test(seg)) return esc(seg);
          const chunks = seg.match(/.{1,2}/g) || [seg];
          return chunks.map((tok) => `<span class="qr-word" style="cursor:pointer;border-radius:4px;padding:0 1px;" onclick="QREADER.inspectWord('${esc(tok).replace(/'/g, "\\'")}', event)">${esc(tok)}</span>`).join("");
        }).join("");
      }
      const isEn = !b || b.lang === "en";
      const gloss = isEn ? getC1Glossary() : {};
      return segText.split(/(\s+)/).map((tok) => {
        if (/^\s+$/.test(tok)) return tok;
        const clean = tok.replace(/^[^A-Za-zÀ-ÿ\u0400-\u04FF'-]+|[^A-Za-zÀ-ÿ\u0400-\u04FF'-]+$/g, "");
        if (!clean || clean.length < 2) return esc(tok);
        const low = clean.toLowerCase();
        const isStop = STOP_WORDS_A1.has(low);
        const c1Hit = isEn && !isStop ? gloss[low] : null;
        const ws = isStop ? "" : (st.wordStatus[low] || "");
        let style = "cursor:pointer;border-radius:5px;padding:0 2px;transition:background 0.14s;";
        if (ws === "known") style += "background:rgba(16,185,129,0.2);";
        else if (ws === "learning") style += "background:rgba(234,179,8,0.3);border-bottom:1.5px solid #eab308;";
        else if (c1Hit) style += `background:${th.isDark ? "rgba(234,179,8,0.18)" : "rgba(217,119,6,0.13)"};border-bottom:1.5px solid ${th.accent};font-weight:600;`;

        const inlineGloss = (isEn && st.showC1Inline && c1Hit && ws !== "known")
          ? `<sup class="qr-c1-sup" style="font-size:0.62em;font-weight:700;color:${th.accent};margin-inline:3px;padding:1px 6px;border-radius:6px;background:${th.isDark ? "rgba(234,179,8,0.2)" : "rgba(184,134,11,0.14)"};white-space:nowrap;vertical-align:super;">${esc(c1Hit.ar.split("/")[0].trim())} · ${esc(c1Hit.level)}</sup>`
          : "";

        return `<span class="qr-word" style="${style}" onclick="QREADER.inspectWord('${esc(clean).replace(/'/g, "\\'")}', event)">${esc(tok)}</span>${inlineGloss}`;
      }).join("");
    };

    // #3 Live Karaoke Sentence Wrap when read-along is active on this paragraph!
    if (typeof paraIdx === "number" && readAlongActive && activeParaIdx === paraIdx) {
      const sents = splitSentences(enText);
      if (sents.length > 1) {
        return sents.map((sent, si) => `<span class="qr-karaoke-sent ${si === activeSentIdx ? "qr-karaoke-sent-active" : ""}">${renderWordTokens(sent)}</span>`).join(" ");
      }
    }
    return renderWordTokens(enText);
  }

  // Anchored floating popover RIGHT NEXT TO THE CLICKED WORD (never far away at top of page!)
  let popoverAnchorRect = null;
  function closeWordPopover() {
    selectedWord = null;
    const pop = document.getElementById("qrFloatingWordPop");
    if (pop) pop.remove();
  }
  function renderWordPopover() {
    let pop = document.getElementById("qrFloatingWordPop");
    if (!selectedWord) { if (pop) pop.remove(); return; }
    const th = getTheme();
    const b = getBook();
    const effFont = getEffectiveFont(b);
    const btnBg = th.isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.06)";
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "qrFloatingWordPop";
      document.body.appendChild(pop);
    }
    const w = Math.min(340, window.innerWidth - 24);
    let top = 120, left = Math.max(12, (window.innerWidth - w) / 2);
    if (popoverAnchorRect) {
      left = Math.max(12, Math.min(window.innerWidth - w - 12, popoverAnchorRect.left + popoverAnchorRect.width / 2 - w / 2));
      const spaceBelow = window.innerHeight - popoverAnchorRect.bottom;
      top = spaceBelow >= 175 ? (popoverAnchorRect.bottom + 8) : Math.max(12, popoverAnchorRect.top - 165);
    }
    const radarHits = getOtherBookEncounters(String(selectedWord.word || "").toLowerCase(), b && b.id);
    pop.style.cssText = `position:fixed;z-index:99999;top:${Math.round(top)}px;left:${Math.round(left)}px;width:${w}px;background:${th.surface};color:${th.ink};border:2px solid ${th.accent};border-radius:15px;padding:12px 14px;box-shadow:0 16px 44px rgba(0,0,0,0.38);--qr-ink:${th.ink};--qr-accent:${th.accent};--qr-border:${th.border};--qr-btn-bg:${btnBg};direction:rtl;`;
    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <div style="display:flex;align-items:center;gap:6px;min-width:0;">
          <strong style="font-size:1.12rem;direction:ltr;font-family:${effFont.css};">${esc(selectedWord.word)}</strong>
          <span class="mini-pill" style="background:${th.accent};color:#09111f;font-weight:900;font-size:0.68rem;">${esc(selectedWord.level)}</span>
        </div>
        <button type="button" class="qr-btn" style="padding:2px 8px;" onclick="QREADER.clearWord()">✕</button>
      </div>
      <div style="font-size:0.95rem;font-weight:800;color:${th.accent};margin-bottom:3px;">${esc(selectedWord.ar)}</div>
      <div style="font-size:0.74rem;color:${th.muted};line-height:1.5;margin-bottom:${radarHits.length ? "7px" : "10px"};">${esc(selectedWord.note)}</div>
      ${radarHits.length ? `
        <div style="font-size:0.71rem;font-weight:700;padding:5px 8px;border-radius:9px;background:rgba(234,179,8,0.16);border:1px solid ${th.accent};margin-bottom:9px;line-height:1.45;">
          📡 <strong>رادار الروايات:</strong> قابلت هذه الكلمة سابقاً في ${radarHits.slice(0, 3).map((x) => `«${esc(x.titleAr)}» (فصل ${x.chNum})`).join(" و ")}!
        </div>
      ` : ""}
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        <button type="button" class="qr-btn-active" style="padding:5px 9px;font-size:0.74rem;" onclick="QREADER.speakWord('${esc(selectedWord.word).replace(/'/g, "\\'")}')">🔊 نطق</button>
        <button type="button" class="qr-btn" style="padding:5px 9px;font-size:0.74rem;" onclick="QREADER.speakWordSlow('${esc(selectedWord.word).replace(/'/g, "\\'")}')" title="نطق بطيء 0.6× لتفكيك المخارج">🐢 0.6×</button>
        <button type="button" class="qr-btn" style="padding:5px 9px;font-size:0.74rem;" onclick="window.openYouglishModal && window.openYouglishModal('${esc((b && b.lang) || "en")}','${esc(selectedWord.word).replace(/'/g, "\\'")}')" title="شاهد الكلمة في فيديوهات حقيقية على YouGlish">🎬 فيديو</button>
        <button type="button" class="qr-btn" style="padding:5px 9px;font-size:0.74rem;" onclick="QREADER.saveWord('${esc(selectedWord.word).replace(/'/g, "\\'")}','${esc(selectedWord.ar).replace(/'/g, "\\'")}')">⭐ SRS</button>
        <button type="button" class="qr-btn" style="padding:5px 9px;font-size:0.74rem;" onclick="QREADER.markKnown('${esc(selectedWord.word).replace(/'/g, "\\'")}')">✅ أتقنتها</button>
      </div>
    `;
  }

  document.addEventListener("click", (ev) => {
    const pop = document.getElementById("qrFloatingWordPop");
    if (pop && !pop.contains(ev.target) && !(ev.target && ev.target.closest && ev.target.closest(".qr-word"))) {
      closeWordPopover();
    }
    const spPop = document.getElementById("qrSpeedPopover");
    if (spPop && !spPop.contains(ev.target) && !(ev.target && ev.target.closest && ev.target.closest("[data-madar-speed-trigger]"))) {
      closeSpeedPopover();
    }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      closeWordPopover();
      closeSpeedPopover();
    }
  });

  // Progressive Global Learning Speed Popover (0.1x -> 2.0x)
  const SPEED_PRESETS = [
    { val: 0.1,  label: "0.1×",  tag: "فونيمات",   rec: false },
    { val: 0.25, label: "0.25×", tag: "مقاطع",     rec: false },
    { val: 0.5,  label: "0.5×",  tag: "مبتدئ A1",  rec: true },
    { val: 0.75, label: "0.75×", tag: "توصية A2-B1", rec: true },
    { val: 0.85, label: "0.85×", tag: "LingQ B2",  rec: true },
    { val: 1.0,  label: "1.0×",  tag: "أصلي C1",   rec: true },
    { val: 1.25, label: "1.25×", tag: "طلاقة C2",  rec: false },
    { val: 1.5,  label: "1.5×",  tag: "مراجعة",    rec: false },
    { val: 1.75, label: "1.75×", tag: "سريع+",     rec: false },
    { val: 2.0,  label: "2.0×",  tag: "أقصى",      rec: false }
  ];

  function formatRate(r) {
    const n = Math.max(0.1, Math.min(2.0, Number(r) || 1.0));
    return Number(n.toFixed(2)).toString();
  }

  function speedGuidanceAr(r) {
    if (r <= 0.25) return { icon: "🔬", badge: "تفكيك مخارج الحروف والفونيمات (مبتدئ مطلق)", color: "#38bdf8" };
    if (r <= 0.55) return { icon: "🌱", badge: "سرعة مبتدئ A1 — وضوح تام لكل مقطع لفظي", color: "#34d399" };
    if (r <= 0.78) return { icon: "⭐", badge: "توصية عالمية A2–B1 (BBC / Audible / Duolingo)", color: "#f59e0b" };
    if (r <= 0.92) return { icon: "🎯", badge: "توصية LingQ و Glossika للانتقال السلس إلى B2", color: "#fbbf24" };
    if (r <= 1.08) return { icon: "🎙️", badge: "السرعة الطبيعية للناطق الأصلي (المعيار C1)", color: "#10b981" };
    if (r <= 1.38) return { icon: "🚀", badge: "تحدّي سرعة الاستيعاب والطلاقة (C1–C2)", color: "#a78bfa" };
    return { icon: "⚡", badge: "مراجعة سريعة متقدمة (Pro Speed Review)", color: "#f472b6" };
  }

  let speedPopoverCtx = null;

  function closeSpeedPopover() {
    speedPopoverCtx = null;
    const el = document.getElementById("qrSpeedPopover");
    if (el) el.remove();
  }

  function applySpeedFromPopover(val) {
    const clamped = Math.max(0.1, Math.min(2.0, Math.round(Number(val) * 20) / 20));
    st.readRate = clamped;
    save();
    if (speedPopoverCtx && typeof speedPopoverCtx.onChange === "function") {
      speedPopoverCtx.onChange(clamped);
    } else if (window.QL && typeof window.QL.setSpeedSilent === "function") {
      window.QL.setSpeedSilent(clamped);
    }
    const trig = document.getElementById("qrSpeedTriggerBtn");
    if (trig) trig.innerHTML = `⏱️ ${formatRate(clamped)}× ▾`;
    renderSpeedPopoverContents(clamped);
  }

  function renderSpeedPopoverContents(rate) {
    const pop = document.getElementById("qrSpeedPopover");
    if (!pop) return;
    const th = getTheme();
    const g = speedGuidanceAr(rate);
    const pct = Math.round(((rate - 0.1) / 1.9) * 100);
    const btnBg = th.isDark ? "rgba(255,255,255,0.09)" : "rgba(15,23,42,0.06)";
    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <div style="display:flex;align-items:center;gap:7px;">
          <span style="font-size:1rem;">⏱️</span>
          <strong style="font-size:0.86rem;">سرعة النطق التدريجية للتعلم</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="font-weight:900;font-size:0.95rem;color:${th.accent};direction:ltr;">${formatRate(rate)}×</span>
          <button type="button" class="qr-btn" style="padding:2px 7px;font-size:0.72rem;" onclick="QREADER.closeSpeedBar()">✕</button>
        </div>
      </div>

      <div style="font-size:0.73rem;font-weight:700;padding:6px 10px;border-radius:10px;background:${th.isDark ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.05)"};border-inline-start:3px solid ${g.color};margin-bottom:10px;line-height:1.45;">
        ${g.icon} ${esc(g.badge)}
      </div>

      <div style="display:flex;align-items:center;gap:8px;direction:ltr;margin-bottom:6px;">
        <button type="button" class="qr-btn" style="padding:3px 9px;font-weight:900;" onclick="QREADER.stepSpeed(-0.05)" title="أبطأ 0.05×">−</button>
        <input type="range" class="madar-speed-slider" min="0.1" max="2.0" step="0.05" value="${rate}"
          style="background:linear-gradient(90deg, ${th.accent} ${pct}%, rgba(148,163,184,0.28) ${pct}%);"
          oninput="QREADER.setSpeedLive(this.value)" />
        <button type="button" class="qr-btn" style="padding:3px 9px;font-weight:900;" onclick="QREADER.stepSpeed(0.05)" title="أسرع 0.05×">+</button>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.66rem;color:${th.muted};direction:ltr;margin-bottom:10px;padding:0 34px;">
        <span>0.1× بطيء جداً</span>
        <span>0.75× توصية</span>
        <span>1.0× أصلي</span>
        <span>2.0× أقصى</span>
      </div>

      <div style="font-size:0.7rem;color:${th.muted};font-weight:700;margin-bottom:6px;">السرعات التدريجية الموصى بها عالمياً (اضغط للاختيار):</div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;direction:ltr;">
        ${SPEED_PRESETS.map((p) => {
          const isAct = Math.abs(rate - p.val) < 0.026;
          return `
            <button type="button" onclick="QREADER.setSpeedLive(${p.val})"
              style="padding:5px 3px;border-radius:9px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;transition:all 0.14s;background:${isAct ? th.accent : btnBg};color:${isAct ? "#09111f" : th.ink};border:1.5px solid ${isAct ? th.accent : (p.rec ? "rgba(234,179,8,0.45)" : th.border)};">
              <strong style="font-size:0.74rem;line-height:1.15;">${p.label}</strong>
              <span style="font-size:0.57rem;opacity:${isAct ? "0.95" : "0.78"};font-family:'IBM Plex Sans Arabic',sans-serif;white-space:nowrap;">${p.tag}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function openSpeedPopoverFor(anchorEl, initialRate, onChange) {
    const existing = document.getElementById("qrSpeedPopover");
    if (existing && speedPopoverCtx && speedPopoverCtx.anchor === anchorEl) {
      closeSpeedPopover();
      return;
    }
    closeSpeedPopover();
    const rate = Math.max(0.1, Math.min(2.0, Number(initialRate != null ? initialRate : st.readRate) || 1.0));
    speedPopoverCtx = { anchor: anchorEl, onChange };
    const th = getTheme();
    const btnBg = th.isDark ? "rgba(255,255,255,0.09)" : "rgba(15,23,42,0.06)";
    const pop = document.createElement("div");
    pop.id = "qrSpeedPopover";
    const w = Math.min(368, window.innerWidth - 20);
    const rect = anchorEl && anchorEl.getBoundingClientRect ? anchorEl.getBoundingClientRect() : null;
    let left = Math.max(10, (window.innerWidth - w) / 2);
    let top = 120;
    if (rect) {
      left = Math.max(10, Math.min(window.innerWidth - w - 10, rect.left + rect.width / 2 - w / 2));
      const popH = 268;
      const spaceBelow = window.innerHeight - rect.bottom;
      top = spaceBelow >= popH + 12 ? (rect.bottom + 8) : Math.max(10, rect.top - popH - 10);
    }
    pop.style.cssText = `position:fixed;z-index:100001;top:${Math.round(top)}px;left:${Math.round(left)}px;width:${w}px;background:${th.surface};color:${th.ink};border:2px solid ${th.accent};border-radius:16px;padding:13px 14px;box-shadow:0 20px 54px rgba(0,0,0,0.42);--qr-ink:${th.ink};--qr-accent:${th.accent};--qr-border:${th.border};--qr-btn-bg:${btnBg};direction:rtl;`;
    document.body.appendChild(pop);
    renderSpeedPopoverContents(rate);
  }

  async function inspectWord(rawWord, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    const clean = String(rawWord || "").trim();
    if (!clean) return;
    const anchor = ev && (ev.currentTarget || ev.target);
    popoverAnchorRect = (anchor && anchor.getBoundingClientRect) ? anchor.getBoundingClientRect() : null;
    const b = getBook();
    const langInfo = getLangInfo(b.lang || "en");
    const low = clean.toLowerCase();
    const isStop = STOP_WORDS_A1.has(low);
    const hit = (b.lang === "en") ? getC1Glossary()[low] : null;
    selectedWord = hit
      ? { word: clean, ar: hit.ar, level: hit.level, note: hit.note, loading: false }
      : { word: clean, ar: "⏳ جاري الترجمة الفورية...", level: isStop ? "A1 شائعة" : langInfo.code.toUpperCase(), note: `${langInfo.flag} ${langInfo.ar}`, loading: true };
    // #2 Stop-Word Guard: NEVER stain ultra-common A1 words (like 'and', 'the') in yellow!
    if (!isStop) {
      if (!st.wordStatus[low]) { st.wordStatus[low] = "learning"; }
      const ch = getChapters(b)[st.chIdx];
      recordWordEncounter(low, b, (ch && ch.num) || (st.chIdx + 1));
      save();
      if (anchor && anchor.style) {
        anchor.style.background = "rgba(234,179,8,0.34)";
        anchor.style.borderBottom = "1.5px solid #eab308";
      }
    }
    renderWordPopover();
    speak(clean);
    if (!hit) {
      try {
        const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${encodeURIComponent(langInfo.mt)}|ar`).then((x) => x.json());
        const tr = r && r.responseData && r.responseData.translatedText;
        if (selectedWord && selectedWord.word.toLowerCase() === low) {
          selectedWord.ar = tr || "لم تتوفر ترجمة — اضغط 🔊 للنطق";
          selectedWord.loading = false;
          renderWordPopover();
        }
      } catch (_) {
        if (selectedWord && selectedWord.word.toLowerCase() === low) {
          selectedWord.ar = "اضغط 🔊 للنطق أو ⭐ للحفظ في SRS";
          selectedWord.loading = false;
          renderWordPopover();
        }
      }
    }
  }

  function saveWordToSrs(word, meaning) {
    try {
      const prev = JSON.parse(localStorage.getItem(SRS_KEY) || "[]");
      if (!prev.some((x) => String(x.front || "").toLowerCase() === String(word).toLowerCase())) {
        prev.unshift({ id: "gob_" + Date.now(), front: word, back: meaning, lang: "en-C1", addedAt: Date.now() });
        localStorage.setItem(SRS_KEY, JSON.stringify(prev.slice(0, 2000)));
      }
      st.wordStatus[String(word).toLowerCase()] = "learning";
      save();
      toast(`⭐ تم حفظ «${word}» في بطاقات SRS / Anki!`, "ok");
      render();
    } catch (_) {}
  }

  function saveAllChapterC1ToSrs() {
    const ch = getChapters(getBook())[st.chIdx];
    const words = extractChapterC1Words(ch);
    if (!words.length) return toast("لا توجد كلمات C1 إضافية في هذا الفصل.", "warn");
    try {
      const prev = JSON.parse(localStorage.getItem(SRS_KEY) || "[]");
      const existing = new Set(prev.map((x) => String(x.front || "").toLowerCase()));
      let added = 0;
      words.forEach((w) => {
        if (!existing.has(w.low)) {
          prev.unshift({ id: "gob_" + Date.now() + "_" + added, front: w.word, back: `${w.ar} (${w.level})`, lang: "en-C1", addedAt: Date.now() });
          added++;
        }
        st.wordStatus[w.low] = st.wordStatus[w.low] || "learning";
      });
      localStorage.setItem(SRS_KEY, JSON.stringify(prev.slice(0, 2500)));
      save();
      toast(`⭐ تم حفظ ${added} كلمة C1 جديدة من هذا الفصل إلى بطاقات SRS!`, "ok");
      render();
    } catch (_) {}
  }

  function toggleHighlight(pIdx, color) {
    const book = getBook();
    const ch = getChapters(book)[st.chIdx];
    const p = ch && ch.paragraphs[pIdx];
    if (!p) return;
    const k = `${book.id}:${ch.id}:${pIdx}`;
    if (st.highlights[k] && st.highlights[k].color === color) {
      delete st.highlights[k];
      toast("تم إزالة التظليل.", "ok");
    } else {
      st.highlights[k] = { color, text: p.en.slice(0, 220), ar: (p.ar || "").slice(0, 180), bookTitle: book.title, chTitle: ch.title, bookId: book.id, chIdx: st.chIdx };
      toast("🖍️ تم حفظ الاقتباس في مفضلة التظليلات!", "ok");
    }
    save();
    render();
  }

  async function translateParagraphLive(pIdx) {
    const b = getBook();
    const langInfo = getLangInfo(b.lang || "en");
    const ch = getChapters(b)[st.chIdx];
    const p = ch && ch.paragraphs && ch.paragraphs[pIdx];
    if (!p || p.ar) return;
    translatingParaIdx = pIdx;
    render();
    try {
      const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(p.en.slice(0, 480))}&langpair=${encodeURIComponent(langInfo.mt)}|ar`).then((x) => x.json());
      p.ar = (r && r.responseData && r.responseData.translatedText) || "تعذّرت الترجمة اللحظية لهذه الفقرة.";
    } catch (_) {
      p.ar = "تعذّرت الترجمة اللحظية (تحقق من الاتصال).";
    } finally {
      translatingParaIdx = -1;
      render();
    }
  }

  // #3 LIVE SENTENCE-BY-SENTENCE KARAOKE SYNC READ-ALONG
  function startReadAlong(startIdx, overrideRate) {
    const ch = getChapters(getBook())[st.chIdx];
    if (!ch || !ch.paragraphs || !ch.paragraphs.length) return;
    readAlongToken++;
    const myToken = readAlongToken;
    readAlongActive = true;
    activeParaIdx = typeof startIdx === "number" ? startIdx : 0;
    activeSentIdx = 0;
    cinemaIdx = activeParaIdx;
    render();

    const playNextSentence = () => {
      if (!readAlongActive || myToken !== readAlongToken) return;
      const cur = ch.paragraphs[activeParaIdx];
      if (!cur) {
        readAlongActive = false;
        activeParaIdx = -1;
        activeSentIdx = -1;
        render();
        toast("✅ انتهت القراءة الصوتية للفصل!", "ok");
        return;
      }
      const sents = splitSentences(cur.en);
      if (activeSentIdx >= sents.length) {
        activeParaIdx++;
        activeSentIdx = 0;
        setTimeout(playNextSentence, 260);
        return;
      }
      cinemaIdx = activeParaIdx;
      render();
      const pEl = document.getElementById(`qrPara_${activeParaIdx}`);
      if (pEl && activeSentIdx === 0) pEl.scrollIntoView({ behavior: "smooth", block: "center" });
      speak(sents[activeSentIdx], () => {
        if (!readAlongActive || myToken !== readAlongToken) return;
        activeSentIdx++;
        setTimeout(playNextSentence, 180);
      }, overrideRate);
    };
    playNextSentence();
  }

  function stopReadAlong() {
    readAlongToken++;
    readAlongActive = false;
    activeParaIdx = -1;
    activeSentIdx = -1;
    if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech();
    else if (window.speechSynthesis) window.speechSynthesis.cancel();
    render();
  }

  // #4 PURE FULLSCREEN BOOK MODE
  function togglePureBook(force) {
    pureBookMode = typeof force === "boolean" ? force : !pureBookMode;
    document.documentElement.classList.toggle("madar-pure-book-mode", pureBookMode);
    let bar = document.getElementById("qrPureBookExitBar");
    if (pureBookMode) {
      if (!bar) {
        bar = document.createElement("button");
        bar.id = "qrPureBookExitBar";
        bar.type = "button";
        bar.className = "qr-pure-exit-pill";
        bar.textContent = "✕ خروج من وضع الكتاب النقي (Esc)";
        bar.onclick = () => togglePureBook(false);
        document.body.appendChild(bar);
      }
      toast("📖 وضع الكتاب النقي مفعّل — اضغط F أو Esc للعودة (A لإخفاء/إظهار العربية، [ و ] للسرعة)", "ok");
    } else if (bar) {
      bar.remove();
    }
    render();
  }

  // #7 GLOBAL KEYBOARD POWER SHORTCUTS (Mac & iPad Keyboard — smart input guarded!)
  document.addEventListener("keydown", (ev) => {
    const tag = (ev.target && ev.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || (ev.target && ev.target.isContentEditable)) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;

    const readerVisible = Boolean(document.querySelector(".qr-root") && document.querySelector(".qr-root").offsetParent !== null);
    if (ev.key === "Escape" && pureBookMode) {
      togglePureBook(false);
      return;
    }
    if (ev.key === " " && (readerVisible || ev.shiftKey || (window.QuinqueAudio && window.QuinqueAudio.isPlaying && window.QuinqueAudio.isPlaying()))) {
      ev.preventDefault();
      if (window.QL && typeof window.QL.togglePlayCapsule === "function") window.QL.togglePlayCapsule();
      return;
    }
    if (ev.key === "[" || ev.key === "ج") {
      applySpeedFromPopover((Number(st.readRate) || 1.0) - 0.05);
      toast(`⏱️ السرعة: ${formatRate(st.readRate)}×`, "info");
      return;
    }
    if (ev.key === "]" || ev.key === "د") {
      applySpeedFromPopover((Number(st.readRate) || 1.0) + 0.05);
      toast(`⏱️ السرعة: ${formatRate(st.readRate)}×`, "info");
      return;
    }
    if (!readerVisible) return;
    if (ev.key === "a" || ev.key === "A" || ev.key === "ش") {
      st.showAr = !st.showAr; save(); render();
      toast(st.showAr ? "🌍 إظهار الترجمة العربية" : "🌍 إخفاء الترجمة العربية (تحدّي C1!)", "info");
    } else if (ev.key === "f" || ev.key === "F" || ev.key === "ب") {
      togglePureBook();
    } else if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
      const ch = getChapters(getBook())[st.chIdx];
      if (!ch || !ch.paragraphs) return;
      const delta = ev.key === "ArrowRight" ? 1 : -1;
      const next = Math.max(0, Math.min(ch.paragraphs.length - 1, (activeParaIdx < 0 ? 0 : activeParaIdx) + delta));
      activeParaIdx = next;
      cinemaIdx = next;
      render();
      const el = document.getElementById(`qrPara_${next}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (ev.key === "?") {
      toast("⌨️ اختصارات مَدار: Space تشغيل/إيقاف • A الترجمة • [ / ] السرعة • F وضع الكتاب • ←/→ الفقرات", "ok");
    }
  });

  function renderFiligree(color) {
    return `<div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0;opacity:0.78;color:${color};" aria-hidden="true">
      <span style="height:1px;width:54px;background:linear-gradient(90deg,transparent,${color});"></span>
      <span style="font-size:0.95rem;letter-spacing:0.25em;">✦ ❖ ✦</span>
      <span style="height:1px;width:54px;background:linear-gradient(270deg,transparent,${color});"></span>
    </div>`;
  }

  function renderDrawerPanel(book, chapters, ch, c1Words, th) {
    if (!drawerMode) return "";
    if (drawerMode === "shelf") {
      const scopedBooks = getScopedBooks();
      const scopedLangs = getScopedLangs();
      const langScoped = activeScope === "en"
        ? scopedBooks
        : scopedBooks.filter((b) => st.langFilter === "all" || (b.lang || "en") === st.langFilter);
      const filtered = langScoped.filter((b) => st.diffFilter === "all" || b.cefr === st.diffFilter);
      const totalChAll = scopedBooks.reduce((acc, b) => acc + b.totalChaptersHint, 0);
      return `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:4px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <strong style="font-size:1rem;">📊 ${activeScope === "en" ? `فهرس الروايات الإنجليزية (${scopedBooks.length} رواية • ${totalChAll} فصل)` : `فهرس كلاسيكيات اللغات الخمس (${scopedBooks.length} روايات • ${totalChAll} فصل)`} — حسب الصعوبة</strong>
              <div style="font-size:0.76rem;color:${th.muted};">مرتّبة من الأسهل <strong>(B1)</strong> إلى الأعلى <strong>(C2)</strong> — كل رواية تفتح بثيمها المخصص وصوت لغتها الأصلي!</div>
            </div>
            <button type="button" class="qr-btn" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>

          ${scopedLangs.length > 1 ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="${st.langFilter === "all" ? "qr-btn-active" : "qr-btn"}" onclick="QREADER.setLangFilter('all')">🌍 كل اللغات الخمس (${scopedBooks.length})</button>
              ${scopedLangs.map((l) => {
                const cnt = scopedBooks.filter((b) => (b.lang || "en") === l.code).length;
                return `<button type="button" class="${st.langFilter === l.code ? "qr-btn-active" : "qr-btn"}" onclick="QREADER.setLangFilter('${l.code}')">${l.flag} ${l.ar} (${cnt})</button>`;
              }).join("")}
            </div>
          ` : ""}

          <!-- DIFFICULTY FILTER PILLS -->
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            ${[
              ["all", `الكل (${langScoped.length})`],
              ["B1", "🟢 B1 تمهيدي"],
              ["B2", "🔵 B2 متوسط عالٍ"],
              ["C1", "🟠 C1 متقدم"],
              ["C2", "🟣 C2 قمة الأدب"]
            ].map(([k, lbl]) => `<button type="button" class="${st.diffFilter === k ? "qr-btn-active" : "qr-btn"}" onclick="QREADER.setDiffFilter('${k}')">${lbl}</button>`).join("")}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(245px,1fr));gap:12px;">
            ${filtered.map((b) => {
              const bTheme = THEMES[b.defaultTheme] || THEMES.parchment;
              const bLang = getLangInfo(b.lang || "en");
              const diffColor = b.cefr === "B1" ? "#10b981" : (b.cefr === "B2" ? "#3b82f6" : (b.cefr === "C1" ? "#f59e0b" : "#a855f7"));
              return `
                <div onclick="QREADER.selectBook('${b.id}')" style="cursor:pointer;border-radius:15px;overflow:hidden;background:${th.bg};border:2px solid ${b.id === book.id ? th.accent : th.border};display:flex;flex-direction:column;">
                  <div style="height:126px;overflow:hidden;position:relative;">
                    <img src="${esc(b.coverImg)}" alt="${esc(b.title)}" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy" />
                    <span style="position:absolute;top:8px;left:8px;background:${diffColor};color:#fff;padding:3px 9px;border-radius:99px;font-size:0.7rem;font-weight:900;box-shadow:0 2px 8px rgba(0,0,0,0.35);">${bLang.flag} ${b.cefr} (${b.diffScore}/10)</span>
                    <span style="position:absolute;top:8px;right:8px;background:rgba(10,15,28,0.84);color:#fef08a;padding:3px 8px;border-radius:99px;font-size:0.68rem;font-weight:800;">📚 ${b.totalChaptersHint} فصل</span>
                    <span style="position:absolute;bottom:8px;left:8px;background:${bTheme.bg};color:${bTheme.ink};border:1.5px solid ${bTheme.accent};padding:2px 8px;border-radius:99px;font-size:0.68rem;font-weight:800;">🎨 ${esc(bTheme.name)}</span>
                  </div>
                  <div style="padding:11px 12px;flex:1;display:flex;flex-direction:column;gap:4px;">
                    <div style="font-weight:900;font-size:0.92rem;direction:ltr;text-align:left;">${esc(b.title)}</div>
                    <div style="font-size:0.82rem;color:${th.accent};font-weight:800;">${esc(b.titleAr)} — ${esc(b.authorAr)}</div>
                    <div style="height:5px;border-radius:99px;background:rgba(148,163,184,0.22);overflow:hidden;margin:3px 0;">
                      <div style="height:100%;width:${b.diffScore * 10}%;background:${diffColor};"></div>
                    </div>
                    <div style="font-size:0.74rem;color:${th.muted};line-height:1.55;">${esc(b.whyAr)}</div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }
    if (drawerMode === "c1list") {
      return `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.accent};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <strong style="font-size:0.98rem;">✨ جميع كلمات C1/C2 المستخرَجة من هذا الفصل (${c1Words.length} كلمة)</strong>
              <div style="font-size:0.76rem;color:${th.muted};">مُدمجة مع بنك Oxford 5000 C1 + المعجم الأدبي الكلاسيكي — اضغط 🔊 للنطق أو احفظها كلها في SRS!</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="qr-btn-active" onclick="QREADER.saveAllC1()">⭐ احفظ الكل في SRS (${c1Words.length})</button>
              <button type="button" class="qr-btn" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
            </div>
          </div>
          ${c1Words.length ? `
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;max-height:330px;overflow-y:auto;">
              ${c1Words.map((w) => `
                <div style="padding:10px 12px;border-radius:12px;background:${th.bg};border:1px solid ${th.border};display:flex;flex-direction:column;gap:4px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="font-family:${getFont().css};font-size:0.96rem;direction:ltr;">${esc(w.word)}</strong>
                    <span class="mini-pill" style="background:${th.accent};color:#09111f;font-weight:900;font-size:0.68rem;">${esc(w.level)}</span>
                  </div>
                  <div style="font-size:0.84rem;font-weight:700;color:${th.accent};">${esc(w.ar)}</div>
                  <div style="font-size:0.72rem;color:${th.muted};direction:ltr;text-align:left;">${esc(w.note)}</div>
                  <div style="display:flex;gap:5px;margin-top:4px;">
                    <button type="button" class="qr-btn" style="font-size:0.72rem;" onclick="QREADER.speakWord('${esc(w.word).replace(/'/g, "\\'")}')">🔊 نطق</button>
                    <button type="button" class="qr-btn" style="font-size:0.72rem;" onclick="QREADER.saveWord('${esc(w.word).replace(/'/g, "\\'")}','${esc(w.ar).replace(/'/g, "\\'")}')">⭐ SRS</button>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `<div style="font-size:0.84rem;color:${th.muted};">لم تُرصد كلمات من القائمة في هذا الفصل القصير — اضغط على أي كلمة داخل النص للترجمة الفورية!</div>`}
        </div>
      `;
    }
    if (drawerMode === "design") {
      return `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.96rem;">🎨 استوديو الثيمات والخطوط وتخطيط الكتاب</strong>
            <button type="button" class="qr-btn" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          <div style="margin-bottom:12px;">
            <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">1) اختر ثيم الكتاب (أو اتركه يتغيّر تلقائياً حسب ثيم كل رواية!):</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;">
              ${Object.values(THEMES).map((t) => `
                <button type="button" onclick="QREADER.setTheme('${t.id}')" style="display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:12px;cursor:pointer;background:${t.bg};color:${t.ink};border:2px solid ${st.theme === t.id ? t.accent : t.border};font-weight:700;font-size:0.8rem;">
                  <span style="width:16px;height:16px;border-radius:99px;background:${t.accent};border:2px solid ${t.ink};flex:0 0 auto;"></span>
                  <span>${esc(t.name)}</span>
                </button>
              `).join("")}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
            <div>
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">2) تخطيط الصفحة:</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="${st.layout === "single" ? "navy" : "mini"}" onclick="QREADER.setLayout('single')">📖 صفحة كتاب</button>
                <button type="button" class="${st.layout === "spread" ? "navy" : "mini"}" onclick="QREADER.setLayout('spread')">📑 صفحتان EN|AR</button>
                <button type="button" class="${st.layout === "cinema" ? "navy" : "mini"}" onclick="QREADER.setLayout('cinema')">🎬 سينما صوتية</button>
              </div>
            </div>
            <div>
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">3) الخط الأدبي (إنجليزي + عربي):</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                ${Object.values(FONTS).map((f) => `<button type="button" class="${st.font === f.id ? "qr-btn-active" : "qr-btn"}" style="font-family:${f.css};" onclick="QREADER.setFont('${f.id}')">${esc(f.label.split(" ")[0])}</button>`).join("")}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${Object.values(AR_FONTS).map((af) => `<button type="button" class="${(st.arFont || "ruqaa") === af.id ? "qr-btn-active" : "qr-btn"}" style="font-family:${af.css};" onclick="QREADER.setArFont('${af.id}')">${esc(af.label)}</button>`).join("")}
              </div>
            </div>
            <div>
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">4) الحجم والتباعد:</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="qr-btn" onclick="QREADER.stepFont(-0.08)">A-</button>
                <span style="font-size:0.78rem;font-weight:700;">${Math.round(st.fontSize * 100)}%</span>
                <button type="button" class="qr-btn" onclick="QREADER.stepFont(0.08)">A+</button>
                <button type="button" class="qr-btn" onclick="QREADER.cycleLineHeight()">↕ ${st.lineHeight}</button>
                <button type="button" class="qr-btn" onclick="QREADER.cycleWidth()">↔ ${st.pageWidth}px</button>
                <button type="button" class="qr-btn" onclick="QREADER.cleanCommonWords()" title="إزالة التلوين الأصفر عن الكلمات البديهية A1">🧹 تنظيف الشائعة</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (drawerMode === "toc") {
      return `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:0.96rem;">📑 فهرس فصول «${esc(book.titleAr)}» (${chapters.length} فصل جاهز محلياً)</strong>
            <button type="button" class="qr-btn" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;max-height:340px;overflow-y:auto;">
            ${chapters.map((c, idx) => `
              <button type="button" onclick="QREADER.selectChapter(${idx})" style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:11px;text-align:right;cursor:pointer;background:${idx === st.chIdx ? th.arBg : th.bg};color:${th.ink};border:1.5px solid ${idx === st.chIdx ? th.accent : th.border};">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:0.72rem;color:${th.accent};font-weight:700;">${st.doneChapters[book.id + ":" + c.id] ? "✅ " : ""}Ch.${c.num} • ${c.readMin}m · ${c.pages}p</div>
                  <div style="font-weight:800;font-size:0.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:left;">${esc(c.title)}</div>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
    if (drawerMode === "chars") {
      const chars = CHARACTERS[book.id] || [];
      return `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.96rem;">👥 موسوعة الشخصيات المصوّرة (${esc(book.titleAr)})</strong>
            <button type="button" class="qr-btn" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          ${chars.length ? `
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">
              ${chars.map((c) => `
                <div style="padding:14px;border-radius:14px;background:${th.bg};border:1.5px solid ${selectedChar === c.id ? th.accent : th.border};display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <img src="${esc(c.img)}" alt="${esc(c.name)}" style="width:68px;height:68px;border-radius:999px;object-fit:cover;border:2.5px solid ${th.accent};flex:0 0 auto;" />
                    <div>
                      <div style="font-weight:900;font-size:0.92rem;direction:ltr;text-align:left;">${esc(c.name)}</div>
                      <div style="font-size:0.82rem;color:${th.accent};font-weight:700;">${esc(c.nameAr)}</div>
                      <div style="font-size:0.72rem;color:${th.muted};">${esc(c.roleAr)}</div>
                    </div>
                  </div>
                  <div style="font-size:0.8rem;line-height:1.68;">${esc(c.bioAr)}</div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    ${c.c1Words.map((w) => `<button type="button" class="qr-btn" style="font-size:0.72rem;direction:ltr;" onclick="QREADER.inspectWord('${w}')">✨ ${w}</button>`).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `<div style="font-size:0.84rem;color:${th.muted};">اضغط على أي كلمة أو شخصية داخل النص للترجمة والنطق الفوري!</div>`}
        </div>
      `;
    }
    if (drawerMode === "highlights") {
      const items = Object.entries(st.highlights || {});
      return `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:0.96rem;">🖍️ اقتباساتك وتظليلاتك الذهبية (${items.length})</strong>
            <button type="button" class="qr-btn" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          ${items.length ? items.map(([k, h]) => `
            <div style="padding:10px 12px;border-radius:11px;background:${th.bg};border-inline-start:4px solid ${h.color === "emerald" ? "#10b981" : "#eab308"};margin-bottom:8px;">
              <div style="font-size:0.72rem;color:${th.muted};margin-bottom:4px;">${esc(h.bookTitle)} • ${esc(h.chTitle)}</div>
              <div style="font-family:${getFont().css};font-size:0.88rem;direction:ltr;text-align:left;line-height:1.6;">“${esc(h.text)}...”</div>
              ${h.ar ? `<div style="font-size:0.8rem;margin-top:4px;opacity:0.86;">${esc(h.ar)}</div>` : ""}
              <div style="display:flex;gap:6px;margin-top:6px;">
                <button type="button" class="qr-btn" onclick="QREADER.speakWord('${esc(h.text).replace(/'/g, "\\'")}')">🔊 استمع</button>
                <button type="button" class="qr-btn" onclick="QREADER.deleteHighlight('${esc(k)}')">🗑️ حذف</button>
              </div>
            </div>
          `).join("") : `<div style="font-size:0.84rem;color:${th.muted};">اضغط <strong>🖍️</strong> بجانب أي فقرة لحفظ اقتباسك هنا!</div>`}
        </div>
      `;
    }
    return "";
  }

  function render(targetEl, opts) {
    ensureReaderStyles();
    if (targetEl) hostEl = targetEl;
    if (opts && opts.scope) {
      const prevScope = activeScope;
      activeScope = opts.scope;
      if (activeScope === "five") {
        const pref = opts.preferLang && opts.preferLang !== "en" ? opts.preferLang : "";
        if (pref) st.langFilter = pref;
        else if (st.langFilter === "en") st.langFilter = "all";
        const curB = getScopedBooks().find((b) => b.id === st.bookId);
        if (!curB) {
          const pick = getScopedBooks().find((b) => !pref || b.lang === pref) || getScopedBooks()[0];
          if (pick) {
            st.bookId = pick.id;
            st.chIdx = 0;
            if (pick.defaultTheme && THEMES[pick.defaultTheme]) st.theme = pick.defaultTheme;
          }
        }
      } else if (activeScope === "en" && prevScope !== "en") {
        st.langFilter = "en";
        const curB = getScopedBooks().find((b) => b.id === st.bookId);
        if (!curB) {
          st.bookId = "war_and_peace";
          st.chIdx = 0;
        }
      }
    }
    const host = hostEl;
    if (!host) return;
    const book = getBook();
    if (!loadedFullBooks[book.id] && loadingBookId !== book.id) {
      ensureFullBookLoaded(book, true);
    }
    const chapters = getChapters(book);
    if (st.chIdx >= chapters.length) st.chIdx = 0;
    const ch = chapters[st.chIdx];
    const th = getTheme();
    const font = getEffectiveFont(book);
    const arFont = getArFont();
    const c1Words = (book.lang || "en") === "en" ? extractChapterC1Words(ch) : [];
    indexChapterRadar(book, ch, c1Words);
    const doneKey = `${book.id}:${ch.id}`;
    const isDone = Boolean(st.doneChapters[doneKey]);
    const doneCount = Object.keys(st.doneChapters).filter((k) => k.startsWith(book.id + ":") && st.doneChapters[k]).length;
    const pct = Math.min(100, Math.round(((st.chIdx + 1) / Math.max(1, chapters.length)) * 100));
    const chars = CHARACTERS[book.id] || [];
    const hlCount = Object.keys(st.highlights || {}).length;

    const scopedBooks = getScopedBooks();
    const scopedLangs = getScopedLangs();
    const totalChAll = scopedBooks.reduce((acc, b) => acc + b.totalChaptersHint, 0);
    const curLangInfo = getLangInfo(book.lang || "en");
    const btnBg = th.isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.05)";
    const mastheadTitle = activeScope === "en"
      ? `📚 مكتبة الروايات الإنجليزية (${scopedBooks.length} رواية • ${totalChAll} فصل)`
      : `🏛️ مكتبة كلاسيكيات اللغات الخمس (${scopedBooks.length} أعمال أصلية • ${totalChAll} فصل)`;
    const mastheadEyebrow = activeScope === "en"
      ? `MADAR ENGLISH CLASSICS • ${scopedBooks.length} BOOKS • ${totalChAll} CHAPTERS • CAVEAT & C1 ENGINE`
      : `MADAR 5-LANGUAGE CLASSICS • DE • FR • IT • RU • ZH • NATIVE PRINT TYPOGRAPHY`;

    host.innerHTML = `
      <div class="qr-root" style="--qr-bg:${th.bg};--qr-surface:${th.surface};--qr-ink:${th.ink};--qr-muted:${th.muted};--qr-accent:${th.accent};--qr-border:${th.border};--qr-btn-bg:${btnBg};--qr-font:${font.css};--qr-ar-font:${arFont.css};">
        <div style="height:4px;border-radius:99px;background:rgba(148,163,184,0.2);overflow:hidden;">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,${th.accent},#10b981);transition:width 0.3s;"></div>
        </div>

        <!-- #4 STREAMLINED 2-ROW EXECUTIVE MASTHEAD (Zero 3-row bloat!) -->
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};padding:13px 16px;">
          <!-- ROW 1: ACTIVE BOOK IDENTITY + COMPACT LIBRARY / TOOLS -->
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px;padding-bottom:10px;border-bottom:1px solid ${th.border};">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 260px;">
              <img src="${esc(ch.img || book.coverImg)}" alt="" style="width:40px;height:40px;border-radius:10px;object-fit:cover;border:1.5px solid ${th.accent};flex:0 0 auto;" />
              <div style="min-width:0;">
                <div style="font-size:0.69rem;color:${th.accent};font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${activeScope === "en" ? `📚 الروايات الإنجليزية (${scopedBooks.length})` : `🏛️ كلاسيكيات اللغات الخمس (${scopedBooks.length})`} • ${curLangInfo.flag} ${curLangInfo.ar} • ${esc(book.cefr)} (${book.diffScore}/10) • ${chapters.length} فصل</div>
                <div style="font-weight:900;font-size:0.94rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(book.titleAr)} <span style="opacity:0.72;font-weight:600;direction:ltr;display:inline-block;">(${esc(book.title)})</span></div>
              </div>
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
              ${scopedLangs.length > 1 ? scopedLangs.map((l) => `<button type="button" class="${(book.lang || "en") === l.code ? "qr-btn-active" : "qr-btn"}" style="padding:5px 8px;font-size:0.74rem;" onclick="QREADER.switchLanguage('${l.code}')" title="${l.ar}">${l.flag}</button>`).join("") : ""}
              <button type="button" class="${drawerMode === "shelf" ? "qr-btn-active" : "qr-btn"}" style="padding:6px 10px;" onclick="QREADER.setDrawer('shelf')">📊 المكتبة (${scopedBooks.length})</button>
              <button type="button" class="${drawerMode === "toc" ? "qr-btn-active" : "qr-btn"}" style="padding:6px 10px;" onclick="QREADER.setDrawer('toc')">📑 الفصول (${chapters.length})</button>
              ${(book.lang || "en") === "en" ? `<button type="button" class="${drawerMode === "c1list" ? "qr-btn-active" : "qr-btn"}" style="padding:6px 10px;" onclick="QREADER.setDrawer('c1list')">✨ C1 (${c1Words.length})</button>` : ""}
              ${chars.length ? `<button type="button" class="${st.showCharsStrip ? "qr-btn-active" : "qr-btn"}" style="padding:6px 9px;" onclick="QREADER.toggleCharsStrip()" title="موسوعة الشخصيات التعليمية">👥 ${chars.length}</button>` : ""}
              <button type="button" class="${drawerMode === "design" ? "qr-btn-active" : "qr-btn"}" style="padding:6px 9px;" onclick="QREADER.setDrawer('design')" title="الثيم والخطوط">🎨</button>
              <button type="button" class="${drawerMode === "highlights" ? "qr-btn-active" : "qr-btn"}" style="padding:6px 9px;" onclick="QREADER.setDrawer('highlights')" title="التظليلات">🖍️ ${hlCount}</button>
              <button type="button" class="${pureBookMode ? "qr-btn-active" : "qr-btn"}" style="padding:6px 10px;" onclick="QREADER.togglePureBook()" title="وضع الكتاب النقي بدون تشتيت (F)">📖 ${pureBookMode ? "خروج" : "وضع الكتاب"}</button>
            </div>
          </div>

          <!-- ROW 2: AUDIO + PROGRESSIVE SPEED + C1/AR + THEME SWATCHES + LAYOUTS + SHORTCUTS -->
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:7px;padding-top:10px;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              ${readAlongActive
                ? `<button type="button" class="qr-btn-active" style="background:#dc2626 !important;color:#fff !important;border-color:#ef4444 !important;" onclick="QREADER.stopReadAlong()">⏹️ إيقاف الاستماع</button>`
                : `<button type="button" class="qr-btn-active" onclick="QREADER.startReadAlong(0)">🎙️ استمع (${curLangInfo.ar})</button>`}
              <button type="button" id="qrSpeedTriggerBtn" data-madar-speed-trigger="1" class="qr-btn" onclick="QREADER.toggleSpeedBar(event)" title="شريط سرعة النطق التدريجي (0.1× إلى 2.0×)">⏱️ ${formatRate(st.readRate)}× ▾</button>
              ${(book.lang || "en") === "en" ? `<button type="button" class="${st.showC1Inline ? "qr-btn-active" : "qr-btn"}" onclick="QREADER.toggleC1Inline()">✨ C1: ${st.showC1Inline ? "مفعّل" : "مغلق"}</button>` : ""}
              <button type="button" class="qr-btn" onclick="QREADER.toggleAr()" title="اختصار: A">${st.showAr ? "🌍 العربية: ظاهرة" : "🌍 العربية: مخفية"}</button>
              ${activeScope === "en" ? `<button type="button" class="qr-btn" style="padding:6px 9px;font-size:0.74rem;" onclick="if(typeof switchView==='function'){switchView('lounge');if(window.QL)QL.setSubtab('classics');}" title="كلاسيكيات اللغات الخمس">🌍 5 لغات ↗</button>` : ""}
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
              ${Object.values(THEMES).map((t) => `<button type="button" title="${esc(t.name)}" onclick="QREADER.setTheme('${t.id}')" style="width:19px;height:19px;border-radius:999px;background:${t.swatch};border:2px solid ${st.theme === t.id ? t.accent : "rgba(148,163,184,0.45)"};cursor:pointer;padding:0;box-shadow:${st.theme === t.id ? "0 0 0 2px " + t.accent : "none"};"></button>`).join("")}
              <span style="opacity:0.35;margin:0 2px;">|</span>
              <button type="button" class="${st.layout === "single" ? "qr-btn-active" : "qr-btn"}" style="padding:5px 8px;" title="صفحة كتاب" onclick="QREADER.setLayout('single')">📖</button>
              <button type="button" class="${st.layout === "spread" ? "qr-btn-active" : "qr-btn"}" style="padding:5px 8px;" title="صفحتان متقابلتان" onclick="QREADER.setLayout('spread')">📑</button>
              <button type="button" class="${st.layout === "cinema" ? "qr-btn-active" : "qr-btn"}" style="padding:5px 8px;" title="وضع السينما الصوتي" onclick="QREADER.setLayout('cinema')">🎬</button>
              <button type="button" class="qr-btn" style="padding:5px 8px;" title="اختصارات لوحة المفاتيح (?)" onclick="QREADER.showShortcuts()">⌨️</button>
            </div>
          </div>
        </div>

      ${renderDrawerPanel(book, chapters, ch, c1Words, th)}

      <!-- MAIN BOOK READING EXPERIENCE -->
      ${st.layout === "cinema" ? `
        <div class="qr-card" style="background:linear-gradient(180deg,rgba(6,13,28,0.86),rgba(6,13,28,0.96)),url('${esc(ch.img || book.coverImg)}') center/cover no-repeat;color:#f8fafc;border:2px solid ${th.accent};border-radius:22px;padding:34px clamp(18px,4vw,48px);text-align:center;margin-bottom:14px;">
          <div style="font-size:0.78rem;color:#fef08a;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;">🎬 CINEMA FOCUS • ${esc(ch.part)} • CHAPTER ${ch.num}: ${esc(ch.title)}</div>
          ${renderFiligree("#eab308")}
          <div class="qr-book-p qr-dropcap-p" style="--qr-font:${font.css};--qr-accent:#eab308;max-width:780px;margin:20px auto;font-size:${Math.min(1.55, st.fontSize + 0.2)}rem;line-height:1.95;direction:ltr;text-align:left;background:rgba(15,23,42,0.55);padding:24px 26px;border-radius:16px;border:1px solid rgba(234,179,8,0.35);">
            ${renderClickableWords((ch.paragraphs[cinemaIdx] || ch.paragraphs[0]).en, cinemaIdx === 0, THEMES.midnight)}
          </div>
          ${st.showAr && (ch.paragraphs[cinemaIdx] || ch.paragraphs[0]).ar ? `
            <div style="max-width:740px;margin:0 auto 20px;font-size:0.96rem;line-height:1.85;color:#fde68a;background:rgba(234,179,8,0.1);padding:14px 18px;border-radius:12px;">
              ${esc((ch.paragraphs[cinemaIdx] || ch.paragraphs[0]).ar)}
            </div>
          ` : ""}
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="qr-btn" style="background:rgba(255,255,255,0.12);color:#fff;" onclick="QREADER.stepCinema(-1)" ${cinemaIdx <= 0 ? "disabled" : ""}>◀ السابقة</button>
            <button type="button" class="navy" style="background:linear-gradient(135deg,#b45309,#eab308);color:#09111f;font-weight:900;" onclick="QREADER.startReadAlong(${cinemaIdx})">🎙️ نطق الفقرة (Phonon)</button>
            <span style="font-size:0.8rem;opacity:0.85;">فقرة ${cinemaIdx + 1} / ${ch.paragraphs.length}</span>
            <button type="button" class="qr-btn" style="background:rgba(255,255,255,0.12);color:#fff;" onclick="QREADER.stepCinema(1)" ${cinemaIdx >= ch.paragraphs.length - 1 ? "disabled" : ""}>التالية ▶</button>
          </div>
        </div>
      ` : `
        <article class="qr-card" style="--qr-font:${font.css};--qr-accent:${th.accent};background:${th.bg};color:${th.ink};border:1.5px solid ${th.border};border-radius:20px;overflow:hidden;padding:0;margin-bottom:14px;box-shadow:0 18px 46px rgba(0,0,0,${th.isDark ? "0.42" : "0.09"});">
          ${ch.img ? `
            <figure style="margin:0;position:relative;overflow:hidden;border-bottom:2px solid ${th.border};">
              <img src="${esc(ch.img)}" alt="${esc(ch.title)}" style="width:100%;max-height:410px;object-fit:cover;display:block;" />
              <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 52%,rgba(8,12,20,0.8) 100%);pointer-events:none;"></div>
              <figcaption style="position:absolute;bottom:14px;left:18px;right:18px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;color:#f8fafc;">
                <div style="text-align:left;direction:ltr;">
                  <div style="font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:#fef08a;font-weight:800;">${esc(ch.part)} • Chapter ${ch.num} • ${ch.readMin} min · ${ch.pages} pages • ${esc(book.cefr)}</div>
                  <div style="font-family:'Source Serif 4','Amiri',Georgia,serif;font-size:clamp(1.3rem,2.5vw,1.9rem);font-weight:700;text-shadow:0 2px 12px rgba(0,0,0,0.55);">${esc(ch.title)}</div>
                </div>
                <div style="font-size:0.74rem;opacity:0.88;max-width:340px;text-align:left;direction:ltr;">${esc(ch.imgCaption || "")}</div>
              </figcaption>
            </figure>
          ` : ""}

          <div style="padding:26px clamp(16px,4vw,44px) 32px;">
            <header style="text-align:center;max-width:740px;margin:0 auto 18px;">
              <div style="font-size:0.95rem;font-weight:800;color:${th.accent};">${esc(ch.titleAr)}</div>
              <p style="font-size:0.84rem;color:${th.muted};line-height:1.75;margin:6px 0 0;">${esc(ch.summaryAr)}</p>
              ${renderFiligree(th.accent)}
            </header>

            <!-- COMPACT COLLAPSIBLE CHAPTER C1 & CHARACTERS BAR (Keeps book clean & high!) -->
            ${(c1Words.length || chars.length) ? `
              <div style="max-width:${st.layout === "spread" ? 1120 : st.pageWidth}px;margin:0 auto 14px;display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;gap:7px;flex-wrap:wrap;justify-content:center;">
                  ${c1Words.length ? `<button type="button" class="${st.showC1Strip ? "qr-btn-active" : "qr-btn"}" style="font-size:0.75rem;" onclick="QREADER.toggleC1Strip()">✨ كلمات C1 بالفصل (${c1Words.length}) ${st.showC1Strip ? "▴" : "▾"}</button>` : ""}
                  ${chars.length ? `<button type="button" class="${st.showCharsStrip ? "qr-btn-active" : "qr-btn"}" style="font-size:0.75rem;" onclick="QREADER.toggleCharsStrip()">👥 شخصيات الفصل (${chars.length}) ${st.showCharsStrip ? "▴" : "▾"}</button>` : ""}
                </div>
                ${c1Words.length && st.showC1Strip ? `
                  <div style="padding:11px 14px;border-radius:14px;background:${th.surface};border:1px solid ${th.accent};">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                      <strong style="font-size:0.8rem;color:${th.accent};">✨ كلمات C1/C2 في هذا الفصل (علامة 📡 تعني تكرارها عبر روايات أخرى):</strong>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="qr-btn" style="font-size:0.72rem;" onclick="QREADER.setDrawer('c1list')">📋 البطاقات كاملة</button>
                        <button type="button" class="qr-btn-active" style="font-size:0.72rem;" onclick="QREADER.saveAllC1()">⭐ حفظ الكل SRS</button>
                      </div>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;direction:ltr;">
                      ${c1Words.slice(0, 18).map((w) => {
                        const crossCount = getOtherBookEncounters(w.low, book.id).length;
                        return `<button type="button" class="qr-btn" style="font-size:0.74rem;background:${th.bg};color:${th.ink};border-color:${crossCount ? th.accent : th.border};" onclick="QREADER.inspectWord('${esc(w.word).replace(/'/g, "\\'")}', event)">${crossCount ? "📡 " : ""}<strong>${esc(w.word)}</strong> <span style="color:${th.accent};font-family:'IBM Plex Sans Arabic',sans-serif;">${esc(w.ar.split("/")[0].trim())}</span></button>`;
                      }).join("")}
                    </div>
                  </div>
                ` : ""}
                ${chars.length && st.showCharsStrip ? `
                  <div style="padding:12px 14px;border-radius:14px;background:${th.surface};border:1.5px solid ${th.border};display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;">
                      ${chars.map((c) => {
                        const isSel = selectedChar === c.id;
                        return `
                          <button type="button" onclick="QREADER.openChar('${c.id}')" style="display:inline-flex;align-items:center;gap:7px;padding:4px 11px 4px 5px;border-radius:999px;background:${isSel ? th.accent : th.bg};color:${isSel ? "#09111f" : th.ink};border:1.5px solid ${isSel ? th.accent : th.border};cursor:pointer;font-size:0.77rem;font-weight:800;">
                            <img src="${esc(c.img)}" alt="" style="width:28px;height:28px;border-radius:999px;object-fit:cover;border:1.5px solid ${isSel ? "#09111f" : th.accent};" />
                            <span>${esc(c.nameAr)}</span>
                          </button>
                        `;
                      }).join("")}
                    </div>
                    ${(() => {
                      const activeC = chars.find((x) => x.id === selectedChar) || chars[0];
                      if (!activeC) return "";
                      return `
                        <div style="padding:13px 15px;border-radius:13px;background:${th.bg};border:1.5px solid ${th.accent};direction:rtl;text-align:right;display:flex;flex-direction:column;gap:9px;">
                          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
                            <img src="${esc(activeC.img)}" alt="${esc(activeC.name)}" style="width:62px;height:62px;border-radius:50%;object-fit:cover;border:2px solid ${th.accent};flex:0 0 auto;" />
                            <div style="flex:1;min-width:200px;">
                              <div style="font-weight:900;font-size:0.95rem;">${esc(activeC.nameAr)} <span style="opacity:0.72;font-weight:600;direction:ltr;display:inline-block;">(${esc(activeC.name)})</span></div>
                              <div style="font-size:0.76rem;color:${th.accent};font-weight:700;margin-top:2px;">${esc(activeC.roleAr)}</div>
                              <div style="font-size:0.8rem;line-height:1.65;margin-top:4px;opacity:0.92;">${esc(activeC.bioAr)}</div>
                            </div>
                          </div>
                          ${activeC.quoteEn ? `
                            <div style="padding:9px 12px;border-radius:10px;background:${th.surface};border-inline-start:3px solid ${th.accent};">
                              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                                <span style="font-family:${font.css};font-size:0.96rem;direction:ltr;text-align:left;font-weight:600;">“${esc(activeC.quoteEn)}”</span>
                                <button type="button" class="qr-btn-active" style="padding:4px 9px;font-size:0.72rem;" onclick="QREADER.speakWord('${esc(activeC.quoteEn).replace(/'/g, "\\'")}')">🎙️ اسمع الاقتباس</button>
                              </div>
                              <div style="font-size:0.78rem;color:${th.muted};margin-top:4px;">${esc(activeC.quoteAr || "")}</div>
                            </div>
                          ` : ""}
                          ${activeC.essayAngleAr ? `
                            <div style="font-size:0.77rem;padding:7px 11px;border-radius:9px;background:rgba(16,185,129,0.12);border-inline-start:3px solid #10b981;line-height:1.6;">
                              🎯 ${esc(activeC.essayAngleAr)}
                            </div>
                          ` : ""}
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <span style="font-size:0.73rem;font-weight:800;color:${th.accent};">💎 مفردات C1 لوصف الشخصية:</span>
                            ${(activeC.c1Words || []).map((w) => `<button type="button" class="qr-btn" style="font-size:0.73rem;direction:ltr;" onclick="QREADER.inspectWord('${esc(w)}', event)">✨ ${esc(w)}</button>`).join("")}
                          </div>
                        </div>
                      `;
                    })()}
                  </div>
                ` : ""}
              </div>
            ` : ""}

            <!-- BOOK PARAGRAPHS -->
            ${st.layout === "spread" ? `
              <div style="max-width:1120px;margin:0 auto 10px;display:grid;grid-template-columns:1fr 1fr;gap:20px;direction:ltr;padding:6px 16px;border-radius:10px;background:${th.surface};border:1px solid ${th.border};font-size:0.76rem;font-weight:800;color:${th.accent};">
                <div style="text-align:left;direction:ltr;">${curLangInfo.flag} ${esc(curLangInfo.ar)} — النص الأصلي</div>
                <div style="text-align:right;direction:rtl;">🇸🇦 الترجمة العربية</div>
              </div>
            ` : ""}
            <div style="max-width:${st.layout === "spread" ? 1120 : st.pageWidth}px;margin:0 auto;display:flex;flex-direction:column;gap:${st.layout === "spread" ? "14px" : "20px"};">
              ${ch.paragraphs.map((p, idx) => {
                const hk = `${book.id}:${ch.id}:${idx}`;
                const hl = st.highlights[hk];
                const hlBg = hl ? (hl.color === "emerald" ? "rgba(16,185,129,0.14)" : "rgba(234,179,8,0.18)") : "transparent";
                const activeStyle = activeParaIdx === idx
                  ? `background:rgba(234,179,8,0.2);border:1.5px solid ${th.accent};`
                  : `background:${hlBg};border:1px solid ${hl ? th.accent : "transparent"};`;

                const karaokeMiniBar = (readAlongActive && activeParaIdx === idx) ? `
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px;padding:6px 10px;border-radius:10px;background:rgba(234,179,8,0.16);border:1px solid ${th.accent};direction:rtl;">
                    <span style="font-size:0.72rem;font-weight:800;color:${th.accent};">🎧 قراءة متزامنة (جملة ${activeSentIdx + 1})</span>
                    <button type="button" class="qr-btn" style="padding:2px 8px;font-size:0.7rem;" onclick="QREADER.startReadAlong(${idx})">🔁 كرّر الفقرة</button>
                    <button type="button" class="qr-btn" style="padding:2px 8px;font-size:0.7rem;" onclick="QREADER.startReadAlong(${idx}, 0.65)">🐢 بطيء 0.65×</button>
                    <button type="button" class="qr-btn" style="padding:2px 8px;font-size:0.7rem;" onclick="QREADER.stopReadAlong()">⏹️ إيقاف</button>
                  </div>
                ` : "";

                const xrayHtml = openXrayPara === idx ? renderSentenceXray(p.en, book, th) : "";

                // #5 Active Recall Micro-Check after every 4th paragraph!
                let microRecallHtml = "";
                if ((idx + 1) % 4 === 0) {
                  const mc = buildMicroRecall(book, ch, idx);
                  if (mc) {
                    const picked = st.recallPicks && st.recallPicks[mc.key];
                    microRecallHtml = `
                      <div style="padding:12px 14px;border-radius:14px;background:${th.surface};border:1.5px dashed ${th.accent};direction:rtl;text-align:right;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                          <strong style="font-size:0.8rem;color:${th.accent};">🧠 تحقّق خاطف من الذاكرة (10 ثوانٍ) — ما معنى الكلمة <span dir="ltr" style="padding:1px 7px;border-radius:6px;background:rgba(234,179,8,0.2);color:${th.ink};">${esc(mc.word)}</span> (${esc(mc.level)}) التي مرّت عليك للتو؟</strong>
                          <button type="button" class="qr-btn" style="padding:2px 8px;font-size:0.7rem;" onclick="QREADER.speakWord('${esc(mc.word).replace(/'/g, "\\'")}')">🔊</button>
                        </div>
                        <div style="display:flex;gap:7px;flex-wrap:wrap;">
                          ${mc.opts.map((opt, oi) => {
                            let extra = "";
                            if (typeof picked === "number") {
                              if (oi === mc.ans) extra = "background:rgba(16,185,129,0.24) !important;border-color:#10b981 !important;font-weight:900;";
                              else if (picked === oi) extra = "background:rgba(239,68,68,0.22) !important;border-color:#ef4444 !important;";
                            }
                            return `<button type="button" class="qr-btn" style="${extra}" onclick="QREADER.pickMicroRecall('${esc(mc.key)}', ${oi}, ${mc.ans}, '${esc(mc.word).replace(/'/g, "\\'")}', '${esc(mc.ar).replace(/'/g, "\\'")}')">${esc(opt)}</button>`;
                          }).join("")}
                          ${typeof picked === "number" ? `
                            <button type="button" class="qr-btn" style="font-size:0.72rem;" onclick="QREADER.markKnown('${esc(mc.word).replace(/'/g, "\\'")}')">✅ أتقنتها</button>
                            <button type="button" class="qr-btn" style="font-size:0.72rem;" onclick="QREADER.saveWord('${esc(mc.word).replace(/'/g, "\\'")}','${esc(mc.ar).replace(/'/g, "\\'")}')">⭐ SRS</button>
                          ` : ""}
                        </div>
                      </div>
                    `;
                  }
                }

                if (st.layout === "spread") {
                  return `
                    <div id="qrPara_${idx}" style="display:flex;flex-direction:column;gap:0;padding:14px 16px;border-radius:14px;${activeStyle}border-bottom:1px solid ${th.border};">
                      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:20px;direction:ltr;">
                        <div style="direction:ltr;text-align:left;padding-right:16px;border-right:1px dashed ${th.border};">
                          <p class="qr-book-p ${idx === 0 ? "qr-dropcap-p" : ""}" style="margin:0;font-size:${Number((st.fontSize + (font.boost || 0)).toFixed(2))}rem;line-height:${st.lineHeight};">${renderClickableWords(p.en, idx === 0, th, idx)}</p>
                          <div style="display:flex;gap:5px;margin-top:8px;flex-wrap:wrap;">
                            <button type="button" class="qr-btn" style="padding:3px 8px;font-size:0.72rem;" onclick="QREADER.startReadAlong(${idx})">🔊 نطق</button>
                            <button type="button" class="${openXrayPara === idx ? "qr-btn-active" : "qr-btn"}" style="padding:3px 8px;font-size:0.72rem;" onclick="QREADER.toggleXray(${idx})" title="تشريح الجملة أدبياً ونحوياً">🔬 تشريح</button>
                            <button type="button" class="qr-btn" style="padding:3px 7px;font-size:0.72rem;" onclick="QREADER.toggleHighlight(${idx},'gold')">🖍️</button>
                          </div>
                        </div>
                        <div style="direction:rtl;text-align:right;display:flex;flex-direction:column;justify-content:flex-start;padding-top:4px;">
                          ${p.ar ? `<p class="qr-ar-book-p" style="margin:0;font-size:${Number((st.fontSize + (arFont.boost || 0.14)).toFixed(2))}rem;opacity:0.96;">${idx === 0 ? `<span class="qr-ar-lead-mark">❖</span>` : ""}${esc(p.ar)}</p>`
                            : `<button type="button" class="qr-btn" style="align-self:flex-start;" onclick="QREADER.translatePara(${idx})" ${translatingParaIdx === idx ? "disabled" : ""}>${translatingParaIdx === idx ? "⏳ جاري الترجمة..." : "🌍 ترجم هذه الفقرة"}</button>`}
                        </div>
                      </div>
                      ${karaokeMiniBar}
                      ${xrayHtml}
                    </div>
                    ${microRecallHtml}
                  `;
                }

                return `
                  <div id="qrPara_${idx}" style="padding:12px 14px;border-radius:14px;transition:background 0.2s;${activeStyle}">
                    <div style="display:flex;align-items:flex-start;gap:10px;direction:ltr;">
                      <div style="display:flex;flex-direction:column;gap:4px;flex:0 0 auto;margin-top:5px;">
                        <button type="button" class="qr-btn" style="padding:4px 7px;font-size:0.72rem;" title="استمع للفقرة متزامناً" onclick="QREADER.startReadAlong(${idx})">🔊</button>
                        <button type="button" class="${openXrayPara === idx ? "qr-btn-active" : "qr-btn"}" style="padding:3px 7px;font-size:0.7rem;" title="تشريح الجملة أدبياً ونحوياً (Sentence X-Ray)" onclick="QREADER.toggleXray(${idx})">🔬</button>
                        <button type="button" class="qr-btn" style="padding:3px 7px;font-size:0.7rem;" title="تظليل وحفظ الاقتباس" onclick="QREADER.toggleHighlight(${idx},'gold')">🖍️</button>
                      </div>
                      <p class="qr-book-p ${idx === 0 ? "qr-dropcap-p" : ""}" style="margin:0;font-size:${Number((st.fontSize + (font.boost || 0)).toFixed(2))}rem;line-height:${st.lineHeight};text-align:left;flex:1;">
                        ${renderClickableWords(p.en, idx === 0, th, idx)}
                      </p>
                    </div>
                    ${karaokeMiniBar}
                    ${xrayHtml}
                    ${st.showAr ? (p.ar ? `
                      <div class="qr-ar-book-p" style="margin-top:12px;padding:12px 16px;border-radius:12px;background:${th.arBg};border-inline-start:3px solid ${th.accent};font-size:${Number((st.fontSize + (arFont.boost || 0.12) - 0.04).toFixed(2))}rem;direction:rtl;text-align:right;">
                        ${esc(p.ar)}
                      </div>
                    ` : `
                      <div style="margin-top:6px;text-align:right;">
                        <button type="button" class="qr-btn" style="font-size:0.74rem;" onclick="QREADER.translatePara(${idx})" ${translatingParaIdx === idx ? "disabled" : ""}>${translatingParaIdx === idx ? "⏳ جاري الترجمة..." : "🌍 ترجم هذه الفقرة للعربية"}</button>
                      </div>
                    `) : ""}
                  </div>
                  ${microRecallHtml}
                `;
              }).join("")}
            </div>

            ${renderFiligree(th.accent)}

            <footer style="max-width:${st.pageWidth}px;margin:14px auto 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <button type="button" class="${isDone ? "mini" : "navy"}" onclick="QREADER.toggleChapterDone()">${isDone ? `✅ تم إنهاء الفصل (${doneCount}/${chapters.length})` : "✅ أتممت قراءة هذا الفصل (+15 XP)"}</button>
              <div style="display:flex;gap:8px;align-items:center;">
                <button type="button" class="qr-btn" onclick="QREADER.prevCh()" ${st.chIdx === 0 ? "disabled" : ""}>◀ الفصل السابق</button>
                <span style="font-size:0.78rem;color:${th.muted};font-weight:700;">${st.chIdx + 1} / ${chapters.length}</span>
                <button type="button" class="qr-btn-active" onclick="QREADER.nextCh()" ${st.chIdx >= chapters.length - 1 ? "disabled" : ""}>الفصل التالي ▶</button>
              </div>
            </footer>
          </div>
        </article>
      `}

      ${ch.quiz && ch.quiz.length ? `
        <div class="qr-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};">
          <h3 style="margin-top:0;">🎯 اختبار الفهم الأدبي والاستنتاج C1 (${esc(ch.title)})</h3>
          ${ch.quiz.map((q, qi) => {
            const pk = `${doneKey}_q${qi}`;
            const chosen = st.quizPicks[pk];
            return `
              <div style="padding:12px 14px;border-radius:12px;background:${th.bg};border:1px solid ${th.border};margin-bottom:10px;">
                <div style="font-weight:800;direction:ltr;margin-bottom:8px;font-family:${font.css};">Q${qi + 1}. ${esc(q.q)}</div>
                <div style="display:flex;flex-direction:column;gap:6px;direction:ltr;">
                  ${q.opts.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isCorrect = oi === q.ans;
                    let extra = "text-align:left;justify-content:flex-start;";
                    if (typeof chosen === "number") {
                      if (isCorrect) extra += "background:rgba(16,185,129,0.22);border-color:#10b981;font-weight:800;";
                      else if (isPicked) extra += "background:rgba(239,68,68,0.2);border-color:#ef4444;";
                    }
                    return `<button type="button" class="qr-btn" style="${extra}" onclick="QREADER.pickQuiz('${pk}',${oi})">${String.fromCharCode(65 + oi)}) ${esc(opt)}</button>`;
                  }).join("")}
                </div>
                ${typeof chosen === "number" ? `<div style="margin-top:8px;font-size:0.82rem;color:#10b981;direction:ltr;font-weight:700;">💡 ${esc(q.exp)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      ` : ""}
      </div>
    `;
  }

  window.QREADER = {
    render,
    get BOOKS() { return getAllBooks(); },
    inspectWord,
    clearWord() { closeWordPopover(); },
    speakWord(w) { speak(w); },
    speakWordSlow(w) { speak(w, null, 0.6); },
    toggleXray(pIdx) { openXrayPara = (openXrayPara === pIdx || pIdx < 0) ? -1 : pIdx; render(); },
    togglePureBook,
    toggleC1Strip() { st.showC1Strip = !st.showC1Strip; save(); render(); },
    toggleCharsStrip() { st.showCharsStrip = !st.showCharsStrip; save(); render(); },
    cleanCommonWords() {
      let n = 0;
      Object.keys(st.wordStatus || {}).forEach((w) => {
        if (STOP_WORDS_A1.has(w)) { delete st.wordStatus[w]; n++; }
      });
      save();
      render();
      toast(n ? `🧹 تم تنظيف ${n} كلمة شائعة من التظليل الأصفر!` : "✨ النص نظيف تماماً من تظليل الكلمات الشائعة!", "ok");
    },
    pickMicroRecall(key, pickedIdx, ansIdx, word, ar) {
      if (!st.recallPicks) st.recallPicks = {};
      st.recallPicks[key] = pickedIdx;
      save();
      if (pickedIdx === ansIdx) toast(`🏆 ممتاز! «${word}» = ${ar} (+5 XP)`, "ok");
      else toast(`💡 المعنى الصحيح لـ «${word}» هو: ${ar} — احفظها في SRS!`, "info");
      render();
    },
    showShortcuts() {
      toast("⌨️ اختصارات مَدار: Space تشغيل/إيقاف • A الترجمة العربية • [ / ] السرعة • F وضع الكتاب النقي • ←/→ الفقرات", "ok");
    },
    saveWord(w, m) { saveWordToSrs(w, m); closeWordPopover(); },
    saveAllC1: saveAllChapterC1ToSrs,
    markKnown(w) { st.wordStatus[String(w).toLowerCase()] = "known"; save(); toast(`✅ تم تعليم «${w}» ككلمة متقَنة!`, "ok"); closeWordPopover(); render(); },
    toggleHighlight,
    deleteHighlight(k) { delete st.highlights[k]; save(); render(); },
    translatePara: translateParagraphLive,
    startReadAlong,
    stopReadAlong,
    setDrawer(m) { drawerMode = (drawerMode === m) ? "" : m; render(); },
    setDiffFilter(f) { st.diffFilter = f; save(); render(); },
    setLangFilter(l) { st.langFilter = l; st.diffFilter = "all"; save(); render(); },
    switchLanguage(langCode) {
      st.langFilter = langCode;
      st.diffFilter = "all";
      const match = getAllBooks().find((b) => (b.lang || "en") === langCode);
      if (match) {
        this.selectBook(match.id);
      } else {
        drawerMode = "shelf";
        save();
        render();
      }
    },
    openChar(id) {
      selectedChar = (selectedChar === id && st.showCharsStrip) ? "" : id;
      st.showCharsStrip = true;
      drawerMode = ""; // Unified inline view — never open a second far-away list!
      save();
      render();
    },
    setTheme(id) { if (THEMES[id]) { st.theme = id; save(); render(); } },
    setLayout(l) { st.layout = l; save(); render(); },
    setFont(f) { if (FONTS[f]) { st.font = f; save(); render(); } },
    setArFont(f) { if (AR_FONTS[f]) { st.arFont = f; save(); render(); } },
    isReadAlongActive() { return Boolean(readAlongActive); },
    stepFont(d) { st.fontSize = Math.max(0.9, Math.min(1.5, Number((st.fontSize + d).toFixed(2)))); save(); render(); },
    cycleLineHeight() { st.lineHeight = st.lineHeight === 1.7 ? 1.95 : (st.lineHeight === 1.95 ? 2.15 : 1.7); save(); render(); },
    cycleWidth() { st.pageWidth = st.pageWidth === 640 ? 760 : (st.pageWidth === 760 ? 920 : 640); save(); render(); },
    cycleRate() { openSpeedPopoverFor(document.getElementById("qrSpeedTriggerBtn"), st.readRate); },
    toggleSpeedBar(ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      const anchor = (ev && (ev.currentTarget || ev.target)) || document.getElementById("qrSpeedTriggerBtn");
      openSpeedPopoverFor(anchor, st.readRate);
    },
    openSpeedPopoverFor,
    closeSpeedBar: closeSpeedPopover,
    setSpeedLive: applySpeedFromPopover,
    stepSpeed(delta) { applySpeedFromPopover((Number(st.readRate) || 1.0) + delta); },
    setRateSilent(v) {
      st.readRate = Math.max(0.1, Math.min(2.0, Number(v) || 1.0));
      save();
      const trig = document.getElementById("qrSpeedTriggerBtn");
      if (trig) trig.innerHTML = `⏱️ ${formatRate(st.readRate)}× ▾`;
    },
    toggleAr() { st.showAr = !st.showAr; save(); render(); },
    toggleC1Inline() { st.showC1Inline = !st.showC1Inline; save(); render(); },
    stepCinema(d) {
      const ch = getChapters(getBook())[st.chIdx];
      cinemaIdx = Math.max(0, Math.min((ch.paragraphs.length || 1) - 1, cinemaIdx + d));
      render();
    },
    selectBook(id) {
      stopReadAlong();
      st.bookId = id;
      st.chIdx = 0;
      cinemaIdx = 0;
      selectedWord = null;
      drawerMode = "";
      const b = getBook();
      if (b && b.defaultTheme && THEMES[b.defaultTheme]) {
        st.theme = b.defaultTheme; // Auto-apply this novel's signature theme!
      }
      save();
      render();
      ensureFullBookLoaded(b, false);
    },
    selectChapter(idx) {
      stopReadAlong();
      st.chIdx = Math.max(0, idx);
      cinemaIdx = 0;
      selectedWord = null;
      drawerMode = "";
      save();
      render();
    },
    prevCh() { if (st.chIdx > 0) this.selectChapter(st.chIdx - 1); },
    nextCh() {
      const chs = getChapters(getBook());
      if (st.chIdx < chs.length - 1) this.selectChapter(st.chIdx + 1);
    },
    toggleChapterDone() {
      const book = getBook();
      const ch = getChapters(book)[st.chIdx];
      if (!ch) return;
      const k = `${book.id}:${ch.id}`;
      st.doneChapters[k] = !st.doneChapters[k];
      save();
      if (st.doneChapters[k]) toast(`🏆 أحسنت! تم تسجيل إتمام الفصل «${ch.title}» (+15 XP)`, "ok");
      render();
    },
    pickQuiz(pk, oi) { st.quizPicks[pk] = oi; save(); render(); }
  };
})();
