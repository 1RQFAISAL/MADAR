/* Quinque Linguae — Complete Polyglot Platform Controller (v4) */
(function () {
  "use strict";

  const DATA = window.QUINQUE_DATA;
  const EXTRAS = window.QUINQUE_EXTRAS;
  const LING = window.QUINQUE_LINGUISTICS;
  const SRS = window.QuinqueSRS;
  const AUDIO = window.QuinqueAudio;

  const TOTAL_WEEKS = DATA.TOTAL_WEEKS || 4;
  const TOTAL_DAYS = DATA.TOTAL_DAYS || 28;
  const DAY_META = DATA.DAY_META;
  const WEEK_META = DATA.WEEK_META || {};
  const LANGUAGES = DATA.LANGUAGES;

  const STORAGE_KEY_V4 = "quinque_linguae_v4";
  const STORAGE_KEY_V3 = "quinque_linguae_v3";
  const STORAGE_KEY_V2 = "quinque_linguae_cream_v2";
  const ROMANCE_COOLDOWN_MS = 60 * 60 * 1000;

  const I18N = {
    en: {
      archivePill: "Polyglot Platform • 4 Weeks",
      subtitle: "28-Day 5-Language Curriculum • SRS, Scripts, Speaking & Roleplay",
      streak: "Study Streak",
      archive: "Archive Progress",
      target: "Daily Target",
      daySingular: "Day",
      dayPlural: "Days",
      sessions: "Sessions",
      mins: "mins",
      minShort: "min",
      twoMinMode: (on) => `2-Min Mode (10m): ${on ? "ON" : "OFF"}`,
      themeDark: "☾ Dark",
      themeLight: "☀ Parchment",
      uiToggle: "عربي",
      exportBtn: "Export",
      importBtn: "Import",
      tabCurriculum: "Curriculum",
      tabSrs: "SRS Review",
      tabScripts: "Letters, Syllables & Roots",
      tabRoleplay: "Roleplay & Stories",
      tabReference: "Reference & Tools",
      tabBank: "Vocab Bank",
      tabAnalytics: "Analytics & Studio",
      prevDay: "‹ Previous Day",
      nextDay: "Next Day ›",
      dayLabel: (d) => `Day ${d}`,
      weekShort: (w) => `Week ${w}`,
      folioKicker: (w, d) => `WEEK ${w} OF ${TOTAL_WEEKS} • DAY ${d} OF ${TOTAL_DAYS}`,
      langsDone: "Languages Done",
      minsSummary: (done, total, d) => `${done} of ${total} minutes completed for Day ${d}`,
      separationDefault: "Separation Rule: Keep French (Slot 4) and Italian (Slot 5) 60 min apart to prevent lexical mix-up.",
      separationCooldown: (other, m) => `Separation Active: Finished ${other} recently — wait ~${m} min before starting the paired Romance language.`,
      completeDayBtn: "Mark Whole Day Done",
      resetDayBtn: "Reset Day Progress",
      slotTag: (order, d) => `Slot ${order} • Day ${d}`,
      openSession: "Open Session",
      markDone: "Mark Done",
      unmark: "Unmark",
      completed: "✓ Completed",
      pending: "Pending",
      phrasesCount: (n) => `${n} phrases`,
      quizBest: (b, t) => `Quiz ${b}/${t}`,
      modalBadge: (order, d, m) => `Slot ${order} • Day ${d} of ${TOTAL_DAYS} • ${m} min`,
      modalPrevDay: "‹ Day",
      modalNextDay: "Day ›",
      close: "Close",
      sessionTimer: "Session Timer",
      start: "Start",
      pause: "Pause",
      resume: "Resume",
      reset: "Reset",
      modeList: "Study & Dialogue",
      modeCards: "Flashcards",
      modeDict: "Listening & Dictation",
      modeSpeak: "Speaking Mic",
      playAll: "Play All",
      stopAudio: "Stop Audio",
      dailyVocab: "Daily Vocabulary & Phrases",
      miniDialogue: "Mini-Dialogue in Context",
      listenDialogue: "Listen to Dialogue",
      masteryCheck: "Quick Mastery Check",
      newQuizShuffle: "Shuffle Quiz",
      notCompletedYet: "Not completed yet",
      completedOnDay: (d) => `Completed on Day ${d}`,
      markSessionComplete: "Mark Session Complete",
      unmarkSession: "Unmark Complete",
      revealHint: "Click card (or press Space) to reveal pronunciation & meaning",
      revealBtn: "Reveal Answer",
      hideBtn: "Hide Answer",
      prevCard: "‹ Prev",
      nextCard: "Next ›",
      cardCounter: (i, tot) => `Card ${i} of ${tot}`,
      quizScore: (c, a, tot) => `Score: ${c} / ${tot} (${a} answered)`,
      quizPromptMeaning: (target) => `What does "${target}" mean?`,
      quizPromptTarget: (meaning) => `Which phrase means "${meaning}"?`,
      srsTitle: "Spaced Repetition (SM-2) Review",
      srsSubtitle: "Cards from completed sessions and starred words are scheduled automatically for optimal long-term memory.",
      srsSeedBtn: "+ Enroll Current Day",
      srsDue: "Due Now",
      srsLearning: "Learning",
      srsMastered: "Mastered",
      srsTotal: "Total in Deck",
      srsAllCaughtUp: "All caught up! No cards are due right now. Complete a lesson or click '+ Enroll Current Day' to add more.",
      srsAgain: "Again",
      srsHard: "Hard",
      srsGood: "Good",
      srsEasy: "Easy",
      addToSrs: "+ SRS",
      inSrs: "In SRS ✓",
      scriptsTitle: "Letters, Syllables & Word Roots Lab",
      scriptsSubtitle: "Master complete alphabets & IPA, syllable stress patterns, word families (prefix + root + suffix), and Mandarin tones.",
      scriptSubAlpha: "Alphabets & Sounds",
      scriptSubSyl: "Syllables & Stress",
      scriptSubRoots: "Word Families & Roots",
      scriptSubTones: "Mandarin Tones",
      roleplayTitle: "Roleplay Tutor & Graded Stories",
      roleplaySubtitle: "Practice realistic conversations offline, read graded stories with tap-to-translate, or connect Gemini API for live AI tutoring.",
      referenceTitle: "All-in-One Reference & Study Tools",
      referenceSubtitle: "Instant dictionary, verb conjugator, grammar encyclopedia, 5-language matrix, interactive reader, writing canvas & personal notebook.",
      refSubDict: "Dictionary",
      refSubGrammar: "Grammar & Verbs",
      refSubMatrix: "5-Lang Matrix",
      refSubReader: "Interactive Reader",
      refSubCanvas: "Canvas & Notebook",
      tutorFab: "💬",
      tutorDrawerTitle: "MADAR Instant Tutor",
      bankTitle: "Vocabulary Bank & Active Review",
      bankSubtitle: "Search, listen, star tricky phrases, enroll into SRS, or drill flashcards across all 4 weeks + your custom phrases.",
      bankSearchPlaceholder: "Search phrase, pronunciation, or meaning...",
      bankAllLangs: "All Languages",
      bankAllWeeks: "All 4 Weeks + Custom",
      bankStarredOnly: "Starred Only ★",
      bankDrillStart: "Flashcard Drill",
      bankDrillStop: "Back to Grid",
      bankShowing: (shown, total) => `Showing ${shown} of ${total} phrases`,
      bankEmpty: "No matching phrases found. Try clearing your filters.",
      confirmCancel: "Cancel",
      confirmOk: "Confirm",
      confirmResetTitle: "Reset Day Progress?",
      confirmResetMsg: (d) => `This will clear completion status for all 5 languages on Day ${d}.`,
      confirmCompleteTitle: "Mark Whole Day Complete?",
      confirmCompleteMsg: (d) => `Mark all 5 language sessions on Day ${d} as completed and enroll their words into SRS?`,
      toastResetDone: (d) => `Day ${d} progress cleared.`,
      toastDayCompleted: (d) => `Day ${d} completed & phrases enrolled in SRS!`,
      toastSessionDone: (name) => `${name} session completed & words added to SRS!`,
      toastTimerDone: (name) => `Time's up! ${name} session marked complete.`,
      toastExported: "Backup file exported.",
      toastImported: "Progress backup restored successfully.",
      toastImportInvalid: "Invalid backup file format.",
      toastImportError: "Could not read backup JSON file.",
      toastSpeechUnsupported: "Speech synthesis is not supported in this browser.",
      toastVoiceFallback: (name) => `No native system voice found for ${name}; using browser default.`,
      toastNoCards: "No phrases available with current filters.",
      modalCooldown: (other, m) => `Romance Separation Guard: You completed ${other} less than an hour ago (~${m} min remaining). Consider studying a non-Romance slot first.`
    },
    ar: {
      archivePill: "منصة تعليمية • 4 أسابيع",
      subtitle: "منهج 28 يومًا لخمس لغات • تكرار متباعد، نطق، صوتيات، وحوارات",
      streak: "سلسلة الالتزام",
      archive: "تقدم المنهج",
      target: "الهدف اليومي",
      daySingular: "يوم",
      dayPlural: "أيام",
      sessions: "جلسة",
      mins: "دقيقة",
      minShort: "د",
      twoMinMode: (on) => `الوضع السريع (10 د): ${on ? "مفعّل" : "مغلق"}`,
      themeDark: "☾ داكن",
      themeLight: "☀ فاتح",
      uiToggle: "EN",
      exportBtn: "تصدير",
      importBtn: "استيراد",
      tabCurriculum: "المنهج",
      tabSrs: "المراجعة (SRS)",
      tabScripts: "الحروف والمقاطع والجذور",
      tabRoleplay: "المحادثة والقصص",
      tabReference: "المرجع والأدوات",
      tabBank: "بنك المفردات",
      tabAnalytics: "الإحصائيات والاستوديو",
      prevDay: "اليوم السابق",
      nextDay: "اليوم التالي",
      dayLabel: (d) => `اليوم ${d}`,
      weekShort: (w) => `الأسبوع ${w}`,
      folioKicker: (w, d) => `الأسبوع ${w} من ${TOTAL_WEEKS} • اليوم ${d} من ${TOTAL_DAYS}`,
      langsDone: "اللغات المنجزة",
      minsSummary: (done, total, d) => `أنجزت ${done} من ${total} دقيقة لليوم ${d}`,
      separationDefault: "قاعدة الفصل: اترك فاصل 60 دقيقة بين الفرنسية (4) والإيطالية (5) لتجنب تداخل الكلمات المتشابهة.",
      separationCooldown: (other, m) => `تنبيه الفصل نشط: أنهيت ${other} للتو — يُفضّل انتظار ~${m} دقيقة قبل دراسة اللغة اللاتينية المقابلة.`,
      completeDayBtn: "إكمال اليوم بالكامل",
      resetDayBtn: "إعادة ضبط اليوم",
      slotTag: (order, d) => `الفترة ${order} • اليوم ${d}`,
      openSession: "ابدأ الجلسة",
      markDone: "تم الإنجاز",
      unmark: "إلغاء الإنجاز",
      completed: "✓ مكتمل",
      pending: "قيد الانتظار",
      phrasesCount: (n) => `${n} عبارات`,
      quizBest: (b, t) => `الاختبار ${b}/${t}`,
      modalBadge: (order, d, m) => `الفترة ${order} • اليوم ${d} من ${TOTAL_DAYS} • ${m} دقيقة`,
      modalPrevDay: "اليوم السابق",
      modalNextDay: "اليوم التالي",
      close: "إغلاق",
      sessionTimer: "مؤقت الجلسة",
      start: "ابدأ",
      pause: "إيقاف مؤقت",
      resume: "استئناف",
      reset: "إعادة ضبط",
      modeList: "الدراسة والحوار",
      modeCards: "البطاقات",
      modeDict: "الاستماع والإملاء",
      modeSpeak: "تقييم النطق",
      playAll: "تشغيل الكل",
      stopAudio: "إيقاف الصوت",
      dailyVocab: "مفردات وعبارات اليوم",
      miniDialogue: "حوار قصير في السياق",
      listenDialogue: "استمع للحوار",
      masteryCheck: "اختبار التثبيت السريع",
      newQuizShuffle: "أسئلة جديدة",
      notCompletedYet: "لم تكتمل بعد",
      completedOnDay: (d) => `مكتملة في اليوم ${d}`,
      markSessionComplete: "إنهاء الجلسة",
      unmarkSession: "إلغاء الإكمال",
      revealHint: "اضغط على البطاقة (أو مسافة Space) لإظهار النطق والمعنى",
      revealBtn: "إظهار الإجابة",
      hideBtn: "إخفاء الإجابة",
      prevCard: "السابق",
      nextCard: "التالي",
      cardCounter: (i, tot) => `بطاقة ${i} من ${tot}`,
      quizScore: (c, a, tot) => `النتيجة: ${c} / ${tot} (تمت إجابة ${a})`,
      quizPromptMeaning: (target) => `ما معنى العبارة "${target}"؟`,
      quizPromptTarget: (meaning) => `أي عبارة تعني "${meaning}"؟`,
      srsTitle: "المراجعة بالتكرار المتباعد (SM-2)",
      srsSubtitle: "الكلمات من الجلسات المكتملة والمميزة بنجمة تُجدوَل تلقائيًا لأفضل تثبيت في الذاكرة طويلة المدى.",
      srsSeedBtn: "+ إدراج مفردات اليوم",
      srsDue: "مستحقة الآن",
      srsLearning: "قيد التعلم",
      srsMastered: "متقنة",
      srsTotal: "إجمالي البطاقات",
      srsAllCaughtUp: "ممتاز! لا توجد بطاقات مستحقة الآن. أكمل جلسة أو اضغط '+ إدراج مفردات اليوم' لإضافة بطاقات جديدة.",
      srsAgain: "أعد",
      srsHard: "صعب",
      srsGood: "جيد",
      srsEasy: "سهل",
      addToSrs: "+ مراجعة",
      inSrs: "بالمراجعة ✓",
      scriptsTitle: "مختبر الحروف والمقاطع وجذور الكلمات",
      scriptsSubtitle: "تعلّم الأبجدية الكاملة ونطقها الصوتي، وتقطيع المقاطع والنبر (Syllables)، وعائلات الكلمات (البادئة + الجذر + اللاحقة) ونغمات الصينية.",
      scriptSubAlpha: "الحروف والنطق",
      scriptSubSyl: "المقاطع والنبر",
      scriptSubRoots: "جذور وعائلات الكلمات",
      scriptSubTones: "نغمات الصينية",
      roleplayTitle: "محاكي المحادثات والقصص المتدرجة",
      roleplaySubtitle: "تدرّب على حوارات واقعية بدون إنترنت، اقرأ قصصًا متدرجة بترجمة فورية، أو اربط Gemini API للمحادثة الحرة.",
      referenceTitle: "المرجع الشامل وأدوات الاكتفاء الذاتي",
      referenceSubtitle: "قاموس فوري، مُصرّف أفعال، موسوعة قواعد، مصفوفة اللغات الخمس، قارئ تفاعلي، لوحة رسم الحروف، ودفتر ملاحظاتك.",
      refSubDict: "القاموس الفوري",
      refSubGrammar: "القواعد والأفعال",
      refSubMatrix: "مقارنة اللغات الخمس",
      refSubReader: "القارئ التفاعلي",
      refSubCanvas: "الرسم ودفتر الملاحظات",
      tutorFab: "💬",
      tutorDrawerTitle: "معلم مَدار الفوري",
      bankTitle: "بنك المفردات والمراجعة الشاملة",
      bankSubtitle: "ابحث واستمع وميّز العبارات الصعبة بنجمة، أو أدرجها في التكرار المتباعد وتدرّب عبر الأسابيع الأربعة + عباراتك الخاصة.",
      bankSearchPlaceholder: "ابحث بالكلمة أو النطق أو المعنى...",
      bankAllLangs: "كل اللغات",
      bankAllWeeks: "كل الأسابيع الأربعة + المخصّص",
      bankStarredOnly: "المميزة بنجمة فقط ★",
      bankDrillStart: "تدريب البطاقات",
      bankDrillStop: "العودة للقائمة",
      bankShowing: (shown, total) => `عرض ${shown} من أصل ${total} عبارة`,
      bankEmpty: "لا توجد عبارات مطابقة للبحث. جرّب إزالة الفلاتر.",
      confirmCancel: "إلغاء",
      confirmOk: "تأكيد",
      confirmResetTitle: "إعادة ضبط تقدم اليوم؟",
      confirmResetMsg: (d) => `سيتم مسح حالة الإنجاز لجميع اللغات الخمس في اليوم ${d}.`,
      confirmCompleteTitle: "إكمال جميع جلسات اليوم؟",
      confirmCompleteMsg: (d) => `هل تريد تعليم جميع اللغات الخمس في اليوم ${d} كمكتملة وإدراج مفرداتها في المراجعة المتباعدة؟`,
      toastResetDone: (d) => `تمت إعادة ضبط اليوم ${d}.`,
      toastDayCompleted: (d) => `تم إكمال اليوم ${d} وإدراج مفرداته في المراجعة!`,
      toastSessionDone: (name) => `أحسنت! تم إكمال جلسة ${name} وإدراج مفرداتها في المراجعة.`,
      toastTimerDone: (name) => `انتهى المؤقت! تم تسجيل جلسة ${name} كمكتملة.`,
      toastExported: "تم تصدير ملف النسخة الاحتياطية.",
      toastImported: "تمت استعادة التقدم بنجاح.",
      toastImportInvalid: "ملف النسخة الاحتياطية غير صالح.",
      toastImportError: "تعذر قراءة ملف النسخة الاحتياطية.",
      toastSpeechUnsupported: "المتصفح لا يدعم النطق الصوتي.",
      toastVoiceFallback: (name) => `لم يُعثر على صوت نظام مخصص لـ ${name}؛ سيتم استخدام الصوت الافتراضي.`,
      toastNoCards: "لا توجد عبارات حسب الفلاتر الحالية.",
      modalCooldown: (other, m) => `تنبيه الفصل بين اللغات اللاتينية: أنهيت ${other} قبل أقل من ساعة (المتبقي ~${m} دقيقة). يُنصح بدراسة لغة أخرى أولًا لتفادي التداخل.`
    }
  };

  function defaultState() {
    const days = {};
    const quizScores = {};
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      days[d] = { de: false, zh: false, ru: false, fr: false, it: false };
      quizScores[d] = {};
    }
    return {
      activeDay: 1,
      twoMinMode: false,
      uiLang: "en",
      theme: "light",
      days,
      quizScores,
      starred: {},
      srs: {}, // key -> SM-2 card
      studyDates: [],
      dailyActivity: {}, // YYYY-MM-DD -> count of sessions/reviews
      minutesLogged: { de: 0, zh: 0, ru: 0, fr: 0, it: 0 },
      customMinutes: { de: 20, zh: 10, ru: 10, fr: 5, it: 5 },
      customPhrases: [], // { key, langId, langCode, day:0, week:0, target, translit, meaning, example }
      notebooks: { de: "", zh: "", ru: "", fr: "", it: "" },
      romanceTimestamps: { fr: null, it: null },
      audio: {
        preferredVoices: {},
        neuralGender: { de: "female", zh: "female", ru: "female", fr: "female", it: "female" },
        preferHuman: true,
        humanOnly: false,
        forvoApiKey: "",
        openaiApiKey: "",
        openaiVoice: "nova"
      },
      profile: { name: "Polyglot Scholar", geminiApiKey: "", sbUrl: "", sbKey: "" }
    };
  }

  function sanitizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    base.activeDay = Number(raw.activeDay) >= 1 && Number(raw.activeDay) <= TOTAL_DAYS ? Number(raw.activeDay) : 1;
    base.twoMinMode = Boolean(raw.twoMinMode);
    base.uiLang = raw.uiLang === "ar" ? "ar" : "en";
    base.theme = raw.theme === "dark" ? "dark" : "light";

    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (raw.days && raw.days[d]) {
        for (const lang of LANGUAGES) base.days[d][lang.id] = Boolean(raw.days[d][lang.id]);
      }
      if (raw.quizScores && raw.quizScores[d] && typeof raw.quizScores[d] === "object") {
        for (const lang of LANGUAGES) {
          const entry = raw.quizScores[d][lang.id];
          if (entry && typeof entry.best === "number" && typeof entry.total === "number") {
            base.quizScores[d][lang.id] = { best: entry.best, total: entry.total };
          }
        }
      }
    }
    if (raw.starred && typeof raw.starred === "object") {
      for (const [k, v] of Object.entries(raw.starred)) if (v) base.starred[k] = true;
    }
    if (raw.srs && typeof raw.srs === "object") {
      for (const [k, card] of Object.entries(raw.srs)) {
        if (card && typeof card === "object") base.srs[k] = Object.assign(SRS.createCard(k), card);
      }
    }
    if (Array.isArray(raw.studyDates)) {
      base.studyDates = [...new Set(raw.studyDates.filter((s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s)))].sort();
    }
    if (raw.dailyActivity && typeof raw.dailyActivity === "object") {
      base.dailyActivity = Object.assign({}, raw.dailyActivity);
    }
    if (raw.minutesLogged && typeof raw.minutesLogged === "object") {
      for (const lang of LANGUAGES) {
        if (typeof raw.minutesLogged[lang.id] === "number") base.minutesLogged[lang.id] = raw.minutesLogged[lang.id];
      }
    }
    if (raw.customMinutes && typeof raw.customMinutes === "object") {
      for (const lang of LANGUAGES) {
        const m = Number(raw.customMinutes[lang.id]);
        if (m >= 1 && m <= 120) base.customMinutes[lang.id] = m;
      }
    }
    if (Array.isArray(raw.customPhrases)) {
      base.customPhrases = raw.customPhrases.filter((p) => p && p.key && p.langId && p.target);
    }
    if (raw.notebooks && typeof raw.notebooks === "object") {
      for (const lang of LANGUAGES) {
        if (typeof raw.notebooks[lang.id] === "string") base.notebooks[lang.id] = raw.notebooks[lang.id];
      }
    }
    if (raw.romanceTimestamps && typeof raw.romanceTimestamps === "object") {
      base.romanceTimestamps.fr = typeof raw.romanceTimestamps.fr === "number" ? raw.romanceTimestamps.fr : null;
      base.romanceTimestamps.it = typeof raw.romanceTimestamps.it === "number" ? raw.romanceTimestamps.it : null;
    }
    if (raw.audio && typeof raw.audio === "object") {
      base.audio = {
        preferredVoices: raw.audio.preferredVoices && typeof raw.audio.preferredVoices === "object" ? Object.assign({}, raw.audio.preferredVoices) : {},
        neuralGender: raw.audio.neuralGender && typeof raw.audio.neuralGender === "object" ? Object.assign(base.audio.neuralGender, raw.audio.neuralGender) : base.audio.neuralGender,
        preferHuman: raw.audio.preferHuman !== false,
        humanOnly: Boolean(raw.audio.humanOnly),
        forvoApiKey: String(raw.audio.forvoApiKey || ""),
        openaiApiKey: String(raw.audio.openaiApiKey || ""),
        openaiVoice: String(raw.audio.openaiVoice || "nova")
      };
    }
    if (raw.profile && typeof raw.profile === "object") {
      base.profile = Object.assign(base.profile, {
        name: String(raw.profile.name || "Polyglot Scholar"),
        geminiApiKey: String(raw.profile.geminiApiKey || ""),
        sbUrl: String(raw.profile.sbUrl || ""),
        sbKey: String(raw.profile.sbKey || "")
      });
    }
    return base;
  }

  function loadState() {
    try {
      const rawV4 = localStorage.getItem(STORAGE_KEY_V4);
      if (rawV4) return sanitizeState(JSON.parse(rawV4));
      const rawPrev = localStorage.getItem(STORAGE_KEY_V3) || localStorage.getItem(STORAGE_KEY_V2);
      if (rawPrev) {
        const migrated = sanitizeState(JSON.parse(rawPrev));
        localStorage.setItem(STORAGE_KEY_V4, JSON.stringify(migrated));
        return migrated;
      }
      return defaultState();
    } catch (err) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V4, JSON.stringify(state));
    } catch (err) {}
  }

  let state = loadState();
  let activeView = "curriculum";
  let currentLangId = null;
  let lessonStudyMode = "list"; // 'list' | 'cards' | 'dictation' | 'speaking'
  let lessonFlashIdx = 0;
  let lessonFlashRevealed = false;
  let dictIdx = 0;
  let dictBuiltWords = [];
  let dictFeedback = null;
  let speakIdx = 0;
  let speakListening = false;
  let speakResult = null;
  let currentQuizItems = [];
  let currentQuizAnswers = {};

  let srsQueue = [];
  let srsRevealed = false;

  let scriptSubtab = "alphabet"; // 'alphabet' | 'syllables' | 'roots' | 'tones'
  let scriptLangId = "de";
  let alphaQuizTarget = null;
  let alphaQuizAnswered = null;
  let sylQuizTarget = null;
  let sylQuizAnswered = null;
  let morphQuizTarget = null;
  let morphQuizAnswered = null;
  let toneQuizTarget = null;
  let toneQuizAnswered = null;

  let roleplaySubtab = "sim";
  let activeScenarioId = EXTRAS.ROLEPLAY_SCENARIOS[0].id;
  let rpStepIdx = 0;
  let rpHistory = [];
  let activeStoryId = EXTRAS.GRADED_STORIES[0].id;
  let revealedStoryLines = {};
  let aiChatLangId = "de";
  let aiChatMessages = [];
  let aiBusy = false;

  let bankStarredOnly = false;
  let bankDrillActive = false;
  let bankDrillItems = [];
  let bankDrillIdx = 0;
  let bankDrillRevealed = false;

  let remainingSeconds = 0;
  let timerEndTime = null;
  let timerInterval = null;
  let pendingConfirmAction = null;

  // Build lookup of all built-in + custom vocab
  function getAllVocab() {
    const list = [];
    for (const lang of LANGUAGES) {
      for (let d = 1; d <= TOTAL_DAYS; d++) {
        const dayData = lang.days[d];
        if (!dayData) continue;
        const week = Math.ceil(d / 7);
        dayData.vocab.forEach((v, idx) => {
          list.push({
            key: `${lang.id}_d${d}_${idx}`,
            langId: lang.id,
            langCode: lang.langCode,
            day: d,
            week,
            vocabIndex: idx,
            target: v.target,
            speak: v.speak || null,
            translit: v.translit,
            meaning: v.meaning,
            example: v.example || ""
          });
        });
      }
    }
    for (const cp of state.customPhrases) {
      list.push(cp);
    }
    return list;
  }

  function findVocabByKey(key) {
    return getAllVocab().find((v) => v.key === key) || null;
  }

  // Helpers
  function t(key, ...args) {
    const pack = I18N[state.uiLang] || I18N.en;
    const val = pack[key] !== undefined ? pack[key] : I18N.en[key];
    return typeof val === "function" ? val(...args) : val;
  }

  function langDisplayName(lang) {
    return state.uiLang === "ar" && lang.nameAr ? lang.nameAr : lang.name;
  }

  function langDisplayRole(lang) {
    return state.uiLang === "ar" && lang.roleAr ? lang.roleAr : lang.role;
  }

  function langDisplayGuard(lang) {
    return state.uiLang === "ar" && lang.guardNoteAr ? lang.guardNoteAr : lang.guardNote;
  }

  function getSessionMinutes(lang) {
    if (state.twoMinMode) return 2;
    return (state.customMinutes && state.customMinutes[lang.id]) || lang.defaultMins;
  }

  function localDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function recordActivity(weight = 1, langId = null, mins = 0) {
    const today = localDateKey();
    if (!state.studyDates.includes(today)) {
      state.studyDates.push(today);
      state.studyDates.sort();
    }
    state.dailyActivity[today] = (state.dailyActivity[today] || 0) + weight;
    if (langId && mins > 0) {
      state.minutesLogged[langId] = (state.minutesLogged[langId] || 0) + mins;
    }
  }

  function computeStreak() {
    if (state.studyDates.length > 0) {
      const dateSet = new Set(state.studyDates);
      const cursor = new Date();
      cursor.setHours(12, 0, 0, 0);
      if (!dateSet.has(localDateKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
        if (!dateSet.has(localDateKey(cursor))) return 0;
      }
      let streak = 0;
      while (dateSet.has(localDateKey(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      }
      return streak;
    }
    let fallback = 0;
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (LANGUAGES.some((l) => state.days[d][l.id])) fallback++;
      else break;
    }
    return fallback;
  }

  function getRomanceCooldown(langId) {
    if (langId !== "fr" && langId !== "it") return { active: false, minsLeft: 0, otherLang: null };
    const otherId = langId === "fr" ? "it" : "fr";
    const ts = state.romanceTimestamps[otherId];
    if (!ts) return { active: false, minsLeft: 0, otherLang: null };
    const elapsed = Date.now() - ts;
    if (elapsed >= 0 && elapsed < ROMANCE_COOLDOWN_MS) {
      return {
        active: true,
        minsLeft: Math.max(1, Math.ceil((ROMANCE_COOLDOWN_MS - elapsed) / 60000)),
        otherLang: LANGUAGES.find((l) => l.id === otherId)
      };
    }
    return { active: false, minsLeft: 0, otherLang: null };
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(message, variant = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${variant}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3300);
  }

  function audioWarningHandler(kind, detail) {
    if (kind === "unsupported") showToast(t("toastSpeechUnsupported"), "warn");
    else if (kind === "fallback") showToast(t("toastVoiceFallback", detail), "warn");
    else if (kind === "no_human") showToast(state.uiLang === "ar" ? `لا يوجد تسجيل بشري بعد لـ "${detail}" — يمكنك رفعه من 🔊 Voices.` : `No real human recording found yet for "${detail}" — upload one in 🔊 Voices or turn off Strict Human-Only.`, "warn");
  }

  AUDIO.onSourceChange((info) => {
    if (!info) return;
    const label = info.isHuman ? `🎙 ${info.speaker}` : `🔊 ${info.speaker}`;
    const pill = document.getElementById("audioSourcePill");
    if (pill) pill.classList.add("hidden"); // Keep top canvas ultra-clean; source displays inside audio capsule!
    if (window.QL && window.QL.notifyAudio) {
      window.QL.notifyAudio({ subtitle: label, isPlaying: AUDIO.isPlaying ? AUDIO.isPlaying() : true });
    }
  });

  // Direct 5-Language Sidebar Dropdown Router (opens exact language + destination in 1 click!)
  window.openLanguageTrack = function openLanguageTrack(langId, dest) {
    try {
      if (dest === "youglish") {
        const samples = { en: "nevertheless", de: "Guten Tag", fr: "Bonjour", it: "Buongiorno", ru: "Здравствуйте", zh: "你好" };
        if (typeof window.openYouglishModal === "function") {
          window.openYouglishModal(langId || "en", samples[langId] || "hello");
        }
        return;
      }
      if (langId && typeof window.selectLanguage === "function") {
        window.selectLanguage(langId);
      } else if (langId) {
        currentLangId = langId;
        state.activeLang = langId;
        saveState();
      }
      if (langId && window.QATMO && typeof window.QATMO.syncToLanguage === "function") {
        window.QATMO.syncToLanguage(langId);
      }
      if (dest === "classics") {
        if (typeof window.switchView === "function") window.switchView("lounge");
        if (window.QL && typeof window.QL.setLang === "function") window.QL.setLang(langId);
        if (window.QL && typeof window.QL.setSubtab === "function") window.QL.setSubtab("classics");
        setTimeout(() => {
          if (window.QREADER && typeof window.QREADER.switchLanguage === "function") {
            window.QREADER.switchLanguage(langId);
          }
        }, 60);
      } else if (dest === "scripts") {
        if (typeof window.switchView === "function") window.switchView("scripts");
      } else if (dest === "langAcademy") {
        if (typeof window.switchView === "function") window.switchView("langAcademy");
      } else {
        if (typeof window.switchView === "function") window.switchView("curriculum");
      }
      if (typeof renderAll === "function") renderAll();
    } catch (_) {}
  };

  // Audio wrappers
  window.stopSpeech = function stopSpeech() {
    AUDIO.stopSpeech();
    AUDIO.stopRecognition();
  };

  window.speakText = function speakText(vocabIndex, rate) {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const item = (lang.days[state.activeDay] || lang.days[1]).vocab[vocabIndex];
    if (!item) return;
    AUDIO.speak(AUDIO.cleanTextForSpeech(item.target, item.speak), lang.langCode, rate, {
      langLabel: langDisplayName(lang),
      onWarning: audioWarningHandler
    });
  };

  window.speakPhraseRaw = function speakPhraseRaw(text, langCode, rate = 1.0) {
    AUDIO.speak(text, langCode, rate, { onWarning: audioWarningHandler });
  };

  window.speakBankItem = function speakBankItem(key, rate) {
    const entry = findVocabByKey(key);
    if (!entry) return;
    const lang = LANGUAGES.find((l) => l.id === entry.langId);
    AUDIO.speak(AUDIO.cleanTextForSpeech(entry.target, entry.speak), entry.langCode, rate, {
      langLabel: lang ? langDisplayName(lang) : "",
      onWarning: audioWarningHandler
    });
  };

  window.speakDialogueLine = function speakDialogueLine(lineIndex) {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const dayData = lang.days[state.activeDay] || lang.days[1];
    const line = dayData.dialogue && dayData.dialogue[lineIndex];
    if (!line) return;
    AUDIO.speak(line.target, lang.langCode, 0.92, { langLabel: langDisplayName(lang), onWarning: audioWarningHandler });
  };

  window.playAllVocab = function playAllVocab() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const dayData = lang.days[state.activeDay] || lang.days[1];
    AUDIO.stopSpeech();
    dayData.vocab.forEach((item) => {
      AUDIO.speak(AUDIO.cleanTextForSpeech(item.target, item.speak), lang.langCode, 0.94, {
        cancelPrevious: false,
        langLabel: langDisplayName(lang),
        onWarning: audioWarningHandler
      });
    });
  };

  window.playDialogue = function playDialogue() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const dayData = lang.days[state.activeDay] || lang.days[1];
    if (!dayData.dialogue) return;
    AUDIO.stopSpeech();
    dayData.dialogue.forEach((line) => {
      AUDIO.speak(line.target, lang.langCode, 0.92, {
        cancelPrevious: false,
        langLabel: langDisplayName(lang),
        onWarning: audioWarningHandler
      });
    });
  };

  // SRS Helpers
  function enrollKeysInSrs(keys) {
    let added = 0;
    for (const k of keys) {
      if (!state.srs[k]) {
        state.srs[k] = SRS.createCard(k);
        added++;
      }
    }
    return added;
  }

  function enrollSessionInSrs(langId, day) {
    const lang = LANGUAGES.find((l) => l.id === langId);
    if (!lang || !lang.days[day]) return 0;
    const keys = lang.days[day].vocab.map((_, i) => `${langId}_d${day}_${i}`);
    return enrollKeysInSrs(keys);
  }

  window.toggleSrsCard = function toggleSrsCard(key) {
    if (state.srs[key]) {
      delete state.srs[key];
    } else {
      state.srs[key] = SRS.createCard(key);
    }
    saveState();
    updateBadges();
    if (currentLangId && lessonStudyMode === "list") renderVocabList();
    if (activeView === "bank") renderBank();
    if (activeView === "srs") renderSrsView();
  };

  window.enrollDayIntoSrs = function enrollDayIntoSrs() {
    let count = 0;
    for (const lang of LANGUAGES) {
      count += enrollSessionInSrs(lang.id, state.activeDay);
    }
    saveState();
    updateBadges();
    renderSrsView();
    showToast(count > 0 ? `+${count} phrases added to SRS queue!` : "All Day phrases are already in SRS.", "ok");
  };

  function getDueSrsCards() {
    const now = Date.now();
    return Object.values(state.srs)
      .filter((c) => SRS.isDue(c, now) && findVocabByKey(c.key))
      .sort((a, b) => (a.dueAt || 0) - (b.dueAt || 0));
  }

  // Confirm Dialog
  function openConfirm(title, message, onConfirm, danger = false) {
    pendingConfirmAction = onConfirm;
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMessage").textContent = message;
    document.getElementById("confirmCancelBtn").textContent = t("confirmCancel");
    const okBtn = document.getElementById("confirmOkBtn");
    okBtn.textContent = t("confirmOk");
    okBtn.className = danger ? "danger-soft" : "navy";
    document.getElementById("confirmModal").classList.add("open");
  }

  window.closeConfirmModal = function closeConfirmModal() {
    pendingConfirmAction = null;
    document.getElementById("confirmModal").classList.remove("open");
  };

  window.runConfirmedAction = function runConfirmedAction() {
    const fn = pendingConfirmAction;
    window.closeConfirmModal();
    if (typeof fn === "function") fn();
  };

  // Global Controls
  window.toggleTheme = function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    if (window.QATMO && typeof window.QATMO.toggleDayNight === "function") {
      window.QATMO.toggleDayNight(state.theme === "dark" ? "night" : "day");
    }
  };

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = state.theme === "dark" ? t("themeLight") : t("themeDark");
  }

  window.toggleMode = function toggleMode() {
    state.twoMinMode = !state.twoMinMode;
    saveState();
    renderAll();
    if (currentLangId) {
      const lang = LANGUAGES.find((l) => l.id === currentLangId);
      if (lang) {
        stopTimer();
        remainingSeconds = getSessionMinutes(lang) * 60;
        document.getElementById("timerToggleBtn").textContent = t("start");
        renderTimer();
        document.getElementById("modalBadge").textContent = t("modalBadge", lang.order, state.activeDay, getSessionMinutes(lang));
      }
    }
  };

  window.toggleUiLang = function toggleUiLang() {
    state.uiLang = state.uiLang === "en" ? "ar" : "en";
    saveState();
    applyUiLanguage();
    renderAll();
    renderActiveSecondaryView();
    if (currentLangId) renderModalContent(false);
  };

  window.switchView = function switchView(view) {
    activeView = view;
    if (window.QATMO && typeof window.QATMO.syncToLanguage === "function") {
      if (view === "englishC1") window.QATMO.syncToLanguage("uk");
      else if (view === "university") window.QATMO.syncToLanguage("sa");
    }
    const views = {
      curriculum: ["curriculumView", "tabCurriculum"],
      srs: ["srsView", "tabSrs"],
      scripts: ["scriptsView", "tabScripts"],
      roleplay: ["roleplayView", "tabRoleplay"],
      reference: ["referenceView", "tabReference"],
      bank: ["bankView", "tabBank"],
      analytics: ["analyticsView", "tabAnalytics"],
      lounge: ["loungeView", "tabLounge"],
      labs: ["labsView", "tabLabs"],
      exclusives: ["exclusivesView", "tabExclusives"],
      lang100: ["lang100View", "tabLang100"],
      sunElite: ["sunEliteView", "tabSunElite"],
      englishC1: ["englishC1View", "tabEnglishC1"],
      super36: ["super36View", "tabSuper36"],
      langAcademy: ["langAcademyView", "tabLangAcademy"],
      university: ["universityView", "tabUniversity"]
    };
    for (const [key, [elId, tabId]] of Object.entries(views)) {
      const active = key === view;
      const el = document.getElementById(elId);
      if (el) el.classList.toggle("hidden", !active);
      const tab = document.getElementById(tabId);
      if (tab) {
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      }
    }
    document.querySelectorAll(".arc-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.arcView === view);
    });
    renderActiveSecondaryView();
  };

  function renderActiveSecondaryView() {
    if (activeView === "srs") renderSrsView();
    else if (activeView === "scripts") renderScriptsView();
    else if (activeView === "roleplay") renderRoleplayView();
    else if (activeView === "reference" && window.QuinqueSuite) window.QuinqueSuite.renderReferenceHub();
    else if (activeView === "bank") { populateBankFilterOptions(); renderBank(); }
    else if (activeView === "analytics") {
      renderAnalyticsView();
      if (window.QP && window.QP.renderAnalyticsExtras) window.QP.renderAnalyticsExtras();
    }
    else if (activeView === "lounge" && window.QL) window.QL.renderLounge();
    else if (activeView === "labs" && window.QP) window.QP.renderLabsView();
    else if (activeView === "exclusives") {
      if (window.QX) window.QX.renderExclusivesView();
      if (window.QW) window.QW.renderWorldSuite();
      if (window.QG) window.QG.renderNextGenHub();
    }
    else if (activeView === "lang100" && window.QML) window.QML.renderLang100View(document.getElementById("lang100Host"));
    else if (activeView === "sunElite" && window.QSE_LANG) window.QSE_LANG.renderView();
    else if (activeView === "englishC1" && window.QEN) window.QEN.renderView();
    else if (activeView === "super36" && window.Q36) window.Q36.renderView();
    else if (activeView === "langAcademy" && window.QLA) window.QLA.renderLangAcademyView(document.getElementById("langAcademyHost"));
    else if (activeView === "university" && window.QU) window.QU.renderUniversityView();
  }

  window.selectWeek = function selectWeek(weekNum) {
    if (weekNum < 1 || weekNum > TOTAL_WEEKS) return;
    const dayOffset = (state.activeDay - 1) % 7;
    state.activeDay = (weekNum - 1) * 7 + dayOffset + 1;
    saveState();
    renderAll();
  };

  window.selectDay = function selectDay(day) {
    if (day < 1 || day > TOTAL_DAYS) return;
    state.activeDay = day;
    saveState();
    renderAll();
  };

  window.prevDay = function prevDay() {
    if (state.activeDay > 1) window.selectDay(state.activeDay - 1);
  };

  window.nextDay = function nextDay() {
    if (state.activeDay < TOTAL_DAYS) window.selectDay(state.activeDay + 1);
  };

  window.promptCompleteDay = function promptCompleteDay() {
    const d = state.activeDay;
    openConfirm(t("confirmCompleteTitle"), t("confirmCompleteMsg", d), () => {
      for (const lang of LANGUAGES) {
        if (!state.days[d][lang.id]) {
          state.days[d][lang.id] = true;
          recordActivity(1, lang.id, getSessionMinutes(lang));
        }
        enrollSessionInSrs(lang.id, d);
      }
      saveState();
      renderAll();
      showToast(t("toastDayCompleted", d), "ok");
    });
  };

  window.promptResetCurrentDay = function promptResetCurrentDay() {
    const d = state.activeDay;
    openConfirm(t("confirmResetTitle"), t("confirmResetMsg", d), () => {
      for (const lang of LANGUAGES) state.days[d][lang.id] = false;
      saveState();
      renderAll();
      showToast(t("toastResetDone", d), "warn");
    }, true);
  };

  window.toggleLangDone = function toggleLangDone(langId) {
    const d = state.activeDay;
    const nextVal = !state.days[d][langId];
    state.days[d][langId] = nextVal;
    const lang = LANGUAGES.find((l) => l.id === langId);
    if (nextVal) {
      recordActivity(1, langId, lang ? getSessionMinutes(lang) : 5);
      enrollSessionInSrs(langId, d);
      if (langId === "fr" || langId === "it") {
        state.romanceTimestamps[langId] = Date.now();
        scheduleRomanceCooldownNotification(langId);
      }
      if (lang) showToast(t("toastSessionDone", langDisplayName(lang)), "ok");
    }
    saveState();
    renderAll();
    if (currentLangId === langId) updateModalStatus();
  };

  function scheduleRomanceCooldownNotification(finishedId) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const paired = finishedId === "fr" ? "Italian" : "French";
    setTimeout(() => {
      try {
        new Notification("مَدار | MADAR — Separation Complete", {
          body: `60 minutes passed! It's now safe to study ${paired} without cognate mix-up.`
        });
      } catch (e) {}
    }, ROMANCE_COOLDOWN_MS);
  }

  window.toggleStar = function toggleStar(key) {
    if (state.starred[key]) {
      delete state.starred[key];
    } else {
      state.starred[key] = true;
      enrollKeysInSrs([key]); // starring auto-enrolls into SRS
    }
    saveState();
    updateBadges();
    if (currentLangId) {
      if (lessonStudyMode === "list") renderVocabList();
      else if (lessonStudyMode === "cards") renderLessonFlashcard();
    }
    if (activeView === "bank") renderBank();
  };

  window.exportProgress = function exportProgress() {
    const payload = { app: "quinque-linguae-v4", exportedAt: new Date().toISOString(), state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quinque-linguae-backup-${localDateKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t("toastExported"), "ok");
  };

  window.importProgress = function importProgress(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || "{}"));
        const incoming = data.state || data;
        if (!incoming || !incoming.days) {
          showToast(t("toastImportInvalid"), "error");
          return;
        }
        state = sanitizeState(incoming);
        AUDIO.setConfig(state.audio);
        saveState();
        applyTheme();
        applyUiLanguage();
        renderAll();
        renderActiveSecondaryView();
        showToast(t("toastImported"), "ok");
      } catch (err) {
        showToast(t("toastImportError"), "error");
      } finally {
        event.target.value = "";
      }
    };
    reader.readAsText(file);
  };

  // Language & Badges Sync
  function applyUiLanguage() {
    const isAr = state.uiLang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    for (const [id, ar, en] of [
      ["arcNavEnglishC1", "🇬🇧 الإنجليزية → C1", "🇬🇧 English → C1"],
      ["arcNavSuper36", "🚀 مختبر الـ 600 تطبيق", "🚀 600 Apps Lab"],
      ["arcNavLangAcademy", "🎓 أكاديمية اللغات", "🎓 Language Academy"],
      ["arcNavSunElite", "🌟 استوديو النخبة", "🌟 Elite Studio"]
    ]) {
      const item = document.getElementById(id);
      if (item) item.textContent = isAr ? ar : en;
    }
    if (document.getElementById("qenSubTabs")) window.QEN?.renderView();
    const map = {
      archivePill: "archivePill",
      appSubtitle: "subtitle",
      lblStreak: "streak",
      lblArchive: "archive",
      lblTarget: "target",
      uiLangBtn: "uiToggle",
      exportBtn: "exportBtn",
      importBtn: "importBtn",
      tabCurriculumLabel: "tabCurriculum",
      tabSrsLabel: "tabSrs",
      tabScriptsLabel: "tabScripts",
      tabRoleplayLabel: "tabRoleplay",
      tabReferenceLabel: "tabReference",
      tabBankLabel: "tabBank",
      tabAnalyticsLabel: "tabAnalytics",
      prevDayBtn: "prevDay",
      nextDayBtn: "nextDay",
      lblLangsDone: "langsDone",
      completeDayBtn: "completeDayBtn",
      resetDayBtn: "resetDayBtn",
      srsTitle: "srsTitle",
      srsSubtitle: "srsSubtitle",
      srsSeedBtn: "srsSeedBtn",
      scriptsTitle: "scriptsTitle",
      scriptsSubtitle: "scriptsSubtitle",
      scriptSubAlpha: "scriptSubAlpha",
      scriptSubSyl: "scriptSubSyl",
      scriptSubRoots: "scriptSubRoots",
      scriptSubTones: "scriptSubTones",
      roleplayTitle: "roleplayTitle",
      roleplaySubtitle: "roleplaySubtitle",
      referenceTitle: "referenceTitle",
      referenceSubtitle: "referenceSubtitle",
      refSubDict: "refSubDict",
      refSubGrammar: "refSubGrammar",
      refSubMatrix: "refSubMatrix",
      refSubReader: "refSubReader",
      refSubCanvas: "refSubCanvas",
      tutorFabBtn: "tutorFab",
      tutorDrawerTitle: "tutorDrawerTitle",
      bankTitle: "bankTitle",
      bankSubtitle: "bankSubtitle",
      bankStarredFilterBtn: "bankStarredOnly",
      bankStopAudioBtn: "stopAudio",
      modalPrevDayBtn: "modalPrevDay",
      modalNextDayBtn: "modalNextDay",
      modalCloseBtn: "close",
      lblSessionTimer: "sessionTimer",
      timerResetBtn: "reset",
      lessonModeListBtn: "modeList",
      lessonModeCardsBtn: "modeCards",
      lessonModeDictBtn: "modeDict",
      lessonModeSpeakBtn: "modeSpeak",
      playAllBtn: "playAll",
      stopAudioBtn: "stopAudio",
      lblDailyVocab: "dailyVocab",
      lblMiniDialogue: "miniDialogue",
      playDialogueBtn: "listenDialogue",
      lblMasteryCheck: "masteryCheck",
      retryQuizBtn: "newQuizShuffle"
    };
    for (const [id, k] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el) el.textContent = t(k);
    }

    // Full bilingual EN <-> AR sync for Arc Sidebar, Voices button, Lounge & Pro Labs!
    const arcLabels = isAr ? {
      arcBrandSub: "النسخة الفاخرة #50",
      arcCmdLabel: "🔍 بحث شامل سريع...",
      arcSecMain: "المنصة الأساسية",
      arcNavCurriculum: "📚 المنهج اليومي",
      arcNavLounge: "📖 الصالون الثقافي",
      arcNavLabs: "🧬 المختبرات والانغماس",
      arcNavExclusives: "⭐ ميزات عالمية حصرية",
      arcNavUniversity: "🎓 الجامعة (Sec+ & GRC)",
      arcSecTools: "أدوات الإتقان",
      arcNavSrs: "🧠 المراجعة (SRS)",
      arcNavScripts: "🔤 الحروف والمقاطع",
      arcNavRoleplay: "🎭 المحادثة والقصص",
      arcNavReference: "📘 المرجع والقاموس",
      arcNavBank: "⭐ بنك المفردات",
      arcNavAnalytics: "📊 الإحصائيات",
      arcPomoTitle: "🍅 مؤقت التركيز",
      arcPomoReset: "↻ ضبط",
      arcZenBtn: "🧘 تركيز",
      arcThemeTitle: "🎨 لون الشريط",
      voiceBtn: "🔊 الأصوات",
      tabLoungeLabel: "📖 الصالون الثقافي (1000)",
      tabLabsLabel: "🧬 المختبرات والانغماس",
      tabExclusivesLabel: "⭐ الميزات العالمية (110)",
      tabUniversityLabel: "🎓 الجامعة (Sec+ & GRC)"
    } : {
      arcBrandSub: "Flagship Polyglot Studio",
      arcCmdLabel: "🔍 Quick Search...",
      arcSecMain: "Core Workspace",
      arcNavCurriculum: "📚 Daily Curriculum",
      arcNavLounge: "📖 Cultural Lounge",
      arcNavLabs: "🧬 Pro Labs & Culture",
      arcNavExclusives: "⭐ World Exclusives",
      arcNavUniversity: "🎓 Sec+ & GRC University",
      arcSecTools: "Mastery Tools",
      arcNavSrs: "🧠 SRS Review",
      arcNavScripts: "🔤 Scripts & Tones",
      arcNavRoleplay: "🎭 Roleplay & Stories",
      arcNavReference: "📘 Reference & Dict",
      arcNavBank: "⭐ Vocab Bank",
      arcNavAnalytics: "📊 Analytics & Studio",
      arcPomoTitle: "🍅 Focus Timer",
      arcPomoReset: "↻ Reset",
      arcZenBtn: "🧘 Zen",
      arcThemeTitle: "🎨 Rail Theme",
      voiceBtn: "🔊 Voices",
      tabLoungeLabel: "📖 Cultural Lounge (1000)",
      tabLabsLabel: "🧬 Pro Labs & Culture",
      tabExclusivesLabel: "⭐ World Exclusives (110)",
      tabUniversityLabel: "🎓 University (Sec+ & GRC)"
    };
    for (const [id, txt] of Object.entries(arcLabels)) {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    }
    if (window.QP && typeof window.QP.renderMasteryBento === "function") window.QP.renderMasteryBento();
    if (window.QL && typeof window.QL.renderCapsule === "function") window.QL.renderCapsule();
    if (activeView === "lounge" && window.QL) window.QL.renderLounge();
    if (activeView === "labs" && window.QP) window.QP.renderLabsView();
    if (activeView === "exclusives") {
      if (window.QX) window.QX.renderExclusivesView();
      if (window.QW) window.QW.renderWorldSuite();
      if (window.QG) window.QG.renderNextGenHub();
    }
    if (activeView === "university" && window.QU) window.QU.renderUniversityView();
    if (window.QSE && window.QSE.syncUiLang) window.QSE.syncUiLang();
    if (window.QW && window.QW.renderGlobalUtilities) window.QW.renderGlobalUtilities();
    if (activeView === "analytics" && window.QP && window.QP.renderAnalyticsExtras) window.QP.renderAnalyticsExtras();
    document.getElementById("bankSearch").placeholder = t("bankSearchPlaceholder");
    document.getElementById("bankDrillBtn").textContent = bankDrillActive ? t("bankDrillStop") : t("bankDrillStart");
    applyTheme();
    populateBankFilterOptions();
  }

  function updateBadges() {
    document.getElementById("starredCountBadge").textContent = `${Object.keys(state.starred).length} ★`;
    const dueCount = getDueSrsCards().length;
    const dueEl = document.getElementById("srsDueBadge");
    dueEl.textContent = String(dueCount);
    dueEl.classList.toggle("due", dueCount > 0);
  }

  // #6 LIVE PROGRESS BAR & SRS DUE BADGES INSIDE THE 5-LANGUAGE SIDEBAR ACCORDION
  function syncSidebarLangProgress() {
    try {
      const groups = document.querySelectorAll("#arcLangAccordion .arc-lang-group[data-lang-id]");
      if (!groups.length) return;
      const doneMap = (state && state.completed) || {};
      const srsStore = (window.QuinqueSRS && typeof window.QuinqueSRS.getDueCards === "function") ? window.QuinqueSRS : null;
      const readerRaw = (() => { try { return JSON.parse(localStorage.getItem("madar_classic_reader_v74") || "{}"); } catch (_) { return {}; } })();
      const doneChKeys = Object.keys(readerRaw.doneChapters || {}).filter((k) => readerRaw.doneChapters[k]);

      groups.forEach((grp) => {
        const lid = grp.getAttribute("data-lang-id");
        const sum = grp.querySelector(".arc-lang-summary");
        if (!lid || !sum) return;
        let doneDays = 0;
        for (let d = 1; d <= 28; d++) {
          if (doneMap[`${lid}_day_${d}`] || doneMap[`${lid}_${d}`]) doneDays++;
        }
        const chBonus = doneChKeys.filter((k) => k.startsWith(lid + "_")).length;
        const pct = Math.min(100, Math.round(((doneDays + chBonus * 0.5) / 28) * 100));
        let dueCount = 0;
        if (srsStore) {
          try { dueCount = srsStore.getDueCards(lid).length; } catch (_) {}
        }
        let meta = sum.querySelector(".arc-lang-prog-wrap");
        if (!meta) {
          meta = document.createElement("span");
          meta.className = "arc-lang-prog-wrap";
          const pill = sum.querySelector(".arc-lang-pill");
          if (pill) pill.before(meta);
          else sum.appendChild(meta);
        }
        meta.innerHTML = `<span class="arc-lang-pct">${pct}%</span>${dueCount > 0 ? `<span class="arc-lang-due-dot" title="${dueCount} بطاقة SRS مستحقة">${dueCount}</span>` : ""}`;
        let bar = grp.querySelector(".arc-lang-prog");
        if (!bar) {
          bar = document.createElement("div");
          bar.className = "arc-lang-prog";
          bar.innerHTML = `<div class="arc-lang-prog-fill"></div>`;
          sum.after(bar);
        }
        const fill = bar.querySelector(".arc-lang-prog-fill");
        if (fill) fill.style.width = `${Math.max(4, pct)}%`;
      });
    } catch (_) {}
  }

  // ==================== 1. CURRICULUM VIEW ====================
  function renderAll() {
    const d = state.activeDay;
    const activeWeek = Math.ceil(d / 7);
    const modeBtn = document.getElementById("modeBtn");
    if (modeBtn) {
      modeBtn.textContent = t("twoMinMode", state.twoMinMode);
      modeBtn.className = "arc-ctrl-btn" + (state.twoMinMode ? " active-mode active" : "");
    }

    updateBadges();
    syncSidebarLangProgress();
    const curYg = document.getElementById("curriculumYouglishHost");
    if (curYg && typeof window.renderYouglishBarHtml === "function") {
      const activeL = currentLangId || (state && state.activeLang) || "de";
      curYg.innerHTML = window.renderYouglishBarHtml(activeL);
    }

    // Week switcher pills
    const weekBar = document.getElementById("weekBar");
    weekBar.innerHTML = "";
    for (let w = 1; w <= TOTAL_WEEKS; w++) {
      const wm = WEEK_META[w];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "week-pill" + (w === activeWeek ? " active" : "");
      btn.textContent = wm ? (state.uiLang === "ar" ? wm.titleAr : wm.title) : t("weekShort", w);
      btn.onclick = () => window.selectWeek(w);
      weekBar.appendChild(btn);
    }

    // 7 Day pills for the active week
    const pills = document.getElementById("dayPills");
    pills.innerHTML = "";
    const startDay = (activeWeek - 1) * 7 + 1;
    const endDay = Math.min(TOTAL_DAYS, startDay + 6);
    for (let day = startDay; day <= endDay; day++) {
      const allDone = LANGUAGES.every((l) => state.days[day][l.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-pill" + (allDone ? " done" : "") + (d === day ? " active" : "");
      btn.textContent = `${t("dayLabel", day)}${allDone ? " ✓" : ""}`;
      btn.setAttribute("aria-current", d === day ? "page" : "false");
      btn.onclick = () => window.selectDay(day);
      pills.appendChild(btn);
    }

    document.getElementById("prevDayBtn").disabled = d <= 1;
    document.getElementById("nextDayBtn").disabled = d >= TOTAL_DAYS;

    let archiveDone = 0;
    for (let day = 1; day <= TOTAL_DAYS; day++) {
      for (const l of LANGUAGES) if (state.days[day][l.id]) archiveDone++;
    }

    const streak = computeStreak();
    const dayDoneCount = LANGUAGES.filter((l) => state.days[d][l.id]).length;
    const totalMins = LANGUAGES.reduce((s, l) => s + getSessionMinutes(l), 0);
    const doneMins = LANGUAGES.filter((l) => state.days[d][l.id]).reduce((s, l) => s + getSessionMinutes(l), 0);

    document.getElementById("streakStat").textContent = `${streak} ${streak === 1 ? t("daySingular") : t("dayPlural")}`;
    document.getElementById("archiveStat").textContent = `${archiveDone} / ${TOTAL_DAYS * LANGUAGES.length} ${t("sessions")}`;
    document.getElementById("targetStat").textContent = `${totalMins} ${t("mins")}`;

    const meta = DAY_META[d] || DAY_META[1];
    document.getElementById("folioKicker").textContent = t("folioKicker", activeWeek, d);
    document.getElementById("folioTitle").textContent = state.uiLang === "ar" ? meta.titleAr : meta.title;
    document.getElementById("folioDesc").textContent = state.uiLang === "ar" ? meta.descAr : meta.desc;
    document.getElementById("dayDoneNum").textContent = `${dayDoneCount} / ${LANGUAGES.length}`;
    document.getElementById("minsSummary").textContent = t("minsSummary", doneMins, totalMins, d);
    document.getElementById("dayProgressBar").style.width = `${(dayDoneCount / LANGUAGES.length) * 100}%`;

    const frCd = getRomanceCooldown("fr");
    const itCd = getRomanceCooldown("it");
    const sepBanner = document.getElementById("separationBanner");
    if (frCd.active) {
      sepBanner.textContent = t("separationCooldown", langDisplayName(frCd.otherLang), frCd.minsLeft);
      sepBanner.classList.add("active-cooldown");
    } else if (itCd.active) {
      sepBanner.textContent = t("separationCooldown", langDisplayName(itCd.otherLang), itCd.minsLeft);
      sepBanner.classList.add("active-cooldown");
    } else {
      sepBanner.textContent = t("separationDefault");
      sepBanner.classList.remove("active-cooldown");
    }

    const grid = document.getElementById("cardsGrid");
    grid.innerHTML = "";
    for (const lang of LANGUAGES) {
      const mins = getSessionMinutes(lang);
      const done = Boolean(state.days[d][lang.id]);
      const isRomance = lang.id === "fr" || lang.id === "it";
      const cd = getRomanceCooldown(lang.id);
      const dayData = lang.days[d] || lang.days[1];
      const score = state.quizScores[d] && state.quizScores[d][lang.id];

      const card = document.createElement("article");
      card.className = "card flag-wm" + (done ? " completed" : "") + (isRomance ? " romance-guard" : "");
      card.dataset.lang = lang.id;
      card.innerHTML = `
        <div>
          <div class="card-top">
            <div>
              <span class="slot-tag">${escapeHtml(t("slotTag", lang.order, d))}</span>
              <h3>${escapeHtml(langDisplayName(lang))}</h3>
            </div>
            <span class="mins-badge">${mins} ${escapeHtml(t("minShort"))}</span>
          </div>
          <p class="role">${escapeHtml(langDisplayRole(lang))}</p>
          <div class="card-meta-row">
            <span class="mini-pill">${escapeHtml(t("phrasesCount", dayData.vocab.length))}</span>
            ${score ? `<span class="mini-pill quiz-ok">${escapeHtml(t("quizBest", score.best, score.total))}</span>` : ""}
          </div>
          ${lang.guardNote ? `<div class="guard-note ${cd.active ? "cooldown-hit" : ""}">${escapeHtml(cd.active ? t("separationCooldown", langDisplayName(cd.otherLang), cd.minsLeft) : langDisplayGuard(lang))}</div>` : ""}
        </div>
        <div class="card-actions">
          <button type="button" class="navy" onclick="openLesson('${lang.id}')">${escapeHtml(t("openSession"))}</button>
          <button type="button" onclick="toggleLangDone('${lang.id}')">${escapeHtml(done ? t("unmark") : t("markDone"))}</button>
          <span class="status-txt ${done ? "done" : ""}">${escapeHtml(done ? t("completed") : t("pending"))}</span>
        </div>
      `;
      grid.appendChild(card);
    }
    if (window.QP && typeof window.QP.renderMasteryBento === "function") {
      window.QP.renderMasteryBento();
    }
  }

  // ==================== LESSON MODAL (4 PRACTICE MODES + QUIZ) ====================
  window.openLesson = function openLesson(langId) {
    const lang = LANGUAGES.find((l) => l.id === langId);
    if (!lang) return;
    currentLangId = langId;
    lessonStudyMode = "list";
    lessonFlashIdx = 0;
    lessonFlashRevealed = false;
    dictIdx = 0;
    dictBuiltWords = [];
    dictFeedback = null;
    speakIdx = 0;
    speakListening = false;
    speakResult = null;

    stopTimer();
    window.stopSpeech();
    remainingSeconds = getSessionMinutes(lang) * 60;
    document.getElementById("timerToggleBtn").textContent = t("start");
    renderTimer();

    renderModalContent(true);
    document.getElementById("lessonModal").classList.add("open");

    // Pre-decode all lesson phrases into RAM buffers immediately for 0.0ms click audio!
    const dayData = lang.days[state.activeDay] || lang.days[1];
    if (dayData && Array.isArray(dayData.vocab)) {
      AUDIO.preloadBatch(dayData.vocab.map((v) => ({ text: v.target, speak: v.speak, lang: lang.langCode })));
    }
  };

  function renderModalContent(rebuildQuiz) {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const d = state.activeDay;
    const dayData = lang.days[d] || lang.days[1];

    document.getElementById("modalBadge").textContent = t("modalBadge", lang.order, d, getSessionMinutes(lang));
    document.getElementById("modalTitle").textContent = langDisplayName(lang);
    document.getElementById("modalNote").textContent = dayData.note;
    const lessonModalEl = document.querySelector("#lessonModal .modal");
    if (lessonModalEl) {
      lessonModalEl.dataset.lang = lang.id;
      lessonModalEl.classList.add("flag-wm", "flag-wm-modal");
    }
    document.getElementById("modalPrevDayBtn").disabled = d <= 1;
    document.getElementById("modalNextDayBtn").disabled = d >= TOTAL_DAYS;

    const cd = getRomanceCooldown(lang.id);
    const cdBanner = document.getElementById("modalCooldownBanner");
    if (cd.active) {
      cdBanner.textContent = t("modalCooldown", langDisplayName(cd.otherLang), cd.minsLeft);
      cdBanner.classList.remove("hidden");
    } else {
      cdBanner.classList.add("hidden");
    }

    updateLessonStudyModeUI();
    renderVocabList();
    renderDialogue();
    if (lessonStudyMode === "cards") renderLessonFlashcard();
    if (lessonStudyMode === "dictation") renderDictationPanel();
    if (lessonStudyMode === "speaking") renderSpeakingPanel();
    if (rebuildQuiz) buildLessonQuiz(lang, dayData);
    else renderLessonQuiz();
    updateModalStatus();
  }

  window.setLessonStudyMode = function setLessonStudyMode(mode) {
    lessonStudyMode = mode;
    lessonFlashRevealed = false;
    dictFeedback = null;
    speakResult = null;
    AUDIO.stopRecognition();
    updateLessonStudyModeUI();
    if (mode === "cards") renderLessonFlashcard();
    else if (mode === "dictation") renderDictationPanel();
    else if (mode === "speaking") renderSpeakingPanel();
  };

  function updateLessonStudyModeUI() {
    const modes = {
      list: ["lessonListPanel", "lessonModeListBtn"],
      cards: ["lessonFlashcardPanel", "lessonModeCardsBtn"],
      dictation: ["lessonDictationPanel", "lessonModeDictBtn"],
      speaking: ["lessonSpeakingPanel", "lessonModeSpeakBtn"]
    };
    for (const [m, [panelId, btnId]] of Object.entries(modes)) {
      const on = m === lessonStudyMode;
      document.getElementById(panelId).classList.toggle("hidden", !on);
      document.getElementById(btnId).classList.toggle("active", on);
    }
  }

  function renderVocabList() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const d = state.activeDay;
    const dayData = lang.days[d] || lang.days[1];
    const vocabList = document.getElementById("vocabList");
    vocabList.innerHTML = "";

    dayData.vocab.forEach((item, idx) => {
      const key = `${lang.id}_d${d}_${idx}`;
      const starred = Boolean(state.starred[key]);
      const inSrs = Boolean(state.srs[key]);
      const row = document.createElement("div");
      row.className = "vocab-item";
      row.innerHTML = `
        <div>
          <div class="target-word ltr-text">${escapeHtml(item.target)}</div>
          <div class="translit ltr-text">${escapeHtml(item.translit)}</div>
          <div class="meaning">${escapeHtml(item.meaning)}</div>
          ${item.example ? `<div class="example-line ltr-text">${escapeHtml(item.example)}</div>` : ""}
        </div>
        <div class="audio-btns">
          <button type="button" class="mini" onclick="speakText(${idx}, 1.0)">1.0x</button>
          <button type="button" class="mini" onclick="speakText(${idx}, 0.7)">0.7x</button>
          <button type="button" class="mini" title="Hear native speakers on Forvo" onclick="openNativeLookup('forvo', '${lang.id}', '${escapeHtml(AUDIO.cleanTextForSpeech(item.target, item.speak)).replace(/'/g, "\\'")}')">Forvo</button>
          <button type="button" class="mini" title="Hear real YouTube natives on YouGlish" onclick="openNativeLookup('youglish', '${lang.id}', '${escapeHtml(AUDIO.cleanTextForSpeech(item.target, item.speak)).replace(/'/g, "\\'")}')">YouGlish</button>
          <button type="button" class="mini" title="Request/find human recording on RhinoSpike" onclick="openNativeLookup('rhinospike', '${lang.id}', '${escapeHtml(AUDIO.cleanTextForSpeech(item.target, item.speak)).replace(/'/g, "\\'")}')">RhinoSpike</button>
          <button type="button" class="mini ${inSrs ? "active-mode" : ""}" onclick="toggleSrsCard('${key}')">${escapeHtml(inSrs ? t("inSrs") : t("addToSrs"))}</button>
          <button type="button" class="star-btn ${starred ? "starred" : ""}" onclick="toggleStar('${key}')">${starred ? "★" : "☆"}</button>
        </div>
      `;
      vocabList.appendChild(row);
    });
  }

  function renderDialogue() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const dayData = lang.days[state.activeDay] || lang.days[1];
    const head = document.getElementById("dialogueHead");
    const box = document.getElementById("dialogueBox");
    if (!dayData.dialogue || !dayData.dialogue.length) {
      head.classList.add("hidden");
      box.classList.add("hidden");
      return;
    }
    head.classList.remove("hidden");
    box.classList.remove("hidden");
    box.innerHTML = "";
    dayData.dialogue.forEach((line, idx) => {
      const row = document.createElement("div");
      row.className = "dialogue-row";
      row.innerHTML = `
        <div class="dialogue-main">
          <span class="speaker-badge">${escapeHtml(line.speaker)}</span>
          <div>
            <div class="target-word ltr-text" style="font-size:0.95rem;">${escapeHtml(line.target)}</div>
            <div class="translit ltr-text">${escapeHtml(line.translit)}</div>
            <div class="meaning">${escapeHtml(line.meaning)}</div>
          </div>
        </div>
        <button type="button" class="mini" onclick="speakDialogueLine(${idx})">▶</button>
      `;
      box.appendChild(row);
    });
  }

  function renderLessonFlashcard() {
    const host = document.getElementById("lessonFlashcardPanel");
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const d = state.activeDay;
    const vocab = (lang.days[d] || lang.days[1]).vocab;
    if (!vocab.length) return;
    if (lessonFlashIdx >= vocab.length) lessonFlashIdx = 0;

    const item = vocab[lessonFlashIdx];
    const key = `${lang.id}_d${d}_${lessonFlashIdx}`;
    const starred = Boolean(state.starred[key]);
    const card = state.srs[key] || SRS.createCard(key);
    const isAr = state.uiLang === "ar";

    host.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flashcard-progress">${escapeHtml(t("cardCounter", lessonFlashIdx + 1, vocab.length))}</div>
        <div class="flashcard-face" onclick="flipLessonFlashcard()">
          <div class="flashcard-target ltr-text">${escapeHtml(item.target)}</div>
          ${lessonFlashRevealed ? `
            <div class="flashcard-answer">
              <div class="translit ltr-text">${escapeHtml(item.translit)}</div>
              <div class="meaning" style="margin-top:4px; font-size:0.95rem; color:var(--ink);">${escapeHtml(item.meaning)}</div>
              ${item.example ? `<div class="example-line ltr-text">${escapeHtml(item.example)}</div>` : ""}
            </div>
          ` : `<div class="flashcard-hint">${escapeHtml(t("revealHint"))}</div>`}
        </div>
        <div class="flashcard-controls">
          <button type="button" onclick="stepLessonFlashcard(-1)">${escapeHtml(t("prevCard"))}</button>
          <button type="button" class="navy" onclick="flipLessonFlashcard()">${escapeHtml(lessonFlashRevealed ? t("hideBtn") : t("revealBtn"))}</button>
          <button type="button" onclick="speakText(${lessonFlashIdx}, 1.0)">1.0x</button>
          <button type="button" onclick="speakText(${lessonFlashIdx}, 0.7)">0.7x</button>
          <button type="button" class="star-btn ${starred ? "starred" : ""}" onclick="toggleStar('${key}')">${starred ? "★" : "☆"}</button>
          <button type="button" onclick="stepLessonFlashcard(1)">${escapeHtml(t("nextCard"))}</button>
        </div>
        ${lessonFlashRevealed ? `
          <div class="srs-rating-row">
            <button type="button" class="srs-rate-btn again" onclick="rateLessonCard('${key}', 1)"><span>${escapeHtml(t("srsAgain"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 1, isAr)}</span></button>
            <button type="button" class="srs-rate-btn hard" onclick="rateLessonCard('${key}', 2)"><span>${escapeHtml(t("srsHard"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 2, isAr)}</span></button>
            <button type="button" class="srs-rate-btn good" onclick="rateLessonCard('${key}', 3)"><span>${escapeHtml(t("srsGood"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 3, isAr)}</span></button>
            <button type="button" class="srs-rate-btn easy" onclick="rateLessonCard('${key}', 4)"><span>${escapeHtml(t("srsEasy"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 4, isAr)}</span></button>
          </div>
        ` : ""}
      </div>
    `;
  }

  window.rateLessonCard = function rateLessonCard(key, quality) {
    const existing = state.srs[key] || SRS.createCard(key);
    state.srs[key] = SRS.reviewCard(existing, quality);
    recordActivity(1);
    saveState();
    updateBadges();
    AUDIO.playChime(quality >= 3 ? "correct" : "wrong");
    window.stepLessonFlashcard(1);
  };

  window.flipLessonFlashcard = function flipLessonFlashcard() {
    lessonFlashRevealed = !lessonFlashRevealed;
    renderLessonFlashcard();
  };

  window.stepLessonFlashcard = function stepLessonFlashcard(delta) {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const len = (lang.days[state.activeDay] || lang.days[1]).vocab.length;
    lessonFlashIdx = (lessonFlashIdx + delta + len) % len;
    lessonFlashRevealed = false;
    renderLessonFlashcard();
  };

  // Mode 3: Listening & Dictation + Word Bank Builder
  function renderDictationPanel() {
    const host = document.getElementById("lessonDictationPanel");
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const vocab = (lang.days[state.activeDay] || lang.days[1]).vocab;
    if (dictIdx >= vocab.length) dictIdx = 0;
    const item = vocab[dictIdx];
    const cleanTarget = AUDIO.cleanTextForSpeech(item.target, item.speak);
    const tokens = lang.id === "zh" ? [...cleanTarget.replace(/\s+/g, "")] : cleanTarget.split(/\s+/).filter(Boolean);
    const scrambled = shuffleArray(tokens);

    host.innerHTML = `
      <div class="practice-card">
        <div class="section-head">
          <div class="section-title">Listening &amp; Dictation (${dictIdx + 1} / ${vocab.length})</div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="mini" onclick="stepDictation(-1)">‹ Prev</button>
            <button type="button" class="mini" onclick="stepDictation(1)">Next ›</button>
          </div>
        </div>
        <p class="subtitle" style="margin-bottom:10px;">Listen to the phrase, then type it OR click the scrambled word chips below. Meaning: <strong>${escapeHtml(item.meaning)}</strong></p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
          <button type="button" class="navy" onclick="speakText(${dictIdx}, 1.0)">▶ Listen (1.0x)</button>
          <button type="button" onclick="speakText(${dictIdx}, 0.68)">🐢 Listen Slow (0.7x)</button>
        </div>
        <input id="dictInput" class="input-field ltr-text" style="width:100%; font-size:1rem; padding:10px 12px;" placeholder="Type or assemble what you heard..." value="${escapeHtml(dictBuiltWords.join(lang.id === "zh" ? "" : " "))}" />
        ${window.QuinqueSuite ? window.QuinqueSuite.renderVirtualKeyboard(lang.id, "dictInput") : ""}
        <div class="word-bank ltr-text" id="dictWordBank">
          ${scrambled.map((tok) => `<button type="button" class="word-chip" onclick="appendDictWord('${escapeHtml(tok).replace(/'/g, "\\'")}')">${escapeHtml(tok)}</button>`).join("")}
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
          <button type="button" class="navy" onclick="checkDictation()">Check Answer</button>
          <button type="button" onclick="clearDictation()">Clear</button>
          <button type="button" onclick="revealDictation()">Show Solution</button>
        </div>
        ${dictFeedback ? `<div class="chat-feedback ${dictFeedback.ok ? "ok" : "warn"}" style="margin-top:12px;">${escapeHtml(dictFeedback.msg)}</div>` : ""}
      </div>
    `;
  }

  window.appendDictWord = function appendDictWord(tok) {
    const inp = document.getElementById("dictInput");
    const sep = currentLangId === "zh" ? "" : " ";
    const cur = inp ? inp.value.trim() : "";
    const next = cur ? cur + sep + tok : tok;
    if (inp) inp.value = next;
  };

  window.clearDictation = function clearDictation() {
    dictBuiltWords = [];
    dictFeedback = null;
    const inp = document.getElementById("dictInput");
    if (inp) inp.value = "";
    renderDictationPanel();
  };

  window.checkDictation = function checkDictation() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const item = (lang.days[state.activeDay] || lang.days[1]).vocab[dictIdx];
    const inp = document.getElementById("dictInput");
    const typed = inp ? inp.value : "";
    const expected = AUDIO.cleanTextForSpeech(item.target, item.speak);
    const score = AUDIO.similarityScore(expected, typed);
    if (score >= 85) {
      AUDIO.playChime("correct");
      dictFeedback = { ok: true, msg: `✓ Great match (${score}%)! Exact: ${item.target} (${item.translit})` };
    } else {
      AUDIO.playChime("wrong");
      dictFeedback = { ok: false, msg: `Accuracy ${score}%. Listen again or try assembling the word chips!` };
    }
    dictBuiltWords = typed ? [typed] : [];
    renderDictationPanel();
  };

  window.revealDictation = function revealDictation() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const item = (lang.days[state.activeDay] || lang.days[1]).vocab[dictIdx];
    dictFeedback = { ok: true, msg: `Solution: ${item.target} — ${item.translit}` };
    renderDictationPanel();
  };

  window.stepDictation = function stepDictation(delta) {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const len = (lang.days[state.activeDay] || lang.days[1]).vocab.length;
    dictIdx = (dictIdx + delta + len) % len;
    dictBuiltWords = [];
    dictFeedback = null;
    renderDictationPanel();
  };

  // Mode 4: Speaking & Pronunciation Mic Evaluation
  function renderSpeakingPanel() {
    const host = document.getElementById("lessonSpeakingPanel");
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    const vocab = (lang.days[state.activeDay] || lang.days[1]).vocab;
    if (speakIdx >= vocab.length) speakIdx = 0;
    const item = vocab[speakIdx];
    const supported = AUDIO.supportsRecognition();

    host.innerHTML = `
      <div class="practice-card" style="text-align:center;">
        <div class="section-head">
          <div class="section-title">Speaking Pronunciation Studio (${speakIdx + 1} / ${vocab.length})</div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="mini" onclick="stepSpeaking(-1)">‹ Prev</button>
            <button type="button" class="mini" onclick="stepSpeaking(1)">Next ›</button>
          </div>
        </div>
        <div class="flashcard-target ltr-text" style="margin:10px 0 4px;">${escapeHtml(item.target)}</div>
        <div class="translit ltr-text">${escapeHtml(item.translit)}</div>
        <div class="meaning" style="margin-bottom:14px;">${escapeHtml(item.meaning)}</div>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" onclick="speakText(${speakIdx}, 0.85)">▶ Hear Model</button>
          ${supported
            ? `<button type="button" class="navy mic-btn ${speakListening ? "recording" : ""}" onclick="triggerPronunciationCheck()">${speakListening ? "● Listening..." : "🎙 Speak & Score"}</button>`
            : `<span class="mini-pill">Speech Recognition requires Chrome / Edge / Safari with mic access</span>`}
        </div>
        ${speakResult ? `
          <div style="margin-top:14px; padding:12px; border-radius:10px; background:var(--paper); border:1px solid var(--gold-border);">
            <div style="font-size:0.82rem; color:var(--muted);">Heard: <strong class="ltr-text">${escapeHtml(speakResult.transcript)}</strong></div>
            <div class="score-meter" style="color:${speakResult.score >= 75 ? "var(--ok)" : "var(--crimson)"};">${speakResult.score}% Match</div>
          </div>
        ` : ""}
      </div>
    `;
  }

  window.triggerPronunciationCheck = function triggerPronunciationCheck() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    if (speakListening) {
      AUDIO.stopRecognition();
      speakListening = false;
      renderSpeakingPanel();
      return;
    }
    const item = (lang.days[state.activeDay] || lang.days[1]).vocab[speakIdx];
    const expected = AUDIO.cleanTextForSpeech(item.target, item.speak);
    AUDIO.startPronunciationCheck(lang.langCode, expected, {
      onStart: () => {
        speakListening = true;
        speakResult = null;
        renderSpeakingPanel();
      },
      onResult: (transcript, score) => {
        speakListening = false;
        speakResult = { transcript, score };
        AUDIO.playChime(score >= 75 ? "correct" : "wrong");
        renderSpeakingPanel();
      },
      onError: (err) => {
        speakListening = false;
        showToast(err === "not-allowed" ? "Microphone permission denied." : `Speech check: ${err}`, "warn");
        renderSpeakingPanel();
      },
      onEnd: () => {
        speakListening = false;
        renderSpeakingPanel();
      }
    });
  };

  window.stepSpeaking = function stepSpeaking(delta) {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    AUDIO.stopRecognition();
    const len = (lang.days[state.activeDay] || lang.days[1]).vocab.length;
    speakIdx = (speakIdx + delta + len) % len;
    speakListening = false;
    speakResult = null;
    renderSpeakingPanel();
  };

  // Multi-Question Quiz
  function buildLessonQuiz(lang, dayData) {
    const questions = [];
    const curated = Array.isArray(dayData.quizzes) ? dayData.quizzes : [];
    curated.forEach((cq) => {
      const mapped = cq.options.map((text, idx) => ({ text, isCorrect: idx === cq.answer }));
      const shuffled = shuffleArray(mapped);
      questions.push({ q: cq.q, options: shuffled.map((o) => o.text), answer: shuffled.findIndex((o) => o.isCorrect) });
    });

    const vocabPool = shuffleArray(dayData.vocab);
    if (vocabPool.length >= 3) {
      const v1 = vocabPool[0];
      const d1 = shuffleArray(dayData.vocab.filter((v) => v.target !== v1.target)).slice(0, 2);
      const opts1 = shuffleArray([{ text: v1.meaning, isCorrect: true }, ...d1.map((x) => ({ text: x.meaning, isCorrect: false }))]);
      questions.push({ q: t("quizPromptMeaning", v1.target), options: opts1.map((o) => o.text), answer: opts1.findIndex((o) => o.isCorrect) });

      const v2 = vocabPool[1];
      const d2 = shuffleArray(dayData.vocab.filter((v) => v.target !== v2.target)).slice(0, 2);
      const opts2 = shuffleArray([{ text: v2.target, isCorrect: true }, ...d2.map((x) => ({ text: x.target, isCorrect: false }))]);
      questions.push({ q: t("quizPromptTarget", v2.meaning), options: opts2.map((o) => o.text), answer: opts2.findIndex((o) => o.isCorrect) });
    }
    currentQuizItems = questions;
    currentQuizAnswers = {};
    renderLessonQuiz();
  }

  window.rebuildLessonQuiz = function rebuildLessonQuiz() {
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    if (!lang) return;
    buildLessonQuiz(lang, lang.days[state.activeDay] || lang.days[1]);
  };

  function renderLessonQuiz() {
    const quizBox = document.getElementById("quizBox");
    const total = currentQuizItems.length;
    const answeredKeys = Object.keys(currentQuizAnswers);
    const correctCount = answeredKeys.reduce((acc, qIdx) => acc + (currentQuizAnswers[qIdx] === currentQuizItems[Number(qIdx)].answer ? 1 : 0), 0);

    quizBox.innerHTML = `<div class="quiz-header-row"><span>${escapeHtml(t("quizScore", correctCount, answeredKeys.length, total))}</span></div>`;
    currentQuizItems.forEach((item, qIdx) => {
      const chosen = currentQuizAnswers[qIdx];
      const wrap = document.createElement("div");
      wrap.className = "quiz-item";
      const qTitle = document.createElement("div");
      qTitle.className = "quiz-q";
      qTitle.textContent = `${qIdx + 1}. ${item.q}`;
      wrap.appendChild(qTitle);

      const optsDiv = document.createElement("div");
      optsDiv.className = "quiz-options";
      item.options.forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "opt-btn";
        btn.textContent = opt;
        if (chosen !== undefined) {
          if (optIdx === item.answer) btn.classList.add("correct");
          else if (optIdx === chosen && chosen !== item.answer) btn.classList.add("wrong");
        }
        btn.onclick = () => answerQuizQuestion(qIdx, optIdx);
        optsDiv.appendChild(btn);
      });
      wrap.appendChild(optsDiv);
      quizBox.appendChild(wrap);
    });
  }

  function answerQuizQuestion(qIdx, optIdx) {
    currentQuizAnswers[qIdx] = optIdx;
    AUDIO.playChime(optIdx === currentQuizItems[qIdx].answer ? "correct" : "wrong");
    renderLessonQuiz();
    if (Object.keys(currentQuizAnswers).length === currentQuizItems.length && currentLangId) {
      const correctCount = currentQuizItems.reduce((acc, q, i) => acc + (currentQuizAnswers[i] === q.answer ? 1 : 0), 0);
      const d = state.activeDay;
      if (!state.quizScores[d]) state.quizScores[d] = {};
      const prev = state.quizScores[d][currentLangId];
      if (!prev || correctCount >= prev.best) {
        state.quizScores[d][currentLangId] = { best: correctCount, total: currentQuizItems.length };
        saveState();
        renderAll();
      }
    }
  }

  window.stepModalDay = function stepModalDay(delta) {
    if (!currentLangId) return;
    const targetDay = state.activeDay + delta;
    if (targetDay < 1 || targetDay > TOTAL_DAYS) return;
    window.stopSpeech();
    window.selectDay(targetDay);
    window.openLesson(currentLangId);
  };

  function updateModalStatus() {
    if (!currentLangId) return;
    const done = Boolean(state.days[state.activeDay][currentLangId]);
    const el = document.getElementById("modalStatus");
    el.textContent = done ? t("completedOnDay", state.activeDay) : t("notCompletedYet");
    el.className = "status-txt" + (done ? " done" : "");
    const btn = document.getElementById("modalToggleDoneBtn");
    btn.textContent = done ? t("unmarkSession") : t("markSessionComplete");
    btn.className = done ? "" : "navy";
  }

  window.markCompleted = function markCompleted() {
    if (currentLangId) window.toggleLangDone(currentLangId);
  };

  // Timer
  function renderTimer() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    document.getElementById("timerDisplay").textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  window.toggleTimer = function toggleTimer() {
    const btn = document.getElementById("timerToggleBtn");
    if (timerInterval) {
      stopTimer();
      btn.textContent = t("resume");
      return;
    }
    if (remainingSeconds <= 0) {
      const lang = LANGUAGES.find((l) => l.id === currentLangId);
      remainingSeconds = (lang ? getSessionMinutes(lang) : 5) * 60;
    }
    timerEndTime = Date.now() + remainingSeconds * 1000;
    btn.textContent = t("pause");
    timerInterval = setInterval(() => {
      const left = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));
      remainingSeconds = left;
      renderTimer();
      if (left <= 0) {
        stopTimer();
        btn.textContent = t("start");
        AUDIO.playChime("complete");
        if (currentLangId && !state.days[state.activeDay][currentLangId]) {
          window.toggleLangDone(currentLangId);
        }
        const lang = LANGUAGES.find((l) => l.id === currentLangId);
        if (lang) showToast(t("toastTimerDone", langDisplayName(lang)), "ok");
      }
    }, 250);
  };

  window.resetTimer = function resetTimer() {
    stopTimer();
    const lang = LANGUAGES.find((l) => l.id === currentLangId);
    remainingSeconds = (lang ? getSessionMinutes(lang) : 5) * 60;
    document.getElementById("timerToggleBtn").textContent = t("start");
    renderTimer();
  };

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    timerEndTime = null;
  }

  window.closeModal = function closeModal() {
    stopTimer();
    window.stopSpeech();
    document.getElementById("lessonModal").classList.remove("open");
    currentLangId = null;
  };

  window.backdropClose = function backdropClose(e) {
    if (e.target.id === "lessonModal") window.closeModal();
  };

  // ==================== 2. SRS SPACED REPETITION VIEW ====================
  function renderSrsView() {
    const allCards = Object.values(state.srs);
    srsQueue = getDueSrsCards();
    let learning = 0;
    let mastered = 0;
    for (const c of allCards) {
      const lvl = SRS.getMasteryLevel(c);
      if (lvl === "mastered") mastered++;
      else if (lvl === "learning" || lvl === "reviewing") learning++;
    }

    document.getElementById("srsStatsGrid").innerHTML = `
      <div class="count-box"><div class="num" style="color:var(--crimson);">${srsQueue.length}</div><div class="lbl">${escapeHtml(t("srsDue"))}</div></div>
      <div class="count-box"><div class="num" style="color:var(--gold-dark);">${learning}</div><div class="lbl">${escapeHtml(t("srsLearning"))}</div></div>
      <div class="count-box"><div class="num" style="color:var(--ok);">${mastered}</div><div class="lbl">${escapeHtml(t("srsMastered"))}</div></div>
      <div class="count-box"><div class="num">${allCards.length}</div><div class="lbl">${escapeHtml(t("srsTotal"))}</div></div>
    `;

    const host = document.getElementById("srsReviewHost");
    if (!srsQueue.length) {
      host.innerHTML = `<div class="empty-state">${escapeHtml(t("srsAllCaughtUp"))}</div>`;
      return;
    }

    const card = srsQueue[0];
    const item = findVocabByKey(card.key);
    const lang = LANGUAGES.find((l) => l.id === item.langId);
    const isAr = state.uiLang === "ar";

    host.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flashcard-progress">${srsQueue.length} ${escapeHtml(t("srsDue"))} • ${escapeHtml(lang ? langDisplayName(lang) : item.langId)} ${item.day ? `• ${escapeHtml(t("dayLabel", item.day))}` : ""}</div>
        <div class="flashcard-face" onclick="flipSrsCard()">
          <div class="flashcard-target ltr-text">${escapeHtml(item.target)}</div>
          ${srsRevealed ? `
            <div class="flashcard-answer">
              <div class="translit ltr-text">${escapeHtml(item.translit)}</div>
              <div class="meaning" style="margin-top:4px; font-size:0.98rem; color:var(--ink);">${escapeHtml(item.meaning)}</div>
              ${item.example ? `<div class="example-line ltr-text">${escapeHtml(item.example)}</div>` : ""}
            </div>
          ` : `<div class="flashcard-hint">${escapeHtml(t("revealHint"))}</div>`}
        </div>
        <div class="flashcard-controls">
          <button type="button" class="navy" onclick="flipSrsCard()">${escapeHtml(srsRevealed ? t("hideBtn") : t("revealBtn"))}</button>
          <button type="button" onclick="speakBankItem('${item.key}', 1.0)">1.0x</button>
          <button type="button" onclick="speakBankItem('${item.key}', 0.7)">0.7x</button>
        </div>
        ${srsRevealed ? `
          <div class="srs-rating-row">
            <button type="button" class="srs-rate-btn again" onclick="rateSrsTopCard(1)"><span>${escapeHtml(t("srsAgain"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 1, isAr)}</span></button>
            <button type="button" class="srs-rate-btn hard" onclick="rateSrsTopCard(2)"><span>${escapeHtml(t("srsHard"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 2, isAr)}</span></button>
            <button type="button" class="srs-rate-btn good" onclick="rateSrsTopCard(3)"><span>${escapeHtml(t("srsGood"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 3, isAr)}</span></button>
            <button type="button" class="srs-rate-btn easy" onclick="rateSrsTopCard(4)"><span>${escapeHtml(t("srsEasy"))}</span><span class="sub">${SRS.previewIntervalLabel(card, 4, isAr)}</span></button>
          </div>
        ` : ""}
      </div>
    `;
  }

  window.flipSrsCard = function flipSrsCard() {
    srsRevealed = !srsRevealed;
    renderSrsView();
  };

  window.rateSrsTopCard = function rateSrsTopCard(quality) {
    if (!srsQueue.length) return;
    const top = srsQueue[0];
    state.srs[top.key] = SRS.reviewCard(top, quality);
    recordActivity(1);
    saveState();
    srsRevealed = false;
    AUDIO.playChime(quality >= 3 ? "correct" : "wrong");
    updateBadges();
    renderSrsView();
  };

  // ==================== 3. LETTERS, SYLLABLES & WORD ROOTS LAB ====================
  window.setScriptSubtab = function setScriptSubtab(sub) {
    scriptSubtab = sub;
    document.getElementById("scriptSubAlpha").classList.toggle("active", sub === "alphabet");
    document.getElementById("scriptSubSyl").classList.toggle("active", sub === "syllables");
    document.getElementById("scriptSubRoots").classList.toggle("active", sub === "roots");
    document.getElementById("scriptSubTones").classList.toggle("active", sub === "tones");
    renderScriptsView();
  };

  window.selectScriptLang = function selectScriptLang(langId) {
    scriptLangId = langId;
    alphaQuizTarget = null;
    sylQuizTarget = null;
    morphQuizTarget = null;
    renderScriptsView();
  };

  function renderScriptLangPills() {
    return `
      <div class="week-bar">
        ${LANGUAGES.map((l) => `<button type="button" class="week-pill ${l.id === scriptLangId ? "active" : ""}" onclick="selectScriptLang('${l.id}')">${escapeHtml(langDisplayName(l))}</button>`).join("")}
      </div>
    `;
  }

  function renderScriptsView() {
    const host = document.getElementById("scriptsHost");
    const isAr = state.uiLang === "ar";

    if (scriptSubtab === "alphabet") {
      const pack = LING.ALPHABETS[scriptLangId] || LING.ALPHABETS.de;
      if (!alphaQuizTarget) pickNewAlphaQuiz();
      host.innerHTML = `
        ${renderScriptLangPills()}
        <div class="note-box"><strong>${escapeHtml(isAr ? pack.titleAr : pack.title)}</strong><br/>${escapeHtml(isAr ? pack.summaryAr : pack.summary)}</div>
        <div class="cyrillic-grid">
          ${pack.items.map((lt) => {
            const speakVal = lt.speak || lt.ex.split("/")[0].trim();
            return `
              <div class="letter-card" onclick="speakPhraseRaw('${escapeHtml(speakVal).replace(/'/g, "\\'")}', '${pack.langCode}', 0.82)">
                <div class="letter-big ltr-text">${escapeHtml(lt.char)}</div>
                <div class="letter-ipa ltr-text">${escapeHtml(lt.ipa)}</div>
                <div class="letter-sound ltr-text">${escapeHtml(lt.sound)}</div>
                <div class="letter-ex ltr-text">${escapeHtml(lt.ex)} • ${escapeHtml(lt.meaning)}</div>
              </div>
            `;
          }).join("")}
        </div>
        ${pack.combos && pack.combos.length ? `
          <div class="section-head"><div class="section-title">${isAr ? "تراكيب الحروف والأصوات المهمة" : "Key Letter Combinations & Digraphs"}</div></div>
          <div class="cyrillic-grid">
            ${pack.combos.map((cb) => {
              const speakVal = cb.speak || cb.ex.split("/")[0].trim();
              return `
                <div class="letter-card" onclick="speakPhraseRaw('${escapeHtml(speakVal).replace(/'/g, "\\'")}', '${pack.langCode}', 0.82)">
                  <div class="letter-big ltr-text" style="font-size:1.3rem;">${escapeHtml(cb.char)}</div>
                  <div class="letter-ipa ltr-text">${escapeHtml(cb.ipa)}</div>
                  <div class="letter-sound ltr-text">${escapeHtml(cb.sound)}</div>
                  <div class="letter-ex ltr-text">${escapeHtml(cb.ex)} • ${escapeHtml(cb.meaning)}</div>
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}
        <div class="practice-card">
          <div class="section-head">
            <div class="section-title">${isAr ? "اختبار نطق الحروف السريع" : "Alphabet & Sound Quick Quiz"}</div>
            <button type="button" class="mini" onclick="nextAlphaQuiz()">${isAr ? "حرف آخر ›" : "Next Letter ›"}</button>
          </div>
          <div class="flashcard-target ltr-text" style="margin:8px 0;">${escapeHtml(alphaQuizTarget.char)}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${alphaQuizTarget.options.map((opt, idx) => {
              let cls = "";
              if (alphaQuizAnswered !== null) {
                if (idx === alphaQuizTarget.answer) cls = "active-mode";
                else if (idx === alphaQuizAnswered) cls = "danger-soft";
              }
              return `<button type="button" class="${cls}" onclick="answerAlphaQuiz(${idx})">${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>
          ${alphaQuizAnswered !== null ? `<p style="margin-top:10px; font-size:0.86rem; font-weight:700;">IPA: <span class="ltr-text">${escapeHtml(alphaQuizTarget.ipa)}</span> • ${escapeHtml(alphaQuizTarget.ex)} (${escapeHtml(alphaQuizTarget.meaning)})</p>` : ""}
        </div>
      `;
    } else if (scriptSubtab === "syllables") {
      const sylPack = LING.SYLLABLES[scriptLangId] || LING.SYLLABLES.de;
      if (!sylQuizTarget) pickNewSylQuiz();
      host.innerHTML = `
        ${renderScriptLangPills()}
        <div class="note-box">${escapeHtml(isAr ? sylPack.ruleAr : sylPack.rule)}</div>
        <div class="syl-grid">
          ${sylPack.words.map((w) => `
            <div class="syl-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="mini-pill">${w.syllables.length} ${isAr ? "مقاطع" : "syllables"}</span>
                <div style="display:flex; gap:5px;">
                  <button type="button" class="mini" onclick="speakPhraseRaw('${escapeHtml(w.word).replace(/'/g, "\\'")}', '${sylPack.langCode}', 1.0)">1.0x</button>
                  <button type="button" class="mini" onclick="speakPhraseRaw('${escapeHtml(w.word).replace(/'/g, "\\'")}', '${sylPack.langCode}', 0.6)">0.6x</button>
                </div>
              </div>
              <div class="syl-row ltr-text">
                ${w.syllables.map((s, idx) => `<span class="syl-chip ${idx === w.stress ? "stressed" : ""}">${escapeHtml(s)}</span>${idx < w.syllables.length - 1 ? `<span class="syl-dot">·</span>` : ""}`).join("")}
              </div>
              <div>
                <span class="letter-ipa ltr-text">${escapeHtml(w.ipa)}</span>
              </div>
              <div class="meaning">${escapeHtml(w.meaning)}</div>
            </div>
          `).join("")}
        </div>
        <div class="practice-card">
          <div class="section-head">
            <div class="section-title">${isAr ? "اختبار موضع النبر والمقاطع" : "Syllable & Stress Identification Quiz"}</div>
            <button type="button" class="mini" onclick="nextSylQuiz()">${isAr ? "كلمة أخرى ›" : "Next Word ›"}</button>
          </div>
          <p class="subtitle" style="margin-bottom:8px;">${isAr ? "استمع للكلمة ثم اضغط على المقطع المنبور (المشدّد):" : "Listen to the word and click the STRESSED syllable:"}</p>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:12px;">
            <strong class="flashcard-target ltr-text" style="font-size:1.3rem;">${escapeHtml(sylQuizTarget.word)}</strong>
            <button type="button" class="navy mini" onclick="speakPhraseRaw('${escapeHtml(sylQuizTarget.word).replace(/'/g, "\\'")}', '${sylPack.langCode}', 0.72)">▶ Listen Slow</button>
          </div>
          <div class="syl-row ltr-text">
            ${sylQuizTarget.syllables.map((s, idx) => {
              let cls = "";
              if (sylQuizAnswered !== null) {
                if (idx === sylQuizTarget.stress) cls = "active-mode";
                else if (idx === sylQuizAnswered) cls = "danger-soft";
              }
              return `<button type="button" class="${cls}" onclick="answerSylQuiz(${idx})">${escapeHtml(s)}</button>`;
            }).join("")}
          </div>
          ${sylQuizAnswered !== null ? `<p style="margin-top:10px; font-weight:700;">IPA: <span class="ltr-text">${escapeHtml(sylQuizTarget.ipa)}</span> — "${escapeHtml(sylQuizTarget.meaning)}"</p>` : ""}
        </div>
      `;
    } else if (scriptSubtab === "roots") {
      const famPack = LING.WORD_FAMILIES[scriptLangId] || LING.WORD_FAMILIES.de;
      if (!morphQuizTarget) pickNewMorphQuiz();
      host.innerHTML = `
        ${renderScriptLangPills()}
        <div class="morph-legend">
          <span class="subtitle" style="font-weight:700;">${isAr ? "مفتاح الألوان (مثل happy → un + happy → happi + ness):" : "Color Key (just like happy → un + happy → happi + ness):"}</span>
          <span class="morph-pre">${isAr ? "بادئة (Prefix)" : "Prefix"}</span>
          <span class="morph-root">${isAr ? "جذر الكلمة (Root)" : "Root"}</span>
          <span class="morph-suf">${isAr ? "لاحقة (Suffix)" : "Suffix"}</span>
        </div>
        ${famPack.families.map((fam) => `
          <div class="family-card">
            <div class="family-head">
              <div>
                <span class="slot-tag" style="margin:0;">${isAr ? "عائلة الكلمة" : "WORD FAMILY"}</span>
                <h3 class="ltr-text" style="margin-top:2px;">${escapeHtml(fam.root)} <span style="font-weight:400; font-size:0.9rem; color:var(--muted);">— ${escapeHtml(fam.rootMeaning)}</span></h3>
              </div>
            </div>
            <div class="family-members">
              ${fam.members.map((m) => {
                const fullWord = m.parts.map((p) => p.t).join("");
                const renderedParts = m.parts.map((p) => `<span class="morph-${p.k}">${escapeHtml(p.t)}</span>`).join("");
                return `
                  <div class="family-member">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <span class="mini-pill">${escapeHtml(m.pos)}</span>
                      <button type="button" class="mini" onclick="speakPhraseRaw('${escapeHtml(fullWord).replace(/'/g, "\\'")}', '${famPack.langCode}', 0.85)">▶</button>
                    </div>
                    <div class="morph-word ltr-text">${renderedParts}</div>
                    <div class="translit ltr-text">${escapeHtml(m.translit)}</div>
                    <div class="meaning">${escapeHtml(m.meaning)}</div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}

        <div class="section-head"><div class="section-title">${isAr ? "أهم البادئات واللواحق في هذه اللغة" : "High-Leverage Prefixes & Suffixes"}</div></div>
        <div class="affix-grid">
          ${famPack.affixes.map((af) => `
            <div class="affix-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
                <strong class="ltr-text ${af.type === "Prefix" ? "morph-pre" : "morph-suf"}">${escapeHtml(af.affix)}</strong>
                <span class="mini-pill">${escapeHtml(af.type)}</span>
              </div>
              <div class="meaning" style="color:var(--ink);">${escapeHtml(af.role)}</div>
              <div class="example-line ltr-text">${escapeHtml(af.ex)}</div>
            </div>
          `).join("")}
        </div>

        <div class="practice-card">
          <div class="section-head">
            <div class="section-title">${isAr ? "اختبار بناء واشتقاق الكلمات" : "Word-Family Morphology Quiz"}</div>
            <button type="button" class="mini" onclick="nextMorphQuiz()">${isAr ? "سؤال آخر ›" : "Next Family ›"}</button>
          </div>
          <p style="font-weight:700; margin-bottom:10px;">${escapeHtml(morphQuizTarget.q)}</p>
          <div class="quiz-options">
            ${morphQuizTarget.options.map((opt, idx) => {
              let cls = "opt-btn ltr-text";
              if (morphQuizAnswered !== null) {
                if (idx === morphQuizTarget.answer) cls += " correct";
                else if (idx === morphQuizAnswered) cls += " wrong";
              }
              return `<button type="button" class="${cls}" onclick="answerMorphQuiz(${idx})">${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>
        </div>
      `;
    } else {
      if (!toneQuizTarget) pickNewToneQuiz();
      host.innerHTML = `
        <div class="tone-grid">
          ${EXTRAS.MANDARIN_TONES.map((tn) => `
            <div class="tone-card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>${escapeHtml(isAr ? tn.nameAr : tn.name)}</strong>
                <span class="mini-pill ltr-text">${escapeHtml(tn.mark)} (${escapeHtml(tn.contour)})</span>
              </div>
              <svg class="tone-svg" viewBox="0 0 100 64" aria-hidden="true">
                <line x1="10" y1="16" x2="90" y2="16" stroke="var(--gold-border)" stroke-dasharray="3 3" />
                <line x1="10" y1="54" x2="90" y2="54" stroke="var(--gold-border)" stroke-dasharray="3 3" />
                <path d="${tn.svgPath}" fill="none" stroke="var(--crimson)" stroke-width="4" stroke-linecap="round" />
              </svg>
              <p class="subtitle">${escapeHtml(tn.desc)}</p>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                ${tn.examples.map((ex) => `<button type="button" class="mini ltr-text" onclick="speakPhraseRaw('${ex.hanzi}', 'zh-CN', 0.8)">${ex.hanzi} (${ex.pinyin})</button>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="practice-card">
          <div class="section-head">
            <div class="section-title">${isAr ? "اختبار تمييز النغمات بالسمع" : "Mandarin Tone Ear Quiz"}</div>
            <button type="button" class="mini" onclick="nextToneQuiz()">${isAr ? "صوت آخر ›" : "Next Sound ›"}</button>
          </div>
          <p class="subtitle" style="margin-bottom:10px;">${isAr ? "استمع للمقطع وحدد أي نغمة سمعت:" : "Listen carefully and identify which tone you hear:"}</p>
          <button type="button" class="navy" onclick="speakPhraseRaw('${toneQuizTarget.hanzi}', 'zh-CN', 0.78)">▶ Play Syllable</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
            ${[1, 2, 3, 4].map((n) => {
              let cls = "";
              if (toneQuizAnswered !== null) {
                if (n === toneQuizTarget.tone) cls = "active-mode";
                else if (n === toneQuizAnswered) cls = "danger-soft";
              }
              return `<button type="button" class="${cls}" onclick="answerToneQuiz(${n})">Tone ${n}</button>`;
            }).join("")}
          </div>
          ${toneQuizAnswered !== null ? `<p style="margin-top:10px; font-weight:700;">Answer: <span class="ltr-text">${toneQuizTarget.hanzi} (${toneQuizTarget.pinyin})</span> — "${escapeHtml(toneQuizTarget.meaning)}" (Tone ${toneQuizTarget.tone})</p>` : ""}
        </div>
      `;
    }
  }

  function pickNewAlphaQuiz() {
    const pack = LING.ALPHABETS[scriptLangId] || LING.ALPHABETS.de;
    const pool = [...pack.items, ...(pack.combos || [])];
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const distractors = shuffleArray(pool.filter((l) => l.sound !== chosen.sound)).slice(0, 3);
    const opts = shuffleArray([{ text: chosen.sound, ok: true }, ...distractors.map((d) => ({ text: d.sound, ok: false }))]);
    alphaQuizTarget = { char: chosen.char, ipa: chosen.ipa, ex: chosen.ex, meaning: chosen.meaning, options: opts.map((o) => o.text), answer: opts.findIndex((o) => o.ok) };
    alphaQuizAnswered = null;
  }

  window.nextAlphaQuiz = function nextAlphaQuiz() { pickNewAlphaQuiz(); renderScriptsView(); };
  window.answerAlphaQuiz = function answerAlphaQuiz(idx) {
    alphaQuizAnswered = idx;
    AUDIO.playChime(idx === alphaQuizTarget.answer ? "correct" : "wrong");
    renderScriptsView();
  };

  function pickNewSylQuiz() {
    const pack = LING.SYLLABLES[scriptLangId] || LING.SYLLABLES.de;
    sylQuizTarget = pack.words[Math.floor(Math.random() * pack.words.length)];
    sylQuizAnswered = null;
  }

  window.nextSylQuiz = function nextSylQuiz() { pickNewSylQuiz(); renderScriptsView(); };
  window.answerSylQuiz = function answerSylQuiz(idx) {
    sylQuizAnswered = idx;
    AUDIO.playChime(idx === sylQuizTarget.stress ? "correct" : "wrong");
    renderScriptsView();
  };

  function pickNewMorphQuiz() {
    const pack = LING.WORD_FAMILIES[scriptLangId] || LING.WORD_FAMILIES.de;
    const allMembers = [];
    pack.families.forEach((f) => f.members.forEach((m) => allMembers.push({
      word: m.parts.map((p) => p.t).join(""),
      meaning: m.meaning,
      pos: m.pos,
      root: f.root
    })));
    const target = allMembers[Math.floor(Math.random() * allMembers.length)];
    const distractors = shuffleArray(allMembers.filter((m) => m.word !== target.word)).slice(0, 2);
    const opts = shuffleArray([{ text: target.word, ok: true }, ...distractors.map((d) => ({ text: d.word, ok: false }))]);
    morphQuizTarget = {
      q: `From root "${target.root}", which word means "${target.meaning}" (${target.pos})?`,
      options: opts.map((o) => o.text),
      answer: opts.findIndex((o) => o.ok)
    };
    morphQuizAnswered = null;
  }

  window.nextMorphQuiz = function nextMorphQuiz() { pickNewMorphQuiz(); renderScriptsView(); };
  window.answerMorphQuiz = function answerMorphQuiz(idx) {
    morphQuizAnswered = idx;
    AUDIO.playChime(idx === morphQuizTarget.answer ? "correct" : "wrong");
    renderScriptsView();
  };

  function pickNewToneQuiz() {
    const pool = [];
    EXTRAS.MANDARIN_TONES.slice(0, 4).forEach((tn) => tn.examples.forEach((ex) => pool.push({ ...ex, tone: tn.num })));
    toneQuizTarget = pool[Math.floor(Math.random() * pool.length)];
    toneQuizAnswered = null;
  }

  window.nextToneQuiz = function nextToneQuiz() { pickNewToneQuiz(); renderScriptsView(); };
  window.answerToneQuiz = function answerToneQuiz(n) {
    toneQuizAnswered = n;
    AUDIO.playChime(n === toneQuizTarget.tone ? "correct" : "wrong");
    renderScriptsView();
  };

  // ==================== 4. ROLEPLAY & GRADED STORIES ====================
  window.setRoleplaySubtab = function setRoleplaySubtab(sub) {
    roleplaySubtab = sub;
    document.getElementById("rpSubSim").classList.toggle("active", sub === "sim");
    document.getElementById("rpSubStories").classList.toggle("active", sub === "stories");
    document.getElementById("rpSubAi").classList.toggle("active", sub === "ai");
    renderRoleplayView();
  };

  function renderRoleplayView() {
    const host = document.getElementById("roleplayHost");
    const isAr = state.uiLang === "ar";

    if (roleplaySubtab === "sim") {
      const sc = EXTRAS.ROLEPLAY_SCENARIOS.find((s) => s.id === activeScenarioId) || EXTRAS.ROLEPLAY_SCENARIOS[0];
      const step = sc.steps[rpStepIdx];

      host.innerHTML = `
        <div class="week-bar">
          ${EXTRAS.ROLEPLAY_SCENARIOS.map((s) => `<button type="button" class="week-pill ${s.id === sc.id ? "active" : ""}" onclick="selectRoleplay('${s.id}')">${escapeHtml(isAr ? s.titleAr : s.title)}</button>`).join("")}
        </div>
        <div class="chat-box" id="rpChatBox">
          ${rpHistory.map((m) => `
            <div class="chat-bubble ${m.role}">
              <div class="ltr-text" style="font-weight:700;">${escapeHtml(m.text)}</div>
              ${m.translit ? `<div class="translit ltr-text" style="font-size:0.77rem;">${escapeHtml(m.translit)}</div>` : ""}
              ${m.meaning ? `<div class="meaning" style="font-size:0.79rem;">${escapeHtml(m.meaning)}</div>` : ""}
            </div>
            ${m.feedback ? `<div class="chat-feedback ${m.ok ? "ok" : "warn"}">${escapeHtml(m.feedback)}</div>` : ""}
          `).join("")}
          ${step ? `
            <div class="chat-bubble bot">
              <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; margin-bottom:4px;">
                <span class="slot-tag" style="margin:0;">${escapeHtml(sc.persona)}</span>
                <button type="button" class="mini" onclick="speakPhraseRaw('${escapeHtml(step.bot).replace(/'/g, "\\'")}', '${sc.langCode}', 0.9)">▶ Listen</button>
              </div>
              <div class="ltr-text" style="font-weight:700;">${escapeHtml(step.bot)}</div>
              <div class="translit ltr-text" style="font-size:0.79rem;">${escapeHtml(step.translit)}</div>
              <div class="meaning" style="font-size:0.81rem;">${escapeHtml(step.meaning)}</div>
            </div>
          ` : `<div class="chat-feedback ok">✓ Scenario complete! Pick another scenario above or restart to practice again.</div>`}
        </div>
        ${step ? `
          <div class="quiz-options">
            ${step.choices.map((c, idx) => `<button type="button" class="opt-btn ltr-text" onclick="chooseRoleplayReply(${idx})">${escapeHtml(c.text)}</button>`).join("")}
          </div>
        ` : `<button type="button" class="navy" onclick="selectRoleplay('${sc.id}')">Restart Scenario</button>`}
      `;
    } else if (roleplaySubtab === "stories") {
      const story = EXTRAS.GRADED_STORIES.find((s) => s.id === activeStoryId) || EXTRAS.GRADED_STORIES[0];
      host.innerHTML = `
        <div class="week-bar">
          ${EXTRAS.GRADED_STORIES.map((s) => `<button type="button" class="week-pill ${s.id === story.id ? "active" : ""}" onclick="selectStory('${s.id}')">${escapeHtml(s.titleEn)}</button>`).join("")}
        </div>
        <div class="section-head">
          <div>
            <span class="slot-tag">${escapeHtml(story.level)}</span>
            <h3 class="ltr-text">${escapeHtml(story.title)} — ${escapeHtml(story.titleEn)}</h3>
          </div>
          <button type="button" class="navy mini" onclick="playFullStory()">▶ Listen Full Story</button>
        </div>
        <p class="subtitle" style="margin-bottom:12px;">Click any sentence to reveal pronunciation &amp; English translation.</p>
        ${story.lines.map((ln, idx) => {
          const open = Boolean(revealedStoryLines[`${story.id}_${idx}`]);
          return `
            <div class="story-line" onclick="toggleStoryLine('${story.id}', ${idx})">
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start;">
                <div class="target-word ltr-text" style="font-size:0.98rem;">${escapeHtml(ln.target)}</div>
                <button type="button" class="mini" onclick="event.stopPropagation(); speakPhraseRaw('${escapeHtml(ln.target).replace(/'/g, "\\'")}', '${story.langCode}', 0.88)">▶</button>
              </div>
              ${open ? `<div class="translit ltr-text" style="margin-top:5px;">${escapeHtml(ln.translit)}</div><div class="meaning">${escapeHtml(ln.meaning)}</div>` : `<div class="subtitle" style="font-size:0.75rem; margin-top:3px;">Tap to reveal translation...</div>`}
            </div>
          `;
        }).join("")}
      `;
    } else {
      const hasKey = Boolean(state.profile.geminiApiKey);
      host.innerHTML = `
        <div class="bank-filters">
          <select id="aiLangSelect" class="filter-select" onchange="setAiChatLang(this.value)">
            ${LANGUAGES.map((l) => `<option value="${l.id}" ${l.id === aiChatLangId ? "selected" : ""}>${escapeHtml(langDisplayName(l))}</option>`).join("")}
          </select>
          <button type="button" class="mini" onclick="clearAiChat()">Reset Chat</button>
          ${!hasKey ? `<button type="button" class="mini" onclick="switchView('analytics')">Set Gemini API Key in Studio ›</button>` : `<span class="mini-pill quiz-ok">Gemini Key Configured ✓</span>`}
        </div>
        <div class="chat-box" id="aiChatBox">
          ${aiChatMessages.length === 0 ? `<div class="empty-state">Start a live conversation in your target language! Your AI tutor will reply naturally at A1 level, translate, and gently correct grammar.</div>` : aiChatMessages.map((m) => `
            <div class="chat-bubble ${m.role}">
              <div style="white-space:pre-wrap;">${escapeHtml(m.text)}</div>
            </div>
          `).join("")}
        </div>
        <div style="display:flex; gap:8px;">
          <input id="aiChatInput" class="input-field" style="flex:1;" placeholder="Write a message in your target language (or English)..." onkeydown="if(event.key==='Enter') sendAiChat()" />
          <button type="button" class="navy" ${aiBusy ? "disabled" : ""} onclick="sendAiChat()">${aiBusy ? "..." : "Send"}</button>
        </div>
      `;
    }
  }

  window.selectRoleplay = function selectRoleplay(id) {
    activeScenarioId = id;
    rpStepIdx = 0;
    rpHistory = [];
    renderRoleplayView();
  };

  window.chooseRoleplayReply = function chooseRoleplayReply(choiceIdx) {
    const sc = EXTRAS.ROLEPLAY_SCENARIOS.find((s) => s.id === activeScenarioId);
    if (!sc) return;
    const step = sc.steps[rpStepIdx];
    const choice = step.choices[choiceIdx];
    AUDIO.playChime(choice.ok ? "correct" : "wrong");
    if (choice.ok) {
      rpHistory.push({ role: "bot", text: step.bot, translit: step.translit, meaning: step.meaning });
      rpHistory.push({ role: "user", text: choice.text, feedback: choice.feedback, ok: true });
      rpStepIdx++;
      recordActivity(1);
      saveState();
    } else {
      rpHistory.push({ role: "user", text: choice.text, feedback: choice.feedback, ok: false });
    }
    renderRoleplayView();
  };

  window.selectStory = function selectStory(id) {
    activeStoryId = id;
    renderRoleplayView();
  };

  window.toggleStoryLine = function toggleStoryLine(storyId, idx) {
    const k = `${storyId}_${idx}`;
    revealedStoryLines[k] = !revealedStoryLines[k];
    renderRoleplayView();
  };

  window.playFullStory = function playFullStory() {
    const story = EXTRAS.GRADED_STORIES.find((s) => s.id === activeStoryId);
    if (!story) return;
    AUDIO.stopSpeech();
    story.lines.forEach((ln) => AUDIO.speak(ln.target, story.langCode, 0.9, { cancelPrevious: false, onWarning: audioWarningHandler }));
  };

  window.setAiChatLang = function setAiChatLang(id) { aiChatLangId = id; };
  window.clearAiChat = function clearAiChat() { aiChatMessages = []; renderRoleplayView(); };

  window.sendAiChat = async function sendAiChat() {
    const inp = document.getElementById("aiChatInput");
    const text = inp ? inp.value.trim() : "";
    if (!text || aiBusy) return;
    const key = state.profile.geminiApiKey;
    if (!key) {
      showToast("Add your Gemini API key in Analytics & Studio first (or use Offline Roleplay).", "warn");
      return;
    }
    const lang = LANGUAGES.find((l) => l.id === aiChatLangId) || LANGUAGES[0];
    aiChatMessages.push({ role: "user", text });
    aiBusy = true;
    renderRoleplayView();

    try {
      const prompt = `You are a friendly A1 ${lang.name} language tutor in Quinque Linguae. Reply concisely (2-3 short sentences) in ${lang.name}, include pronunciation/transliteration + English translation in parentheses, and give 1 brief gentle grammar tip if the learner made a mistake. Conversation so far:\n` +
        aiChatMessages.slice(-6).map((m) => `${m.role}: ${m.text}`).join("\n");
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const json = await res.json();
      const reply = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts[0].text;
      if (!reply) throw new Error((json && json.error && json.error.message) || "Empty response");
      aiChatMessages.push({ role: "bot", text: reply.trim() });
      recordActivity(1);
      saveState();
    } catch (err) {
      aiChatMessages.push({ role: "bot", text: `Connection error: ${err.message}` });
    } finally {
      aiBusy = false;
      renderRoleplayView();
    }
  };

  // ==================== 5. VOCABULARY BANK ====================
  function populateBankFilterOptions() {
    const langSel = document.getElementById("bankLangFilter");
    const weekSel = document.getElementById("bankWeekFilter");
    if (!langSel || !weekSel) return;
    const prevLang = langSel.value || "all";
    const prevWeek = weekSel.value || "all";

    langSel.innerHTML = `<option value="all">${escapeHtml(t("bankAllLangs"))}</option>`;
    for (const lang of LANGUAGES) langSel.innerHTML += `<option value="${lang.id}">${escapeHtml(langDisplayName(lang))}</option>`;
    langSel.value = prevLang;

    weekSel.innerHTML = `<option value="all">${escapeHtml(t("bankAllWeeks"))}</option>`;
    for (let w = 1; w <= TOTAL_WEEKS; w++) weekSel.innerHTML += `<option value="${w}">${escapeHtml(t("weekShort", w))}</option>`;
    weekSel.innerHTML += `<option value="0">Custom Phrases</option>`;
    weekSel.value = prevWeek;
  }

  function getFilteredBankItems() {
    const query = (document.getElementById("bankSearch").value || "").trim().toLowerCase();
    const langFilter = document.getElementById("bankLangFilter").value || "all";
    const weekFilter = document.getElementById("bankWeekFilter").value || "all";
    return getAllVocab().filter((item) => {
      if (langFilter !== "all" && item.langId !== langFilter) return false;
      if (weekFilter !== "all" && String(item.week) !== weekFilter) return false;
      if (bankStarredOnly && !state.starred[item.key]) return false;
      if (query && !`${item.target} ${item.translit} ${item.meaning} ${item.example}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }

  window.toggleBankStarredFilter = function toggleBankStarredFilter() {
    bankStarredOnly = !bankStarredOnly;
    document.getElementById("bankStarredFilterBtn").className = bankStarredOnly ? "active-mode" : "";
    renderBank();
  };

  window.toggleBankFlashcards = function toggleBankFlashcards() {
    if (bankDrillActive) {
      bankDrillActive = false;
      document.getElementById("bankDrillBtn").textContent = t("bankDrillStart");
      renderBank();
      return;
    }
    const items = getFilteredBankItems();
    if (!items.length) { showToast(t("toastNoCards"), "warn"); return; }
    bankDrillItems = shuffleArray(items);
    bankDrillIdx = 0;
    bankDrillRevealed = false;
    bankDrillActive = true;
    document.getElementById("bankDrillBtn").textContent = t("bankDrillStop");
    renderBank();
  };

  window.renderBank = function renderBank() {
    const all = getAllVocab();
    const items = getFilteredBankItems();
    document.getElementById("bankCount").textContent = t("bankShowing", items.length, all.length);

    const flashHost = document.getElementById("bankFlashcardHost");
    const grid = document.getElementById("bankGrid");

    if (bankDrillActive) {
      grid.classList.add("hidden");
      flashHost.classList.remove("hidden");
      renderBankFlashcard();
      return;
    }
    flashHost.classList.add("hidden");
    grid.classList.remove("hidden");
    grid.innerHTML = "";

    if (!items.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">${escapeHtml(t("bankEmpty"))}</div>`;
      return;
    }

    items.slice(0, 180).forEach((item) => {
      const lang = LANGUAGES.find((l) => l.id === item.langId);
      const starred = Boolean(state.starred[item.key]);
      const inSrs = Boolean(state.srs[item.key]);
      const card = document.createElement("div");
      card.className = "bank-card";
      card.innerHTML = `
        <div>
          <div class="bank-tags">
            <span class="bank-tag">${escapeHtml(lang ? langDisplayName(lang) : item.langId)}</span>
            <span class="bank-tag">${item.day ? escapeHtml(t("dayLabel", item.day)) : "Custom"}</span>
          </div>
          <div class="target-word ltr-text">${escapeHtml(item.target)}</div>
          <div class="translit ltr-text">${escapeHtml(item.translit)}</div>
          <div class="meaning">${escapeHtml(item.meaning)}</div>
          ${item.example ? `<div class="example-line ltr-text">${escapeHtml(item.example)}</div>` : ""}
        </div>
        <div class="audio-btns">
          <button type="button" class="mini" onclick="speakBankItem('${item.key}', 1.0)">1.0x</button>
          <button type="button" class="mini" onclick="speakBankItem('${item.key}', 0.7)">0.7x</button>
          <button type="button" class="mini" onclick="openNativeLookup('forvo', '${item.langId}', '${escapeHtml(AUDIO.cleanTextForSpeech(item.target, item.speak)).replace(/'/g, "\\'")}')">Forvo</button>
          <button type="button" class="mini" onclick="openNativeLookup('youglish', '${item.langId}', '${escapeHtml(AUDIO.cleanTextForSpeech(item.target, item.speak)).replace(/'/g, "\\'")}')">YouGlish</button>
          <button type="button" class="mini ${inSrs ? "active-mode" : ""}" onclick="toggleSrsCard('${item.key}')">${escapeHtml(inSrs ? t("inSrs") : t("addToSrs"))}</button>
          <button type="button" class="star-btn ${starred ? "starred" : ""}" onclick="toggleStar('${item.key}')">${starred ? "★" : "☆"}</button>
        </div>
      `;
      grid.appendChild(card);
    });
  };

  function renderBankFlashcard() {
    const host = document.getElementById("bankFlashcardHost");
    if (!bankDrillItems.length) { bankDrillActive = false; renderBank(); return; }
    const item = bankDrillItems[bankDrillIdx];
    const lang = LANGUAGES.find((l) => l.id === item.langId);
    const starred = Boolean(state.starred[item.key]);
    host.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flashcard-progress">${escapeHtml(t("cardCounter", bankDrillIdx + 1, bankDrillItems.length))} • ${escapeHtml(lang ? langDisplayName(lang) : "")}</div>
        <div class="flashcard-face" onclick="flipBankFlashcard()">
          <div class="flashcard-target ltr-text">${escapeHtml(item.target)}</div>
          ${bankDrillRevealed ? `
            <div class="flashcard-answer">
              <div class="translit ltr-text">${escapeHtml(item.translit)}</div>
              <div class="meaning" style="margin-top:4px; font-size:0.95rem; color:var(--ink);">${escapeHtml(item.meaning)}</div>
              ${item.example ? `<div class="example-line ltr-text">${escapeHtml(item.example)}</div>` : ""}
            </div>
          ` : `<div class="flashcard-hint">${escapeHtml(t("revealHint"))}</div>`}
        </div>
        <div class="flashcard-controls">
          <button type="button" onclick="stepBankFlashcard(-1)">${escapeHtml(t("prevCard"))}</button>
          <button type="button" class="navy" onclick="flipBankFlashcard()">${escapeHtml(bankDrillRevealed ? t("hideBtn") : t("revealBtn"))}</button>
          <button type="button" onclick="speakBankItem('${item.key}', 1.0)">1.0x</button>
          <button type="button" class="star-btn ${starred ? "starred" : ""}" onclick="toggleStar('${item.key}')">${starred ? "★" : "☆"}</button>
          <button type="button" onclick="stepBankFlashcard(1)">${escapeHtml(t("nextCard"))}</button>
        </div>
      </div>
    `;
  }

  window.flipBankFlashcard = function flipBankFlashcard() { bankDrillRevealed = !bankDrillRevealed; renderBankFlashcard(); };
  window.stepBankFlashcard = function stepBankFlashcard(delta) {
    bankDrillIdx = (bankDrillIdx + delta + bankDrillItems.length) % bankDrillItems.length;
    bankDrillRevealed = false;
    renderBankFlashcard();
  };

  // ==================== 6. ANALYTICS, PLAN, MINI-CMS & CLOUD SYNC ====================
  function renderAnalyticsView() {
    // 1) 12-week (84-day) Activity Heatmap
    const heat = document.getElementById("heatmapGrid");
    heat.innerHTML = "";
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    let totalActiveDays = 0;
    for (let i = 83; i >= 0; i--) {
      const dt = new Date(today.getTime() - i * 86400000);
      const key = localDateKey(dt);
      const count = state.dailyActivity[key] || (state.studyDates.includes(key) ? 1 : 0);
      if (count > 0) totalActiveDays++;
      const lvl = count === 0 ? "" : count === 1 ? "l1" : count <= 3 ? "l2" : count <= 6 ? "l3" : "l4";
      const cell = document.createElement("div");
      cell.className = `heat-cell ${lvl}`;
      cell.title = `${key}: ${count} actions`;
      heat.appendChild(cell);
    }
    const totalMins = Object.values(state.minutesLogged).reduce((a, b) => a + b, 0);
    document.getElementById("analyticsSummaryText").textContent = `${totalActiveDays} active days in the last 12 weeks • ${totalMins} total minutes logged • ${Object.keys(state.srs).length} cards in SRS`;

    // 2) Per-language mastery bars
    const host = document.getElementById("langMasteryHost");
    host.innerHTML = "";
    for (const lang of LANGUAGES) {
      let doneSessions = 0;
      for (let d = 1; d <= TOTAL_DAYS; d++) if (state.days[d][lang.id]) doneSessions++;
      const pct = Math.round((doneSessions / TOTAL_DAYS) * 100);
      const mins = state.minutesLogged[lang.id] || 0;
      host.innerHTML += `
        <div class="lang-bar-row">
          <div class="lang-bar-head">
            <span>${escapeHtml(langDisplayName(lang))}</span>
            <span>${doneSessions}/${TOTAL_DAYS} (${pct}%) • ${mins}m</span>
          </div>
          <div class="progress-wrap" style="margin-bottom:0;"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }

    // 3) Custom Study Plan Form
    const planForm = document.getElementById("planMinutesForm");
    planForm.innerHTML = LANGUAGES.map((l) => `
      <label class="field-label">${escapeHtml(langDisplayName(l))} (mins)
        <input type="number" min="1" max="120" id="planMin_${l.id}" class="input-field" value="${state.customMinutes[l.id] || l.defaultMins}" />
      </label>
    `).join("");

    // 4) CMS Lang dropdown
    const cmsSel = document.getElementById("cmsLang");
    cmsSel.innerHTML = LANGUAGES.map((l) => `<option value="${l.id}">${escapeHtml(langDisplayName(l))}</option>`).join("");

    // 5) Profile & Cloud inputs
    document.getElementById("profileName").value = state.profile.name || "";
    document.getElementById("geminiApiKey").value = state.profile.geminiApiKey || "";
    document.getElementById("sbUrl").value = state.profile.sbUrl || "";
    document.getElementById("sbKey").value = state.profile.sbKey || "";
  }

  window.applyStudyPreset = function applyStudyPreset(preset) {
    const presets = {
      lite: { de: 5, zh: 3, ru: 3, fr: 2, it: 2 },
      standard: { de: 20, zh: 10, ru: 10, fr: 5, it: 5 },
      intensive: { de: 30, zh: 15, ru: 15, fr: 8, it: 7 }
    };
    const p = presets[preset];
    if (!p) return;
    state.customMinutes = Object.assign({}, p);
    saveState();
    renderAll();
    renderAnalyticsView();
    showToast(`Applied ${preset} daily plan!`, "ok");
  };

  window.saveCustomPlan = function saveCustomPlan() {
    for (const l of LANGUAGES) {
      const el = document.getElementById(`planMin_${l.id}`);
      const val = Number(el && el.value);
      if (val >= 1 && val <= 120) state.customMinutes[l.id] = val;
    }
    saveState();
    renderAll();
    showToast("Custom daily study plan saved!", "ok");
  };

  window.enableStudyNotifications = async function enableStudyNotifications() {
    if (!("Notification" in window)) {
      showToast("Browser notifications are not supported here.", "warn");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      showToast("Study & Romance cooldown reminders enabled!", "ok");
      new Notification("مَدار | MADAR", { body: "Daily polyglot & university reminders are now active!" });
    } else {
      showToast("Notification permission was not granted.", "warn");
    }
  };

  window.addCustomPhrase = function addCustomPhrase() {
    const langId = document.getElementById("cmsLang").value;
    const target = document.getElementById("cmsTarget").value.trim();
    const translit = document.getElementById("cmsTranslit").value.trim();
    const meaning = document.getElementById("cmsMeaning").value.trim();
    const example = document.getElementById("cmsExample").value.trim();
    if (!target || !meaning) {
      showToast("Please enter at least the Target Phrase and Meaning.", "warn");
      return;
    }
    const lang = LANGUAGES.find((l) => l.id === langId) || LANGUAGES[0];
    const key = `custom_${langId}_${Date.now()}`;
    state.customPhrases.unshift({
      key,
      langId,
      langCode: lang.langCode,
      day: 0,
      week: 0,
      target,
      translit: translit || target,
      meaning,
      example
    });
    state.srs[key] = SRS.createCard(key);
    saveState();
    updateBadges();
    document.getElementById("cmsTarget").value = "";
    document.getElementById("cmsTranslit").value = "";
    document.getElementById("cmsMeaning").value = "";
    document.getElementById("cmsExample").value = "";
    showToast("Custom phrase added to Vocab Bank & SRS!", "ok");
  };

  window.saveSettings = function saveSettings() {
    state.profile.name = document.getElementById("profileName").value.trim() || "Polyglot Scholar";
    state.profile.geminiApiKey = document.getElementById("geminiApiKey").value.trim();
    state.profile.sbUrl = document.getElementById("sbUrl").value.trim().replace(/\/+$/, "");
    state.profile.sbKey = document.getElementById("sbKey").value.trim();
    saveState();
    showToast("Profile & API settings saved locally.", "ok");
  };

  window.pushCloudSync = async function pushCloudSync() {
    const { sbUrl, sbKey, name } = state.profile;
    if (!sbUrl || !sbKey) {
      showToast("Enter your Supabase URL & Anon Key first.", "warn");
      return;
    }
    try {
      const res = await fetch(`${sbUrl}/rest/v1/quinque_sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: sbKey,
          Authorization: `Bearer ${sbKey}`,
          Prefer: "resolution=merge-duplicates"
        },
        body: JSON.stringify({ profile_id: name, payload: state, updated_at: new Date().toISOString() })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      showToast("Progress pushed to Supabase cloud!", "ok");
    } catch (err) {
      showToast(`Cloud push failed: ${err.message}`, "error");
    }
  };

  window.pullCloudSync = async function pullCloudSync() {
    const { sbUrl, sbKey, name } = state.profile;
    if (!sbUrl || !sbKey) {
      showToast("Enter your Supabase URL & Anon Key first.", "warn");
      return;
    }
    try {
      const res = await fetch(`${sbUrl}/rest/v1/quinque_sync?profile_id=eq.${encodeURIComponent(name)}&select=payload`, {
        headers: { apikey: sbKey, Authorization: `Bearer ${sbKey}` }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      if (!rows.length || !rows[0].payload) throw new Error("No cloud backup found for this profile.");
      state = sanitizeState(rows[0].payload);
      AUDIO.setConfig(state.audio);
      saveState();
      applyTheme();
      applyUiLanguage();
      renderAll();
      renderAnalyticsView();
      showToast("Cloud progress restored!", "ok");
    } catch (err) {
      showToast(`Cloud pull failed: ${err.message}`, "error");
    }
  };

  // Voice Studio Modal
  const VOICE_SAMPLES = {
    de: "Guten Morgen",
    zh: "非常感谢",
    ru: "Спасибо",
    fr: "Bonjour",
    it: "Grazie mille"
  };

  window.openVoiceModal = async function openVoiceModal() {
    AUDIO.refreshVoices();
    await AUDIO.detectNeuralServer();
    const neural = AUDIO.getNeuralServerInfo();
    const host = document.getElementById("voiceSelectorsHost");
    const tipBox = document.getElementById("voiceTipBox");
    const isAr = state.uiLang === "ar";
    document.getElementById("voiceModalTitle").textContent = isAr ? "إعدادات الصوت والنطق البشري" : "Voice Studio (HD Neural)";

    const hasHfTok = Boolean(window.QPHONON && window.QPHONON.getHfToken && window.QPHONON.getHfToken());
    if (neural.available) {
      tipBox.innerHTML = isAr
        ? `<strong>✓ محرك الأصوات الاستوديوية الموحّد (17 لغة أوفلاين على M2) نشط!</strong><br/>1) <strong>Gradium Phonon 40M (24 kHz)</strong> لـ 15 لغة ← 2) <strong>Kokoro-82M (الصينية)</strong> + <strong>Piper Neural (الروسية)</strong> ← 3) يعمل تلقائياً على كل أزرار الموقع ووضع السيارة!`
        : `<strong>✓ Unified 17-Language Offline Studio Engine Active!</strong><br/>Gradium Phonon 40M (15 langs) + Kokoro-82M (ZH) + Piper Neural (RU) power every button across MADAR!`;
    } else {
      tipBox.innerHTML = isAr
        ? `<strong>🎙️ محرك الأصوات الاستوديوية الحقيقية يعمل مباشرة داخل متصفحك (WASM/ONNX — بدون سيرفر)!</strong><br/>• 🇬🇧 الإنجليزية (<code>Phonon 31M</code>) + 🇨🇳 الصينية و🇷🇺 الروسية (<code>Piper Neural ONNX</code>): <strong>شغّالة فوراً!</strong><br/>• 🇸🇦 العربية، 🇩🇪 الألمانية، 🇫🇷 الفرنسية، 🇮🇹 الإيطالية (<code>Phonon 40M</code>): ${hasHfTok ? '<strong style="color:#059669;">✅ مفعّلة بالكامل بمفتاحك!</strong>' : '<strong style="color:#b45309;">⚠️ الصق مفتاح Hugging Face (hf_...) بالأسفل لتفعيلها فوراً!</strong>'}<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><input id="vmHfTokenIn" type="password" class="input-field" style="flex:1;min-width:190px;direction:ltr;" value="${escapeHtml((window.QPHONON && window.QPHONON.getHfToken && window.QPHONON.getHfToken()) || "")}" placeholder="🔑 الصق مفتاح Hugging Face (hf_...) هنا" /><button type="button" class="mini navy" onclick="saveModalHfToken()">💾 تفعيل كل اللغات</button></div>`
        : `<strong>🎙️ Browser-Native Neural Studio (17 Languages • Zero Server)!</strong><br/>EN (Phonon 31M) + ZH/RU (Piper Neural ONNX) are active immediately; paste your HF Read token below to unlock all 14 Phonon 40M languages!<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><input id="vmHfTokenIn" type="password" class="input-field" style="flex:1;min-width:190px;direction:ltr;" value="${escapeHtml((window.QPHONON && window.QPHONON.getHfToken && window.QPHONON.getHfToken()) || "")}" placeholder="🔑 Paste Hugging Face Read Token (hf_...)" /><button type="button" class="mini navy" onclick="saveModalHfToken()">💾 Unlock All 15 Langs</button></div>`;
    }
    updateHumanModeButtons();

    const modalLangs = [
      { id: "en", langCode: "en-GB", arName: "🇬🇧 الإنجليزية (C1)", enName: "🇬🇧 English (C1)" },
      { id: "ar", langCode: "ar-SA", arName: "🇸🇦 العربية", enName: "🇸🇦 Arabic" }
    ].concat(LANGUAGES);

    host.innerHTML = modalLangs.map((lang) => {
      const displayLabel = lang.arName ? (isAr ? lang.arName : lang.enName) : langDisplayName(lang);
      const currentInfo = AUDIO.getSelectedVoiceInfo(lang.langCode);
      const isStudioEngine = currentInfo && (currentInfo.quality === "human" || /Phonon|Kokoro|Piper/i.test(currentInfo.name || ""));
      if (isStudioEngine) {
        return `
          <div class="vocab-item" style="flex-wrap:wrap;border-color:rgba(16,185,129,0.45);background:rgba(16,185,129,0.05);">
            <div style="flex:1 1 220px;">
              <div style="font-weight:700;">${escapeHtml(displayLabel)} <span class="mini-pill quiz-ok">✅ ${escapeHtml(currentInfo.name)}</span></div>
              <div style="font-size:0.78rem;color:var(--muted);margin-top:4px;">${isAr ? "مفعّل تلقائياً على جميع أزرار المنصة ووضع السيارة والاختبارات (أوفلاين بعد أول تحميل)." : "Active automatically across all buttons, Car Mode, and tests (cached offline)."}</div>
            </div>
            <button type="button" class="mini navy" onclick="testVoiceForLang('${lang.id}')">▶ ${isAr ? "تجربة" : "Test"}</button>
          </div>
        `;
      }
      if (neural.available && neural.voices && neural.voices[lang.id]) {
        const nv = neural.voices[lang.id];
        const savedG = (state.audio.neuralGender && state.audio.neuralGender[lang.id]) || "female";
        return `
          <div class="vocab-item" style="flex-wrap:wrap;">
            <div style="flex:1 1 220px;">
              <div style="font-weight:700;">${escapeHtml(displayLabel)} <span class="mini-pill quiz-ok">${escapeHtml(currentInfo.name)}</span></div>
              <select id="voiceGender_${lang.id}" class="filter-select" style="width:100%; margin-top:6px;">
                <option value="female" ${savedG === "female" ? "selected" : ""}>♀ ${escapeHtml(nv.label_f)} — Neural HD</option>
                <option value="male" ${savedG === "male" ? "selected" : ""}>♂ ${escapeHtml(nv.label_m)} — Neural HD</option>
              </select>
            </div>
            <button type="button" class="mini navy" onclick="testVoiceForLang('${lang.id}')">▶ ${isAr ? "تجربة" : "Test"}</button>
          </div>
        `;
      }

      const voices = AUDIO.getVoicesForLang(lang.langCode);
      const savedPref = (state.audio && state.audio.preferredVoices && state.audio.preferredVoices[lang.id]) || "";
      const optionsHtml = [`<option value="">${isAr ? "اختيار تلقائي ذكي (الأعلى جودة)" : "Auto-Smart (Highest Quality)"}</option>`]
        .concat(voices.map((v) => {
          const sel = savedPref === v.voiceURI || savedPref === v.name ? "selected" : "";
          const tag = v.localService === false ? " [Online/Neural]" : "";
          return `<option value="${escapeHtml(v.voiceURI)}" ${sel}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})${tag}</option>`;
        }))
        .join("");

      return `
        <div class="vocab-item" style="flex-wrap:wrap;">
          <div style="flex:1 1 220px;">
            <div style="font-weight:700;">${escapeHtml(displayLabel)} <span class="mini-pill">${escapeHtml(currentInfo.name)}</span></div>
            <select id="voiceSel_${lang.id}" class="filter-select" style="width:100%; margin-top:6px;">${optionsHtml}</select>
          </div>
          <button type="button" class="mini navy" onclick="testVoiceForLang('${lang.id}')">▶ ${isAr ? "تجربة" : "Test"}</button>
        </div>
      `;
    }).join("");

    document.getElementById("forvoApiKey").value = (state.audio && state.audio.forvoApiKey) || "";
    document.getElementById("openaiTtsKey").value = (state.audio && state.audio.openaiApiKey) || "";
    document.getElementById("openaiTtsVoice").value = (state.audio && state.audio.openaiVoice) || "nova";
    document.getElementById("voiceModal").classList.add("open");
  };

  // Embedded YouGlish Native Video Player
  let ygWidgetInstance = null;
  let ygScriptPromise = null;
  let ygTotalTracks = 0;

  function ensureYouglishScript() {
    if (window.YG && typeof window.YG.Widget === "function") return Promise.resolve();
    if (ygScriptPromise) return ygScriptPromise;
    ygScriptPromise = new Promise((resolve, reject) => {
      const prevReady = window.onYouglishAPIReady;
      window.onYouglishAPIReady = () => {
        if (typeof prevReady === "function") prevReady();
        resolve();
      };
      const tag = document.createElement("script");
      tag.src = "https://youglish.com/public/emb/widget.js";
      tag.async = true;
      tag.onerror = () => reject(new Error("Could not load YouGlish widget script"));
      document.head.appendChild(tag);
      setTimeout(() => {
        if (window.YG && typeof window.YG.Widget === "function") resolve();
      }, 3500);
    });
    return ygScriptPromise;
  }

  window.openYouglishModal = async function openYouglishModal(langId, phrase) {
    const clean = String(phrase || "").trim();
    if (!clean) return;
    window.stopSpeech();
    const ygLangs = {
      en: "english",
      "en-GB": "english/uk",
      "en-US": "english/us",
      de: "german",
      zh: "chinese",
      ru: "russian",
      fr: "french",
      it: "italian"
    };
    const ygLang = ygLangs[langId] || "english";
    const externalUrl = `https://youglish.com/pronounce/${encodeURIComponent(clean)}/${ygLang}`;

    document.getElementById("ygTitle").textContent = `🎬 ${clean} (${ygLang})`;
    document.getElementById("ygExternalLink").href = externalUrl;
    document.getElementById("ygStatus").textContent = state.uiLang === "ar"
      ? "جاري تحميل مقاطع حقيقية لمتحدثين أصليين من YouGlish..."
      : "Loading real native YouTube clips via YouGlish...";
    document.getElementById("ygCounter").textContent = "";
    document.getElementById("youglishModal").classList.add("open");

    try {
      await ensureYouglishScript();
      if (!window.YG || typeof window.YG.Widget !== "function") throw new Error("YouGlish unavailable");
      if (!ygWidgetInstance) {
        const container = document.getElementById("ygWidgetContainer");
        container.innerHTML = `<div id="ygInnerFrame" style="width:100%;"></div>`;
        ygWidgetInstance = new window.YG.Widget("ygInnerFrame", {
          width: 680,
          components: 9, // video + caption
          events: {
            onFetchDone: (ev) => {
              ygTotalTracks = ev.totalResult || 0;
              document.getElementById("ygStatus").textContent = ygTotalTracks > 0
                ? (state.uiLang === "ar" ? `تم العثور على ${ygTotalTracks} مقطع لمتحدثين أصليين حقيقيين.` : `Found ${ygTotalTracks} real native speaker clips!`)
                : (state.uiLang === "ar" ? "لم يُعثر على مقطع مطابق — جرّب فتح الموقع مباشرة." : "No clips matched this exact phrase — try Open on YouGlish ↗.");
            },
            onVideoChange: (ev) => {
              document.getElementById("ygCounter").textContent = ygTotalTracks ? `${ev.trackNumber} / ${ygTotalTracks}` : "";
            }
          }
        });
      }
      ygWidgetInstance.fetch(clean, ygLang);
    } catch (err) {
      document.getElementById("ygStatus").textContent = state.uiLang === "ar"
        ? "تعذر تحميل المشغّل المدمج — اضغط 'Open on YouGlish ↗' للمشاهدة المباشرة."
        : "Embedded player blocked or offline — click 'Open on YouGlish ↗' to watch directly.";
    }
  };

  window.ygControl = function ygControl(action) {
    if (!ygWidgetInstance) return;
    if (action === "next") ygWidgetInstance.next();
    else if (action === "prev") ygWidgetInstance.previous();
    else if (action === "replay") ygWidgetInstance.replay();
  };

  // Reusable Compact YouGlish Live Video Pronunciation Bar (embedded inside EVERY language workspace!)
  window.renderYouglishBarHtml = function renderYouglishBarHtml(langId, accentLabel) {
    const id = "ygQuickIn_" + String(langId || "en").replace(/[^a-zA-Z0-9]/g, "");
    const names = { en: "الإنجليزية", "en-GB": "الإنجليزية (UK)", "en-US": "الإنجليزية (US)", de: "الألمانية", fr: "الفرنسية", it: "الإيطالية", ru: "الروسية", zh: "الصينية" };
    const ph = accentLabel || names[langId] || "اللغة";
    return `
      <form class="madar-yg-bar" onsubmit="event.preventDefault();window.runYouglishQuick('${langId}','${id}')">
        <span class="myg-icon">🎬</span>
        <input id="${id}" type="search" class="myg-input" placeholder="ابحث عن أي كلمة أو جملة بـ${ph} وشاهدها في فيديوهات ناطقين أصليين (YouGlish)..." />
        <button type="submit" class="navy mini">شاهد في الفيديوهات ▶</button>
      </form>
    `;
  };
  window.runYouglishQuick = function runYouglishQuick(langId, inputId) {
    const el = document.getElementById(inputId);
    const q = el ? el.value.trim() : "";
    if (!q) {
      if (typeof showToast === "function") showToast("✍️ اكتب أي كلمة أو جملة أولاً لمشاهدتها في فيديوهات حقيقية!", "info");
      if (el) el.focus();
      return;
    }
    window.openYouglishModal(langId, q);
  };

  window.closeYouglishModal = function closeYouglishModal() {
    if (ygWidgetInstance && typeof ygWidgetInstance.pause === "function") {
      try { ygWidgetInstance.pause(); } catch (e) {}
    }
    document.getElementById("youglishModal").classList.remove("open");
  };

  window.openNativeLookup = function openNativeLookup(site, langId, phrase) {
    const clean = String(phrase || "").trim();
    if (!clean) return;
    if (site === "youglish") {
      window.openYouglishModal(langId, clean);
      return;
    }
    let url = "";
    if (site === "forvo") {
      url = `https://forvo.com/word/${encodeURIComponent(clean)}/#${encodeURIComponent(langId)}`;
    } else if (site === "rhinospike") {
      url = `https://rhinospike.com/search/?q=${encodeURIComponent(clean)}`;
    }
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  window.closeVoiceModal = function closeVoiceModal() {
    document.getElementById("voiceModal").classList.remove("open");
  };

  window.saveModalHfToken = async function saveModalHfToken() {
    const val = ((document.getElementById("vmHfTokenIn") || {}).value || "").trim();
    if (window.QPHONON && window.QPHONON.setHfToken) {
      await window.QPHONON.setHfToken(val);
    }
    showToast(val ? "✅ تم تفعيل Gradium Phonon 40M لكل اللغات في كامل الموقع!" : "تم مسح مفتاح Hugging Face.", "ok");
    window.openVoiceModal();
  };

  window.testVoiceForLang = function testVoiceForLang(langId) {
    const extraLangs = {
      en: { id: "en", langCode: "en-GB", sample: "In light of the audit findings, immediate network segmentation is warranted.", label: "English C1" },
      ar: { id: "ar", langCode: "ar-SA", sample: "بل أصبح أداةً يوميةً نصنع بها أعمالنا بسرعةٍ ودقةٍ أكبر.", label: "العربية" }
    };
    const ex = extraLangs[langId];
    const lang = ex || LANGUAGES.find((l) => l.id === langId);
    if (!lang) return;
    const sel = document.getElementById(`voiceSel_${langId}`);
    const gSel = document.getElementById(`voiceGender_${langId}`);
    const tempPrefs = Object.assign({}, state.audio.preferredVoices);
    const tempGender = Object.assign({}, state.audio.neuralGender);
    if (sel) {
      if (sel.value) tempPrefs[langId] = sel.value;
      else delete tempPrefs[langId];
    }
    if (gSel) tempGender[langId] = gSel.value;
    const key = document.getElementById("openaiTtsKey").value.trim();
    const oVoice = document.getElementById("openaiTtsVoice").value;
    AUDIO.setConfig({ preferredVoices: tempPrefs, neuralGender: tempGender, openaiApiKey: key, openaiVoice: oVoice });
    AUDIO.speak(ex ? ex.sample : (VOICE_SAMPLES[langId] || "Hello"), lang.langCode, 1.0, {
      langLabel: ex ? ex.label : langDisplayName(lang),
      onWarning: audioWarningHandler
    });
  };

  function updateHumanModeButtons() {
    const isAr = state.uiLang === "ar";
    const prefBtn = document.getElementById("togglePreferHumanBtn");
    const onlyBtn = document.getElementById("toggleHumanOnlyBtn");
    if (prefBtn) {
      prefBtn.className = state.audio.preferHuman ? "active-mode" : "";
      prefBtn.textContent = isAr
        ? `🎙 أولوية الصوت البشري الحقيقي: ${state.audio.preferHuman ? "مفعّلة" : "موقوفة"}`
        : `🎙 Real Human First: ${state.audio.preferHuman ? "ON" : "OFF"}`;
    }
    if (onlyBtn) {
      onlyBtn.className = state.audio.humanOnly ? "active-mode" : "";
      onlyBtn.textContent = isAr
        ? `بشر حقيقيون فقط (بدون AI): ${state.audio.humanOnly ? "مفعّل" : "مغلق"}`
        : `Strict Human-Only (No AI): ${state.audio.humanOnly ? "ON" : "OFF"}`;
    }
  }

  window.togglePreferHuman = function togglePreferHuman() {
    state.audio.preferHuman = !state.audio.preferHuman;
    if (!state.audio.preferHuman) state.audio.humanOnly = false;
    AUDIO.setConfig(state.audio);
    AUDIO.clearAudioCache();
    saveState();
    updateHumanModeButtons();
  };

  window.toggleHumanOnly = function toggleHumanOnly() {
    state.audio.humanOnly = !state.audio.humanOnly;
    if (state.audio.humanOnly) state.audio.preferHuman = true;
    AUDIO.setConfig(state.audio);
    AUDIO.clearAudioCache();
    saveState();
    updateHumanModeButtons();
  };

  window.uploadHumanRecording = function uploadHumanRecording() {
    const lang = document.getElementById("uploadHumanLang").value;
    const text = document.getElementById("uploadHumanText").value.trim();
    const speaker = document.getElementById("uploadHumanSpeaker").value.trim() || "Custom Native Speaker";
    const fileInput = document.getElementById("uploadHumanFile");
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (!text || !file) {
      showToast(state.uiLang === "ar" ? "أدخل نص العبارة واختر ملف الصوت أولًا." : "Please enter the phrase text and pick an audio file.", "warn");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const resultStr = String(reader.result || "");
        const b64 = resultStr.includes(",") ? resultStr.split(",")[1] : resultStr;
        const res = await fetch("/api/audio/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang, text, speaker, filename: file.name, dataBase64: b64 })
        });
        const json = await res.json();
        if (!res.ok || !json.ok) throw new Error(json.error || `HTTP ${res.status}`);
        AUDIO.clearAudioCache();
        document.getElementById("uploadHumanText").value = "";
        fileInput.value = "";
        showToast(state.uiLang === "ar" ? `تم ربط التسجيل البشري بنجاح بـ "${text}"!` : `Real human audio attached to "${text}"!`, "ok");
      } catch (err) {
        showToast(`Upload failed: ${err.message}`, "error");
      }
    };
    reader.readAsDataURL(file);
  };

  window.saveVoiceSettings = async function saveVoiceSettings() {
    const prefs = Object.assign({}, state.audio.preferredVoices);
    const genders = Object.assign({}, state.audio.neuralGender);
    for (const lang of LANGUAGES) {
      const sel = document.getElementById(`voiceSel_${lang.id}`);
      if (sel) {
        if (sel.value) prefs[lang.id] = sel.value;
        else delete prefs[lang.id];
      }
      const gSel = document.getElementById(`voiceGender_${lang.id}`);
      if (gSel) genders[lang.id] = gSel.value;
    }
    const forvoKey = document.getElementById("forvoApiKey").value.trim();
    state.audio = {
      preferredVoices: prefs,
      neuralGender: genders,
      preferHuman: state.audio.preferHuman,
      humanOnly: state.audio.humanOnly,
      forvoApiKey: forvoKey,
      openaiApiKey: document.getElementById("openaiTtsKey").value.trim(),
      openaiVoice: document.getElementById("openaiTtsVoice").value || "nova"
    };
    AUDIO.setConfig(state.audio);
    AUDIO.clearAudioCache();
    saveState();
    // Sync optional Forvo key securely to local server config
    if (AUDIO.getNeuralServerInfo().available) {
      try {
        await fetch("/api/audio/config", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ forvoApiKey: forvoKey })
        });
      } catch (e) {}
    }
    window.closeVoiceModal();
    showToast(state.uiLang === "ar" ? "تم حفظ إعدادات الصوت والنطق." : "Voice settings saved!", "ok");
  };

  window.resetVoiceSelections = function resetVoiceSelections() {
    state.audio.preferredVoices = {};
    AUDIO.setConfig(state.audio);
    saveState();
    window.openVoiceModal();
    showToast(state.uiLang === "ar" ? "تم تفعيل الاختيار التلقائي الذكي للأصوات." : "Smart Auto-Ranking restored for all voices.", "ok");
  };

  // Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    const confirmOpen = document.getElementById("confirmModal").classList.contains("open");
    const ygOpen = document.getElementById("youglishModal").classList.contains("open");
    const voiceOpen = document.getElementById("voiceModal").classList.contains("open");
    const lessonOpen = document.getElementById("lessonModal").classList.contains("open");
    if (e.key === "Escape") {
      if (confirmOpen) window.closeConfirmModal();
      else if (ygOpen) window.closeYouglishModal();
      else if (voiceOpen) window.closeVoiceModal();
      else if (lessonOpen) window.closeModal();
      return;
    }
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;
    if (lessonOpen && lessonStudyMode === "cards") {
      if (e.key === " ") { e.preventDefault(); window.flipLessonFlashcard(); }
      else if (e.key === "ArrowRight") window.stepLessonFlashcard(1);
      else if (e.key === "ArrowLeft") window.stepLessonFlashcard(-1);
    } else if (!lessonOpen && activeView === "srs" && srsQueue.length) {
      if (e.key === " ") { e.preventDefault(); window.flipSrsCard(); }
    } else if (!lessonOpen && activeView === "bank" && bankDrillActive) {
      if (e.key === " ") { e.preventDefault(); window.flipBankFlashcard(); }
      else if (e.key === "ArrowRight") window.stepBankFlashcard(1);
      else if (e.key === "ArrowLeft") window.stepBankFlashcard(-1);
    }
  });

  // On localhost, unregister old Service Workers so updates always load immediately; in production register Network-First SW
  if ("serviceWorker" in navigator) {
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister())).catch(() => {});
    } else if (location.protocol === "https:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  // Initialize Shared Platform Bridge (Reference Suite + Cultural Lounge + Pro Labs)
  const platformBridge = {
    getState: () => state,
    saveState,
    getAllVocab,
    langDisplayName,
    escapeHtml,
    showToast,
    openYouglishModal: window.openYouglishModal,
    addPhraseToBankAndSrs(langId, target, translit, meaning, example) {
      const lang = LANGUAGES.find((l) => l.id === langId) || LANGUAGES[0];
      const key = `custom_${langId}_${Date.now()}_${Math.floor(Math.random() * 999)}`;
      state.customPhrases.unshift({
        key,
        langId,
        langCode: lang.langCode,
        day: 0,
        week: 0,
        target,
        translit: translit || target,
        meaning: meaning || target,
        example: example || ""
      });
      state.srs[key] = SRS.createCard(key);
      saveState();
      updateBadges();
      showToast(state.uiLang === "ar" ? `تمت إضافة "${target}" إلى بنك المفردات والمراجعة (SRS)!` : `Added "${target}" to Vocab Bank & SRS!`, "ok");
    }
  };
  if (window.QuinqueSuite) window.QuinqueSuite.init(platformBridge);
  if (window.QX) window.QX.init(platformBridge);
  if (window.QW) window.QW.init(platformBridge);
  if (window.QG) window.QG.init(platformBridge);
  if (window.QUP) window.QUP.init(platformBridge);
  if (window.QET) window.QET.init(platformBridge);
  if (window.QSS) window.QSS.init(platformBridge);
  if (window.QPROF) window.QPROF.init(platformBridge);
  if (window.QDRIP) window.QDRIP.init(platformBridge);
  if (window.QMU) window.QMU.init(platformBridge);
  if (window.QML) window.QML.init(platformBridge);
  if (window.QLA) window.QLA.init(platformBridge);
  if (window.QU) window.QU.init(platformBridge);
  if (window.QL) window.QL.init(platformBridge);
  if (window.QP) window.QP.init(platformBridge);

  // Boot
  AUDIO.setConfig(state.audio);
  applyTheme();
  applyUiLanguage();
  renderAll();
  if (window.QSE) window.QSE.init(platformBridge);
  if (window.QMW) window.QMW.init(platformBridge);
})();
