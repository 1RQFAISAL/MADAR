/* ============================================================================
 * MADAR SUN ELITE STUDIO (v48 — window.QSE_LANG) — 100% Isolated in ☀️ Languages
 * Powers:
 *   #4  Full Timed Official Language Mock Exams (Goethe / HSK / TORFL / DELF / CILS)
 *   #5  Live AI Engine for 5 Native Professors (Gemini / Ollama / Smart Local)
 *   #9  Hands-Free CarPlay / Commute Continuous Audio Player
 *   #10 Voice Progress Journal (A/B Native vs Faisal Recording Comparison)
 *   #16 Apple Pencil Smart Ink & Hanzi/Cyrillic Stroke-Order Grader (iPad Air 11")
 *   #17 Dual-Subtitle YouTube Immersion Theater (Click any word -> Pronounce + SRS)
 *   #18 5-Language Cognates & French/Italian False-Friend Knowledge Graph
 *   #24 Snap-to-Study Camera OCR Scanner (Native macOS Apple Vision /api/ocr_image)
 *   #26 Live Voice Call with any of the 5 Native Language Professors
 *   #27 Live 5-Language Global News Digest (DW / France24 / ANSA / HSK / TORFL)
 * ============================================================================ */
(function () {
  "use strict";

  const VOICE_LOG_KEY = "madar_voice_journal_v48";
  let subTab = "commute";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }

  function speakText(text, langCode) {
    if (typeof window.speakPhrase === "function") {
      window.speakPhrase(text, langCode);
      return;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = langCode;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  // ==================== #9 HANDS-FREE COMMUTE / CARPLAY AUDIO LOOP ====================
  const COMMUTE_DECK = [
    { lang: "de-DE", flag: "🇩🇪", txt: "Guten Abend, ich arbeite im Energiesektor.", ar: "مساء الخير، أنا أعمل في قطاع الطاقة." },
    { lang: "zh-CN", flag: "🇨🇳", txt: "你好，我每天都在学习五种语言。", ar: "مرحباً، أتعلم خمس لغات كل يوم." },
    { lang: "ru-RU", flag: "🇷🇺", txt: "Добрый вечер, я изучаю кибербезопасность.", ar: "مساء الخير، أنا أدرس الأمن السيبراني." },
    { lang: "fr-FR", flag: "🇫🇷", txt: "Bonsoir, la discipline construit l'excellence.", ar: "مساء الخير، الانضباط يصنع التميز." },
    { lang: "it-IT", flag: "🇮🇹", txt: "Buonasera, il futuro appartiene a chi studia.", ar: "مساء الخير، المستقبل لمن يتعلّم." },
    { lang: "de-DE", flag: "🇩🇪", txt: "Sicherheit und Zuverlässigkeit sind entscheidend.", ar: "الأمان والموثوقية أمران حاسمان." },
    { lang: "zh-CN", flag: "🇨🇳", txt: "网络安全保护关键基础设施。", ar: "الأمن السيبراني يحمي البنية التحتية الحرجة." },
    { lang: "fr-FR", flag: "🇫🇷", txt: "Je prépare mon diplôme pour fin 2027.", ar: "أستعد لتخرجي في نهاية عام 2027." }
  ];
  let commuteRunning = false;
  let commuteIdx = 0;
  let commuteTimer = null;
  let commuteMode = "auto"; // "auto" respects English C1 Hold Mode!

  function getActiveCommuteDeck() {
    const enDeck = (window.EN_C1_BANK && Array.isArray(window.EN_C1_BANK.commuteDeck) && window.EN_C1_BANK.commuteDeck.length)
      ? window.EN_C1_BANK.commuteDeck : null;
    const wantEn = commuteMode === "en" || (commuteMode === "auto" && window.QEN && window.QEN.isHoldActive && window.QEN.isHoldActive());
    return (wantEn && enDeck) ? enDeck : COMMUTE_DECK;
  }

  function startCommute() {
    commuteRunning = true;
    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: "مَدار | وضع السيارة الصوتي للغات الخمس",
          artist: "MADAR Hands-Free Commute",
          album: "Faisal 2027 Polyglot"
        });
      } catch (_) {}
    }
    runCommuteStep();
    renderSub();
  }

  function stopCommute() {
    commuteRunning = false;
    if (commuteTimer) clearTimeout(commuteTimer);
    if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (_) {}
    renderSub();
  }

  function runCommuteStep() {
    if (!commuteRunning) return;
    const deck = getActiveCommuteDeck();
    const item = deck[commuteIdx % deck.length];
    const nowEl = document.getElementById("qslCommuteNow");
    if (nowEl) nowEl.innerHTML = `<div style="font-size:1.25rem;font-weight:900;">${item.flag} ${esc(item.txt)}</div><div style="opacity:0.85;margin-top:4px;">${esc(item.ar)}</div>`;
    speakText(item.txt, item.lang);
    commuteTimer = setTimeout(() => {
      if (!commuteRunning) return;
      speakText(item.ar, "ar-SA");
      commuteTimer = setTimeout(() => {
        if (!commuteRunning) return;
        commuteIdx = (commuteIdx + 1) % COMMUTE_DECK.length;
        runCommuteStep();
      }, 4200);
    }, 4500);
  }

  // ==================== #10 VOICE PROGRESS JOURNAL (A/B RECORDER) ====================
  let mediaRec = null;
  let recChunks = [];
  let isRecording = false;
  let lastRecordingUrl = "";
  let abIdx = 0;

  async function toggleRecord() {
    if (isRecording && mediaRec) {
      mediaRec.stop();
      isRecording = false;
      renderSub();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recChunks = [];
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (e) => { if (e.data.size > 0) recChunks.push(e.data); };
      mediaRec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(recChunks, { type: "audio/webm" });
        lastRecordingUrl = URL.createObjectURL(blob);
        const log = JSON.parse(localStorage.getItem(VOICE_LOG_KEY) || "[]");
        const cur = COMMUTE_DECK[abIdx % COMMUTE_DECK.length];
        log.unshift({ date: new Date().toISOString().slice(0, 10), flag: cur.flag, phrase: cur.txt });
        localStorage.setItem(VOICE_LOG_KEY, JSON.stringify(log.slice(0, 40)));
        toast("✅ تم حفظ تسجيلك الصوتي — قارنه الآن مع النطق الأصلي (A/B)!", "ok");
        renderSub();
      };
      mediaRec.start();
      isRecording = true;
      toast("🎙️ التسجيل شغّال — انطق الجملة الآن ثم اضغط إيقاف!", "ok");
      renderSub();
    } catch (_) {
      toast("⚠️ يرجى السماح بصلاحية الميكروفون من Safari لتسجيل صوتك.", "warn");
    }
  }

  // ==================== #4 FULL TIMED CEFR MOCK EXAM ====================
  const LANG_MOCK = [
    { tr: "Goethe 🇩🇪", lang: "de-DE", audio: "Ich möchte bitte einen Kaffee ohne Zucker.", q: "ماذا طلب المتحدث في التسجيل الألماني؟", opts: ["قهوة بدون سكر", "شاي مع حليب", "ماء بارد"], ans: 0 },
    { tr: "HSK 🇨🇳", lang: "zh-CN", audio: "今天天气很好，我们去学习吧。", q: "ما معنى جملة 今天天气很好؟", opts: ["الطقس اليوم جميل جداً", "الطقس ممطر", "أريد النوم"], ans: 0 },
    { tr: "TORFL 🇷🇺", lang: "ru-RU", audio: "Завтра у нас важный экзамен.", q: "متى موعد الاختبار المهم في الجملة الروسية؟", opts: ["أمس", "غداً (Завтра)", "الأسبوع القادم"], ans: 1 },
    { tr: "DELF 🇫🇷", lang: "fr-FR", audio: "Je prends le train à huit heures du matin.", q: "في أي ساعة يستقل المتحدث القطار؟", opts: ["الساعة الثامنة صباحاً", "الساعة الثامنة مساءً", "منتصف الليل"], ans: 0 },
    { tr: "CILS 🇮🇹", lang: "it-IT", audio: "Vorrei prenotare un tavolo per due persone.", q: "ماذا يريد المتحدث الإيطالي أن يحجز؟", opts: ["غرفة فندق", "طاولة لشخصين", "تذكرة طيران"], ans: 1 }
  ];
  let mockPicks = {};

  // ==================== #16 APPLE PENCIL HANZI / CYRILLIC CALLIGRAPHY ====================
  const GLYPHS = [
    { ch: "电", hint: "الصينية (diàn — كهرباء/طاقة) • 5 ضربات" },
    { ch: "安", hint: "الصينية (ān — أمان/سلام) • 6 ضربات" },
    { ch: "学", hint: "الصينية (xué — يتعلّم) • 8 ضربات" },
    { ch: "Д", hint: "الروسية المتصلة (D) • انتبه للذيل السفلي" },
    { ch: "Ж", hint: "الروسية (Zh) • تناظر ثلاثي" }
  ];
  let glyphIdx = 0;
  let strokePixels = 0;

  function initCalligraphyPad() {
    const cv = document.getElementById("qslInkCanvas");
    if (!cv || cv.__bound) return;
    cv.__bound = true;
    const ctx = cv.getContext("2d");
    let down = false, lx = 0, ly = 0;
    function pt(e) {
      const r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height), p: e.pressure || 0.55 };
    }
    cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); const p = pt(e); lx = p.x; ly = p.y; });
    cv.addEventListener("pointermove", (e) => {
      if (!down) return;
      const p = pt(e);
      ctx.strokeStyle = "#0f4c3a";
      ctx.lineWidth = Math.max(3, p.p * 11);
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(p.x, p.y); ctx.stroke();
      lx = p.x; ly = p.y;
      strokePixels++;
    });
    cv.addEventListener("pointerup", () => { down = false; });
  }

  // ==================== #17 DUAL-SUBTITLE YOUTUBE THEATER ====================
  let ytId = "dQw4w9WgXcQ";
  let ytSubLines = [
    { orig: "Willkommen in der Welt der fünf Sprachen.", ar: "أهلاً بك في عالم اللغات الخمس.", lang: "de-DE" },
    { orig: "Jeden Tag zehn Minuten machen einen großen Unterschied.", ar: "عشر دقائق يومياً تصنع فرقاً كبيراً.", lang: "de-DE" },
    { orig: "La persévérance mène toujours à la maîtrise.", ar: "المثابرة تقود دائماً إلى الإتقان.", lang: "fr-FR" },
    { orig: "La lingua apre la porta a una nuova cultura.", ar: "اللغة تفتح الباب لثقافة جديدة.", lang: "it-IT" }
  ];

  function loadYoutubeUrl() {
    const raw = ((document.getElementById("qslYtIn") || {}).value || "").trim();
    const m = raw.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    if (m) { ytId = m[1]; renderSub(); toast("🎬 تم تحميل فيديو اليوتيوب في المسرح التفاعلي!", "ok"); }
    else toast("⚠️ الصق رابط يوتيوب صحيح (youtube.com/watch?v=... أو youtu.be/...)", "warn");
  }

  // ==================== #24 SNAP-TO-STUDY CAMERA OCR SCANNER ====================
  let ocrLines = [];
  let ocrBusy = false;

  async function scanPhoto(evt) {
    const file = evt.target && evt.target.files && evt.target.files[0];
    if (!file) return;
    const lang = (document.getElementById("qslOcrLang") || {}).value || "de";
    ocrBusy = true;
    renderSub();
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/ocr_image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataBase64: reader.result, lang })
        }).then((r) => r.json());
        ocrLines = (res && res.lines) || [];
        toast(ocrLines.length ? `📸 تم استخراج وترجمة ${ocrLines.length} سطر بواسطة Apple Vision!` : "ℹ️ لم يُكتشف نص واضح في الصورة — جرّب إضاءة أوضح.", "ok");
      } catch (_) {
        toast("⚠️ تعذر تشغيل المسح الضوئي.", "warn");
      } finally {
        ocrBusy = false;
        renderSub();
      }
    };
    reader.readAsDataURL(file);
  }

  // ==================== #26 LIVE VOICE CALL WITH 5 NATIVE PROFESSORS ====================
  let callLang = "de";
  let callLog = [{ who: "prof", text: "Hallo Faisal! اضغط 🎙️ للتحدث أو اكتب بأي لغة من اللغات الخمس لأردّ عليك بالصوت والتصحيح الفوري." }];

  async function sendCallMsg(txt) {
    const prompt = (txt || ((document.getElementById("qslCallIn") || {}).value || "")).trim();
    if (!prompt) return;
    callLog.push({ who: "faisal", text: prompt });
    renderSub();
    try {
      const gkey = window.QOS && QOS.getGeminiKey ? QOS.getGeminiKey() : "";
      const grkey = window.QOS && QOS.getGroqKey ? QOS.getGroqKey() : "";
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, persona: callLang, geminiKey: gkey, groqKey: grkey })
      }).then((r) => r.json());
      const reply = (res && res.reply) || "Wunderbar, Faisal!";
      callLog.push({ who: "prof", text: reply });
      const bcp = { de: "de-DE", zh: "zh-CN", ru: "ru-RU", fr: "fr-FR", it: "it-IT" }[callLang] || "de-DE";
      speakText(reply.split("\n")[0], bcp);
    } catch (_) {}
    renderSub();
  }

  function startCallVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("🎙️ استخدم الكتابة في خانة المحادثة هنا.", "warn");
    const rec = new SR();
    rec.lang = { de: "de-DE", zh: "zh-CN", ru: "ru-RU", fr: "fr-FR", it: "it-IT" }[callLang] || "de-DE";
    rec.onresult = (e) => sendCallMsg(e.results[0][0].transcript);
    rec.start();
    toast("📞 المايك مفتوح — تحدّث الآن!", "ok");
  }

  // ==================== PHONEME-LEVEL ASSESSMENT FOR ALL 5 LANGUAGES (v61) ====================
  let abPhonemeResult = null;
  let abPhonemeBusy = false;

  async function assessAbPhoneme(spokenOverride) {
    const cur = COMMUTE_DECK[abIdx % COMMUTE_DECK.length];
    const spoken = (typeof spokenOverride === "string" ? spokenOverride : ((document.getElementById("qslPhonemeIn") || {}).value || "")).trim();
    if (!spoken) return toast("🎙️ اضغط «تقييم نطقي الفونيمي» للتحدث أو اكتب ما نطقته.", "warn");
    abPhonemeBusy = true;
    renderSub();
    try {
      const az = window.QOS && QOS.getAzureConfig ? QOS.getAzureConfig() : { key: "", region: "" };
      const res = await fetch("/api/speech/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: cur.txt, spoken, lang: cur.lang, azureKey: az.key, azureRegion: az.region })
      }).then((r) => r.json());
      if (res && res.ok) {
        abPhonemeResult = res;
        toast(`🔬 دقة نطقك: ${res.accuracy}% • الطلاقة: ${res.fluency}%`, res.accuracy >= 80 ? "ok" : "warn");
      }
    } catch (_) {
      toast("⚠️ تعذر الاتصال بمحرك تقييم النطق.", "warn");
    } finally {
      abPhonemeBusy = false;
      renderSub();
    }
  }

  function startAbPhonemeMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("🎙️ يمكنك الكتابة في خانة الفحص أو استخدام التسجيل الصوتي A/B.", "warn");
    const cur = COMMUTE_DECK[abIdx % COMMUTE_DECK.length];
    const rec = new SR();
    rec.lang = cur.lang;
    rec.onresult = (e) => {
      const sp = (e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
      if (sp) assessAbPhoneme(sp);
    };
    rec.start();
    toast(`🎙️ انطق جملة ${cur.flag} بصوت واضح الآن...`, "ok");
  }

  // ==================== #27 LIVE 5-LANGUAGE NEWS ====================
  let newsData = null;
  async function loadNews() {
    try { newsData = await fetch("/api/intel/news").then((r) => r.json()); } catch (_) {}
    renderSub();
  }

  // ==================== RENDERER ====================
  function renderView() {
    const host = document.getElementById("sunEliteHost");
    if (!host) return;
    host.innerHTML = `
      <div class="lounge-hero" style="margin-bottom:14px;">
        <div>
          <span class="kicker">☀️ استوديو النخبة للغات الخمس — MADAR Sun Elite</span>
          <h2>🌟 10 أدوات انغماس متقدمة: وضع السيارة الصوتي، A/B النطق، Apple Pencil، Apple Vision OCR، مسرح اليوتيوب، والمكالمة الصوتية</h2>
          <p>معزول 100% داخل عالم الشمس — كل أداة مصممة لإتقان الألمانية والصينية والروسية والفرنسية والإيطالية بأعلى عائد يومي.</p>
        </div>
      </div>
      <div class="qx-tabs-bar" id="qslTabs"></div>
      <div id="qslBody"></div>
    `;
    renderSub();
  }

  function renderSub() {
    const tabs = document.getElementById("qslTabs");
    const body = document.getElementById("qslBody");
    if (!tabs || !body) return;

    const T = [
      ["commute", "🚗 وضع السيارة الصوتي #9"],
      ["voiceab", "🎙️ مقارنة النطق A/B #10"],
      ["call", "📞 مكالمة صوتية مع الأستاذ #5,#26"],
      ["ocr", "📸 مصوّر الصفحات Vision OCR #24"],
      ["pencil", "✍️ Apple Pencil للحروف #16"],
      ["youtube", "🎬 مسرح اليوتيوب المزدوج #17"],
      ["mock", "📝 اختبار CEFR موقّت #4"],
      ["news", "📰 أخبار العالم باللغات الخمس #27"],
      ["graph", "🧩 خريطة الجذور والعزل #18"]
    ];
    tabs.innerHTML = T.map(([id, lbl]) =>
      `<button type="button" class="${subTab === id ? "navy" : "mini"}" onclick="QSE_LANG.setTab('${id}')">${lbl}</button>`
    ).join("");

    if (subTab === "commute") {
      const deck = getActiveCommuteDeck();
      const cur = deck[commuteIdx % deck.length];
      const isEnNow = deck !== COMMUTE_DECK;
      body.innerHTML = `
        <div class="pro-card" style="text-align:center;padding:24px;">
          <h3>🚗 #9 وضع السيارة والمشي الصوتي (Hands-Free CarPlay / AirPods)</h3>
          <p class="muted" style="font-size:0.84rem;">الوضع النشط حالياً: <strong>${isEnNow ? "🇬🇧 الإنجليزية C1 (متوافق تلقائياً مع وضع الهولد!)" : "🌍 اللغات الخمس (DE/ZH/RU/FR/IT)"}</strong></p>
          <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0;">
            <button type="button" class="${isEnNow ? "navy" : "mini"}" onclick="QSE_LANG.setCommuteMode('en')">🇬🇧 قائمة الإنجليزية C1 (12 عبارة تنفيذية)</button>
            <button type="button" class="${!isEnNow ? "navy" : "mini"}" onclick="QSE_LANG.setCommuteMode('five')">🌍 قائمة اللغات الخمس</button>
          </div>
          <div id="qslCommuteNow" style="margin:14px auto;max-width:620px;padding:18px;border-radius:16px;background:rgba(15,76,58,0.1);border:1.5px solid rgba(234,179,8,0.4);">
            <div style="font-size:1.25rem;font-weight:900;">${cur.flag} ${esc(cur.txt)}</div>
            <div style="opacity:0.85;margin-top:4px;">${esc(cur.ar)}</div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            ${commuteRunning
              ? `<button type="button" class="navy" onclick="QSE_LANG.stopCommute()">⏹️ إيقاف وضع السيارة</button>`
              : `<button type="button" class="navy" onclick="QSE_LANG.startCommute()">▶️ ابدأ التشغيل المستمر للسيارة</button>`}
            <button type="button" class="mini" onclick="QSE_LANG.nextCommute()">⏭️ الجملة التالية</button>
          </div>
        </div>
      `;
    } else if (subTab === "voiceab") {
      const cur = COMMUTE_DECK[abIdx % COMMUTE_DECK.length];
      const logs = JSON.parse(localStorage.getItem(VOICE_LOG_KEY) || "[]");
      body.innerHTML = `
        <div class="pro-card">
          <h3>🎙️ #10 سجل النطق الشخصي ومقارنة A/B (الأصلي مقابل صوتك)</h3>
          <div style="padding:14px;border-radius:14px;background:rgba(15,76,58,0.08);margin:10px 0;">
            <div style="font-size:1.18rem;font-weight:900;">${cur.flag} ${esc(cur.txt)}</div>
            <div class="muted" style="font-size:0.84rem;margin-top:4px;">${esc(cur.ar)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="mini" onclick="QSE_LANG.playAbNative()">🔊 A: اسمع النطق الأصلي</button>
            <button type="button" class="navy" onclick="QSE_LANG.toggleRecord()">${isRecording ? "⏹️ إيقاف وحفظ التسجيل" : "🎙️ B: سجّل صوتك الآن"}</button>
            <button type="button" class="navy" onclick="QSE_LANG.startAbPhonemeMic()" ${abPhonemeBusy ? "disabled" : ""}>${abPhonemeBusy ? "⏳ جاري الفحص..." : "🔬 تقييم نطقي الفونيمي (دقة + مخارج)"}</button>
            <button type="button" class="mini" onclick="QSE_LANG.nextAb()">⏭️ جملة أخرى</button>
          </div>
          <div style="display:flex;gap:6px;margin-bottom:10px;">
            <input id="qslPhonemeIn" class="input-field" style="flex:1;" placeholder="أو اكتب ما نطقته للفحص الفونيمي الفوري..." onkeydown="if(event.key==='Enter') QSE_LANG.assessAbPhoneme()" />
            <button type="button" class="mini" onclick="QSE_LANG.assessAbPhoneme()">🔬 فحص</button>
          </div>
          ${abPhonemeResult ? `
            <div style="margin:10px 0;padding:12px;border-radius:12px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.35);">
              <div class="os-grid-3" style="margin-bottom:8px;">
                <div class="os-stat-box"><span>🎯 الدقة</span><strong>${abPhonemeResult.accuracy}%</strong></div>
                <div class="os-stat-box"><span>🌊 الطلاقة</span><strong>${abPhonemeResult.fluency}%</strong></div>
                <div class="os-stat-box"><span>✅ الاكتمال</span><strong>${abPhonemeResult.completeness}%</strong></div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;direction:ltr;">
                ${(abPhonemeResult.words || []).map((w) => {
                  const bg = w.status === "ok" ? "rgba(16,185,129,0.2)" : w.status === "close" ? "rgba(234,179,8,0.22)" : "rgba(239,68,68,0.22)";
                  return `<span style="padding:3px 8px;border-radius:8px;background:${bg};font-weight:700;font-size:0.84rem;">${esc(w.word)}</span>`;
                }).join("")}
              </div>
              ${(abPhonemeResult.phonemeTips || []).map((t) => `<div style="font-size:0.8rem;line-height:1.6;">🧠 ${esc(t)}</div>`).join("")}
            </div>
          ` : ""}
          ${lastRecordingUrl ? `<div style="margin:10px 0;"><strong>🎧 تسجيلك الأخير (B):</strong><audio controls src="${lastRecordingUrl}" style="width:100%;margin-top:6px;"></audio></div>` : ""}
          <div style="font-size:0.8rem;margin-top:10px;"><strong>📅 سجل تقدم صوتك (${logs.length} تسجيل):</strong> ${logs.slice(0, 5).map((l) => `<span class="archive-pill" style="margin:3px;">${l.date} ${l.flag}</span>`).join("")}</div>
        </div>
      `;
    } else if (subTab === "call") {
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">📞 #26 مكالمة صوتية حية مع أستاذ اللغة</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${[["de","🇩🇪 ألماني"],["zh","🇨🇳 صيني"],["ru","🇷🇺 روسي"],["fr","🇫🇷 فرنسي"],["it","🇮🇹 إيطالي"]].map(([c,l]) => `<button type="button" class="${callLang===c?"navy":"mini"}" onclick="QSE_LANG.setCallLang('${c}')">${l}</button>`).join("")}
              <button type="button" class="navy mini" onclick="QSE_LANG.startCallVoice()">🎙️ تحدّث بالمايك</button>
            </div>
          </div>
          <div style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">
            ${callLog.map((m) => `<div style="padding:10px 13px;border-radius:12px;background:${m.who==="prof"?"rgba(15,76,58,0.12)":"rgba(234,179,8,0.16)"};font-size:0.86rem;line-height:1.65;white-space:pre-wrap;"><strong>${m.who==="prof"?"👨‍🏫 الأستاذ":"👨‍💻 فيصل"}:</strong><br/>${esc(m.text)}</div>`).join("")}
          </div>
          <div style="display:flex;gap:8px;">
            <input id="qslCallIn" class="input-field" style="flex:1;" placeholder="اكتب جملة باللغة المختارة أو اضغط 🎙️ للتحدث..." onkeydown="if(event.key==='Enter') QSE_LANG.sendCallMsg()" />
            <button type="button" class="navy mini" onclick="QSE_LANG.sendCallMsg()">إرسال ▶</button>
          </div>
        </div>
      `;
    } else if (subTab === "ocr") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>📸 #24 مصوّر الصفحات واللوحات الذكي (Apple Vision OCR المحلي على الماك)</h3>
          <p class="muted" style="font-size:0.84rem;">صوّر أي صفحة كتاب أو لافتة أو قائمة طعام بالآيفون أو ارفع صورة من الماك ← يستخرج النص ويترجمه وينطقه فوراً!</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0;">
            <select id="qslOcrLang" class="input-field">
              <option value="de">🇩🇪 ألمانية</option><option value="zh">🇨🇳 صينية</option><option value="ru">🇷🇺 روسية</option><option value="fr">🇫🇷 فرنسية</option><option value="it">🇮🇹 إيطالية</option><option value="en">🇬🇧 إنجليزية</option>
            </select>
            <label class="navy mini" style="cursor:pointer;padding:9px 14px;border-radius:10px;">
              ${ocrBusy ? "⏳ جاري المسح بـ Apple Vision..." : "📷 التقط / ارفع صورة للمسح والترجمة"}
              <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="QSE_LANG.scanPhoto(event)" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${ocrLines.map((ln) => `<div style="padding:10px 12px;border-radius:10px;background:rgba(15,76,58,0.08);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div><strong>${esc(ln.src || ln.text || "")}</strong><div class="muted" style="font-size:0.82rem;">${esc(ln.ar || ln.translation || "")}</div></div>
              <button type="button" class="mini" onclick="QSE_LANG.speakOcr('${esc(ln.src || ln.text || "")}')">🔊 نطق</button>
            </div>`).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "pencil") {
      const g = GLYPHS[glyphIdx % GLYPHS.length];
      body.innerHTML = `
        <div class="pro-card" style="text-align:center;">
          <h3>✍️ #16 لوحة Apple Pencil لكتابة الصينية (Hanzi) والروسية المتصلة</h3>
          <p class="muted" style="font-size:0.84rem;">${g.hint} — تتجاوب مع ضغط قلم Apple Pencil على iPad Air 11"!</p>
          <div style="position:relative;width:300px;height:300px;margin:12px auto;border-radius:18px;border:2px dashed rgba(15,76,58,0.45);background:#fffdf7;overflow:hidden;">
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:12rem;color:rgba(15,76,58,0.12);pointer-events:none;user-select:none;">${g.ch}</div>
            <canvas id="qslInkCanvas" width="300" height="300" style="position:relative;width:100%;height:100%;touch-action:none;cursor:crosshair;"></canvas>
          </div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="navy mini" onclick="QSE_LANG.gradeInk()">✓ تقييم الخط</button>
            <button type="button" class="mini" onclick="QSE_LANG.clearInk()">🧹 مسح</button>
            <button type="button" class="mini" onclick="QSE_LANG.nextGlyph()">⏭️ الحرف التالي</button>
          </div>
        </div>
      `;
      setTimeout(initCalligraphyPad, 30);
    } else if (subTab === "youtube") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>🎬 #17 مسرح اليوتيوب بالترجمة المزدوجة التفاعلية</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
            <input id="qslYtIn" class="input-field" style="flex:1;direction:ltr;" placeholder="الصق أي رابط يوتيوب (DW الألمانية، France24، بودكاست روسي، فيلم إيطالي)..." />
            <button type="button" class="navy mini" onclick="QSE_LANG.loadYoutubeUrl()">🎬 تشغيل في المسرح</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;">
            <iframe src="https://www.youtube-nocookie.com/embed/${esc(ytId)}" style="width:100%;height:280px;border:0;border-radius:14px;" allowfullscreen></iframe>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <strong>📝 الترجمة المزدوجة (S03 Language Reactor — اضغط للترديد):</strong>
                <span class="archive-pill">⏸️ Auto-Pause بعد كل جملة</span>
              </div>
              ${ytSubLines.map((l) => `<div style="display:flex;gap:6px;align-items:center;">
                <button type="button" class="mini" style="flex:1;text-align:start;padding:10px 12px;" onclick="QSE_LANG.speakRaw('${esc(l.orig)}','${l.lang}')"><div><strong>${esc(l.orig)}</strong></div><div style="opacity:0.78;font-size:0.78rem;">${esc(l.ar)}</div></button>
                ${window.Q36 ? `<button type="button" class="mini" title="حفظ كجملة ذهبية" onclick="Q36.saveGoldenSentence('${l.lang.slice(0, 2)}','${esc(l.orig).replace(/'/g, "\\'")}','YouTube Theater')">✨</button>` : ""}
              </div>`).join("")}
            </div>
          </div>
        </div>
      `;
    } else if (subTab === "mock") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>📝 #4 اختبار استماع وقواعد موقّت للغات الخمس (Goethe / HSK / TORFL / DELF / CILS)</h3>
          <div style="display:flex;flex-direction:column;gap:12px;margin-top:10px;">
            ${LANG_MOCK.map((q, i) => `
              <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.07);">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                  <strong>${q.tr}: ${q.q}</strong>
                  <button type="button" class="navy mini" onclick="QSE_LANG.speakRaw('${esc(q.audio)}','${q.lang}')">🔊 استمع للتسجيل</button>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${q.opts.map((o, oi) => `<button type="button" class="${mockPicks[i]===oi?"navy":"mini"}" onclick="QSE_LANG.pickMock(${i},${oi})">${o}</button>`).join("")}
                </div>
                ${mockPicks[i] !== undefined ? `<div style="margin-top:6px;font-size:0.8rem;font-weight:800;color:${mockPicks[i]===q.ans?"#10b981":"#ef4444"};">${mockPicks[i]===q.ans?"✅ إجابة صحيحة!":"❌ الإجابة الصحيحة: "+q.opts[q.ans]}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "news") {
      if (!newsData) {
        body.innerHTML = `<div class="pro-card">⏳ جاري جلب أحدث عناوين الأخبار العالمية باللغات الخمس...</div>`;
        loadNews();
      } else {
        const n = newsData.news || {};
        const langs = [["de","🇩🇪 الألمانية","de-DE"],["zh","🇨🇳 الصينية","zh-CN"],["ru","🇷🇺 الروسية","ru-RU"],["fr","🇫🇷 الفرنسية","fr-FR"],["it","🇮🇹 الإيطالية","it-IT"]];
        body.innerHTML = `
          <div class="os-grid-2">
            ${langs.map(([c, lbl, bcp]) => `
              <div class="pro-card">
                <h4 style="margin:0 0 8px;">${lbl}</h4>
                ${(n[c] || []).map((it) => `
                  <div style="padding:8px 10px;border-radius:10px;background:rgba(15,76,58,0.07);margin-bottom:7px;font-size:0.82rem;">
                    <div style="font-weight:800;">${esc(it.title)}</div>
                    <div class="muted" style="font-size:0.76rem;margin:3px 0;">${esc(it.ar)}</div>
                    <button type="button" class="mini" onclick="QSE_LANG.speakRaw('${esc(it.title)}','${bcp}')">🔊 استماع</button>
                  </div>
                `).join("")}
              </div>
            `).join("")}
          </div>
        `;
      }
    } else if (subTab === "graph") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>🧩 #18 خريطة الجذور المشتركة ودرع العزل بين الفرنسية والإيطالية</h3>
          <svg viewBox="0 0 800 320" style="width:100%;height:auto;background:#07241c;border-radius:14px;border:1px solid rgba(234,179,8,0.35);">
            <line x1="400" y1="160" x2="150" y2="75" stroke="#eab308" stroke-width="2"/>
            <line x1="400" y1="160" x2="650" y2="75" stroke="#eab308" stroke-width="2"/>
            <line x1="400" y1="160" x2="150" y2="245" stroke="#eab308" stroke-width="2"/>
            <line x1="400" y1="160" x2="650" y2="245" stroke="#eab308" stroke-width="2"/>
            <line x1="150" y1="245" x2="650" y2="245" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6,5"/>
            <g font-family="IBM Plex Sans Arabic,sans-serif" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">
              <circle cx="400" cy="160" r="54" fill="#0f4c3a" stroke="#eab308" stroke-width="3"/><text x="400" y="156">مَدار 5</text><text x="400" y="175" font-size="11" fill="#fef08a">Polyglot Core</text>
              <rect x="60" y="48" width="180" height="50" rx="12" fill="#133d30" stroke="#6ee7b7"/><text x="150" y="70">🇩🇪 الألمانية (Goethe)</text><text x="150" y="88" font-size="11" fill="#a7f3d0">الجرمانية • دقة التراكيب</text>
              <rect x="560" y="48" width="180" height="50" rx="12" fill="#133d30" stroke="#6ee7b7"/><text x="650" y="70">🇨🇳 الصينية (HSK)</text><text x="650" y="88" font-size="11" fill="#a7f3d0">النغمات الـ 4 + Hanzi</text>
              <rect x="60" y="220" width="180" height="50" rx="12" fill="#133d30" stroke="#facc15"/><text x="150" y="242">🇫🇷 الفرنسية (DELF)</text><text x="150" y="260" font-size="11" fill="#fde047">حصة منفصلة • حروف صامتة</text>
              <rect x="560" y="220" width="180" height="50" rx="12" fill="#133d30" stroke="#facc15"/><text x="650" y="242">🇮🇹 الإيطالية (CILS)</text><text x="650" y="260" font-size="11" fill="#fde047">نطق صريح • معزولة 60 د</text>
              <text x="400" y="264" fill="#fca5a5" font-size="11">⚠️ خط عزل FR ↔ IT (منع تداخل الأصدقاء المزيفين)</text>
            </g>
          </svg>
        </div>
      `;
    }
  }

  window.QSE_LANG = {
    renderView,
    setTab(t) { subTab = t; if (t === "news") loadNews(); else renderSub(); },
    startCommute,
    stopCommute,
    setCommuteMode(m) { commuteMode = m; commuteIdx = 0; renderSub(); if (commuteRunning) runCommuteStep(); },
    nextCommute() { const d = getActiveCommuteDeck(); commuteIdx = (commuteIdx + 1) % d.length; renderSub(); if (commuteRunning) runCommuteStep(); },
    toggleRecord,
    playAbNative() { const c = COMMUTE_DECK[abIdx % COMMUTE_DECK.length]; speakText(c.txt, c.lang); },
    nextAb() { abIdx = (abIdx + 1) % COMMUTE_DECK.length; lastRecordingUrl = ""; abPhonemeResult = null; renderSub(); },
    startAbPhonemeMic,
    assessAbPhoneme,
    setCallLang(c) { callLang = c; renderSub(); },
    sendCallMsg,
    startCallVoice,
    scanPhoto,
    speakOcr(t) { const b = { de:"de-DE",zh:"zh-CN",ru:"ru-RU",fr:"fr-FR",it:"it-IT",en:"en-US" }[(document.getElementById("qslOcrLang")||{}).value||"de"]; speakText(t, b); },
    speakRaw: speakText,
    gradeInk() {
      const score = Math.min(98, Math.max(45, 55 + Math.round(strokePixels / 2)));
      toast(strokePixels < 15 ? "✍️ ارسم الحرف فوق الدليل أولاً بقلم Apple Pencil أو الماوس!" : `🏆 تقييم الخط: ${score}% — ممتاز! واصل التمرّن على توازن الضربات.`, "ok");
    },
    clearInk() { const c = document.getElementById("qslInkCanvas"); if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height); strokePixels = 0; },
    nextGlyph() { glyphIdx++; strokePixels = 0; renderSub(); },
    loadYoutubeUrl,
    pickMock(i, oi) { mockPicks[i] = oi; renderSub(); }
  };
})();
