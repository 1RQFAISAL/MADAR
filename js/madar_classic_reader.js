/* ============================================================================
 * MADAR GRAND CLASSIC READER (v73 — window.QREADER)
 * Inspired by Grand Old Books (grandoldbooks.com) + Supercharged with MADAR's
 * 24kHz Gradium Phonon Read-Along, Click-Any-Word C1 Dictionary + Arabic + SRS,
 * Paragraph-by-Paragraph Arabic Translation, Reading Time/Pages & Full 365-Ch Loader!
 * ============================================================================ */
(function () {
  "use strict";

  const STORE_KEY = "madar_classic_reader_v73";
  const SRS_KEY = "madar_anki_imported_v48";

  const C1_GLOSSARY = {
    sovereign: { ar: "الملك / صاحب السيادة", level: "C1", note: "Formal monarch or supreme ruler" },
    estates: { ar: "إقطاعات / أملاك عقارية واسعة", level: "C1", note: "Large landed properties" },
    buonaparte: { ar: "بونابرت (نابليون — بالتهجئة الإيطالية تحقيراً)", level: "C2", note: "Russian aristocrats used the Italian spelling to belittle Napoleon" },
    antichrist: { ar: "المسيح الدجال (وصفهم لنابليون عام 1805)", level: "C1", note: "Used dramatically by Anna Pavlovna to denounce Napoleon" },
    disconcerted: { ar: "مرتبك / منزعج بشكل مفاجئ", level: "C1", note: "Unsettled or thrown off balance" },
    allude: { ar: "يلمّح إلى / يشير بصورة غير مباشرة", level: "C1", note: "Refer indirectly (allude to)" },
    alluding: { ar: "مُلمّحاً إلى", level: "C1", note: "Indirectly referring to" },
    soirée: { ar: "أمسية راقية / حفل مسائي", level: "C1", note: "Formal evening social gathering" },
    soiree: { ar: "أمسية راقية / حفل مسائي", level: "C1", note: "Formal evening social gathering" },
    impetuous: { ar: "مندفع / متهور بلا تروٍّ", level: "C2", note: "Acting quickly without careful thought" },
    pretext: { ar: "ذريعة / حجة واهية", level: "C1", note: "A reason given to hide the real motive" },
    reproach: { ar: "عتاب / لوم", level: "C1", note: "Expression of disapproval or disappointment" },
    countenance: { ar: "محيّا / ملامح الوجه", level: "C2", note: "A person's face or facial expression" },
    enthusiast: { ar: "متحمس / شغوف بفكرة", level: "B2+", note: "Person filled with ardent zeal" },
    indignation: { ar: "سخط / غضب شديد من الظلم", level: "C1", note: "Anger provoked by unfair treatment" },
    solemn: { ar: "مهيب / جاد ورصين", level: "C1", note: "Formal, dignified, and deeply serious" },
    acquaintance: { ar: "معرفة / شخص تعرفه سطحياً", level: "B2+", note: "Someone known slightly, not a close friend" },
    condescend: { ar: "يتنازل بتعالٍ", level: "C2", note: "Act with patronizing superiority" },
    eloquence: { ar: "فصاحة / بلاغة", level: "C1", note: "Fluent and persuasive speaking" },
    aristocracy: { ar: "الطبقة الأرستقراطية / النبلاء", level: "C1", note: "Highest hereditary social class" },
    horrors: { ar: "فظائع / أهوال", level: "B2+", note: "Atrocities or deeply shocking acts" },
    atrocities: { ar: "فظائع / جرائم وحشية", level: "C1", note: "Extremely wicked or cruel acts" },
    frighten: { ar: "يُخيف / يُرهب", level: "B1", note: "Cause sudden fear" },
    fervor: { ar: "حماس متقد / غيرة شديدة", level: "C2", note: "Intense and passionate feeling" },
    fervour: { ar: "حماس متقد / غيرة شديدة", level: "C2", note: "Intense and passionate feeling (UK)" },
    invective: { ar: "هجاء لاذع / شتائم بليغة", level: "C2", note: "Insulting or abusive language" },
    courtier: { ar: "رجل بلاط ملكي", level: "C1", note: "Advisor or attendant at a royal court" },
    empress: { ar: "الإمبراطورة", level: "B2", note: "Female sovereign ruler of an empire" },
    embassy: { ar: "سفارة", level: "B2", note: "Official diplomatic residence abroad" },
    destiny: { ar: "مصير / قدر", level: "B2", note: "Events that will inevitably happen" },
    magnanimous: { ar: "شهم / كريم النفس ومتسامح", level: "C2", note: "Generous and forgiving, especially toward a rival" },
    epigram: { ar: "عبارة ساخرة موجزة ولاذعة", level: "C2", note: "A pithy, witty remark" },
    languid: { ar: "فاتر / بطيء مسترخٍ", level: "C2", note: "Slow and relaxed, lacking energy" },
    ennui: { ar: "ملل وجودي / سأم عميق", level: "C2", note: "Listlessness arising from dissatisfaction" },
    melancholy: { ar: "كآبة هادئة / شجن", level: "C1", note: "Thoughtful, lingering sadness" },
    exasperated: { ar: "مستفَزّ / غاضب بشدة", level: "C1", note: "Intensely irritated and frustrated" },
    serene: { ar: "هادئ / صافٍ ومطمئن", level: "C1", note: "Calm, peaceful, and untroubled" },
    refined: { ar: "راقٍ / مهذّب الذوق", level: "C1", note: "Elegant and cultured in manner" },
    subtle: { ar: "دقيق / خفي وذكي", level: "C1", note: "Delicate and not immediately obvious" },
    usurper: { ar: "غاصب للعرش / مستولٍ بغير حق", level: "C2", note: "One who takes power illegally" },
    profound: { ar: "عميق جداً", level: "C1", note: "Very great or intense; intellectually deep" },
    diplomatic: { ar: "دبلوماسي / لبق سياسياً", level: "B2+", note: "Skilled in sensitive negotiations" }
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
      sourceUrl: "https://grandoldbooks.com/read/war-and-peace/1/book-one-part-1/1/antichrist-in-petersburg",
      totalChaptersHint: 365,
      chapters: [
        {
          id: "b1_p1_c1",
          part: "Book One • Part 1",
          num: 1,
          title: "Antichrist in Petersburg",
          titleAr: "المسيح الدجال في بطرسبرغ — أمسية آنا بافلوفنا (يوليو 1805)",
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
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 39,
      chapters: [
        {
          id: "cp_1",
          part: "Part I",
          num: 1,
          title: "The Heat of July in Petersburg",
          titleAr: "قيظ يوليو في بطرسبرغ — خروج راسكولنيكوف",
          readMin: 10,
          pages: 7,
          summaryAr: "يخرج الطالب الفقير راسكولنيكوف من غرفته الضيقة في بطرسبرغ وهو غارق في أفكاره القلقة متجنباً صاحبة السكن.",
          paragraphs: [
            {
              en: "On an exceptionally hot evening early in July a young man came out of the garret in which he lodged in S. Place and walked slowly, as though in hesitation, towards K. bridge.",
              ar: "في مساء شديد الحرارة من أوائل يوليو، خرج شاب من العلية الضيقة التي يستأجرها في شارع «س»، ومشى ببطء وكأنه متردد نحو جسر «ك»."
            },
            {
              en: "He had successfully avoided meeting his landlady on the staircase. His garret was under the roof of a high, five-storied house and was more like a cupboard than a room. He was hopelessly in debt to his landlady, and was afraid of meeting her.",
              ar: "نجح في تجنّب لقاء صاحبة المنزل على الدرج. كانت عليّته تحت سطح مبنى مرتفع من خمسة طوابق، أشبه بخزانة منها بغرفة؛ وكان غارقاً في الديون لصاحبة السكن ويخشى مواجهتها."
            },
            {
              en: "This was not because he was cowardly and abject, quite the contrary; but for some time past he had been in an overstrained irritable condition, verging on hypochondria. He had become so completely absorbed in himself, and isolated from his fellows that he dreaded meeting, not only his landlady, but anyone at all.",
              ar: "ولم يكن ذلك لأنه جبان أو ذليل، بل على العكس تماماً؛ غير أنه كان منذ مدة في حالة توتر حاد وهياج تقارب الوسواس، وقد استغرق في ذاته وانعزل عن الناس حتى بات يخشى لقاء أي إنسان."
            }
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
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 61,
      chapters: [
        {
          id: "pp_1",
          part: "Volume I",
          num: 1,
          title: "A Truth Universally Acknowledged",
          titleAr: "حقيقة معترف بها عالمياً — وصول السيد بينغلي",
          readMin: 6,
          pages: 4,
          summaryAr: "تبدأ جين أوستن بأشهر جملة ساخرة في الأدب الإنجليزي وحوار لاذع بين السيد والسيدة بينيت حول الجار الثري الجديد.",
          paragraphs: [
            {
              en: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
              ar: "إنها حقيقة معترف بها عالمياً: أن أي رجل أعزب يملك ثروة طائلة لا بد أنه يبحث عن زوجة."
            },
            {
              en: "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
              ar: "ومهما كانت مشاعر هذا الرجل أو آراؤه مجهولة عند أول دخوله إلى الحي، فإن هذه الحقيقة راسخة في أذهان الأسر المجاورة حتى يعدّونه ملكاً مشروعاً لإحدى بناتهم."
            }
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
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 12,
      chapters: [
        {
          id: "med_1",
          part: "Book II",
          num: 1,
          title: "Begin the Morning by Saying to Thyself",
          titleAr: "ابدأ صباحك بمخاطبة نفسك — الحكمة الرواقية",
          readMin: 5,
          pages: 3,
          summaryAr: "مذكرة الإمبراطور الفيلسوف اليومية للتحكم في الانفعالات والتعامل بحكمة وهدوء مع ضغوط القيادة والناس.",
          paragraphs: [
            {
              en: "Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil.",
              ar: "ابدأ صباحك بقولك لنفسك: سألتقي اليوم بالفضولي والجاحد والمتعجرف والمخادع والحسود والمنغلق. وكل ذلك يقع منهم بسبب جهلهم بحقيقة الخير والشر."
            },
            {
              en: "You have power over your mind—not outside events. Realize this, and you will find strength.",
              ar: "أنت تملك السيطرة على عقلك لا على الأحداث الخارجية؛ أدرك هذه الحقيقة وستجد القوة الحقيقية."
            }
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
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 13,
      chapters: [
        {
          id: "aow_1",
          part: "Chapter I",
          num: 1,
          title: "Laying Plans",
          titleAr: "وضع الخطط والتقدير الاستراتيجي",
          readMin: 6,
          pages: 4,
          summaryAr: "المبادئ الخمسة للاستراتيجية والتخطيط قبل أي تحرك — ممتاز لمفردات القيادة والإدارة العليا C1.",
          paragraphs: [
            {
              en: "Sun Tzu said: The art of war is of vital importance to the State. It is a matter of life and death, a road either to safety or to ruin. Hence it is a subject of inquiry which can on no account be neglected.",
              ar: "قال سون تزو: فن الحرب ذو أهمية حيوية للدولة؛ إنه مسألة حياة أو موت، وطريق إما إلى السلامة أو إلى الهلاك، ولذلك فهو موضوع دراسة لا يجوز إهماله بأي حال."
            },
            {
              en: "The art of war, then, is governed by five constant factors, to be taken into account in one’s deliberations, when seeking to determine the conditions obtaining in the field.",
              ar: "وبناءً على ذلك، تحكم فنَّ الحرب خمسة عوامل ثابتة يجب أخذها في الحسبان عند التخطيط لتقدير ظروف الميدان."
            }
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
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 117,
      chapters: [
        {
          id: "mc_1",
          part: "Chapter 1",
          num: 1,
          title: "Marseilles — The Arrival",
          titleAr: "مرسيليا — وصول السفينة «فرعون»",
          readMin: 9,
          pages: 6,
          summaryAr: "وصول الشاب إدموند دانتيس إلى ميناء مرسيليا عام 1815 وبداية أعظم قصة صبر وتخطيط في الأدب العالمي.",
          paragraphs: [
            {
              en: "On the 24th of February, 1815, the look-out at Notre-Dame de la Garde signalled the three-master, the Pharaon from Smyrna, Trieste, and Naples.",
              ar: "في الرابع والعشرين من فبراير عام 1815، أعلن برج المراقبة في نوتردام دو لا غارد قدوم السفينة ذات الصواري الثلاث «فرعون» القادمة من إزمير وترييستي ونابولي."
            },
            {
              en: "As usual, a pilot put off immediately, and rounding the Château d’If, got on board the vessel between Cape Morgion and Rion island.",
              ar: "وكالعادة، انطلق مرشد بحري فوراً ودار حول قلعة «إيف» وصعد على متن السفينة بين رأس مورجيون وجزيرة ريون."
            }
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
      sourceUrl: "https://grandoldbooks.com",
      totalChaptersHint: 12,
      chapters: [
        {
          id: "sh_1",
          part: "Adventure I",
          num: 1,
          title: "A Scandal in Bohemia",
          titleAr: "فضيحة في بوهيميا — فن الملاحظة والاستنتاج",
          readMin: 12,
          pages: 9,
          summaryAr: "الفرق الشهير بين «الرؤية» و«الملاحظة الدقيقة» — نص إنجليزي رائع لبناء دقة القراءة الاستنتاجية C1.",
          paragraphs: [
            {
              en: "To Sherlock Holmes she is always THE woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex.",
              ar: "بالنسبة لشيرلوك هولمز، كانت دائماً «المرأة»؛ ونادراً ما سمعته يذكرها بأي اسم آخر، ففي عينيه كانت تتفوق على سائر بنات جنسها."
            },
            {
              en: "“You see, but you do not observe. The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room. How many are there?”",
              ar: "«أنت ترى لكنك لا تلاحظ، والفرق واضح! على سبيل المثال، لقد رأيت مراراً الدرجات التي تصعد من الردهة إلى هذه الغرفة — كم عددها؟»"
            }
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
        fontSize: 1.06,
        theme: "paper", // paper | dark | clean
        readRate: 0.96,
        doneChapters: {},
        wordStatus: {}, // word -> 'learning' | 'known'
        quizPicks: {}
      }, JSON.parse(localStorage.getItem(STORE_KEY) || "{}"));
    } catch (_) {
      return { bookId: "war_and_peace", chIdx: 0, showAr: true, fontSize: 1.06, theme: "paper", readRate: 0.96, doneChapters: {}, wordStatus: {}, quizPicks: {} };
    }
  })();

  let hostEl = null;
  let selectedWord = null; // { word, ar, level, note, loading }
  let activeParaIdx = -1;
  let readAlongActive = false;
  let loadingFullBook = false;
  let translatingParaIdx = -1;
  const dynamicBooks = {}; // bookId -> parsed full chapter array from Project Gutenberg

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }

  function getBook() {
    return BOOKS.find((b) => b.id === st.bookId) || BOOKS[0];
  }
  function getChapters(book) {
    const dyn = dynamicBooks[book.id];
    if (dyn && dyn.length > book.chapters.length) return dyn;
    return book.chapters;
  }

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

  function renderClickableWords(enText) {
    return enText.split(/(\s+)/).map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.replace(/^[^A-Za-zÀ-ÿ'-]+|[^A-Za-zÀ-ÿ'-]+$/g, "");
      if (!clean || clean.length < 2) return esc(tok);
      const low = clean.toLowerCase();
      const isC1 = Boolean(C1_GLOSSARY[low]);
      const ws = st.wordStatus[low] || "";
      let style = "cursor:pointer;border-radius:4px;padding:0 2px;transition:background 0.14s;";
      if (ws === "known") style += "background:rgba(16,185,129,0.18);";
      else if (ws === "learning") style += "background:rgba(234,179,8,0.28);border-bottom:1.5px solid #eab308;";
      else if (isC1) style += "border-bottom:1.5px dotted rgba(217,119,6,0.72);";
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
    if (!st.wordStatus[low]) {
      st.wordStatus[low] = "learning";
      save();
    }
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
          selectedWord.ar = "اضغط على المترجم أو احفظ الكلمة للمراجعة";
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
      toast(`⭐ تم حفظ «${word}» في بطاقات المراجعة SRS / Anki!`, "ok");
      render();
    } catch (_) {}
  }

  function markWordKnown(word) {
    st.wordStatus[String(word).toLowerCase()] = "known";
    save();
    toast(`✅ تم تعليم «${word}» ككلمة متقَنة!`, "ok");
    render();
  }

  async function translateParagraphLive(pIdx) {
    const book = getBook();
    const ch = getChapters(book)[st.chIdx] || getChapters(book)[0];
    const p = ch && ch.paragraphs && ch.paragraphs[pIdx];
    if (!p || p.ar) return;
    translatingParaIdx = pIdx;
    render();
    try {
      const chunk = p.en.slice(0, 480);
      const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=en|ar`).then((x) => x.json());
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
    const ch = getChapters(book)[st.chIdx] || getChapters(book)[0];
    if (!ch || !ch.paragraphs || !ch.paragraphs.length) return;
    readAlongActive = true;
    activeParaIdx = typeof startIdx === "number" ? startIdx : 0;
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

      // Strip Gutenberg header/footer
      const sIdx = raw.indexOf("*** START OF");
      if (sIdx > -1) raw = raw.slice(raw.indexOf("\n", sIdx) + 1);
      const eIdx = raw.indexOf("*** END OF");
      if (eIdx > -1) raw = raw.slice(0, eIdx);

      // Parse chapters cleanly
      const parts = raw.split(/\n(?=(?:CHAPTER\s+[IVXLCDM\d]+|BOOK\s+[A-Z]+|PART\s+[IVXLCDM\d]+))/i).filter((c) => c.trim().length > 400);
      const parsed = [];
      // Preserve our rich curated opening chapters (with Arabic translations & quizzes) first!
      const curatedCount = book.chapters.length;
      book.chapters.forEach((c) => parsed.push(c));

      parts.slice(curatedCount, 120).forEach((chunk, i) => {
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

  function render(targetEl) {
    if (targetEl) hostEl = targetEl;
    const host = hostEl;
    if (!host) return;
    const book = getBook();
    const chapters = getChapters(book);
    if (st.chIdx >= chapters.length) st.chIdx = 0;
    const ch = chapters[st.chIdx];
    const doneKey = `${book.id}:${ch.id}`;
    const isDone = Boolean(st.doneChapters[doneKey]);
    const doneCount = Object.keys(st.doneChapters).filter((k) => k.startsWith(book.id + ":") && st.doneChapters[k]).length;

    const themeStyles = st.theme === "dark"
      ? "background:#0b1324;color:#e2e8f0;border-color:rgba(234,179,8,0.32);"
      : (st.theme === "clean" ? "background:#ffffff;color:#0f172a;border-color:rgba(15,23,42,0.14);" : "background:#fbf7ee;color:#1e293b;border-color:rgba(180,140,60,0.35);");

    host.innerHTML = `
      <!-- GRAND OLD BOOKS × MADAR C1 SUPER-READER HEADER -->
      <div class="pro-card" style="background:linear-gradient(135deg,#0c221b,#13372c 60%,#1c4a3b);color:#fff;margin-bottom:14px;border:1.5px solid rgba(234,179,8,0.45);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:0.75rem;color:#fef08a;font-weight:800;letter-spacing:0.04em;">📚 MADAR CLASSIC READER • GRAND OLD BOOKS STYLE × GRADIUM PHONON 24kHz</div>
            <h2 style="margin:4px 0 4px;font-size:1.35rem;">${esc(book.title)} — ${esc(book.titleAr)}</h2>
            <div style="font-size:0.82rem;opacity:0.9;">${esc(book.author)} (${esc(book.authorAr)}) • ${esc(book.year)} • مستوى <strong>${esc(book.level)}</strong> • المنجَز: <strong>${doneCount}/${chapters.length} فصل</strong></div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <a href="${esc(book.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="mini" style="text-decoration:none;background:rgba(255,255,255,0.12);color:#fef08a;border:1px solid rgba(254,240,138,0.45);padding:7px 12px;border-radius:10px;font-weight:700;">🌐 Grand Old Books ↗</a>
            <button type="button" class="mini" style="background:rgba(234,179,8,0.22);color:#fef08a;border:1px solid rgba(234,179,8,0.5);" onclick="QREADER.loadFullBook()" ${loadingFullBook ? "disabled" : ""}>${loadingFullBook ? "⏳ جاري سحب كامل الفصول..." : `📥 تحميل كامل فصول الكتاب (${book.totalChaptersHint}+ فصل)`}</button>
          </div>
        </div>

        <!-- Book Switcher Pills -->
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
          ${BOOKS.map((b) => `<button type="button" class="mini" style="${b.id === book.id ? "background:#eab308;color:#09111f;font-weight:800;border-color:#fef08a;" : "background:rgba(255,255,255,0.1);color:#f8fafc;border-color:rgba(255,255,255,0.2);"}" onclick="QREADER.selectBook('${b.id}')">📖 ${esc(b.title)}</button>`).join("")}
        </div>
      </div>

      <!-- READING CONTROLS & CHAPTER TOC BAR -->
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <select class="filter-select" style="max-width:320px;" onchange="QREADER.selectChapter(Number(this.value))">
              ${chapters.map((c, idx) => `<option value="${idx}" ${idx === st.chIdx ? "selected" : ""}>${st.doneChapters[book.id + ":" + c.id] ? "✅ " : ""}${esc(c.part)} • Ch.${c.num}: ${esc(c.title)} (${c.readMin}m · ${c.pages}p)</option>`).join("")}
            </select>
            <button type="button" class="mini" onclick="QREADER.prevCh()" ${st.chIdx === 0 ? "disabled" : ""}>◀ السابق</button>
            <button type="button" class="mini" onclick="QREADER.nextCh()" ${st.chIdx >= chapters.length - 1 ? "disabled" : ""}>التالي ▶</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${readAlongActive
              ? `<button type="button" class="navy mini" style="background:#dc2626;" onclick="QREADER.stopReadAlong()">⏹️ إيقاف الاستماع</button>`
              : `<button type="button" class="navy mini" onclick="QREADER.startReadAlong(0)">🎙️ استمع للفصل (Phonon 24kHz)</button>`}
            <button type="button" class="mini" onclick="QREADER.toggleAr()">${st.showAr ? "🌍 إخفاء الترجمة العربية" : "🌍 إظهار الترجمة العربية"}</button>
            <button type="button" class="mini" onclick="QREADER.cycleRate()">⚡ ${st.readRate}×</button>
            <button type="button" class="mini" onclick="QREADER.stepFont(-0.08)">A-</button>
            <button type="button" class="mini" onclick="QREADER.stepFont(0.08)">A+</button>
            <button type="button" class="mini" onclick="QREADER.cycleTheme()">${st.theme === "dark" ? "🌙 ليلي" : (st.theme === "clean" ? "⬜ أبيض" : "📜 ورق دافئ")}</button>
          </div>
        </div>

        <!-- LIVE CLICK-ANY-WORD INSPECTOR BAR -->
        ${selectedWord ? `
          <div style="padding:11px 14px;border-radius:12px;background:rgba(15,76,58,0.1);border:1.5px solid rgba(16,185,129,0.45);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <span style="font-weight:900;font-size:1.05rem;direction:ltr;display:inline-block;">${esc(selectedWord.word)}</span>
              <span class="mini-pill" style="margin-inline-start:6px;">${esc(selectedWord.level)}</span>
              <div style="font-size:0.9rem;font-weight:700;margin-top:3px;">${esc(selectedWord.ar)}</div>
              <div class="muted" style="font-size:0.76rem;">${esc(selectedWord.note)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="mini navy" onclick="QREADER.speakWord('${esc(selectedWord.word).replace(/'/g, "\\'")}')">🔊 نطق Phonon</button>
              <button type="button" class="mini" onclick="QREADER.saveWord('${esc(selectedWord.word).replace(/'/g, "\\'")}','${esc(selectedWord.ar).replace(/'/g, "\\'")}')">⭐ حفظ في SRS</button>
              <button type="button" class="mini" onclick="QREADER.markKnown('${esc(selectedWord.word).replace(/'/g, "\\'")}')">✅ أتقنتها</button>
            </div>
          </div>
        ` : `<div class="muted" style="font-size:0.78rem;">💡 <strong>اضغط على أي كلمة إنجليزية في النص أدناه</strong> للترجمة العربية الفورية + نطق Gradium Phonon 24 kHz + حفظها في بطاقات المراجعة (SRS)! الكلمات المسطّرة بنقاط ذهبية هي مفردات <strong>C1/C2</strong> عالية القيمة.</div>`}
      </div>

      <!-- BOOK PAGE CANVAS -->
      <div class="pro-card" style="${themeStyles}padding:26px clamp(16px,4vw,42px);border-radius:18px;border-width:1.5px;border-style:solid;margin-bottom:14px;">
        <div style="text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:1px solid rgba(148,163,184,0.28);">
          <div style="font-size:0.78rem;letter-spacing:0.08em;text-transform:uppercase;opacity:0.72;direction:ltr;">${esc(ch.part)} • Chapter ${ch.num} • ${ch.readMin} min · ${ch.pages} pages</div>
          <h3 style="margin:6px 0 4px;font-size:1.5rem;direction:ltr;font-family:'Amiri',Georgia,serif;">${esc(ch.title)}</h3>
          <div style="font-size:0.9rem;opacity:0.88;font-weight:600;">${esc(ch.titleAr)}</div>
          <div style="max-width:680px;margin:8px auto 0;font-size:0.8rem;opacity:0.78;line-height:1.65;">${esc(ch.summaryAr)}</div>
        </div>

        <div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:18px;">
          ${ch.paragraphs.map((p, idx) => `
            <div id="qrPara_${idx}" style="padding:12px 14px;border-radius:12px;transition:background 0.2s,border-color 0.2s;${activeParaIdx === idx ? "background:rgba(234,179,8,0.16);border:1.5px solid rgba(234,179,8,0.65);" : "border:1px solid transparent;"}">
              <div style="display:flex;align-items:flex-start;gap:10px;direction:ltr;">
                <button type="button" class="mini" style="flex:0 0 auto;padding:4px 8px;font-size:0.74rem;margin-top:4px;" title="استمع لهذه الفقرة بصوت Gradium Phonon" onclick="QREADER.startReadAlong(${idx})">🔊</button>
                <p style="margin:0;font-size:${st.fontSize}rem;line-height:1.92;font-family:Georgia,'Times New Roman',serif;text-align:left;flex:1;">
                  ${renderClickableWords(p.en)}
                </p>
              </div>
              ${st.showAr ? (p.ar ? `
                <div style="margin-top:9px;padding:9px 12px;border-radius:10px;background:rgba(15,76,58,0.08);border-inline-start:3px solid #10b981;font-size:0.88rem;line-height:1.78;direction:rtl;text-align:right;">
                  ${esc(p.ar)}
                </div>
              ` : `
                <div style="margin-top:6px;text-align:right;">
                  <button type="button" class="mini" style="font-size:0.74rem;" onclick="QREADER.translatePara(${idx})" ${translatingParaIdx === idx ? "disabled" : ""}>${translatingParaIdx === idx ? "⏳ جاري الترجمة..." : "🌍 ترجم هذه الفقرة للعربية"}</button>
                </div>
              `) : ""}
            </div>
          `).join("")}
        </div>

        <div style="max-width:740px;margin:22px auto 0;padding-top:16px;border-top:1px solid rgba(148,163,184,0.28);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <button type="button" class="${isDone ? "mini" : "navy"}" onclick="QREADER.toggleChapterDone()">${isDone ? "✅ تم إنهاء هذا الفصل" : "✅ أتممت قراءة هذا الفصل (+15 XP)"}</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="mini" onclick="QREADER.prevCh()" ${st.chIdx === 0 ? "disabled" : ""}>◀ الفصل السابق</button>
            <button type="button" class="navy mini" onclick="QREADER.nextCh()" ${st.chIdx >= chapters.length - 1 ? "disabled" : ""}>الفصل التالي ▶</button>
          </div>
        </div>
      </div>

      ${ch.quiz && ch.quiz.length ? `
        <div class="pro-card" style="border:1.5px solid rgba(16,185,129,0.4);">
          <h3 style="margin-top:0;">🎯 اختبار الفهم والاستنتاج C1 للفصل (${esc(ch.title)})</h3>
          ${ch.quiz.map((q, qi) => {
            const pk = `${doneKey}_q${qi}`;
            const chosen = st.quizPicks[pk];
            return `
              <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.06);margin-bottom:10px;">
                <div style="font-weight:800;direction:ltr;margin-bottom:8px;">Q${qi + 1}. ${esc(q.q)}</div>
                <div style="display:flex;flex-direction:column;gap:6px;direction:ltr;">
                  ${q.opts.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isCorrect = oi === q.ans;
                    let cls = "mini";
                    let extra = "text-align:left;justify-content:flex-start;";
                    if (typeof chosen === "number") {
                      if (isCorrect) extra += "background:rgba(16,185,129,0.2);border-color:#10b981;font-weight:800;";
                      else if (isPicked) extra += "background:rgba(239,68,68,0.18);border-color:#ef4444;";
                    }
                    return `<button type="button" class="${cls}" style="${extra}" onclick="QREADER.pickQuiz('${pk}',${oi})">${String.fromCharCode(65 + oi)}) ${esc(opt)}</button>`;
                  }).join("")}
                </div>
                ${typeof chosen === "number" ? `<div style="margin-top:8px;font-size:0.8rem;color:#059669;direction:ltr;font-weight:700;">💡 ${esc(q.exp)}</div>` : ""}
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
    speakWord(w) { speak(w); },
    saveWord: saveWordToSrs,
    markKnown: markWordKnown,
    translatePara: translateParagraphLive,
    startReadAlong,
    stopReadAlong,
    loadFullBook: loadFullGutenbergBook,
    selectBook(id) {
      stopReadAlong();
      st.bookId = id;
      st.chIdx = 0;
      selectedWord = null;
      save();
      render();
    },
    selectChapter(idx) {
      stopReadAlong();
      st.chIdx = Math.max(0, idx);
      selectedWord = null;
      save();
      render();
    },
    prevCh() { if (st.chIdx > 0) this.selectChapter(st.chIdx - 1); },
    nextCh() {
      const chs = getChapters(getBook());
      if (st.chIdx < chs.length - 1) this.selectChapter(st.chIdx + 1);
    },
    toggleAr() { st.showAr = !st.showAr; save(); render(); },
    stepFont(d) { st.fontSize = Math.max(0.88, Math.min(1.45, Number((st.fontSize + d).toFixed(2)))); save(); render(); },
    cycleTheme() { st.theme = st.theme === "paper" ? "dark" : (st.theme === "dark" ? "clean" : "paper"); save(); render(); },
    cycleRate() { st.readRate = st.readRate === 0.85 ? 0.96 : (st.readRate === 0.96 ? 1.12 : 0.85); save(); render(); },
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
    pickQuiz(pk, oi) {
      st.quizPicks[pk] = oi;
      save();
      render();
    }
  };
})();
