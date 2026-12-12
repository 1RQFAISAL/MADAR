/* Quinque Linguae — Weeks 2–4 Progressive Curriculum Extension (Days 8–28) */
(function () {
  "use strict";

  const DATA = window.QUINQUE_DATA;
  if (!DATA) return;

  DATA.TOTAL_WEEKS = 4;
  DATA.TOTAL_DAYS = 28;

  DATA.WEEK_META = {
    1: {
      title: "Week 1 • Survival & Foundations",
      titleAr: "الأسبوع 1 • الأساسيات والبقاء",
      desc: "Greetings, comprehension, introductions, directions, numbers, and time anchors.",
      descAr: "التحيات، الفهم، التعارف، الاتجاهات، الأرقام، ومفاتيح الوقت."
    },
    2: {
      title: "Week 2 • Food, Café & City Life",
      titleAr: "الأسبوع 2 • الطعام والمقهى وحياة المدينة",
      desc: "Ordering drinks & food, riding transit, shopping, hotels, and asking for help.",
      descAr: "الطلب في المقهى والمطعم، المواصلات، التسوق، الفنادق، وطلب المساعدة."
    },
    3: {
      title: "Week 3 • Home, Work & Daily Routine",
      titleAr: "الأسبوع 3 • المنزل والعمل والروتين اليومي",
      desc: "Morning habits, family, work & study, weather, hobbies, and making plans.",
      descAr: "الروتين اليومي، العائلة، العمل والدراسة، الطقس، الهوايات، وترتيب المواعيد."
    },
    4: {
      title: "Week 4 • Stories, Opinions & Past/Future",
      titleAr: "الأسبوع 4 • الآراء والقصص والماضي والمستقبل",
      desc: "Expressing preferences, past events, future dreams, well-being, and fluent connectors.",
      descAr: "التعبير عن التفضيلات، الحديث عن الماضي والمستقبل، الصحة، وروابط المحادثة."
    }
  };

  Object.assign(DATA.DAY_META, {
    8: { title: "At the Café & Drinks", titleAr: "في المقهى والمشروبات", desc: "Order coffee, tea, and water politely, and ask for the check.", descAr: "طلب القهوة والشاي والماء بلباقة وطلب الحساب." },
    9: { title: "Ordering Food & Tastes", titleAr: "طلب الطعام والمذاق", desc: "Read menu essentials, express hunger, and compliment delicious food.", descAr: "أساسيات قائمة الطعام، التعبير عن الجوع، ومدح الأكل اللذيذ." },
    10: { title: "Public Transport & Tickets", titleAr: "المواصلات العامة والتذاكر", desc: "Buy tickets, check platforms, and confirm departure times.", descAr: "شراء التذاكر، السؤال عن المحطة، والتأكد من مواعيد الانطلاق." },
    11: { title: "Shopping, Sizes & Payment", titleAr: "التسوق والمقاسات والدفع", desc: "Try items, ask about card vs cash payment, and get a receipt.", descAr: "السؤال عن المقاسات والدفع بالبطاقة أو النقد وطلب الفاتورة." },
    12: { title: "Hotel & Accommodation", titleAr: "الفندق والإقامة", desc: "Check in smoothly, request Wi-Fi, room keys, and breakfast info.", descAr: "تسجيل الدخول في الفندق، طلب الواي فاي، مفتاح الغرفة، وموعد الإفطار." },
    13: { title: "Help, Pharmacy & Safety", titleAr: "المساعدة والصيدلية والطوارئ", desc: "Handle urgent moments calmly: asking for help, doctor, or pharmacy.", descAr: "التصرف بهدوء في المواقف الطارئة: طلب المساعدة أو الطبيب أو الصيدلية." },
    14: { title: "Week 2 City Consolidation", titleAr: "تثبيت الأسبوع الثاني: حياة المدينة", desc: "Combine café, transit, shopping, and hotel phrases in real scenarios.", descAr: "دمج عبارات المقهى والمواصلات والتسوق والفندق في مواقف واقعية." },

    15: { title: "Morning & Evening Routine", titleAr: "الروتين الصباحي والمسائي", desc: "Describe waking up, eating, studying, and sleeping daily.", descAr: "وصف الاستيقاظ وتناول الطعام والدراسة والنوم يوميًا." },
    16: { title: "Family, Friends & People", titleAr: "العائلة والأصدقاء والناس", desc: "Talk warmly about family members, close friends, and companions.", descAr: "الحديث عن أفراد العائلة والأصدقاء والمقربين." },
    17: { title: "Work, Study & Professions", titleAr: "العمل والدراسة والمهن", desc: "Explain what you work on, where you study, and daily projects.", descAr: "وصف عملك أو دراستك ومهامك اليومية." },
    18: { title: "Weather & Seasons", titleAr: "الطقس والفصول", desc: "Make natural small talk about sun, rain, heat, and cold.", descAr: "الدردشة الطبيعية حول الشمس والمطر والحر والبرد." },
    19: { title: "Hobbies, Books & Music", titleAr: "الهوايات والكتب والموسيقى", desc: "Share what you enjoy doing in your free time.", descAr: "مشاركة ما تستمتع به في أوقات فراغك." },
    20: { title: "Invitations & Weekend Plans", titleAr: "الدعوات وخطط نهاية الأسبوع", desc: "Invite friends out, suggest a time, and accept or reschedule politely.", descAr: "دعوة الأصدقاء، اقتراح موعد، والقبول أو التأجيل بلباقة." },
    21: { title: "Week 3 Routine Consolidation", titleAr: "تثبيت الأسبوع الثالث: الحياة اليومية", desc: "Bring routine, family, weather, and hobbies together naturally.", descAr: "تجميع مهارات الروتين والعائلة والطقس والهوايات بسلاسة." },

    22: { title: "Likes, Dislikes & Choices", titleAr: "التفضيلات والاختيارات", desc: "Express what you love, prefer, or would rather skip.", descAr: "التعبير عما تحبه أو تفضّله أو لا يناسبك." },
    23: { title: "Talking About Yesterday", titleAr: "الحديث عن الأمس والماضي", desc: "Narrate simple completed actions from yesterday and last week.", descAr: "سرد أحداث بسيطة مكتملة من الأمس والأسبوع الماضي." },
    24: { title: "Future Plans & Travel Dreams", titleAr: "خطط المستقبل وأحلام السفر", desc: "Talk about where you will travel and what you plan to achieve.", descAr: "الحديث عن وجهات السفر القادمة وأهدافك المستقبلية." },
    25: { title: "Health, Energy & Feelings", titleAr: "الصحة والطاقة والمشاعر", desc: "Express feeling happy, tired, energetic, or needing rest.", descAr: "التعبير عن السعادة أو التعب أو النشاط والحاجة للراحة." },
    26: { title: "Describing Cities & Places", titleAr: "وصف المدن والأماكن", desc: "Use vivid adjectives: beautiful, quiet, crowded, old, modern.", descAr: "استخدام صفات معبّرة لوصف الأماكن: جميل، هادئ، مزدحم، قديم، حديث." },
    27: { title: "Opinions & Polite Connectors", titleAr: "الآراء وروابط الحديث", desc: "Link ideas smoothly with because, however, in my opinion, and also.", descAr: "ربط الأفكار بسلاسة باستخدام لأن، ولكن، برأيي، وأيضًا." },
    28: { title: "Polyglot Capstone Review", titleAr: "المراجعة الشاملة الختامية", desc: "Celebrate 28 days across five languages with high-impact synthesis.", descAr: "تتويج 28 يومًا عبر اللغات الخمس بملخص ومراجعة شاملة." }
  });

  // Compact helper to expand rich day entries cleanly
  function mkDay(note, vocabArr, dlgArr, quizArr) {
    return {
      note,
      vocab: vocabArr.map(([target, translit, meaning, example, speak]) => {
        const obj = { target, translit, meaning, example };
        if (speak) obj.speak = speak;
        return obj;
      }),
      dialogue: dlgArr.map(([speaker, target, translit, meaning]) => ({ speaker, target, translit, meaning })),
      quizzes: quizArr.map(([q, options, answer]) => ({ q, options, answer }))
    };
  }

  const EXT_DAYS = {
    de: {
      8: mkDay(
        "A1 Tip: 'Einen Kaffee' uses accusative 'einen' because 'der Kaffee' is masculine and the direct object.",
        [
          ["Einen Kaffee, bitte", "Y-nen KAH-fay, BIT-tuh", "A coffee, please", "Ich möchte einen Kaffee mit Milch."],
          ["Ein Wasser ohne Gas", "yn VAHS-ser OH-nuh gahs", "Still water (without gas)", "Ein großes Wasser ohne Gas, bitte."],
          ["Die Rechnung, bitte", "dee REKH-noong, BIT-tuh", "The bill, please", "Entschuldigung, die Rechnung, bitte."],
          ["Mit Karte oder bar?", "mit KAHR-tuh OH-der bahr", "By card or cash?", "Kann ich mit Karte zahlen?"]
        ],
        [
          ["A", "Einen Kaffee und ein Wasser, bitte.", "Y-nen KAH-fay oont yn VAHS-ser, BIT-tuh.", "A coffee and a water, please."],
          ["B", "Kommt sofort! Möchten Sie bar zahlen?", "komt zoh-FORT! MURKH-ten zee bahr TSAH-len?", "Coming right up! Would you like to pay cash?"]
        ],
        [["How do you ask for the check in German?", ["Die Rechnung, bitte", "Ein Wasser ohne Gas", "Mit Karte"], 0]]
      ),
      9: mkDay(
        "A1 Tip: 'Es schmeckt gut' literally means 'It tastes good' — the standard way to praise a meal.",
        [
          ["Die Speisekarte, bitte", "dee SHPY-zuh-kahr-tuh, BIT-tuh", "The menu, please", "Haben Sie die Speisekarte?"],
          ["Ich habe Hunger", "ikh HAH-buh HOONG-er", "I am hungry", "Komm, ich habe großen Hunger!"],
          ["Das schmeckt sehr gut!", "dahs shmekt zayr goot", "That tastes very good!", "Die Suppe schmeckt sehr gut."],
          ["Ich bin Vegetarier", "ikh bin veh-geh-TAH-ree-er", "I am vegetarian", "Ich esse kein Fleisch, ich bin Vegetarier."]
        ],
        [
          ["A", "Die Speisekarte, bitte. Ich habe Hunger!", "dee SHPY-zuh-kahr-tuh, BIT-tuh. ikh HAH-buh HOONG-er!", "The menu, please. I'm hungry!"],
          ["B", "Sehr gern! Die Tagessuppe schmeckt super.", "zayr gehrn! dee TAH-ges-zoop-puh shmekt ZOO-per.", "With pleasure! The soup of the day tastes great."]
        ],
        [["What does 'Das schmeckt sehr gut' mean?", ["I am hungry", "That tastes very good", "The menu, please"], 1]]
      ),
      10: mkDay(
        "A1 Tip: German transport uses compound nouns: 'Fahrkarte' (travel-card/ticket), 'Bahnhof' (rail-yard/station).",
        [
          ["Eine Fahrkarte nach ...", "Y-nuh FAHR-kahr-tuh nahkh ...", "One ticket to ...", "Eine Fahrkarte nach München, bitte.", "Eine Fahrkarte nach München"],
          ["Welches Gleis?", "VEL-khes glys", "Which platform?", "Von welchem Gleis fährt der Zug?"],
          ["Wann fährt der Zug ab?", "vahn fehrt dehr tsook ahp", "When does the train depart?", "Wann fährt der nächste Zug ab?"],
          ["Hin und zurück", "hin oont tsoo-RURK", "Round trip (there and back)", "Einmal hin und zurück, bitte."]
        ],
        [
          ["A", "Eine Fahrkarte nach Hamburg, hin und zurück.", "Y-nuh FAHR-kahr-tuh nahkh HAHM-boork, hin oont tsoo-RURK.", "A round-trip ticket to Hamburg."],
          ["B", "Gerne! Der Zug fährt von Gleis vier ab.", "GEHR-nuh! dehr tsook fehrt fon glys feer ahp.", "Sure! The train departs from platform four."]
        ],
        [["What does 'Hin und zurück' mean when buying a train ticket?", ["One-way", "Round trip", "Delayed"], 1]]
      ),
      11: mkDay(
        "A1 Tip: 'Suchen' (to look for) takes an accusative object directly without 'for': 'Ich suche eine Jacke'.",
        [
          ["Ich suche ...", "ikh ZOO-khuh ...", "I am looking for ...", "Ich suche eine Jacke.", "Ich suche eine Jacke"],
          ["Haben Sie das größer?", "HAH-ben zee dahs GRUR-ser", "Do you have this in a larger size?", "Es ist eng; haben Sie das größer?"],
          ["Kann ich das anprobieren?", "kahn ikh dahs AHN-proh-bee-ren", "Can I try this on?", "Wo kann ich das anprobieren?"],
          ["Den Kassenbon, bitte", "dayn KAHS-sen-bon, BIT-tuh", "The receipt, please", "Kann ich den Kassenbon haben?"]
        ],
        [
          ["A", "Kann ich diese Jacke anprobieren?", "kahn ikh DEE-zuh YAH-kuh AHN-proh-bee-ren?", "Can I try on this jacket?"],
          ["B", "Natürlich! Die Kabine ist rechts.", "nah-TUR-likh! dee kah-BEE-nuh ist rekhts.", "Of course! The fitting room is on the right."]
        ],
        [["Which phrase asks 'Can I try this on?'", ["Kann ich das anprobieren?", "Den Kassenbon, bitte", "Ich suche ..."], 0]]
      ),
      12: mkDay(
        "A1 Tip: 'Übernachtung' (overnight stay) and 'Frühstück' (breakfast) are classic hotel vocabulary words.",
        [
          ["Ich habe eine Reservierung", "ikh HAH-buh Y-nuh reh-zehr-VEE-roong", "I have a reservation", "Guten Abend, ich habe eine Reservierung."],
          ["Der Zimmerschlüssel", "dehr TSIM-mer-shlur-sel", "The room key", "Hier ist Ihr Zimmerschlüssel."],
          ["Wie ist das WLAN-Passwort?", "vee ist dahs VAY-lahn PAHS-vort", "What is the Wi-Fi password?", "Entschuldigung, wie ist das WLAN-Passwort?"],
          ["Wann gibt es Frühstück?", "vahn gipt es FRUR-shturk", "When is breakfast served?", "Wann gibt es morgens Frühstück?"]
        ],
        [
          ["A", "Guten Tag, ich habe eine Reservierung auf Namen Ali.", "GOO-ten tahk, ikh HAH-buh Y-nuh reh-zehr-VEE-roong owf NAH-men AH-lee.", "Hello, I have a reservation under Ali."],
          ["B", "Willkommen! Frühstück gibt es ab sieben Uhr.", "vil-KOM-men! FRUR-shturk gipt es ahp ZEE-ben oor.", "Welcome! Breakfast is from seven o'clock."]
        ],
        [["What does 'Frühstück' mean?", ["Room key", "Breakfast", "Reservation"], 1]]
      ),
      13: mkDay(
        "A1 Tip: 'Brauchen' (to need) is regular and essential in emergencies: 'Ich brauche Hilfe / einen Arzt'.",
        [
          ["Ich brauche Hilfe", "ikh BROW-khuh HIL-fuh", "I need help", "Entschuldigung, ich brauche Hilfe!"],
          ["Wo ist die Apotheke?", "vo ist dee ah-poh-TAY-kuh", "Where is the pharmacy?", "Gibt es eine Apotheke in der Nähe?"],
          ["Rufen Sie einen Arzt!", "ROO-fen zee Y-nen ahrtst", "Call a doctor!", "Bitte rufen Sie schnell einen Arzt."],
          ["Ich habe mich verlaufen", "ikh HAH-buh mikh fehr-LOW-fen", "I am lost", "Können Sie helfen? Ich habe mich verlaufen."]
        ],
        [
          ["A", "Entschuldigung, ich habe mich verlaufen. Wo ist die Apotheke?", "ent-SHOOL-dee-goong, ikh HAH-buh mikh fehr-LOW-fen. vo ist dee ah-poh-TAY-kuh?", "Excuse me, I'm lost. Where is the pharmacy?"],
          ["B", "Kein Problem, gehen Sie hundert Meter geradeaus.", "kyn proh-BLAYM, GAY-en zee HOON-dert MAY-ter guh-RAH-duh-ows.", "No problem, go 100 meters straight ahead."]
        ],
        [["What does 'Ich brauche Hilfe' mean?", ["I am lost", "I need help", "Call a doctor"], 1]]
      ),
      14: mkDay(
        "Week 2 Review: Notice how polite modal verbs ('möchte', 'kann') push the second verb to the very end of the sentence.",
        [
          ["Kann ich hier sitzen?", "kahn ikh heer ZIT-sen", "Can I sit here?", "Entschuldigung, ist hier frei?"],
          ["Zahlen, bitte!", "TSAH-len, BIT-tuh", "Check/Pay, please!", "Wir möchten zusammen zahlen, bitte."],
          ["Es hat mir gut gefallen", "es haht meer goot guh-FAHL-len", "I liked it a lot", "Das Hotel hat mir sehr gut gefallen."],
          ["Bis zum nächsten Mal!", "bis tsoom NAYKHS-ten mahl", "Until next time!", "Vielen Dank und bis zum nächsten Mal!"]
        ],
        [
          ["A", "Wir möchten bitte mit Karte zahlen.", "veer MURKH-ten BIT-tuh mit KAHR-tuh TSAH-len.", "We would like to pay by card, please."],
          ["B", "Sehr gern! Bis zum nächsten Mal!", "zayr gehrn! bis tsoom NAYKHS-ten mahl!", "Gladly! Until next time!"]
        ],
        [["In 'Ich möchte mit Karte zahlen', where does the infinitive verb 'zahlen' go?", ["At the very end", "Right after 'Ich'", "Before 'möchte'"], 0]]
      ),
      15: mkDay(
        "A1 Tip: Separable verbs like 'aufstehen' (wake/get up) split in the present tense: 'Ich stehe um 7 Uhr auf.'",
        [
          ["Ich stehe früh auf", "ikh SHTAY-uh frur owf", "I get up early", "Jeden Tag stehe ich um sechs Uhr auf."],
          ["Ich frühstücke", "ikh FRUR-shtur-kuh", "I eat breakfast", "Danach frühstücke ich zu Hause."],
          ["Ich gehe zur Arbeit", "ikh GAY-uh tsoor AHR-byt", "I go to work", "Um acht gehe ich zur Arbeit."],
          ["Ich gehe schlafen", "ikh GAY-uh SHLAH-fen", "I go to sleep", "Um elf Uhr gehe ich schlafen."]
        ],
        [
          ["A", "Wann stehst du morgens auf?", "vahn shtayst doo MOR-gens owf?", "When do you get up in the morning?"],
          ["B", "Ich stehe früh auf und lerne zwanzig Minuten Deutsch.", "ikh SHTAY-uh frur owf oont LEHR-nuh TSVAHN-tsikh mee-NOO-ten doytsh.", "I get up early and study German for 20 minutes."]
        ],
        [["What happens to the prefix 'auf-' in 'aufstehen' in a normal present sentence?", ["It moves to the end", "It disappears", "It stays before 'Ich'"], 0]]
      ),
      16: mkDay(
        "A1 Tip: Possessive 'mein' adds '-e' before feminine/plural nouns: 'mein Bruder' (m), 'meine Schwester' (f).",
        [
          ["Meine Familie", "MY-nuh fah-MEE-lyuh", "My family", "Meine Familie wohnt in Jordanien."],
          ["Mein Freund / Meine Freundin", "myn froynt / MY-nuh FROYN-din", "My friend (m/f)", "Das ist mein guter Freund.", "Mein Freund und meine Freundin"],
          ["Bruder und Schwester", "BROO-der oont SHVES-ter", "Brother and sister", "Ich habe einen Bruder und eine Schwester."],
          ["Eltern und Kinder", "EL-tern oont KIN-der", "Parents and children", "Meine Eltern sind sehr freundlich."]
        ],
        [
          ["A", "Hast du Geschwister?", "hahst doo guh-SHVIS-ter?", "Do you have siblings?"],
          ["B", "Ja, einen Bruder und eine Schwester.", "yah, Y-nen BROO-der oont Y-nuh SHVES-ter.", "Yes, one brother and one sister."]
        ],
        [["Which form is correct for 'my sister' (feminine)?", ["meine Schwester", "mein Schwester", "meiner Schwester"], 0]]
      ),
      17: mkDay(
        "A1 Tip: In German, drop 'ein/eine' when stating your profession: 'Ich bin Lehrer' (not 'ein Lehrer').",
        [
          ["Was machen Sie beruflich?", "vahs MAH-khen zee beh-ROOF-likh", "What do you do for a living?", "Darf ich fragen, was machen Sie beruflich?"],
          ["Ich arbeite als ...", "ikh AHR-by-tuh ahls ...", "I work as ...", "Ich arbeite als Ingenieur.", "Ich arbeite als Ingenieur"],
          ["Ich studiere ...", "ikh shtoo-DEE-ruh ...", "I study (at university) ...", "Ich studiere Informatik.", "Ich studiere Informatik"],
          ["Ich habe viel zu tun", "ikh HAH-buh feel tsoo toon", "I have a lot to do", "Heute habe ich viel zu tun."]
        ],
        [
          ["A", "Was machen Sie beruflich?", "vahs MAH-khen zee beh-ROOF-likh?", "What do you do for a living?"],
          ["B", "Ich arbeite als Entwickler und studiere nebenbei.", "ikh AHR-by-tuh ahls ent-VIK-ler oont shtoo-DEE-ruh NAY-ben-by.", "I work as a developer and study on the side."]
        ],
        [["How do you say 'I am a teacher' in German?", ["Ich bin Lehrer", "Ich bin ein Lehrer", "Ich habe Lehrer"], 0]]
      ),
      18: mkDay(
        "A1 Tip: Weather expressions use impersonal 'Es': 'Es regnet' (It's raining), 'Es ist kalt' (It's cold).",
        [
          ["Wie ist das Wetter?", "vee ist dahs VET-ter", "How is the weather?", "Wie ist das Wetter heute bei euch?"],
          ["Die Sonne scheint", "dee ZON-nuh shynt", "The sun is shining", "Es ist warm und die Sonne scheint."],
          ["Es regnet", "es RAYK-net", "It is raining", "Nimm einen Schirm mit, es regnet!"],
          ["Es ist kalt / warm", "es ist kahlt / vahrm", "It is cold / warm", "Im Winter ist es sehr kalt.", "Es ist kalt. Es ist warm."]
        ],
        [
          ["A", "Wie ist das Wetter heute?", "vee ist dahs VET-ter HOY-tuh?", "How is the weather today?"],
          ["B", "Die Sonne scheint, aber es ist ein bisschen kalt.", "dee ZON-nuh shynt, AH-ber es ist yn BIS-khen kahlt.", "The sun is shining, but it's a bit cold."]
        ],
        [["What does 'Es regnet' mean?", ["It is sunny", "It is raining", "It is warm"], 1]]
      ),
      19: mkDay(
        "A1 Tip: Use 'In meiner Freizeit...' (In my free time...) — remember V2 verb order: 'In meiner Freizeit lese ich gern.'",
        [
          ["In meiner Freizeit", "in MY-ner FRY-tsyt", "In my free time", "In meiner Freizeit lese ich gern."],
          ["Ich höre gern Musik", "ikh HUR-ruh gehrn moo-ZEEK", "I like listening to music", "Abends höre ich gern Musik."],
          ["Ich mache Sport", "ikh MAH-khuh shport", "I do sports / exercise", "Ich mache dreimal pro Woche Sport."],
          ["Ich lese ein Buch", "ikh LAY-zuh yn bookh", "I am reading a book", "Gerade lese ich ein interessantes Buch."]
        ],
        [
          ["A", "Was machst du in deiner Freizeit?", "vahs mahkhst doo in DY-ner FRY-tsyt?", "What do you do in your free time?"],
          ["B", "Ich lese gern und lerne neue Sprachen!", "ikh LAY-zuh gehrn oont LEHR-nuh NOY-uh SHPRAH-khen!", "I like reading and learning new languages!"]
        ],
        [["Why do we say 'In meiner Freizeit lese ich' instead of '... ich lese'?", ["V2 rule keeps the verb in 2nd slot", "It's a question", "It's past tense"], 0]]
      ),
      20: mkDay(
        "A1 Tip: 'Hast du Lust auf...?' (Do you feel like...?) is one of the most natural ways to invite a friend.",
        [
          ["Hast du am Wochenende Zeit?", "hahst doo ahm VOKH-en-en-duh tsyt", "Are you free on the weekend?", "Hast du am Wochenende Zeit für Kaffee?"],
          ["Hast du Lust auf ...?", "hahst doo loost owf ...", "Do you feel like ...?", "Hast du Lust auf Kino?", "Hast du Lust auf Kino?"],
          ["Gute Idee!", "GOO-tuh ee-DAY", "Good idea!", "Kino am Samstag? Gute Idee!"],
          ["Wann treffen wir uns?", "vahn TREF-fen veer oons", "When shall we meet?", "Wann und wo treffen wir uns?"]
        ],
        [
          ["A", "Hast du am Samstag Lust auf einen Kaffee?", "hahst doo ahm ZAHMS-tahk loost owf Y-nen KAH-fay?", "Feel like coffee on Saturday?"],
          ["B", "Gute Idee! Wann treffen wir uns?", "GOO-tuh ee-DAY! vahn TREF-fen veer oons?", "Good idea! When shall we meet?"]
        ],
        [["What does 'Wann treffen wir uns?' mean?", ["Good idea!", "When shall we meet?", "Do you have time?"], 1]]
      ),
      21: mkDay(
        "Week 3 Review: You can now describe your daily routine, work, weather, hobbies, and weekend invitations.",
        [
          ["Am Wochenende", "ahm VOKH-en-en-duh", "On the weekend", "Am Wochenende besuche ich meine Familie."],
          ["Es macht Spaß!", "es mahkht shpahss", "It is fun!", "Sprachen lernen macht großen Spaß!"],
          ["Ich bin beschäftigt", "ikh bin beh-SHEF-tikht", "I am busy", "Tut mir leid, heute bin ich beschäftigt."],
          ["Bis nächste Woche!", "bis NAYKHS-tuh VOKH-uh", "See you next week!", "Alles Gute und bis nächste Woche!"]
        ],
        [
          ["A", "Macht dir der Kurs Spaß?", "mahkht deer dehr koors shpahss?", "Are you enjoying the course?"],
          ["B", "Ja, sehr! Bis nächste Woche!", "yah, zayr! bis NAYKHS-tuh VOKH-uh!", "Yes, very much! See you next week!"]
        ],
        [["What does 'Es macht Spaß!' mean?", ["I am busy", "It is fun!", "See you next week"], 1]]
      ),
      22: mkDay(
        "A1 Tip: 'Ich mag' (I like) is used with nouns; 'gern' + verb is used with actions; 'lieber' means 'prefer'.",
        [
          ["Ich mag ...", "ikh mahk ...", "I like ... (noun)", "Ich mag grünen Tee.", "Ich mag Tee"],
          ["Ich trinke lieber Tee", "ikh TRING-kuh LEE-ber tay", "I prefer drinking tea", "Morgens trinke ich lieber Tee als Kaffee."],
          ["Das gefällt mir", "dahs guh-FELT meer", "I like that / That appeals to me", "Diese Stadt gefällt mir sehr."],
          ["Das ist mir egal", "dahs ist meer ay-GAHL", "I don't mind / Either is fine", "Tee oder Kaffee? Das ist mir egal."]
        ],
        [
          ["A", "Magst du Kaffee oder lieber Tee?", "mahkst doo KAH-fay OH-der LEE-ber tay?", "Do you like coffee or prefer tea?"],
          ["B", "Ich trinke lieber Tee, aber beides gefällt mir.", "ikh TRING-kuh LEE-ber tay, AH-ber BY-des guh-FELT meer.", "I prefer tea, though I like both."]
        ],
        [["Which word expresses 'prefer' with a verb in German?", ["lieber", "egal", "gestern"], 0]]
      ),
      23: mkDay(
        "A1 Tip: Everyday German past tense uses 'haben/sein' + past participle ('ge-...t/en') at the end: 'Ich habe gelernt.'",
        [
          ["Gestern", "GES-tern", "Yesterday", "Gestern war ein langer Tag."],
          ["Ich habe gelernt", "ikh HAH-buh guh-LEHRNT", "I studied / learned", "Gestern habe ich eine Stunde gelernt."],
          ["Ich bin gegangen", "ikh bin guh-GAHNG-en", "I went", "Ich bin in den Park gegangen."],
          ["Es war wunderbar", "es vahr VOON-der-bahr", "It was wonderful", "Die Reise war wunderbar!"]
        ],
        [
          ["A", "Was hast du gestern gemacht?", "vahs hahst doo GES-tern guh-MAHKHT?", "What did you do yesterday?"],
          ["B", "Ich habe gelernt und bin spazieren gegangen.", "ikh HAH-buh guh-LEHRNT oont bin shpah-TSEE-ren guh-GAHNG-en.", "I studied and went for a walk."]
        ],
        [["Which auxiliary verb pairs with movement verbs like 'gehen' in the past?", ["sein (ich bin gegangen)", "haben", "werden"], 0]]
      ),
      24: mkDay(
        "A1 Tip: Express future plans easily with 'Ich möchte...' or present tense + future time word ('Nächstes Jahr reise ich...').",
        [
          ["Nächstes Jahr", "NAYKHS-tes yahr", "Next year", "Nächstes Jahr reise ich nach Wien."],
          ["Ich plane eine Reise", "ikh PLAH-nuh Y-nuh RY-zuh", "I am planning a trip", "Im Sommer plane ich eine Reise."],
          ["Mein Ziel ist ...", "myn tseel ist ...", "My goal is ...", "Mein Ziel ist flüssiges Deutsch.", "Mein Ziel ist Deutsch"],
          ["Ich werde üben", "ikh VEHR-duh UR-ben", "I will practice", "Ich werde jeden Tag weiter üben."]
        ],
        [
          ["A", "Was ist dein Ziel für nächstes Jahr?", "vahs ist dyn tseel furr NAYKHS-tes yahr?", "What is your goal for next year?"],
          ["B", "Ich plane eine Reise nach Deutschland und werde jeden Tag üben!", "ikh PLAH-nuh Y-nuh RY-zuh nahkh DOYTSH-lahnt oont VEHR-duh YAY-den tahk UR-ben!", "I'm planning a trip to Germany and will practice every day!"]
        ],
        [["What does 'Mein Ziel ist ...' mean?", ["Yesterday was...", "My goal is...", "I am tired"], 1]]
      ),
      25: mkDay(
        "A1 Tip: 'Mir ist kalt' (I feel cold) uses dative 'mir', whereas 'Ich bin müde' (I am tired) uses 'Ich bin'.",
        [
          ["Ich bin müde", "ikh bin MUR-duh", "I am tired", "Nach der Arbeit bin ich müde."],
          ["Ich freue mich!", "ikh FROY-uh mikh", "I am happy / looking forward to it!", "Ich freue mich auf morgen!"],
          ["Gute Besserung!", "GOO-tuh BES-seh-roong", "Get well soon!", "Du bist krank? Gute Besserung!"],
          ["Ich brauche eine Pause", "ikh BROW-khuh Y-nuh POW-zuh", "I need a break", "Lass uns kurz Pause machen."]
        ],
        [
          ["A", "Wie fühlst du dich heute?", "vee furlst doo dikh HOY-tuh?", "How do you feel today?"],
          ["B", "Ein bisschen müde, ich brauche eine kurze Pause.", "yn BIS-khen MUR-duh, ikh BROW-khuh Y-nuh KOOR-tsuh POW-zuh.", "A bit tired, I need a short break."]
        ],
        [["When do you say 'Gute Besserung!'?", ["When someone is sick", "At bedtime", "At a restaurant"], 0]]
      ),
      26: mkDay(
        "A1 Tip: Predicate adjectives after 'ist/sind' don't change endings: 'Die Stadt ist schön / ruhig / alt.'",
        [
          ["schön und modern", "shurn oont moh-DEHRN", "beautiful and modern", "Das Viertel ist schön und modern."],
          ["ruhig und sauber", "ROO-ikh oont ZOW-ber", "quiet and clean", "Der Park ist sehr ruhig und sauber."],
          ["alt und historisch", "ahlt oont his-TOH-rish", "old and historic", "Die Altstadt ist sehr historisch."],
          ["voll / lebendig", "fol / leh-BEN-dikh", "crowded / lively", "Abends ist die Straße sehr lebendig.", "voll und lebendig"]
        ],
        [
          ["A", "Wie ist deine Stadt?", "vee ist DY-nuh shtaht?", "What is your city like?"],
          ["B", "Sie ist modern, lebendig und sehr schön!", "zee ist moh-DEHRN, leh-BEN-dikh oont zayr shurn!", "It is modern, lively, and very beautiful!"]
        ],
        [["What does 'ruhig und sauber' mean?", ["Old and crowded", "Quiet and clean", "Expensive and far"], 1]]
      ),
      27: mkDay(
        "A1 Tip: 'Aber' (but) and 'und' (and) keep normal word order; 'weil' (because) sends the verb to the end!",
        [
          ["Ich denke, dass ...", "ikh DENG-kuh, dahs ...", "I think that ...", "Ich denke, dass Übung hilft.", "Ich denke, dass es gut ist"],
          ["Meiner Meinung nach", "MY-ner MY-noong nahkh", "In my opinion", "Meiner Meinung nach ist das sinnvoll."],
          ["aber / außerdem", "AH-ber / OW-ser-daym", "but / moreover", "Es ist schwer, aber sehr nützlich.", "aber und außerdem"],
          ["weil es wichtig ist", "vyl es VIKH-tikh ist", "because it is important", "Ich lerne, weil es mir wichtig ist."]
        ],
        [
          ["A", "Warum lernst du fünf Sprachen?", "vah-ROOM lehrnst doo furnf SHPRAH-khen?", "Why are you learning five languages?"],
          ["B", "Weil es interessant ist — und außerdem macht es Spaß!", "vyl es in-ter-es-AHNT ist — oont OW-ser-daym mahkht es shpahss!", "Because it's interesting — and moreover it's fun!"]
        ],
        [["What does 'Meiner Meinung nach' mean?", ["Because it is late", "In my opinion", "Tomorrow morning"], 1]]
      ),
      28: mkDay(
        "Capstone: Congratulations on 28 days of German A1! Keep reviewing via SRS daily to lock in every structure.",
        [
          ["Ich mache Fortschritte", "ikh MAH-khuh FORT-shrit-tuh", "I am making progress", "Jede Woche mache ich Fortschritte."],
          ["Übung macht den Meister", "UR-boong mahkht dayn MY-ster", "Practice makes perfect", "Dranbleiben — Übung macht den Meister!"],
          ["Ich bin stolz auf mich", "ikh bin shtolts owf mikh", "I am proud of myself", "Nach vier Wochen bin ich stolz auf mich!"],
          ["Weiter geht's!", "VY-ter gayts", "Onward / Let's keep going!", "Fertig mit Monat eins — weiter geht's!"]
        ],
        [
          ["A", "Du sprichst schon viel besser Deutsch!", "doo shprikhst shohn feel BES-ser doytsh!", "You already speak German much better!"],
          ["B", "Danke! Übung macht den Meister — weiter geht's!", "DAN-kuh! UR-boong mahkht dayn MY-ster — VY-ter gayts!", "Thanks! Practice makes perfect — let's keep going!"]
        ],
        [["What does 'Übung macht den Meister' mean?", ["Practice makes perfect", "I need a break", "See you next year"], 0]]
      )
    },

    zh: {
      8: mkDay("Measure Word Note: '杯' (bēi) counts cups/glasses: '一杯咖啡' (a cup of coffee).", [
        ["一杯咖啡", "yī bēi kāfēi", "A cup of coffee", "我要一杯热咖啡。"],
        ["一杯热茶", "yī bēi rè chá", "A cup of hot tea", "请给我一杯热茶。"],
        ["冰水", "bīng shuǐ", "Ice water", "不要冰水，要温水。"],
        ["买单", "mǎidān", "Check / Pay the bill", "服务员，买单！"]
      ], [["A", "你好，我要一杯热茶。", "nǐ hǎo, wǒ yào yī bēi rè chá.", "Hello, I want a cup of hot tea."], ["B", "好的，马上来！", "hǎo de, mǎshàng lái!", "Okay, coming right away!"]], [["Which measure word counts cups of coffee or tea?", ["杯 (bēi)", "个 (gè)", "本 (běn)"], 0]]),
      9: mkDay("Food Note: '好吃' (hǎochī = good to eat / delicious) and '好喝' (hǎohē = good to drink).", [
        ["菜单", "càidān", "Menu", "请问，可以看一下菜单吗？"],
        ["我饿了", "wǒ è le", "I'm hungry", "中午了，我饿了。"],
        ["很好吃！", "hěn hǎochī!", "Very delicious!", "这个面条很好吃！"],
        ["不要辣", "bú yào là", "Not spicy, please", "请不要太辣。"]
      ], [["A", "这个菜很好吃！", "zhège cài hěn hǎochī!", "This dish is very delicious!"], ["B", "太好了！你还要米饭吗？", "tài hǎo le! nǐ hái yào mǐfàn ma?", "Great! Do you want more rice?"]], [["What does '很好吃' mean?", ["Too expensive", "Very delicious", "Not spicy"], 1]]),
      10: mkDay("Transit Note: '坐' (zuò, sit) is used for riding transport: '坐地铁' (take the subway).", [
        ["地铁站", "dìtiě zhàn", "Subway station", "最近的地铁站在哪里？"],
        ["一张票", "yī zhāng piào", "One ticket", "我要买一张票。"],
        ["坐出租车", "zuò chūzūchē", "Take a taxi", "我们坐出租车去吧。"],
        ["几点出发？", "jǐ diǎn chūfā?", "What time do we depart?", "火车几点出发？"]
      ], [["A", "我要买一张去机场的票。", "wǒ yào mǎi yī zhāng qù jīchǎng de piào.", "I want to buy a ticket to the airport."], ["B", "好的，三十分钟后出发。", "hǎo de, sānshí fēnzhōng hòu chūfā.", "Okay, it departs in 30 minutes."]], [["Which verb means 'to take/ride' a subway or taxi?", ["坐 (zuò)", "吃 (chī)", "看 (kàn)"], 0]]),
      11: mkDay("Shopping Note: '可以刷卡吗？' (Can I pay by card?) or '微信/支付宝' (WeChat/Alipay) are everyday phrases.", [
        ["可以试一下吗？", "kěyǐ shì yīxià ma?", "Can I try it on?", "这件衣服可以试一下吗？"],
        ["便宜一点", "piányi yīdiǎn", "A little cheaper", "可以便宜一点吗？"],
        ["可以刷卡吗？", "kěyǐ shuākǎ ma?", "Can I pay by card?", "请问，这里可以刷卡吗？"],
        ["收据", "shōujù", "Receipt", "请给我收据，谢谢。"]
      ], [["A", "这件很合适！可以刷卡吗？", "zhè jiàn hěn héshì! kěyǐ shuākǎ ma?", "This fits great! Can I pay by card?"], ["B", "可以，没问题。", "kěyǐ, méi wèntí.", "Yes, no problem."]], [["What does '可以刷卡吗？' ask?", ["Can I try it on?", "Can I pay by card?", "Is it cheaper?"], 1]]),
      12: mkDay("Hotel Note: '房间' (fángjiān) means room, and '密码' (mìmǎ) means password.", [
        ["我预订了房间", "wǒ yùdìng le fángjiān", "I booked a room", "你好，我预订了房间。"],
        ["房卡", "fángkǎ", "Room key card", "这是您的房卡。"],
        ["Wi-Fi密码", "Wi-Fi mìmǎ", "Wi-Fi password", "请问Wi-Fi密码是多少？"],
        ["几点吃早饭？", "jǐ diǎn chī zǎofàn?", "What time is breakfast?", "明天几点吃早饭？"]
      ], [["A", "你好，我预订了房间。", "nǐ hǎo, wǒ yùdìng le fángjiān.", "Hello, I booked a room."], ["B", "欢迎！这是您的房卡。", "huānyíng! zhè shì nín de fángkǎ.", "Welcome! Here is your room card."]], [["What does '密码' (mìmǎ) mean?", ["Breakfast", "Password", "Subway"], 1]]),
      13: mkDay("Help Note: '请帮帮我' (Please help me) doubles the verb '帮' to sound warmer and more natural.", [
        ["请帮帮我", "qǐng bāngbang wǒ", "Please help me", "不好意思，请帮帮我！"],
        ["药店在哪里？", "yàodiàn zài nǎlǐ?", "Where is the pharmacy?", "附近有药店吗？"],
        ["医院", "yīyuàn", "Hospital", "请带我去医院。"],
        ["我迷路了", "wǒ mílù le", "I am lost", "对不起，我迷路了。"]
      ], [["A", "不好意思，我迷路了，请帮帮我。", "bù hǎoyìsi, wǒ mílù le, qǐng bāngbang wǒ.", "Excuse me, I'm lost, please help me."], ["B", "别担心，你想去哪里？", "bié dānxīn, nǐ xiǎng qù nǎlǐ?", "Don't worry, where do you want to go?"]], [["What does '我迷路了' mean?", ["I'm hungry", "I am lost", "I'm tired"], 1]]),
      14: mkDay("Week 2 Review: Combine '请问' (excuse me), '我要' (I want), and '多少钱' across any city situation.", [
        ["请问", "qǐngwèn", "Excuse me / May I ask", "请问，洗手间在哪里？"],
        ["非常感谢", "fēicháng gǎnxiè", "Thank you very much", "非常感谢您的帮助！"],
        ["没关系", "méi guānxi", "It doesn't matter / No worries", "没关系，慢慢来。"],
        ["下次见", "xiàcì jiàn", "See you next time", "谢谢，下次见！"]
      ], [["A", "非常感谢你的帮助！", "fēicháng gǎnxiè nǐ de bāngzhù!", "Thank you so much for your help!"], ["B", "没关系，下次见！", "méi guānxi, xiàcì jiàn!", "No worries, see you next time!"]], [["What does '没关系' mean?", ["No worries / It doesn't matter", "How much?", "See you tomorrow"], 0]]),
      15: mkDay("Routine Note: Time goes before action: '我每天七点起床' (I every-day 7-o'clock wake-up).", [
        ["起床", "qǐchuáng", "Wake up / Get out of bed", "我每天七点起床。"],
        ["吃早饭", "chī zǎofàn", "Eat breakfast", "我八点吃早饭。"],
        ["学习", "xuéxí", "Study / Learn", "我每天学习中文。"],
        ["睡觉", "shuìjiào", "Sleep", "我晚上十一点睡觉。"]
      ], [["A", "你每天几点起床？", "nǐ měitiān jǐ diǎn qǐchuáng?", "What time do you wake up every day?"], ["B", "我七点起床，然后学习中文。", "wǒ qī diǎn qǐchuáng, ránhòu xuéxí Zhōngwén.", "I wake up at 7, then study Chinese."]], [["What does '起床' mean?", ["Go to sleep", "Get out of bed", "Eat dinner"], 1]]),
      16: mkDay("Family Note: '的' (de) shows possession, often dropped with close family ('我妈妈' = my mom).", [
        ["家人", "jiārén", "Family members", "我很爱我的家人。"],
        ["朋友", "péngyou", "Friend", "他是我的好朋友。"],
        ["爸爸和妈妈", "bàba hé māma", "Dad and mom", "我爸爸和妈妈住在北京。"],
        ["哥哥和妹妹", "gēge hé mèimei", "Older brother & younger sister", "我有一个哥哥。"]
      ], [["A", "这是你的好朋友吗？", "zhè shì nǐ de hǎo péngyou ma?", "Is this your good friend?"], ["B", "是的，他也是我的同学。", "shì de, tā yě shì wǒ de tóngxué.", "Yes, he is also my classmate."]], [["What does '朋友' (péngyou) mean?", ["Teacher", "Friend", "Brother"], 1]]),
      17: mkDay("Work Note: '我是...' (I am a...) needs no 'a/an' before job titles: '我是老师'.", [
        ["工作", "gōngzuò", "Work / Job", "我很喜欢我的工作。"],
        ["学生", "xuésheng", "Student", "我是大学生。"],
        ["老师", "lǎoshī", "Teacher", "王老师教中文。"],
        ["很忙", "hěn máng", "Very busy", "这周我很忙。"]
      ], [["A", "你在哪里工作？", "nǐ zài nǎlǐ gōngzuò?", "Where do you work?"], ["B", "我在一家科技公司工作，今天很忙。", "wǒ zài yī jiā kējì gōngsī gōngzuò, jīntiān hěn máng.", "I work at a tech company, today is very busy."]], [["What does '很忙' mean?", ["Very busy", "Very tasty", "Very cold"], 0]]),
      18: mkDay("Weather Note: Adjectives like '热' (hot) and '冷' (cold) usually take '很' (hěn) instead of '是'.", [
        ["天气怎么样？", "tiānqì zěnmeyàng?", "How is the weather?", "今天天气怎么样？"],
        ["很热", "hěn rè", "Very hot", "夏天这里很热。"],
        ["很冷", "hěn lěng", "Very cold", "冬天北京很冷。"],
        ["下雨了", "xiàyǔ le", "It's raining", "带伞吧，外面下雨了！"]
      ], [["A", "今天天气怎么样？", "jīntiān tiānqì zěnmeyàng?", "How is the weather today?"], ["B", "有点冷，而且下雨了。", "yǒudiǎn lěng, érqiě xiàyǔ le.", "A bit cold, and it's raining."]], [["How do you say 'It is raining' in Mandarin?", ["下雨了", "很热", "起床"], 0]]),
      19: mkDay("Hobbies Note: '喜欢' (xǐhuan = like) works before both nouns and verbs.", [
        ["我喜欢看书", "wǒ xǐhuan kànshū", "I like reading books", "周末我喜欢看书。"],
        ["听音乐", "tīng yīnyuè", "Listen to music", "我喜欢一边走一边听音乐。"],
        ["运动", "yùndòng", "Exercise / Sports", "你喜欢什么运动？"],
        ["旅行", "lǚxíng", "Travel", "我非常喜欢旅行。"]
      ], [["A", "周末你喜欢做什么？", "zhōumò nǐ xǐhuan zuò shénme?", "What do you like doing on the weekend?"], ["B", "我喜欢看书、听音乐和运动。", "wǒ xǐhuan kànshū, tīng yīnyuè hé yùndòng.", "I like reading, listening to music, and exercising."]], [["What does '听音乐' mean?", ["Read books", "Listen to music", "Travel"], 1]]),
      20: mkDay("Plans Note: Adding '吧' (ba) at the end turns a sentence into a friendly suggestion: '我们走吧！'", [
        ["周末有空吗？", "zhōumò yǒukòng ma?", "Are you free this weekend?", "你这个周末有空吗？"],
        ["一起喝咖啡吧", "yīqǐ hē kāfēi ba", "Let's grab coffee together", "下午一起喝咖啡吧！"],
        ["好主意！", "hǎo zhǔyi!", "Good idea!", "好主意，几点见？"],
        ["几点见面？", "jǐ diǎn jiànmiàn?", "What time shall we meet?", "我们三点见面吧。"]
      ], [["A", "周末有空吗？一起喝咖啡吧！", "zhōumò yǒukòng ma? yīqǐ hē kāfēi ba!", "Free this weekend? Let's get coffee!"], ["B", "好主意！星期六下午见。", "hǎo zhǔyi! xīngqīliù xiàwǔ jiàn.", "Good idea! See you Saturday afternoon."]], [["What tone/nuance does '吧' (ba) add at the end of a sentence?", ["Friendly suggestion ('Let's...')", "Strong negation", "Past tense"], 0]]),
      21: mkDay("Week 3 Review: Notice Mandarin verbs never conjugate for I/you/he — context and time words do the work!", [
        ["每天", "měitiān", "Every day", "我每天都练习。"],
        ["周末", "zhōumò", "Weekend", "周末愉快！"],
        ["很有意思", "hěn yǒuyìsi", "Very interesting", "学外语很有意思。"],
        ["下周见", "xiàzhōu jiàn", "See you next week", "保重，下周见！"]
      ], [["A", "学中文有意思吗？", "xué Zhōngwén yǒuyìsi ma?", "Is learning Chinese interesting?"], ["B", "非常有意思！下周见。", "fēicháng yǒuyìsi! xiàzhōu jiàn.", "Very interesting! See you next week."]], [["What does '很有意思' mean?", ["Very busy", "Very interesting", "Very far"], 1]]),
      22: mkDay("Preferences Note: '最喜欢' (zuì xǐhuan) means 'favorite / like the most'.", [
        ["我最喜欢...", "wǒ zuì xǐhuan ...", "My favorite is ...", "我最喜欢喝绿茶。", "我最喜欢绿茶"],
        ["更喜欢", "gèng xǐhuan", "Prefer / Like even more", "我更喜欢安静的地方。"],
        ["都可以", "dōu kěyǐ", "Either / Any is fine", "茶还是咖啡？都可以。"],
        ["不错", "búcuò", "Not bad / Pretty good", "这个想法很不错！"]
      ], [["A", "你更喜欢茶还是咖啡？", "nǐ gèng xǐhuan chá háishì kāfēi?", "Do you prefer tea or coffee?"], ["B", "都可以，但我最喜欢绿茶。", "dōu kěyǐ, dàn wǒ zuì xǐhuan lǜchá.", "Either is fine, but green tea is my favorite."]], [["What does '都可以' mean?", ["Not allowed", "Either / All are fine", "Too expensive"], 1]]),
      23: mkDay("Past Note: '了' (le) after a verb marks a completed action: '我去了公园' (I went to the park).", [
        ["昨天", "zuótiān", "Yesterday", "昨天我学习了一个小时。"],
        ["我去了...", "wǒ qù le ...", "I went to ...", "昨天我去了书店。", "我去了书店"],
        ["我看了...", "wǒ kàn le ...", "I watched / read ...", "我看了一部好电影。", "我看了一部电影"],
        ["很开心", "hěn kāixīn", "Very happy", "昨天玩得很开心！"]
      ], [["A", "你昨天做什么了？", "nǐ zuótiān zuò shénme le?", "What did you do yesterday?"], ["B", "我去了书店，很开心。", "wǒ qù le shūdiàn, hěn kāixīn.", "I went to the bookstore and was very happy."]], [["Which particle often indicates a completed action in Mandarin?", ["了 (le)", "吗 (ma)", "呢 (ne)"], 0]]),
      24: mkDay("Future Note: '打算' (dǎsuàn = plan to) and '想' (xiǎng = want to) express future intentions clearly.", [
        ["明年", "míngnián", "Next year", "明年我想去中国旅行。"],
        ["我打算...", "wǒ dǎsuàn ...", "I plan to ...", "我打算继续学习五门语言。", "我打算继续学习"],
        ["目标", "mùbiāo", "Goal", "我的目标是能流利对话。"],
        ["加油！", "jiāyóu!", "Keep it up / You've got this!", "每天进步一点，加油！"]
      ], [["A", "你明年有什么打算？", "nǐ míngnián yǒu shénme dǎsuàn?", "What plans do you have for next year?"], ["B", "我打算去北京旅行，加油！", "wǒ dǎsuàn qù Běijīng lǚxíng, jiāyóu!", "I plan to travel to Beijing — let's go!"]], [["What does '加油！' literally & idiomatically mean?", ["Add oil! / Keep it up!", "Good night!", "How much?"], 0]]),
      25: mkDay("Well-being Note: '有点' (yǒudiǎn) before an adjective softens it to 'a bit': '有点累' (a bit tired).", [
        ["我有点累", "wǒ yǒudiǎn lèi", "I am a bit tired", "今天工作很久，有点累。"],
        ["休息一下", "xiūxi yīxià", "Take a short rest", "我们休息一下吧。"],
        ["保重身体", "bǎozhòng shēntǐ", "Take care of your health", "天气冷了，保重身体。"],
        ["感觉好多了", "gǎnjué hǎo duō le", "Feeling much better", "睡了一觉，感觉好多了。"]
      ], [["A", "你还好吗？看起来有点累。", "nǐ hái hǎo ma? kàn qǐlái yǒudiǎn lèi.", "Are you okay? You look a bit tired."], ["B", "谢谢关心，休息一下就好了。", "xièxie guānxīn, xiūxi yīxià jiù hǎo le.", "Thanks for caring, a short rest will help."]], [["What does '休息一下' mean?", ["Take a short rest", "Wake up early", "Go straight"], 0]]),
      26: mkDay("Description Note: Place adjectives right before '的' + noun: '安静的公园' (quiet park).", [
        ["很漂亮", "hěn piàoliang", "Very beautiful", "这座城市很漂亮。"],
        ["很安静", "hěn ānjìng", "Very quiet", "这个咖啡馆很安静。"],
        ["很热闹", "hěn rènao", "Lively / bustling", "晚上夜市很热闹。"],
        ["很方便", "hěn fāngbiàn", "Very convenient", "坐地铁非常方便。"]
      ], [["A", "你喜欢这个城市吗？", "nǐ xǐhuan zhège chéngshì ma?", "Do you like this city?"], ["B", "很喜欢！又漂亮又方便。", "hěn xǐhuan! yòu piàoliang yòu fāngbiàn.", "Love it! Both beautiful and convenient."]], [["What does '很方便' mean?", ["Very convenient", "Very noisy", "Very old"], 0]]),
      27: mkDay("Connectors Note: Mandarin loves paired connectors: '因为...所以...' (Because... therefore...) and '虽然...但是...' (Although... but...).", [
        ["我觉得...", "wǒ juéde ...", "I think / feel that ...", "我觉得每天练习很重要。", "我觉得很好"],
        ["因为...所以...", "yīnwèi ... suǒyǐ ...", "Because ... therefore ...", "因为喜欢，所以我每天学。", "因为喜欢，所以学习"],
        ["但是", "dànshì", "But / However", "声调有点难，但是很有趣。"],
        ["而且", "érqiě", "Moreover / And also", "它不贵，而且很好用。"]
      ], [["A", "你觉得中文难吗？", "nǐ juéde Zhōngwén nán ma?", "Do you think Chinese is hard?"], ["B", "我觉得声调有点难，但是非常有意思！", "wǒ juéde shēngdiào yǒudiǎn nán, dànshì fēicháng yǒuyìsi!", "I think tones are a bit hard, but very interesting!"]], [["What does '我觉得...' mean?", ["I think / feel...", "I forgot...", "I went..."], 0]]),
      28: mkDay("Capstone: 28 days of Mandarin tones, Pinyin, and high-frequency characters — keep daily SRS active!", [
        ["进步很大", "jìnbù hěn dà", "Great progress", "你的中文进步很大！"],
        ["坚持就是胜利", "jiānchí jiùshì shènglì", "Persistence is victory", "每天十分钟，坚持就是胜利。"],
        ["继续努力", "jìxù nǔlì", "Keep working hard", "我会继续努力学习！"],
        ["太棒了！", "tài bàng le!", "Awesome / Fantastic!", "完成四周了，太棒了！"]
      ], [["A", "恭喜你完成四周课程！", "gōngxǐ nǐ wánchéng sì zhōu kèchéng!", "Congratulations on completing 4 weeks!"], ["B", "谢谢！我会继续努力！", "xièxie! wǒ huì jìxù nǔlì!", "Thank you! I will keep working hard!"]], [["What does '太棒了！' mean?", ["Awesome / Fantastic!", "Too expensive!", "See you later!"], 0]])
    },

    ru: {
      8: mkDay("Café Note: 'Мне, пожалуйста...' (For me, please...) is the easiest polite way to order anything in Russian.", [
        ["Один кофе, пожалуйста", "ah-DEEN KO-fyeh, pah-ZHAH-loo-stuh", "One coffee, please", "Один чёрный кофе, пожалуйста."],
        ["Чай и воду", "chy ee VO-doo", "Tea and water", "Мне зелёный чай и воду."],
        ["Счёт, пожалуйста", "shchyot, pah-ZHAH-loo-stuh", "The bill, please", "Извините, счёт, пожалуйста."],
        ["Оплата картой", "ah-PLAH-tah KAHR-toy", "Payment by card", "Можно оплатить картой?"]
      ], [["A", "Мне один чай, пожалуйста.", "mnyeh ah-DEEN chy, pah-ZHAH-loo-stuh.", "One tea for me, please."], ["B", "Конечно! Оплата картой?", "kah-NYEHSH-nah! ah-PLAH-tah KAHR-toy?", "Of course! Paying by card?"]], [["How do you ask for the bill in Russian?", ["Счёт, пожалуйста", "Один кофе", "Чай и воду"], 0]]),
      9: mkDay("Food Note: 'Очень вкусно!' (Very delicious!) always brings a smile to Russian hosts and chefs.", [
        ["Меню, пожалуйста", "mee-NYOO, pah-ZHAH-loo-stuh", "The menu, please", "Можно меню, пожалуйста?"],
        ["Я голоден / голодна", "yah GO-lah-dyen / gah-lahd-NAH", "I am hungry (m/f)", "Я очень голоден.", "Я голоден"],
        ["Очень вкусно!", "O-chyen FKOOS-nah", "Very delicious!", "Борщ очень вкусный!"],
        ["Без мяса", "byes MYAH-sah", "Without meat", "У вас есть блюда без мяса?"]
      ], [["A", "Можно меню, пожалуйста?", "MOZH-nah mee-NYOO, pah-ZHAH-loo-stuh?", "May I have the menu, please?"], ["B", "Вот, пожалуйста. Сегодня очень вкусный суп!", "vot, pah-ZHAH-loo-stuh. see-VO-dnyah O-chyen FKOOS-ny soop!", "Here you go. Today's soup is very delicious!"]], [["What does 'Очень вкусно!' mean?", ["Very delicious!", "Very expensive!", "Without meat"], 0]]),
      10: mkDay("Transit Note: 'Билет' (ticket), 'Поезд' (train), 'Станция' (station) are easy cognates once you read Cyrillic!", [
        ["Один билет до ...", "ah-DEEN bee-LYET doh ...", "One ticket to ...", "Один билет до центра, пожалуйста.", "Один билет до центра"],
        ["Станция метро", "STAHN-tsee-yah mee-TROH", "Metro station", "Какая следующая станция?"],
        ["Когда поезд?", "kahg-DAH PO-yest", "When is the train?", "Когда отправляется поезд?"],
        ["Туда и обратно", "too-DAH ee ah-BRAHT-nah", "Round trip (there and back)", "Билет туда и обратно, пожалуйста."]
      ], [["A", "Один билет туда и обратно, пожалуйста.", "ah-DEEN bee-LYET too-DAH ee ah-BRAHT-nah, pah-ZHAH-loo-stuh.", "One round-trip ticket, please."], ["B", "Вот ваш билет. Поезд через пять минут.", "vot vahsh bee-LYET. PO-yest CHYEH-ryes pyaht mee-NOOT.", "Here is your ticket. Train in 5 minutes."]], [["What does 'Туда и обратно' mean?", ["One-way", "Round trip", "Straight ahead"], 1]]),
      11: mkDay("Shopping Note: 'У вас есть...?' literally means 'By you is there...?' — Russian's way of saying 'Do you have...?'.", [
        ["У вас есть ...?", "oo vahs yest ...", "Do you have ...?", "У вас есть другой размер?", "У вас есть размер?"],
        ["Можно примерить?", "MOZH-nah pree-MYEH-reet", "Can I try it on?", "Извините, можно примерить?"],
        ["Слишком дорого", "SLEESH-kahm DO-rah-gah", "Too expensive", "Спасибо, это слишком дорого."],
        ["Чек, пожалуйста", "chyek, pah-ZHAH-loo-stuh", "The receipt, please", "Дайте, пожалуйста, чек."]
      ], [["A", "Извините, можно примерить?", "eez-vee-NEE-tyeh, MOZH-nah pree-MYEH-reet?", "Excuse me, can I try this on?"], ["B", "Да, конечно! Примерочная там.", "dah, kah-NYEHSH-nah! pree-MYEH-rahch-nah-yah tahm.", "Yes, of course! The fitting room is over there."]], [["How do you say 'Do you have ...?' in Russian?", ["У вас есть ...?", "Где ...?", "Сколько стоит?"], 0]]),
      12: mkDay("Hotel Note: 'Ключ от номера' (key to the room) and 'завтрак' (breakfast) are top hotel words.", [
        ["У меня бронь", "oo mee-NYAH bron", "I have a reservation", "Здравствуйте, у меня бронь."],
        ["Ключ от номера", "klyooch aht NO-myeh-rah", "Room key", "Вот ключ от вашего номера."],
        ["Пароль от Wi-Fi", "pah-ROL aht Wi-Fi", "Wi-Fi password", "Какой пароль от Wi-Fi?"],
        ["Во сколько завтрак?", "vah SKOL-kah ZAHF-trahk", "What time is breakfast?", "Подскажите, во сколько завтрак?"]
      ], [["A", "Здравствуйте, у меня бронь.", "ZDRAST-vooy-tyeh, oo mee-NYAH bron.", "Hello, I have a reservation."], ["B", "Добро пожаловать! Завтрак с семи утра.", "dah-BROH pah-ZHAH-lah-vaht! ZAHF-trahk s see-MEE oo-TRAH.", "Welcome! Breakfast is from 7 AM."]], [["What does 'завтрак' mean?", ["Key", "Breakfast", "Password"], 1]]),
      13: mkDay("Safety Note: 'Помогите!' (Help!) and 'Мне нужен врач' (I need a doctor) are vital emergency phrases.", [
        ["Мне нужна помощь", "mnyeh noozh-NAH PO-mahshch", "I need help", "Извините, мне нужна помощь!"],
        ["Где аптека?", "gdyeh ahp-TYEH-kah", "Where is the pharmacy?", "Здесь есть аптека рядом?"],
        ["Мне нужен врач", "mnyeh NOO-zhyen vrach", "I need a doctor", "Пожалуйста, мне нужен врач."],
        ["Я заблудился", "yah zah-bloo-DEEL-syah", "I am lost (m)", "Извините, я заблудился."]
      ], [["A", "Извините, я заблудился. Где аптека?", "eez-vee-NEE-tyeh, yah zah-bloo-DEEL-syah. gdyeh ahp-TYEH-kah?", "Excuse me, I'm lost. Where is the pharmacy?"], ["B", "Идите прямо, она на углу.", "ee-DEE-tyeh PRYAH-muh, ah-NAH nah oo-GLOO.", "Go straight ahead, it's on the corner."]], [["What does 'Где аптека?' ask?", ["Where is the metro?", "Where is the pharmacy?", "Where is the hotel?"], 1]]),
      14: mkDay("Week 2 Review: Notice how versatile 'Можно ...?' is across cafés, shops, hotels, and transit!", [
        ["Можно войти?", "MOZH-nah vy-TEE", "May I come in?", "Извините, можно войти?"],
        ["Большое спасибо", "bahl-SHO-yeh spah-SEE-buh", "Thank you very much", "Большое спасибо за помощь!"],
        ["Всё отлично", "fsyo aht-LEECH-nah", "Everything is great", "Спасибо, всё отлично!"],
        ["До встречи!", "dah FSTRYEH-chee", "See you later!", "Пока, до встречи!"]
      ], [["A", "Большое спасибо за всё!", "bahl-SHO-yeh spah-SEE-buh zah fsyo!", "Thank you so much for everything!"], ["B", "Пожалуйста! До встречи!", "pah-ZHAH-loo-stuh! dah FSTRYEH-chee!", "You're welcome! See you later!"]], [["What does 'До встречи!' mean?", ["See you later!", "Too expensive", "Good morning"], 0]]),
      15: mkDay("Routine Note: Russian present verbs change ending for 'Я' (-ю/-у): 'Я работаю' (I work), 'Я учу' (I study).", [
        ["Я встаю рано", "yah fstah-YOO RAH-nah", "I wake up early", "Каждый день я встаю в семь."],
        ["Я завтракаю", "yah ZAHF-trah-kah-yoo", "I eat breakfast", "Утром я завтракаю дома."],
        ["Я учу русский", "yah oo-CHOO ROOS-keey", "I study Russian", "Я учу русский каждый день."],
        ["Я ложусь спать", "yah lah-ZHOOS spaht", "I go to sleep", "Вечером я ложусь спать в одиннадцать."]
      ], [["A", "Во сколько ты встаёшь?", "vah SKOL-kah ty fstah-YOSH?", "What time do you wake up?"], ["B", "Я встаю рано и учу русский.", "yah fstah-YOO RAH-nah ee oo-CHOO ROOS-keey.", "I get up early and study Russian."]], [["What does 'Я учу русский' mean?", ["I wake up early", "I study Russian", "I go to sleep"], 1]]),
      16: mkDay("Family Note: 'Мой' (my, masc.) vs 'Моя' (my, fem.): 'мой брат' (my brother), 'моя семья' (my family).", [
        ["Моя семья", "mah-YAH seem-YAH", "My family", "Моя семья очень дружная."],
        ["Мой друг / Подруга", "moy drook / pah-DROO-gah", "My friend (m/f)", "Это мой лучший друг.", "Мой друг и подруга"],
        ["Брат и сестра", "braht ee sees-TRAH", "Brother and sister", "У меня есть брат и сестра."],
        ["Родители", "rah-DEE-tyeh-lee", "Parents", "Мои родители живут там."]
      ], [["A", "У тебя большая семья?", "oo tyeh-BYAH bahl-SHAH-yah seem-YAH?", "Do you have a big family?"], ["B", "Да, у меня есть брат и сестра.", "dah, oo mee-NYAH yest braht ee sees-TRAH.", "Yes, I have a brother and a sister."]], [["Which form is feminine for 'my family'?", ["моя семья", "мой семья", "мои семья"], 0]]),
      17: mkDay("Work Note: Like German and Mandarin, Russian omits 'a/an' and 'am' before jobs: 'Я студент' (I am a student).", [
        ["Я работаю", "yah rah-BO-tah-yoo", "I work", "Я работаю в офисе."],
        ["Я студент", "yah stoo-DYENT", "I am a student", "Я студент университета."],
        ["Учитель / Инженер", "oo-CHEE-tyel / een-zheh-NYER", "Teacher / Engineer", "Мой брат инженер.", "Учитель и инженер"],
        ["Я очень занят", "yah O-chyen ZAH-nyaht", "I am very busy", "Извини, сегодня я занят."]
      ], [["A", "Кем ты работаешь?", "kyem ty rah-BO-tah-yesh?", "What do you work as?"], ["B", "Я инженер, сегодня очень занят.", "yah een-zheh-NYER, see-VO-dnyah O-chyen ZAH-nyaht.", "I'm an engineer, very busy today."]], [["What does 'Я очень занят' mean?", ["I am very hungry", "I am very busy", "I am a teacher"], 1]]),
      18: mkDay("Weather Note: Short adverbs describe weather cleanly: 'Тепло' (warm), 'Холодно' (cold), 'Солнечно' (sunny).", [
        ["Какая погода?", "kah-KAH-yah pah-GO-dah", "How is the weather?", "Какая сегодня погода?"],
        ["Солнечно и тепло", "SOL-nyehch-nah ee tyeh-PLO", "Sunny and warm", "Сегодня солнечно и тепло."],
        ["Идёт дождь", "ee-DYOT dozht", "It is raining", "Возьми зонт, идёт дождь."],
        ["Очень холодно", "O-chyen KHO-lahd-nah", "Very cold", "Зимой здесь очень холодно."]
      ], [["A", "Какая сегодня погода?", "kah-KAH-yah see-VO-dnyah pah-GO-dah?", "What's the weather like today?"], ["B", "Прохладно, и идёт дождь.", "prah-KHLAHD-nah, ee ee-DYOT dozht.", "Cool, and it's raining."]], [["What does 'Идёт дождь' mean?", ["It is sunny", "It is raining", "It is warm"], 1]]),
      19: mkDay("Hobbies Note: 'Я люблю...' (I love/like...) works smoothly before verbs like 'читать' (to read) and 'слушать' (to listen).", [
        ["Я люблю читать", "yah lyoo-BLYOO chee-TAHT", "I like to read", "Вечером я люблю читать книги."],
        ["Слушать музыку", "SLOO-shaht MOO-zy-koo", "Listen to music", "Я люблю слушать музыку."],
        ["Заниматься спортом", "zah-nee-MAHT-syah SPOR-tahm", "Do sports / Exercise", "Я занимаюсь спортом утром."],
        ["Путешествовать", "poo-tyeh-SHES-tvah-vaht", "To travel", "Я очень люблю путешествовать."]
      ], [["A", "Что ты любишь делать в свободное время?", "shto ty LYOO-beesh DYEH-laht f svah-BOD-nah-yeh VRYEH-myah?", "What do you like doing in your free time?"], ["B", "Я люблю читать и путешествовать!", "yah lyoo-BLYOO chee-TAHT ee poo-tyeh-SHES-tvah-vaht!", "I love reading and traveling!"]], [["What does 'Я люблю читать' mean?", ["I like to read", "I like to sleep", "I work here"], 0]]),
      20: mkDay("Plans Note: 'Давай...' (Let's...) is the friendliest way to suggest plans with friends!", [
        ["Ты свободен в выходные?", "ty svah-BO-dyen v vy-khahd-NY-yeh", "Are you free on the weekend?", "Ты свободен в субботу?"],
        ["Давай встретимся!", "dah-VY FSTRYEH-teem-syah", "Let's meet up!", "Давай встретимся в кафе!"],
        ["Отличная идея!", "aht-LEECH-nah-yah ee-DYEH-yah", "Great idea!", "Отличная идея, я согласен!"],
        ["Во сколько?", "vah SKOL-kah", "At what time?", "Во сколько мы встретимся?"]
      ], [["A", "Давай встретимся в выходные!", "dah-VY FSTRYEH-teem-syah v vy-khahd-NY-yeh!", "Let's meet up on the weekend!"], ["B", "Отличная идея! Во сколько?", "aht-LEECH-nah-yah ee-DYEH-yah! vah SKOL-kah?", "Great idea! At what time?"]], [["What does 'Давай встретимся!' mean?", ["Let's meet up!", "I am lost!", "Good night!"], 0]]),
      21: mkDay("Week 3 Review: Great job navigating Cyrillic daily life — test yourself by hiding transliteration in Flashcards!", [
        ["Каждый день", "KAHZH-dy dyen", "Every day", "Я тренируюсь каждый день."],
        ["Выходные", "vy-khahd-NY-yeh", "Weekend", "Хороших выходных!"],
        ["Очень интересно", "O-chyen een-tyeh-RYEHS-nah", "Very interesting", "Русский язык очень интересный."],
        ["До следующей недели", "dah SLYEH-doo-yoo-shchyey nyeh-DYEH-lee", "See you next week", "Удачи и до следующей недели!"]
      ], [["A", "Тебе нравится учить русский?", "tyeh-BYEH NRAH-veet-syah oo-CHEET ROOS-keey?", "Do you enjoy learning Russian?"], ["B", "Да, очень интересно!", "dah, O-chyen een-tyeh-RYEHS-nah!", "Yes, very interesting!"]], [["What does 'Каждый день' mean?", ["Next week", "Every day", "Yesterday"], 1]]),
      22: mkDay("Preferences Note: 'Мне нравится...' (Literally: '...is pleasing to me') is how Russian expresses 'I like...'.", [
        ["Мне нравится ...", "mnyeh NRAH-veet-syah ...", "I like ...", "Мне нравится этот город.", "Мне нравится этот город"],
        ["Я предпочитаю чай", "yah pryed-pah-chee-TAH-yoo chy", "I prefer tea", "Утром я предпочитаю чай."],
        ["Мне всё равно", "mnyeh fsyo rahv-NO", "I don't mind / Either works", "Кофе или чай? Мне всё равно."],
        ["Неплохо", "nyeh-PLO-khah", "Not bad", "Звучит неплохо!"]
      ], [["A", "Тебе нравится кофе?", "tyeh-BYEH NRAH-veet-syah KO-fyeh?", "Do you like coffee?"], ["B", "Да, но я предпочитаю чай.", "dah, noh yah pryed-pah-chee-TAH-yoo chy.", "Yes, but I prefer tea."]], [["What does 'Мне нравится ...' express?", ["I like ...", "I don't know", "I am tired"], 0]]),
      23: mkDay("Past Note: Russian past tense is super clean — just change the verb ending by gender: -л (m), -ла (f), -ли (pl).", [
        ["Вчера", "fchyeh-RAH", "Yesterday", "Вчера был отличный день."],
        ["Я учил / учила", "yah oo-CHEEL / oo-CHEE-lah", "I studied (m/f)", "Вчера я учил новые слова.", "Я учил слова"],
        ["Я ходил в парк", "yah khah-DEEL f pahrk", "I went to the park (m)", "Вчера мы ходили в парк."],
        ["Было здорово!", "BY-lah ZDO-rah-vah", "It was awesome!", "Поездка была здорово!"]
      ], [["A", "Что ты делал вчера?", "shto ty DYEH-lahl fchyeh-RAH?", "What did you do yesterday?"], ["B", "Я учил русский и ходил в парк. Было здорово!", "yah oo-CHEEL ROOS-keey ee khah-DEEL f pahrk. BY-lah ZDO-rah-vah!", "I studied Russian and went to the park. It was awesome!"]], [["How do Russian past tense verbs agree?", ["By gender and plural (-л / -ла / -ли)", "Never change", "Only with 'я'"], 0]]),
      24: mkDay("Future Note: Use 'Я буду + infinitive' for ongoing future actions ('Я буду учить' = I will study).", [
        ["В следующем году", "f SLYEH-doo-yoo-shchyem gah-DOO", "Next year", "В следующем году я поеду в отпуск."],
        ["Я планирую поездку", "yah plah-NEE-roo-yoo pah-YEST-koo", "I am planning a trip", "Я планирую поездку летом."],
        ["Моя цель ...", "mah-YAH tsel ...", "My goal is ...", "Моя цель — говорить свободно.", "Моя цель говорить свободно"],
        ["Я буду практиковаться", "yah BOO-doo prahk-tee-kah-VAHT-syah", "I will practice", "Я буду практиковаться каждый день."]
      ], [["A", "Какая у тебя цель?", "kah-KAH-yah oo tyeh-BYAH tsel?", "What is your goal?"], ["B", "Я буду практиковаться каждый день!", "yah BOO-doo prahk-tee-kah-VAHT-syah KAHZH-dy dyen!", "I will practice every day!"]], [["How do you say 'I will practice' in Russian?", ["Я буду практиковаться", "Вчера было здорово", "Я устал"], 0]]),
      25: mkDay("Well-being Note: 'Я устал' (m) / 'Я устала' (f) literally uses the past tense form to mean 'I am tired'.", [
        ["Я устал / устала", "yah oo-STAHL / oo-STAH-lah", "I am tired (m/f)", "Сегодня я немного устал.", "Я устал"],
        ["Я счастлив", "yah SHCHAHS-leef", "I am happy (m)", "Я очень счастлив сегодня!"],
        ["Выздоравливай!", "vy-zdah-RAHV-lee-vy", "Get well soon!", "Береги себя и выздоравливай!"],
        ["Мне нужен перерыв", "mnyeh NOO-zhyen pyeh-ryeh-RYF", "I need a break", "Давайте сделаем перерыв."]
      ], [["A", "Как ты себя чувствуешь?", "kahk ty see-BYAH CHOOST-voo-yesh?", "How are you feeling?"], ["B", "Немного устал, мне нужен перерыв.", "nyeh-MNO-gah oo-STAHL, mnyeh NOO-zhyen pyeh-ryeh-RYF.", "A bit tired, I need a break."]], [["What does 'Мне нужен перерыв' mean?", ["I need a break", "Get well soon", "I am happy"], 0]]),
      26: mkDay("Description Note: Adjectives match noun gender: 'красивый город' (m), 'тихая улица' (f).", [
        ["Красивый и современный", "krah-SEE-vy ee sah-vryeh-MYEHN-ny", "Beautiful and modern", "Этот район красивый и современный."],
        ["Тихий и чистый", "TEE-kheey ee CHEES-ty", "Quiet and clean", "Парк очень тихий и чистый."],
        ["Старый и исторический", "STAH-ry ee ees-tah-REE-chyes-keey", "Old and historic", "Центр старый и исторический."],
        ["Удобный", "oo-DOB-ny", "Convenient / Comfortable", "Метро здесь очень удобное."]
      ], [["A", "Тебе нравится этот район?", "tyeh-BYEH NRAH-veet-syah EH-taht rah-YON?", "Do you like this neighborhood?"], ["B", "Да, он тихий, чистый и удобный.", "dah, ohn TEE-kheey, CHEES-ty ee oo-DOB-ny.", "Yes, it's quiet, clean, and convenient."]], [["What does 'Тихий и чистый' mean?", ["Quiet and clean", "Old and noisy", "Expensive and hot"], 0]]),
      27: mkDay("Connectors Note: 'Потому что' (because) and 'но' (but) connect simple phrases into rich thoughts.", [
        ["Я думаю, что ...", "yah DOO-mah-yoo, shto ...", "I think that ...", "Я думаю, что это полезно.", "Я думаю, что это хорошо"],
        ["По-моему", "pah-MO-yeh-moo", "In my opinion", "По-моему, это отличная идея."],
        ["Потому что", "pah-tah-MOO shto", "Because", "Я учу, потому что это интересно."],
        ["Но / Также", "noh / TAHK-zheh", "But / Also", "Сложно, но также очень увлекательно.", "Но и также"]
      ], [["A", "Почему ты учишь языки?", "pah-chyeh-MOO ty OO-cheesh yah-zy-KEE?", "Why do you learn languages?"], ["B", "По-моему, это открывает мир, потому что узнаёшь культуры!", "pah-MO-yeh-moo, EH-tah aht-kry-VAH-yet meer!", "In my opinion it opens the world because you discover cultures!"]], [["What does 'Потому что' mean?", ["In my opinion", "Because", "Yesterday"], 1]]),
      28: mkDay("Capstone: You can now read Cyrillic confidently and hold survival conversations across 28 days of Russian!", [
        ["Я делаю успехи", "yah DYEH-lah-yoo oo-SPYEH-khee", "I am making progress", "Каждую неделю я делаю успехи."],
        ["Отличная работа!", "aht-LEECH-nah-yah rah-BO-tah", "Great work!", "Четыре недели — отличная работа!"],
        ["Я горжусь собой", "yah gahr-ZHOOS sah-BOY", "I am proud of myself", "Я действительно горжусь собой."],
        ["Вперёд!", "fpyeh-RYOT", "Forward / Let's keep going!", "Продолжаем — только вперёд!"]
      ], [["A", "Отличная работа за этот месяц!", "aht-LEECH-nah-yah rah-BO-tah zah EH-taht MYEH-syahts!", "Great work this month!"], ["B", "Спасибо! Только вперёд!", "spah-SEE-buh! TOL-kah fpyeh-RYOT!", "Thank you! Only forward!"]], [["What does 'Вперёд!' mean?", ["Forward / Let's go!", "Goodbye", "Maybe later"], 0]])
    },

    fr: {
      8: mkDay("Café Note: 'L'addition, s'il vous plaît' is the polite way to ask for the check in France.", [
        ["Un café, s'il vous plaît", "uhn kah-FAY, seel voo PLEH", "A coffee, please", "Bonjour, un café crème, s'il vous plaît."],
        ["Une carafe d'eau", "ewn kah-RAHF doh", "A pitcher of tap water (free in France)", "Une carafe d'eau, s'il vous plaît."],
        ["L'addition, s'il vous plaît", "lah-dee-SYOHN, seel voo PLEH", "The bill, please", "Excusez-moi, l'addition, s'il vous plaît."],
        ["Par carte ou en espèces ?", "pahr kahrt oo ahn es-PES", "By card or cash?", "Je peux payer par carte ?"]
      ], [["A", "Un café et une carafe d'eau, s'il vous plaît.", "uhn kah-FAY ay ewn kah-RAHF doh, seel voo PLEH.", "A coffee and a pitcher of water, please."], ["B", "Tout de suite !", "too duh sweet!", "Right away!"]], [["How do you ask for the check in French?", ["L'addition, s'il vous plaît", "Une carafe d'eau", "Par carte"], 0]]),
      9: mkDay("Food Note: 'J'ai faim' literally says 'I have hunger' (French uses 'avoir', not 'être', for hunger/thirst).", [
        ["La carte, s'il vous plaît", "lah kahrt, seel voo PLEH", "The menu, please", "Pouvons-nous voir la carte ?"],
        ["J'ai faim / J'ai soif", "zhay fen / zhay swahf", "I am hungry / I am thirsty", "J'ai très faim aujourd'hui !", "J'ai faim. J'ai soif."],
        ["C'est délicieux !", "seh day-lee-SYUH", "It's delicious!", "Ce plat est vraiment délicieux !"],
        ["Je suis végétarien", "zhuh swee vay-zhay-tah-RYEN", "I am vegetarian", "Avez-vous un plat végétarien ?"]
      ], [["A", "J'ai faim ! La carte, s'il vous plaît.", "zhay fen! lah kahrt, seel voo PLEH.", "I'm hungry! The menu, please."], ["B", "Voilà ! Le plat du jour est délicieux.", "vwah-LAH! luh plah doo zhoor eh day-lee-SYUH.", "Here you go! The dish of the day is delicious."]], [["How do you say 'I am hungry' in French?", ["J'ai faim", "Je suis faim", "C'est délicieux"], 0]]),
      10: mkDay("Transit Note: 'Aller-retour' = round trip; 'Aller simple' = one-way ticket.", [
        ["Un billet pour ...", "uhn bee-YEH poor ...", "A ticket to ...", "Un billet pour Lyon, s'il vous plaît.", "Un billet pour Lyon"],
        ["Quel quai ?", "kel kay", "Which platform?", "Le train part de quel quai ?"],
        ["Aller-retour", "ah-lay ruh-TOOR", "Round trip", "Un aller-retour pour Paris."],
        ["À quelle heure part le train ?", "ah kel uhr pahr luh tren", "What time does the train leave?", "À quelle heure part le prochain train ?"]
      ], [["A", "Un aller-retour pour Nice, s'il vous plaît.", "uhn ah-lay ruh-TOOR poor nees, seel voo PLEH.", "One round-trip to Nice, please."], ["B", "Voilà ! Le train part du quai trois.", "vwah-LAH! luh tren pahr doo kay trwah.", "Here you go! The train leaves from platform 3."]], [["What does 'Aller-retour' mean?", ["One-way", "Round trip", "Platform"], 1]]),
      11: mkDay("Shopping Note: 'Je cherche...' (I'm looking for...) needs no preposition before the noun.", [
        ["Je cherche ...", "zhuh shehrsh ...", "I am looking for ...", "Je cherche une chemise.", "Je cherche une chemise"],
        ["Je peux l'essayer ?", "zhuh puh leh-say-YAY", "Can I try it on?", "Excusez-moi, je peux l'essayer ?"],
        ["Une taille au-dessus", "ewn ty oh-duh-SOO", "One size up", "Avez-vous une taille au-dessus ?"],
        ["Le ticket de caisse", "luh tee-KEH duh kes", "The receipt", "Je voudrais le ticket de caisse, merci."]
      ], [["A", "Je peux l'essayer, s'il vous plaît ?", "zhuh puh leh-say-YAY, seel voo PLEH?", "Can I try it on, please?"], ["B", "Bien sûr, les cabines sont à gauche.", "byen SOOR, lay kah-BEEN sohn ah GOHSH.", "Of course, the fitting rooms are on the left."]], [["What does 'Je peux l'essayer ?' mean?", ["Can I try it on?", "How much is it?", "The receipt, please"], 0]]),
      12: mkDay("Hotel Note: 'Le petit déjeuner' literally means 'the small lunch' (breakfast).", [
        ["J'ai une réservation", "zhay ewn ray-zehr-vah-SYOHN", "I have a reservation", "Bonsoir, j'ai une réservation."],
        ["La clé de la chambre", "lah klay duh lah SHAHM-bruh", "The room key", "Voici la clé de votre chambre."],
        ["Le mot de passe Wi-Fi", "luh moh duh pahs Wi-Fi", "The Wi-Fi password", "Quel est le mot de passe Wi-Fi ?"],
        ["Le petit déjeuner", "luh puh-TEE day-zhuh-NAY", "Breakfast", "À quelle heure est le petit déjeuner ?"]
      ], [["A", "Bonsoir, j'ai une réservation.", "bohn-SWAHR, zhay ewn ray-zehr-vah-SYOHN.", "Good evening, I have a reservation."], ["B", "Bienvenue ! Le petit déjeuner est à sept heures.", "byen-vuh-NOO! luh puh-TEE day-zhuh-NAY eh ah set uhr.", "Welcome! Breakfast is at 7 o'clock."]], [["What does 'Le petit déjeuner' mean?", ["Room key", "Breakfast", "Dinner"], 1]]),
      13: mkDay("Help Note: 'J'ai besoin d'aide' (I need help) uses 'avoir besoin de' (to have need of).", [
        ["J'ai besoin d'aide", "zhay buh-ZWEN ded", "I need help", "Excusez-moi, j'ai besoin d'aide."],
        ["Où est la pharmacie ?", "oo eh lah fahr-mah-SEE", "Where is the pharmacy?", "Y a-t-il une pharmacie près d'ici ?"],
        ["Appelez un médecin !", "ah-play uhn mayd-SEN", "Call a doctor!", "S'il vous plaît, appelez un médecin."],
        ["Je suis perdu", "zhuh swee pehr-DOO", "I am lost", "Pardon, je suis un peu perdu."]
      ], [["A", "Excusez-moi, je suis perdu. Où est la pharmacie ?", "eks-kew-zay MWAH, zhuh swee pehr-DOO. oo eh lah fahr-mah-SEE?", "Excuse me, I'm lost. Where is the pharmacy?"], ["B", "Tout droit, juste après la boulangerie.", "too DRWAH, zhoost ah-PREH lah boo-lahn-zhuh-REE.", "Straight ahead, right after the bakery."]], [["What does 'J'ai besoin d'aide' mean?", ["I need help", "I am hungry", "I am free"], 0]]),
      14: mkDay("Week 2 Review: Remember to keep French nasal vowels soft and distinct from Italian!", [
        ["C'est parfait !", "seh pahr-FEH", "That's perfect!", "Merci beaucoup, c'est parfait !"],
        ["Avec plaisir", "ah-VEK play-ZEER", "With pleasure", "Je vous aide avec plaisir."],
        ["Bonne journée !", "bohn zhoor-NAY", "Have a great day!", "Merci et bonne journée !"],
        ["À la prochaine !", "ah lah proh-SHEN", "Until next time!", "Au revoir, à la prochaine !"]
      ], [["A", "Merci beaucoup, c'est parfait !", "mehr-SEE boh-KOO, seh pahr-FEH!", "Thank you very much, that's perfect!"], ["B", "Avec plaisir ! Bonne journée !", "ah-VEK play-ZEER! bohn zhoor-NAY!", "With pleasure! Have a great day!"]], [["What does 'Bonne journée !' mean?", ["Good night!", "Have a great day!", "With pleasure"], 1]]),
      15: mkDay("Routine Note: Reflexive verbs like 'se lever' (get up) take 'me' with 'Je': 'Je me lève tôt.'", [
        ["Je me lève tôt", "zhuh muh lev toh", "I get up early", "Tous les jours, je me lève à sept heures."],
        ["Je prends mon café", "zhuh prahn mohn kah-FAY", "I have my coffee", "Le matin, je prends mon café."],
        ["J'étudie le français", "zhay-too-DEE luh frahn-SEH", "I study French", "J'étudie le français cinq minutes par jour."],
        ["Je vais dormir", "zhuh veh dor-MEER", "I'm going to sleep", "Il est tard, je vais dormir."]
      ], [["A", "Tu te lèves tôt le matin ?", "too tuh lev toh luh mah-TEN?", "Do you get up early in the morning?"], ["B", "Oui, je me lève tôt et j'étudie le français.", "wee, zhuh muh lev toh ay zhay-too-DEE luh frahn-SEH.", "Yes, I get up early and study French."]], [["What does 'Je me lève tôt' mean?", ["I go to sleep", "I get up early", "I drink coffee"], 1]]),
      16: mkDay("Family Note: Possessives match the noun's gender: 'mon frère' (m), 'ma sœur' (f), 'mes parents' (pl).", [
        ["Ma famille", "mah fah-MEE", "My family", "J'aime beaucoup ma famille."],
        ["Mon ami / Mon amie", "mohn ah-MEE", "My friend (m/f)", "Voici mon meilleur ami.", "Mon ami"],
        ["Frère et sœur", "frehr ay suhr", "Brother and sister", "J'ai un frère et une sœur."],
        ["Mes parents", "may pah-RAHN", "My parents", "Mes parents habitent à Lyon."]
      ], [["A", "Tu as des frères et sœurs ?", "too ah day frehr ay suhr?", "Do you have brothers and sisters?"], ["B", "Oui, j'ai un frère et une sœur.", "wee, zhay uhn frehr ay ewn suhr.", "Yes, I have one brother and one sister."]], [["Which possessive matches feminine 'famille'?", ["ma famille", "mon famille", "mes famille"], 0]]),
      17: mkDay("Work Note: Like German & Russian, omit 'un/une' before professions after 'Je suis': 'Je suis professeur.'", [
        ["Je travaille comme ...", "zhuh trah-VY kohm ...", "I work as ...", "Je travaille comme ingénieur.", "Je travaille comme ingénieur"],
        ["Je suis étudiant", "zhuh swee zay-too-DYAHN", "I am a student", "Je suis étudiant en médecine."],
        ["Je suis occupé", "zhuh swee zoh-koo-PAY", "I am busy", "Désolé, je suis très occupé aujourd'hui."],
        ["Mon projet", "mohn proh-ZHEH", "My project", "Je travaille sur mon nouveau projet."]
      ], [["A", "Qu'est-ce que tu fais dans la vie ?", "kes-kuh too feh dahn lah vee?", "What do you do in life?"], ["B", "Je suis étudiant et je travaille sur un projet.", "zhuh swee zay-too-DYAHN ay zhuh trah-VY soor uhn proh-ZHEH.", "I'm a student and working on a project."]], [["What does 'Je suis occupé' mean?", ["I am busy", "I am lost", "I am hungry"], 0]]),
      18: mkDay("Weather Note: French uses 'Il fait...' (It makes...) for weather: 'Il fait beau' (nice), 'Il fait froid' (cold).", [
        ["Quel temps fait-il ?", "kel tahn feh-TEEL", "How is the weather?", "Quel temps fait-il aujourd'hui ?"],
        ["Il fait beau", "eel feh boh", "The weather is nice", "Aujourd'hui il fait très beau !"],
        ["Il pleut", "eel pluh", "It is raining", "Prends un parapluie, il pleut."],
        ["Il fait chaud / froid", "eel feh shoh / frwah", "It is hot / cold", "En été il fait chaud.", "Il fait chaud. Il fait froid."]
      ], [["A", "Quel temps fait-il à Paris ?", "kel tahn feh-TEEL ah pah-REE?", "How's the weather in Paris?"], ["B", "Il pleut un peu, mais il ne fait pas froid.", "eel pluh uhn puh, meh eel nuh feh pah frwah.", "It's raining a bit, but not cold."]], [["How do you say 'The weather is nice' in French?", ["Il fait beau", "Il pleut", "J'ai faim"], 0]]),
      19: mkDay("Hobbies Note: 'J'aime + infinitive' expresses hobbies effortlessly: 'J'aime lire / voyager.'", [
        ["J'aime lire", "zhem leer", "I like to read", "Le soir, j'aime lire un bon livre."],
        ["Écouter de la musique", "ay-koo-TAY duh lah moo-ZEEK", "Listen to music", "J'aime écouter de la musique."],
        ["Faire du sport", "fehr doo spor", "Do sports / Exercise", "Je fais du sport le matin."],
        ["Voyager", "vwah-yah-ZHAY", "To travel", "J'adore voyager et découvrir."]
      ], [["A", "Qu'est-ce que tu aimes faire ?", "kes-kuh too em fehr?", "What do you like doing?"], ["B", "J'aime lire et voyager !", "zhem leer ay vwah-yah-ZHAY!", "I like reading and traveling!"]], [["What does 'J'aime lire' mean?", ["I like to read", "I like to sleep", "I am tired"], 0]]),
      20: mkDay("Plans Note: 'On se retrouve...' (We meet up...) uses 'on' — the super common casual equivalent of 'we'.", [
        ["Tu es libre ce week-end ?", "too eh LEE-bruh suh week-end", "Are you free this weekend?", "Tu es libre samedi ?"],
        ["On prend un café ?", "ohn prahn uhn kah-FAY", "Shall we grab a coffee?", "On prend un café demain ?"],
        ["Super idée !", "soo-PEHR ee-DAY", "Great idea!", "Oui, super idée !"],
        ["À quelle heure ?", "ah kel uhr", "At what time?", "On se retrouve à quelle heure ?"]
      ], [["A", "Tu es libre ce week-end ? On prend un café ?", "too eh LEE-bruh suh week-end? ohn prahn uhn kah-FAY?", "Free this weekend? Grab a coffee?"], ["B", "Super idée ! À quelle heure ?", "soo-PEHR ee-DAY! ah kel uhr?", "Great idea! At what time?"]], [["What does 'On prend un café ?' mean?", ["Shall we grab a coffee?", "Where is the café?", "The coffee is hot"], 0]]),
      21: mkDay("Week 3 Review: Great rhythm — keep French sessions spaced 60 minutes away from Italian.", [
        ["Tous les jours", "too lay zhoor", "Every day", "Je pratique tous les jours."],
        ["Bon week-end !", "bohn week-end", "Have a good weekend!", "Merci et bon week-end !"],
        ["C'est passionnant", "seh pah-syoh-NAHN", "It's fascinating", "Les langues, c'est passionnant."],
        ["À la semaine prochaine", "ah lah suh-MEN proh-SHEN", "See you next week", "À bientôt, à la semaine prochaine !"]
      ], [["A", "Bon week-end et à la semaine prochaine !", "bohn week-end ay ah lah suh-MEN proh-SHEN!", "Good weekend and see you next week!"], ["B", "Merci, toi aussi !", "mehr-SEE, twah oh-SEE!", "Thanks, you too!"]], [["What does 'Tous les jours' mean?", ["Every day", "Tomorrow", "Yesterday"], 0]]),
      22: mkDay("Preferences Note: 'Je préfère' (I prefer) is a direct cognate — notice the acute/grave accents.", [
        ["Je préfère le thé", "zhuh pray-FEHR luh tay", "I prefer tea", "Le matin, je préfère le thé."],
        ["J'adore ça !", "zhah-DOR sah", "I love that!", "Ce café ? J'adore ça !"],
        ["Ça m'est égal", "sah meh tay-GAHL", "I don't mind / Either is fine", "Thé ou café, ça m'est égal."],
        ["Pas mal", "pah mahl", "Not bad", "C'est vraiment pas mal !"]
      ], [["A", "Tu préfères le thé ou le café ?", "too pray-FEHR luh tay oo luh kah-FAY?", "Do you prefer tea or coffee?"], ["B", "Je préfère le thé, j'adore ça !", "zhuh pray-FEHR luh tay, zhah-DOR sah!", "I prefer tea, I love it!"]], [["What does 'Ça m'est égal' mean?", ["It's too expensive", "I don't mind / Either is fine", "I love it"], 1]]),
      23: mkDay("Past Note: Passé composé uses 'j'ai + past participle' (or 'je suis' for motion verbs like 'allé').", [
        ["Hier", "yehr", "Yesterday", "Hier, j'ai beaucoup étudié."],
        ["J'ai étudié", "zhay ay-too-DYAY", "I studied", "Hier soir, j'ai étudié le français."],
        ["Je suis allé au parc", "zhuh swee zah-LAY oh pahrk", "I went to the park", "Hier, je suis allé au parc."],
        ["C'était génial !", "say-TEH zhay-NYAHL", "It was awesome!", "Le voyage était génial !"]
      ], [["A", "Qu'est-ce que tu as fait hier ?", "kes-kuh too ah feh yehr?", "What did you do yesterday?"], ["B", "J'ai étudié et je suis allé au parc. C'était génial !", "zhay ay-too-DYAY ay zhuh swee zah-LAY oh pahrk. say-TEH zhay-NYAHL!", "I studied and went to the park. It was awesome!"]], [["What does 'Hier' mean?", ["Tomorrow", "Today", "Yesterday"], 2]]),
      24: mkDay("Future Note: 'Je vais + infinitive' (Near Future) is effortless: 'Je vais voyager' (I am going to travel).", [
        ["L'année prochaine", "lah-NAY proh-SHEN", "Next year", "L'année prochaine, je vais visiter Paris."],
        ["Je vais voyager", "zhuh veh vwah-yah-ZHAY", "I am going to travel", "Cet été, je vais voyager."],
        ["Mon objectif", "mohn ohb-zhek-TEEF", "My goal", "Mon objectif est de parler couramment."],
        ["Je vais continuer", "zhuh veh kohn-tee-noo-AY", "I am going to keep going", "Je vais continuer tous les jours !"]
      ], [["A", "Quel est ton objectif ?", "kel eh tohn ohb-zhek-TEEF?", "What is your goal?"], ["B", "Je vais continuer chaque jour et voyager l'année prochaine !", "zhuh veh kohn-tee-noo-AY shahk zhoor!", "I'm going to keep going every day and travel next year!"]], [["How do you form the easy near future in French?", ["Je vais + infinitive", "J'ai + infinitive", "Je suis + noun"], 0]]),
      25: mkDay("Well-being Note: 'Je suis fatigué' (I am tired) and 'Bon rétablissement' (Get well soon).", [
        ["Je suis fatigué", "zhuh swee fah-tee-GAY", "I am tired", "Aujourd'hui je suis un peu fatigué."],
        ["Je suis content", "zhuh swee kohn-TAHN", "I am happy / glad", "Je suis très content de mes progrès."],
        ["Bon rétablissement", "bohn ray-tah-blees-MAHN", "Get well soon", "Repose-toi bien, bon rétablissement !"],
        ["J'ai besoin d'une pause", "zhay buh-ZWEN doon pohz", "I need a break", "Faisons une petite pause."]
      ], [["A", "Comment te sens-tu aujourd'hui ?", "koh-MAHN tuh sahn-too oh-zhoor-DWEE?", "How do you feel today?"], ["B", "Un peu fatigué, mais très content !", "uhn puh fah-tee-GAY, meh treh kohn-TAHN!", "A bit tired, but very happy!"]], [["What does 'Je suis content' mean?", ["I am tired", "I am happy / glad", "I am lost"], 1]]),
      26: mkDay("Description Note: Most French adjectives come AFTER the noun ('une ville calme'), except short ones like 'beau/vieux'.", [
        ["Beau et moderne", "boh ay moh-DEHRN", "Beautiful and modern", "Ce quartier est beau et moderne."],
        ["Calme et propre", "kahlm ay PROH-pruh", "Quiet and clean", "La rue est très calme et propre."],
        ["Ancien et historique", "ahn-SYEN ay ees-toh-REEK", "Old and historic", "Le centre est ancien et historique."],
        ["Animé", "ah-nee-MAY", "Lively / Bustling", "Le marché est très animé le matin."]
      ], [["A", "Comment est ta ville ?", "koh-MAHN eh tah veel?", "What is your city like?"], ["B", "Elle est moderne, propre et très animée !", "el eh moh-DEHRN, PROH-pruh ay treh zah-nee-MAY!", "It is modern, clean, and very lively!"]], [["What does 'Calme et propre' mean?", ["Quiet and clean", "Old and loud", "Far and cold"], 0]]),
      27: mkDay("Connectors Note: 'Parce que' (because) and 'À mon avis' (in my opinion) elevate your spoken French instantly.", [
        ["Je pense que ...", "zhuh pahns kuh ...", "I think that ...", "Je pense que c'est très utile.", "Je pense que c'est utile"],
        ["À mon avis", "ah mohn ah-VEE", "In my opinion", "À mon avis, cinq minutes suffisent."],
        ["Parce que", "pahrs kuh", "Because", "J'étudie parce que j'aime apprendre."],
        ["Mais / En plus", "meh / ahn ploos", "But / Furthermore", "C'est court, mais en plus c'est efficace.", "Mais et en plus"]
      ], [["A", "Pourquoi étudies-tu chaque jour ?", "poor-KWAH ay-too-DEE-too shahk zhoor?", "Why do you study every day?"], ["B", "À mon avis, la régularité est la clé — parce que ça marche !", "ah mohn ah-VEE, lah ray-goo-lah-ree-TAY eh lah klay!", "In my opinion, consistency is key — because it works!"]], [["What does 'À mon avis' mean?", ["Because", "In my opinion", "See you soon"], 1]]),
      28: mkDay("Capstone: Félicitations ! 28 days of crisp daily French without blurring into Italian.", [
        ["Je fais des progrès", "zhuh feh day proh-GREH", "I am making progress", "Je fais de vrais progrès en français."],
        ["Félicitations !", "fay-lee-see-tah-SYOHN", "Congratulations!", "Félicitations pour ce mois !"],
        ["Je suis fier de moi", "zhuh swee fyehr duh mwah", "I am proud of myself", "Après vingt-huit jours, je suis fier de moi."],
        ["On continue !", "ohn kohn-tee-NOO", "Let's keep going!", "Bravo, on continue !"]
      ], [["A", "Félicitations ! Tu fais de grands progrès !", "fay-lee-see-tah-SYOHN! too feh duh grahn proh-GREH!", "Congratulations! You're making great progress!"], ["B", "Merci beaucoup ! On continue !", "mehr-SEE boh-KOO! ohn kohn-tee-NOO!", "Thank you very much! Let's keep going!"]], [["What does 'Je fais des progrès' mean?", ["I am making progress", "I need a break", "Have a good day"], 0]])
    },

    it: {
      8: mkDay("Café Note: In Italy, asking for 'un caffè' always gets you a rich espresso! Ask for 'il conto' for the bill.", [
        ["Un caffè, per favore", "oon kahf-FEH, pehr fah-VO-reh", "An espresso, please", "Buongiorno, un caffè al banco."],
        ["Acqua naturale", "AHK-kwah nah-too-RAH-leh", "Still water", "Una bottiglia d'acqua naturale."],
        ["Il conto, per favore", "eel KON-toh, pehr fah-VO-reh", "The bill, please", "Scusi, possiamo avere il conto?"],
        ["Con carta o contanti?", "kohn KAHR-tah oh kohn-TAHN-tee", "By card or cash?", "Posso pagare con carta?"]
      ], [["A", "Un caffè e un'acqua naturale, per favore.", "oon kahf-FEH eh oon AHK-kwah nah-too-RAH-leh.", "An espresso and still water, please."], ["B", "Subito! Vuole anche un cornetto?", "SOO-bee-toh! VWOH-leh AHN-keh oon kor-NET-toh?", "Right away! Would you also like a pastry?"]], [["How do you ask for the check in Italian?", ["Il conto, per favore", "Acqua naturale", "Un caffè"], 0]]),
      9: mkDay("Food Note: 'Ho fame' (I have hunger) mirrors French 'J'ai faim' — keep pure Italian vowels!", [
        ["Il menù, per favore", "eel meh-NOO, pehr fah-VO-reh", "The menu, please", "Scusi, posso vedere il menù?"],
        ["Ho fame / Ho sete", "oh FAH-meh / oh SEH-teh", "I am hungry / I am thirsty", "Ho molta fame oggi!", "Ho fame. Ho sete."],
        ["È buonissimo!", "eh bwoh-NEES-see-moh", "It's super delicious!", "Questa pasta è buonissima!"],
        ["Sono vegetariano", "SO-noh veh-jeh-tah-RYAH-noh", "I am vegetarian", "Avete piatti vegetariani?"]
      ], [["A", "Ho fame! Il menù, per favore.", "oh FAH-meh! eel meh-NOO, pehr fah-VO-reh.", "I'm hungry! The menu, please."], ["B", "Ecco il menù. Oggi la pasta è buonissima!", "EK-koh eel meh-NOO. OJD-jee lah PAHS-tah eh bwoh-NEES-see-mah!", "Here is the menu. Today the pasta is super delicious!"]], [["What does 'È buonissimo!' mean?", ["It's super delicious!", "It's too expensive!", "I am thirsty"], 0]]),
      10: mkDay("Transit Note: Remember 'gl' in 'biglietto' sounds like soft 'lyee' ('bee-LYET-toh').", [
        ["Un biglietto per ...", "oon bee-LYET-toh pehr ...", "A ticket to ...", "Un biglietto per Firenze, per favore.", "Un biglietto per Firenze"],
        ["Quale binario?", "KWAH-leh bee-NAH-ryoh", "Which platform?", "Da quale binario parte il treno?"],
        ["Andata e ritorno", "ahn-DAH-tah eh ree-TOR-noh", "Round trip", "Un biglietto andata e ritorno."],
        ["A che ora parte?", "ah keh OH-rah PAHR-teh", "What time does it depart?", "A che ora parte il prossimo treno?"]
      ], [["A", "Un biglietto andata e ritorno per Milano.", "oon bee-LYET-toh ahn-DAH-tah eh ree-TOR-noh pehr mee-LAH-noh.", "A round-trip ticket to Milan."], ["B", "Ecco! Il treno parte dal binario cinque.", "EK-koh! eel TREH-noh PAHR-teh dahl bee-NAH-ryoh CHEEN-kweh.", "Here! The train leaves from platform five."]], [["What does 'Quale binario?' ask?", ["Which platform?", "How much?", "Where is the exit?"], 0]]),
      11: mkDay("Shopping Note: 'Posso provarlo?' (Can I try it on?) attaches '-lo' (it) straight onto the verb.", [
        ["Cerco ...", "CHEHR-koh ...", "I am looking for ...", "Cerco una giacca leggera.", "Cerco una giacca"],
        ["Posso provarlo?", "POS-soh proh-VAHR-loh", "Can I try it on?", "Scusi, posso provarlo?"],
        ["Una taglia più grande", "OO-nah TAH-lyah pyoo GRAHN-deh", "A larger size", "Avete una taglia più grande?"],
        ["Lo scontrino, per favore", "loh skohn-TREE-noh, pehr fah-VO-reh", "The receipt, please", "Ecco lo scontrino, grazie."]
      ], [["A", "Scusi, posso provarlo?", "SKOO-zee, POS-soh proh-VAHR-loh?", "Excuse me, can I try it on?"], ["B", "Certo! Il camerino è a destra.", "CHEHR-toh! eel kah-meh-REE-noh eh ah DES-trah.", "Of course! The fitting room is on the right."]], [["What does 'Posso provarlo?' mean?", ["Can I try it on?", "The receipt, please", "Too expensive"], 0]]),
      12: mkDay("Hotel Note: 'Colazione' (breakfast) and 'chiave' (key — hard 'k' sound for 'ch'!).", [
        ["Ho una prenotazione", "oh OO-nah preh-noh-tah-TSYO-neh", "I have a reservation", "Buonasera, ho una prenotazione."],
        ["La chiave della camera", "lah KYAH-veh DEL-lah KAH-meh-rah", "The room key", "Ecco la chiave della sua camera."],
        ["La password del Wi-Fi", "lah PAHS-wohrd del Wi-Fi", "The Wi-Fi password", "Qual è la password del Wi-Fi?"],
        ["A che ora è la colazione?", "ah keh OH-rah eh lah koh-lah-TSYO-neh", "What time is breakfast?", "La colazione è inclusa?"]
      ], [["A", "Buonasera, ho una prenotazione.", "bwoh-nah-SEH-rah, oh OO-nah preh-noh-tah-TSYO-neh.", "Good evening, I have a reservation."], ["B", "Benvenuto! Ecco la chiave della camera.", "behn-veh-NOO-toh! EK-koh lah KYAH-veh DEL-lah KAH-meh-rah.", "Welcome! Here is the room key."]], [["How is 'ch' pronounced in 'chiave' (key)?", ["Hard 'k' sound", "Soft 'ch' sound", "Silent"], 0]]),
      13: mkDay("Help Note: 'Ho bisogno di aiuto' (I need help) and 'Mi sono perso' (I am lost).", [
        ["Ho bisogno di aiuto", "oh bee-ZOH-nyoh dee ah-YOO-toh", "I need help", "Scusi, ho bisogno di aiuto!"],
        ["Dov'è la farmacia?", "doh-VEH lah fahr-mah-CHEE-ah", "Where is the pharmacy?", "C'è una farmacia qui vicino?"],
        ["Chiami un medico!", "KYAH-mee oon MEH-dee-koh", "Call a doctor!", "Per favore, chiami un medico."],
        ["Mi sono perso", "mee SO-noh PEHR-soh", "I am lost (m)", "Scusi, mi sono perso."]
      ], [["A", "Scusi, mi sono perso. Dov'è la farmacia?", "SKOO-zee, mee SO-noh PEHR-soh. doh-VEH lah fahr-mah-CHEE-ah?", "Excuse me, I'm lost. Where is the pharmacy?"], ["B", "Nessun problema, sempre dritto!", "nes-SOON proh-BLEH-mah, SEM-preh DRIT-toh!", "No problem, straight ahead!"]], [["What does 'Ho bisogno di aiuto' mean?", ["I need help", "I have a reservation", "I am hungry"], 0]]),
      14: mkDay("Week 2 Review: 'Prego!' is Italian's magic word — it means 'You're welcome', 'Go ahead', and 'How can I help?'.", [
        ["Perfetto!", "pehr-FET-toh", "Perfect!", "Grazie mille, perfetto!"],
        ["Prego!", "PREH-goh", "You're welcome / Go ahead", "Grazie! — Prego, figurati!"],
        ["Buona giornata!", "BWOH-nah jor-NAH-tah", "Have a nice day!", "Arrivederci e buona giornata!"],
        ["Alla prossima!", "AHL-lah PROS-see-mah", "Until next time!", "Ciao, alla prossima!"]
      ], [["A", "Grazie mille, è tutto perfetto!", "GRAH-tsyeh MEEL-leh, eh TOOT-toh pehr-FET-toh!", "Thanks a thousand, everything is perfect!"], ["B", "Prego! Buona giornata!", "PREH-goh! BWOH-nah jor-NAH-tah!", "You're welcome! Have a nice day!"]], [["What does 'Prego!' mean?", ["You're welcome / Go ahead", "Goodbye", "Breakfast"], 0]]),
      15: mkDay("Routine Note: Italian drops subject pronouns ('Io') because the verb ending ('-o') already shows 'I'!", [
        ["Mi sveglio presto", "mee ZVEH-lyoh PRES-toh", "I wake up early", "Ogni giorno mi sveglio alle sette."],
        ["Faccio colazione", "FAHT-choh koh-lah-TSYO-neh", "I eat breakfast", "Faccio colazione con un caffè."],
        ["Studio italiano", "STOO-dyoh ee-tah-LYAH-noh", "I study Italian", "Studio italiano cinque minuti al giorno."],
        ["Vado a dormire", "VAH-doh ah dor-MEE-reh", "I go to sleep", "Alle undici vado a dormire."]
      ], [["A", "Ti svegli presto la mattina?", "tee ZVEH-lyee PRES-toh lah maht-TEE-nah?", "Do you wake up early in the morning?"], ["B", "Sì, mi sveglio presto e studio italiano.", "see, mee ZVEH-lyoh PRES-toh eh STOO-dyoh ee-tah-LYAH-noh.", "Yes, I wake up early and study Italian."]], [["Why do Italians say 'Studio italiano' without 'Io'?", ["The '-o' verb ending already tells you it's 'I'", "It's plural", "It's slang"], 0]]),
      16: mkDay("Family Note: With singular family members, drop the article ('mia madre', 'mio fratello').", [
        ["La mia famiglia", "lah MEE-ah fah-MEE-lyah", "My family", "Amo molto la mia famiglia."],
        ["Il mio amico / amica", "eel MEE-oh ah-MEE-koh", "My friend (m/f)", "Lui è il mio migliore amico.", "Il mio amico"],
        ["Fratello e sorella", "frah-TEL-loh eh soh-REL-lah", "Brother and sister", "Ho un fratello e una sorella."],
        ["I miei genitori", "ee MYAY jeh-nee-TOH-ree", "My parents", "I miei genitori vivono a Torino."]
      ], [["A", "Hai fratelli o sorelle?", "eye frah-TEL-lee oh soh-REL-leh?", "Do you have brothers or sisters?"], ["B", "Sì, ho un fratello e una sorella.", "see, oh oon frah-TEL-loh eh OO-nah soh-REL-lah.", "Yes, I have a brother and a sister."]], [["What does 'Fratello e sorella' mean?", ["Parents", "Brother and sister", "Friends"], 1]]),
      17: mkDay("Work Note: 'Faccio l'ingegnere' or 'Sono studente' are both natural ways to share your occupation.", [
        ["Lavoro come ...", "lah-VO-roh KO-meh ...", "I work as ...", "Lavoro come designer.", "Lavoro come designer"],
        ["Sono studente", "SO-noh stoo-DEN-teh", "I am a student", "Sono studente universitario."],
        ["Sono impegnato", "SO-noh eem-peh-NYAH-toh", "I am busy", "Scusa, oggi sono molto impegnato."],
        ["Il mio progetto", "eel MEE-oh proh-JET-toh", "My project", "Lavoro su un nuovo progetto."]
      ], [["A", "Che lavoro fai?", "keh lah-VO-roh fy?", "What work do you do?"], ["B", "Sono studente e lavoro su un progetto.", "SO-noh stoo-DEN-teh eh lah-VO-roh soo oon proh-JET-toh.", "I'm a student and working on a project."]], [["What does 'Sono impegnato' mean?", ["I am busy", "I am hungry", "I am lost"], 0]]),
      18: mkDay("Weather Note: Italian uses 'Fa...' (It makes...) for temperature: 'Fa caldo' (hot), 'Fa freddo' (cold).", [
        ["Che tempo fa?", "keh TEM-poh fah", "How is the weather?", "Che tempo fa oggi a Roma?"],
        ["C'è il sole", "cheh eel SO-leh", "It is sunny", "Oggi c'è il sole ed è bellissimo."],
        ["Piove", "PYO-veh", "It is raining", "Prendi l'ombrello, piove!"],
        ["Fa caldo / Fa freddo", "fah KAHL-doh / fah FRED-doh", "It is hot / It is cold", "D'estate fa molto caldo.", "Fa caldo. Fa freddo."]
      ], [["A", "Che tempo fa oggi?", "keh TEM-poh fah OJD-jee?", "How's the weather today?"], ["B", "C'è il sole e non fa freddo!", "cheh eel SO-leh eh nohn fah FRED-doh!", "It's sunny and not cold!"]], [["What does 'Piove' mean?", ["It is sunny", "It is raining", "It is hot"], 1]]),
      19: mkDay("Hobbies Note: 'Mi piace + infinitive' means 'I like to...': 'Mi piace leggere' (I like to read).", [
        ["Mi piace leggere", "mee PYAH-cheh LED-jeh-reh", "I like to read", "La sera mi piace leggere."],
        ["Ascoltare musica", "ahs-kohl-TAH-reh MOO-zee-kah", "Listen to music", "Mi piace ascoltare musica italiana."],
        ["Fare sport", "FAH-reh sport", "Do sports / Exercise", "Faccio sport tre volte a settimana."],
        ["Viaggiare", "vyahd-JAH-reh", "To travel", "Adoro viaggiare e conoscere posti nuovi."]
      ], [["A", "Cosa ti piace fare nel tempo libero?", "KO-zah tee PYAH-cheh FAH-reh nel TEM-poh LEE-beh-roh?", "What do you like doing in your free time?"], ["B", "Mi piace leggere e viaggiare!", "mee PYAH-cheh LED-jeh-reh eh vyahd-JAH-reh!", "I like reading and traveling!"]], [["What does 'Mi piace leggere' mean?", ["I like to read", "I like to sleep", "I am working"], 0]]),
      20: mkDay("Plans Note: 'Ci vediamo...' (We see each other...) is the go-to phrase for setting a meeting time.", [
        ["Sei libero questo weekend?", "say LEE-beh-roh KWES-toh weekend", "Are you free this weekend?", "Sei libero sabato pomeriggio?"],
        ["Prendiamo un caffè?", "prehn-DYAH-moh oon kahf-FEH", "Shall we grab a coffee?", "Prendiamo un caffè insieme?"],
        ["Ottima idea!", "OT-tee-mah ee-DEH-ah", "Great idea!", "Sì, ottima idea!"],
        ["A che ora ci vediamo?", "ah keh OH-rah chee veh-DYAH-moh", "What time shall we meet?", "Ci vediamo alle cinque!"]
      ], [["A", "Prendiamo un caffè sabato?", "prehn-DYAH-moh oon kahf-FEH SAH-bah-toh?", "Shall we get coffee Saturday?"], ["B", "Ottima idea! A che ora ci vediamo?", "OT-tee-mah ee-DEH-ah! ah keh OH-rah chee veh-DYAH-moh?", "Great idea! What time shall we meet?"]], [["What does 'A che ora ci vediamo?' mean?", ["What time shall we meet?", "How much is coffee?", "Where is the station?"], 0]]),
      21: mkDay("Week 3 Review: Notice the musical rhythm of Italian — open vowels and clear stress!", [
        ["Ogni giorno", "OH-nyee JOR-noh", "Every day", "Studio ogni giorno con costanza."],
        ["Buon fine settimana!", "bwohn FEE-neh set-tee-MAH-nah", "Have a good weekend!", "Ciao, buon fine settimana!"],
        ["È molto interessante", "eh MOHL-toh een-teh-res-SAHN-teh", "It is very interesting", "Imparare l'italiano è interessante."],
        ["Alla prossima settimana", "AHL-lah PROS-see-mah set-tee-MAH-nah", "See you next week", "Grazie, alla prossima settimana!"]
      ], [["A", "Buon fine settimana!", "bwohn FEE-neh set-tee-MAH-nah!", "Have a good weekend!"], ["B", "Grazie, anche a te! Alla prossima settimana!", "GRAH-tsyeh, AHN-keh ah teh!", "Thanks, you too! See you next week!"]], [["What does 'Ogni giorno' mean?", ["Every day", "Next week", "Yesterday"], 0]]),
      22: mkDay("Preferences Note: 'Preferisco' (I prefer) is easy to remember and pairs directly with nouns or verbs.", [
        ["Preferisco il tè", "preh-feh-REES-koh eel teh", "I prefer tea", "La mattina preferisco il tè."],
        ["Lo adoro!", "loh ah-DOH-roh", "I love it!", "Questo gelato? Lo adoro!"],
        ["Per me è uguale", "pehr meh eh oo-GWAH-leh", "Either is fine with me", "Tè o caffè, per me è uguale."],
        ["Niente male", "NYEHN-teh MAH-leh", "Not bad", "Davvero niente male!"]
      ], [["A", "Preferisci il tè o il caffè?", "preh-feh-REE-shee eel teh oh eel kahf-FEH?", "Do you prefer tea or coffee?"], ["B", "Preferisco il caffè, lo adoro!", "preh-feh-REES-koh eel kahf-FEH, loh ah-DOH-roh!", "I prefer coffee, I love it!"]], [["What does 'Per me è uguale' mean?", ["Either is fine with me", "It's too expensive", "I'm tired"], 0]]),
      23: mkDay("Past Note: Passato prossimo uses 'ho + -ato/-uto/-ito' ('ho studiato') or 'sono' for movement ('sono andato').", [
        ["Ieri", "YEH-ree", "Yesterday", "Ieri ho avuto una bella giornata."],
        ["Ho studiato", "oh stoo-DYAH-toh", "I studied", "Ieri ho studiato venti minuti."],
        ["Sono andato al parco", "SO-noh ahn-DAH-toh ahl PAHR-koh", "I went to the park (m)", "Ieri sono andato al parco."],
        ["È stato fantastico!", "eh STAH-toh fahn-TAHS-tee-koh", "It was fantastic!", "Il concerto è stato fantastico!"]
      ], [["A", "Cosa hai fatto ieri?", "KO-zah eye FAHT-toh YEH-ree?", "What did you do yesterday?"], ["B", "Ho studiato e sono andato al parco. È stato fantastico!", "oh stoo-DYAH-toh eh SO-noh ahn-DAH-toh ahl PAHR-koh.", "I studied and went to the park. It was fantastic!"]], [["What does 'Ieri' mean?", ["Today", "Tomorrow", "Yesterday"], 2]]),
      24: mkDay("Future Note: You can use 'Voglio...' (I want) or present tense with future time ('L'anno prossimo viaggio').", [
        ["L'anno prossimo", "LAHN-noh PROS-see-moh", "Next year", "L'anno prossimo visito l'Italia."],
        ["Voglio viaggiare", "VO-lyoh vyahd-JAH-reh", "I want to travel", "Quest'estate voglio viaggiare."],
        ["Il mio obiettivo", "eel MEE-oh oh-byet-TEE-voh", "My goal", "Il mio obiettivo è parlare bene."],
        ["Continuerò a praticare", "kohn-tee-nweh-ROH ah prah-tee-KAH-reh", "I will keep practicing", "Continuerò a praticare ogni giorno."]
      ], [["A", "Qual è il tuo obiettivo?", "kwahl eh eel TOO-oh oh-byet-TEE-voh?", "What is your goal?"], ["B", "L'anno prossimo voglio viaggiare in Italia!", "LAHN-noh PROS-see-moh VO-lyoh vyahd-JAH-reh een ee-TAH-lyah!", "Next year I want to travel in Italy!"]], [["What does 'Il mio obiettivo' mean?", ["My goal", "My ticket", "My friend"], 0]]),
      25: mkDay("Well-being Note: 'Sono stanco' (m) / 'stanca' (f) = tired; 'Guarisci presto!' = Get well soon!", [
        ["Sono stanco / stanca", "SO-noh STAHN-koh / STAHN-kah", "I am tired (m/f)", "Oggi sono un po' stanco.", "Sono stanco"],
        ["Sono felice!", "SO-noh feh-LEE-cheh", "I am happy!", "Sono davvero felice oggi!"],
        ["Guarisci presto!", "gwah-REE-shee PRES-toh", "Get well soon!", "Riposati e guarisci presto!"],
        ["Ho bisogno di una pausa", "oh bee-ZOH-nyoh dee OO-nah POW-zah", "I need a break", "Facciamo una piccola pausa."]
      ], [["A", "Come ti senti oggi?", "KO-meh tee SEN-tee OJD-jee?", "How do you feel today?"], ["B", "Un po' stanco, ma molto felice!", "oon poh STAHN-koh, mah MOHL-toh feh-LEE-cheh!", "A bit tired, but very happy!"]], [["What does 'Sono felice!' mean?", ["I am happy!", "I am tired!", "I am lost!"], 0]]),
      26: mkDay("Description Note: Italian adjectives match gender/number: 'bello/bella', 'tranquillo/tranquilla'.", [
        ["Bello e moderno", "BEL-loh eh moh-DEHR-noh", "Beautiful and modern", "Questo quartiere è bello e moderno."],
        ["Tranquillo e pulito", "trahn-KWEEL-loh eh poo-LEE-toh", "Quiet and clean", "Il parco è tranquillo e pulito."],
        ["Antico e storico", "ahn-TEE-koh eh STOH-ree-koh", "Old and historic", "Il centro è antico e storico."],
        ["Vivace", "vee-VAH-cheh", "Lively / Vibrant", "La piazza è molto vivace di sera."]
      ], [["A", "Com'è la tua città?", "koh-MEH lah TOO-ah cheet-TAH?", "What is your city like?"], ["B", "È storica, pulita e molto vivace!", "eh STOH-ree-kah, poo-LEE-tah eh MOHL-toh vee-VAH-cheh!", "It's historic, clean, and very vibrant!"]], [["What does 'Tranquillo e pulito' mean?", ["Quiet and clean", "Old and hot", "Fast and far"], 0]]),
      27: mkDay("Connectors Note: 'Perché' means both 'Why?' (in questions) and 'Because' (in answers)!", [
        ["Penso che ...", "PEN-soh keh ...", "I think that ...", "Penso che sia molto utile.", "Penso che sia utile"],
        ["Secondo me", "seh-KON-doh meh", "In my opinion", "Secondo me è un ottimo metodo."],
        ["Perché", "pehr-KEH", "Because / Why", "Studio perché mi piace imparare."],
        ["Ma / Inoltre", "mah / een-OHL-treh", "But / Moreover", "È semplice, ma inoltre funziona!", "Ma e inoltre"]
      ], [["A", "Perché studi cinque lingue?", "pehr-KEH STOO-dee CHEEN-kweh LEEN-gweh?", "Why do you study five languages?"], ["B", "Secondo me è stimolante — perché apre nuovi mondi!", "seh-KON-doh meh eh stee-moh-LAHN-teh!", "In my opinion it's inspiring — because it opens new worlds!"]], [["What dual role does 'Perché' play in Italian?", ["Both 'Why?' and 'Because'", "Both 'Here' and 'There'", "Both 'Yes' and 'No'"], 0]]),
      28: mkDay("Capstone: Complimenti! 28 days of Italian — keep daily SRS active and enjoy your polyglot streak!", [
        ["Sto facendo progressi", "stoh fah-CHEN-doh proh-GRES-see", "I am making progress", "Ogni settimana faccio progressi."],
        ["Complimenti!", "kohm-plee-MEN-tee", "Congratulations!", "Complimenti per questo traguardo!"],
        ["Sono fiero di me", "SO-noh FYEH-roh dee meh", "I am proud of myself", "Dopo quattro settimane sono fiero di me."],
        ["Avanti così!", "ah-VAHN-tee koh-ZEE", "Keep it up / Forward like this!", "Ottimo lavoro, avanti così!"]
      ], [["A", "Complimenti! Stai facendo grandi progressi!", "kohm-plee-MEN-tee! sty fah-CHEN-doh GRAHN-dee proh-GRES-see!", "Congratulations! You're making great progress!"], ["B", "Grazie mille! Avanti così!", "GRAH-tsyeh MEEL-leh! ah-VAHN-tee koh-ZEE!", "Thanks a thousand! Keep it up!"]], [["What does 'Avanti così!' mean?", ["Keep it up / Carry on!", "Good night!", "Excuse me!"], 0]])
    }
  };

  for (const lang of DATA.LANGUAGES) {
    const ext = EXT_DAYS[lang.id];
    if (ext) {
      Object.assign(lang.days, ext);
    }
  }
})();
