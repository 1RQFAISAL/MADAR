/* MADAR (مَدار) — All 100 Languages Interactive Tools Engine (#L101–#L200, window.QML, v34)
 * 100% Pure ☀️ Sun Realm (ZERO University distraction!)
 * Progressive 5-Stage Auto-Unlock (20 balanced tools per stage) — ZERO UI clutter!
 */
(function () {
  "use strict";

  const KEY = "madar_lang100_v34";
  let bridge = null;
  let activeToolId = "";
  let filterStage = 0; // 0 = all unlocked, 1..5 = specific stage
  let filterCat = "all";
  let showLocked = false;
  let micStream = null;
  let micAnim = null;

  function defaultState() {
    return {
      simStage: 0, // 0 = auto from study day/sessions, 1..5 = preview simulator
      journal: [{ date: new Date().toISOString().slice(0, 10), lang: "it", txt: "Oggi bevo un caffè e studio cinque lingue." }],
      wordleLang: "it",
      wordleGuesses: [],
      formalMode: "formal",
      cefrChecks: {},
      streakShieldOn: true,
      numIdx: 0,
      scramIdx: 0,
      triviaIdx: 0,
      gameScore: 0,
      todos: ["شرب القهوة الصباحية", "قراءة 5 صفحات إيطالي", "مراجعة بطاقات SRS"]
    };
  }

  let st = (() => {
    try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
    catch (e) { return defaultState(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function allLang() { return (window.MADAR_200_CATALOG && window.MADAR_200_CATALOG.LANG_100) || []; }
  function stages() { return (window.MADAR_200_CATALOG && window.MADAR_200_CATALOG.LANG_STAGES) || []; }
  function getTool(id) { return allLang().find((x) => x.id === id); }

  function speakText(langCode, text, rate = 1.0) {
    try {
      if (window.QuinqueAudio && window.QuinqueAudio.speak) {
        window.QuinqueAudio.speak(text, langCode, { rate });
        return;
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = langCode; u.rate = rate;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function getCurrentStage() {
    if (st.simStage >= 1 && st.simStage <= 5) return st.simStage;
    const appSt = (bridge && bridge.getState) ? bridge.getState() : {};
    const day = Number(appSt.currentDay || 1);
    const sessions = Object.keys(appSt.completed || {}).length;
    if (day >= 28 || sessions >= 100) return 5;
    if (day >= 22 || sessions >= 65) return 4;
    if (day >= 15 || sessions >= 35) return 3;
    if (day >= 8 || sessions >= 15) return 2;
    return 1;
  }

  function isStageUnlocked(s) { return getCurrentStage() >= Number(s); }

  // ===================== RICH POLYGLOT DATASETS =====================
  const WORDLE_TARGETS = {
    it: { word: "AMORE", hint: "كلمة إيطالية من 5 أحرف تعني «الحب»", langName: "🇮🇹 الإيطالية" },
    de: { word: "STADT", hint: "كلمة ألمانية من 5 أحرف تعني «المدينة»", langName: "🇩🇪 الألمانية" },
    fr: { word: "MONDE", hint: "كلمة فرنسية من 5 أحرف تعني «العالم»", langName: "🇫🇷 الفرنسية" },
    ru: { word: "СЛОВО", hint: "كلمة روسية من 5 أحرف تعني «الكلمة» (SLOVO)", langName: "🇷🇺 الروسية" },
    zh: { word: "NIHAO", hint: "تحية صينية بالبينيين من 5 أحرف (مرحباً)", langName: "🇨🇳 الصينية (Pinyin)" }
  };

  const FALSE_FRIENDS = [
    ["🇮🇹 camera", "غرفة (وليست كاميرا!)", "كاميرا = macchina fotografica"],
    ["🇮🇹 burro", "زبدة (وليس حماراً!)", "حمار = asino"],
    ["🇩🇪 Gift", "سُمّ (وليس هدية!)", "هدية = Geschenk"],
    ["🇫🇷 actuellement", "حالياً (وليس فعلياً!)", "فعلياً = en fait"],
    ["🇩🇪 bekommen", "يحصل على (وليس يصبح!)", "يصبح = werden"],
    ["🇷🇺 магазин", "متجر (وليس مجلة!)", "مجلة = журнал"]
  ];

  const RADICALS_ZH = [
    ["休 (xiū)", "يرتاح", "إنسان (亻) يستند إلى شجرة (木) ليأخذ استراحة!"],
    ["好 (hǎo)", "جيد / رائع", "أم (女) بجانب طفلها (子) — قمة الخير والسكينة!"],
    ["明 (míng)", "مشرق / واضح", "الشمس (日) + القمر (月) معاً = نور ساطع!"],
    ["看 (kàn)", "ينظر", "يد (手) فوق عين (目) تحجب الشمس لتنظر بعيداً!"],
    ["安 (ān)", "أمان / سلام", "امرأة (女) داخل سقف بيت آمن (宀)!"]
  ];

  const GERMAN_COMPOUNDS = [
    ["Krankenhaus", "Kranken (مرضى) + Haus (بيت)", "مستشفى 🏥"],
    ["Handschuh", "Hand (يد) + Schuh (حذاء)", "قفاز 🧤"],
    ["Flugzeug", "Flug (طيران) + Zeug (أداة/شيء)", "طائرة ✈️"],
    ["Kühlschrank", "Kühl (بارد) + Schrank (خزانة)", "ثلاجة ❄️"],
    ["Energiesicherheit", "Energie (طاقة) + Sicherheit (أمن)", "أمن الطاقة ⚡"]
  ];

  const RUSSIAN_CURSIVE = [
    ["т", "m", "حرف (ت) المطبوع يُكتب كـ m بالخط المتصل!"],
    ["д", "g / д", "حرف (د) يُكتب أحياناً كـ g في الخط اليدوي!"],
    ["г", "r (معكوسة)", "حرف (غ) يشبه r صغيرة مائلة!"],
    ["и", "u", "حرف (إي) يُكتب كحرف u بالخط المتصل!"],
    ["п", "n", "حرف (ب) يُكتب كحرف n صغيرة!"]
  ];

  const NUMBERS_DRILL = [
    { lang: "fr-FR", spoken: "quatre-vingt-dix-sept", ans: "97", note: "الفرنسية: 4×20 + 17 = 97!" },
    { lang: "de-DE", spoken: "siebenundvierzig", ans: "47", note: "الألمانية تقرأ الآحاد قبل العشرات: 7 و 40 = 47!" },
    { lang: "it-IT", spoken: "ottantacinque", ans: "85", note: "الإيطالية: ottanta (80) + cinque (5) = 85!" },
    { lang: "zh-CN", spoken: "九十八 (jiǔshíbā)", ans: "98", note: "الصينية منطقية جداً: 9 × 10 + 8 = 98!" },
    { lang: "ru-RU", spoken: "шестьдесят три", ans: "63", note: "الروسية: 60 + 3 = 63!" }
  ];

  const SCRAMBLE_BANK = [
    { lang: "de-DE", correct: "Heute lerne ich Deutsch", words: ["Deutsch", "Heute", "ich", "lerne"], tip: "قاعدة Verb-Second: الفعل lerne يجب أن يكون في الموقع الثاني!" },
    { lang: "fr-FR", correct: "Je veux un café", words: ["café", "Je", "un", "veux"], tip: "الفرنسية: الفاعل + الفعل + أداة النكرة + الاسم." },
    { lang: "it-IT", correct: "Parlo cinque lingue oggi", words: ["oggi", "lingue", "Parlo", "cinque"], tip: "الإيطالية تسقط الضمير Io لأن الفعل Parlo يدل عليه!" }
  ];

  // ===================== MAIN VIEW RENDERER (INSIDE ☀️ SUN REALM) =====================
  function renderLang100View(host) {
    if (!host) return;
    const curS = getCurrentStage();
    const list = allLang();
    const unlockedCount = list.filter((x) => isStageUnlocked(x.stage)).length;
    const cats = [...new Set(list.map((x) => x.cat))];

    const visible = list.filter((it) => {
      const open = isStageUnlocked(it.stage);
      if (!showLocked && !open) return false;
      if (filterStage > 0 && it.stage !== filterStage) return false;
      if (filterCat !== "all" && it.cat !== filterCat) return false;
      return true;
    });

    host.innerHTML = `
      <div class="lounge-hero" style="margin-bottom:14px;">
        <div>
          <div class="lounge-kicker">☀️ مَدار للغات — المختبرات الـ 100 التفاعلية بالتفعيل التدريجي الذكي</div>
          <h2 class="lounge-h2">100 أداة لغوية حيّة (تُفتح تلقائياً على 5 مراحل بدون أي زحمة!)</h2>
          <p class="lounge-sub">أنت الآن في <strong>المرحلة ${curS} من 5</strong> — مفتوح لك حالياً <strong>${unlockedCount} أداة جاهزة</strong>، والباقي يفتح تلقائياً كلما تقدّمت في أيامك وجلساتك!</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="mini ${showLocked ? "navy" : ""}" onclick="QML.toggleShowLocked()">
            ${showLocked ? "👁️ إظهار المقفلة: مفعّل" : "✨ إظهار المفتوحة فقط (نظيف بلا زحمة)"}
          </button>
          <select class="input-field" style="padding:5px 10px;font-size:0.8rem;" onchange="QML.setSimStage(Number(this.value))" aria-label="Stage preview">
            <option value="0" ${st.simStage === 0 ? "selected" : ""}>🤖 تفعيل تلقائي حسب تقدمي (المرحلة ${curS})</option>
            ${stages().map((s) => `<option value="${s.id}" ${st.simStage === s.id ? "selected" : ""}>🧪 معاينة ${s.nameAr}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- 5-Stage Progress Strip -->
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button type="button" class="mini ${filterStage === 0 ? "navy" : ""}" onclick="QML.setStageFilter(0)">✨ كل المفتوح (${unlockedCount})</button>
          ${stages().map((s) => {
            const open = isStageUnlocked(s.id);
            return `<button type="button" class="mini ${filterStage === s.id ? "navy" : ""}" onclick="QML.setStageFilter(${s.id})">${open ? "✅" : "🔒"} م${s.id}: ${s.minDay === 1 ? "أسبوع 1" : s.minDay === 8 ? "أسبوع 2" : s.minDay === 15 ? "أسبوع 3" : s.minDay === 22 ? "أسبوع 4" : "B1+"}</button>`;
          }).join("")}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="mini ${filterCat === "all" ? "navy" : ""}" onclick="QML.setCat('all')">كل الفئات (10)</button>
          ${cats.map((c) => `<button type="button" class="mini ${filterCat === c ? "navy" : ""}" onclick="QML.setCat('${c.replace(/'/g, "\\'")}')">${c}</button>`).join("")}
        </div>
      </div>

      <!-- Clean Unlocked Tools Grid -->
      <div class="drip-cards-grid">
        ${visible.map((it) => {
          const open = isStageUnlocked(it.stage);
          return `
            <div class="drip-card ${open ? "is-open" : "is-locked"}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="bt-badge level">#${esc(it.id)} • ${esc(it.cat)}</span>
                <span class="drip-pill ${open ? "open" : "wait"}">${open ? "✅ مفتوحة الآن" : `🔒 المرحلة ${it.stage}`}</span>
              </div>
              <strong style="display:block;margin:6px 0 3px;font-size:0.9rem;">${esc(it.title)}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-bottom:6px;">💡 ${esc(it.ex)}</div>
              <div style="font-size:0.74rem;margin-bottom:8px;color:#0f766e;">🎯 ${esc(it.ben)}</div>
              <div style="display:flex;justify-content:flex-end;">
                ${open
                  ? `<button type="button" class="navy mini" onclick="QML.openTool('${it.id}')">🚀 تشغيل الأداة الآن</button>`
                  : `<span style="font-size:0.72rem;color:#ca8a04;font-weight:800;">تُفتح تلقائياً في المرحلة ${it.stage}</span>`}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ===================== MODAL HOST =====================
  function ensureModal() {
    if (!document.getElementById("madarLangToolModal")) {
      const m = document.createElement("div");
      m.id = "madarLangToolModal";
      m.className = "modal-backdrop";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.onclick = () => closeTool();
      m.innerHTML = `<div class="modal madar-hub-modal" onclick="event.stopPropagation()">
        <div class="modal-head">
          <h2 id="madarLangToolTitle" style="font-size:1.06rem;margin:0;">أداة مَدار اللغوية</h2>
          <button type="button" class="mini" onclick="QML.closeTool()">✕ إغلاق</button>
        </div>
        <div id="madarLangToolBody"></div>
      </div>`;
      document.body.appendChild(m);
    }
  }

  function openTool(id) {
    const t = getTool(id);
    if (!t) return;
    ensureModal();
    activeToolId = id;
    document.getElementById("madarLangToolTitle").textContent = `☀️ #${t.id} — ${t.title} (المرحلة ${t.stage})`;
    document.getElementById("madarLangToolBody").innerHTML = renderToolBody(t);
    document.getElementById("madarLangToolModal").classList.add("open");
    if (t.id === "L156") setTimeout(initGhostCanvas, 50);
  }

  function closeTool() {
    stopMicVisualizer();
    activeToolId = "";
    const m = document.getElementById("madarLangToolModal");
    if (m) m.classList.remove("open");
  }

  function rerenderModal() {
    if (!activeToolId) return;
    const t = getTool(activeToolId);
    const b = document.getElementById("madarLangToolBody");
    if (t && b) {
      b.innerHTML = renderToolBody(t);
      if (t.id === "L156") setTimeout(initGhostCanvas, 50);
    }
  }

  // ===================== 10 REAL INTERACTIVE POLYGLOT ENGINES =====================
  function renderToolBody(t) {
    const hdr = `
      <div class="pro-card" style="margin-bottom:12px;border-color:rgba(16,185,129,0.4);">
        <div style="font-size:0.82rem;line-height:1.55;">
          <div><strong>💡 المثال العملي:</strong> ${esc(t.ex)}</div>
          <div style="margin-top:3px;color:#0f766e;"><strong>🎯 الفائدة لك:</strong> ${esc(t.ben)}</div>
        </div>
      </div>
    `;
    let ui = "";
    switch (t.engine) {
      case "audio_phonetics": ui = renderPhonetics(t); break;
      case "dialogue_sim": ui = renderDialogueSim(t); break;
      case "interference_guard": ui = renderInterference(t); break;
      case "writing_scripts": ui = renderWritingScripts(t); break;
      case "lang_games": ui = renderLangGames(t); break;
      case "lang_analytics": ui = renderLangAnalytics(t); break;
      case "daily_immersion": ui = renderDailyImmersion(t); break;
      default: ui = renderCultureReadingMusic(t); break;
    }
    return hdr + ui;
  }

  // 1) PHONETICS & PITCH CONTOUR (L101–L110)
  function renderPhonetics(t) {
    if (t.id === "L101") {
      return `<div class="pro-card">
        <strong>🎙️ راسم منحنى الصوت والنغمة الحي (Web Audio Pitch Contour)</strong>
        <canvas id="qmlPitchCanvas" width="520" height="120" style="width:100%;height:120px;background:#091529;border-radius:12px;margin:10px 0;"></canvas>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="navy mini" onclick="QML.startMicVisualizer()">🎙️ تشغيل الميكروفون ورسم نبرتك</button>
          <button type="button" class="mini" onclick="QML.stopMicVisualizer()">⏹️ إيقاف</button>
          <button type="button" class="mini" onclick="QML.speak('zh-CN','mā má mǎ mà',0.8)">🔊 سماع النغمات الصينية الـ 4</button>
        </div>
      </div>`;
    }
    const drills = [
      { lang: "de-DE", txt: "Fischers Fritz fischt frische Fische", ar: "تدريب مخارج الشين والراء الألمانية", btn: "🇩🇪" },
      { lang: "zh-CN", txt: "妈妈骂马 (māma mà mǎ)", ar: "تمييز النغمات الصينية الأربع (1-4-3)", btn: "🇨🇳" },
      { lang: "ru-RU", txt: "Хорошо — молокó (خَراشو / مَلاكو)", ar: "قاعدة Akanie: حرف o غير المشدد يُنطق a!", btn: "🇷🇺" },
      { lang: "fr-FR", txt: "Les amis ont un grand hôtel", ar: "وصل الحروف الفرنسية (Liaison: لي-زامي)", btn: "🇫🇷" },
      { lang: "it-IT", txt: "pala (مجرفة) ⇄ palla (كرة)", ar: "الشدّة المزدوجة في الإيطالية تغيّر المعنى تماماً!", btn: "🇮🇹" }
    ];
    return `<div class="pro-card">
      <strong>🎧 مختبر النطق والتقليد بـ 3 سرعات (0.7x / 1.0x / 1.25x)</strong>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
        ${drills.map((d) => `
          <div class="prov-item">
            <div style="font-weight:900;" class="ltr-text">${d.btn} ${esc(d.txt)}</div>
            <div style="font-size:0.78rem;color:var(--muted);margin:3px 0 6px;">${esc(d.ar)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="mini" onclick="QML.speak('${d.lang}','${d.txt.replace(/'/g, "\\'")}',0.7)">🐢 0.7x بطيء</button>
              <button type="button" class="mini navy" onclick="QML.speak('${d.lang}','${d.txt.replace(/'/g, "\\'")}',1.0)">▶ 1.0x طبيعي</button>
              <button type="button" class="mini" onclick="QML.speak('${d.lang}','${d.txt.replace(/'/g, "\\'")}',1.25)">⚡ 1.25x سريع</button>
            </div>
          </div>
        `).join("")}
      </div>
    </div>`;
  }

  // 2) DIALOGUE, FORMAL SWITCHER & ENERGY INTERVIEW IN 5 LANGUAGES (L131–L140)
  function renderDialogueSim(t) {
    if (t.id === "L134") {
      const f = st.formalMode === "formal";
      const rows = [
        ["🇩🇪 الألمانية", f ? "Wie heißen Sie?" : "Wie heißt du?", "de-DE"],
        ["🇫🇷 الفرنسية", f ? "Comment vous appelez-vous ?" : "Comment tu t'appelles ?", "fr-FR"],
        ["🇮🇹 الإيطالية", f ? "Come si chiama Lei?" : "Come ti chiami?", "it-IT"],
        ["🇷🇺 الروسية", f ? "Как Вас зовут?" : "Как тебя зовут?", "ru-RU"],
        ["🇨🇳 الصينية", f ? "请问您贵姓？(Nín)" : "你叫什么名字？(Nǐ)", "zh-CN"]
      ];
      return `<div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <strong>👔 مبدّل صيغة الرسميات والأصدقاء الفوري</strong>
          <button type="button" class="navy mini" onclick="QML.toggleFormal()">${f ? "👔 الوضع الحالي: رسمي (Sie/Vous) — بدّل للودي" : "🤝 الوضع الحالي: ودي (Du/Tu) — بدّل للرسمي"}</button>
        </div>
        ${rows.map(([l, s, c]) => `<div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><div><strong>${l}:</strong> <span class="ltr-text">${esc(s)}</span></div><button type="button" class="mini" onclick="QML.speak('${c}','${s.replace(/'/g, "\\'")}',1)">🔊</button></div>`).join("")}
      </div>`;
    }
    if (t.id === "L137") {
      const pitches = [
        ["🇩🇪", "de-DE", "Ich bin Cybersicherheits- und GRC-Spezialist im Energiesektor.", "أنا متخصص في الأمن السيبراني والحوكمة بقطاع الطاقة."],
        ["🇫🇷", "fr-FR", "Je suis spécialiste en cybersécurité et gouvernance dans le secteur de l'énergie.", "أنا متخصص في الأمن السيبراني والحوكمة بقطاع الطاقة."],
        ["🇮🇹", "it-IT", "Sono specialista in sicurezza informatica e GRC nel settore energetico.", "أنا متخصص في الأمن السيبراني والحوكمة بقطاع الطاقة."],
        ["🇷🇺", "ru-RU", "Я специалист по кибербезопасности и GRC в энергетическом секторе.", "أنا متخصص في الأمن السيبراني والحوكمة بقطاع الطاقة."],
        ["🇨🇳", "zh-CN", "我是能源行业的网络安全和GRC专家。", "أنا متخصص في الأمن السيبراني والحوكمة بقطاع الطاقة."]
      ];
      return `<div class="pro-card">
        <strong>💼 تقديم نفسك كمختص أمن طاقة و GRC باللغات الخمس (مبهر أمام Siemens و ABB!)</strong>
        ${pitches.map(([fl, lc, txt, ar]) => `<div class="prov-item" style="margin-top:7px;"><div style="display:flex;justify-content:space-between;gap:8px;"><strong class="ltr-text">${fl} ${esc(txt)}</strong><button type="button" class="mini navy" onclick="QML.speak('${lc}','${txt.replace(/'/g, "\\'")}',0.95)">🔊 نطق</button></div><div style="font-size:0.76rem;color:var(--muted);margin-top:3px;">${ar}</div></div>`).join("")}
      </div>`;
    }
    const rescue = [
      ["🇩🇪", "de-DE", "Wie sagt man das auf Deutsch?", "كيف يُقال هذا بالألمانية؟"],
      ["🇫🇷", "fr-FR", "Pouvez-vous répéter plus lentement ?", "هل يمكنك التكرار ببطء أكثر؟"],
      ["🇮🇹", "it-IT", "Non ho capito bene, può ripetere?", "لم أفهم جيداً، هل تعيدها؟"],
      ["🇷🇺", "ru-RU", "Повторите, пожалуйста, медленнее.", "أعدها من فضلك بشكل أبطأ."],
      ["🇨🇳", "zh-CN", "请再说一遍，慢一点。", "من فضلك أعدها ببطء."]
    ];
    return `<div class="pro-card">
      <strong>🗣️ ${esc(t.title)} — جمل تفاعلية ناطقة</strong>
      ${rescue.map(([fl, lc, txt, ar]) => `<div class="prov-item" style="margin-top:7px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong class="ltr-text">${fl} ${esc(txt)}</strong><div style="font-size:0.76rem;color:var(--muted);">${ar}</div></div><button type="button" class="mini navy" onclick="QML.speak('${lc}','${txt.replace(/'/g, "\\'")}',0.95)">🔊 استمع</button></div>`).join("")}
    </div>`;
  }

  // 3) INTERFERENCE GUARD (L141–L150)
  function renderInterference(t) {
    if (t.id === "L141") {
      return `<div class="pro-card">
        <strong>⚠️ بطاقات الأصدقاء المزيفون (False Friends) — اضغط لحفظها في SRS:</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:8px;">
          ${FALSE_FRIENDS.map(([w, mean, fix]) => `<div class="drip-mod-item" style="border-color:rgba(245,158,11,0.5);"><strong>${w}</strong><div style="color:#ef4444;font-size:0.8rem;font-weight:800;margin:3px 0;">${mean}</div><div style="font-size:0.74rem;color:#10b981;margin-bottom:5px;">✅ الصحيح: ${fix}</div><button type="button" class="mini" onclick="QML.saveToSrs('it','${w.replace(/'/g, "")}','${mean.replace(/'/g, "")}')">+ حفظ في SRS</button></div>`).join("")}
        </div>
      </div>`;
    }
    if (t.id === "L143") {
      return `<div class="pro-card">
        <strong>🌳 شجرة الجذور المشتركة (احفظ 5 كلمات بجهد واحدة واستمع لها!):</strong>
        ${[
          ["موسيقى 🎵", "Musik (DE) • musique (FR) • musica (IT) • музыка (RU) • 音乐 (ZH)", "it-IT", "musica"],
          ["طاقة ⚡", "Energie (DE) • énergie (FR) • energia (IT) • энергия (RU) • 能源 (ZH)", "de-DE", "Energie"],
          ["معلومات ℹ️", "Information (DE) • information (FR) • informazione (IT) • информация (RU) • 信息 (ZH)", "fr-FR", "information"]
        ].map(([k, v, lc, sp]) => `<div class="prov-item" style="margin-top:7px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>${k}:</strong> <span class="ltr-text">${v}</span></div><button type="button" class="mini navy" onclick="QML.speak('${lc}','${sp}',0.95)">🔊</button></div>`).join("")}
      </div>`;
    }
    return `<div class="pro-card">
      <strong>🛡️ ${esc(t.title)}</strong>
      <div class="prov-item" style="margin-top:8px;">
        <strong>مقارنة جنس الأسماء (der/die/das ⇄ le/la):</strong>
        <div style="font-size:0.82rem;margin-top:6px;">
          ☀️ <strong>الشمس:</strong> مؤنث بالألمانية <span style="color:#ec4899;">die Sonne</span> ⇄ مذكر بالفرنسية <span style="color:#3b82f6;">le soleil</span> والإيطالية <span style="color:#3b82f6;">il sole</span>!<br/>
          🌙 <strong>القمر:</strong> مذكر بالألمانية <span style="color:#3b82f6;">der Mond</span> ⇄ مؤنث بالفرنسية <span style="color:#ec4899;">la lune</span> والإيطالية <span style="color:#ec4899;">la luna</span>!
        </div>
      </div>
      <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="mini navy" onclick="QML.speak('it-IT','Buongiorno, ora penso solo in italiano!',1)">🇮🇹 جملة تصفير اللسان (إيطالي)</button>
        <button type="button" class="mini navy" onclick="QML.speak('fr-FR','Bonjour, maintenant je pense uniquement en français !',1)">🇫🇷 جملة تصفير اللسان (فرنسي)</button>
        <button type="button" class="mini navy" onclick="QML.speak('de-DE','Guten Tag, jetzt denke ich nur auf Deutsch!',1)">🇩🇪 جملة تصفير اللسان (ألماني)</button>
      </div>
    </div>`;
  }

  // 4) WRITING & SCRIPTS LAB (L151–L160)
  function renderWritingScripts(t) {
    if (t.id === "L151") {
      return `<div class="pro-card">
        <strong>✍️ مدرّب الخط الروسي المتصل (Print ⇄ Cursive — اضغط للنطق الروسي!)</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">
          ${RUSSIAN_CURSIVE.map(([p, c, n]) => `<button type="button" class="drip-mod-item is-open" style="text-align:start;cursor:pointer;" onclick="QML.speak('ru-RU','${p}',0.85)"><div style="font-size:1.3rem;font-weight:900;">${p} ➔ <em style="color:#eab308;">${c}</em> 🔊</div><div style="font-size:0.76rem;margin-top:4px;">${n}</div></button>`).join("")}
        </div>
      </div>`;
    }
    if (t.id === "L152") {
      return `<div class="pro-card">
        <strong>🇨🇳 قصص جذور الرموز الصينية (Radicals Visual Stories)</strong>
        ${RADICALS_ZH.map(([ch, m, story]) => `<div class="prov-item" style="margin-top:7px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong style="font-size:1.15rem;">${ch}</strong> — <strong>${m}</strong><div style="font-size:0.78rem;color:var(--muted);">${story}</div></div><button type="button" class="mini" onclick="QML.speak('zh-CN','${ch[0]}',0.85)">🔊</button></div>`).join("")}
      </div>`;
    }
    if (t.id === "L153") {
      return `<div class="pro-card">
        <strong>🇩🇪 مقسّم الكلمات الألمانية المركّبة الطويلة</strong>
        ${GERMAN_COMPOUNDS.map(([w, parts, ar]) => `<div class="prov-item" style="margin-top:7px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong class="ltr-text">${w}</strong> = ${parts} ➔ <strong>${ar}</strong></div><button type="button" class="mini" onclick="QML.speak('de-DE','${w}',0.9)">🔊</button></div>`).join("")}
      </div>`;
    }
    if (t.id === "L154") {
      return `<div class="pro-card">
        <strong>⌨️ اختصارات كيبورد الماك للغات الخمس (جرّب كتابة ß و ü و é هنا!):</strong>
        <input class="input-field ltr-text" style="width:100%;margin:8px 0;" placeholder="جرّب الاختصارات الآن: Option+S = ß | Option+E ثم e = é" />
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:7px;">
          ${[["ß (ألماني)", "Option + S"], ["ä / ö / ü", "Option + U ثم الحرف"], ["é (فرنسي)", "Option + E ثم e"], ["è / à / ù", "Option + ` ثم الحرف"], ["ç (فرنسي)", "Option + C"], ["إيطالي è/ò", "اضغط مطوّلاً على الحرف!"]].map(([ch, k]) => `<div class="drip-kpi"><span>${ch}</span><strong class="ltr-text">${k}</strong></div>`).join("")}
        </div>
      </div>`;
    }
    if (t.id === "L155") {
      return `<div class="pro-card">
        <strong>📓 دفتر اليوميات المصغّر (3 جمل يومياً محفوظة)</strong>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <select id="qmlJLang" class="input-field"><option value="it">🇮🇹 IT</option><option value="fr">🇫🇷 FR</option><option value="de">🇩🇪 DE</option><option value="ru">🇷🇺 RU</option><option value="zh">🇨🇳 ZH</option></select>
          <input id="qmlJIn" class="input-field" style="flex:1;" placeholder="اكتب 3 جمل قصيرة عن يومك..." />
          <button type="button" class="navy mini" onclick="QML.addJournal()">💾 حفظ</button>
        </div>
        ${st.journal.map((j) => `<div class="prov-item" style="margin-bottom:5px;"><strong>[${j.lang.toUpperCase()} • ${j.date}]:</strong> <span class="ltr-text">${esc(j.txt)}</span></div>`).join("")}
      </div>`;
    }
    if (t.id === "L156") {
      return `<div class="pro-card">
        <strong>🖌️ لوحة الرسم بالشفاف الموجّه (Ghost Overlay — ارسم فوق الرمز 爱!)</strong>
        <canvas id="qmlGhostCanvas" width="320" height="200" style="display:block;margin:10px auto;background:#faf6ee;border:2px solid #0f4c3a;border-radius:14px;touch-action:none;cursor:crosshair;"></canvas>
        <div style="text-align:center;"><button type="button" class="mini" onclick="QML.clearGhostCanvas()">🧹 مسح وإعادة الرسم</button></div>
      </div>`;
    }
    if (t.id === "L159") {
      return `<div class="pro-card">
        <strong>🇷🇺 جدول الحالات الإعرابية الروسية الـ 6 لكلمة «كتاب» (اضغط للاستماع!):</strong>
        ${[
          ["1. Nominative (فاعل)", "кни́га", "هذه كتاب"],
          ["2. Genitive (ملكية/نفي)", "кни́ги", "بدون كتاب"],
          ["3. Dative (إلى/لـ)", "кни́ге", "مخصص للكتاب"],
          ["4. Accusative (مفعول به)", "кни́гу", "أقرأ كتاباً (Я читаю книгу)"],
          ["5. Instrumental (بواسطة)", "кни́гой", "مع الكتاب"],
          ["6. Prepositional (عن/في)", "о кни́ге", "أتحدث عن الكتاب"]
        ].map(([c, f, m]) => `<div class="prov-item" style="margin-top:5px;display:flex;justify-content:space-between;align-items:center;gap:6px;"><strong>${c}</strong><span class="ltr-text" style="color:#eab308;font-weight:900;">${f}</span><span>${m}</span><button type="button" class="mini" onclick="QML.speak('ru-RU','${f}',0.9)">🔊</button></div>`).join("")}
      </div>`;
    }
    return `<div class="pro-card">
      <strong>🇨🇳 مختبر اختيار الرمز الصيني بالبينيين (IME Practice: <code>shi</code>)</strong>
      <p class="subtitle">جملة: «أنا طالب علوم حاسب» (Wǒ ___ xuésheng) — اختر الرمز الصحيح لصوت <code>shì</code>:</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="mini navy" onclick="toast('✅ ممتاز! 是 تعني (أكون / is)!','ok')">1) 是 (يكون)</button>
        <button type="button" class="mini" onclick="toast('❌ 十 تعني الرقم 10 — حاول ثانية!','warn')">2) 十 (عشرة)</button>
        <button type="button" class="mini" onclick="toast('❌ 时 تعني الوقت — حاول ثانية!','warn')">3) 时 (وقت)</button>
      </div>
    </div>`;
  }

  // 5) PLAYABLE POLYGLOT GAMES (L171–L180)
  function renderLangGames(t) {
    if (t.id === "L171") {
      const cfg = WORDLE_TARGETS[st.wordleLang] || WORDLE_TARGETS.it;
      const target = cfg.word;
      return `<div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
          <strong>🟩 لعبة Wordle الخماسية (5 أحرف — ${cfg.langName})</strong>
          <select class="input-field" style="padding:3px 8px;" onchange="QML.setWordleLang(this.value)">
            ${Object.keys(WORDLE_TARGETS).map((k) => `<option value="${k}" ${st.wordleLang === k ? "selected" : ""}>${WORDLE_TARGETS[k].langName}</option>`).join("")}
          </select>
        </div>
        <div style="font-size:0.78rem;color:var(--muted);margin:6px 0;">💡 تلميح: ${cfg.hint}</div>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <input id="qmlWordleIn" maxlength="5" class="input-field ltr-text" style="flex:1;text-transform:uppercase;letter-spacing:4px;font-weight:900;" placeholder="اكتب 5 أحرف..." />
          <button type="button" class="navy mini" onclick="QML.submitWordle()">تخمين 🎯</button>
          <button type="button" class="mini" onclick="QML.resetWordle()">↺ جديد</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${st.wordleGuesses.map((g) => `
            <div style="display:flex;gap:5px;justify-content:center;direction:ltr;">
              ${Array.from(g).map((ch, i) => {
                const bg = ch === target[i] ? "#16a34a" : target.includes(ch) ? "#ca8a04" : "#334155";
                return `<span style="width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;background:${bg};color:#fff;font-weight:900;font-size:1.1rem;">${esc(ch)}</span>`;
              }).join("")}
            </div>
          `).join("")}
        </div>
      </div>`;
    }
    if (t.id === "L178") {
      const it = NUMBERS_DRILL[st.numIdx % NUMBERS_DRILL.length];
      return `<div class="pro-card">
        <strong>🔢 تحدي الأرقام السريع (الفرنسية والألمانية والـ 5 لغات!)</strong>
        <p style="font-size:1.1rem;font-weight:900;margin:10px 0;" class="ltr-text">${esc(it.spoken)}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button type="button" class="mini" onclick="QML.speak('${it.lang}','${it.spoken.replace(/'/g, "\\'")}',0.9)">🔊 اسمع الرقم</button>
          <input id="qmlNumIn" class="input-field" style="width:110px;" placeholder="الرقم؟" />
          <button type="button" class="navy mini" onclick="QML.checkNum('${it.ans}','${esc(it.note).replace(/'/g, "\\'")}')">تحقق</button>
          <button type="button" class="mini" onclick="QML.nextNum()">التالي ←</button>
        </div>
        <div id="qmlNumFb" style="font-weight:800;font-size:0.82rem;"></div>
      </div>`;
    }
    const sc = SCRAMBLE_BANK[st.scramIdx % SCRAMBLE_BANK.length];
    return `<div class="pro-card">
      <strong>🧩 ${esc(t.title)} (النقاط: ${st.gameScore})</strong>
      <p class="subtitle">رتّب الكلمات التالية لتكوين جملة سليمة: <strong class="ltr-text">${sc.words.join("  •  ")}</strong></p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
        <input id="qmlScramIn" class="input-field ltr-text" style="flex:1;" placeholder="اكتب الجملة بالترتيب الصحيح..." />
        <button type="button" class="navy mini" onclick="QML.checkScram('${sc.correct.replace(/'/g, "\\'")}','${sc.lang}','${esc(sc.tip).replace(/'/g, "\\'")}')">تحقق</button>
        <button type="button" class="mini" onclick="QML.nextScram()">جملة أخرى ←</button>
      </div>
      <div id="qmlScramFb" style="font-size:0.82rem;font-weight:800;"></div>
    </div>`;
  }

  // 6) ANALYTICS & SMART EXAM-WEEK STREAK SHIELD (L181–L190)
  function renderLangAnalytics(t) {
    if (t.id === "L185") {
      return `<div class="pro-card">
        <strong>🛡️ درع تجميد السلسلة الذكي في أسابيع اختبارات الجامعة!</strong>
        <p class="subtitle">عند دخول أسبوع الميدتيرم (W6) أو الفاينل (W12) في عالم الجامعة، يحمي هذا الدرع سلسلتك اللغوية تلقائياً فلا تضيع أبداً!</p>
        <button type="button" class="navy mini" onclick="QML.toggleShield()">${st.streakShieldOn ? "✅ درع الامتحانات مفعّل تلقائياً" : "🛡️ تفعيل درع الامتحانات الآن"}</button>
      </div>`;
    }
    const items = ["أستطيع تقديم نفسي وتخصصي بـ 5 لغات (A1)", "أستطيع طلب القهوة والطعام وحجز فندق (A1+)", "أفهم الفكرة العامة لقصة قصيرة أو أغنية (A2)", "أستطيع وصف عملي في قطاع الطاقة بجمل مترابطة (B1)"];
    const done = items.filter((_, i) => st.cefrChecks[i]).length;
    return `<div class="pro-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>📊 تقييم CEFR Can-Do وتحليلات اللغات الخمس</strong>
        <span class="bt-badge level">${done === 4 ? "B1 جاهز 🏆" : done >= 2 ? "A2 متقدم" : "A1 نشط"} (${done}/4)</span>
      </div>
      ${items.map((lbl, i) => `<label class="prov-item" style="display:flex;gap:8px;align-items:center;margin-bottom:6px;cursor:pointer;"><input type="checkbox" ${st.cefrChecks[i] ? "checked" : ""} onchange="QML.toggleCefr(${i})" /><span>${lbl}</span></label>`).join("")}
    </div>`;
  }

  // 7) DAILY IMMERSION & 5-LANGUAGE INSTANT COMPARATOR (L191–L200)
  function renderDailyImmersion(t) {
    if (t.id === "L198") {
      return `<div class="pro-card">
        <strong>🌐 مقارن الكلمة الفوري عبر اللغات الخمس (مربوط بخادمك المحلي!)</strong>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <input id="qmlCmpWord" class="input-field" style="flex:1;" placeholder="اكتب أي كلمة بالعربي أو الإنجليزي (مثل: طاقة، مستقبل، قهوة)..." value="مستقبل" />
          <button type="button" class="navy mini" onclick="QML.compare5Langs()">⚡ ترجم وانطق بالـ 5 لغات</button>
        </div>
        <div id="qmlCmpOut"></div>
      </div>`;
    }
    if (t.id === "L196") {
      return `<div class="pro-card">
        <strong>✅ قائمة مهامك اليومية بـ 5 لغات</strong>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <input id="qmlTodoIn" class="input-field" style="flex:1;" placeholder="أضف مهمة يومية..." />
          <button type="button" class="navy mini" onclick="QML.addTodo()">+ إضافة</button>
        </div>
        ${st.todos.map((td) => `<div class="prov-item" style="margin-bottom:5px;">📌 ${esc(td)}</div>`).join("")}
      </div>`;
    }
    return `<div class="pro-card">
      <strong>⚡ ${esc(t.title)} — جرعة سريعة ناطقة (دقيقتان)</strong>
      ${[
        ["🇩🇪 Einstellungen", "الإعدادات (لغة الماك/الآيفون)", "de-DE", "Einstellungen"],
        ["🇫🇷 Paramètres • slt (salut)", "الإعدادات + اختصار رسائل", "fr-FR", "Paramètres"],
        ["🇮🇹 Impostazioni • Andiamo!", "الإعدادات + هيا ننطلق!", "it-IT", "Impostazioni"],
        ["🇷🇺 Настройки • Привет!", "الإعدادات + مرحباً!", "ru-RU", "Настройки"],
        ["🇨🇳 设置 (Shèzhì) • 666!", "الإعدادات + رائع جداً!", "zh-CN", "设置"]
      ].map(([a, b, lc, sp]) => `<div class="prov-item" style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;"><div><strong class="ltr-text">${a}</strong><div style="font-size:0.75rem;color:var(--muted);">${b}</div></div><button type="button" class="mini navy" onclick="QML.speak('${lc}','${sp}',0.95)">🔊</button></div>`).join("")}
      <div style="margin-top:10px;"><button type="button" class="mini" onclick="window.print()">🖨️ طباعة ورقة الجيب (Cheat Sheet)</button></div>
    </div>`;
  }

  // 8) CULTURE, READING & MUSIC STUDIO (L111–L130, L161–L170)
  function renderCultureReadingMusic(t) {
    const cards = [
      ["🇮🇹 وصفة تيراميسو + متحف أوفيزي", "Mescolare il mascarpone con il caffè espresso!", "it-IT", "اخلط الماسكاربوني مع قهوة الإسبريسو!"],
      ["🇫🇷 أمثال فرنسية + RFI Savoirs", "Petit à petit, l'oiseau fait son nid.", "fr-FR", "شيئاً فشيئاً يبني العصفور عشه (الصبر والإنجاز)."],
      ["🇩🇪 إتيكيت ألمانيا + DW Nicos Weg", "Pünktlichkeit ist in Deutschland sehr wichtig.", "de-DE", "الالتزام بالدقيقة مقدس جداً في ألمانيا!"],
      ["🇷🇺 الأدب الروسي + الإرميتاج", "Красота спасёт мир (دوستويفسكي).", "ru-RU", "الجمال سينقذ العالم — مقولة خالدة!"],
      ["🇨🇳 حكمة صينية + شاي الياسمين", "喝一杯茉莉花茶，慢慢品尝。", "zh-CN", "اشرب كوباً من شاي الياسمين وتذوقه بهدوء."]
    ];
    return `<div class="pro-card">
      <strong>🌍 ${esc(t.title)} — محتوى تفاعلي ناطق + حفظ مباشر في SRS</strong>
      ${cards.map(([h, s, lc, ar]) => `
        <div class="prov-item" style="margin-top:7px;">
          <div style="font-size:0.76rem;color:#0f766e;font-weight:800;">${h}</div>
          <div style="font-weight:900;margin:3px 0;" class="ltr-text">${esc(s)}</div>
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:6px;">${ar}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="mini navy" onclick="QML.speak('${lc}','${s.replace(/'/g, "\\'")}',0.95)">🔊 استمع</button>
            <button type="button" class="mini" onclick="QML.saveToSrs('${lc.slice(0, 2)}','${s.replace(/'/g, "\\'")}','${ar.replace(/'/g, "\\'")}')">+ حفظ في SRS</button>
          </div>
        </div>
      `).join("")}
    </div>`;
  }

  // ===================== CANVAS & MIC HELPERS =====================
  function initGhostCanvas() {
    const cv = document.getElementById("qmlGhostCanvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const drawGuide = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "rgba(15,76,58,0.16)";
      ctx.font = "bold 140px serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("爱", cv.width / 2, cv.height / 2 + 6);
    };
    drawGuide();
    let drawing = false;
    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return { x: (pt.clientX - r.left) * (cv.width / r.width), y: (pt.clientY - r.top) * (cv.height / r.height) };
    };
    cv.onpointerdown = (e) => { drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
    cv.onpointermove = (e) => { if (!drawing) return; const p = pos(e); ctx.strokeStyle = "#14213d"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineTo(p.x, p.y); ctx.stroke(); };
    cv.onpointerup = () => { drawing = false; };
  }

  async function startMicVisualizer() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const actx = new (window.AudioContext || window.webkitAudioContext)();
      const src = actx.createMediaStreamSource(micStream);
      const an = actx.createAnalyser();
      an.fftSize = 256;
      src.connect(an);
      const buf = new Uint8Array(an.frequencyBinCount);
      const draw = () => {
        const cv = document.getElementById("qmlPitchCanvas");
        if (!cv) return;
        const ctx = cv.getContext("2d");
        an.getByteTimeDomainData(buf);
        ctx.fillStyle = "#091529"; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.5; ctx.beginPath();
        const slice = cv.width / buf.length;
        for (let i = 0; i < buf.length; i++) {
          const y = (buf[i] / 128) * (cv.height / 2);
          if (i === 0) ctx.moveTo(0, y); else ctx.lineTo(i * slice, y);
        }
        ctx.stroke();
        micAnim = requestAnimationFrame(draw);
      };
      draw();
      toast("🎙️ الميكروفون يعمل — انطق الآن لمشاهدة منحنى نبرتك!", "ok");
    } catch (e) {
      toast("⚠️ اسمح بالوصول للميكروفون في Safari لتشغيل راسم الموجة الصوتية.", "warn");
    }
  }

  function stopMicVisualizer() {
    if (micAnim) cancelAnimationFrame(micAnim);
    if (micStream) { micStream.getTracks().forEach((tr) => tr.stop()); micStream = null; }
  }

  window.QML = {
    init(b) { bridge = b; },
    renderLang100View,
    openTool,
    closeTool,
    speak: speakText,
    startMicVisualizer,
    stopMicVisualizer,
    clearGhostCanvas: initGhostCanvas,
    toggleShowLocked() { showLocked = !showLocked; const h = document.getElementById("lang100Host"); if (h) renderLang100View(h); },
    setSimStage(v) { st.simStage = v; save(); const h = document.getElementById("lang100Host"); if (h) renderLang100View(h); },
    setStageFilter(v) { filterStage = v; const h = document.getElementById("lang100Host"); if (h) renderLang100View(h); },
    setCat(c) { filterCat = c; const h = document.getElementById("lang100Host"); if (h) renderLang100View(h); },
    toggleFormal() { st.formalMode = st.formalMode === "formal" ? "casual" : "formal"; save(); rerenderModal(); },
    addJournal() {
      const l = (document.getElementById("qmlJLang") || {}).value || "it";
      const txt = ((document.getElementById("qmlJIn") || {}).value || "").trim();
      if (!txt) return;
      st.journal.unshift({ date: new Date().toISOString().slice(0, 10), lang: l, txt });
      save(); rerenderModal(); toast("📓 تم حفظ تدوينتك اليومية!", "ok");
    },
    setWordleLang(l) { st.wordleLang = l; st.wordleGuesses = []; save(); rerenderModal(); },
    resetWordle() { st.wordleGuesses = []; save(); rerenderModal(); },
    submitWordle() {
      const g = ((document.getElementById("qmlWordleIn") || {}).value || "").trim().toUpperCase();
      if (g.length !== 5) return toast("أدخل كلمة من 5 أحرف بالضبط!", "warn");
      const target = (WORDLE_TARGETS[st.wordleLang] || WORDLE_TARGETS.it).word;
      st.wordleGuesses.push(g); save(); rerenderModal();
      if (g === target) toast("🏆 أحسنت! خمنت كلمة اليوم بدقة 100%!", "ok");
    },
    checkNum(ans, note) {
      const g = ((document.getElementById("qmlNumIn") || {}).value || "").trim();
      const fb = document.getElementById("qmlNumFb");
      if (fb) fb.innerHTML = g === ans ? `<span style="color:#10b981;">✅ إجابة دقيقة! ${note}</span>` : `<span style="color:#f59e0b;">❌ الصحيح هو ${ans} — ${note}</span>`;
    },
    nextNum() { st.numIdx++; save(); rerenderModal(); },
    checkScram(correct, lc, tip) {
      const g = ((document.getElementById("qmlScramIn") || {}).value || "").trim().toLowerCase();
      const fb = document.getElementById("qmlScramFb");
      if (g === correct.toLowerCase()) {
        st.gameScore += 10; save();
        speakText(lc, correct, 0.95);
        if (fb) fb.innerHTML = `<span style="color:#10b981;">✅ ممتاز (+10)! ${tip}</span>`;
      } else if (fb) {
        fb.innerHTML = `<span style="color:#f59e0b;">❌ الترتيب الصحيح: <strong class="ltr-text">${correct}</strong> — ${tip}</span>`;
      }
    },
    nextScram() { st.scramIdx++; save(); rerenderModal(); },
    toggleShield() { st.streakShieldOn = !st.streakShieldOn; save(); rerenderModal(); },
    toggleCefr(i) { st.cefrChecks[i] = !st.cefrChecks[i]; save(); rerenderModal(); },
    addTodo() {
      const v = ((document.getElementById("qmlTodoIn") || {}).value || "").trim();
      if (!v) return;
      st.todos.unshift(v); save(); rerenderModal();
    },
    saveToSrs(langId, target, meaning) {
      if (bridge && bridge.addPhraseToBankAndSrs) bridge.addPhraseToBankAndSrs(langId, target, target, meaning, "");
      else toast(`✅ تم حفظ "${target}" في بنك SRS!`, "ok");
    },
    async compare5Langs() {
      const w = ((document.getElementById("qmlCmpWord") || {}).value || "").trim();
      const out = document.getElementById("qmlCmpOut");
      if (!w || !out) return;
      out.innerHTML = "⏳ جاري الترجمة عبر اللغات الخمس...";
      try {
        const res = await fetch(`/api/translate_all?text=${encodeURIComponent(w)}`).then((r) => r.json());
        const tr = (res && (res.translations || res.results || res)) || {};
        const langs = [["de", "🇩🇪 الألمانية", "de-DE"], ["zh", "🇨🇳 الصينية", "zh-CN"], ["ru", "🇷🇺 الروسية", "ru-RU"], ["fr", "🇫🇷 الفرنسية", "fr-FR"], ["it", "🇮🇹 الإيطالية", "it-IT"]];
        out.innerHTML = langs.map(([k, lbl, lc]) => {
          const val = (typeof tr[k] === "string" ? tr[k] : (tr[k] && (tr[k].text || tr[k].translated))) || w;
          return `<div class="prov-item" style="margin-top:5px;display:flex;justify-content:space-between;align-items:center;"><div><strong>${lbl}:</strong> <span class="ltr-text">${esc(val)}</span></div><button type="button" class="mini navy" onclick="QML.speak('${lc}','${String(val).replace(/'/g, "\\'")}',0.95)">🔊</button></div>`;
        }).join("");
      } catch (e) {
        out.innerHTML = "⚠️ تأكد من تشغيل خادم مَدار المحلي للترجمة الحية.";
      }
    }
  };
})();
