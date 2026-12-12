/* Quinque Linguae — 7 Next-Gen Polyglot Gems (Gold Master v26: window.QG) */
(function () {
  "use strict";

  const LANGS = [
    { id: "de", flag: "🇩🇪", ar: "الألمانية", en: "German", code: "de-DE" },
    { id: "fr", flag: "🇫🇷", ar: "الفرنسية", en: "French", code: "fr-FR" },
    { id: "it", flag: "🇮🇹", ar: "الإيطالية", en: "Italian", code: "it-IT" },
    { id: "ru", flag: "🇷🇺", ar: "الروسية", en: "Russian", code: "ru-RU" },
    { id: "zh", flag: "🇨🇳", ar: "الصينية", en: "Mandarin", code: "zh-CN" }
  ];

  // #G3 Interactive 5-Country Literary & Music Atlas (11 Iconic Cities!)
  const ATLAS_CITIES = [
    { id: "berlin", lang: "de", x: 182, y: 84, name: "برلين", en: "Berlin", greet: "Hallo aus Berlin! Alles klar?", novelId: "de-n-c1", novelTitle: "Die Verwandlung", songId: "de-s-c1", songTitle: "99 Luftballons", fact: "عاصمة الأدب الحديث ومقاهي الكتب المستقلة." },
    { id: "munich", lang: "de", x: 174, y: 120, name: "ميونخ", en: "Munich", greet: "Servus! Grüß Gott aus München!", novelId: "de-n-c2", novelTitle: "Siddhartha", songId: "de-s-c2", songTitle: "Über den Wolken", fact: "أرض البافارية الدافئة وتراث توماس مان." },
    { id: "paris", lang: "fr", x: 102, y: 112, name: "باريس", en: "Paris", greet: "Bonjour de Paris ! Quelle belle journée !", novelId: "fr-n-c1", novelTitle: "Les Misérables", songId: "fr-s-c1", songTitle: "La Vie en Rose", fact: "قلب الرواية الفرنسية والأغنية الباريسية الخالدة." },
    { id: "lyon", lang: "fr", x: 118, y: 140, name: "ليون", en: "Lyon", greet: "Salut de Lyon, capitale de la gastronomie !", novelId: "fr-n-c2", novelTitle: "Le Petit Prince", songId: "fr-s-c2", songTitle: "Non, je ne regrette rien", fact: "مسقط رأس أنطوان دو سانت إكزوبيري مؤلف الأمير الصغير!" },
    { id: "florence", lang: "it", x: 168, y: 162, name: "فلورنسا", en: "Florence", greet: "Buongiorno da Firenze, culla del Rinascimento!", novelId: "it-n-c2", novelTitle: "Le avventure di Pinocchio", songId: "it-s-c1", songTitle: "Nel blu dipinto di blu", fact: "مهد اللغة الإيطالية الأدبية ودانتي وكارلو كولودي." },
    { id: "venice", lang: "it", x: 184, y: 146, name: "البندقية", en: "Venice", greet: "Ciao da Venezia sul Canal Grande!", novelId: "it-n-c1", novelTitle: "I Promessi Sposi", songId: "it-s-c2", songTitle: "Felicità", fact: "موطن أرقى مطابع عصر النهضة منذ عام 1501." },
    { id: "rome", lang: "it", x: 176, y: 186, name: "روما", en: "Rome", greet: "Daje! Benvenuti nella Città Eterna!", novelId: "it-n-c3", novelTitle: "La Divina Commedia", songId: "it-s-c3", songTitle: "L'Italiano", fact: "المدينة الخالدة للسينما الإيطالية والقهوة عند البار." },
    { id: "spb", lang: "ru", x: 266, y: 66, name: "بطرسبرغ", en: "St. Petersburg", greet: "Добро пожаловать в Петербург белых ночей!", novelId: "ru-n-c1", novelTitle: "Преступление и наказание", songId: "ru-s-c1", songTitle: "Группа крови", fact: "مدينة الليالي البيضاء ودوستويفسكي وبوشكين." },
    { id: "moscow", lang: "ru", x: 294, y: 98, name: "موسكو", en: "Moscow", greet: "Здравствуйте из Москвы!", novelId: "ru-n-c2", novelTitle: "Анна Каренина", songId: "ru-s-c2", songTitle: "Миллион алых роз", fact: "موطن مسرح البولشوي وتولستوي وتشيخوف." },
    { id: "beijing", lang: "zh", x: 462, y: 122, name: "بكين", en: "Beijing", greet: "欢迎来到北京的胡同与茶馆！", novelId: "zh-n-c1", novelTitle: "红楼梦", songId: "zh-s-c1", songTitle: "月亮代表我的心", fact: "موطن الماندرين الفصيح والهوتونغ ومخطوطات أسرة مينغ." },
    { id: "shanghai", lang: "zh", x: 478, y: 164, name: "شنغهاي", en: "Shanghai", greet: "你好！欢迎来到上海外滩！", novelId: "zh-n-c2", novelTitle: "城南旧事", songId: "zh-s-c2", songTitle: "甜蜜蜜", fact: "ملتقى الكلاسيكية الصينية والسينما المعاصرة." }
  ];

  // #G4 Polyglot Cross-Language Laddering Pairs (Learn Target VIA Bridge Language!)
  const LADDER_PAIRS = [
    { id: "it-fr", target: "it", bridge: "fr", label: "🇮🇹 الإيطالية ← عبر 🇫🇷 الفرنسية", enLabel: "🇮🇹 Italian ← via 🇫🇷 French", cards: [
      { b: "Je voudrais un café.", t: "Vorrei un caffè.", note: "لاحظ التطابق بين شرطي التهذيب: voudrais (FR) ↔ vorrei (IT)!" },
      { b: "Il fait très beau aujourd'hui.", t: "Fa molto bello oggi.", note: "عبارة الطقس: il fait (FR) ↔ fa (IT) بدون ضمير فاعل!" },
      { b: "Je dois partir maintenant.", t: "Devo partire adesso.", note: "جذر واحد: devoir/partir ↔ dovere/partire." }
    ]},
    { id: "de-fr", target: "de", bridge: "fr", label: "🇩🇪 الألمانية ← عبر 🇫🇷 الفرنسية", enLabel: "🇩🇪 German ← via 🇫🇷 French", cards: [
      { b: "C'est une belle soirée.", t: "Es ist ein schöner Abend.", note: "قارن ترتيب الصفة قبل الاسم: belle soirée ↔ schöner Abend." },
      { b: "J'apprends cinq langues.", t: "Ich lerne fünf Sprachen.", note: "كلاهما يستخدم الحاضر المباشر بدون فعل مساعد." },
      { b: "Où est la gare ?", t: "Wo ist der Bahnhof?", note: "أداة السؤال: Où ↔ Wo." }
    ]},
    { id: "ru-de", target: "ru", bridge: "de", label: "🇷🇺 الروسية ← عبر 🇩🇪 الألمانية", enLabel: "🇷🇺 Russian ← via 🇩🇪 German", cards: [
      { b: "Ich gebe dem Freund das Buch.", t: "Я даю другу книгу.", note: "كلا اللغتين تستخدمان الحالات الإعرابية: Dativ (dem Freund ↔ другу) وAkkusativ (das Buch ↔ книгу)!" },
      { b: "Guten Morgen, wie geht es Ihnen?", t: "Доброе утро, как ваши дела?", note: "صيغة الاحترام في اللغتين: Ihnen ↔ ваши." }
    ]},
    { id: "zh-it", target: "zh", bridge: "it", label: "🇨🇳 الصينية ← عبر 🇮🇹 الإيطالية", enLabel: "🇨🇳 Mandarin ← via 🇮🇹 Italian", cards: [
      { b: "Mi piace leggere la sera.", t: "我喜欢晚上看书 (Wǒ xǐhuan wǎnshang kànshū).", note: "في الصينية يأتي ظرف الزمان (晚上 مساءً) دائماً قبل الفعل (看书)!" },
      { b: "Un tè caldo, per favore.", t: "请给我一杯热茶 (Qǐng gěi wǒ yì bēi rè chá).", note: "لاحظ كلمة القياس 一杯 (كوب) قبل الشاي." }
    ]}
  ];

  // #G6 Voice Dubbing Studio Scenes
  const DUB_SCENES = {
    fr: { title: "🎬 مشهد مقهى باريس الكلاسيكي", cues: [
      { role: "أنت (الضيف)", line: "Bonjour ! Une table près de la fenêtre, s'il vous plaît.", ar: "مرحباً! طاولة بجانب النافذة، من فضلك." },
      { role: "أنت (تطلب القهوة)", line: "Je vais prendre un café crème et un croissant chaud.", ar: "سآخذ قهوة بالحليب وكرواسون دافئاً." },
      { role: "أنت (الشكر)", line: "Merci infiniment, cette vue sur la Seine est magnifique !", ar: "شكراً جزيلاً، هذا المنظر على نهر السين رائع!" }
    ]},
    de: { title: "🎬 مشهد محطة قطار برلين", cues: [
      { role: "أنت (المسافر)", line: "Entschuldigung, fährt dieser Zug nach München?", ar: "عذراً، هل يتجه هذا القطار إلى ميونخ؟" },
      { role: "أنت (المقعد)", line: "Wunderbar! Ich habe einen Fensterplatz reserviert.", ar: "رائع! لقد حجزت مقعداً بجانب النافذة." },
      { role: "أنت (الوداع)", line: "Vielen Dank und einen schönen Tag noch!", ar: "شكراً جزيلاً وأتمنى لك يوماً سعيداً!" }
    ]},
    it: { title: "🎬 مشهد ساحة فلورنسا عند الغروب", cues: [
      { role: "أنت (الزائر)", line: "Buonasera! Che bella piazza illuminata!", ar: "مساء الخير! يا لها من ساحة مضاءة جميلة!" },
      { role: "أنت (الطلب)", line: "Vorrei un gelato al pistacchio e nocciola, per favore.", ar: "أريد جيلاتو بالفستق والبندق، من فضلك." },
      { role: "أنت (الإعجاب)", line: "È delizioso! Amo davvero l'Italia.", ar: "إنه لذيذ! أحب إيطاليا حقاً." }
    ]},
    ru: { title: "🎬 مشهد مكتبة سانت بطرسبرغ", cues: [
      { role: "أنت (القارئ)", line: "Добрый вечер! У вас есть рассказы Чехова?", ar: "مساء الخير! هل لديكم قصص تشيخوف؟" },
      { role: "أنت (الاختيار)", line: "Отлично! Я давно хотел прочитать эту книгу.", ar: "ممتاز! لطالما أردت قراءة هذا الكتاب." },
      { role: "أنت (الشكر)", line: "Большое спасибо за помощь!", ar: "شكراً جزيلاً على المساعدة!" }
    ]},
    zh: { title: "🎬 مشهد مقهى الشاي في بكين", cues: [
      { role: "أنت (الضيف)", line: "您好！请问今天有什么好茶推荐？", ar: "مرحباً! ما أفضل شاي تنصح به اليوم؟" },
      { role: "أنت (الطلب)", line: "太好了，请给我一壶热茉莉花茶。", ar: "رائع جداً، أعطني إبريق شاي ياسمين ساخناً من فضلك." },
      { role: "أنت (الإعجاب)", line: "茶很香，这里真安静！", ar: "الشاي عطِر جداً، والمكان هادئ حقاً!" }
    ]}
  };

  let bridge = null;
  let activeGem = "atlas"; // atlas | story | prep | ladder | sleep | dub | ocr
  let activeLang = "it";
  let activeCityId = "florence";
  let activeLadderId = "it-fr";
  let sleepRadioRunning = false;
  let sleepCardIdx = 0;
  let dubRec = null;
  let dubChunks = [];
  let dubAudioUrl = "";
  let dubCueIdx = -1;
  let dubCueTimer = null;
  let ocrLines = [];
  let ocrLoading = false;
  let ocrPreviewUrl = "";
  let prepWords = [];

  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function langObj(id) { return LANGS.find((l) => l.id === id) || LANGS[0]; }
  function speak(txt, langId, rate = 1.0, cb) {
    const l = langObj(langId);
    if (window.QuinqueAudio) window.QuinqueAudio.speak(txt, l.code, rate, cb ? { onEnd: cb } : {});
  }

  // ===================== #G2 PRE-READ NOVEL PREP EXTRACTOR =====================
  function extractPreReadWords(rawText, langId) {
    const stop = new Set(["the","and","der","die","das","und","ein","eine","ist","von","mit","den","dem","des","ich","sie","nicht","les","des","une","est","dans","pour","que","qui","pas","sur","che","non","per","una","con","del","alla","della","sono","что","это","как","или","для","его","она","они","был"]);
    const freq = {};
    const tokens = langId === "zh"
      ? (String(rawText || "").match(/[\u4e00-\u9fff]{2}/g) || [])
      : (String(rawText || "").match(/[A-Za-zÀ-ÿÄÖÜäöüßА-Яа-яЁё]{4,}/g) || []);
    for (const raw of tokens) {
      const w = raw.toLowerCase();
      if (stop.has(w)) continue;
      if (window.QX && window.QX.getWordStatus && window.QX.getWordStatus(langId, raw) === "known") continue;
      if (!freq[w]) freq[w] = { word: raw, count: 0 };
      freq[w].count++;
    }
    return Object.values(freq).sort((a, b) => b.count - a.count).slice(0, 14);
  }

  function openBookPreReadPrep() {
    const proseEl = document.getElementById("bookProseOrig");
    const txt = proseEl ? proseEl.innerText : "";
    const lang = (window.QL && localStorage.getItem("quinque_lounge_state_v18")) ? (JSON.parse(localStorage.getItem("quinque_lounge_state_v18")).lang || "it") : activeLang;
    prepWords = extractPreReadWords(txt, lang);
    activeLang = lang;

    const modal = document.getElementById("proModal");
    const title = document.getElementById("proModalTitle");
    const body = document.getElementById("proModalBody");
    if (!modal || !body) return;
    title.textContent = `🧩 ${T("التحضير الذكي قبل قراءة الفصل (Pre-Read Prep)", "Pre-Read Chapter Warm-Up Deck")}`;
    body.innerHTML = `
      <p class="subtitle">${T("استخرجنا أهم الكلمات المتكررة التي لم تتقنها بعد في هذه الصفحة — اضغط أي كلمة لسماعها وحفظها قبل بدء القراءة!", "Top unfamiliar recurring words from this exact page — tap to hear & warm up before reading!")}</p>
      <div class="rad-ex" style="margin:12px 0;">
        ${prepWords.length ? prepWords.map((pw) => `
          <div class="prov-item" style="display:flex;align-items:center;gap:8px;">
            <strong class="ltr-text">${esc(pw.word)}</strong>
            <span class="bt-badge">×${pw.count}</span>
            <button type="button" class="mini" onclick="QG.speak('${esc(pw.word).replace(/'/g, "\\'")}', '${lang}')">🔊</button>
            <button type="button" class="mini navy" onclick="QL.saveToSrs('${lang}', '${esc(pw.word).replace(/'/g, "\\'")}', '', '${esc(pw.word).replace(/'/g, "\\'")}')">+ SRS</button>
          </div>
        `).join("") : `<div class="bt-badge">🎉 ${T("أنت تتقن بالفعل جميع الكلمات الأساسية في هذه الصفحة!", "You already know all key words on this page!")}</div>`}
      </div>
    `;
    modal.classList.add("open");
  }

  // ===================== #G1 PERSONALIZED WEAK-WORDS STORY =====================
  function buildWeakStory(langId) {
    const st = bridge && bridge.getState ? bridge.getState() : { starred: {}, srs: {} };
    const allV = bridge && bridge.getAllVocab ? bridge.getAllVocab() : [];
    const weak = allV.filter((v) => v.langId === langId && (st.starred[v.key] || st.srs[v.key])).slice(0, 6).map((v) => v.target);
    const defaults = {
      de: ["Guten Morgen", "Kaffee", "Bibliothek", "Buch", "Abend", "Freund"],
      fr: ["Bonjour", "café", "librairie", "roman", "soirée", "ami"],
      it: ["Buongiorno", "caffè", "piazza", "libro", "tramonto", "amico"],
      ru: ["Доброе утро", "чай", "книга", "вечер", "друг", "город"],
      zh: ["早上好", "茉莉花茶", "看书", "朋友", "安静", "风景"]
    };
    const words = weak.length >= 3 ? weak : (defaults[langId] || defaults.it);
    const templates = {
      de: `Heute begann mein Tag mit einem warmen «${words[0]}». In der ruhigen ${words[2] || "Stadt"} bestellte ich einen frischen ${words[1] || "Kaffee"} und öffnete mein neues ${words[3] || "Buch"}. Am ${words[4] || "Abend"} traf ich meinen ${words[5] || "Freund"}, und wir sprachen lange über unsere Lieblingsgeschichten.`,
      fr: `Ce matin, j'ai commencé par dire «${words[0]}» dans un petit ${words[1] || "café"} lumineux. Près de la ${words[2] || "librairie"}, j'ai trouvé un magnifique ${words[3] || "roman"}. Pendant la ${words[4] || "soirée"}, j'ai partagé ce moment calme avec mon ${words[5] || "ami"}.`,
      it: `Questa mattina ho salutato tutti con un allegro «${words[0]}». Dopo un ottimo ${words[1] || "caffè"} nella ${words[2] || "piazza"}, ho aperto il mio ${words[3] || "libro"} preferito. Al ${words[4] || "tramonto"}, il mio ${words[5] || "amico"} mi ha raggiunto per una passeggiata.`,
      ru: `Сегодня я начал день со слов «${words[0]}». За чашкой горячего ${words[1] || "чая"} я открыл интересную ${words[2] || "книгу"}. Тихий ${words[3] || "вечер"} прошёл чудесно, когда пришёл мой ${words[4] || "друг"} и мы гуляли по ${words[5] || "городу"}.`,
      zh: `今天清晨，我微笑着说「${words[0]}」。在${words[4] || "安静"}的茶馆里，我点了一杯${words[1] || "茉莉花茶"}，开始悠闲地${words[2] || "看书"}。傍晚时分，我的${words[3] || "朋友"}来了，我们一起欣赏美丽的${words[5] || "风景"}。`
    };
    const raw = templates[langId] || templates.it;
    let hi = esc(raw);
    words.forEach((w) => {
      if (!w) return;
      const safe = esc(w);
      hi = hi.split(safe).join(`<mark class="qg-gold-mark" onclick="QG.speak('${safe.replace(/'/g, "\\'")}', '${langId}')">${safe}</mark>`);
    });
    return { raw, html: hi, words };
  }

  // ===================== MAIN 7-GEMS STUDIO RENDER =====================
  function renderNextGenHub() {
    const host = document.getElementById("nextGen7Host");
    if (!host) return;
    const gems = [
      { id: "atlas", icon: "🌌", ar: "الأطلس الأدبي (11 مدينة)", en: "Literary Atlas" },
      { id: "story", icon: "📖", ar: "قصة من كلماتك الصعبة", en: "Weak-Words Story" },
      { id: "prep", icon: "🧩", ar: "تحضير فصل الرواية", en: "Pre-Read Prep" },
      { id: "ladder", icon: "🔄", ar: "جسر اللغات (Laddering)", en: "Laddering Bridge" },
      { id: "sleep", icon: "🌙", ar: "راديو النوم والصباح", en: "Sleep/Morning Radio" },
      { id: "dub", icon: "🎬", ar: "استوديو الدبلجة بصوتك", en: "Voice Dubbing" },
      { id: "ocr", icon: "📸", ar: "قارئ الصور واللوائح (Apple Vision)", en: "Apple Vision OCR" }
    ];

    host.innerHTML = `
      <div class="lounge-hero" style="margin-top:18px;background:linear-gradient(135deg,#14213d 0%,#0f4c3a 60%,#1c3f35 100%);">
        <div>
          <div class="lounge-kicker">💎 ${T("الجواهر السبع من الجيل القادم • NEXT-GEN GOLD MASTER", "7 NEXT-GEN POLYGLOT GEMS • GOLD MASTER")}</div>
          <h2 class="lounge-h2">${T("أطلس المدن • قصة كلماتك • جسر اللغات • الدبلجة • قارئ الصور Apple Vision", "Literary Atlas • Weak-Words Story • Laddering • Voice Dubbing • Apple Vision OCR")}</h2>
          <p class="lounge-sub">${T("7 ميزات نادرة مصممة خصيصاً لمتعلّم 5 لغات في وقت واحد — تعمل محلياً على جهازك الماك بدقة فائقة.", "7 rare next-generation tools built specifically for 5-language polyglots — powered natively on macOS.")}</p>
        </div>
        <div class="lounge-lang-pills">
          ${LANGS.map((l) => `<button type="button" class="l-lang-pill ${activeLang === l.id ? "active" : ""}" onclick="QG.setLang('${l.id}')">${l.flag} ${isAr() ? l.ar : l.en}</button>`).join("")}
        </div>
      </div>

      <div class="qx-tabs-bar">
        ${gems.map((g) => `<button type="button" class="mini ${activeGem === g.id ? "navy" : ""}" onclick="QG.setGem('${g.id}')">${g.icon} ${isAr() ? g.ar : g.en}</button>`).join("")}
      </div>
      <div id="qgSubHost"></div>
    `;

    const sub = document.getElementById("qgSubHost");
    if (activeGem === "atlas") renderAtlas(sub);
    else if (activeGem === "story") renderStory(sub);
    else if (activeGem === "prep") renderPrep(sub);
    else if (activeGem === "ladder") renderLadder(sub);
    else if (activeGem === "sleep") renderSleepRadio(sub);
    else if (activeGem === "dub") renderDubbing(sub);
    else renderOcr(sub);
  }

  // #G3 INTERACTIVE LITERARY & MUSIC ATLAS
  function renderAtlas(host) {
    const city = ATLAS_CITIES.find((c) => c.id === activeCityId) || ATLAS_CITIES[4];
    const lo = langObj(city.lang);
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🌌 ${T("الأطلس الأدبي والموسيقي التفاعلي (أوروبا ← آسيا)", "Interactive 5-Country Literary & Music Atlas")}</h3>
          <p class="subtitle">${T("اضغط أي مدينة مضيئة على الخريطة لفتح روايتها وأغنيتها ولهجتها وإذاعتها فوراً:", "Click any glowing city beacon to open its native novel, song, dialect & radio:")}</p>
          <div class="qg-atlas-wrap">
            <svg viewBox="0 0 560 235" class="qg-atlas-svg">
              <defs>
                <radialGradient id="atlasBg" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#134637"/><stop offset="100%" stop-color="#0b1826"/></radialGradient>
              </defs>
              <rect width="560" height="235" rx="16" fill="url(#atlasBg)"/>
              <!-- Stylized Eurasia Silhouette Contours -->
              <path d="M55,140 Q85,75 160,65 Q235,40 335,55 Q430,75 515,115 Q505,180 445,195 Q365,170 285,155 Q210,198 162,195 Q115,170 55,140 Z" fill="rgba(217,179,108,0.12)" stroke="rgba(217,179,108,0.45)" stroke-width="1.4"/>
              <!-- Cultural Silk-Road Arc connecting the 5 Countries -->
              <path d="M102,112 Q176,162 294,98 T462,122" fill="none" stroke="rgba(243,220,157,0.38)" stroke-dasharray="4 4" stroke-width="1.5"/>
              ${ATLAS_CITIES.map((c) => {
                const act = c.id === city.id;
                return `
                  <g class="qg-city-pin ${act ? "active" : ""}" onclick="QG.selectCity('${c.id}')">
                    ${act ? `<circle cx="${c.x}" cy="${c.y}" r="13" fill="rgba(253,232,178,0.28)"/>` : ""}
                    <circle cx="${c.x}" cy="${c.y}" r="${act ? 6.5 : 4.8}" fill="${act ? "#fde8b2" : "#d9b36c"}" stroke="#0f4c3a" stroke-width="1.8"/>
                    <text x="${c.x}" y="${c.y - 9}" text-anchor="middle" fill="${act ? "#fde8b2" : "#dbece4"}" font-size="${act ? 10.5 : 9}" font-weight="${act ? 900 : 700}">${isAr() ? c.name : c.en}</text>
                  </g>
                `;
              }).join("")}
            </svg>
          </div>
        </div>

        <div class="pro-card">
          <h3>${lo.flag} ${isAr() ? city.name : city.en} — ${T("بطاقة المدينة الثقافية", "City Cultural Passport")}</h3>
          <p class="subtitle">${esc(city.fact)}</p>
          <div class="prov-item" onclick="QG.speak('${esc(city.greet).replace(/'/g, "\\'")}', '${city.lang}')">
            <strong>🗣️ ${T("تحية أهل المدينة:", "Local Greeting:")}</strong>
            <div class="ltr-text" style="font-weight:800;margin-top:3px;">🔊 ${esc(city.greet)}</div>
          </div>
          <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <div><strong>📖 ${T("رواية وُلدت هنا:", "Novel from here:")}</strong> <span class="ltr-text">${esc(city.novelTitle)}</span></div>
            <button type="button" class="mini navy" onclick="QL.jumpToNovel('${city.lang}', '${city.novelId}')">${T("اقرأ الآن", "Read")}</button>
          </div>
          <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <div><strong>🎵 ${T("أغنية أيقونية:", "Iconic Song:")}</strong> <span class="ltr-text">${esc(city.songTitle)}</span></div>
            <button type="button" class="mini navy" onclick="QL.jumpToSong('${city.lang}', '${city.songId}')">${T("استمع الآن", "Listen")}</button>
          </div>
          <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
            ${ATLAS_CITIES.map((c) => `<button type="button" class="mini ${c.id === city.id ? "navy" : ""}" onclick="QG.selectCity('${c.id}')">${langObj(c.lang).flag} ${isAr() ? c.name : c.en}</button>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // #G1 WEAK-WORDS PERSONALIZED STORY
  function renderStory(host) {
    const st = buildWeakStory(activeLang);
    host.innerHTML = `
      <div class="pro-card">
        <h3>📖 ${T("قصتك الشخصية المولّدة من كلماتك الصعبة والمميزة بنجمة", "Your Personalized Story Woven from Your Starred / SRS Words")}</h3>
        <p class="subtitle">${T("كلماتك المستهدفة تتوهّج بالذهبي داخل القصة — اضغط أي كلمة ذهبية لسماعها أو استمع للقصة كاملة:", "Your focus words glow gold inside a warm story — tap any highlighted word or listen to the full tale:")}</p>
        <div class="rad-ex" style="margin-bottom:10px;">
          ${st.words.map((w) => `<span class="bt-badge">✨ ${esc(w)}</span>`).join("")}
        </div>
        <div class="qg-story-paper ltr-text" dir="ltr">${st.html}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="navy" onclick="QG.speak('${esc(st.raw).replace(/'/g, "\\'")}', '${activeLang}', 0.9)">🔊 ${T("استمع لقصتك الشخصية كاملة", "Listen to Your Story")}</button>
          <button type="button" class="mini" onclick="QG.speak('${esc(st.raw).replace(/'/g, "\\'")}', '${activeLang}', 0.72)">🐢 ${T("قراءة بطيئة (0.72x)", "Slow Reading")}</button>
        </div>
      </div>
    `;
  }

  // #G2 PRE-READ NOVEL PREP
  function renderPrep(host) {
    const data = window.CULTURAL_LIBRARY || { eraProse: {} };
    const sampleProse = ((data.eraProse && data.eraProse[activeLang] && data.eraProse[activeLang].orig) || []).join(" ");
    const words = extractPreReadWords(sampleProse, activeLang);
    host.innerHTML = `
      <div class="pro-card">
        <h3>🧩 ${T("التحضير الذكي قبل قراءة فصل الرواية (Pre-Read Prep)", "Pre-Read Novel Chapter Warm-Up Deck")}</h3>
        <p class="subtitle">${T("يستخرج أهم الكلمات المتكررة التي لم تتقنها بعد في LingQ — ومتوفر أيضاً كزر مباشر داخل قارئ الروايات!", "Extracts the highest-value unfamiliar words from your next chapter (also embedded directly inside the Open Book toolbar!).")}</p>
        <div class="rad-ex" style="margin:12px 0;">
          ${words.map((pw) => `
            <div class="prov-item" style="display:flex;align-items:center;gap:6px;">
              <strong class="ltr-text">${esc(pw.word)}</strong>
              <span class="bt-badge">×${pw.count}</span>
              <button type="button" class="mini" onclick="QG.speak('${esc(pw.word).replace(/'/g, "\\'")}', '${activeLang}')">🔊</button>
              <button type="button" class="mini navy" onclick="QL.saveToSrs('${activeLang}', '${esc(pw.word).replace(/'/g, "\\'")}', '', '${esc(pw.word).replace(/'/g, "\\'")}')">+ SRS</button>
            </div>
          `).join("")}
        </div>
        <button type="button" class="navy" onclick="QL.setLang('${activeLang}'); QL.setSubtab('novels'); switchView('lounge')">📖 ${T("انتقل لقراءة الفصل الآن", "Start Reading Chapter")}</button>
      </div>
    `;
  }

  // #G4 POLYGLOT LADDERING MODE
  function renderLadder(host) {
    const lp = LADDER_PAIRS.find((x) => x.id === activeLadderId) || LADDER_PAIRS[0];
    host.innerHTML = `
      <div class="pro-card">
        <h3>🔄 ${T("وضع جسر اللغات للمحترفين (Polyglot Laddering)", "Cross-Language Polyglot Laddering Mode")}</h3>
        <p class="subtitle">${T("قوّي لغتين في جلسة واحدة عبر التعلّم من لغة أجنبية أخرى بدلاً من الترجمة المباشرة:", "Strengthen two languages at once by learning your target through a bridge language:")}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">
          ${LADDER_PAIRS.map((p) => `<button type="button" class="mini ${p.id === lp.id ? "navy" : ""}" onclick="QG.selectLadder('${p.id}')">${isAr() ? p.label : p.enLabel}</button>`).join("")}
        </div>
        <div class="proverb-list">
          ${lp.cards.map((c) => `
            <div class="etym-card">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;">
                <button type="button" class="mini" onclick="QG.speak('${esc(c.b).replace(/'/g, "\\'")}', '${lp.bridge}')">${langObj(lp.bridge).flag} <span class="ltr-text">${esc(c.b)}</span></button>
                <span style="font-weight:900;color:#d9b36c;">⇄</span>
                <button type="button" class="mini navy" onclick="QG.speak('${esc(c.t).split('(')[0].replace(/'/g, "\\'")}', '${lp.target}')">${langObj(lp.target).flag} <span class="ltr-text">${esc(c.t)}</span></button>
              </div>
              <div style="font-size:0.8rem;color:var(--muted);margin-top:6px;">💡 ${esc(c.note)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // #G5 PERSONAL SLEEP & MORNING SRS RADIO
  function renderSleepRadio(host) {
    host.innerHTML = `
      <div class="pro-card" style="text-align:center;">
        <h3>🌙 ${T("راديو مراجعة الصباح وقبل النوم من بطاقاتك أنت", "Personal Sleep & Morning Audio SRS Stream")}</h3>
        <p class="subtitle">${T("يحوّل بطاقاتك المحفوظة والمميزة بنجمة إلى بث صوتي هادئ متواصل (0.85x ← صمت 2.5 ثانية ← البطاقة التالية) مع خيار المطر الخفيف!", "Turns your personal SRS deck into a soothing hands-free audio stream with calm pauses.")}</p>
        <div class="lr-screen" style="max-width:560px;margin:14px auto;padding:24px;">
          <div style="font-size:2.4rem;margin-bottom:8px;">${sleepRadioRunning ? "🌙✨" : "🎧"}</div>
          <div id="qgSleepDisplay" style="font-size:1.25rem;font-weight:800;color:#fde8b2;">${sleepRadioRunning ? T("جاري البث الهادئ لبطاقاتك...", "Streaming your calm deck...") : T("اضغط تشغيل لبدء جلسة الاسترخاء الصوتية", "Press Start for your calm audio session")}</div>
          <div id="qgSleepSub" style="font-size:0.88rem;color:#cfe7dc;margin-top:6px;"></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="navy" onclick="QG.toggleSleepRadio()">${sleepRadioRunning ? T("⏹️ إيقاف الراديو", "⏹️ Stop Radio") : T("▶ تشغيل راديو بطاقاتي الهادئ", "▶ Start Calm Personal Radio")}</button>
          <button type="button" class="mini" onclick="QL.cycleAmbient()">🌧️ ${T("مطر خفيف في الخلفية", "Toggle Rain Ambience")}</button>
        </div>
      </div>
    `;
  }

  // #G6 VOICE DUBBING STUDIO
  function renderDubbing(host) {
    const sc = DUB_SCENES[activeLang] || DUB_SCENES.fr;
    host.innerHTML = `
      <div class="pro-card">
        <h3>🎬 ${T("استوديو دبلجة المشهد بصوتك (Voice Dubbing Studio)", "Cinema Voice Dubbing Studio")}</h3>
        <p class="subtitle">${T("اضغط «🔴 ابدأ الدبلجة» فتتوهج السطور بالتتابع كالممثلين المحترفين لتؤدي المشهد بصوتك ثم تسمع دبلجتك!", "Press Record and voice-act each glowing cue line in sync, then replay your dubbed performance!")}</p>
        <h4>${esc(sc.title)}</h4>
        <div class="proverb-list" style="margin:10px 0;">
          ${sc.cues.map((c, idx) => `
            <div class="prov-item ${dubCueIdx === idx ? "beelingu-sync" : ""}" onclick="QG.speak('${esc(c.line).replace(/'/g, "\\'")}', '${activeLang}')">
              <div style="font-size:0.75rem;color:var(--teal);font-weight:800;">${esc(c.role)} (Cue ${idx + 1})</div>
              <div class="ltr-text" style="font-size:1.05rem;font-weight:800;">${esc(c.line)}</div>
              <div style="font-size:0.82rem;color:var(--muted);">${esc(c.ar)}</div>
            </div>
          `).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" id="qgDubBtn" class="navy" onclick="QG.toggleDubbing()">${dubRec && dubRec.state === "recording" ? T("⏹️ إيقاف وحفظ الدبلجة", "⏹️ Stop & Save Dub") : T("🔴 ابدأ الدبلجة بصوتك", "🔴 Start Voice Dubbing")}</button>
          ${dubAudioUrl ? `<audio controls src="${dubAudioUrl}" style="height:36px;"></audio>` : ""}
        </div>
      </div>
    `;
  }

  // #G7 APPLE VISION IMAGE / BOOK / MENU OCR READER
  function renderOcr(host) {
    host.innerHTML = `
      <div class="pro-card">
        <h3>📸 ${T("قارئ الصور واللوائح وقوائم المطاعم (محرّك Apple Vision المحلي)", "Apple Vision Native Image / Book / Menu OCR Reader")}</h3>
        <p class="subtitle">${T("ارفع أي صورة لصفحة كتاب أو قائمة مطعم أو لافتة شارع — يستخرج النص بدقة عالية على جهازك الماك ويترجمه للعربية والإنجليزية مع النطق الفوري!", "Upload any photo of a book page, café menu, or street sign — extracted locally via macOS Apple Vision Neural Engine with instant translation & audio!")}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <button type="button" class="navy" onclick="document.getElementById('qgOcrFileIn').click()">📸 ${T("اختر صورة من جهازك", "Choose Image / Photo")}</button>
          <input id="qgOcrFileIn" type="file" accept="image/*" style="display:none" onchange="QG.runImageOcr(event)" />
          ${ocrLoading ? `<span class="bt-badge">⏳ ${T("جاري قراءة الصورة عبر Apple Vision...", "Reading image via Apple Vision...")}</span>` : ""}
        </div>
        <div class="pro-grid-2">
          ${ocrPreviewUrl ? `<div><img src="${ocrPreviewUrl}" alt="OCR preview" style="width:100%;max-height:280px;object-fit:contain;border-radius:12px;border:1px solid var(--gold-border);"/></div>` : ""}
          <div class="proverb-list">
            ${ocrLines.length ? ocrLines.map((ln) => `
              <div class="prov-item">
                <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                  <strong class="ltr-text">${esc(ln.orig)}</strong>
                  <div style="display:flex;gap:4px;">
                    <button type="button" class="mini" onclick="QG.speak('${esc(ln.orig).replace(/'/g, "\\'")}', '${activeLang}')">🔊</button>
                    <button type="button" class="mini navy" onclick="QL.saveToSrs('${activeLang}', '${esc(ln.orig).replace(/'/g, "\\'")}', '', '${esc(ln.ar || ln.en || ln.orig).replace(/'/g, "\\'")}')">+ SRS</button>
                  </div>
                </div>
                <div style="color:var(--teal);font-size:0.84rem;">🇸🇦 ${esc(ln.ar || "")}</div>
                <div class="ltr-text" style="color:var(--muted);font-size:0.78rem;">🇬🇧 ${esc(ln.en || "")}</div>
              </div>
            `).join("") : `<p class="subtitle">${T("لم تُرفع صورة بعد — جرّب رفع أي لقطة شاشة فيها نص ألماني أو فرنسي أو إيطالي أو روسي أو صيني!", "Upload any screenshot or photo containing German, French, Italian, Russian, or Chinese text!")}</p>`}
          </div>
        </div>
      </div>
    `;
  }

  // ===================== PUBLIC API (window.QG) =====================
  const QG = {
    init(b) { bridge = b; },
    renderNextGenHub,
    openBookPreReadPrep,
    speak,
    setGem(g) { activeGem = g; renderNextGenHub(); },
    setLang(l) { activeLang = l; renderNextGenHub(); },
    selectCity(id) { activeCityId = id; const c = ATLAS_CITIES.find((x) => x.id === id); if (c) { activeLang = c.lang; speak(c.greet, c.lang); } renderNextGenHub(); },
    selectLadder(id) { activeLadderId = id; renderNextGenHub(); },
    toggleSleepRadio() {
      sleepRadioRunning = !sleepRadioRunning;
      if (!sleepRadioRunning) {
        if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech();
        renderNextGenHub();
        return;
      }
      renderNextGenHub();
      const vocab = (bridge && bridge.getAllVocab ? bridge.getAllVocab() : []).slice(0, 20);
      const next = () => {
        if (!sleepRadioRunning || !vocab.length) return;
        const v = vocab[sleepCardIdx % vocab.length];
        sleepCardIdx++;
        const dEl = document.getElementById("qgSleepDisplay");
        const sEl = document.getElementById("qgSleepSub");
        if (dEl) dEl.textContent = v.target;
        if (sEl) sEl.textContent = `${v.translit || ""} • ${v.meaning}`;
        if (window.QL) window.QL.notifyAudio({ title: `🌙 ${v.target}`, subtitle: v.meaning, lang: v.langId, isPlaying: true });
        speak(v.target, v.langId, 0.86, () => {
          setTimeout(next, 2600);
        });
      };
      next();
    },
    async toggleDubbing() {
      if (dubRec && dubRec.state === "recording") {
        clearInterval(dubCueTimer);
        dubCueIdx = -1;
        dubRec.stop();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast("Microphone unavailable", "warn");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        dubChunks = [];
        dubRec = new MediaRecorder(stream);
        dubRec.ondataavailable = (e) => { if (e.data.size) dubChunks.push(e.data); };
        dubRec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const mime = (dubRec && dubRec.mimeType) || (dubChunks[0] && dubChunks[0].type) || "audio/mp4";
          dubAudioUrl = URL.createObjectURL(new Blob(dubChunks, { type: mime }));
          dubCueIdx = -1;
          renderNextGenHub();
          toast("🎬 تم حفظ دبلجتك الصوتية — استمع لأدائك الآن!", "ok");
        };
        dubRec.start();
        dubCueIdx = 0;
        renderNextGenHub();
        clearInterval(dubCueTimer);
        dubCueTimer = setInterval(() => {
          dubCueIdx++;
          if (dubCueIdx >= 3) {
            clearInterval(dubCueTimer);
            if (dubRec && dubRec.state === "recording") dubRec.stop();
          } else {
            renderNextGenHub();
          }
        }, 4200);
      } catch (e) {
        toast(T("يرجى السماح بالميكروفون في Safari.", "Please allow Microphone access in Safari."), "warn");
      }
    },
    runImageOcr(ev) {
      const f = ev.target && ev.target.files && ev.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = async () => {
        ocrPreviewUrl = String(reader.result || "");
        ocrLoading = true;
        ocrLines = [];
        renderNextGenHub();
        try {
          const res = await fetch("/api/ocr_image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ dataBase64: ocrPreviewUrl, lang: activeLang })
          });
          const j = await res.json();
          ocrLoading = false;
          ocrLines = (j && j.lines) || [];
          if (!ocrLines.length) toast(T("لم يُعثر على نص واضح في الصورة.", "No readable text found in image."), "warn");
          else toast(`📸 ${T(`تم استخراج وترجمة ${ocrLines.length} سطر بنجاح عبر Apple Vision!`, `Extracted & translated ${ocrLines.length} lines via Apple Vision!`)}`, "ok");
          renderNextGenHub();
        } catch (e) {
          ocrLoading = false;
          toast("OCR request failed", "error");
          renderNextGenHub();
        }
      };
      reader.readAsDataURL(f);
    }
  };

  window.QG = QG;
})();
