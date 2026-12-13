/* ============================================================================
 * MADAR GRAND CLASSIC READER — HEIRLOOM ILLUSTRATED EDITION (v74 — window.QREADER)
 * Complete Grand Old Books Experience + MADAR C1 Mastery Engine:
 *   - 6 Luxury Editorial Themes (Parchment, Sepia Linen, Imperial Forest, Midnight Folio, Candlelight Velvet, Crisp Gallery)
 *   - 3 Book Layouts (Single Heirloom Page w/ Illuminated Drop Cap, Open 2-Page Bilingual Spread, Cinema Focus Mode)
 *   - 4 Editorial Fonts (Source Serif 4, Georgia Classic, Amiri Literary, IBM Plex) + Size, Line Height & Width Controls
 *   - 13 Bespoke Museum Oil Paintings & Character Portraits (War & Peace Ch1-3 + 4 Portraits + 6 Classics Bookplates)
 *   - Interactive Chapter TOC Drawer + Character Visual Encyclopedia + Color Highlights/Bookmarks + 24kHz Phonon Read-Along
 * ============================================================================ */
(function () {
  "use strict";

  const STORE_KEY = "madar_classic_reader_v74";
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
    source_serif: { id: "source_serif", label: "Source Serif 4 (Grand Old Books)", css: "'Source Serif 4', Georgia, serif" },
    georgia:      { id: "georgia",      label: "Georgia Heirloom",                 css: "Georgia, 'Times New Roman', serif" },
    amiri:        { id: "amiri",        label: "Amiri Literary",                   css: "'Amiri', Georgia, serif" },
    plex:         { id: "plex",         label: "IBM Plex Clean",                   css: "'IBM Plex Sans Arabic', -apple-system, sans-serif" }
  };

  const CHARACTERS = {
    war_and_peace: [
      {
        id: "anna",
        name: "Anna Pávlovna Schérer",
        nameAr: "آنا بافلوفنا شيرير",
        role: "Maid of Honor & St. Petersburg Salon Hostess",
        roleAr: "وصيفة شرف الإمبراطورة ومضيفة أشهر صالون أرستقراطي (1805)",
        img: "assets/classics/portrait_anna.jpg",
        bioAr: "سيدة في الأربعين تفيض حماساً مصطنعاً، تفتتح الرواية بهجوم لاذع على نابليون («المسيح الدجال») وتدير محادثات النخبة بدقة مسرحية.",
        c1Words: ["enthusiast", "vocation", "indignation", "soirée"]
      },
      {
        id: "vasili",
        name: "Prince Vasíli Kurágin",
        nameAr: "الأمير فاسيلي كوراغين",
        role: "Elder Imperial Courtier & Pragmatic Schemer",
        roleAr: "رجل بلاط نافذ ودبلوماسي بارد يبحث عن مصالح أبنائه",
        img: "assets/classics/portrait_vasili.jpg",
        bioAr: "يتحدث بفتور كممثل يكرر دوراً محفوظاً؛ لا يهمه مصير أوروبا بقدر ما يهمه تأمين مناصب وميراث لأبنائه هيلين وهيبوليت وأناتول.",
        c1Words: ["disconcerted", "languid", "courtier", "complacently"]
      },
      {
        id: "pierre",
        name: "Pierre Bezúkhov",
        nameAr: "بيير بيزوخوف",
        role: "The Sincere Seeker & Heir to Count Bezúkhov",
        roleAr: "الشاب العفوي المثقف والوريث المرتقب لأضخم ثروة في روسيا",
        img: "assets/classics/portrait_pierre.jpg",
        bioAr: "عاد للتو من الخارج بنظارته المستديرة وبنيته الضخمة وقلبه الصادق؛ يقلق آنا بافلوفنا لأنه يتصرف بطبيعته خارج قواعد التصنّع.",
        c1Words: ["observant", "illegitimate", "grandee", "sincere"]
      },
      {
        id: "andrew",
        name: "Prince Andrew Bolkónski",
        nameAr: "الأمير أندريه بولكونسكي",
        role: "Aide-de-Camp to General Kutúzov",
        roleAr: "ضابط أرستقراطي وسيم وياور الجنرال كوتوزوف في الحرب",
        img: "assets/classics/portrait_andrew.jpg",
        bioAr: "يضجر بشدة من تفاهة الصالونات وزواجه الممل، ويتوق للمجد الحقيقي في ساحة المعركة — ولا يبتسم بصدق إلا لصديقه الحميم بيير.",
        c1Words: ["weary", "tedious", "measured", "grimace"]
      }
    ]
  };

  const C1_GLOSSARY = {
    sovereign: { ar: "الملك / صاحب السيادة", level: "C1", note: "Formal monarch or supreme ruler" },
    estates: { ar: "إقطاعات / أملاك عقارية واسعة", level: "C1", note: "Large landed properties" },
    buonaparte: { ar: "بونابرت (نابليون — بالتهجئة الإيطالية تحقيراً)", level: "C2", note: "Russian aristocrats used the Italian spelling to belittle Napoleon" },
    antichrist: { ar: "المسيح الدجال (وصفهم لنابليون عام 1805)", level: "C1", note: "Used dramatically by Anna Pavlovna to denounce Napoleon" },
    disconcerted: { ar: "مرتبك / منزعج بشكل مفاجئ", level: "C1", note: "Unsettled or thrown off balance" },
    virulent: { ar: "لاذع / شديد السمّية والعدائية", level: "C2", note: "Bitterly hostile or intensely sharp" },
    infamies: { ar: "مخازٍ / جرائم مشينة", level: "C2", note: "Evil or wicked acts bringing disgrace" },
    perpetrated: { ar: "اقترف / ارتكب (جرماً)", level: "C1", note: "Carried out a harmful or illegal act" },
    complacently: { ar: "برضاً ذاتي مريح / بتعالٍ هادئ", level: "C1", note: "With smug or uncritical satisfaction" },
    discerned: { ar: "أُدرِك / لوحِظ بدقة", level: "C1", note: "Perceived or recognized subtly" },
    listless: { ar: "فاتر / عديم الحماس والطاقة", level: "C2", note: "Lacking energy or enthusiasm" },
    languidly: { ar: "بفتور وتراخٍ متعمّد", level: "C2", note: "Slowly and without vigor" },
    vocation: { ar: "رسالة حياتية / دعوة مهنية", level: "C1", note: "A strong feeling of suitability for a calling" },
    wearisome: { ar: "مُضجر / مُتعب للروح", level: "C1", note: "Causing one to feel tired or bored" },
    patronizing: { ar: "متعالٍ بلطف مصطنع", level: "C1", note: "Treating others with apparent kindness that betrays superiority" },
    forsake: { ar: "يتخلى عن / يهجر", level: "C2", note: "Abandon or leave entirely" },
    grandee: { ar: "عظيم من كبار النبلاء", level: "C2", note: "A nobleman of the highest rank" },
    hierarchy: { ar: "تراتبية هرمية / سلّم المراتب", level: "C1", note: "System of ranked status" },
    accorded: { ar: "مُنِح / خُصّص له", level: "C1", note: "Given or granted formally" },
    tedious: { ar: "رتيب وممل للغاية", level: "C1", note: "Too long, slow, or dull" },
    grimace: { ar: "تكشيرة انزعاج أو اشمئزاز", level: "C1", note: "An ugly, twisted expression of disgust or pain" },
    garret: { ar: "علّية ضيقة تحت السقف", level: "C2", note: "A top-floor or attic room, typically small and dismal" },
    abject: { ar: "ذليل / بائس للغاية", level: "C2", note: "Experienced to the maximum degree; utterly degraded" },
    hypochondria: { ar: "وسواس مرضي / قلق مفرط", level: "C2", note: "Abnormal anxiety about one's health" },
    deliberations: { ar: "مداولات / تخطيط متأنٍّ", level: "C1", note: "Long and careful consideration or discussion" },
    eclipses: { ar: "يتفوق على / يحجب بريقه", level: "C1", note: "Deprives of significance by outshining" },
    predominates: { ar: "يهيمن / يغلب", level: "C1", note: "Is the strongest or main element" },
    distinction: { ar: "فارق دقيق / تمييز جوهري", level: "C1", note: "A clear difference or contrast between similar things" }
  };

  const BOOKS = [
    {
      id: "war_and_peace",
      gutenbergId: 2600,
      title: "War and Peace",
      titleAr: "الحرب والسلام",
      author: "Leo Tolstoy",
      authorAr: "ليو تولستوي",
      year: "1869",
      level: "C1–C2",
      audioHrs: "61h audio",
      coverImg: "assets/classics/wp_ch1.jpg",
      sourceUrl: "https://grandoldbooks.com/read/war-and-peace/1/book-one-part-1/1/antichrist-in-petersburg",
      totalChaptersHint: 365,
      chapters: [
        {
          id: "b1_p1_c1",
          part: "Book One • Part 1",
          num: 1,
          title: "Antichrist in Petersburg",
          titleAr: "المسيح الدجال في بطرسبرغ — أمسية آنا بافلوفنا (يوليو 1805)",
          img: "assets/classics/wp_ch1.jpg",
          imgCaption: "Anna Pávlovna Schérer's candlelit St. Petersburg drawing room, July 1805 — Prince Vasíli Kurágin arrives first.",
          readMin: 11,
          pages: 8,
          summaryAr: "تفتتح الرواية في صالون آنا بافلوفنا شيرير الأرستقراطي بسانت بطرسبرغ عام 1805، حيث تهاجم نابليون وتناقش مع الأمير فاسيلي كوراغين مستقبل أوروبا ومصالح أبنائه الأرستقراطية.",
          paragraphs: [
            {
              en: "“Well, Prince, so Genoa and Lucca are now just family estates of the Buonapartes. But I warn you, if you don’t tell me that this means war, if you still try to defend the infamies and horrors perpetrated by that Antichrist—I really believe he is Antichrist—I will have nothing more to do with you and you are no longer my friend, no longer my ‘faithful slave,’ as you call yourself! But how do you do? I see I have frightened you—sit down and tell me all the news.”",
              ar: "«حسناً يا أمير، إذن صارت جنوة ولوكا الآن مجرد إقطاعات عائلية لآل بونابرت! لكنني أحذرك: إن لم تقل لي إن هذا يعني الحرب، وإن ظللت تحاول تبرير الفظائع والأهوال التي يرتكبها ذلك الدجال — فأنا أؤمن حقاً أنه الدجال — فلن يكون بيني وبينك أي شأن بعد اليوم، ولن تعود صديقي ولا «عبدي المخلص» كما تسمي نفسك! ولكن كيف حالك؟ أرى أنني أخفتك — اجلس وحدّثني بكل الأخبار.»"
            },
            {
              en: "It was in July, 1805, and the speaker was the well-known Anna Pávlovna Schérer, maid of honor and favorite of the Empress Márya Fëdorovna. With these words she greeted Prince Vasíli Kurágin, a man of high rank and importance, who was the first to arrive at her reception. Anna Pávlovna had had a cough for some days. She was, as she said, suffering from la grippe; grippe being then a new word in St. Petersburg, used only by the elite.",
              ar: "كان ذلك في يوليو عام 1805، والمتحدثة هي آنا بافلوفنا شيرير الشهيرة، وصيفة الشرف والمقرّبة من الإمبراطورة ماريا فيودوروفنا. بهذه الكلمات استقبلت الأمير فاسيلي كوراغين، الرجل ذو المكانة الرفيعة والنفوذ، والذي كان أول الواصلين إلى أمسيتها. كانت آنا بافلوفنا تعاني سعالاً منذ بضعة أيام؛ أو كما كانت تقول، كانت مصابة بـ «لا غريب» (الإنفلونزا)، وكانت تلك كلمة جديدة آنذاك في سانت بطرسبرغ لا يستخدمها إلا علية القوم."
            },
            {
              en: "All her invitations without exception, written in French, and delivered by a scarlet-liveried footman that morning, ran as follows: “If you have nothing better to do, Count (or Prince), and if the prospect of spending an evening with a poor invalid is not too terrible, I shall be very charmed to see you tonight between seven and ten—Annette Schérer.”",
              ar: "وقد جاءت جميع دعواتها بلا استثناء مكتوبة بالفرنسية، وحملها خادم يرتدي زياً قرمزيّاً في ذلك الصباح، ونصّها: «إن لم يكن لديك ما هو أفضل لتفعله يا كونت (أو يا أمير)، وإن لم تكن فكرة قضاء أمسية مع مريضة مسكينة أمراً مريعاً جداً، فسأكون مسرورة للغاية برؤيتك الليلة بين السابعة والعاشرة — أنيت شيرير.»"
            },
            {
              en: "“Heavens! what a virulent attack!” replied the prince, not in the least disconcerted by this reception. He had just entered, wearing an embroidered court uniform, knee breeches, and shoes, and had stars on his breast and a serene expression on his flat face. He spoke in that refined French in which our grandfathers not only spoke but thought, and with the gentle, patronizing intonation natural to a man of importance who had grown old in society and at court.",
              ar: "أجاب الأمير غير مرتبك على الإطلاق من هذا الاستقبال العاصف: «يا إلهي! يا له من هجوم لاذع!» كان قد دخل للتو مرتدياً زي البلاط المطرز وسروال الركبة والأحذية الرسمية، وعلى صدره أوسمة النجوم، وتعلو وجهه العريض تعبيرات هادئة. وتحدث بتلك الفرنسية الراقية التي لم يكن أجدادنا يتكلمون بها فحسب بل يفكرون بها أيضاً، وبنبرة لطيفة متعالية تليق برجل ذي شأن شابَ في أروقة المجتمع والبلاط."
            },
            {
              en: "He went up to Anna Pávlovna, kissed her hand, presenting to her his bald, scented, and shining head, and complacently seated himself on the sofa. “First of all, dear friend, tell me how you are. Set your friend’s mind at rest,” said he without altering his tone, beneath the politeness and affected sympathy of which indifference and even irony could be discerned.",
              ar: "تقدّم نحو آنا بافلوفنا وقبّل يدها وهو يحني أمامها رأسه الأصلع المعطّر اللامع، ثم جلس برضاً على الأريكة وقال دون أن يغيّر نبرته التي كان يشفّ من تحت أدبها وتعاطفها المتكلّف قدرٌ من اللامبالاة بل والسخرية: «أولاً يا صديقتي العزيزة، أخبريني كيف حالكِ؟ طمئني بال صديقك.»"
            },
            {
              en: "“Can one be well while suffering morally? Can one be calm in times like these if one has any feeling?” said Anna Pávlovna. “You are staying the whole evening, I hope?” “And the fete at the English ambassador’s? Today is Wednesday. I must put in an appearance there,” said the prince. “My daughter is coming for me to take me there.”",
              ar: "قالت آنا بافلوفنا: «وهل يمكن للمرء أن يكون بخير وهو يتألم معنوياً؟ وهل يمكن أن يهدأ بال أحد في أزمنة كهذه إن كان لديه ذرة شعور؟ أرجو أن تبقى طوال الأمسية؟» فأجاب الأمير: «وماذا عن الحفل في سفارة إنجلترا؟ اليوم الأربعاء، لا بد أن أظهر هناك؛ ابنتي قادمة لتأخذني إليه.»"
            },
            {
              en: "“I thought today’s fete had been canceled. I confess all these festivities and fireworks are becoming wearisome.” “If they had known that you wished it, the entertainment would have been put off,” said the prince, who, like a wound-up clock, by force of habit said things he did not even wish to be believed.",
              ar: "فقالت: «ظننت أن حفل اليوم قد أُلغي؛ أعترف أن كل هذه الاحتفالات والألعاب النارية باتت مملة.» فأجاب الأمير — الذي كان كالساعة المعبّأة يقول بحكم العادة مجاملات لا يرجو حتى أن يصدقها أحد —: «لو علموا أنكِ ترغبين في ذلك لأجّلوا الحفل فوراً.»"
            },
            {
              en: "“Don’t tease! Well, and what has been decided about Novosíltsev’s dispatch? You know everything.” “What can one say about it?” replied the prince in a cold, listless tone. “What has been decided? They have decided that Buonaparte has burnt his boats, and I believe that we are ready to burn ours.”",
              ar: "قالت: «لا تمازحني! حسناً، ماذا تقرّر بشأن برقية نوفوسيلتسيف؟ أنت تعرف كل شيء.» فردّ الأمير بنبرة باردة فاترة: «ماذا عسى المرء أن يقول؟ لقد قرروا أن بونابرت قد أحرق سفنه، وأعتقد أننا مستعدون لإحراق سفننا أيضاً.»"
            },
            {
              en: "Prince Vasíli always spoke languidly, like an actor repeating a stale part. Anna Pávlovna Schérer on the contrary, despite her forty years, overflowed with animation and impulsiveness. To be an enthusiast had become her social vocation and, sometimes even when she did not feel like it, she became enthusiastic in order not to disappoint the expectations of those who knew her.",
              ar: "كان الأمير فاسيلي يتحدث دائماً بفتور كممثل يردد دوراً مستهلكاً، وعلى النقيض تماماً كانت آنا بافلوفنا شيرير — رغم بلوغها الأربعين — تفيض بالحيوية والاندفاع. لقد صار الحماس رسالتها الاجتماعية؛ فكانت تتحمس أحياناً حتى حين لا تشعر بذلك، فقط كي لا تخيّب توقعات من يعرفونها."
            },
            {
              en: "“Oh, don’t speak to me of Austria. Perhaps I don’t understand things, but Austria never has wished, and does not wish, for war. She is betraying us! Russia alone must save Europe. Our gracious sovereign recognizes his high vocation and will be true to it. That is the one thing I have faith in! Our good and wonderful sovereign has to perform the noblest role on earth, and he is so virtuous and noble that God will not forsake him.”",
              ar: "«أوه، لا تحدثني عن النمسا! ربما لا أفهم السياسة، لكن النمسا لم تُرد الحرب قط ولا تريدها الآن؛ إنها تخوننا! روسيا وحدها يجب أن تنقذ أوروبا. إن مليكنا الكريم يدرك رسالته السامية وسيبقى وفياً لها — هذا هو الشيء الوحيد الذي أؤمن به! على مليكنا الطيب الرائع أن يؤدي أنبل دور على وجه الأرض، وهو من الفضيلة والنبل بحيث لن يتخلى الله عنه.»"
            }
          ],
          quiz: [
            {
              q: "Why does Anna Pávlovna spell Napoleon's surname as 'Buonaparte'?",
              opts: ["She forgot the French spelling", "To subtly belittle him by emphasizing his Corsican/Italian origins", "Because she is speaking Italian", "It was his official imperial title"],
              ans: 1,
              exp: "C1 Nuance: Russian aristocrats deliberately used the older Italian form 'Buonaparte' to portray Napoleon as an illegitimate foreign usurper."
            },
            {
              q: "What does the word 'disconcerted' mean in 'not in the least disconcerted by this reception'?",
              opts: ["Delighted and flattered", "Unsettled, embarrassed, or thrown off balance", "Exhausted from travel", "Furious and aggressive"],
              ans: 1,
              exp: "C1 Vocabulary: 'Disconcerted' means unsettled or ruffled—Prince Vasíli remains completely calm and unbothered."
            },
            {
              q: "How does Tolstoy contrast Prince Vasíli and Anna Pávlovna?",
              opts: ["Both are equally passionate reformers", "Vasíli speaks languidly like a bored actor, while Anna performs constant enthusiasm", "Anna is shy and silent while Vasíli dominates", "Vasíli supports war passionately while Anna opposes it"],
              ans: 1,
              exp: "C1 Inference: Tolstoy highlights their theatricality—Vasíli's 'wound-up clock' languidness vs. Anna's curated 'social vocation' of enthusiasm."
            }
          ]
        },
        {
          id: "b1_p1_c2",
          part: "Book One • Part 1",
          num: 2,
          title: "The Salon Fills & Pierre's Arrival",
          titleAr: "امتلاء الصالون ووصول بيير بيزوخوف",
          img: "assets/classics/wp_ch2.jpg",
          imgCaption: "Pierre Bezúkhov steps across the threshold of Petersburg's most glittering aristocratic salon.",
          readMin: 9,
          pages: 6,
          summaryAr: "تتوافد الشخصيات الأرستقراطية إلى صالون آنا بافلوفنا، ويدخل الشاب الضخم الخجول بيير بيزوخوف — الابن غير الشرعي لأحد أغنى نبلاء روسيا — مسبباً قلقاً خفياً للمضيفة بسبب صراحته وعفويته.",
          paragraphs: [
            {
              en: "Anna Pávlovna’s drawing room was gradually filling. The highest Petersburg society was assembled there: people differing widely in age and character but alike in the social circle to which they belonged. Prince Vasíli’s daughter, the beautiful Hélène, came to take her father to the ambassador’s entertainment; she wore a ball dress and her badge as maid of honor.",
              ar: "أخذ صالون آنا بافلوفنا يمتلئ تدريجياً؛ فقد اجتمعت فيه أرقى نخبة بطرسبرغ: أناس يختلفون كثيراً في العمر والطبع، لكنهم متشابهون في الطبقة الاجتماعية التي ينتمون إليها. وجاءت هيلين الجميلة ابنة الأمير فاسيلي لتصحب والدها إلى حفل السفير، وهي ترتدي فستان سهرة وشارة وصيفة الشرف."
            },
            {
              en: "The youthful little Princess Bolkónskaya, known as la femme la plus séduisante de Pétersbourg, was also there. She was married the previous winter, and being pregnant did not go to any large gatherings, but only to small receptions. Prince Hippolyte, the son of Prince Vasíli, came with Mortemart, whom he introduced.",
              ar: "كما حضرت الأميرة الشابة الصغيرة بولكونسكايا المعروفة بأنها «أكثر نساء بطرسبرغ سحراً»، وقد تزوجت في الشتاء الماضي ولأنها حامل لم تكن تحضر الحفلات الكبرى بل تقتصر على الأمسيات الصغيرة. وجاء الأمير هيبوليت ابن الأمير فاسيلي برفقة مورتيمار الذي قدّمه للحاضرين."
            },
            {
              en: "Just then another visitor entered the drawing room: Prince Andrew’s friend, Pierre, the illegitimate son of Count Bezúkhov. He was a stout, heavily built young man with close-cropped hair, spectacles, the light-colored breeches fashionable at that time, a very high ruffle, and a brown dress coat. This stout young man was an illegitimate son of Count Bezúkhov, a well-known grandee of Catherine’s time who now lay dying in Moscow.",
              ar: "وفي تلك اللحظة دخل زائر آخر إلى الصالون: بيير، صديق الأمير أندريه والابن غير الشرعي للكونت بيزوخوف. كان شاباً ممتلئ البنية ضخم الجثة، قصير الشعر، يرتدي نظارة وسروالاً فاتحاً على الموضة ومعطف سهرة بنيّاً. وكان أبوه الكونت بيزوخوف من أشهر عظماء عهد كاترين، وهو يحتضر الآن في موسكو."
            },
            {
              en: "Pierre had not yet entered either the military or civil service, as he had only just returned from abroad where he had been educated, and this was his first appearance in society. Anna Pávlovna greeted him with the nod she accorded to the lowest hierarchy in her drawing room. But in spite of this lowest-grade greeting, a look of anxiety and fear, as at the sight of something too large and unsuited to the place, came over her face when she saw Pierre enter.",
              ar: "لم يكن بيير قد التحق بعد بالخدمة العسكرية أو المدنية لأنه عاد للتو من الخارج حيث تلقى تعليمه، وكان هذا أول ظهور له في المجتمع. استقبلته آنا بافلوفنا بتلك الإيماءة التي تخصّ بها أدنى المراتب في صالونها؛ لكن رغم ذلك الاستقبال البارد، ارتسمت على وجهها نظرة قلق وخوف — كمن يرى شيئاً أضخم وأكثر غرابة مما يناسب المكان — حين رأت بيير يدخل."
            },
            {
              en: "Though he was certainly rather bigger than the other men in the room, her anxiety could only have reference to the clever though shy, but observant and natural, expression which distinguished him from everyone else in that drawing room. “It is very good of you, Monsieur Pierre, to come and visit a poor invalid,” Anna Pávlovna said to him, exchanging an alarmed glance with her aunt as she conducted him to her.",
              ar: "ورغم أنه كان بالفعل أضخم قامةً من سائر الرجال في القاعة، فإن قلقها كان نابعاً من تلك النظرة الذكية الخجولة — المتأملة والعفوية في آنٍ واحد — التي ميّزته عن كل من في الصالون. قالت له وهي تتبادل نظرة قلقة مع عمتها: «لطفٌ كبير منك يا مسيو بيير أن تأتي لزيارة مريضة مسكينة.»"
            }
          ],
          quiz: [
            {
              q: "Why did Anna Pávlovna feel 'anxiety and fear' upon seeing Pierre enter?",
              opts: ["He was rude and shouted at guests", "His natural, observant, unscripted demeanor clashed with the artificial salon etiquette", "He was an officer in Napoleon's army", "He refused to speak French"],
              ans: 1,
              exp: "C1 Analysis: Anna feared authentic, spontaneous behavior that could disrupt her carefully choreographed aristocratic conversation."
            }
          ]
        },
        {
          id: "b1_p1_c3",
          part: "Book One • Part 1",
          num: 3,
          title: "Prince Andrew Arrives",
          titleAr: "وصول الأمير أندريه بولكونسكي",
          img: "assets/classics/wp_ch3.jpg",
          imgCaption: "By the palace window overlooking twilight St. Petersburg, Prince Andrew's weary reserve melts into a genuine smile for Pierre.",
          readMin: 10,
          pages: 7,
          summaryAr: "يدخل الأمير أندريه بولكونسكي بملامحه الحادة ونظرته الساخرة الملل من حياة الصالونات الفارغة، لكنه يبتسم بصدق ودفء حين يلتقي بصديقه بيير.",
          paragraphs: [
            {
              en: "Anna Pávlovna’s reception was in full swing. The spindles hummed steadily and ceaselessly on all sides. With the exception of the aunt, beside whom sat only one elderly lady, who with her thin careworn face was rather out of place in this brilliant society, the whole company had settled into three groups.",
              ar: "كانت أمسية آنا بافلوفنا في أوجها؛ وكانت المغازل الاجتماعية تدور بثبات ولا تتوقف من كل جانب. وباستثناء العمة التي لم يجلس بجانبها سوى سيدة مسنة ذات وجه نحيل متعب بدا غريباً عن هذا المجتمع البراق، توزّع الحضور جميعاً في ثلاث مجموعات."
            },
            {
              en: "Just then a handsome young man of medium height, with firm, clear-cut features, entered the drawing room. Everything about him, from his weary, bored expression to his quiet, measured step, offered a most striking contrast to his quiet, little wife. It was evident that he not only knew everyone in the drawing room, but had found them to be so tiresome that it wearied him to look at or listen to them.",
              ar: "وفي تلك اللحظة دخل الصالون شاب وسيم متوسط القامة، ذو ملامح حازمة واضحة القسمات. كان كل شيء فيه — من تعبيره المتعب المليء بالسأم إلى خطواته الهادئة المتزنة — يشكّل تناقضاً صارخاً مع زوجته الصغيرة المفعمة بالحيوية. وكان واضحاً أنه لا يعرف الجميع في الصالون فحسب، بل وجدهم من السخف والملل بحيث يرهقه حتى النظر إليهم أو الاستماع لحديثهم."
            },
            {
              en: "And among all these faces that he found so tedious, none seemed to bore him so much as that of his pretty wife. He turned away from her with a grimace that distorted his handsome face, kissed Anna Pávlovna’s hand, and screwing up his eyes scanned the whole company.",
              ar: "وبين كل تلك الوجوه التي وجدها مملة، لم يكن يضجره شيء بقدر وجه زوجته الجميلة؛ فأشاح عنها بتكشيرة شوهت ملامحه الوسيمة، وقبّل يد آنا بافلوفنا، ثم ضيّق عينيه وهو يتفحص الحاضرين."
            },
            {
              en: "“You are off to the war, Prince?” said Anna Pávlovna. “General Kutúzov,” said Bolkónski, speaking French and stressing the last syllable of the general’s name like a Frenchman, “has been pleased to take me as an aide-de-camp...” “And Lise, your wife?” “She will go to the country.”",
              ar: "قالت آنا بافلوفنا: «أذاهبٌ إلى الحرب يا أمير؟» فأجاب بولكونسكي بالفرنسية: «لقد تفضّل الجنرال كوتوزوف باختياري ياوراً له...» فسألت: «وليز، زوجتك؟» فأجاب باقتضاب: «ستذهب إلى الريف.»"
            },
            {
              en: "Suddenly Prince Andrew’s face changed completely as his eyes met Pierre’s. His smile became surprisingly kind, pleasant, and sincere. “Well, are you still thinking of what career to choose?” he asked Pierre warmly, as the two friends drew aside from the glittering, artificial crowd to speak freely.",
              ar: "وفجأة تغيّر وجه الأمير أندريه تماماً حين التقت عيناه بعيني بيير؛ فصارت ابتسامته طيبة ولطيفة وصادقة على نحو مدهش، وسأل بيير بدفء وهما ينتحيان جانباً بعيداً عن الزحام البراق المتصنّع ليتحدثا بحرية: «حسناً، هل ما زلت تفكر أي مسار ستختار لحياتك؟»"
            }
          ],
          quiz: [
            {
              q: "What makes Prince Andrew's expression change completely?",
              opts: ["Anna Pávlovna's compliment", "News of Napoleon's defeat", "Meeting the eyes of his genuine friend, Pierre", "His wife entering the salon"],
              ans: 2,
              exp: "C1 Character Insight: Amidst aristocratic artificiality, Andrew's sincere warmth emerges exclusively with Pierre."
            }
          ]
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
      level: "C1",
      audioHrs: "22h audio",
      coverImg: "assets/classics/book_crime.jpg",
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 39,
      chapters: [
        {
          id: "cp_1",
          part: "Part I",
          num: 1,
          title: "The Heat of July in Petersburg",
          titleAr: "قيظ يوليو في بطرسبرغ — خروج راسكولنيكوف",
          img: "assets/classics/book_crime.jpg",
          imgCaption: "A brooding student walks along a sun-baked St. Petersburg canal bridge at dusk, July 1865.",
          readMin: 10,
          pages: 7,
          summaryAr: "يخرج الطالب الفقير راسكولنيكوف من غرفته الضيقة في بطرسبرغ وهو غارق في أفكاره القلقة متجنباً صاحبة السكن.",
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
      id: "pride_and_prejudice",
      gutenbergId: 1342,
      title: "Pride and Prejudice",
      titleAr: "كبرياء وتحامل",
      author: "Jane Austen",
      authorAr: "جين أوستن",
      year: "1813",
      level: "B2–C1",
      audioHrs: "13h audio",
      coverImg: "assets/classics/book_pride.jpg",
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 61,
      chapters: [
        {
          id: "pp_1",
          part: "Volume I",
          num: 1,
          title: "A Truth Universally Acknowledged",
          titleAr: "حقيقة معترف بها عالمياً — وصول السيد بينغلي",
          img: "assets/classics/book_pride.jpg",
          imgCaption: "An English Regency country estate bathed in golden evening light.",
          readMin: 6,
          pages: 4,
          summaryAr: "تبدأ جين أوستن بأشهر جملة ساخرة في الأدب الإنجليزي وحوار لاذع بين السيد والسيدة بينيت حول الجار الثري الجديد.",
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
      level: "C1",
      audioHrs: "5h audio",
      coverImg: "assets/classics/book_meditations.jpg",
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 12,
      chapters: [
        {
          id: "med_1",
          part: "Book II",
          num: 1,
          title: "Begin the Morning by Saying to Thyself",
          titleAr: "ابدأ صباحك بمخاطبة نفسك — الحكمة الرواقية",
          img: "assets/classics/book_meditations.jpg",
          imgCaption: "By oil lamp inside an imperial campaign tent on the northern frontier, Marcus Aurelius writes to himself.",
          readMin: 5,
          pages: 3,
          summaryAr: "مذكرة الإمبراطور الفيلسوف اليومية للتحكم في الانفعالات والتعامل بحكمة وهدوء مع ضغوط القيادة والناس.",
          paragraphs: [
            { en: "Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil.", ar: "ابدأ صباحك بقولك لنفسك: سألتقي اليوم بالفضولي والجاحد والمتعجرف والمخادع والحسود والمنغلق. وكل ذلك يقع منهم بسبب جهلهم بحقيقة الخير والشر." },
            { en: "You have power over your mind—not outside events. Realize this, and you will find strength.", ar: "أنت تملك السيطرة على عقلك لا على الأحداث الخارجية؛ أدرك هذه الحقيقة وستجد القوة الحقيقية." }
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
      level: "B2–C1",
      audioHrs: "2h audio",
      coverImg: "assets/classics/book_artofwar.jpg",
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 13,
      chapters: [
        {
          id: "aow_1",
          part: "Chapter I",
          num: 1,
          title: "Laying Plans",
          titleAr: "وضع الخطط والتقدير الاستراتيجي",
          img: "assets/classics/book_artofwar.jpg",
          imgCaption: "Misty mountain ridges overlooking a serene river valley — classical Chinese strategic reflection.",
          readMin: 6,
          pages: 4,
          summaryAr: "المبادئ الخمسة للاستراتيجية والتخطيط قبل أي تحرك — ممتاز لمفردات القيادة والإدارة العليا C1.",
          paragraphs: [
            { en: "Sun Tzu said: The art of war is of vital importance to the State. It is a matter of life and death, a road either to safety or to ruin. Hence it is a subject of inquiry which can on no account be neglected.", ar: "قال سون تزو: فن الحرب ذو أهمية حيوية للدولة؛ إنه مسألة حياة أو موت، وطريق إما إلى السلامة أو إلى الهلاك، ولذلك فهو موضوع دراسة لا يجوز إهماله بأي حال." },
            { en: "The art of war, then, is governed by five constant factors, to be taken into account in one’s deliberations, when seeking to determine the conditions obtaining in the field.", ar: "وبناءً على ذلك، تحكم فنَّ الحرب خمسة عوامل ثابتة يجب أخذها في الحسبان عند التخطيط لتقدير ظروف الميدان." }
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
      level: "B2–C1",
      audioHrs: "52h audio",
      coverImg: "assets/classics/book_montecristo.jpg",
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 117,
      chapters: [
        {
          id: "mc_1",
          part: "Chapter 1",
          num: 1,
          title: "Marseilles — The Arrival",
          titleAr: "مرسيليا — وصول السفينة «فرعون»",
          img: "assets/classics/book_montecristo.jpg",
          imgCaption: "The three-masted Pharaon enters Marseille harbor past the sunlit limestone fortress of Château d'If.",
          readMin: 9,
          pages: 6,
          summaryAr: "وصول الشاب إدموند دانتيس إلى ميناء مرسيليا عام 1815 وبداية أعظم قصة صبر وتخطيط في الأدب العالمي.",
          paragraphs: [
            { en: "On the 24th of February, 1815, the look-out at Notre-Dame de la Garde signalled the three-master, the Pharaon from Smyrna, Trieste, and Naples.", ar: "في الرابع والعشرين من فبراير عام 1815، أعلن برج المراقبة في نوتردام دو لا غارد قدوم السفينة ذات الصواري الثلاث «فرعون» القادمة من إزمير وترييستي ونابولي." },
            { en: "As usual, a pilot put off immediately, and rounding the Château d’If, got on board the vessel between Cape Morgion and Rion island.", ar: "وكالعادة، انطلق مرشد بحري فوراً ودار حول قلعة «إيف» وصعد على متن السفينة بين رأس مورجيون وجزيرة ريون." }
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
      level: "B2–C1",
      audioHrs: "11h audio",
      coverImg: "assets/classics/book_sherlock.jpg",
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 12,
      chapters: [
        {
          id: "sh_1",
          part: "Adventure I",
          num: 1,
          title: "A Scandal in Bohemia",
          titleAr: "فضيحة في بوهيميا — فن الملاحظة والاستنتاج",
          img: "assets/classics/book_sherlock.jpg",
          imgCaption: "Gaslamp mist along Victorian Baker Street as a hansom cab draws near 221B.",
          readMin: 12,
          pages: 9,
          summaryAr: "الفرق الشهير بين «الرؤية» و«الملاحظة الدقيقة» — نص إنجليزي رائع لبناء دقة القراءة الاستنتاجية C1.",
          paragraphs: [
            { en: "To Sherlock Holmes she is always THE woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex.", ar: "بالنسبة لشيرلوك هولمز، كانت دائماً «المرأة»؛ ونادراً ما سمعته يذكرها بأي اسم آخر، ففي عينيه كانت تتفوق على سائر بنات جنسها." },
            { en: "“You see, but you do not observe. The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room. How many are there?”", ar: "«أنت ترى لكنك لا تلاحظ، والفرق واضح! على سبيل المثال، لقد رأيت مراراً الدرجات التي تصعد من الردهة إلى هذه الغرفة — كم عددها؟»" }
          ],
          quiz: []
        }
      ]
    }
  ];

  let st = (() => {
    try {
      return Object.assign({
        bookId: "war_and_peace",
        chIdx: 0,
        showAr: true,
        theme: "parchment",
        layout: "single", // single | spread | cinema
        font: "source_serif",
        fontSize: 1.12,
        lineHeight: 1.92,
        pageWidth: 740,
        readRate: 0.96,
        doneChapters: {},
        wordStatus: {},
        highlights: {}, // "book:ch:pIdx" -> { color, text, bookTitle, chTitle }
        quizPicks: {}
      }, JSON.parse(localStorage.getItem(STORE_KEY) || "{}"));
    } catch (_) {
      return { bookId: "war_and_peace", chIdx: 0, showAr: true, theme: "parchment", layout: "single", font: "source_serif", fontSize: 1.12, lineHeight: 1.92, pageWidth: 740, readRate: 0.96, doneChapters: {}, wordStatus: {}, highlights: {}, quizPicks: {} };
    }
  })();

  let hostEl = null;
  let selectedWord = null;
  let selectedChar = null;
  let drawerMode = ""; // "" | "toc" | "chars" | "highlights" | "design" | "shelf"
  let activeParaIdx = -1;
  let cinemaIdx = 0;
  let readAlongActive = false;
  let loadingFullBook = false;
  let translatingParaIdx = -1;
  const dynamicBooks = {};

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }
  function getBook() { return BOOKS.find((b) => b.id === st.bookId) || BOOKS[0]; }
  function getChapters(book) {
    const dyn = dynamicBooks[book.id];
    return (dyn && dyn.length > book.chapters.length) ? dyn : book.chapters;
  }
  function getTheme() { return THEMES[st.theme] || THEMES.parchment; }
  function getFont() { return FONTS[st.font] || FONTS.source_serif; }

  function speak(text, onEnd) {
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(text, "en-GB", st.readRate || 0.96, { onEnd });
    } else if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = st.readRate || 0.96;
      if (onEnd) u.onend = onEnd;
      window.speechSynthesis.speak(u);
    }
  }

  function renderClickableWords(enText, useDropCap, th) {
    let didDropCap = false;
    return enText.split(/(\s+)/).map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.replace(/^[^A-Za-zÀ-ÿ'-]+|[^A-Za-zÀ-ÿ'-]+$/g, "");
      if (!clean || clean.length < 2) return esc(tok);
      const low = clean.toLowerCase();
      const isC1 = Boolean(C1_GLOSSARY[low]);
      const ws = st.wordStatus[low] || "";
      let style = "cursor:pointer;border-radius:4px;padding:0 2px;transition:background 0.14s;";
      if (ws === "known") style += "background:rgba(16,185,129,0.2);";
      else if (ws === "learning") style += "background:rgba(234,179,8,0.3);border-bottom:1.5px solid #eab308;";
      else if (isC1) style += `border-bottom:1.5px dotted ${th.accent};`;

      if (useDropCap && !didDropCap) {
        didDropCap = true;
        const m = tok.match(/^([^A-Za-z]*)([A-Za-z])(.*)$/);
        if (m) {
          const lead = m[1], first = m[2], rest = m[3];
          return `<span class="qr-word" style="${style}" onclick="QREADER.inspectWord('${esc(clean).replace(/'/g, "\\'")}')"><span style="float:left;font-size:3.25em;line-height:0.84;padding:4px 10px 0 0;font-family:'Source Serif 4','Amiri',Georgia,serif;font-weight:700;color:${th.accent};text-shadow:0 2px 10px rgba(184,134,11,0.22);">${esc(lead + first)}</span>${esc(rest)}</span>`;
        }
      }
      return `<span class="qr-word" style="${style}" onclick="QREADER.inspectWord('${esc(clean).replace(/'/g, "\\'")}')">${esc(tok)}</span>`;
    }).join("");
  }

  async function inspectWord(rawWord) {
    const clean = String(rawWord || "").trim();
    if (!clean) return;
    const low = clean.toLowerCase();
    const hit = C1_GLOSSARY[low];
    selectedWord = hit
      ? { word: clean, ar: hit.ar, level: hit.level, note: hit.note, loading: false }
      : { word: clean, ar: "⏳ جاري الترجمة الفورية...", level: "EN", note: "اضغط 🔊 للنطق أو ⭐ للحفظ في SRS", loading: true };
    if (!st.wordStatus[low]) { st.wordStatus[low] = "learning"; save(); }
    render();
    speak(clean);
    if (!hit) {
      try {
        const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|ar`).then((x) => x.json());
        const tr = r && r.responseData && r.responseData.translatedText;
        if (selectedWord && selectedWord.word.toLowerCase() === low) {
          selectedWord.ar = tr || "لم تتوفر ترجمة — اضغط 🔊 للنطق";
          selectedWord.loading = false;
          render();
        }
      } catch (_) {
        if (selectedWord && selectedWord.word.toLowerCase() === low) {
          selectedWord.ar = "اضغط 🔊 للنطق أو ⭐ للحفظ في SRS";
          selectedWord.loading = false;
          render();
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
    const book = getBook();
    const ch = getChapters(book)[st.chIdx];
    const p = ch && ch.paragraphs && ch.paragraphs[pIdx];
    if (!p || p.ar) return;
    translatingParaIdx = pIdx;
    render();
    try {
      const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(p.en.slice(0, 480))}&langpair=en|ar`).then((x) => x.json());
      p.ar = (r && r.responseData && r.responseData.translatedText) || "تعذّرت الترجمة اللحظية لهذه الفقرة.";
    } catch (_) {
      p.ar = "تعذّرت الترجمة اللحظية (تحقق من الاتصال).";
    } finally {
      translatingParaIdx = -1;
      render();
    }
  }

  function startReadAlong(startIdx) {
    const book = getBook();
    const ch = getChapters(book)[st.chIdx];
    if (!ch || !ch.paragraphs || !ch.paragraphs.length) return;
    readAlongActive = true;
    activeParaIdx = typeof startIdx === "number" ? startIdx : 0;
    cinemaIdx = activeParaIdx;
    render();
    const playNext = () => {
      if (!readAlongActive) return;
      const cur = ch.paragraphs[activeParaIdx];
      if (!cur) {
        readAlongActive = false;
        activeParaIdx = -1;
        render();
        toast("✅ انتهت القراءة الصوتية للفصل!", "ok");
        return;
      }
      cinemaIdx = activeParaIdx;
      render();
      const pEl = document.getElementById(`qrPara_${activeParaIdx}`);
      if (pEl) pEl.scrollIntoView({ behavior: "smooth", block: "center" });
      speak(cur.en, () => {
        if (!readAlongActive) return;
        activeParaIdx++;
        setTimeout(playNext, 350);
      });
    };
    playNext();
  }

  function stopReadAlong() {
    readAlongActive = false;
    activeParaIdx = -1;
    if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech();
    else if (window.speechSynthesis) window.speechSynthesis.cancel();
    render();
  }

  async function loadFullGutenbergBook() {
    const book = getBook();
    if (loadingFullBook) return;
    loadingFullBook = true;
    render();
    try {
      const gutUrl = `https://www.gutenberg.org/cache/epub/${book.gutenbergId}/pg${book.gutenbergId}.txt`;
      let raw = "";
      const endpoints = [
        !window.MADAR_IS_STATIC ? `/api/novel_text?id=${book.gutenbergId}` : "",
        `https://api.allorigins.win/raw?url=${encodeURIComponent(gutUrl)}`,
        `https://corsproxy.io/?${encodeURIComponent(gutUrl)}`
      ].filter(Boolean);
      for (const ep of endpoints) {
        try {
          const r = await fetch(ep);
          if (r.ok) {
            const txt = await r.text();
            if (txt && txt.length > 15000) { raw = txt; break; }
          }
        } catch (_) {}
      }
      if (!raw) throw new Error("تعذر جلب النص الكامل من Project Gutenberg حالياً");
      const sIdx = raw.indexOf("*** START OF");
      if (sIdx > -1) raw = raw.slice(raw.indexOf("\n", sIdx) + 1);
      const eIdx = raw.indexOf("*** END OF");
      if (eIdx > -1) raw = raw.slice(0, eIdx);
      const parts = raw.split(/\n(?=(?:CHAPTER\s+[IVXLCDM\d]+|BOOK\s+[A-Z]+|PART\s+[IVXLCDM\d]+))/i).filter((c) => c.trim().length > 400);
      const parsed = [];
      const curatedCount = book.chapters.length;
      book.chapters.forEach((c) => parsed.push(c));
      parts.slice(curatedCount, 140).forEach((chunk, i) => {
        const lines = chunk.trim().split(/\r?\n/);
        const heading = (lines[0] || `Chapter ${curatedCount + i + 1}`).trim().slice(0, 72);
        const body = lines.slice(1).join("\n").trim();
        const paras = body.split(/\n\s*\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter((p) => p.length > 25).slice(0, 28);
        if (!paras.length) return;
        const wc = paras.join(" ").split(/\s+/).length;
        parsed.push({
          id: `${book.id}_g_${curatedCount + i + 1}`,
          part: book.title,
          num: curatedCount + i + 1,
          title: heading,
          titleAr: `الفصل ${curatedCount + i + 1} من ${book.titleAr}`,
          img: book.coverImg,
          imgCaption: `${book.title} — ${heading}`,
          readMin: Math.max(3, Math.round(wc / 180)),
          pages: Math.max(2, Math.round(wc / 260)),
          summaryAr: "فصل كامل من النص الأصلي (Project Gutenberg) — اضغط أي كلمة للترجمة والنطق، أو اضغط «🌍 ترجم الفقرة» لأي فقرة!",
          paragraphs: paras.map((en) => ({ en, ar: "" })),
          quiz: []
        });
      });
      dynamicBooks[book.id] = parsed;
      toast(`📚 تم تحميل ${parsed.length} فصل كامل من «${book.title}» بنجاح!`, "ok");
    } catch (err) {
      toast(`⚠️ ${err.message || "تعذر تحميل باقي الفصول الآن"}`, "warn");
    } finally {
      loadingFullBook = false;
      render();
    }
  }

  function renderFiligree(color) {
    return `<div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0;opacity:0.78;color:${color};" aria-hidden="true">
      <span style="height:1px;width:54px;background:linear-gradient(90deg,transparent,${color});"></span>
      <span style="font-size:0.95rem;letter-spacing:0.25em;">✦ ❖ ✦</span>
      <span style="height:1px;width:54px;background:linear-gradient(270deg,transparent,${color});"></span>
    </div>`;
  }

  function renderDrawerPanel(book, chapters, th) {
    if (!drawerMode) return "";
    if (drawerMode === "design") {
      return `
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.96rem;">🎨 استوديو الثيمات والخطوط وتخطيط الكتاب (Grand Old Books Style)</strong>
            <button type="button" class="mini" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>

          <div style="margin-bottom:12px;">
            <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">1) اختر ثيم الكتاب (6 ثيمات فاخرة):</div>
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
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">2) شكل وتخطيط القراءة:</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="${st.layout === "single" ? "navy" : "mini"}" onclick="QREADER.setLayout('single')">📖 صفحة كتاب واحدة (Drop Cap)</button>
                <button type="button" class="${st.layout === "spread" ? "navy" : "mini"}" onclick="QREADER.setLayout('spread')">📑 صفحتان متقابلتان (EN | AR)</button>
                <button type="button" class="${st.layout === "cinema" ? "navy" : "mini"}" onclick="QREADER.setLayout('cinema')">🎬 وضع السينما الصوتي</button>
              </div>
            </div>
            <div>
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">3) نوع الخط الأدبي:</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${Object.values(FONTS).map((f) => `<button type="button" class="${st.font === f.id ? "navy" : "mini"}" style="font-family:${f.css};" onclick="QREADER.setFont('${f.id}')">${esc(f.label.split(" ")[0])}</button>`).join("")}
              </div>
            </div>
            <div>
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;color:${th.muted};">4) الحجم والتباعد والعرض:</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="mini" onclick="QREADER.stepFont(-0.08)">A-</button>
                <span style="font-size:0.78rem;font-weight:700;">${Math.round(st.fontSize * 100)}%</span>
                <button type="button" class="mini" onclick="QREADER.stepFont(0.08)">A+</button>
                <button type="button" class="mini" onclick="QREADER.cycleLineHeight()">↕ تباعد ${st.lineHeight}</button>
                <button type="button" class="mini" onclick="QREADER.cycleWidth()">↔ عرض ${st.pageWidth}px</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (drawerMode === "shelf") {
      return `
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.96rem;">🏛️ رفّ المكتبة المصوّرة (7 روائع عالمية برسومات أصلية)</strong>
            <button type="button" class="mini" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;">
            ${BOOKS.map((b) => `
              <div onclick="QREADER.selectBook('${b.id}')" style="cursor:pointer;border-radius:14px;overflow:hidden;background:${th.bg};border:2px solid ${b.id === book.id ? th.accent : th.border};transition:transform 0.16s;">
                <div style="height:118px;overflow:hidden;position:relative;">
                  <img src="${esc(b.coverImg)}" alt="${esc(b.title)}" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy" />
                  <span style="position:absolute;top:8px;left:8px;background:rgba(10,15,28,0.78);color:#fef08a;padding:2px 8px;border-radius:99px;font-size:0.68rem;font-weight:800;">${esc(b.level)} • ${esc(b.audioHrs)}</span>
                </div>
                <div style="padding:10px 12px;">
                  <div style="font-weight:800;font-size:0.9rem;direction:ltr;text-align:left;">${esc(b.title)}</div>
                  <div style="font-size:0.78rem;color:${th.accent};font-weight:700;">${esc(b.titleAr)}</div>
                  <div style="font-size:0.72rem;color:${th.muted};margin-top:2px;">${esc(b.authorAr)} • ${esc(b.year)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
    if (drawerMode === "toc") {
      return `
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:0.96rem;">📑 فهرس الفصول (${esc(book.title)} — ${chapters.length} فصل محمّل)</strong>
            <button type="button" class="mini" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;max-height:320px;overflow-y:auto;">
            ${chapters.map((c, idx) => `
              <button type="button" onclick="QREADER.selectChapter(${idx})" style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;text-align:right;cursor:pointer;background:${idx === st.chIdx ? th.arBg : th.bg};color:${th.ink};border:1.5px solid ${idx === st.chIdx ? th.accent : th.border};">
                ${c.img ? `<img src="${esc(c.img)}" alt="" style="width:48px;height:36px;object-fit:cover;border-radius:7px;flex:0 0 auto;" />` : ""}
                <div style="min-width:0;flex:1;">
                  <div style="font-size:0.72rem;color:${th.accent};font-weight:700;">${st.doneChapters[book.id + ":" + c.id] ? "✅ " : ""}${esc(c.part)} • Ch.${c.num} (${c.readMin} min · ${c.pages}p)</div>
                  <div style="font-weight:800;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:left;">${esc(c.title)}</div>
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
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.96rem;">👥 موسوعة الشخصيات المصوّرة (${esc(book.titleAr)})</strong>
            <button type="button" class="mini" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          ${chars.length ? `
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">
              ${chars.map((c) => `
                <div style="padding:14px;border-radius:14px;background:${th.bg};border:1.5px solid ${selectedChar === c.id ? th.accent : th.border};display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <img src="${esc(c.img)}" alt="${esc(c.name)}" style="width:68px;height:68px;border-radius:999px;object-fit:cover;border:2.5px solid ${th.accent};box-shadow:0 4px 14px rgba(0,0,0,0.22);flex:0 0 auto;" />
                    <div>
                      <div style="font-weight:900;font-size:0.92rem;direction:ltr;text-align:left;">${esc(c.name)}</div>
                      <div style="font-size:0.82rem;color:${th.accent};font-weight:700;">${esc(c.nameAr)}</div>
                      <div style="font-size:0.72rem;color:${th.muted};">${esc(c.roleAr)}</div>
                    </div>
                  </div>
                  <div style="font-size:0.8rem;line-height:1.68;">${esc(c.bioAr)}</div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    ${c.c1Words.map((w) => `<button type="button" class="mini" style="font-size:0.72rem;direction:ltr;" onclick="QREADER.inspectWord('${w}')">✨ ${w}</button>`).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `<div style="font-size:0.84rem;color:${th.muted};">موسوعة الشخصيات المصوّرة متوفرة بالكامل لرواية «الحرب والسلام» — واضغط على أي كلمة أو شخصية داخل النص للترجمة والنطق الفوري!</div>`}
        </div>
      `;
    }
    if (drawerMode === "highlights") {
      const items = Object.entries(st.highlights || {});
      return `
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:0.96rem;">🖍️ اقتباساتك وتظليلاتك الذهبية (${items.length})</strong>
            <button type="button" class="mini" onclick="QREADER.setDrawer('')">✕ إغلاق</button>
          </div>
          ${items.length ? items.map(([k, h]) => `
            <div style="padding:10px 12px;border-radius:11px;background:${th.bg};border-inline-start:4px solid ${h.color === "emerald" ? "#10b981" : (h.color === "rose" ? "#f43f5e" : "#eab308")};margin-bottom:8px;">
              <div style="font-size:0.72rem;color:${th.muted};margin-bottom:4px;">${esc(h.bookTitle)} • ${esc(h.chTitle)}</div>
              <div style="font-family:${getFont().css};font-size:0.88rem;direction:ltr;text-align:left;line-height:1.6;">“${esc(h.text)}...”</div>
              ${h.ar ? `<div style="font-size:0.8rem;margin-top:4px;opacity:0.86;">${esc(h.ar)}</div>` : ""}
              <div style="display:flex;gap:6px;margin-top:6px;">
                <button type="button" class="mini" onclick="QREADER.speakWord('${esc(h.text).replace(/'/g, "\\'")}')">🔊 استمع</button>
                <button type="button" class="mini" onclick="QREADER.deleteHighlight('${esc(k)}')">🗑️ حذف</button>
              </div>
            </div>
          `).join("") : `<div style="font-size:0.84rem;color:${th.muted};">لم تظلّل أي فقرة بعد — اضغط على زر <strong>🖍️</strong> بجانب أي فقرة لحفظها هنا!</div>`}
        </div>
      `;
    }
    return "";
  }

  function render(targetEl) {
    if (targetEl) hostEl = targetEl;
    const host = hostEl;
    if (!host) return;
    const book = getBook();
    const chapters = getChapters(book);
    if (st.chIdx >= chapters.length) st.chIdx = 0;
    const ch = chapters[st.chIdx];
    const th = getTheme();
    const font = getFont();
    const doneKey = `${book.id}:${ch.id}`;
    const isDone = Boolean(st.doneChapters[doneKey]);
    const doneCount = Object.keys(st.doneChapters).filter((k) => k.startsWith(book.id + ":") && st.doneChapters[k]).length;
    const pct = Math.min(100, Math.round(((st.chIdx + 1) / Math.max(1, chapters.length)) * 100));
    const chars = CHARACTERS[book.id] || [];
    const hlCount = Object.keys(st.highlights || {}).length;

    host.innerHTML = `
      <!-- TOP READING PROGRESS RIBBON -->
      <div style="height:4px;border-radius:99px;background:rgba(148,163,184,0.2);overflow:hidden;margin-bottom:10px;">
        <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,${th.accent},#10b981);transition:width 0.3s;"></div>
      </div>

      <!-- GRAND OLD BOOKS × MADAR EDITORIAL TOOLBAR -->
      <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};margin-bottom:12px;padding:12px 14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <img src="${esc(ch.img || book.coverImg)}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover;border:1.5px solid ${th.accent};flex:0 0 auto;" />
            <div style="min-width:0;">
              <div style="font-size:0.72rem;color:${th.accent};font-weight:800;letter-spacing:0.04em;">GRAND OLD BOOKS EDITION • ${esc(book.level)} • ${esc(book.audioHrs)}</div>
              <div style="font-weight:900;font-size:1.02rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(book.title)} — ${esc(book.titleAr)}</div>
            </div>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="${drawerMode === "shelf" ? "navy" : "mini"}" onclick="QREADER.setDrawer('shelf')">🏛️ المكتبة (${BOOKS.length})</button>
            <button type="button" class="${drawerMode === "toc" ? "navy" : "mini"}" onclick="QREADER.setDrawer('toc')">📑 الفصول (${chapters.length})</button>
            <button type="button" class="${drawerMode === "chars" ? "navy" : "mini"}" onclick="QREADER.setDrawer('chars')">👥 الشخصيات${chars.length ? ` (${chars.length})` : ""}</button>
            <button type="button" class="${drawerMode === "design" ? "navy" : "mini"}" onclick="QREADER.setDrawer('design')">🎨 الثيمات والخط (${esc(th.name)})</button>
            <button type="button" class="${drawerMode === "highlights" ? "navy" : "mini"}" onclick="QREADER.setDrawer('highlights')">🖍️ التظليلات (${hlCount})</button>
            <button type="button" class="mini" onclick="QREADER.loadFullBook()" ${loadingFullBook ? "disabled" : ""}>${loadingFullBook ? "⏳ جاري التحميل..." : `📥 كل الفصول (${book.totalChaptersHint}+)`}</button>
          </div>
        </div>

        <!-- QUICK AUDIO + LAYOUT + TRANSLATION STRIP -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:10px;border-top:1px solid ${th.border};">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${readAlongActive
              ? `<button type="button" class="navy mini" style="background:#dc2626;" onclick="QREADER.stopReadAlong()">⏹️ إيقاف القراءة الصوتية</button>`
              : `<button type="button" class="navy mini" onclick="QREADER.startReadAlong(0)">🎙️ استمع للفصل (Gradium Phonon 24kHz)</button>`}
            <button type="button" class="mini" onclick="QREADER.cycleRate()">⚡ ${st.readRate}×</button>
            <button type="button" class="mini" onclick="QREADER.toggleAr()">${st.showAr ? "🌍 العربية: ظاهرة" : "🌍 العربية: مخفية"}</button>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
            <!-- Inline Quick Theme Swatch Dots -->
            ${Object.values(THEMES).map((t) => `<button type="button" title="${esc(t.name)}" onclick="QREADER.setTheme('${t.id}')" style="width:22px;height:22px;border-radius:999px;background:${t.swatch};border:2.5px solid ${st.theme === t.id ? t.accent : "rgba(148,163,184,0.5)"};cursor:pointer;padding:0;box-shadow:${st.theme === t.id ? "0 0 0 2px " + t.accent : "none"};"></button>`).join("")}
            <span style="opacity:0.4;margin:0 2px;">|</span>
            <button type="button" class="${st.layout === "single" ? "navy" : "mini"}" style="padding:5px 9px;" title="صفحة كتاب" onclick="QREADER.setLayout('single')">📖</button>
            <button type="button" class="${st.layout === "spread" ? "navy" : "mini"}" style="padding:5px 9px;" title="صفحتان متقابلتان EN | AR" onclick="QREADER.setLayout('spread')">📑</button>
            <button type="button" class="${st.layout === "cinema" ? "navy" : "mini"}" style="padding:5px 9px;" title="وضع السينما الصوتي" onclick="QREADER.setLayout('cinema')">🎬</button>
          </div>
        </div>
      </div>

      ${renderDrawerPanel(book, chapters, th)}

      <!-- LIVE CLICK-ANY-WORD C1 INSPECTOR -->
      ${selectedWord ? `
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:2px solid ${th.accent};margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <span style="font-weight:900;font-size:1.1rem;direction:ltr;display:inline-block;font-family:${font.css};">${esc(selectedWord.word)}</span>
            <span class="mini-pill" style="margin-inline-start:6px;background:${th.accent};color:#09111f;font-weight:800;">${esc(selectedWord.level)}</span>
            <div style="font-size:0.94rem;font-weight:700;margin-top:3px;">${esc(selectedWord.ar)}</div>
            <div style="font-size:0.76rem;color:${th.muted};">${esc(selectedWord.note)}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mini navy" onclick="QREADER.speakWord('${esc(selectedWord.word).replace(/'/g, "\\'")}')">🔊 نطق Phonon</button>
            <button type="button" class="mini" onclick="QREADER.saveWord('${esc(selectedWord.word).replace(/'/g, "\\'")}','${esc(selectedWord.ar).replace(/'/g, "\\'")}')">⭐ حفظ في SRS</button>
            <button type="button" class="mini" onclick="QREADER.markKnown('${esc(selectedWord.word).replace(/'/g, "\\'")}')">✅ أتقنتها</button>
            <button type="button" class="mini" onclick="QREADER.clearWord()">✕</button>
          </div>
        </div>
      ` : ""}

      <!-- ==================== MAIN BOOK READING EXPERIENCE ==================== -->
      ${st.layout === "cinema" ? `
        <!-- CINEMA AUDIO-BOOK FOCUS MODE -->
        <div class="pro-card" style="background:linear-gradient(180deg,rgba(6,13,28,0.86),rgba(6,13,28,0.96)),url('${esc(ch.img || book.coverImg)}') center/cover no-repeat;color:#f8fafc;border:2px solid ${th.accent};border-radius:22px;padding:34px clamp(18px,4vw,48px);text-align:center;margin-bottom:14px;box-shadow:0 22px 60px rgba(0,0,0,0.45);">
          <div style="font-size:0.78rem;color:#fef08a;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;">🎬 CINEMA FOCUS • ${esc(ch.part)} • CHAPTER ${ch.num}: ${esc(ch.title)}</div>
          ${renderFiligree("#eab308")}
          <div style="max-width:760px;margin:20px auto;font-family:${font.css};font-size:${Math.min(1.55, st.fontSize + 0.2)}rem;line-height:1.9;direction:ltr;text-align:left;background:rgba(15,23,42,0.55);padding:24px 26px;border-radius:16px;border:1px solid rgba(234,179,8,0.35);">
            ${renderClickableWords((ch.paragraphs[cinemaIdx] || ch.paragraphs[0]).en, cinemaIdx === 0, THEMES.midnight)}
          </div>
          ${st.showAr && (ch.paragraphs[cinemaIdx] || ch.paragraphs[0]).ar ? `
            <div style="max-width:740px;margin:0 auto 20px;font-size:0.96rem;line-height:1.85;color:#fde68a;background:rgba(234,179,8,0.1);padding:14px 18px;border-radius:12px;">
              ${esc((ch.paragraphs[cinemaIdx] || ch.paragraphs[0]).ar)}
            </div>
          ` : ""}
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="mini" style="background:rgba(255,255,255,0.12);color:#fff;" onclick="QREADER.stepCinema(-1)" ${cinemaIdx <= 0 ? "disabled" : ""}>◀ الفقرة السابقة</button>
            <button type="button" class="navy" style="background:linear-gradient(135deg,#b45309,#eab308);color:#09111f;font-weight:900;" onclick="QREADER.startReadAlong(${cinemaIdx})">🎙️ نطق هذه الفقرة (Phonon)</button>
            <span style="font-size:0.8rem;opacity:0.85;">فقرة ${cinemaIdx + 1} / ${ch.paragraphs.length}</span>
            <button type="button" class="mini" style="background:rgba(255,255,255,0.12);color:#fff;" onclick="QREADER.stepCinema(1)" ${cinemaIdx >= ch.paragraphs.length - 1 ? "disabled" : ""}>الفقرة التالية ▶</button>
          </div>
        </div>
      ` : `
        <!-- HEIRLOOM ILLUSTRATED BOOK PAGE (SINGLE OR TWO-PAGE SPREAD) -->
        <article class="pro-card" style="background:${th.bg};color:${th.ink};border:1.5px solid ${th.border};border-radius:20px;overflow:hidden;padding:0;margin-bottom:14px;box-shadow:0 18px 46px rgba(0,0,0,${th.isDark ? "0.42" : "0.09"});">
          <!-- CHAPTER HERO MUSEUM OIL PAINTING -->
          ${ch.img ? `
            <figure style="margin:0;position:relative;overflow:hidden;border-bottom:2px solid ${th.border};">
              <img src="${esc(ch.img)}" alt="${esc(ch.title)}" style="width:100%;max-height:420px;object-fit:cover;display:block;" />
              <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(8,12,20,0.78) 100%);pointer-events:none;"></div>
              <figcaption style="position:absolute;bottom:14px;left:18px;right:18px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;color:#f8fafc;">
                <div style="text-align:left;direction:ltr;">
                  <div style="font-size:0.74rem;letter-spacing:0.12em;text-transform:uppercase;color:#fef08a;font-weight:800;">${esc(ch.part)} • Chapter ${ch.num} • ${ch.readMin} min · ${ch.pages} pages</div>
                  <div style="font-family:'Source Serif 4','Amiri',Georgia,serif;font-size:clamp(1.3rem,2.5vw,1.9rem);font-weight:700;text-shadow:0 2px 12px rgba(0,0,0,0.55);">${esc(ch.title)}</div>
                </div>
                <div style="font-size:0.74rem;opacity:0.88;max-width:340px;text-align:left;direction:ltr;">${esc(ch.imgCaption || "")}</div>
              </figcaption>
            </figure>
          ` : ""}

          <div style="padding:26px clamp(16px,4vw,44px) 32px;">
            <!-- EDITORIAL CHAPTER TITLE & SUMMARY -->
            <header style="text-align:center;max-width:720px;margin:0 auto 20px;">
              <div style="font-size:0.95rem;font-weight:800;color:${th.accent};">${esc(ch.titleAr)}</div>
              <p style="font-size:0.84rem;color:${th.muted};line-height:1.75;margin:6px 0 0;">${esc(ch.summaryAr)}</p>
              ${renderFiligree(th.accent)}
            </header>

            <!-- INLINE CHARACTER PORTRAIT MEDALLIONS (GRAND OLD BOOKS VISUAL GLOSSARY!) -->
            ${chars.length ? `
              <div style="max-width:${st.layout === "spread" ? 1080 : st.pageWidth}px;margin:0 auto 22px;padding:12px 14px;border-radius:14px;background:${th.surface};border:1px solid ${th.border};display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
                <span style="font-size:0.78rem;font-weight:800;color:${th.accent};">👥 شخصيات هذا الفصل (اضغط للتفاصيل):</span>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  ${chars.map((c) => `
                    <button type="button" onclick="QREADER.openChar('${c.id}')" style="display:inline-flex;align-items:center;gap:7px;padding:4px 10px 4px 5px;border-radius:999px;background:${th.bg};color:${th.ink};border:1px solid ${th.border};cursor:pointer;font-size:0.78rem;font-weight:700;">
                      <img src="${esc(c.img)}" alt="" style="width:28px;height:28px;border-radius:999px;object-fit:cover;border:1.5px solid ${th.accent};" />
                      <span>${esc(c.nameAr)}</span>
                    </button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <!-- BOOK BODY: SINGLE HEIRLOOM PAGE OR TWO-PAGE OPEN BILINGUAL SPREAD -->
            <div style="max-width:${st.layout === "spread" ? 1120 : st.pageWidth}px;margin:0 auto;display:flex;flex-direction:column;gap:${st.layout === "spread" ? "14px" : "20px"};">
              ${ch.paragraphs.map((p, idx) => {
                const hk = `${book.id}:${ch.id}:${idx}`;
                const hl = st.highlights[hk];
                const hlBg = hl
                  ? (hl.color === "emerald" ? "rgba(16,185,129,0.14)" : (hl.color === "rose" ? "rgba(244,63,94,0.13)" : "rgba(234,179,8,0.18)"))
                  : "transparent";
                const activeStyle = activeParaIdx === idx
                  ? `background:rgba(234,179,8,0.2);border:1.5px solid ${th.accent};`
                  : `background:${hlBg};border:1px solid ${hl ? th.accent : "transparent"};`;

                if (st.layout === "spread") {
                  return `
                    <div id="qrPara_${idx}" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:20px;padding:14px 16px;border-radius:14px;${activeStyle}border-bottom:1px solid ${th.border};">
                      <div style="direction:ltr;text-align:left;padding-inline-end:12px;border-inline-end:1px dashed ${th.border};">
                        <p style="margin:0;font-family:${font.css};font-size:${st.fontSize}rem;line-height:${st.lineHeight};">
                          ${renderClickableWords(p.en, idx === 0, th)}
                        </p>
                        <div style="display:flex;gap:5px;margin-top:8px;">
                          <button type="button" class="mini" style="padding:3px 8px;font-size:0.72rem;" onclick="QREADER.startReadAlong(${idx})">🔊 نطق</button>
                          <button type="button" class="mini" style="padding:3px 7px;font-size:0.72rem;" title="تظليل ذهبي" onclick="QREADER.toggleHighlight(${idx},'gold')">🖍️</button>
                          <button type="button" class="mini" style="padding:3px 7px;font-size:0.72rem;" title="تظليل زمردي" onclick="QREADER.toggleHighlight(${idx},'emerald')">💚</button>
                        </div>
                      </div>
                      <div style="direction:rtl;text-align:right;display:flex;flex-direction:column;justify-content:center;">
                        ${p.ar ? `<p style="margin:0;font-size:${Math.max(0.92, st.fontSize - 0.12)}rem;line-height:1.9;opacity:0.94;">${esc(p.ar)}</p>`
                          : `<button type="button" class="mini" onclick="QREADER.translatePara(${idx})" ${translatingParaIdx === idx ? "disabled" : ""}>${translatingParaIdx === idx ? "⏳ جاري الترجمة..." : "🌍 ترجم هذه الفقرة"}</button>`}
                      </div>
                    </div>
                  `;
                }

                return `
                  <div id="qrPara_${idx}" style="padding:12px 14px;border-radius:14px;transition:background 0.2s;${activeStyle}">
                    <div style="display:flex;align-items:flex-start;gap:10px;direction:ltr;">
                      <div style="display:flex;flex-direction:column;gap:4px;flex:0 0 auto;margin-top:5px;">
                        <button type="button" class="mini" style="padding:4px 7px;font-size:0.72rem;" title="استمع للفقرة بصوت Gradium Phonon" onclick="QREADER.startReadAlong(${idx})">🔊</button>
                        <button type="button" class="mini" style="padding:3px 7px;font-size:0.7rem;" title="تظليل وحفظ الاقتباس" onclick="QREADER.toggleHighlight(${idx},'gold')">🖍️</button>
                      </div>
                      <p style="margin:0;font-family:${font.css};font-size:${st.fontSize}rem;line-height:${st.lineHeight};text-align:left;flex:1;">
                        ${renderClickableWords(p.en, idx === 0, th)}
                      </p>
                    </div>
                    ${st.showAr ? (p.ar ? `
                      <div style="margin-top:10px;padding:10px 14px;border-radius:11px;background:${th.arBg};border-inline-start:3px solid ${th.accent};font-size:0.9rem;line-height:1.82;direction:rtl;text-align:right;">
                        ${esc(p.ar)}
                      </div>
                    ` : `
                      <div style="margin-top:6px;text-align:right;">
                        <button type="button" class="mini" style="font-size:0.74rem;" onclick="QREADER.translatePara(${idx})" ${translatingParaIdx === idx ? "disabled" : ""}>${translatingParaIdx === idx ? "⏳ جاري الترجمة..." : "🌍 ترجم هذه الفقرة للعربية"}</button>
                      </div>
                    `) : ""}
                  </div>
                `;
              }).join("")}
            </div>

            ${renderFiligree(th.accent)}

            <!-- CHAPTER FOOTER NAVIGATION -->
            <footer style="max-width:${st.pageWidth}px;margin:14px auto 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <button type="button" class="${isDone ? "mini" : "navy"}" onclick="QREADER.toggleChapterDone()">${isDone ? `✅ تم إنهاء الفصل (${doneCount}/${chapters.length})` : "✅ أتممت قراءة هذا الفصل (+15 XP)"}</button>
              <div style="display:flex;gap:8px;align-items:center;">
                <button type="button" class="mini" onclick="QREADER.prevCh()" ${st.chIdx === 0 ? "disabled" : ""}>◀ الفصل السابق</button>
                <span style="font-size:0.78rem;color:${th.muted};font-weight:700;">${st.chIdx + 1} / ${chapters.length}</span>
                <button type="button" class="navy mini" onclick="QREADER.nextCh()" ${st.chIdx >= chapters.length - 1 ? "disabled" : ""}>الفصل التالي ▶</button>
              </div>
            </footer>
          </div>
        </article>
      `}

      <!-- C1 COMPREHENSION & LITERARY NUANCE CHECK -->
      ${ch.quiz && ch.quiz.length ? `
        <div class="pro-card" style="background:${th.surface};color:${th.ink};border:1.5px solid ${th.border};">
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
                    return `<button type="button" class="mini" style="${extra}" onclick="QREADER.pickQuiz('${pk}',${oi})">${String.fromCharCode(65 + oi)}) ${esc(opt)}</button>`;
                  }).join("")}
                </div>
                ${typeof chosen === "number" ? `<div style="margin-top:8px;font-size:0.82rem;color:#10b981;direction:ltr;font-weight:700;">💡 ${esc(q.exp)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      ` : ""}
    `;
  }

  window.QREADER = {
    render,
    BOOKS,
    inspectWord,
    clearWord() { selectedWord = null; render(); },
    speakWord(w) { speak(w); },
    saveWord: saveWordToSrs,
    markKnown(w) { st.wordStatus[String(w).toLowerCase()] = "known"; save(); toast(`✅ تم تعليم «${w}» ككلمة متقَنة!`, "ok"); render(); },
    toggleHighlight,
    deleteHighlight(k) { delete st.highlights[k]; save(); render(); },
    translatePara: translateParagraphLive,
    startReadAlong,
    stopReadAlong,
    loadFullBook: loadFullGutenbergBook,
    setDrawer(m) { drawerMode = (drawerMode === m) ? "" : m; render(); },
    openChar(id) { selectedChar = id; drawerMode = "chars"; render(); },
    setTheme(id) { if (THEMES[id]) { st.theme = id; save(); render(); } },
    setLayout(l) { st.layout = l; save(); render(); },
    setFont(f) { if (FONTS[f]) { st.font = f; save(); render(); } },
    stepFont(d) { st.fontSize = Math.max(0.9, Math.min(1.5, Number((st.fontSize + d).toFixed(2)))); save(); render(); },
    cycleLineHeight() { st.lineHeight = st.lineHeight === 1.7 ? 1.92 : (st.lineHeight === 1.92 ? 2.15 : 1.7); save(); render(); },
    cycleWidth() { st.pageWidth = st.pageWidth === 640 ? 740 : (st.pageWidth === 740 ? 900 : 640); save(); render(); },
    cycleRate() { st.readRate = st.readRate === 0.85 ? 0.96 : (st.readRate === 0.96 ? 1.12 : 0.85); save(); render(); },
    toggleAr() { st.showAr = !st.showAr; save(); render(); },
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
      save();
      render();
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
