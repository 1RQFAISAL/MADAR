/* Quinque Linguae — Cultural Lounge v18 (Full Volumes + Full Songs via YouTube/LRCLIB/Apple Music + Word-by-Word Colored Karaoke + #P1 Capsule) */
(function () {
  "use strict";

  const STORAGE_KEY = "quinque_lounge_state_v18";
  const LEVEL_ORDER = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  const LANG_META = {
    en: { flag: "🇬🇧", name: "الإنجليزية", en: "English", code: "en-GB", eraLabel: "١٨١٣ • مطبعة أكسفورد ولندن", seal: "EN" },
    de: { flag: "🇩🇪", name: "الألمانية", en: "German", code: "de-DE", eraLabel: "١٤٥٥ • مطبعة غوتنبرغ الألمانية", seal: "DE" },
    fr: { flag: "🇫🇷", name: "الفرنسية", en: "French", code: "fr-FR", eraLabel: "١٨٦٢ • طبعة باريس الكلاسيكية", seal: "FR" },
    it: { flag: "🇮🇹", name: "الإيطالية", en: "Italian", code: "it-IT", eraLabel: "١٥٠١ • طبعة فلورنسا والبندقية", seal: "IT" },
    ru: { flag: "🇷🇺", name: "الروسية", en: "Russian", code: "ru-RU", eraLabel: "١٨٤٨ • طبعة بطرسبرغ الإمبراطورية", seal: "RU" },
    zh: { flag: "🇨🇳", name: "الصينية", en: "Mandarin", code: "zh-CN", eraLabel: "١٥٩٢ • مخطوطة أسرة مينغ (ورق شوان)", seal: "五語" }
  };

  // Multi-chapter rich built-in literary continuations so every novel is a real multi-page reading volume immediately!
  const EXTRA_PAGES = {
    de: [
      {
        orig: [
          "Am nächsten Morgen zog ein klarer Herbstwind über die Dächer der alten Universitätsstadt. In der kleinen Buchhandlung an der Ecke öffnete Meister Weber die schweren Holzläden und stellte eine neue Ausgabe philosophischer Briefe ins Schaufenster.",
          "Die Studenten blieben stehen, lasen die ersten Zeilen durch das kühle Glas und unterhielten sich leise über Freiheit, Erinnerung und die Kunst des genauen Lesens. Ein junger Reisender trat ein und bat um ein Buch, das ihn auf der langen Zugfahrt nach Wien begleiten sollte.",
          "Meister Weber lächelte, griff nach einem ledergebundenen Band aus dem oberen Regal und legte ein schmales Seidenband zwischen die Seiten. Wer langsam liest, sagte er ruhig, entdeckt in jedem Satz eine ganze Welt."
        ],
        ar: [
          "في الصباح التالي هبّت ريح خريفية صافية فوق أسطح المدينة الجامعية العريقة. وفي مكتبة الكتب الصغيرة على الزاوية فتح الأستاذ فيبر المصاريع الخشبية الثقيلة ووضع طبعة جديدة من الرسائل الفلسفية في الواجهة.",
          "توقف الطلاب يقرؤون السطور الأولى عبر الزجاج البارد ويتحدثون بهدوء عن الحرية والذاكرة وفن القراءة المتأنية. دخل مسافر شاب وطلب كتاباً يرافقه في رحلة القطار الطويلة نحو فيينا.",
          "ابتسم الأستاذ فيبر ومدّ يده إلى مجلد مكسوّ بالجلد من الرف العلوي ووضع شريطاً حريرياً رفيعاً بين صفحاته، وقال بهدوء: من يقرأ بتأنٍّ يكتشف في كل جملة عالماً بأسره."
        ],
        en: [
          "The next morning a crisp autumn wind swept across the rooftops of the old university town. In the small corner bookshop, Master Weber opened the heavy wooden shutters and placed a new edition of philosophical letters in the window.",
          "Students paused to read the opening lines through the cool glass, talking quietly about freedom, memory, and the art of attentive reading. A young traveler stepped inside and asked for a volume to accompany him on the long train journey to Vienna.",
          "Master Weber smiled, reached for a leather-bound volume on the upper shelf, and tucked a narrow silk ribbon between its pages. Whoever reads slowly, he said gently, discovers an entire world within a single sentence."
        ]
      },
      {
        orig: [
          "Als der Abendzug den Bahnhof verließ, glitten die Lichter der Dörfer wie goldene Funken am Fenster vorbei. Im warmen Abteil schlug der Reisende das erste Kapitel auf und folgte den ruhigen Gedanken des Erzählers.",
          "Jedes Wort klang vertraut und zugleich neu, als würde eine alte Stimme aus vergangenen Jahrhunderten direkt zu ihm sprechen. Draußen fiel leichter Regen auf die Schienen, während drinnen die Seiten leise raschelten.",
          "Noch vor Mitternacht merkte er, dass er nicht bloß fremde Sätze entzifferte, sondern in den Rhythmus einer ganzen Sprache eintauchte."
        ],
        ar: [
          "وحين غادر القطار المسائي المحطة، انزلقت أضواء القرى كشرارات ذهبية أمام النافذة. وفي المقصورة الدافئة فتح المسافر الفصل الأول وتابع تأملات الراوي الهادئة.",
          "بدت كل كلمة مألوفة وجديدة في آنٍ واحد، كأن صوتاً عتيقاً من قرون مضت يحدّثه مباشرة. وفي الخارج كان مطر خفيف يتساقط على القضبان بينما كانت الصفحات تُقلب بهمس في الداخل.",
          "وقبل منتصف الليل أدرك أنه لم يعد يفكّ شيفرة جمل غريبة فحسب، بل غاص في إيقاع لغة كاملة وروحها."
        ],
        en: [
          "As the evening train pulled out of the station, the village lights glided past the window like golden sparks. In the warm compartment the traveler opened the first chapter and followed the narrator's quiet reflections.",
          "Every word felt familiar yet freshly minted, as though an ancient voice from bygone centuries were speaking directly to him. Outside, soft rain fell upon the rails while the pages whispered softly within.",
          "Before midnight he realized he was no longer merely decoding foreign sentences, but stepping into the living rhythm of an entire language."
        ]
      }
    ],
    fr: [
      {
        orig: [
          "Sous les arcades tranquilles du Palais-Royal, les lanternes s'allumaient une à une tandis que la Seine reflétait le ciel violet du crépuscule. Claire referma son carnet d'esquisses et entra dans le salon de lecture où l'attendait un épais volume relié de bleu profond.",
          "Autour des tables en chêne, des lecteurs de tous âges tournaient les pages sans hâte. L'odeur du papier ancien se mêlait à celle du café fraîchement moulu et des marronniers humides après l'averse.",
          "Elle lut un long passage sur la patience et la beauté des rencontres imprévues, savourant la musique délicate de chaque phrase française comme une mélodie jouée au piano."
        ],
        ar: [
          "تحت الأروقة الهادئة للقصر الملكي، كانت الفوانيس تضاء واحداً تلو الآخر بينما يعكس نهر السين سماء الغسق البنفسجية. أغلقت كلير دفتر رسومها ودخلت قاعة القراءة حيث ينتظرها مجلد سميك مجلّد باللون الأزرق العميق.",
          "وحول طاولات البلوط كان قراء من كل الأعمار يقلّبون الصفحات بلا عجلة، وقد امتزجت رائحة الورق العتيق بعبق القهوة المطحونة حديثاً وأشجار الكستناء المبتلّة بعد المطر.",
          "قرأت فقرة مطوّلة عن الصبر وجمال اللقاءات غير المتوقعة، متذوقةً الموسيقى الرقيقة لكل جملة فرنسية كلحن هادئ يُعزف على البيانو."
        ],
        en: [
          "Beneath the quiet arcades of the Palais-Royal, lanterns flickered on one by one while the Seine mirrored the violet dusk. Claire closed her sketchbook and stepped into the reading salon where a thick volume bound in deep navy awaited her.",
          "Around the oak tables, readers of every age turned their pages without haste. The scent of aged paper mingled with freshly ground coffee and damp chestnut trees after the shower.",
          "She read a long passage on patience and the grace of unexpected encounters, savoring the delicate music of each French sentence like a melody played on piano."
        ]
      }
    ],
    it: [
      {
        orig: [
          "Quando le campane del tramonto risuonarono sopra i tetti rossi di Firenze, Lorenzo attraversò il Ponte Vecchio tenendo sotto il braccio il volume appena rilegato. Le acque dell'Arno brillavano d'oro fuso e le botteghe degli artigiani chiudevano lentamente.",
          "Sedutosi su una panchina di pietra accanto al chiostro, aprì il secondo capitolo e lasciò che lo sguardo corresse lungo le righe armoniose. La lingua italiana scorreva come un canto antico, chiara, luminosa e piena di vita.",
          "Ogni paragrafo gli svelava un dettaglio nuovo: una piazza silenziosa, un dialogo sincero tra due amici, la promessa di un viaggio verso il mare di Venezia all'alba."
        ],
        ar: [
          "حين دوّت أجراس الغروب فوق أسطح فلورنسا القرمزية، عبر لورينزو جسر بونتي فيكيو حاملاً تحت ذراعه المجلد الذي أُنجز تجليده للتو. كانت مياه نهر الأرنو تتلألأ كالذهب المصهور بينما تُغلق ورش الحرفيين بهدوء.",
          "جلس على مقعد حجري بجوار الدير، وفتح الفصل الثاني وترك نظره ينساب على السطور المتناسقة. كانت اللغة الإيطالية تتدفق كأنشودة عريقة، صافية ومضيئة ونابضة بالحياة.",
          "وكانت كل فقرة تكشف له تفصيلاً جديداً: ساحة هادئة، وحواراً صادقاً بين صديقين، ووعداً برحلة نحو بحر البندقية عند الفجر."
        ],
        en: [
          "When the sunset bells echoed over the terracotta rooftops of Florence, Lorenzo crossed the Ponte Vecchio cradling the freshly bound volume beneath his arm. The Arno shimmered like molten gold as the artisan workshops slowly closed.",
          "Seated on a stone bench beside the cloister, he opened the second chapter and let his gaze glide along the harmonious lines. Italian flowed like an ancient song—clear, luminous, and brimming with life.",
          "Each paragraph revealed a new detail: a tranquil piazza, an honest exchange between two friends, and the promise of a dawn journey toward the sea of Venice."
        ]
      }
    ],
    ru: [
      {
        orig: [
          "В тихий вечер над Невой зажглись отражения фонарей, и белая ночь окутала набережную мягким серебристым светом. Анна открыла толстый том в тёмно-изумрудном переплёте и прислушалась к неспешному шуму воды.",
          "На страницах оживали длинные зимние разговоры за горячим чаем из самовара, бесконечные просторы и тонкие движения человеческой души. Русская проза не торопила читателя — она приглашала остаться и подумать.",
          "Перелистнув главу, она записала на полях несколько особенно красивых выражений, чтобы вернуться к ним утром с новым пониманием."
        ],
        ar: [
          "في أمسية هادئة فوق نهر نيفا، تلألأت انعكاسات المصابيح ولفّت الليلة البيضاء الكورنيش بضوء فضي ناعم. فتحت آنا المجلد السميك ذا الغلاف الزمردي الداكن وأصغت إلى همس الماء البطيء.",
          "وعلى الصفحات دبت الحياة في أحاديث الشتاء الطويلة حول الشاي الساخن من السماور، والآفاق الشاسعة، والخلجات الدقيقة للنفس البشرية. لم يكن النثر الروسي يستعجل القارئ، بل يدعوه إلى التوقف والتأمل.",
          "وبعد أن قلبت الفصل، دوّنت على الهامش بضعة تعابير بالغة الجمال لتعود إليها صباحاً بفهم أعمق."
        ],
        en: [
          "On a calm evening above the Neva, lantern reflections kindled and the white night draped the embankment in soft silver light. Anna opened a thick volume bound in deep emerald and listened to the unhurried murmur of the water.",
          "Across its pages came alive long winter conversations over hot tea from the samovar, vast horizons, and the subtle movements of the human spirit. Russian prose never rushed its reader—it invited one to linger and reflect.",
          "Turning the chapter, she jotted down several luminous expressions in the margin to revisit the next morning with fresh clarity."
        ]
      }
    ],
    zh: [
      {
        orig: [
          "清晨的薄雾轻轻笼罩着江南的古镇，石桥下的小船缓缓划过碧绿的河面。林远在临水的茶楼里沏了一壶龙井，轻轻翻开线装古籍的第二卷。",
          "宣纸上的墨迹温润如玉，字里行间流淌着山水诗意与千年的从容智慧。他一边品茶，一边轻声朗读，让每一个声调在安静的木楼里回荡。",
          "窗外柳枝随风轻摆，书页间仿佛藏着一座宁静的园林，只要静下心来阅读，便能听见时光缓慢行走的声音。"
        ],
        ar: [
          "غمر ضباب الفجر الخفيف البلدة العريقة في جيانغنان، وانزلق القارب الصغير بهدوء تحت الجسر الحجري فوق صفحة النهر الزمردية. أعدّ لين يوان إبريق شاي لونغجينغ في مقهى مطلّ على الماء وفتح برفق المجلد الثاني من الكتاب المخيّط بالحرير.",
          "بدا الحبر على ورق شوان ناعماً كاليشم، وتنساب بين سطوره شاعرية الجبال والمياه وحكمة قرون من السكينة. كان يرتشف الشاي ويقرأ بصوت هادئ فيتردد صدى كل نغمة داخل القاعة الخشبية الهادئة.",
          "وخارج النافذة تمايلت أغصان الصفصاف مع النسيم، وكأن بين الصفحات حديقة ساكنة لا يسمع فيها المرء إلا خطى الزمن الهادئة حين يصفي قلبه للقراءة."
        ],
        en: [
          "Morning mist softly veiled the ancient Jiangnan water town as a wooden skiff glided beneath the stone arch across jade-green waters. In a waterside teahouse, Lin Yuan steeped a pot of Longjing tea and gently opened the second volume of his silk-stitched book.",
          "The ink on Xuan paper gleamed soft as jade, carrying landscape poetry and a thousand years of unhurried wisdom between its lines. Sipping tea, he read aloud gently, letting every tone resonate inside the quiet timber hall.",
          "Beyond the window, willow branches swayed in the breeze; within the pages lay a tranquil garden where a quiet heart can hear time walking slowly."
        ]
      }
    ]
  };

  const MOODS = [
    { id: "all", label: "كل الأجواء", icon: "✨" },
    { id: "calm", label: "هادئ ومريح", icon: "🌙" },
    { id: "energy", label: "حماسي وإيقاعي", icon: "⚡" },
    { id: "romantic", label: "رومانسي وعاطفي", icon: "🌹" },
    { id: "deep", label: "تأملي وعميق", icon: "🎻" }
  ];

  let bridge = null;
  let lState = loadLoungeState();

  // Playback engines: YouTube IFrame API (FULL 3-5 min song!) + iTunes fallback Audio
  const fallbackAudio = typeof Audio !== "undefined" ? new Audio() : null;
  let ytApiLoaded = false;
  let ytApiReady = false;
  let ytPlayer = null;
  let activeYtIds = [];
  let activeYtIdx = 0;
  let syncTicker = null;
  let narratorRunning = false;
  let radioActive = false;
  let podcastMode = false;
  let ambientNodes = null;
  let ambientType = "off";
  let abLoop = { active: false, a: null, b: null };
  let playbackSpeed = 1.0;
  let loopTrack = false;
  let shuffleMode = false;

  // Live Song Full State
  let activeSongFull = null; // { songId, title, artist, lang, youtubeId, youtubeIds, artworkUrl, previewUrl, duration, links, syncedLines: [{time, text, ar, en, words}] }
  let activeSongLoading = false;
  let activeSongLineIdx = -1;
  let activeWordIdx = -1;
  let showVideoPanel = true;
  let lyricsGameOn = false;
  let globalSongQuery = "";
  let globalSongResults = [];
  let globalSongSearching = false;
  let customDynamicSongs = {}; // id -> song object created from global search!

  // Live Novel Volume State
  let gutenbergCache = {};
  let activeVolumePage = null; // { novelId, gutenbergId, page, totalPages, paragraphs, arParagraphs, enParagraphs }
  let volumeLoading = false;
  let showCharGuide = false;
  let offlineNovelsCount = null;
  let offlineNovelsBusy = false;

  async function refreshOfflineNovelsStatus() {
    try {
      const res = await fetch("/api/novels/status").then((r) => r.json());
      if (res && res.ok) {
        offlineNovelsCount = Number(res.cachedCount || 0);
        const badge = document.getElementById("loungeOfflineCountBadge");
        if (badge) badge.textContent = `${offlineNovelsCount} رواية محفوظة محلياً بالنص الكامل`;
      }
    } catch (_) {}
  }

  async function precacheOfflineNovelsPack() {
    if (offlineNovelsBusy) return;
    const data = lib();
    const classics = (data.novels || []).filter((n) => n.era === "classic");
    // Prioritize current language classics first, then round-robin across all 5 languages (up to 25 per batch)
    const curLang = classics.filter((n) => n.lang === lState.lang);
    const others = classics.filter((n) => n.lang !== lState.lang);
    const batch = curLang.slice(0, 15).concat(others.slice(0, 10)).slice(0, 25).map((n) => ({
      gid: n.gutenbergId || "",
      title: n.title || "",
      lang: n.lang || "de"
    }));
    if (!batch.length) return toast("⚠️ لا توجد روايات كلاسيكية للتخزين.", "warn");
    offlineNovelsBusy = true;
    const btn = document.getElementById("loungePrecacheBtn");
    if (btn) { btn.disabled = true; btn.textContent = "⏳ جاري حفظ 25 رواية كاملة في الخلفية..."; }
    try {
      const res = await fetch("/api/novels/precache_pack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ books: batch })
      }).then((r) => r.json());
      if (res && res.ok) {
        toast(`📥 بدأ التحميل الخلفي لـ ${res.queued || batch.length} رواية كلاسيكية كاملة على جهازك (تعمل 100% بدون نت)!`, "ok");
        setTimeout(() => { offlineNovelsBusy = false; refreshOfflineNovelsStatus(); if (lState.subtab === "novels") renderNovelsView(); }, 4500);
      } else {
        offlineNovelsBusy = false;
        toast("⚠️ تعذر بدء التحميل الخلفي.", "warn");
      }
    } catch (_) {
      offlineNovelsBusy = false;
      toast("⚠️ تعذر الاتصال بسيرفر التحميل المحلي.", "warn");
    }
  }

  let capsuleCollapsed = true;
  let currentTrack = {
    kind: "idle", // yt | audio | novel | phrase
    title: "مَدار استوديو الصوت",
    subtitle: "اختر أغنية كاملة أو رواية للاستماع",
    lang: "fr",
    isPlaying: false,
    progress: 0,
    elapsed: "0:00",
    remaining: "-0:00",
    duration: 0
  };

  function loadLoungeState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        subtab: raw.subtab || "novels",
        lang: raw.lang || "it",
        era: raw.era || "all",
        levelFilter: raw.levelFilter || "all",
        mood: raw.mood || "all",
        search: "",
        paper: raw.paper || "ivory",
        eraThemeMode: raw.eraThemeMode || "auto",
        bionic: Boolean(raw.bionic),
        parallel: raw.parallel !== false,
        activeNovelId: raw.activeNovelId || "it-n-c2",
        activeSongId: raw.activeSongId || "fr-s-c2",
        activeComicIdx: raw.activeComicIdx || 0,
        bookmarks: raw.bookmarks || {},
        favorites: raw.favorites || {},
        playlists: raw.playlists || [{ id: "pl-fav", name: "مختاراتي الذهبية ★", items: [] }],
        dialect: raw.dialect || { de: "de-DE", fr: "fr-FR", it: "it-IT", ru: "ru-RU", zh: "zh-CN" },
        pagesRead: raw.pagesRead || 0,
        listeningSecs: raw.listeningSecs || 0
      };
    } catch (e) {
      return {
        subtab: "novels", lang: "it", era: "all", levelFilter: "all", mood: "all", search: "",
        paper: "ivory", eraThemeMode: "auto", bionic: false, parallel: true,
        activeNovelId: "it-n-c2", activeSongId: "fr-s-c2", activeComicIdx: 0,
        bookmarks: {}, favorites: {}, playlists: [{ id: "pl-fav", name: "مختاراتي الذهبية ★", items: [] }],
        dialect: { de: "de-DE", fr: "fr-FR", it: "it-IT", ru: "ru-RU", zh: "zh-CN" },
        pagesRead: 0, listeningSecs: 0
      };
    }
  }

  function saveLoungeState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lState)); } catch (e) {}
  }

  function lib() {
    return window.CULTURAL_LIBRARY || { eraProse: {}, novels: [], songs: [], comics: [] };
  }

  function isAr() {
    return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar");
  }

  function T(ar, en) {
    return isAr() ? ar : en;
  }

  function langName(meta) {
    return isAr() ? meta.name : meta.en;
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
  }

  function toast(msg, kind = "info") {
    if (bridge && bridge.showToast) bridge.showToast(msg, kind);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  function levelRank(lvl) {
    return LEVEL_ORDER[String(lvl || "B1").toUpperCase().slice(0, 2)] || 3;
  }

  function bionicTransform(text) {
    if (!lState.bionic) return esc(text);
    return esc(text).replace(/\b([A-Za-zÀ-ÿА-Яа-яЁёÄÖÜäöüß]{2,})\b/g, (word) => {
      const split = Math.max(1, Math.ceil(word.length * 0.45));
      return `<strong class="bionic-b">${word.slice(0, split)}</strong>${word.slice(split)}`;
    });
  }

  let lingqColorsOn = true;
  let wordWiseOn = false;
  let splitNotesOn = false;

  function lingqClassFor(word, langId) {
    if (!lingqColorsOn || !window.QX || !window.QX.getWordStatus) return "";
    const st = window.QX.getWordStatus(langId, word);
    return st === "known" ? "lq-known" : st === "learn" ? "lq-learn" : "lq-new";
  }

  function makeTappableProse(text, langId) {
    if (!text) return "";
    if (langId === "zh") {
      return text.split(/([，。！？；：「」《》\s]+)/).map((seg) => {
        if (!seg || /^[，。！？；：「」《》\s]+$/.test(seg)) return esc(seg);
        return `<span class="lounge-word ${lingqClassFor(seg, "zh")}" data-w="${esc(seg)}" data-l="zh" onclick="QL.tapWord(this)">${esc(seg)}</span>`;
      }).join("");
    }
    return text.split(/(\s+)/).map((tok) => {
      if (!tok || /^\s+$/.test(tok)) return tok;
      const clean = tok.replace(/^["«„(]+|["»”),.;:!?]+$/g, "");
      if (!clean) return esc(tok);
      const disp = lState.bionic ? bionicTransform(tok) : esc(tok);
      return `<span class="lounge-word ${lingqClassFor(clean, langId)}" data-w="${esc(clean)}" data-l="${esc(langId)}" onclick="QL.tapWord(this)">${disp}</span>`;
    }).join("");
  }

  function splitLyricWords(text, langId) {
    const s = String(text || "").trim();
    if (!s) return [];
    if (langId === "zh" || /[\u4e00-\u9fff]/.test(s)) {
      return s.match(/[\u4e00-\u9fff]|[A-Za-z0-9]+|[^\s]/g) || [s];
    }
    return s.split(/\s+/).filter(Boolean);
  }

  function speakWithDialect(text, langId, rateOverride) {
    const dCode = (lState.dialect && lState.dialect[langId]) || (LANG_META[langId] ? LANG_META[langId].code : "de-DE");
    const rate = rateOverride || playbackSpeed || 1.0;
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(text, dCode, rate);
    }
    lState.listeningSecs += Math.max(2, Math.round(String(text || "").length / 14));
    saveLoungeState();
    updateCapsule({
      kind: "phrase",
      title: String(text || "").slice(0, 42),
      subtitle: `${LANG_META[langId] ? LANG_META[langId].flag + " " + LANG_META[langId].name : langId} • ${dCode}`,
      lang: langId,
      isPlaying: true
    });
  }

  // ===================== OFFICIAL YOUTUBE IFRAME API LOADER =====================
  function ensureYouTubeAPI() {
    return new Promise((resolve) => {
      if (window.YT && window.YT.Player) {
        ytApiReady = true;
        return resolve(true);
      }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        ytApiReady = true;
        if (typeof prev === "function") try { prev(); } catch (e) {}
        resolve(true);
      };
      if (!ytApiLoaded) {
        ytApiLoaded = true;
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        s.async = true;
        s.onerror = () => resolve(false);
        document.head.appendChild(s);
      }
      setTimeout(() => resolve(Boolean(window.YT && window.YT.Player)), 4500);
    });
  }

  function destroyYouTubePlayer() {
    if (ytPlayer) {
      try { ytPlayer.destroy(); } catch (e) {}
      ytPlayer = null;
    }
  }

  async function mountYouTubePlayer(videoId, autoplay = true) {
    if (!videoId) return false;
    const host = document.getElementById("ytFullPlayerSlot");
    if (!host) return false;
    const ready = await ensureYouTubeAPI();
    destroyYouTubePlayer();
    host.innerHTML = `<div id="ytInnerPlayer"></div>`;
    if (!ready || !window.YT || !window.YT.Player) {
      // Clean direct iframe fallback using verified videoId (never deprecated search embed)
      host.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=${autoplay ? 1 : 0}&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      return true;
    }
    return new Promise((resolve) => {
      try {
        ytPlayer = new window.YT.Player("ytInnerPlayer", {
          width: "100%",
          height: "100%",
          videoId: videoId,
          playerVars: {
            autoplay: autoplay ? 1 : 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: location.origin
          },
          events: {
            onReady: (ev) => {
              try {
                ev.target.setPlaybackRate(playbackSpeed);
                if (autoplay) ev.target.playVideo();
              } catch (e) {}
              startFullSyncTicker();
              resolve(true);
            },
            onStateChange: (ev) => {
              const YTState = window.YT && window.YT.PlayerState;
              if (!YTState) return;
              if (ev.data === YTState.PLAYING) {
                currentTrack.kind = "yt";
                currentTrack.isPlaying = true;
                startFullSyncTicker();
                renderCapsule();
              } else if (ev.data === YTState.PAUSED) {
                currentTrack.isPlaying = false;
                renderCapsule();
              } else if (ev.data === YTState.ENDED) {
                if (loopTrack) {
                  try { ytPlayer.seekTo(0, true); ytPlayer.playVideo(); } catch (e) {}
                } else {
                  currentTrack.isPlaying = false;
                  renderCapsule();
                  if (radioActive || podcastMode) setTimeout(() => QL.nextRadioTrack(), 600);
                }
              }
            },
            onError: () => {
              // Automatically try next verified backup videoId if uploader blocked embedding!
              if (activeYtIdx + 1 < activeYtIds.length) {
                activeYtIdx++;
                mountYouTubePlayer(activeYtIds[activeYtIdx], true);
              } else if (activeSongFull && activeSongFull.previewUrl) {
                playFallbackAudio(activeSongFull.previewUrl);
              }
            }
          }
        });
      } catch (e) {
        resolve(false);
      }
    });
  }

  function playFallbackAudio(url) {
    if (!fallbackAudio || !url) return;
    destroyYouTubePlayer();
    fallbackAudio.src = url;
    fallbackAudio.playbackRate = playbackSpeed;
    if ("preservesPitch" in fallbackAudio) fallbackAudio.preservesPitch = true;
    fallbackAudio.play().catch(() => {});
    currentTrack.kind = "audio";
    currentTrack.isPlaying = true;
    startFullSyncTicker();
    renderCapsule();
  }

  // ===================== SMOOTH 90ms WORD-BY-WORD KARAOKE & CAPSULE SYNC =====================
  function getCurrentPlaybackTime() {
    if (currentTrack.kind === "yt" && ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      try {
        return {
          cur: Number(ytPlayer.getCurrentTime() || 0),
          dur: Number(ytPlayer.getDuration() || (activeSongFull && activeSongFull.duration) || 180),
          playing: ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1
        };
      } catch (e) {}
    }
    if (currentTrack.kind === "audio" && fallbackAudio && !fallbackAudio.paused) {
      return { cur: fallbackAudio.currentTime || 0, dur: fallbackAudio.duration || 30, playing: true };
    }
    return { cur: 0, dur: currentTrack.duration || 0, playing: false };
  }

  function startFullSyncTicker() {
    clearInterval(syncTicker);
    let secTick = 0;
    syncTicker = setInterval(() => {
      const st = getCurrentPlaybackTime();
      if (!st.playing) return;
      secTick++;
      if (secTick % 10 === 0) {
        lState.listeningSecs += 1;
      }

      // Enforce A-B Loop
      if (abLoop.active && abLoop.b !== null && st.cur >= abLoop.b) {
        seekPlayback(abLoop.a || 0);
      }

      // Update #P1 Capsule progress smoothly (every ~360ms to avoid DOM churn)
      if (secTick % 4 === 0) {
        currentTrack.duration = st.dur;
        currentTrack.progress = st.dur > 0 ? Math.min(1, st.cur / st.dur) : 0;
        currentTrack.elapsed = formatMMSS(st.cur);
        currentTrack.remaining = `-${formatMMSS(Math.max(0, st.dur - st.cur))}`;
        currentTrack.isPlaying = true;
        renderCapsule();
      }

      // WORD-BY-WORD COLORED KARAOKE SYNC!
      if (activeSongFull && Array.isArray(activeSongFull.syncedLines) && activeSongFull.syncedLines.length) {
        const lines = activeSongFull.syncedLines;
        let li = -1;
        for (let i = 0; i < lines.length; i++) {
          if (st.cur >= lines[i].time - 0.12) li = i;
          else break;
        }
        if (li < 0) li = 0;
        const startT = lines[li].time || 0;
        const nextT = (li + 1 < lines.length) ? lines[li + 1].time : Math.max(startT + 4.5, st.dur || startT + 4.5);
        const span = Math.max(0.6, nextT - startT);
        const lineProg = Math.max(0, Math.min(1, (st.cur - startT) / span));
        const words = lines[li].words || [];
        const wi = words.length ? Math.min(words.length - 1, Math.floor(lineProg * words.length)) : 0;

        if (li !== activeSongLineIdx || wi !== activeWordIdx) {
          const lineChanged = li !== activeSongLineIdx;
          activeSongLineIdx = li;
          activeWordIdx = wi;
          applyKaraokeHighlight(li, wi, lineChanged);
        }
      }
    }, 90);
  }

  function applyKaraokeHighlight(lineIdx, wordIdx, shouldScroll) {
    const listEl = document.getElementById("p19LyricsList");
    if (!listEl) return;
    const rows = listEl.querySelectorAll(".p19-line");
    rows.forEach((row, idx) => {
      const isAct = idx === lineIdx;
      const isPast = idx < lineIdx;
      row.classList.toggle("active", isAct);
      row.classList.toggle("past", isPast);
      const wordEls = row.querySelectorAll(".kw");
      wordEls.forEach((wEl, wi) => {
        wEl.classList.toggle("spoken", isPast || (isAct && wi < wordIdx));
        wEl.classList.toggle("singing", isAct && wi === wordIdx);
      });
      if (isAct && shouldScroll) {
        try { row.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
      }
    });
  }

  function seekPlayback(seconds) {
    const t = Math.max(0, seconds);
    if (currentTrack.kind === "yt" && ytPlayer && typeof ytPlayer.seekTo === "function") {
      try { ytPlayer.seekTo(t, true); } catch (e) {}
    } else if (fallbackAudio && fallbackAudio.src) {
      try { fallbackAudio.currentTime = t; } catch (e) {}
    }
  }

  // ===================== UNLIMITED MULTI-LAYER AMBIENT SOUNDSCAPE MIXER (12 CHANNELS!) =====================
  const AMBIENT_STORE_KEY = "madar_ambient_mixer_v82";
  const CAPSULE_LAYOUT_KEY = "madar_capsule_layout_v82";

  const AMBIENT_CHANNELS = [
    { id: "rain",    icon: "🌧️", name: "مطر هادئ",           sub: "Soft Rain",          kind: "rain" },
    { id: "storm",   icon: "⛈️", name: "رعد وعاصفة بعيدة",   sub: "Distant Storm",      kind: "storm" },
    { id: "ocean",   icon: "🌊", name: "أمواج البحر",         sub: "Ocean Waves",        kind: "ocean" },
    { id: "fire",    icon: "🔥", name: "مدفأة حطب دافئة",     sub: "Fireplace Crackle",  kind: "fire" },
    { id: "cafe",    icon: "☕", name: "مقهى دراسي هادئ",     sub: "Study Café",         kind: "cafe" },
    { id: "library", icon: "📚", name: "مكتبة عتيقة",         sub: "Quiet Library",      kind: "library" },
    { id: "wind",    icon: "🌲", name: "رياح الغابة",         sub: "Forest Wind",        kind: "wind" },
    { id: "brook",   icon: "💧", name: "جدول ماء جاري",       sub: "Flowing Stream",     kind: "brook" },
    { id: "brown",   icon: "🌌", name: "ضوضاء بنية للتركيز",  sub: "Deep Brown Noise",   kind: "brown" },
    { id: "pink",    icon: "🌸", name: "ضوضاء وردية للقراءة", sub: "Soft Pink Noise",    kind: "pink" },
    { id: "alpha",   icon: "🧠", name: "موجات ألفا (10Hz)",   sub: "Alpha Focus Tone",   kind: "alpha" },
    { id: "train",   icon: "🚆", name: "قطار ليلي هادئ",      sub: "Night Train",        kind: "train" }
  ];

  const AMBIENT_PRESETS = [
    { id: "winter",  label: "🌧️+🔥 ليلة شتوية",   layers: { rain: 62, fire: 54, library: 28 } },
    { id: "seaside", label: "🌊+🌲+🧠 تركيز بحري",  layers: { ocean: 58, wind: 35, alpha: 24 } },
    { id: "cafe",    label: "☕+🌧️ مقهى ممطر",      layers: { cafe: 52, rain: 46 } },
    { id: "night",   label: "🚆+🌧️+🌌 قطار ليلي",   layers: { train: 55, rain: 38, brown: 25 } }
  ];

  let ambientState = (() => {
    try {
      const s = JSON.parse(localStorage.getItem(AMBIENT_STORE_KEY) || "{}");
      return { master: typeof s.master === "number" ? s.master : 75, volumes: s.volumes || {} };
    } catch (_) {
      return { master: 75, volumes: {} };
    }
  })();

  let capsuleLayout = (() => {
    try {
      const s = JSON.parse(localStorage.getItem(CAPSULE_LAYOUT_KEY) || "{}");
      return {
        x: typeof s.x === "number" ? s.x : null,
        y: typeof s.y === "number" ? s.y : null,
        scale: typeof s.scale === "number" ? Math.max(0.55, Math.min(1.45, s.scale)) : 1.0
      };
    } catch (_) {
      return { x: null, y: null, scale: 1.0 };
    }
  })();

  function saveAmbientState() { try { localStorage.setItem(AMBIENT_STORE_KEY, JSON.stringify(ambientState)); } catch (_) {} }
  function saveCapsuleLayout() { try { localStorage.setItem(CAPSULE_LAYOUT_KEY, JSON.stringify(capsuleLayout)); } catch (_) {} }

  const ambientEngine = { ctx: null, masterGain: null, active: new Map() };

  function ensureAmbientCtx() {
    if (ambientEngine.ctx) {
      if (ambientEngine.ctx.state === "suspended") ambientEngine.ctx.resume().catch(() => {});
      return ambientEngine.ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    const mg = ctx.createGain();
    mg.gain.value = (ambientState.master || 75) / 100;
    mg.connect(ctx.destination);
    ambientEngine.ctx = ctx;
    ambientEngine.masterGain = mg;
    return ctx;
  }

  function makeNoiseBuffer(ctx, color, secs) {
    const len = Math.floor(ctx.sampleRate * (secs || 4));
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const out = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (color === "brown") {
          last = (last + 0.02 * w) / 1.02;
          out[i] = last * 3.2;
        } else if (color === "pink") {
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.06;
          b6 = w * 0.115926;
        } else if (color === "crackle") {
          last = (last + 0.03 * w) / 1.03;
          const spark = Math.random() > 0.9992 ? (Math.random() * 2 - 1) * 1.4 : 0;
          out[i] = last * 1.9 + spark;
        } else {
          out[i] = w * 0.35;
        }
      }
    }
    return buf;
  }

  function startAmbientChannel(id, volPct) {
    const ctx = ensureAmbientCtx();
    if (!ctx) return;
    if (ambientEngine.active.has(id)) {
      const entry = ambientEngine.active.get(id);
      entry.gain.gain.setTargetAtTime((volPct / 100) * entry.baseScale, ctx.currentTime, 0.05);
      return;
    }
    const stopFns = [];
    const gain = ctx.createGain();
    let baseScale = 0.24;

    if (id === "alpha") {
      baseScale = 0.07;
      const merger = ctx.createChannelMerger(2);
      const oL = ctx.createOscillator();
      const oR = ctx.createOscillator();
      oL.type = "sine"; oL.frequency.value = 196;
      oR.type = "sine"; oR.frequency.value = 206; // 10Hz Alpha binaural beat!
      oL.connect(merger, 0, 0);
      oR.connect(merger, 0, 1);
      merger.connect(gain);
      oL.start(); oR.start();
      stopFns.push(() => { try { oL.stop(); oR.stop(); } catch (_) {} });
    } else {
      const noiseKind = (id === "brown" || id === "library" || id === "storm" || id === "train")
        ? "brown"
        : (id === "fire" ? "crackle" : "pink");
      const src = ctx.createBufferSource();
      src.buffer = makeNoiseBuffer(ctx, noiseKind, id === "storm" ? 6 : 4);
      src.loop = true;

      const flt = ctx.createBiquadFilter();
      if (id === "rain") { flt.type = "bandpass"; flt.frequency.value = 1150; flt.Q.value = 0.55; baseScale = 0.32; }
      else if (id === "storm") { flt.type = "lowpass"; flt.frequency.value = 260; baseScale = 0.42; }
      else if (id === "ocean") { flt.type = "lowpass"; flt.frequency.value = 460; baseScale = 0.36; }
      else if (id === "fire") { flt.type = "lowpass"; flt.frequency.value = 1400; baseScale = 0.34; }
      else if (id === "cafe") { flt.type = "bandpass"; flt.frequency.value = 520; flt.Q.value = 0.9; baseScale = 0.30; }
      else if (id === "library") { flt.type = "lowpass"; flt.frequency.value = 220; baseScale = 0.22; }
      else if (id === "wind") { flt.type = "bandpass"; flt.frequency.value = 390; flt.Q.value = 2.4; baseScale = 0.32; }
      else if (id === "brook") { flt.type = "bandpass"; flt.frequency.value = 1680; flt.Q.value = 0.9; baseScale = 0.25; }
      else if (id === "brown") { flt.type = "lowpass"; flt.frequency.value = 310; baseScale = 0.30; }
      else if (id === "pink") { flt.type = "lowpass"; flt.frequency.value = 1800; baseScale = 0.22; }
      else if (id === "train") { flt.type = "lowpass"; flt.frequency.value = 190; baseScale = 0.38; }

      src.connect(flt);

      // Slow organic LFO modulation for ocean waves, forest wind, distant storm, and night train!
      if (id === "ocean" || id === "wind" || id === "storm" || id === "train" || id === "brook") {
        const modGain = ctx.createGain();
        modGain.gain.value = 0.72;
        const lfo = ctx.createOscillator();
        const lfoDepth = ctx.createGain();
        lfo.type = "sine";
        lfo.frequency.value = id === "ocean" ? 0.12 : id === "wind" ? 0.08 : id === "storm" ? 0.06 : id === "train" ? 1.85 : 0.35;
        lfoDepth.gain.value = id === "train" ? 0.16 : 0.28;
        lfo.connect(lfoDepth);
        if (id === "wind") lfoDepth.connect(flt.frequency);
        else lfoDepth.connect(modGain.gain);
        flt.connect(modGain);
        modGain.connect(gain);
        lfo.start();
        stopFns.push(() => { try { lfo.stop(); } catch (_) {} });
      } else {
        flt.connect(gain);
      }

      src.start();
      stopFns.push(() => { try { src.stop(); } catch (_) {} });
    }

    gain.gain.value = (volPct / 100) * baseScale;
    gain.connect(ambientEngine.masterGain);
    ambientEngine.active.set(id, { gain, baseScale, stopFns });
  }

  function stopAmbientChannel(id) {
    const entry = ambientEngine.active.get(id);
    if (!entry) return;
    entry.stopFns.forEach((fn) => fn());
    try { entry.gain.disconnect(); } catch (_) {}
    ambientEngine.active.delete(id);
  }

  function getActiveAmbientCount() {
    return ambientEngine.active.size;
  }

  function setAmbientLayer(id, volPct) {
    const v = Math.max(0, Math.min(100, Math.round(Number(volPct) || 0)));
    if (v <= 0) {
      delete ambientState.volumes[id];
      stopAmbientChannel(id);
    } else {
      ambientState.volumes[id] = v;
      startAmbientChannel(id, v);
    }
    ambientType = getActiveAmbientCount() > 0 ? "mix" : "off";
    saveAmbientState();
    renderCapsule();
    updateAmbientMixerDom();
  }

  function stopAllAmbient() {
    Array.from(ambientEngine.active.keys()).forEach((id) => stopAmbientChannel(id));
    ambientState.volumes = {};
    ambientType = "off";
    saveAmbientState();
    renderCapsule();
    updateAmbientMixerDom();
  }

  function closeAmbientMixer() {
    const el = document.getElementById("madarAmbientMixerPop");
    if (el) el.remove();
  }

  function updateAmbientMixerDom() {
    const pop = document.getElementById("madarAmbientMixerPop");
    if (!pop) return;
    const activeCount = getActiveAmbientCount();
    const hdrCnt = pop.querySelector("#ambActiveCount");
    if (hdrCnt) hdrCnt.textContent = activeCount > 0 ? `${activeCount} أصوات مدمجة الآن` : "اختر صوتاً أو ادمج عدة أصوات";
    AMBIENT_CHANNELS.forEach((ch) => {
      const v = ambientEngine.active.has(ch.id) ? (ambientState.volumes[ch.id] || 50) : 0;
      const row = pop.querySelector(`[data-amb-row="${ch.id}"]`);
      if (!row) return;
      row.classList.toggle("is-on", v > 0);
      const sl = row.querySelector("input[type='range']");
      const pct = row.querySelector(".amb-pct");
      if (sl && document.activeElement !== sl) sl.value = String(v);
      if (pct) pct.textContent = v > 0 ? `${v}%` : "مغلق";
    });
  }

  function openAmbientMixer(ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    const existing = document.getElementById("madarAmbientMixerPop");
    if (existing) { closeAmbientMixer(); return; }
    const anchor = (ev && (ev.currentTarget || ev.target)) || document.getElementById("p1AmbientBtn");
    const pop = document.createElement("div");
    pop.id = "madarAmbientMixerPop";
    const w = Math.min(400, window.innerWidth - 20);
    const rect = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : null;
    let left = Math.max(10, (window.innerWidth - w) / 2);
    let top = 80;
    if (rect) {
      left = Math.max(10, Math.min(window.innerWidth - w - 10, rect.left + rect.width / 2 - w / 2));
      const popH = 440;
      top = (rect.top > popH + 16) ? (rect.top - popH - 10) : Math.min(window.innerHeight - popH - 12, rect.bottom + 10);
      top = Math.max(10, top);
    }
    pop.className = "madar-ambient-pop";
    pop.style.cssText = `position:fixed;z-index:100002;top:${Math.round(top)}px;left:${Math.round(left)}px;width:${w}px;max-height:min(78vh,480px);overflow-y:auto;`;
    pop.innerHTML = `
      <div class="amb-head">
        <div>
          <strong>🎛️ مازج الأصوات المحيطة اللامحدود (12 صوتاً)</strong>
          <div id="ambActiveCount" class="amb-sub">${getActiveAmbientCount() > 0 ? `${getActiveAmbientCount()} أصوات مدمجة الآن` : "ادمج صوتين أو 3 أو أكثر ووزن مستوى كل صوت بحرية"}</div>
        </div>
        <button type="button" class="amb-close" onclick="QL.closeAmbientMixer()">✕</button>
      </div>
      <div class="amb-presets">
        ${AMBIENT_PRESETS.map((p) => `<button type="button" class="amb-preset-btn" onclick="QL.applyAmbientPreset('${p.id}')">${p.label}</button>`).join("")}
        <button type="button" class="amb-preset-btn amb-stop-btn" onclick="QL.stopAllAmbient()">🔇 إيقاف الكل</button>
      </div>
      <div class="amb-master">
        <span>🔊 الصوت العام (Master)</span>
        <input type="range" min="10" max="100" step="5" value="${ambientState.master}" oninput="QL.setAmbientMaster(this.value)" />
        <span id="ambMasterPct">${ambientState.master}%</span>
      </div>
      <div class="amb-list">
        ${AMBIENT_CHANNELS.map((ch) => {
          const v = ambientEngine.active.has(ch.id) ? (ambientState.volumes[ch.id] || 50) : 0;
          return `
            <div class="amb-row ${v > 0 ? "is-on" : ""}" data-amb-row="${ch.id}">
              <button type="button" class="amb-toggle" onclick="QL.toggleAmbientLayer('${ch.id}')">
                <span>${ch.icon}</span>
                <span><strong>${ch.name}</strong><small>${ch.sub}</small></span>
              </button>
              <input type="range" min="0" max="100" step="5" value="${v}" oninput="QL.setAmbientLayer('${ch.id}', this.value)" />
              <span class="amb-pct">${v > 0 ? `${v}%` : "مغلق"}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
    document.body.appendChild(pop);
  }

  document.addEventListener("click", (ev) => {
    const pop = document.getElementById("madarAmbientMixerPop");
    if (pop && !pop.contains(ev.target) && !(ev.target && ev.target.closest && ev.target.closest("#p1AmbientBtn"))) {
      closeAmbientMixer();
    }
  });

  function setAmbient(type) {
    if (type === "off") { stopAllAmbient(); return; }
    setAmbientLayer(type === "rain" ? "rain" : (type === "cafe" ? "cafe" : "library"), 55);
  }

  // ===================== #P1 FREE-DRAG + FREE-RESIZE FLOATING CAPSULE =====================
  const WAVE_HEIGHTS = [16, 26, 40, 22, 54, 72, 46, 84, 62, 34, 76, 94, 58, 44, 88, 66, 38, 70, 52, 82, 42, 60, 30, 50, 24, 68, 44, 74, 36, 56, 28, 40, 22, 32, 18];

  function applyCapsuleGeometry(host) {
    if (!host) return;
    const sc = Math.max(0.55, Math.min(1.45, Number(capsuleLayout.scale) || 1.0));
    if (typeof capsuleLayout.x === "number" && typeof capsuleLayout.y === "number") {
      const clampedX = Math.max(6, Math.min(window.innerWidth - 64, capsuleLayout.x));
      const clampedY = Math.max(6, Math.min(window.innerHeight - 52, capsuleLayout.y));
      host.classList.add("is-custom-pos");
      host.style.left = `${Math.round(clampedX)}px`;
      host.style.top = `${Math.round(clampedY)}px`;
      host.style.bottom = "auto";
      host.style.right = "auto";
      host.style.transform = `scale(${sc})`;
      host.style.transformOrigin = "top left";
    } else {
      host.classList.remove("is-custom-pos");
      host.style.left = "";
      host.style.top = "";
      host.style.bottom = "";
      host.style.right = "";
      host.style.transform = sc !== 1.0 ? `translateX(-50%) scale(${sc})` : "";
      host.style.transformOrigin = "bottom center";
    }
  }

  let capsuleDragWired = false;
  function wireCapsuleDragAndResize(host) {
    if (!host || capsuleDragWired) return;
    capsuleDragWired = true;
    let mode = ""; // "drag" | "resize"
    let startX = 0, startY = 0, origLeft = 0, origTop = 0, origScale = 1, moved = false;

    host.addEventListener("pointerdown", (ev) => {
      const target = ev.target;
      if (!target) return;
      const resizeHandle = target.closest && target.closest(".p1-resize-handle");
      const dragHandle = target.closest && target.closest(".p1-drag-handle");
      const miniOrb = target.closest && target.closest(".p1-pill-mini");
      const isInteractiveBtn = target.closest && target.closest("button:not(.p1-pill-mini):not(.p1-drag-handle):not(.p1-resize-handle), input, .p1-wave");
      if (isInteractiveBtn && !dragHandle && !resizeHandle) return;
      if (!resizeHandle && !dragHandle && !miniOrb && !(target.closest && target.closest(".p1-pill"))) return;

      const rect = host.getBoundingClientRect();
      startX = ev.clientX;
      startY = ev.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      origScale = capsuleLayout.scale || 1.0;
      moved = false;
      mode = resizeHandle ? "resize" : "drag";
      host.classList.add("is-dragging");
      try { host.setPointerCapture(ev.pointerId); } catch (_) {}
    });

    host.addEventListener("pointermove", (ev) => {
      if (!mode) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      if (!moved) return;
      ev.preventDefault();
      if (mode === "drag") {
        capsuleLayout.x = Math.max(6, Math.min(window.innerWidth - 64, origLeft + dx));
        capsuleLayout.y = Math.max(6, Math.min(window.innerHeight - 52, origTop + dy));
        applyCapsuleGeometry(host);
      } else if (mode === "resize") {
        const delta = (dx - dy * 0.5) / 260;
        capsuleLayout.scale = Math.max(0.55, Math.min(1.45, Number((origScale + delta).toFixed(2))));
        applyCapsuleGeometry(host);
      }
    });

    const endGesture = (ev) => {
      if (!mode) return;
      if (moved) {
        saveCapsuleLayout();
        host.dataset.justDragged = "1";
        setTimeout(() => { delete host.dataset.justDragged; }, 160);
      }
      mode = "";
      host.classList.remove("is-dragging");
      try { host.releasePointerCapture(ev.pointerId); } catch (_) {}
    };
    host.addEventListener("pointerup", endGesture);
    host.addEventListener("pointercancel", endGesture);
  }

  function updateCapsule(patch) {
    currentTrack = Object.assign({}, currentTrack, patch);
    renderCapsule();
  }

  function renderCapsule() {
    const host = document.getElementById("p1AudioCapsule");
    if (!host) return;
    wireCapsuleDragAndResize(host);
    const activeAmb = getActiveAmbientCount();
    const scPct = Math.round((capsuleLayout.scale || 1.0) * 100);

    if (capsuleCollapsed) {
      host.innerHTML = `
        <button type="button" class="p1-pill-mini ${currentTrack.isPlaying || activeAmb > 0 ? "is-live" : ""}"
          onclick="if(this.parentElement && this.parentElement.dataset.justDragged) return; QL.toggleCapsuleCollapse()"
          title="اسحبني لأي مكان أو اضغط لفتح مشغّل مَدار الصوتي" aria-label="استوديو الصوت">
          🎧${activeAmb > 0 ? `<span class="p1-mini-badge">${activeAmb}</span>` : ""}
        </button>
      `;
      applyCapsuleGeometry(host);
      return;
    }

    const progress = Math.max(0, Math.min(1, currentTrack.progress || 0));
    const playedIdx = Math.floor(progress * WAVE_HEIGHTS.length);
    const barsHtml = WAVE_HEIGHTS.map((h, i) => {
      const cls = i <= playedIdx ? "p1-bar played" : "p1-bar";
      return `<span class="${cls}" style="height:${Math.round(h * 0.28)}px" onclick="QL.seekCapsule(${(i / WAVE_HEIGHTS.length).toFixed(3)})"></span>`;
    }).join("");

    const abLabel = abLoop.active ? "A↔B✓" : abLoop.a !== null ? "Set B" : "A-B";

    host.innerHTML = `
      <div class="p1-pill ${currentTrack.isPlaying ? "playing" : ""}">
        <span class="p1-drag-handle" title="اسحب لتحريك المشغّل لأي مكان في الشاشة (أعلى/أسفل/يمين/يسار)" ondblclick="QL.resetCapsuleLayout()">⠿</span>
        <button type="button" class="p1-play-btn" onclick="QL.togglePlayCapsule()" title="${currentTrack.isPlaying ? "إيقاف الصوت فوراً" : "تشغيل / إعادة آخر صوت"}">
          ${currentTrack.isPlaying ? "❚❚" : "▶"}
        </button>
        <div class="p1-meta">
          <div class="p1-title">${esc(currentTrack.title)}</div>
          <div class="p1-sub">${esc(currentTrack.subtitle)}</div>
        </div>
        <div class="p1-time ltr-text">${esc(currentTrack.elapsed)}</div>
        <div class="p1-wave" title="اضغط للتقديم أو الترجيع">${barsHtml}</div>
        <div class="p1-time ltr-text">${esc(currentTrack.remaining)}</div>
        <div class="p1-actions">
          <button type="button" class="p1-ico" onclick="QL.rewindThreeOrRepeat()" title="تكرار آخر عبارة أو الرجوع 3 ثوانٍ">⏪ 3ث</button>
          <button type="button" id="p1SpeedTriggerBtn" data-madar-speed-trigger="1" class="p1-ico ${playbackSpeed !== 1 ? "on" : ""}" onclick="QL.cycleSpeed(event)" title="شريط سرعة النطق التدريجي (0.1× – 2.0×)">⏱️ ${Number(playbackSpeed.toFixed(2))}×</button>
          <button type="button" class="p1-ico ${abLoop.active || abLoop.a !== null ? "on" : ""}" onclick="QL.toggleABLoop()" title="تكرار مقطع A-B">${abLabel}</button>
          <button type="button" class="p1-ico ${shuffleMode ? "on" : ""}" onclick="QL.toggleShuffle()" title="تشغيل عشوائي">⇄</button>
          <button type="button" class="p1-ico ${loopTrack ? "on" : ""}" onclick="QL.toggleLoop()" title="إعادة المسار">↻</button>
          <button type="button" id="p1AmbientBtn" class="p1-ico ${activeAmb > 0 ? "on" : ""}" onclick="QL.openAmbientMixer(event)" title="مازج الأصوات المحيطة اللامحدود (ادمج ووزن 12 صوتاً)">${activeAmb > 0 ? `🎛️ ${activeAmb}` : "🌧️"}</button>
          <button type="button" class="p1-ico ${podcastMode ? "on" : ""}" onclick="QL.togglePodcastMode()" title="وضع البودكاست">🎧</button>
          <button type="button" class="p1-ico" onclick="QL.openDialectDrawer()" title="اللهجات المعتمدة والتصدير أوفلاين">🌍</button>
          <button type="button" class="p1-ico p1-size-btn" onclick="QL.stepCapsuleScale(-0.12)" title="تصغير حجم المشغّل (${scPct}%)">−</button>
          <button type="button" class="p1-ico p1-size-btn" onclick="QL.stepCapsuleScale(0.12)" title="تكبير حجم المشغّل (${scPct}%)">+</button>
          <span class="p1-ico p1-resize-handle" title="اسحب لتغيير الحجم بحرية أو اضغط مرتين لإعادة الضبط" ondblclick="QL.resetCapsuleLayout()">⤢</span>
          <button type="button" class="p1-ico p1-collapse-btn" onclick="QL.toggleCapsuleCollapse()" title="تصغير لأيقونة عائمة">▾</button>
        </div>
      </div>
    `;
    applyCapsuleGeometry(host);
  }

  // ===================== MAIN CULTURAL LOUNGE RENDER =====================
  function renderLounge() {
    const host = document.getElementById("loungeHost");
    if (!host) return;
    const data = lib();
    const totalNovels = (data.novels || []).length;
    const totalSongs = (data.songs || []).length;

    host.innerHTML = `
      <div class="lounge-hero">
        <div>
          <div class="lounge-kicker">${T("صالون الاستمتاع الثقافي • CULTURAL LOUNGE", "CULTURAL LOUNGE • FULL NOVELS & FULL SONGS")}</div>
          <h2 class="lounge-h2">${T("مجلدات الروايات الكاملة + أغاني كاملة بكلمات ملونة متزامنة", "Full-Volume Novels + Full Songs with Word-by-Word Colored Lyrics")}</h2>
          <p class="lounge-sub">${T("استمتع بروايات كاملة مرتّبة حسب مستواك، وأغانٍ كاملة بصوت وفيديو وكاريوكي ملوّن كلمةً بكلمة، مع بحث عالمي عن أي أغنية في العالم.", "Read full-volume books sorted by CEFR level, listen to full-length songs with word-by-word glowing karaoke lyrics, and search any song worldwide.")}</p>
        </div>
        <div class="lounge-subtabs">
          <button type="button" class="lounge-stab ${lState.subtab === "novels" ? "active" : ""}" onclick="QL.setSubtab('novels')">📖 ${T("الروايات", "Novels")} (${totalNovels})</button>
          <button type="button" class="lounge-stab ${lState.subtab === "songs" ? "active" : ""}" onclick="QL.setSubtab('songs')">🎵 ${T("الأغاني", "Songs")} (${totalSongs}+)</button>
          <button type="button" class="lounge-stab ${lState.subtab === "comics" ? "active" : ""}" onclick="QL.setSubtab('comics')">🖼️ ${T("القصص المصوّرة", "Mini Comics")}</button>
          <button type="button" class="lounge-stab ${lState.subtab === "playlists" ? "active" : ""}" onclick="QL.setSubtab('playlists')">⭐ ${T("قوائمي", "My Playlists")}</button>
          <button type="button" class="lounge-stab ${lState.subtab === "classics" ? "active" : ""}" style="${lState.subtab === "classics" ? "" : "background:linear-gradient(135deg,#0f4c3a,#1b5e49);color:#fef08a;border-color:#eab308;"}" onclick="QL.setSubtab('classics')">🏛️ ${T("الكلاسيكيات المصوّرة (5 لغات)", "Illustrated Classics (5 Langs)")}</button>
        </div>
      </div>

      <div class="lounge-filter-bar">
        <div class="lounge-lang-pills">
          ${Object.entries(LANG_META).map(([id, m]) => `
            <button type="button" class="l-lang-pill ${lState.lang === id ? "active" : ""}" onclick="QL.setLang('${id}')">
              <span>${m.flag}</span> <span>${langName(m)}</span>
            </button>
          `).join("")}
        </div>
        ${lState.subtab === "novels" || lState.subtab === "songs" ? `
          <div class="lounge-era-search">
            <button type="button" class="mini ${lState.era === "all" ? "navy" : ""}" onclick="QL.setEra('all')">${T("الكل (100)", "All (100)")}</button>
            <button type="button" class="mini ${lState.era === "classic" ? "navy" : ""}" onclick="QL.setEra('classic')">🏛️ ${T("الكلاسيكيات (50)", "Classics (50)")}</button>
            <button type="button" class="mini ${lState.era === "contemporary" ? "navy" : ""}" onclick="QL.setEra('contemporary')">✨ ${T("الروائع المعاصرة (50)", "Contemporary Gems (50)")}</button>
            <input type="search" class="lounge-search-in" placeholder="${T("فلترة المكتبة...", "Filter library...")}" value="${esc(lState.search)}" oninput="QL.setSearch(this.value)" />
          </div>
        ` : ""}
      </div>

      <div id="loungeBodyHost"></div>
      <div id="loungeWordPopover" class="lounge-word-pop hidden"></div>
    `;

    if (lState.subtab === "novels") renderNovelsView();
    else if (lState.subtab === "songs") renderSongsView();
    else if (lState.subtab === "comics") renderComicsView();
    else if (lState.subtab === "classics") {
      const bh = document.getElementById("loungeBodyHost");
      if (bh && window.QREADER && window.QREADER.render) {
        window.QREADER.render(bh, { scope: "five", preferLang: lState.lang });
      }
    }
    else renderPlaylistsView();
    renderCapsule();
  }

  // ===================== 1. NOVELS FULL-VOLUME READER (SORTED A1 → C1!) =====================
  function getBuiltInPagesForNovel(novel) {
    const data = lib();
    const ep = (data.eraProse && data.eraProse[novel.lang]) || {};
    const page1 = {
      orig: ep.orig || ep.paragraphs || [],
      ar: ep.ar || ep.arParagraphs || [],
      en: ep.en || ep.enParagraphs || []
    };
    const extras = EXTRA_PAGES[novel.lang] || [];
    return [page1].concat(extras);
  }

  function effectiveLevel(novel, langNovels) {
    const raw = String(novel.level || "B1").toUpperCase().slice(0, 2);
    if (raw === "A1") return "A1";
    // Guarantee every language has beginner A1 novels if the dataset starts at A2
    const hasExplicitA1 = langNovels.some((n) => String(n.level || "").toUpperCase() === "A1");
    if (!hasExplicitA1 && raw === "A2") {
      const a2List = langNovels.filter((n) => String(n.level || "").toUpperCase() === "A2");
      const idx = a2List.indexOf(novel);
      if (idx >= 0 && idx < Math.max(1, Math.ceil(a2List.length / 2))) return "A1";
    }
    return raw;
  }

  function renderNovelsView() {
    const body = document.getElementById("loungeBodyHost");
    if (!body) return;
    const data = lib();
    const q = (lState.search || "").trim().toLowerCase();
    const langNovels = (data.novels || []).filter((n) => n.lang === lState.lang);

    // Filter AND SORT STRICTLY BY CEFR LEVEL: A1 -> A2 -> B1 -> B2 -> C1!
    const list = langNovels.filter((n) => {
      if (lState.era !== "all" && n.era !== lState.era) return false;
      const effLvl = effectiveLevel(n, langNovels);
      if (lState.levelFilter !== "all" && effLvl !== lState.levelFilter) return false;
      if (q && !(n.title.toLowerCase().includes(q) || (n.arTitle || "").includes(q) || (n.author || "").toLowerCase().includes(q))) return false;
      return true;
    }).sort((a, b) => levelRank(effectiveLevel(a, langNovels)) - levelRank(effectiveLevel(b, langNovels)));

    let active = list.find((n) => n.id === lState.activeNovelId) || langNovels.find((n) => n.id === lState.activeNovelId) || list[0] || langNovels[0] || (data.novels || [])[0];
    if (active && active.id !== lState.activeNovelId) {
      lState.activeNovelId = active.id;
      activeVolumePage = null;
      saveLoungeState();
    }

    const ep = (data.eraProse && data.eraProse[active.lang]) || {};
    const builtInPages = getBuiltInPagesForNovel(active);
    const meta = LANG_META[active.lang] || LANG_META.it;
    const bookEraClass = lState.eraThemeMode === "b3" ? "era-b3" : `era-${active.lang}`;

    const isLiveVol = Boolean(activeVolumePage && activeVolumePage.novelId === active.id && activeVolumePage.paragraphs && activeVolumePage.paragraphs.length);
    const totalPages = isLiveVol ? activeVolumePage.totalPages : builtInPages.length;
    const bm = lState.bookmarks[active.id] || { page: 1 };
    const pageNum = Math.min(totalPages, Math.max(1, bm.page || 1));
    const localPage = builtInPages[pageNum - 1] || builtInPages[0] || { orig: [], ar: [], en: [] };

    const paragraphsOrig = isLiveVol ? activeVolumePage.paragraphs : localPage.orig;
    const arParas = isLiveVol ? (activeVolumePage.arParagraphs || []) : localPage.ar;
    const enParas = isLiveVol ? (activeVolumePage.enParagraphs || []) : localPage.en;

    // Correctly parse chars whether [name, role] tuple OR {name, role} object!
    const rawChars = ep.chars || ep.characters || [];
    const chars = rawChars.map((c) => Array.isArray(c) ? { name: c[0], role: c[1] } : { name: c.name || "", role: c.role || "" });
    const isFav = Boolean(lState.favorites[active.id]);

    // Auto-load full Gutenberg volume for classics when not yet fetched
    if (active.era === "classic" && !isLiveVol && !volumeLoading && !gutenbergCache[`miss_${active.id}`]) {
      setTimeout(() => QL.loadFullVolume(active.id, active.gutenbergId || "", active.title, active.lang, pageNum, true), 120);
    }

    if (offlineNovelsCount === null) setTimeout(refreshOfflineNovelsStatus, 80);

    body.innerHTML = `
      <!-- Offline Full-Text 500 Novels Pre-Cacher Bar (v61) -->
      <div class="pro-card" style="margin-bottom:10px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border:1px solid rgba(16,185,129,0.35);">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:0.82rem;">
          <strong>📚 خزنة الروايات الكاملة بدون إنترنت (Full-Text Offline Vault):</strong>
          <span id="loungeOfflineCountBadge" class="archive-pill">${offlineNovelsCount === null ? "جاري فحص المخزون المحلي..." : `${offlineNovelsCount} رواية محفوظة محلياً بالنص الكامل`}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button id="loungePrecacheBtn" type="button" class="navy mini" onclick="QL.precacheOfflineNovelsPack()" ${offlineNovelsBusy ? "disabled" : ""}>${offlineNovelsBusy ? "⏳ جاري الحفظ في الخلفية..." : "📥 حفظ 25 رواية كلاسيكية كاملة بدون نت"}</button>
          <button type="button" class="mini" onclick="QL.refreshOfflineNovelsStatus()">🔄 تحديث العدد</button>
        </div>
      </div>

      <!-- CEFR Level Ordering & Filter Bar -->
      <div class="level-filter-bar">
        <span class="lf-label">${T("ترتيب وتصفية حسب المستوى (من الأسهل للأعمق):", "Sort & Filter by CEFR Level (Beginner → Advanced):")}</span>
        ${["all", "A1", "A2", "B1", "B2", "C1"].map((lvl) => `
          <button type="button" class="lvl-pill lvl-${lvl.toLowerCase()} ${lState.levelFilter === lvl ? "active" : ""}" onclick="QL.setLevelFilter('${lvl}')">
            ${lvl === "all" ? T("كل المستويات (A1→C1)", "All Levels (A1→C1)") : lvl}
          </button>
        `).join("")}
      </div>

      <div class="lounge-split-novels">
        <div class="book-stage-wrap">
          <div class="book-toolbar">
            <div class="bt-group">
              <span class="bt-badge">${meta.flag} ${esc(isAr() ? (ep.eraName || meta.eraLabel) : `${meta.en} Era Edition`)}</span>
              <span class="bt-badge level">${T("مستوى", "Level")} ${esc(active.level)} • ${T("تغطية", "Coverage")} ${active.coverage || 74}%</span>
              ${isLiveVol ? `<span class="bt-badge vol-live">📚 ${T(`مجلد كامل (${totalPages} صفحة)`, `Full Volume (${totalPages} pages)`)}</span>` : volumeLoading ? `<span class="bt-badge">⏳ ${T("جاري فتح المجلد الكامل...", "Opening full volume...")}</span>` : ""}
            </div>
            <div class="bt-group">
              <button type="button" class="mini ${lState.eraThemeMode === "auto" ? "navy" : ""}" onclick="QL.setEraTheme('auto')">🏛️ ${T("حقبة البلد", "Country Era")}</button>
              <button type="button" class="mini ${lState.eraThemeMode === "b3" ? "navy" : ""}" onclick="QL.setEraTheme('b3')">📕 ${T("جلد #B3 القرمزي", "#B3 Leather")}</button>
              <button type="button" class="mini ${lingqColorsOn ? "navy" : ""}" onclick="QL.toggleLingqColors()">🎨 ${T("تلوين LingQ", "LingQ Colors")}</button>
              <button type="button" class="mini ${wordWiseOn ? "navy" : ""}" onclick="QL.toggleWordWise()">💡 Word Wise</button>
              <button type="button" class="mini" onclick="window.QG && QG.openBookPreReadPrep()">🧩 ${T("تحضير الفصل", "Pre-Read Prep")}</button>
              <button type="button" class="mini ${splitNotesOn ? "navy" : ""}" onclick="QL.toggleSplitNotes()">🪟 ${T("شاشة مقسومة", "Split Notes")}</button>
              <button type="button" class="mini ${lState.bionic ? "navy" : ""}" onclick="QL.toggleBionic()">⚡ Bionic</button>
              <button type="button" class="mini ${lState.parallel ? "navy" : ""}" onclick="QL.toggleParallel()">📖 ${T("صفحتان", "2-Page Dual")}</button>
              <button type="button" class="mini ${showCharGuide ? "navy" : ""}" onclick="QL.toggleCharGuide()">👥 ${T("الشخصيات", "Characters")}</button>
              <button type="button" class="mini ${narratorRunning ? "navy" : ""}" onclick="QL.startBookNarrator()">${narratorRunning ? T("⏹️ إيقاف القراءة", "⏹️ Stop Reading") : T("🔊 اقرأ لي", "🔊 Read Aloud")}</button>
              <button type="button" class="mini" onclick="QL.exportQuoteCard()">🖼️ ${T("بطاقة اقتباس", "Quote Card")}</button>
              <button type="button" class="mini ${isFav ? "navy" : ""}" onclick="QL.toggleFavorite('${active.id}')">${isFav ? T("★ محفوظة", "★ Saved") : T("☆ حفظ", "☆ Save")}</button>
            </div>
          </div>

          <div class="paper-tint-row">
            <span>${T("لون الورق:", "Paper Tint:")}</span>
            <button type="button" class="paper-dot ivory ${lState.paper === "ivory" ? "active" : ""}" onclick="QL.setPaper('ivory')" title="Ivory"></button>
            <button type="button" class="paper-dot sepia ${lState.paper === "sepia" ? "active" : ""}" onclick="QL.setPaper('sepia')" title="Sepia"></button>
            <button type="button" class="paper-dot white ${lState.paper === "white" ? "active" : ""}" onclick="QL.setPaper('white')" title="White"></button>
            <button type="button" class="paper-dot night ${lState.paper === "night" ? "active" : ""}" onclick="QL.setPaper('night')" title="Night"></button>
            <span class="bm-pill">🔖 ${T(`صفحة ${pageNum} من ${totalPages}`, `Page ${pageNum} of ${totalPages}`)}</span>
            <button type="button" class="mini navy" onclick="QL.loadFullVolume('${active.id}', '${esc(active.gutenbergId || "")}', '${esc(active.title).replace(/'/g, "\\'")}', '${active.lang}', ${pageNum}, false)">📚 ${T("فتح المجلد الكامل", "Open Full Volume")}</button>
            <button type="button" class="mini" onclick="document.getElementById('loungeBookUploadIn').click()">📥 ${T("استيراد كتابك", "Import Book")}</button>
            <input id="loungeBookUploadIn" type="file" accept=".txt,.md,.html,.htm" style="display:none" onchange="window.QX && QX.importPersonalBookFile(event)" />
          </div>

          ${showCharGuide ? `
            <div class="char-guide-drawer">
              <strong>👥 دليل الشخصيات والأماكن — ${esc(active.arTitle || active.title)}</strong>
              <div class="char-grid">
                <div class="char-chip"><strong>المؤلف: ${esc(active.author)}</strong><span>${esc(active.genre)} • مستوى ${esc(active.level)}</span></div>
                ${chars.map((c) => `<div class="char-chip"><strong>${esc(c.name)}</strong><span>${esc(c.role)}</span></div>`).join("")}
              </div>
            </div>
          ` : ""}

          <!-- TALL VERTICAL HARDCOVER OPEN BOOK -->
          <div class="tall-book-shell ${bookEraClass} paper-${lState.paper} ${lState.parallel ? "spread-two" : "spread-one"}" id="tallBookShell">
            <div class="book-spine-crease"></div>

            <!-- Left Page: Original Language Long-Form Prose -->
            <div class="book-page book-page-orig ltr-text" dir="ltr">
              <div class="page-running-head">
                <span>${esc(active.author)}</span>
                <span class="era-seal">${meta.seal}</span>
                <span>${esc(active.title)}</span>
              </div>
              <h3 class="book-chapter-title">${esc(active.title)}</h3>
              <div class="book-chapter-sub">${isLiveVol ? `Full Volume • Page ${pageNum} of ${totalPages}` : `${esc(active.genre)} • Chapter ${pageNum}`}</div>
              <div class="book-prose-flow ${wordWiseOn ? "wordwise-on" : ""}" id="bookProseOrig">
                ${paragraphsOrig.map((p, idx) => `
                  <p class="book-para ${idx === 0 ? "dropcap-para" : ""}" data-pidx="${idx}" onmouseenter="QL.syncPara(${idx})" onmouseleave="QL.syncPara(-1)">
                    ${makeTappableProse(p, active.lang)}
                  </p>
                `).join("")}
              </div>
              <div class="page-folio-num">— ${pageNum * 2 - 1} —</div>
            </div>

            <!-- Right Page: Dual Arabic + English Literary Translation -->
            ${lState.parallel ? `
            <div class="book-page book-page-trans">
              <div class="page-running-head">
                <span>الترجمة الأدبية المزدوجة</span>
                <span>❦</span>
                <span>Dual Translation</span>
              </div>
              <h3 class="book-chapter-title" dir="rtl">${esc(active.arTitle || active.title)}</h3>
              <div class="book-trans-ar" dir="rtl">
                ${arParas.map((p, idx) => `<p class="book-para-ar" data-pidx="${idx}">${esc(p)}</p>`).join("")}
              </div>
              <div class="book-ornament-divider">— ❦ —</div>
              <div class="book-trans-en ltr-text" dir="ltr">
                ${enParas.map((p, idx) => `<p class="book-para-en" data-pidx="${idx}">${esc(p)}</p>`).join("")}
              </div>
              <div class="page-folio-num">— ${pageNum * 2} —</div>
            </div>
            ` : ""}
          </div>

          <div class="book-pager">
            <button type="button" onclick="QL.turnBookPage(-1)">‹ الصفحة السابقة</button>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="book-pager-info">انتقل إلى صفحة:</span>
              <input id="jumpPageIn" type="number" min="1" max="${totalPages}" value="${pageNum}" class="input-field" style="width:74px;padding:4px 8px;" onkeydown="if(event.key==='Enter') QL.jumpBookPage(this.value)" />
              <button type="button" class="mini" onclick="QL.jumpBookPage(document.getElementById('jumpPageIn').value)">انتقال</button>
            </div>
            <button type="button" class="navy" onclick="QL.turnBookPage(1)">الصفحة التالية ›</button>
          </div>
          ${splitNotesOn ? `
            <div class="sc-card" style="max-width:840px;margin:12px auto 0;">
              <h4>🪟 ${T("دفتر الملاحظات المقسوم أثناء القراءة", "Split-Screen Reading Notebook")}</h4>
              <textarea class="input-field" rows="3" placeholder="${T("دوّن ملاحظاتك واقتباساتك من هذه الصفحة مباشرة...", "Write your reading notes right below the open book...")}" oninput="window.QW && QW.saveSticky(this.value)"></textarea>
            </div>
          ` : ""}
        </div>

        <!-- Side Shelf: Sorted cleanly A1 → C1 -->
        <aside class="lounge-shelf">
          <div class="shelf-head">
            <strong>مكتبة ${meta.flag} ${meta.name} (${list.length} رواية)</strong>
            <span class="shelf-hint">مرتّبة من A1 إلى C1 • 50 كلاسيكية + 50 من الروائع المعاصرة</span>
          </div>
          <div class="shelf-list">
            ${list.map((n) => {
              const lvl = effectiveLevel(n, langNovels);
              return `
              <button type="button" class="shelf-item ${n.id === active.id ? "active" : ""}" onclick="QL.selectNovel('${n.id}')">
                <div class="si-top">
                  <span class="si-era ${n.era}">${n.era === "classic" ? "كلاسيك" : "روائع معاصرة"}</span>
                  <span class="si-lvl lvl-badge-${lvl.toLowerCase()}">${esc(lvl)}</span>
                </div>
                <div class="si-title ltr-text">${esc(n.title)}</div>
                <div class="si-ar">${esc(n.arTitle || "")} — ${esc(n.author)}</div>
              </button>
            `;
            }).join("")}
          </div>
        </aside>
      </div>
    `;

    attachBookSwipe();
  }

  function attachBookSwipe() {
    const el = document.getElementById("tallBookShell");
    if (!el) return;
    let startX = 0;
    el.ontouchstart = (e) => { startX = e.touches[0].clientX; };
    el.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 55) QL.turnBookPage(dx < 0 ? 1 : -1);
    };
  }

  // ===================== 2. FULL-LENGTH SONGS + WORD-BY-WORD COLORED KARAOKE + GLOBAL SEARCH =====================
  function renderSongsView() {
    const body = document.getElementById("loungeBodyHost");
    if (!body) return;
    const data = lib();
    const q = (lState.search || "").trim().toLowerCase();
    const list = (data.songs || []).filter((s) => {
      if (s.lang !== lState.lang) return false;
      if (lState.era !== "all" && s.era !== lState.era) return false;
      if (lState.mood !== "all" && s.mood !== lState.mood) return false;
      if (q && !(s.title.toLowerCase().includes(q) || (s.artist || "").toLowerCase().includes(q))) return false;
      return true;
    });

    let active = customDynamicSongs[lState.activeSongId]
      || (data.songs || []).find((s) => s.id === lState.activeSongId)
      || list[0]
      || (data.songs || [])[0];
    if (active && active.id !== lState.activeSongId) {
      lState.activeSongId = active.id;
      saveLoungeState();
    }

    const meta = LANG_META[active.lang] || LANG_META.fr;
    const shelfMeta = LANG_META[lState.lang] || LANG_META.fr;
    const isLoadedFull = Boolean(activeSongFull && activeSongFull.songId === active.id);
    const twins = (data.songs || []).filter((s) => s.lang !== active.lang && s.mood === active.mood).slice(0, 4);
    const isFav = Boolean(lState.favorites[active.id]);

    // Build displayed lyrics lines (FULL synced lyrics from LRCLIB if loaded, else built-in lines)
    const syncedLines = isLoadedFull && activeSongFull.syncedLines && activeSongFull.syncedLines.length
      ? activeSongFull.syncedLines
      : (active.lines || []).map((ln, idx) => ({
          time: idx * 5,
          text: ln[0],
          syll: ln[1] || "",
          ar: ln[2] || "",
          en: ln[3] || "",
          words: splitLyricWords(ln[0], active.lang)
        }));

    // Auto-resolve full song data (YouTube full track + LRCLIB full synced lyrics + Apple Music art) if not loaded yet
    if (!isLoadedFull && !activeSongLoading) {
      setTimeout(() => QL.loadFullSongData(active, false), 80);
    }

    const links = (isLoadedFull && activeSongFull.links) || {};
    const durLabel = isLoadedFull && activeSongFull.duration ? formatMMSS(activeSongFull.duration) : "أغنية كاملة";

    body.innerHTML = `
      <!-- GLOBAL LIVE SONG SEARCH -->
      <div class="global-song-search-card">
        <div class="gss-row">
          <div class="gss-label">🌍 ${T("ابحث عن أي أغنية في العالم (حتى لو غير موجودة في القائمة — مدعوم بـ YouTube Music و Apple Music و Spotify/LRCLIB):", "Search ANY song in the world (even outside the library — powered by YouTube Music, Apple Music & Spotify/LRCLIB):")}</div>
          <div class="gss-inputs">
            <input id="globalSongSearchIn" class="input-field" style="flex:1;min-width:240px;" value="${esc(globalSongQuery)}" placeholder="${T("اكتب اسم أي أغنية أو فنان بأي لغة (مثلاً: Stromae Papaoutai، Måneskin، Jay Chou، Zivert)...", "Type any song or artist in any language (e.g. Stromae Papaoutai, Måneskin, Jay Chou, Zivert)...")}" onkeydown="if(event.key==='Enter') QL.searchGlobalSongs()" />
            <button type="button" class="navy" onclick="QL.searchGlobalSongs()">🔍 ${T("بحث عالمي مباشر", "Global Live Search")}</button>
            ${globalSongResults.length ? `<button type="button" class="mini" onclick="QL.clearGlobalSearch()">${T("إخفاء النتائج", "Hide Results")}</button>` : ""}
          </div>
        </div>
        ${globalSongSearching ? `<div class="subtitle" style="margin-top:8px;">⏳ جاري البحث في قواعد بيانات Apple Music و LRCLIB...</div>` : ""}
        ${globalSongResults.length ? `
          <div class="gss-results">
            ${globalSongResults.map((r, idx) => `
              <button type="button" class="gss-item" onclick="QL.openGlobalSongResult(${idx})">
                <div class="gss-art">${r.artworkUrl ? `<img src="${esc(r.artworkUrl)}" alt=""/>` : "🎵"}</div>
                <div class="gss-info">
                  <strong class="ltr-text">${esc(r.title)}</strong>
                  <span>${esc(r.artist)} ${r.durationSec ? `• ${formatMMSS(r.durationSec)}` : ""}</span>
                  <small>${esc(r.source || "Live")}</small>
                </div>
                <span class="mini navy">▶ تشغيل كاملة</span>
              </button>
            `).join("")}
          </div>
        ` : ""}
      </div>

      <!-- Mood Filter Bar + Smart 5-Lang Radio -->
      <div class="mood-bar">
        <div class="mood-pills">
          ${MOODS.map((m) => `
            <button type="button" class="mini ${lState.mood === m.id ? "navy" : ""}" onclick="QL.setMood('${m.id}')">${m.icon} ${m.label}</button>
          `).join("")}
        </div>
        <button type="button" class="mini ${radioActive ? "navy" : ""}" onclick="QL.toggleSmartRadio()">📻 راديو اللغات الخمس الذكي: ${radioActive ? "يعمل" : "تشغيل"}</button>
      </div>

      <div class="lounge-split-songs">
        <!-- #P19 GLOWING EMERALD FULL-SONG & WORD-BY-WORD KARAOKE CARD -->
        <div class="p19-stage">
          <div class="p19-card">
            <div class="p19-header">
              <div class="p19-art" id="p19Artwork">
                ${isLoadedFull && activeSongFull.artworkUrl ? `<img src="${esc(activeSongFull.artworkUrl)}" alt="${esc(active.title)}"/>` : meta.flag}
              </div>
              <div class="p19-info">
                <div class="p19-kicker">${meta.flag} ${meta.name} • ${active.era === "classic" ? "كلاسيك خالد" : "من الروائع المعاصرة"} • ${esc(active.year || "")} • ${durLabel}</div>
                <h3 class="p19-title ltr-text">${esc(active.title)}</h3>
                <div class="p19-artist">${esc(active.artist)} ${isLoadedFull && activeSongFull.collectionName ? `• ${esc(activeSongFull.collectionName)}` : ""}</div>
                <div class="p19-platforms">
                  ${links.youtubeMusic ? `<a href="${esc(links.youtubeMusic)}" target="_blank" rel="noopener" class="plat-pill yt">YouTube Music ↗</a>` : ""}
                  ${links.appleMusic ? `<a href="${esc(links.appleMusic)}" target="_blank" rel="noopener" class="plat-pill am">Apple Music ↗</a>` : ""}
                  ${links.spotify ? `<a href="${esc(links.spotify)}" target="_blank" rel="noopener" class="plat-pill sp">Spotify ↗</a>` : ""}
                </div>
              </div>
              <div class="p19-head-btns">
                <button type="button" class="p19-btn gold" onclick="QL.playFullSong('${active.id}')">▶ ${T("تشغيل الأغنية كاملة", "Play Full Song")}</button>
                <button type="button" class="p19-btn" onclick="QL.toggleVideoPanel()">${showVideoPanel ? T("🎬 إخفاء الفيديو", "🎬 Hide Video") : T("🎬 إظهار الفيديو", "🎬 Show Video")}</button>
                ${activeYtIds.length > 1 ? `<button type="button" class="p19-btn" onclick="QL.switchVideoSource()">↻ ${T("نسخة أخرى", "Alt Source")}</button>` : ""}
                <button type="button" class="p19-btn" onclick="QL.replayChorus('${active.id}')">🔁 ${T("الكورس", "Chorus")}</button>
                <button type="button" class="p19-btn" onclick="QL.rewindFiveSecs()" title="S03 أعد آخر 5 ثوانٍ">⏪ -5ث</button>
                <button type="button" class="p19-btn ${lyricsGameOn ? "gold" : ""}" onclick="QL.toggleLyricsGame()" title="S05 لعبة LyricsTraining">🎮 ${lyricsGameOn ? "إغلاق لعبة الفراغات" : "لعبة املأ الفراغ"}</button>
                <button type="button" class="p19-btn" onclick="QL.exportSongPosterCard()">🖼️ ${T("بوستر كلمات", "Lyric Poster")}</button>
                <button type="button" class="p19-btn" onclick="QL.toggleFavorite('${active.id}')">${isFav ? "★" : "☆"}</button>
              </div>
            </div>

            <!-- Real Verified Full YouTube Video / Audio Engine (NEVER 'video unavailable'!) -->
            <div class="p19-yt-wrap ${showVideoPanel ? "" : "audio-only-hidden"}" id="ytFullPlayerSlot">
              ${activeSongLoading ? `<div class="p19-loading-vid">⏳ جاري تجهيز الأغنية الكاملة وكلماتها المتزامنة...</div>` : `<div class="p19-loading-vid">اضغط «▶ تشغيل الأغنية كاملة» لتشغيل الأغنية الكاملة مع تلوين الكلمات لحظة بلحظة</div>`}
            </div>

            <!-- Full-Length Synced Word-by-Word Colored Karaoke Lyrics -->
            <div class="p19-lyrics-bar">
              <span>🎤 ${T("الكلمات الكاملة المتزامنة (تتلوّن كل كلمة بالذهبي عند نطقها — اضغط أي سطر للقفز إليه فوراً)", "Full Synced Lyrics (each word glows gold as sung — click any line to jump)")}</span>
              <span class="p19-sync-count">${syncedLines.length} ${T("سطر", "lines")}</span>
            </div>
            <div class="p19-lyrics-list" id="p19LyricsList">
              ${syncedLines.map((ln, idx) => `
                <div class="p19-line ${idx === activeSongLineIdx ? "active" : ""}" data-lidx="${idx}" onclick="QL.jumpToLyricLine(${idx})">
                  <div class="p19-line-top">
                    <span class="p19-ts ltr-text">${formatMMSS(ln.time)}</span>
                    <div class="p19-orig ltr-text">
                      ${(ln.words || splitLyricWords(ln.text, active.lang)).map((w, wi) => {
                        if (lyricsGameOn && wi > 0 && wi % 4 === 2 && w.length >= 3) {
                          const clean = w.replace(/[.,!?;:"'()]/g, "");
                          return `<input type="text" class="input-field" style="width:${Math.max(58, clean.length * 10)}px;padding:2px 6px;font-size:0.82rem;display:inline-block;" placeholder="___" onclick="event.stopPropagation()" oninput="QL.checkLyricGap(this,'${esc(clean).replace(/'/g, "\\'")}')" />`;
                        }
                        return `<span class="kw" data-wi="${wi}">${esc(w)}</span>`;
                      }).join(" ")}
                    </div>
                  </div>
                  ${ln.syll ? `<div class="p19-syll ltr-text">${esc(ln.syll)}</div>` : ""}
                  <div class="p19-trans-row">
                    <span class="p19-ar">${esc(ln.ar || "")}</span>
                    <span class="p19-en ltr-text">${esc(ln.en || "")}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Rich Cultural Companion Cards (NO quizzes!) -->
          <div class="song-companions-grid">
            <div class="sc-card">
              <h4>📜 قصة الأغنية وسياقها الثقافي</h4>
              <p>${esc(active.story || `عمل موسيقي بارز من روائع ${meta.name} للفنان ${active.artist}، يعكس إيقاع اللغة الأصيل ومشاعرها اليومية.`)}</p>
              <div class="sc-slang">
                <strong>💬 التعابير العامية والإيقاع الصوتي:</strong>
                <span>${esc(active.slang || "اضغط أي سطر للقفز مباشرة إلى تلك اللحظة في الأغنية الكاملة وملاحظة ربط الكلمات.")}</span>
              </div>
            </div>

            <div class="sc-card">
              <h4>✨ 5 جمل ذهبية للاستخدام اليومي</h4>
              <div class="golden-list">
                ${syncedLines.slice(0, 5).map((ln) => `
                  <div class="golden-row">
                    <div>
                      <strong class="ltr-text">${esc(ln.text)}</strong>
                      <span>${esc(ln.ar || ln.en || "")}</span>
                    </div>
                    <div style="display:flex;gap:4px;">
                      <button type="button" class="mini" onclick="QL.speakPhrase('${esc(ln.text).replace(/'/g, "\\'")}', '${active.lang}')">🔊</button>
                      <button type="button" class="mini" title="${T("اسمعها من أهل الشارع (Memrise)", "Hear Locals Say It")}" onclick="window.openYouglishModal && window.openYouglishModal('${active.lang}', '${esc(ln.text.split(" ").slice(0, 3).join(" ")).replace(/'/g, "\\'")}')">🎥</button>
                      <button type="button" class="mini navy" onclick="QL.saveToSrs('${active.lang}', '${esc(ln.text).replace(/'/g, "\\'")}', '', '${esc(ln.ar || ln.en || ln.text).replace(/'/g, "\\'")}')">+ SRS</button>
                      ${window.Q36 ? `<button type="button" class="mini" title="S08 حفظ كجملة ذهبية Readwise" onclick="Q36.saveGoldenSentence('${active.lang}','${esc(ln.text).replace(/'/g, "\\'")}','${esc(active.title).replace(/'/g, "\\'")}')">✨</button>` : ""}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="sc-card" style="margin-top:12px;">
            <h4>🌐 توأم الأغنية في اللغات الأخرى</h4>
            <div class="twins-row">
              ${twins.map((tw) => {
                const tm = LANG_META[tw.lang];
                return `
                  <button type="button" class="twin-chip" onclick="QL.jumpToSong('${tw.lang}', '${tw.id}')">
                    <span>${tm.flag} ${esc(tw.title)}</span>
                    <small>${esc(tw.artist)}</small>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <!-- Side Shelf: 100 Songs per Language -->
        <aside class="lounge-shelf">
          <div class="shelf-head">
            <strong>${T(`مكتبة أغاني ${shelfMeta.flag} ${shelfMeta.name}`, `${shelfMeta.flag} ${shelfMeta.en} Songs`)} (${list.length})</strong>
            <span class="shelf-hint">${T("50 كلاسيكية + 50 من الروائع المعاصرة", "50 Classics + 50 Contemporary Gems")}</span>
          </div>
          <div class="shelf-list">
            ${list.map((s) => `
              <button type="button" class="shelf-item ${s.id === active.id ? "active" : ""}" onclick="QL.selectSong('${s.id}')">
                <div class="si-top">
                  <span class="si-era ${s.era}">${s.era === "classic" ? "كلاسيك" : "روائع معاصرة"}</span>
                  <span class="si-lvl">${esc(s.year)}</span>
                </div>
                <div class="si-title ltr-text">${esc(s.title)}</div>
                <div class="si-ar">${esc(s.artist)}</div>
              </button>
            `).join("")}
          </div>
        </aside>
      </div>
    `;

    // If full song already resolved & has YouTube ID, mount the video player cleanly!
    if (isLoadedFull && activeSongFull.youtubeId && !ytPlayer) {
      mountYouTubePlayer(activeSongFull.youtubeId, false);
    }
  }

  // ===================== 3. COMICS & 4. PLAYLISTS =====================
  function renderComicsView() {
    const body = document.getElementById("loungeBodyHost");
    if (!body) return;
    const comics = lib().comics || [];
    const active = comics[lState.activeComicIdx] || comics[0];
    if (!active) return;
    const meta = LANG_META[active.lang] || LANG_META.it;

    body.innerHTML = `
      <div class="comics-nav">
        ${comics.map((c, idx) => `
          <button type="button" class="mini ${idx === lState.activeComicIdx ? "navy" : ""}" onclick="QL.selectComic(${idx})">
            ${LANG_META[c.lang].flag} ${esc(c.title)}
          </button>
        `).join("")}
      </div>
      <div class="comic-stage">
        <div class="comic-head">
          <h3>${meta.flag} ${esc(active.title)}</h3>
          <span>اضغط أي فقاعة حوار لسماعها فوراً بالنطق الأصلي</span>
        </div>
        <div class="comic-panels">
          ${(active.panels || []).map((p, idx) => `
            <div class="comic-panel" onclick="QL.speakPhrase('${esc(p.speech).replace(/'/g, "\\'")}', '${active.lang}')">
              <div class="cp-num">المشهد ${idx + 1}</div>
              <div class="cp-scene">${esc(p.scene)}</div>
              <div class="cp-bubble ltr-text">💬 ${esc(p.speech)}</div>
              <div class="cp-ar">${esc(p.ar)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderPlaylistsView() {
    const body = document.getElementById("loungeBodyHost");
    if (!body) return;
    const data = lib();
    const favIds = Object.keys(lState.favorites).filter((k) => lState.favorites[k]);
    const favNovels = (data.novels || []).filter((n) => favIds.includes(n.id));
    const favSongs = (data.songs || []).filter((s) => favIds.includes(s.id));

    body.innerHTML = `
      <div class="sc-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">⭐ قوائم التشغيل والمكتبة المخصّصة</h3>
            <p class="subtitle">أنشئ قوائمك الخاصة من رواياتك وأغانيك المفضلة للوصول السريع.</p>
          </div>
          <div style="display:flex;gap:8px;">
            <input id="newPlaylistName" class="input-field" placeholder="اسم قائمة جديدة..." style="min-width:210px;" />
            <button type="button" class="navy" onclick="QL.createPlaylist()">+ إنشاء قائمة</button>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
          ${lState.playlists.map((pl) => `<span class="bt-badge">📁 ${esc(pl.name)} (${pl.items.length})</span>`).join("")}
        </div>
        <div class="song-companions-grid">
          <div class="sc-card">
            <h4>📖 رواياتي المحفوظة (${favNovels.length})</h4>
            ${favNovels.length ? favNovels.map((n) => `
              <div class="golden-row">
                <div><strong>${LANG_META[n.lang].flag} ${esc(n.title)}</strong><span>${esc(n.arTitle || n.author)}</span></div>
                <button type="button" class="mini navy" onclick="QL.jumpToNovel('${n.lang}', '${n.id}')">قراءة</button>
              </div>
            `).join("") : `<p class="subtitle">اضغط زر «☆ حفظ» داخل أي رواية لإضافتها هنا.</p>`}
          </div>
          <div class="sc-card">
            <h4>🎵 أغانيّ المحفوظة (${favSongs.length})</h4>
            ${favSongs.length ? favSongs.map((s) => `
              <div class="golden-row">
                <div><strong>${LANG_META[s.lang].flag} ${esc(s.title)}</strong><span>${esc(s.artist)}</span></div>
                <button type="button" class="mini navy" onclick="QL.jumpToSong('${s.lang}', '${s.id}')">استماع</button>
              </div>
            `).join("") : `<p class="subtitle">اضغط نجمة «☆» بجانب أي أغنية لإضافتها هنا.</p>`}
          </div>
        </div>
      </div>
    `;
  }

  // ===================== PUBLIC CONTROLLER (window.QL) =====================
  const QL = {
    init(b) {
      bridge = b;
      renderCapsule();
    },
    renderLounge,
    renderCapsule,
    getStats() {
      return {
        pagesRead: lState.pagesRead || 0,
        listeningSecs: lState.listeningSecs || 0,
        favoritesCount: Object.keys(lState.favorites).filter((k) => lState.favorites[k]).length,
        bookmarksCount: Object.keys(lState.bookmarks).length
      };
    },
    notifyAudio(info) {
      if (!info) return;
      updateCapsule({
        title: info.title || currentTrack.title,
        subtitle: info.subtitle || currentTrack.subtitle,
        lang: info.lang || currentTrack.lang,
        isPlaying: Boolean(info.isPlaying)
      });
    },
    setSubtab(st) { lState.subtab = st; saveLoungeState(); renderLounge(); },
    setLang(l) {
      lState.lang = l;
      activeVolumePage = null;
      activeSongFull = null;
      destroyYouTubePlayer();
      const firstNovel = (lib().novels || []).find((n) => n.lang === l);
      const firstSong = (lib().songs || []).find((s) => s.lang === l);
      if (firstNovel) lState.activeNovelId = firstNovel.id;
      if (firstSong) lState.activeSongId = firstSong.id;
      saveLoungeState();
      renderLounge();
    },
    setEra(e) { lState.era = e; saveLoungeState(); renderLounge(); },
    setLevelFilter(lvl) { lState.levelFilter = lvl; saveLoungeState(); renderNovelsView(); },
    setMood(m) { lState.mood = m; saveLoungeState(); renderSongsView(); },
    setSearch(q) { lState.search = q; if (lState.subtab === "novels") renderNovelsView(); else if (lState.subtab === "songs") renderSongsView(); },
    setPaper(p) { lState.paper = p; saveLoungeState(); renderNovelsView(); },
    setEraTheme(m) {
      lState.eraThemeMode = m;
      saveLoungeState();
      renderNovelsView();
      toast(m === "b3" ? "📕 تم تطبيق جلد عصر النهضة القرمزي الفاخر (#B3)" : "🏛️ تم تطبيق طابع الحقبة التاريخية الخاصة بهذه الدولة", "ok");
    },
    toggleBionic() { lState.bionic = !lState.bionic; saveLoungeState(); renderNovelsView(); },
    toggleLingqColors() { lingqColorsOn = !lingqColorsOn; renderNovelsView(); },
    toggleWordWise() { wordWiseOn = !wordWiseOn; renderNovelsView(); toast(wordWiseOn ? "💡 Kindle Word Wise مفعّل!" : "تم إيقاف Word Wise", "info"); },
    toggleSplitNotes() { splitNotesOn = !splitNotesOn; renderNovelsView(); },
    syncPara(idx) {
      document.querySelectorAll(".book-para, .book-para-ar, .book-para-en").forEach((el) => {
        el.classList.toggle("beelingu-sync", idx >= 0 && Number(el.dataset.pidx) === idx);
      });
    },
    exportSongPosterCard() {
      const song = customDynamicSongs[lState.activeSongId] || (lib().songs || []).find((s) => s.id === lState.activeSongId);
      const lines = (activeSongFull && activeSongFull.syncedLines && activeSongFull.syncedLines.length)
        ? activeSongFull.syncedLines.slice(0, 4)
        : (song && song.lines ? song.lines.slice(0, 4).map((x) => ({ text: x[0], ar: x[2] })) : []);
      const c = document.createElement("canvas");
      c.width = 1080; c.height = 1080;
      const ctx = c.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 1080, 1080);
      g.addColorStop(0, "#0b3025"); g.addColorStop(1, "#14213d");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1080);
      ctx.strokeStyle = "#d9b36c"; ctx.lineWidth = 5; ctx.strokeRect(48, 48, 984, 984);
      ctx.fillStyle = "#f3dc9d"; ctx.font = "bold 30px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText(song ? `${song.title} — ${song.artist}` : "Quinque Lyrics", 540, 140);
      let y = 300;
      lines.forEach((ln) => {
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 38px Georgia, serif";
        ctx.fillText(String(ln.text || "").slice(0, 42), 540, y);
        ctx.fillStyle = "#c9e8d9"; ctx.font = "28px -apple-system, sans-serif";
        ctx.fillText(String(ln.ar || "").slice(0, 48), 540, y + 48);
        y += 145;
      });
      ctx.fillStyle = "#d9b36c"; ctx.font = "bold 24px Georgia, serif";
      ctx.fillText("QUINQUE LINGUAE • CULTURAL LOUNGE", 540, 975);
      const a = document.createElement("a");
      a.download = `quinque-lyrics-poster.png`;
      a.href = c.toDataURL("image/png");
      a.click();
      toast("🖼️ تم تصدير بطاقة كلمات الأغنية (Spotify Poster PNG)!", "ok");
    },
    setWordMastery(lang, word, status) {
      if (window.QX && window.QX.setWordStatus) window.QX.setWordStatus(lang, word, status);
      renderNovelsView();
      toast(status === "known" ? T(`🟢 تم تعليم «${word}» كمتقنة!`, `🟢 Marked "${word}" as Known!`) : status === "learn" ? T(`🟡 أُضيفت «${word}» لقيد التعلم`, `🟡 Marked "${word}" as Learning`) : T(`🔵 أُعيدت «${word}» كجديدة`, `🔵 Marked "${word}" as New`), "ok");
    },
    openCustomVolume(book, pageNum) {
      if (!book || !book.pages || !book.pages.length) return;
      lState.lang = book.lang || lState.lang;
      lState.subtab = "novels";
      const pg = book.pages[Math.min(book.pages.length - 1, Math.max(0, (pageNum || 1) - 1))];
      activeVolumePage = {
        novelId: lState.activeNovelId,
        gutenbergId: "",
        page: pageNum || 1,
        totalPages: book.pages.length,
        paragraphs: pg.orig || [],
        arParagraphs: pg.ar || [],
        enParagraphs: pg.en || []
      };
      if (window.switchView) window.switchView("lounge");
      else renderLounge();
    },
    toggleParallel() { lState.parallel = !lState.parallel; saveLoungeState(); renderNovelsView(); },
    toggleCharGuide() { showCharGuide = !showCharGuide; renderNovelsView(); },
    selectComic(idx) { lState.activeComicIdx = idx; saveLoungeState(); renderComicsView(); },
    selectNovel(id) {
      lState.activeNovelId = id;
      activeVolumePage = null;
      narratorRunning = false;
      saveLoungeState();
      renderNovelsView();
    },
    jumpToNovel(lang, id) {
      lState.lang = lang;
      lState.subtab = "novels";
      lState.activeNovelId = id;
      activeVolumePage = null;
      saveLoungeState();
      if (window.switchView) window.switchView("lounge");
      else renderLounge();
    },
    selectSong(id) {
      lState.activeSongId = id;
      activeSongFull = null;
      activeSongLineIdx = -1;
      activeWordIdx = -1;
      destroyYouTubePlayer();
      saveLoungeState();
      renderSongsView();
    },
    jumpToSong(lang, id) {
      lState.lang = lang;
      lState.subtab = "songs";
      lState.activeSongId = id;
      activeSongFull = null;
      destroyYouTubePlayer();
      saveLoungeState();
      if (window.switchView) window.switchView("lounge");
      else renderLounge();
    },
    toggleFavorite(id) {
      lState.favorites[id] = !lState.favorites[id];
      saveLoungeState();
      toast(lState.favorites[id] ? "★ تمت الإضافة إلى المفضلة" : "أُزيلت من المفضلة", "ok");
      renderLounge();
    },
    createPlaylist() {
      const inp = document.getElementById("newPlaylistName");
      const name = inp ? inp.value.trim() : "";
      if (!name) return toast("أدخل اسماً للقائمة أولاً.", "warn");
      lState.playlists.push({ id: `pl-${Date.now()}`, name, items: [] });
      saveLoungeState();
      toast(`تم إنشاء قائمة «${name}»!`, "ok");
      renderPlaylistsView();
    },

    // FULL VOLUME PAGE TURNING & JUMPING
    turnBookPage(delta) {
      const id = lState.activeNovelId;
      const cur = (lState.bookmarks[id] && lState.bookmarks[id].page) || 1;
      const next = Math.max(1, cur + delta);
      QL.jumpBookPage(next);
    },
    jumpBookPage(pageVal) {
      const id = lState.activeNovelId;
      const novel = (lib().novels || []).find((n) => n.id === id);
      const maxPages = (activeVolumePage && activeVolumePage.novelId === id)
        ? activeVolumePage.totalPages
        : (novel ? getBuiltInPagesForNovel(novel).length : 2);
      const next = Math.min(maxPages, Math.max(1, parseInt(pageVal, 10) || 1));
      lState.bookmarks[id] = { page: next, updatedAt: Date.now() };
      lState.pagesRead += 1;
      saveLoungeState();
      const shell = document.getElementById("tallBookShell");
      if (shell) {
        shell.classList.add("flipping");
        setTimeout(() => shell.classList.remove("flipping"), 340);
      }
      if (activeVolumePage && activeVolumePage.novelId === id && novel) {
        QL.loadFullVolume(id, activeVolumePage.gutenbergId || novel.gutenbergId || "", novel.title, novel.lang, next, false);
      } else {
        renderNovelsView();
      }
    },
    async loadFullVolume(novelId, gutenbergId, title, lang, page, silent = false) {
      const key = `${novelId}:${page}`;
      if (gutenbergCache[key]) {
        activeVolumePage = gutenbergCache[key];
        renderNovelsView();
        return;
      }
      volumeLoading = true;
      if (!silent) toast("📚 جاري فتح المجلد الكامل وترجمة الصفحة...", "info");
      try {
        const qs = new URLSearchParams({ page: String(page || 1), lang: lang || "de", title: title || "" });
        if (gutenbergId) qs.set("gutenberg_id", gutenbergId);
        const res = await fetch(`/api/novel?${qs.toString()}`);
        const json = await res.json();
        volumeLoading = false;
        if (!res.ok || !json.ok || !json.paragraphs || !json.paragraphs.length) {
          gutenbergCache[`miss_${novelId}`] = true;
          if (!silent) toast("يتم عرض المجلد المدمج لهذه الرواية.", "info");
          renderNovelsView();
          return;
        }
        const entry = Object.assign({ novelId }, json);
        gutenbergCache[key] = entry;
        activeVolumePage = entry;
        lState.bookmarks[novelId] = { page: json.page || page, updatedAt: Date.now() };
        saveLoungeState();
        renderNovelsView();
        if (!silent) toast(`✅ تم فتح المجلد الكامل (${json.totalPages} صفحة متاحة مع الترجمة المزدوجة)!`, "ok");
      } catch (e) {
        volumeLoading = false;
        gutenbergCache[`miss_${novelId}`] = true;
        renderNovelsView();
      }
    },

    // BOOK SYNCED NARRATOR
    startBookNarrator() {
      const paras = Array.from(document.querySelectorAll("#bookProseOrig .book-para"));
      if (!paras.length) return toast("لا يوجد نص للقراءة في هذه الصفحة.", "warn");
      if (narratorRunning) {
        narratorRunning = false;
        if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech();
        paras.forEach((p) => p.classList.remove("narrating"));
        updateCapsule({ isPlaying: false });
        renderNovelsView();
        return;
      }
      narratorRunning = true;
      const novel = (lib().novels || []).find((n) => n.id === lState.activeNovelId);
      const langId = novel ? novel.lang : lState.lang;
      const dCode = (lState.dialect && lState.dialect[langId]) || LANG_META[langId].code;
      let idx = 0;
      const step = () => {
        if (!narratorRunning || idx >= paras.length) {
          narratorRunning = false;
          paras.forEach((p) => p.classList.remove("narrating"));
          updateCapsule({ isPlaying: false });
          return;
        }
        paras.forEach((p, i) => p.classList.toggle("narrating", i === idx));
        try { paras[idx].scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
        const txt = paras[idx].innerText.trim().slice(0, 460);
        updateCapsule({
          kind: "novel",
          title: novel ? novel.title : "راوي الكتاب",
          subtitle: `الراوي الصوتي • فقرة ${idx + 1}/${paras.length}`,
          lang: langId,
          isPlaying: true,
          progress: (idx + 1) / paras.length
        });
        idx++;
        if (window.QuinqueAudio) {
          window.QuinqueAudio.speak(txt, dCode, playbackSpeed, { onEnd: () => setTimeout(step, 350) });
        }
      };
      step();
    },

    // TAP WORD POPOVER (Includes LingQ 4-Color Status + Memrise 'Hear Locals Say It'!)
    tapWord(el) {
      const word = el.dataset.w || "";
      const lang = el.dataset.l || lState.lang;
      if (!word) return;
      speakWithDialect(word, lang);
      const pop = document.getElementById("loungeWordPopover");
      if (!pop) return;
      const curSt = (window.QX && window.QX.getWordStatus) ? window.QX.getWordStatus(lang, word) : "new";
      const safeW = esc(word).replace(/'/g, "\\'");
      pop.classList.remove("hidden");
      pop.innerHTML = `
        <div class="lwp-top">
          <strong class="ltr-text">${esc(word)}</strong>
          <button type="button" class="mini" onclick="document.getElementById('loungeWordPopover').classList.add('hidden')">✕</button>
        </div>
        <div class="lwp-sub" id="lwpLookupStatus">${T("جاري جلب المعنى والمقاطع...", "Looking up meaning & syllables...")}</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="mini ${curSt === "new" ? "navy" : ""}" onclick="QL.setWordMastery('${lang}', '${safeW}', 'new')">🔵 ${T("جديدة", "New")}</button>
          <button type="button" class="mini ${curSt === "learn" ? "navy" : ""}" onclick="QL.setWordMastery('${lang}', '${safeW}', 'learn')">🟡 ${T("قيد التعلم", "Learning")}</button>
          <button type="button" class="mini ${curSt === "known" ? "navy" : ""}" onclick="QL.setWordMastery('${lang}', '${safeW}', 'known')">🟢 ${T("متقنة ✓", "Known ✓")}</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="mini" onclick="QL.speakPhrase('${safeW}', '${lang}', 0.72)">🐢 ${T("بطيء", "Slow")}</button>
          <button type="button" class="mini" onclick="window.openYouglishModal && window.openYouglishModal('${lang}', '${safeW}')">🎥 ${T("أهل الشارع", "Locals")}</button>
          <button type="button" class="mini navy" onclick="QL.saveToSrs('${lang}', '${safeW}', '', document.getElementById('lwpLookupStatus').innerText)">+ SRS</button>
        </div>
      `;
      fetch(`/api/lookup?word=${encodeURIComponent(word)}&lang=${encodeURIComponent(lang)}`)
        .then((r) => r.json())
        .then((j) => {
          const st = document.getElementById("lwpLookupStatus");
          if (!st) return;
          if (j && j.ok) {
            const ar = j.arabicMeaning || "";
            const en = j.englishMeaning || "";
            const syl = Array.isArray(j.syllables) && j.syllables.length ? j.syllables.join("·") : "";
            const phon = j.pinyin || j.ipa || "";
            st.innerHTML = `${ar ? `<div><strong>🇸🇦 ${esc(ar)}</strong></div>` : ""}${en ? `<div class="ltr-text">🇬🇧 ${esc(en)}</div>` : ""}${syl || phon ? `<div class="ltr-text" style="opacity:.82;">${syl ? `المقاطع: ${esc(syl)}` : ""}${syl && phon ? " • " : ""}${phon ? esc(phon) : ""}</div>` : ""}` || "تم النطق الصوتي الفوري!";
          } else {
            st.textContent = "تم النطق الصوتي — اضغط حفظ لإضافتها لبنك مفرداتك.";
          }
        })
        .catch(() => {
          const st = document.getElementById("lwpLookupStatus");
          if (st) st.textContent = "تم النطق الصوتي الفوري.";
        });
    },

    // ===================== FULL-SONG + FULL-LYRICS + GLOBAL SEARCH =====================
    async searchGlobalSongs() {
      const inp = document.getElementById("globalSongSearchIn");
      globalSongQuery = inp ? inp.value.trim() : "";
      if (!globalSongQuery) return toast("اكتب اسم أي أغنية أو فنان للبحث العالمي.", "warn");
      globalSongSearching = true;
      renderSongsView();
      try {
        const res = await fetch(`/api/song_search?q=${encodeURIComponent(globalSongQuery)}&lang=${encodeURIComponent(lState.lang)}`);
        const json = await res.json();
        globalSongSearching = false;
        globalSongResults = (json && json.items) || [];
        if (!globalSongResults.length) toast("لم يُعثر على نتائج — جرّب كتابة الاسم مع اسم الفنان.", "warn");
        renderSongsView();
      } catch (e) {
        globalSongSearching = false;
        toast("تعذر البحث العالمي حالياً.", "warn");
        renderSongsView();
      }
    },
    clearGlobalSearch() {
      globalSongResults = [];
      renderSongsView();
    },
    openGlobalSongResult(idx) {
      const r = globalSongResults[idx];
      if (!r) return;
      const dynId = `dyn_${Date.now()}`;
      const dynSong = {
        id: dynId,
        lang: lState.lang,
        era: "contemporary",
        title: r.title,
        artist: r.artist || "",
        year: r.year || "Live",
        mood: "calm",
        story: `أغنية مضافة مباشرة من البحث العالمي (${r.source || "Apple Music / YouTube Music"}) — تعمل كاملة مع الكلمات المتزامنة والترجمة المزدوجة.`,
        lines: []
      };
      customDynamicSongs[dynId] = dynSong;
      lState.activeSongId = dynId;
      activeSongFull = null;
      destroyYouTubePlayer();
      globalSongResults = [];
      saveLoungeState();
      renderSongsView();
      QL.loadFullSongData(dynSong, true);
    },
    async loadFullSongData(song, autoplay = false) {
      if (!song) return;
      activeSongLoading = true;
      try {
        const qs = new URLSearchParams({ term: song.title, artist: song.artist || "", lang: song.lang || "fr" });
        const res = await fetch(`/api/song_full?${qs.toString()}`);
        const json = await res.json();
        activeSongLoading = false;
        if (!json || !json.ok) {
          renderSongsView();
          return;
        }
        activeYtIds = json.youtubeIds || (json.youtubeId ? [json.youtubeId] : []);
        activeYtIdx = 0;

        // Build full synced lyrics array
        let syncedLines = [];
        if (json.syncedLyrics && json.syncedLyrics.length) {
          syncedLines = json.syncedLyrics.map((ln) => ({
            time: ln.time,
            text: ln.text,
            ar: "",
            en: "",
            words: splitLyricWords(ln.text, song.lang)
          }));
        } else if (json.plainLyrics && json.plainLyrics.length) {
          const dur = json.duration || Math.max(120, json.plainLyrics.length * 4);
          const step = dur / Math.max(1, json.plainLyrics.length);
          syncedLines = json.plainLyrics.map((t, i) => ({
            time: Math.round(i * step * 10) / 10,
            text: t,
            ar: "",
            en: "",
            words: splitLyricWords(t, song.lang)
          }));
        } else if (song.lines && song.lines.length) {
          syncedLines = song.lines.map((ln, i) => ({
            time: i * 6,
            text: ln[0],
            syll: ln[1] || "",
            ar: ln[2] || "",
            en: ln[3] || "",
            words: splitLyricWords(ln[0], song.lang)
          }));
        }

        activeSongFull = {
          songId: song.id,
          title: json.trackName || song.title,
          artist: json.artistName || song.artist,
          collectionName: json.collectionName || "",
          artworkUrl: json.artworkUrl || "",
          previewUrl: json.previewUrl || "",
          duration: json.duration || 0,
          youtubeId: activeYtIds[0] || "",
          youtubeIds: activeYtIds,
          links: json.links || {},
          syncedLines
        };

        renderSongsView();
        if (activeSongFull.youtubeId) {
          mountYouTubePlayer(activeSongFull.youtubeId, autoplay);
        } else if (autoplay && activeSongFull.previewUrl) {
          playFallbackAudio(activeSongFull.previewUrl);
        }

        updateCapsule({
          kind: activeSongFull.youtubeId ? "yt" : "audio",
          title: activeSongFull.title,
          subtitle: `${LANG_META[song.lang] ? LANG_META[song.lang].flag : "🎵"} ${activeSongFull.artist} • أغنية كاملة`,
          lang: song.lang,
          isPlaying: autoplay,
          duration: activeSongFull.duration || 180,
          remaining: activeSongFull.duration ? `-${formatMMSS(activeSongFull.duration)}` : "-3:00"
        });

        // Translate full lyrics to Arabic + English in background without blocking playback!
        if (syncedLines.length && !syncedLines[0].ar) {
          fetch("/api/translate_lines", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lines: syncedLines.slice(0, 42).map((x) => x.text), lang: song.lang })
          })
            .then((r) => r.json())
            .then((tr) => {
              if (!tr || !tr.ok || !activeSongFull || activeSongFull.songId !== song.id) return;
              tr.lines.forEach((item, idx) => {
                if (activeSongFull.syncedLines[idx]) {
                  activeSongFull.syncedLines[idx].ar = item.ar || "";
                  activeSongFull.syncedLines[idx].en = item.en || "";
                }
              });
              // Update translation spans in-place so the playing video is NEVER interrupted!
              const rows = document.querySelectorAll("#p19LyricsList .p19-line");
              rows.forEach((row, idx) => {
                const ln = activeSongFull.syncedLines[idx];
                if (!ln) return;
                const arEl = row.querySelector(".p19-ar");
                const enEl = row.querySelector(".p19-en");
                if (arEl && ln.ar) arEl.textContent = ln.ar;
                if (enEl && ln.en) enEl.textContent = ln.en;
              });
            })
            .catch(() => {});
        }
      } catch (e) {
        activeSongLoading = false;
        renderSongsView();
      }
    },
    playFullSong(songId) {
      const song = customDynamicSongs[songId] || (lib().songs || []).find((s) => s.id === songId);
      if (!song) return;
      if (activeSongFull && activeSongFull.songId === songId) {
        if (ytPlayer && typeof ytPlayer.playVideo === "function") {
          try { ytPlayer.playVideo(); } catch (e) {}
          currentTrack.kind = "yt";
          currentTrack.isPlaying = true;
          startFullSyncTicker();
          renderCapsule();
          return;
        }
        if (activeSongFull.youtubeId) {
          mountYouTubePlayer(activeSongFull.youtubeId, true);
          return;
        }
        if (activeSongFull.previewUrl) {
          playFallbackAudio(activeSongFull.previewUrl);
          return;
        }
      }
      QL.loadFullSongData(song, true);
    },
    toggleVideoPanel() {
      showVideoPanel = !showVideoPanel;
      const slot = document.getElementById("ytFullPlayerSlot");
      if (slot) slot.classList.toggle("audio-only-hidden", !showVideoPanel);
      // Update button label cleanly without destroying active video!
      document.querySelectorAll(".p19-head-btns .p19-btn").forEach((b) => {
        if (b.textContent.includes("الفيديو")) b.textContent = showVideoPanel ? "🎬 إخفاء الفيديو" : "🎬 إظهار الفيديو";
      });
    },
    switchVideoSource() {
      if (activeYtIds.length <= 1) return;
      activeYtIdx = (activeYtIdx + 1) % activeYtIds.length;
      mountYouTubePlayer(activeYtIds[activeYtIdx], true);
      toast(`↻ تم التبديل إلى المصدر رقم ${activeYtIdx + 1}`, "info");
    },
    jumpToLyricLine(idx) {
      if (activeSongFull && activeSongFull.syncedLines && activeSongFull.syncedLines[idx]) {
        const ln = activeSongFull.syncedLines[idx];
        activeSongLineIdx = idx;
        activeWordIdx = 0;
        applyKaraokeHighlight(idx, 0, false);
        if (ytPlayer && typeof ytPlayer.seekTo === "function") {
          try {
            ytPlayer.seekTo(ln.time, true);
            ytPlayer.playVideo();
            currentTrack.kind = "yt";
            currentTrack.isPlaying = true;
            startFullSyncTicker();
            renderCapsule();
            return;
          } catch (e) {}
        }
        speakWithDialect(ln.text, lState.lang);
      }
    },
    replayChorus(songId) {
      if (activeSongFull && activeSongFull.syncedLines && activeSongFull.syncedLines.length) {
        const chorusIdx = Math.min(4, Math.floor(activeSongFull.syncedLines.length * 0.25));
        QL.jumpToLyricLine(chorusIdx);
        toast("🔁 القفز وإعادة الكورس", "ok");
      }
    },
    toggleSmartRadio() {
      radioActive = !radioActive;
      if (radioActive) {
        toast("📻 تم تشغيل راديو اللغات الخمس الذكي — يتنقل تلقائياً بين اللغات الخمس!", "ok");
        QL.nextRadioTrack();
      } else {
        if (ytPlayer && ytPlayer.pauseVideo) try { ytPlayer.pauseVideo(); } catch (e) {}
        updateCapsule({ isPlaying: false });
      }
      renderSongsView();
    },
    nextRadioTrack() {
      const langs = ["de", "zh", "ru", "fr", "it"];
      const nextLang = langs[(langs.indexOf(lState.lang) + 1) % langs.length];
      const pool = (lib().songs || []).filter((s) => s.lang === nextLang);
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * Math.min(20, pool.length))];
      lState.lang = nextLang;
      lState.activeSongId = pick.id;
      activeSongFull = null;
      destroyYouTubePlayer();
      saveLoungeState();
      if (lState.subtab === "songs") renderSongsView();
      QL.loadFullSongData(pick, true);
    },
    speakPhrase(txt, lang, rate) { speakWithDialect(txt, lang, rate); },
    saveToSrs(langId, target, translit, meaning) {
      if (bridge && bridge.addPhraseToBankAndSrs) {
        bridge.addPhraseToBankAndSrs(langId, target, translit || target, meaning || target, "Cultural Lounge");
      } else {
        toast(`تم حفظ «${target}» في المراجعة المتباعدة!`, "ok");
      }
    },

    // #18 Luxury Quote Card PNG Exporter
    exportQuoteCard() {
      const novel = (lib().novels || []).find((n) => n.id === lState.activeNovelId);
      const ep = novel ? (lib().eraProse || {})[novel.lang] : null;
      const origArr = (activeVolumePage && activeVolumePage.paragraphs) || (ep && ep.orig) || [];
      const arArr = (activeVolumePage && activeVolumePage.arParagraphs) || (ep && ep.ar) || [];
      const orig = origArr[0] ? origArr[0].slice(0, 210) + "…" : "Quinque Linguae";
      const ar = arArr[0] ? arArr[0].slice(0, 180) + "…" : "";
      const canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1080;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
      grad.addColorStop(0, "#0f4c3a"); grad.addColorStop(0.55, "#0b3b36"); grad.addColorStop(1, "#14213d");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 1080);
      ctx.strokeStyle = "rgba(217, 179, 108, 0.65)"; ctx.lineWidth = 4; ctx.strokeRect(48, 48, 984, 984);
      ctx.lineWidth = 1.5; ctx.strokeRect(64, 64, 952, 952);
      ctx.fillStyle = "#e6c786"; ctx.font = "bold 28px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("QUINQUE LINGUAE • CULTURAL LOUNGE", 540, 130);
      ctx.fillStyle = "#fcfbf7"; ctx.font = "italic 36px Georgia, serif";
      wrapCanvasText(ctx, `“${orig}”`, 540, 280, 860, 52);
      ctx.fillStyle = "#d9b36c"; ctx.font = "28px Georgia, serif"; ctx.fillText("— ❦ —", 540, 620);
      ctx.fillStyle = "#e7f1ec"; ctx.font = "30px -apple-system, BlinkMacSystemFont, sans-serif";
      wrapCanvasText(ctx, ar, 540, 700, 840, 48);
      ctx.fillStyle = "#d9b36c"; ctx.font = "bold 26px Georgia, serif";
      ctx.fillText(novel ? `${novel.title} — ${novel.author}` : "Quinque Linguae", 540, 960);
      const link = document.createElement("a");
      link.download = `quinque-quote-${novel ? novel.id : "card"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast("🖼️ تم تصدير بطاقة الاقتباس الفنية بصيغة PNG!", "ok");
    },

    // #P1 Universal Cross-Platform Capsule Controls (interacts with EVERY menu — NEVER jumps to Cultural Lounge!)
    togglePlayCapsule() {
      const qaPlaying = Boolean(window.QuinqueAudio && window.QuinqueAudio.isPlaying && window.QuinqueAudio.isPlaying());
      const readerPlaying = Boolean(window.QREADER && window.QREADER.isReadAlongActive && window.QREADER.isReadAlongActive());
      const ytPlaying = Boolean(ytPlayer && typeof ytPlayer.getPlayerState === "function" && ytPlayer.getPlayerState() === 1);
      const fbPlaying = Boolean(fallbackAudio && fallbackAudio.src && !fallbackAudio.paused);

      // 1) If ANYTHING is playing (or capsule shows playing), STOP ALL IMMEDIATELY and STAY on current page!
      if (qaPlaying || readerPlaying || ytPlaying || fbPlaying || currentTrack.isPlaying) {
        if (window.QREADER && typeof window.QREADER.stopReadAlong === "function") {
          try { window.QREADER.stopReadAlong(); } catch (_) {}
        }
        if (window.QuinqueAudio && typeof window.QuinqueAudio.stopSpeech === "function") {
          try { window.QuinqueAudio.stopSpeech(); } catch (_) {}
        }
        if (ytPlaying) { try { ytPlayer.pauseVideo(); } catch (_) {} }
        if (fbPlaying) { try { fallbackAudio.pause(); } catch (_) {} }
        updateCapsule({ isPlaying: false });
        toast("⏹️ تم إيقاف الصوت فوراً.", "info");
        return;
      }

      // 2) Nothing playing → Resume/replay right where the user is!
      if (ytPlayer && typeof ytPlayer.playVideo === "function" && currentTrack.kind === "yt") {
        ytPlayer.playVideo();
        updateCapsule({ isPlaying: true });
        startFullSyncTicker();
        return;
      }
      if (fallbackAudio && fallbackAudio.src) {
        fallbackAudio.play().catch(() => {});
        updateCapsule({ isPlaying: true });
        startFullSyncTicker();
        return;
      }
      if (window.QuinqueAudio && typeof window.QuinqueAudio.replayLast === "function" && window.QuinqueAudio.replayLast(playbackSpeed)) {
        updateCapsule({ isPlaying: true });
        return;
      }
      const readerVisible = document.querySelector(".qr-root");
      if (readerVisible && window.QREADER && typeof window.QREADER.startReadAlong === "function") {
        window.QREADER.startReadAlong(0);
        return;
      }
      toast("🎧 اضغط على أي كلمة أو فقرة أو درس للاستماع، وسيتحكّم هذا المشغّل بها مباشرة!", "info");
    },
    seekCapsule(ratio) {
      const st = getCurrentPlaybackTime();
      const dur = st.dur || currentTrack.duration || 180;
      seekPlayback(ratio * dur);
      currentTrack.progress = ratio;
      renderCapsule();
    },
    setSpeedSilent(val) {
      playbackSpeed = Math.max(0.1, Math.min(2.0, Number(val) || 1.0));
      if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") try { ytPlayer.setPlaybackRate(Math.max(0.25, playbackSpeed)); } catch (e) {}
      if (fallbackAudio) {
        try { fallbackAudio.playbackRate = playbackSpeed; } catch (_) { fallbackAudio.playbackRate = Math.max(0.5, playbackSpeed); }
      }
      renderCapsule();
    },
    cycleSpeed(ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      const anchor = (ev && (ev.currentTarget || ev.target)) || document.getElementById("p1SpeedTriggerBtn");
      if (window.QREADER && typeof window.QREADER.openSpeedPopoverFor === "function") {
        window.QREADER.openSpeedPopoverFor(anchor, playbackSpeed, (newRate) => {
          playbackSpeed = newRate;
          if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") try { ytPlayer.setPlaybackRate(Math.max(0.25, playbackSpeed)); } catch (e) {}
          if (fallbackAudio) {
            try { fallbackAudio.playbackRate = playbackSpeed; } catch (_) { fallbackAudio.playbackRate = Math.max(0.5, playbackSpeed); }
          }
          renderCapsule();
        });
        return;
      }
      const steps = [0.1, 0.25, 0.5, 0.75, 0.85, 1.0, 1.25, 1.5, 1.75, 2.0];
      playbackSpeed = steps[(steps.indexOf(playbackSpeed) + 1) % steps.length];
      if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") try { ytPlayer.setPlaybackRate(Math.max(0.25, playbackSpeed)); } catch (e) {}
      if (fallbackAudio) {
        try { fallbackAudio.playbackRate = playbackSpeed; } catch (_) { fallbackAudio.playbackRate = Math.max(0.5, playbackSpeed); }
      }
      renderCapsule();
      toast(`⏱️ سرعة التشغيل: ${playbackSpeed}×`, "info");
    },
    toggleABLoop() {
      const cur = getCurrentPlaybackTime().cur || 0;
      if (abLoop.a === null) {
        abLoop = { active: false, a: cur, b: null };
        toast(`تم تثبيت نقطة البداية A (${formatMMSS(cur)}) — اضغط مرة أخرى لتثبيت B`, "info");
      } else if (abLoop.b === null) {
        abLoop = { active: true, a: abLoop.a, b: Math.max(abLoop.a + 2, cur) };
        toast(`🔁 تكرار A↔B (${formatMMSS(abLoop.a)} – ${formatMMSS(abLoop.b)})`, "ok");
      } else {
        abLoop = { active: false, a: null, b: null };
        toast("تم إلغاء تكرار A-B.", "info");
      }
      renderCapsule();
    },
    toggleShuffle() { shuffleMode = !shuffleMode; renderCapsule(); if (shuffleMode) QL.nextRadioTrack(); },
    toggleLoop() { loopTrack = !loopTrack; renderCapsule(); toast(loopTrack ? "↻ تكرار المسار مفعّل" : "تم إيقاف التكرار", "info"); },
    cycleAmbient(ev) { openAmbientMixer(ev); },
    openAmbientMixer,
    closeAmbientMixer,
    toggleAmbientLayer(id) {
      const isOn = ambientEngine.active.has(id);
      setAmbientLayer(id, isOn ? 0 : (ambientState.volumes[id] || 55));
    },
    setAmbientLayer,
    setAmbientMaster(val) {
      const v = Math.max(10, Math.min(100, Math.round(Number(val) || 75)));
      ambientState.master = v;
      if (ambientEngine.masterGain && ambientEngine.ctx) {
        ambientEngine.masterGain.gain.setTargetAtTime(v / 100, ambientEngine.ctx.currentTime, 0.05);
      }
      const lbl = document.getElementById("ambMasterPct");
      if (lbl) lbl.textContent = `${v}%`;
      saveAmbientState();
    },
    applyAmbientPreset(pid) {
      const pr = AMBIENT_PRESETS.find((x) => x.id === pid);
      if (!pr) return;
      stopAllAmbient();
      Object.entries(pr.layers).forEach(([k, v]) => setAmbientLayer(k, v));
      toast(`🎛️ تم تشغيل المزيج: ${pr.label}`, "ok");
    },
    stopAllAmbient,
    stepCapsuleScale(delta) {
      capsuleLayout.scale = Math.max(0.55, Math.min(1.45, Number(((capsuleLayout.scale || 1.0) + delta).toFixed(2))));
      saveCapsuleLayout();
      renderCapsule();
    },
    resetCapsuleLayout() {
      capsuleLayout = { x: null, y: null, scale: 1.0 };
      saveCapsuleLayout();
      renderCapsule();
      toast("↺ تم إعادة المشغّل للموقع والحجم الافتراضي (100%).", "info");
    },
    togglePodcastMode() {
      podcastMode = !podcastMode;
      renderCapsule();
      if (podcastMode) { toast("🎧 وضع البودكاست للقيادة والمشي مفعّل — تشغيل مستمر تلقائي!", "ok"); if (!currentTrack.isPlaying) QL.nextRadioTrack(); }
    },
    openDialectDrawer() {
      const pack = window.IMMERSION_PACK;
      const modal = document.getElementById("proModal");
      const title = document.getElementById("proModalTitle");
      const body = document.getElementById("proModalBody");
      if (!modal || !body) return;
      title.textContent = "🌍 اللهجات المعتمدة والموصى بها للتعلّم (اللغات الست) • تصدير أوفلاين";
      const dialects = (pack && pack.dialects) || {};
      if (!lState.dialect.en) lState.dialect.en = "en-GB";
      body.innerHTML = `
        <div class="pro-sec">
          <h4>🌍 اختر اللهجة الإقليمية لكل لغة — اللهجات المعلّمة بـ <span style="color:#b45309;">⭐ موصى به للتعلّم</span> هي المعيار الدولي للاختبارات</h4>
          <div class="dialect-grid">
            ${Object.entries(dialects).map(([langId, list]) => {
              const lm = LANG_META[langId] || { flag: "🌍", name: langId.toUpperCase() };
              return `
                <div class="dialect-box">
                  <strong style="margin-bottom:4px;">${lm.flag} ${lm.name}</strong>
                  ${list.map((d) => `
                    <label class="dialect-opt ${d.recommended ? "dialect-rec" : ""}" style="align-items:flex-start;justify-content:space-between;gap:8px;padding:7px 9px;border-radius:10px;border:1px solid ${d.recommended ? "rgba(217,119,6,0.45)" : "rgba(148,163,184,0.22)"};background:${d.recommended ? "rgba(234,179,8,0.08)" : "transparent"};">
                      <span style="display:flex;align-items:flex-start;gap:7px;flex:1;">
                        <input type="radio" style="margin-top:3px;" name="dial_${langId}" value="${d.id}" ${lState.dialect[langId] === d.id ? "checked" : ""} onchange="QL.setDialect('${langId}', '${d.id}', '${esc(d.sample).replace(/'/g, "\\'")}')" />
                        <span>
                          <span style="font-weight:700;display:block;">${d.flag} ${esc(d.label)} ${d.recommended ? `<span class="mini-pill" style="background:#f59e0b;color:#09111f;font-weight:900;font-size:0.65rem;margin-inline-start:4px;">⭐ موصى به للتعلّم</span>` : ""}</span>
                          ${d.examNote ? `<small style="display:block;opacity:0.78;font-size:0.71rem;margin-top:2px;">${esc(d.examNote)}</small>` : ""}
                        </span>
                      </span>
                      <button type="button" class="mini" style="padding:3px 7px;font-size:0.7rem;flex-shrink:0;" onclick="event.preventDefault();event.stopPropagation();QL.setDialect('${langId}','${d.id}','${esc(d.sample).replace(/'/g, "\\'")}')">🔊</button>
                    </label>
                  `).join("")}
                </div>
              `;
            }).join("")}
          </div>
        </div>
        <div class="pro-sec">
          <h4>📦 تصدير حزمة اليوم للعمل أوفلاين</h4>
          <button type="button" class="navy" onclick="QL.exportOfflineAudioPack()">⬇️ تصدير حزمة أوفلاين (JSON)</button>
        </div>
      `;
      modal.classList.add("open");
    },
    setDialect(langId, dialectId, sample) {
      lState.dialect[langId] = dialectId;
      saveLoungeState();
      const ttsCode = dialectId.replace(/-north$|-spb$/, "");
      if (sample && window.QuinqueAudio) window.QuinqueAudio.speak(sample, ttsCode, playbackSpeed);
      const lm = LANG_META[langId] || { name: langId };
      toast(`🌍 تم اختيار لهجة ${lm.name}: ${dialectId}`, "ok");
    },
    exportOfflineAudioPack() {
      const payload = { exportedAt: new Date().toISOString(), dialectPrefs: lState.dialect, favoriteSongs: (lib().songs || []).filter((s) => lState.favorites[s.id]), bookmarks: lState.bookmarks };
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
      a.download = "madar-offline-pack.json";
      a.click();
      toast("📦 تم تصدير حزمة الأوفلاين بنجاح!", "ok");
    },
    toggleCapsuleCollapse() {
      capsuleCollapsed = !capsuleCollapsed;
      renderCapsule();
    },
    precacheOfflineNovelsPack,
    refreshOfflineNovelsStatus,
    toggleLyricsGame() {
      lyricsGameOn = !lyricsGameOn;
      toast(lyricsGameOn ? "🎮 تم تفعيل لعبة LyricsTraining! اسمع الأغنية واملأ الفراغات لحظياً!" : "🎤 العودة لوضع الكاريوكي الملوّن الكامل.", "ok");
      renderSongsView();
    },
    checkLyricGap(el, target) {
      const v = (el.value || "").trim().toLowerCase();
      if (v === String(target || "").toLowerCase()) {
        el.style.borderColor = "#10b981";
        el.style.background = "rgba(16,185,129,0.22)";
      } else {
        el.style.borderColor = "#eab308";
      }
    },
    rewindThreeOrRepeat() {
      try {
        if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.seekTo && currentTrack.kind === "yt") {
          ytPlayer.seekTo(Math.max(0, ytPlayer.getCurrentTime() - 3), true);
          toast("⏪ رجوع 3 ثوانٍ للاستماع والترديد!", "ok");
          return;
        }
        if (fallbackAudio && fallbackAudio.src && !isNaN(fallbackAudio.currentTime)) {
          fallbackAudio.currentTime = Math.max(0, fallbackAudio.currentTime - 3);
          toast("⏪ رجوع 3 ثوانٍ!", "ok");
          return;
        }
        if (window.QuinqueAudio && typeof window.QuinqueAudio.replayLast === "function" && window.QuinqueAudio.replayLast(playbackSpeed)) {
          toast(`🔁 إعادة آخر عبارة بسرعة ${Number(playbackSpeed.toFixed(2))}×`, "info");
          return;
        }
        toast("⏪ شغّل أي جملة أو مقطع أولاً لتكراره!", "info");
      } catch (_) {}
    },
    rewindFiveSecs() {
      try {
        if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.seekTo) {
          ytPlayer.seekTo(Math.max(0, ytPlayer.getCurrentTime() - 5), true);
          toast("⏪ تم الرجوع 5 ثوانٍ للاستماع والترديد!", "ok");
          return;
        }
        if (fallbackAudio && !isNaN(fallbackAudio.currentTime)) {
          fallbackAudio.currentTime = Math.max(0, fallbackAudio.currentTime - 5);
          toast("⏪ تم الرجوع 5 ثوانٍ!", "ok");
        }
      } catch (_) {}
    }
  };

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").split(/\s+/);
    let line = "", cy = y;
    for (let n = 0; n < words.length; n++) {
      const test = line + words[n] + " ";
      if (ctx.measureText(test).width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, cy); line = words[n] + " "; cy += lineHeight;
      } else line = test;
    }
    if (line.trim()) ctx.fillText(line.trim(), x, cy);
  }

  // Wire universal live audio sync so the floating capsule ALWAYS reflects real playback across ALL menus!
  if (window.QuinqueAudio && typeof window.QuinqueAudio.onPlayStateChange === "function") {
    window.QuinqueAudio.onPlayStateChange((playing, meta) => {
      const patch = { isPlaying: Boolean(playing) };
      if (playing && meta && meta.text) {
        patch.title = meta.text.slice(0, 32) + (meta.text.length > 32 ? "…" : "");
      }
      updateCapsule(patch);
    });
  }

  window.QL = QL;
  window.QuinqueLounge = QL;
})();
