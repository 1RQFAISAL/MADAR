/* ============================================================================
 * MADAR ENGLISH -> C1 MASTERY ACADEMY + 5-LANGUAGES HOLD MODE (v49 — window.QEN)
 * 100% Isolated inside ☀️ Sun Realm — Preserves all 5 other languages safely ON HOLD!
 *   - Official EF SET (efset.org) 90-Min 4-Skills Score Calibrator & Roadmap
 *   - 1-Click HOLD / RESUME Toggle for German, Mandarin, Russian, French & Italian
 *   - Daily 03:45 AM - 05:25 AM C1 Mastery Schedule (Right after University!)
 *   - 3 Parallel Tracks: General C1 Fluency | Academic IELTS/CAE | Executive CS & Energy GRC
 *   - Interactive C1 Grammar Lab, Executive Writing Grader, A/B Speaking & Timed C1 Mock
 * ============================================================================ */
(function () {
  "use strict";

  const KEY = "madar_english_c1_v50";
  const DEFAULT_STATE = {
    holdOtherLangs: true,
    studentName: "FAISAL RAKAN",
    efset: {
      taken: true,
      overall: 50,
      reading: 44,
      listening: 56,
      writing: 45,
      speaking: 53,
      cefr: "B1 Intermediate (نقطة واحدة عن B2!)",
      certUrl: "https://cert.efset.org/72mbVm",
      date: "2026-12-09"
    },
    completedLessons: {},
    dailyChecks: {},
    writingDraft: "",
    mockScore: null,
    accent: "en-GB",
    tutorLog: [
      { who: "tutor", text: "Congratulations, Faisal Rakan! Your official EF SET score is 50/100 — just 1 point away from B2! Your Listening (56, B2) and Speaking (53, B2) are ALREADY Upper-Intermediate. By targeting Reading (44) and Writing (45) with our 35+35 min daily sprint, you will cross B2 in ~3 weeks and reach C1 (61+) in ~14 weeks! Ready for today's C1 Reading & Writing upgrade?" }
    ]
  };

  function getPassages() {
    return (window.EN_C1_BANK && Array.isArray(window.EN_C1_BANK.passages) && window.EN_C1_BANK.passages.length)
      ? window.EN_C1_BANK.passages : READING_PASSAGES;
  }
  function getDrills() {
    return (window.EN_C1_BANK && Array.isArray(window.EN_C1_BANK.drills) && window.EN_C1_BANK.drills.length)
      ? window.EN_C1_BANK.drills : C1_DRILLS;
  }
  function saveVocabToSrs(word, meaning) {
    try {
      const key = "madar_anki_imported_v48";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      if (!prev.some((x) => x.front === word)) {
        prev.unshift({ id: "en_" + Date.now(), front: word, back: meaning, lang: "en-C1", addedAt: Date.now() });
        localStorage.setItem(key, JSON.stringify(prev.slice(0, 2000)));
      }
      if (window.QOS && QOS.markReviewed) QOS.markReviewed("de");
      toast(`⭐ تم حفظ «${word}» في بطاقات المراجعة (SRS / Anki)!`, "ok");
    } catch (_) {}
  }

  let st = loadState();
  let subTab = "overview";
  let mockPicks = {};
  let drillIdx = 0;
  let drillFb = "";
  let drillSolved = {};
  let mediaRec = null, recChunks = [], isRec = false, lastRecUrl = "";

  // REAL C1 ENGINE STATES (v54)
  let readMode = "long"; // "long" (~500w TFNG + WPM) or "short" (30 passages)
  let longIdx = 0;
  let longPicks = {};
  let readStartTs = 0;
  let lastWpm = 0;
  let wordWiseOn = false;
  let lastDrillPick = "";
  let deckIdx = 0;
  let vocabFilter = "";
  let promptIdx = 0;
  let gradeReport = null;
  let gradeBusy = false;
  let weekDone = JSON.parse(localStorage.getItem("madar_c1_weeks_v54") || "{}");

  function saveDeckToSrs(idx) {
    const decks = (window.EN_C1_REAL && window.EN_C1_REAL.oxford500) || [];
    const dk = decks[idx];
    if (!dk) return;
    try {
      const key = "madar_anki_imported_v48";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      const existing = new Set(prev.map((x) => x.front));
      let added = 0;
      dk.items.forEach((it) => {
        if (!existing.has(it.w)) {
          prev.unshift({ id: "ox_" + Date.now() + "_" + added, front: it.w, back: it.ar, lang: "en-C1", addedAt: Date.now() });
          added++;
        }
      });
      localStorage.setItem(key, JSON.stringify(prev.slice(0, 2000)));
      toast(`📥 تم حفظ ${added} كلمة جديدة من ${dk.name} داخل بطاقات SRS / Anki!`, "ok");
    } catch (_) {}
  }

  async function runRealEssayGrader() {
    const txt = (st.writingDraft || "").trim();
    if (txt.length < 30) return toast("✍️ اكتب 30 حرفاً على الأقل (يُفضّل 180–250 كلمة لتصحيح C1 دقيق).", "warn");
    const prompts = (window.EN_C1_REAL && window.EN_C1_REAL.writingPrompts) || [];
    const curP = prompts[promptIdx % Math.max(1, prompts.length)] || { title: "C1 Writing" };
    gradeBusy = true;
    renderSub();
    try {
      const gkey = window.QOS && QOS.getGeminiKey ? QOS.getGeminiKey() : "";
      const grkey = window.QOS && QOS.getGroqKey ? QOS.getGroqKey() : "";
      const res = await fetch("/api/en/grade_essay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: txt, promptTitle: curP.title, geminiKey: gkey, groqKey: grkey })
      }).then((r) => r.json());
      if (res && res.ok) {
        gradeReport = res;
        toast("✅ تم تصحيح مقالك بدقة — راجع الأخطاء والترقيات بالأسفل!", "ok");
      } else {
        toast(`⚠️ ${(res && res.error) || "تعذر التصحيح"}`, "warn");
      }
    } catch (_) {
      toast("⚠️ تعذر الاتصال بمصحّح المقالات — أعد تشغيل LaunchAgent بـ launchctl kickstart.", "warn");
    } finally {
      gradeBusy = false;
      renderSub();
    }
  }

  function loadState() {
    try {
      const r = JSON.parse(localStorage.getItem(KEY) || "null");
      if (r && typeof r === "object") {
        return Object.assign({}, DEFAULT_STATE, r, {
          efset: Object.assign({}, DEFAULT_STATE.efset, r.efset || {}),
          completedLessons: r.completedLessons || {},
          dailyChecks: r.dailyChecks || {},
          tutorLog: Array.isArray(r.tutorLog) && r.tutorLog.length ? r.tutorLog : DEFAULT_STATE.tutorLog
        });
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
    syncHoldModeToDom();
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }

  function speakEn(txt) {
    const lang = st.accent || "en-GB";
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(txt, lang, 0.96);
      return;
    }
    if (typeof window.speakPhrase === "function") {
      window.speakPhrase(txt, lang);
      return;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        u.lang = lang;
        u.rate = 0.96;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  // ==================== HOLD MODE ENGINE (ZERO DELETION OF 5 LANGUAGES!) ====================
  function syncHoldModeToDom() {
    const on = !!st.holdOtherLangs;
    document.documentElement.setAttribute("data-lang-focus", on ? "english-c1" : "five-langs");
    // Clean up any legacy repeated per-button hold pills
    document.querySelectorAll(".hold-pill-tag").forEach((el) => el.remove());
    document.querySelectorAll(".arc-nav-item.is-on-hold").forEach((el) => el.classList.remove("is-on-hold"));
    // Update the SINGLE clean Hold status bar above the 5-language accordion
    const bar = document.getElementById("arcSingleHoldBar");
    const statusTxt = document.getElementById("arcHoldStatusText");
    const toggleBtn = document.getElementById("arcHoldToggleBtn");
    const acc = document.getElementById("arcLangAccordion");
    if (bar) bar.classList.toggle("is-hold-active", on);
    if (statusTxt) statusTxt.textContent = on ? "⏸️ اللغات الخمس في الهولد" : "▶️ جميع اللغات نشطة الآن";
    if (toggleBtn) toggleBtn.textContent = on ? "فك ▸" : "هولد ⏸";
    if (acc) acc.classList.toggle("is-hold-dimmed", on);
    if (window.QOS && typeof window.QOS.renderMissionStrip === "function") {
      window.QOS.renderMissionStrip();
    }
  }

  function toggleHold(force) {
    st.holdOtherLangs = typeof force === "boolean" ? force : !st.holdOtherLangs;
    save();
    toast(
      st.holdOtherLangs
        ? "⏸️ تم تفعيل وضع الهولد للغات الخمس (محفوظة بالكامل بدون حذف) — تركيزك الآن 100% على الإنجليزية → C1!"
        : "▶️ تم فك الهولد! جميع اللغات الخمس + الإنجليزية نشطة الآن.",
      "ok"
    );
    renderView();
  }

  // ==================== EF SET -> CEFR & IELTS CALIBRATION ====================
  function mapEfsetToCefr(score) {
    const n = Number(score) || 0;
    if (n <= 0) return { cefr: "غير محدد", ielts: "—", weeksToC1: 24, track: "ابدأ باختبار EF SET أولاً لتحديد نقطة الانطلاق بدقة" };
    if (n <= 30) return { cefr: "A1 Beginner", ielts: "3.0–3.5", weeksToC1: 48, track: "تأسيس مكثف A1 → A2 → B1 → B2 → C1" };
    if (n <= 40) return { cefr: "A2 Elementary", ielts: "4.0–4.5", weeksToC1: 38, track: "بناء الطلاقة الأساسية A2 → B1 → B2 → C1" };
    if (n <= 50) return { cefr: "B1+ (على بُعد نقطة من B2)", ielts: "5.5–6.0", weeksToC1: 14, track: "🎯 خطة فيصل المخصّصة: 40% قراءة تحليلية (44→65) + 35% كتابة أكاديمية (45→65) + 25% صقل التحدث والاستماع من B2 إلى C1!" };
    if (n <= 60) return { cefr: "B2 Upper-Intermediate", ielts: "6.0–6.5", weeksToC1: 16, track: "المرحلة الذهبية B2 → C1 (المتلازمات اللفظية، الكتابة الأكاديمية، والنبرة التنفيذية)" };
    if (n <= 70) return { cefr: "C1 Advanced", ielts: "7.0–7.5", weeksToC1: 6, track: "🎯 وصلت C1! صقل الإتقان التنفيذي C1+ و IELTS 8.0" };
    return { cefr: "C2 Proficient", ielts: "8.0–9.0", weeksToC1: 0, track: "🏆 مستوى إتقان عالمي C2 — يمكنك الآن فك الهولد والعودة للغات الخمس!" };
  }

  function saveEfsetScores() {
    const r = Math.min(100, Math.max(0, Number((document.getElementById("qenR") || {}).value) || 0));
    const l = Math.min(100, Math.max(0, Number((document.getElementById("qenL") || {}).value) || 0));
    const w = Math.min(100, Math.max(0, Number((document.getElementById("qenW") || {}).value) || 0));
    const s = Math.min(100, Math.max(0, Number((document.getElementById("qenS") || {}).value) || 0));
    const ovIn = Number((document.getElementById("qenOv") || {}).value) || 0;
    const vals = [r, l, w, s].filter((v) => v > 0);
    const overall = ovIn > 0 ? Math.min(100, ovIn) : (vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0);
    const certUrl = ((document.getElementById("qenCert") || {}).value || "").trim();
    const mapped = mapEfsetToCefr(overall);
    st.efset = {
      taken: overall > 0,
      overall, reading: r, listening: l, writing: w, speaking: s,
      cefr: mapped.cefr, certUrl,
      date: new Date().toISOString().slice(0, 10)
    };
    save();
    toast(`🎯 تم حفظ نتيجتك في EF SET (${overall}/100 — ${mapped.cefr}) ومعايرة خطتك إلى C1 تلقائياً!`, "ok");
    renderView();
  }

  function getWeakestSkill() {
    const e = st.efset;
    if (!e.taken) return null;
    const arr = [
      { k: "Reading", ar: "القراءة (Reading)", v: e.reading },
      { k: "Listening", ar: "الاستماع (Listening)", v: e.listening },
      { k: "Writing", ar: "الكتابة (Writing)", v: e.writing },
      { k: "Speaking", ar: "التحدث (Speaking)", v: e.speaking }
    ].filter((x) => x.v > 0);
    if (!arr.length) return null;
    arr.sort((a, b) => a.v - b.v);
    return arr[0];
  }

  // ==================== C1 CURRICULUM & DRILLS DATA ====================
  const C1_MODULES = [
    { id: "m1", lvl: "B1→B2", track: "General", title: "1. Complex Clauses & Natural Fluency", ar: "الجمل المركّبة والربط الطبيعي بدون تردد", key: "Not only... but also | Provided that | Despite the fact that", ex: "Not only did the team contain the breach, but they also hardened the entire OT segment." },
    { id: "m2", lvl: "B2", track: "General", title: "2. High-Frequency Phrasal Verbs & Collocations", ar: "المتلازمات اللفظية (الفرق الحقيقي بين B2 و C1)", key: "mitigate risk | bridge the gap | narrow down | follow through", ex: "We need to narrow down the root cause before rolling out the firmware patch." },
    { id: "m3", lvl: "B2→C1", track: "Academic", title: "3. Inversion & Emphasis (Signature C1 Grammar)", ar: "القلب النحوي والتأكيد (أقوى علامات مستوى C1 في IELTS/CAE)", key: "Rarely have we seen... | Seldom does... | Little did they realize...", ex: "Rarely have critical energy networks faced such sophisticated supply-chain threats." },
    { id: "m4", lvl: "C1", track: "Academic", title: "4. Hedging, Nuance & Executive Precision", ar: "الدقة الأكاديمية واللغة الدبلوماسية في التقارير", key: "It stands to reason | Arguably | To a large extent | Tentatively", ex: "It could be argued that unilateral network isolation warrants immediate executive review." },
    { id: "m5", lvl: "C1", track: "Tech/GRC", title: "5. Executive Cybersecurity & Energy GRC Briefings", ar: "إنجليزية قيادة قطاع الطاقة وتقارير NCA و CISO", key: "blast radius | compensating control | residual risk | audit trail", ex: "By deploying a hardware data diode, we drastically reduce the blast radius and residual risk." },
    { id: "m6", lvl: "C1", track: "Tech/GRC", title: "6. C1 Executive Presentations & Q&A Defense", ar: "العروض التنفيذية والرد الواثق على أسئلة اللجان والمقابلات", key: "To put this into perspective | That raises a pertinent point | Stepping back", ex: "To put this into perspective, achieving full OTCC compliance protects 99.98% grid uptime." },
    { id: "m7", lvl: "C1", track: "Academic", title: "7. Participle Clauses & Concise C1 Writing", ar: "اختصار الجمل الطويلة بأسلوب C1 احترافي", key: "Having audited the logs... | Faced with rising threats...", ex: "Having audited all SAP SoD roles, we revoked twelve over-privileged vendor accounts." },
    { id: "m8", lvl: "C1+", track: "Exam", title: "8. IELTS 7.5+ / Cambridge CAE C1 Mastery Sprint", ar: "إستراتيجيات الـ C1 المتقدمة للقراءة السريعة والمقال التحليلي", key: "Coherence & Cohesion | Lexical Resource | Cleft Sentences", ex: "What distinguishes a C1 speaker is effortless precision under time pressure." }
  ];

  const C1_DRILLS = [
    { q: "Transform to C1 Inversion: 'We have rarely seen such rapid progress in grid security.'", opts: ["Rarely we have seen such rapid progress...", "Rarely have we seen such rapid progress in grid security.", "Rarely did we seen such rapid progress..."], ans: 1, exp: "بعد ظرف النفي في بداية الجملة (Rarely / Seldom / Never) نقلب الفعل المساعد قبل الفاعل: Rarely have we seen." },
    { q: "Choose the strongest C1 Executive collocation: 'These compensating controls significantly ______ residual risk.'", opts: ["make smaller", "mitigate", "do down"], ans: 1, exp: "mitigate risk هي المتلازمة اللفظية المعتمدة في مستوى C1 وبيئات GRC العالمية." },
    { q: "C1 Mixed Conditional: 'If the vendor had enabled MFA last month, the account ______ compromised right now.'", opts: ["would not be", "will not be", "would not have been"], ans: 0, exp: "الشرط المختلط (ماضي أثر على الحاضر): If + Past Perfect → would + infinitive (right now)." },
    { q: "Choose the most natural C1 Discourse Marker for a CISO report: '______ the initial findings, a full OT segmentation audit is warranted.'", opts: ["Because of this thing", "In light of", "About"], ans: 1, exp: "In light of تعبير أكاديمي وتنفيذي رفيع بمستوى C1." },
    { q: "C1 Participle Clause: '______ the Cisco ACL rules, the engineer immediately blocked port 502.'", opts: ["Having reviewed", "Reviewing was", "Reviewed by"], ans: 0, exp: "Having + Past Participle تعبّر بدقة C1 عن فعل مكتمل سبق الفعل الرئيسي." }
  ];

  const DAILY_SLOTS_REGULAR = [
    { id: "s1", time: "03:45 – 04:10 ص", mins: "25 د • أولوية #1", title: "📖 القراءة التحليلية السريعة ومفردات C1 (Reading 44 → 65+)", desc: "نص أكاديمي/تقني + Skimming & Scanning + 10 متلازمات لفظية." },
    { id: "s2", time: "04:10 – 04:35 ص", mins: "25 د • أولوية #2", title: "✍️ ورشة الكتابة المنظّمة وقواعد C1 (Writing 45 → 65+)", desc: "بناء فقرة احترافية (150 كلمة) باستخدام روابط C1 والقلب النحوي." },
    { id: "s3", time: "04:35 – 04:55 ص", mins: "20 د • ينتهي قبل الفجر!", title: "🎙️+🎧 صقل التحدث والاستماع B2→C1 — إغلاق 04:55 ص", desc: "🕌 محجوز بالكامل لصلاة الفجر من 05:00 إلى 05:30 ص (لا توجد أي محاضرات!)." }
  ];


  // ==================== TARGETED READING LAB (ATTACKING READING 44 -> 65+!) ====================
  const READING_PASSAGES = [
    {
      id: "r1",
      level: "B2 → C1 Bridge",
      title: "Passage 1: Grid Modernization & The Paradox of Hyper-Connectivity",
      text: "Historically, national electricity grids relied on physical isolation—often termed 'air-gapping'—to shield operational technology (OT) from external interference. However, the rapid integration of smart meters, automated substations, and cloud-hosted enterprise platforms has inadvertently expanded the digital attack surface. While real-time telemetry undeniably enhances load forecasting and reduces outage durations, it also introduces systemic interdependencies. Consequently, modern cybersecurity frameworks such as NIST SP 800-82 and Saudi Arabia's NCA OTCC advocate a defense-in-depth posture: rather than assuming a perimeter is impenetrable, utilities must segment networks via industrial DMZs, enforce least-privilege access, and deploy unidirectional gateways so operational continuity remains intact even under active intrusion.",
      vocab: [
        ["inadvertently", "عن غير قصد / بشكل غير مقصود"],
        ["systemic interdependencies", "ترابطات متداخلة على مستوى المنظومة"],
        ["impenetrable", "حصين / غير قابل للاختراق"],
        ["unidirectional gateways", "بوابات أحادية الاتجاه (Data Diodes)"]
      ],
      qs: [
        { q: "1. What is the central 'paradox' described by the author?", opts: ["Smart grids consume more electricity than older grids.", "Connectivity improves efficiency and telemetry, yet simultaneously increases cyber exposure.", "Air-gapping is illegal under modern standards."], ans: 1, exp: "النص يوضح التناقض (Paradox): الترابط الذكي يرفع الكفاءة والقياس اللحظي، لكنه يوسّع سطح الهجوم السيبراني في نفس الوقت." },
        { q: "2. According to the passage, what does modern defense-in-depth assume?", opts: ["That a single perimeter firewall will never fail.", "That no perimeter is completely impenetrable, requiring layered segmentation and least privilege.", "That cloud platforms must be shut down permanently."], ans: 1, exp: "العبارة الحاسمة: 'rather than assuming a perimeter is impenetrable' — تدريب أساسي على قراءة المعنى الضمني (Inference) لرفع درجة القراءة من 44 إلى C1!" }
      ]
    },
    {
      id: "r2",
      level: "C1 Executive Reading",
      title: "Passage 2: Cognitive Endurance and Deliberate Skill Acquisition",
      text: "Conventional wisdom often equates language mastery with sheer volume of hours logged; yet longitudinal studies consistently demonstrate that unstructured exposure yields diminishing returns once a learner reaches the B1–B2 plateau. At this juncture, comprehension of everyday speech outpaces the precision required to parse dense academic prose or craft persuasive arguments. Overcoming this intermediate plateau demands deliberate friction: actively dissecting complex syntax, retrieving high-register collocations under time constraints, and soliciting immediate corrective feedback on written output.",
      vocab: [
        ["diminishing returns", "عائد متناقص (جهد كبير بنتيجة أقل)"],
        ["at this juncture", "عند هذه المرحلة المفصلية"],
        ["outpaces", "يتجاوز / يسبق بسرعة أكبر"],
        ["deliberate friction", "تحدٍ متعمّد ومنهجي للنمو"]
      ],
      qs: [
        { q: "1. Why do many learners stall at the B1–B2 plateau according to the text?", opts: ["Because passive exposure stops producing strong gains once everyday listening is comfortable.", "Because adults cannot learn grammar after age 20.", "Because reading is less important than speaking."], ans: 0, exp: "النص يشرح بالضبط حالتك الحالية! الفهم السماعي اليومي يسبق القراءة الأكاديمية والكتابة، وتجاوز هذه الهضبة يحتاج تدريباً متعمّداً (deliberate friction)." },
        { q: "2. What does 'high-register collocations' refer to?", opts: ["Informal slang used on social media.", "Precise, formal word combinations characteristic of C1 academic and executive English.", "Phonetic pronunciation symbols."], ans: 1, exp: "High-register = أسلوب رسمي/أكاديمي راقٍ؛ Collocations = المتلازمات اللفظية الطبيعية." }
      ]
    }
  ];
  let readIdx = 0;
  let readPicks = {};

  // ==================== C1 WRITING RUBRIC ANALYZER ====================
  function analyzeWriting(txt) {
    const clean = (txt || "").trim();
    if (!clean) return null;
    const words = clean.split(/\s+/).filter(Boolean);
    const uniq = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z]/g, "")).filter((w) => w.length > 2));
    const lexRatio = words.length ? Math.round((uniq.size / words.length) * 100) : 0;
    const c1Markers = ["however", "furthermore", "moreover", "consequently", "nonetheless", "mitigate", "warrant", "arguably", "not only", "in light of", "whereas", "predominantly", "having", "rarely", "crucial", "resilience"];
    const found = c1Markers.filter((m) => clean.toLowerCase().includes(m));
    const score = Math.min(99, Math.round(Math.min(40, words.length * 0.32) + Math.min(35, lexRatio * 0.48) + Math.min(25, found.length * 6.5)));
    const band = score >= 82 ? "C1 Advanced (IELTS 7.5+)" : (score >= 65 ? "B2+ Strong Upper-Intermediate (IELTS 6.5)" : "B1–B2 Developing (أضف روابط C1 ووسّع التنوع اللفظي)");
    return { wordCount: words.length, lexRatio, found, score, band };
  }

  // ==================== SPEAKING A/B + AI C1 COACH ====================
  async function toggleSpeakRec() {
    if (isRec && mediaRec) { mediaRec.stop(); isRec = false; renderSub(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recChunks = [];
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (e) => { if (e.data.size > 0) recChunks.push(e.data); };
      mediaRec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        lastRecUrl = URL.createObjectURL(new Blob(recChunks, { type: "audio/webm" }));
        toast("🎙️ تم تسجيل إجابتك بالإنجليزية — استمع لها الآن وقيّم طلاقتك!", "ok");
        renderSub();
      };
      mediaRec.start();
      isRec = true;
      renderSub();
    } catch (_) {
      toast("⚠️ اسمح للميكروفون من Safari للتسجيل الصوتي.", "warn");
    }
  }

  async function sendTutorMsg(raw) {
    const prompt = (raw || ((document.getElementById("qenTutorIn") || {}).value || "")).trim();
    if (!prompt) return;
    st.tutorLog.push({ who: "faisal", text: prompt });
    save();
    renderSub();
    try {
      const gkey = window.QOS && QOS.getGeminiKey ? QOS.getGeminiKey() : "";
      const grkey = window.QOS && QOS.getGroqKey ? QOS.getGroqKey() : "";
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, persona: "en_c1", geminiKey: gkey, groqKey: grkey })
      }).then((r) => r.json());
      const reply = (res && res.reply) || "Strong effort, Faisal! Try upgrading simple verbs to C1 collocations (e.g., 'mitigate' instead of 'reduce', 'warrant' instead of 'need').";
      st.tutorLog.push({ who: "tutor", text: reply });
      save();
      speakEn(reply.split("\n")[0]);
    } catch (_) {}
    renderSub();
  }

  // ==================== PHONEME-LEVEL PRONUNCIATION LAB (v61) ====================
  const PHONEME_SENTENCES = [
    { txt: "Rarely have power utilities verified vulnerability patches with such thorough governance.", focus: "/p/ vs /b/ • /v/ vs /f/ • th • -ed • Word Stress" },
    { txt: "Notwithstanding persistent threats, resilient infrastructure protects critical power availability.", focus: "th • /p/ aspiration • C1 formal rhythm" },
    { txt: "We verified the privileged backup procedure before deploying the revised firewall policy.", focus: "/v/ vibration • /p/ • -ed endings" },
    { txt: "What distinguishes mature cybersecurity governance is measurable integrity across both IT and OT.", focus: "C1 Cleft Stress • /ð/ • multi-syllable clarity" },
    { txt: "Having evaluated every operational risk, the committee prioritized passive network monitoring.", focus: "Participle flow • /v/ • /p/ • /θ/" }
  ];
  let phonemeIdx = 0;
  let phonemeSpoken = "";
  let phonemeResult = null;
  let phonemeBusy = false;

  async function assessPhonemeNow(spokenOverride) {
    const cur = PHONEME_SENTENCES[phonemeIdx % PHONEME_SENTENCES.length];
    const spoken = (typeof spokenOverride === "string" ? spokenOverride : ((document.getElementById("qenPhonemeIn") || {}).value || phonemeSpoken || "")).trim();
    if (!spoken) return toast("🎙️ اضغط «تحدث للتقييم الفونيمي» أو اكتب ما نطقته أولاً.", "warn");
    phonemeSpoken = spoken;
    phonemeBusy = true;
    renderSub();
    try {
      const az = window.QOS && QOS.getAzureConfig ? QOS.getAzureConfig() : { key: "", region: "" };
      const res = await fetch("/api/speech/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: cur.txt, spoken, lang: "en", azureKey: az.key, azureRegion: az.region })
      }).then((r) => r.json());
      if (res && res.ok) {
        phonemeResult = res;
        toast(`🔬 دقة النطق الفونيمي: ${res.accuracy}% • الطلاقة: ${res.fluency}%`, res.accuracy >= 80 ? "ok" : "warn");
      } else {
        toast(`⚠️ ${(res && res.error) || "تعذر التقييم"}`, "warn");
      }
    } catch (_) {
      toast("⚠️ تعذر الاتصال بمحرك تقييم النطق المحلي.", "warn");
    } finally {
      phonemeBusy = false;
      renderSub();
    }
  }

  function listenPhonemeMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("🎙️ متصفحك لا يدعم SpeechRecognition المباشر — يمكنك استخدام زر التسجيل A/B أو الكتابة.", "warn");
    const rec = new SR();
    rec.lang = st.accent || "en-GB";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = (e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
      if (transcript) assessPhonemeNow(transcript);
    };
    rec.onerror = () => toast("⚠️ تعذر التقاط الصوت — تأكد من إذن الميكروفون في Safari.", "warn");
    rec.start();
    toast("🎙️ اقرأ الجملة المستهدفة بصوت واضح الآن...", "ok");
  }

  function startTutorVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("🎙️ يمكنك الكتابة في خانة المدرب مباشرة.", "warn");
    const rec = new SR();
    rec.lang = st.accent || "en-GB";
    rec.onresult = (e) => sendTutorMsg(e.results[0][0].transcript);
    rec.start();
    toast("🎙️ Speak in English now — your C1 Coach is listening!", "ok");
  }

  // ==================== MAIN VIEW RENDERER ====================
  function label(ar, en) {
    return document.documentElement.lang === "ar" ? ar : en;
  }

  function renderView() {
    const host = document.getElementById("englishC1Host");
    if (!host) return;
    const mapped = mapEfsetToCefr(st.efset.overall);
    const doneMods = Object.values(st.completedLessons).filter(Boolean).length;
    const pct = Math.round((doneMods / C1_MODULES.length) * 100);
    const weak = getWeakestSkill();

    host.innerHTML = `
      <div class="lounge-hero" style="margin-bottom:14px;">
        <div>
          <span class="kicker">${label("🇬🇧 مسار الإتقان الإنجليزي المكثف — English → C1 Mastery (IELTS 7.5+ / CAE)", "English mastery \u00b7 IELTS 7.5+ / CAE")}</span>
          <h2 dir="auto">${label("مسارك إلى", "Your path to")} <bdi>C1</bdi></h2>
          <p>${label("تدرّب على القراءة والكتابة والاستماع والتحدث للوصول إلى C1.", "Build your reading, writing, listening and speaking skills for C1.")}</p>
        </div>
        <div class="uni-kpi-strip">
          <div class="uni-kpi"><span>${label("مستواك في EF SET", "Your EF SET level")}</span><strong>${st.efset.taken ? `${st.efset.overall}/100 (${mapped.cefr.split(" ")[0]})` : label("لم يُختبر بعد", "Not assessed")}</strong></div>
          <div class="uni-kpi"><span>${label("المعادل في IELTS", "IELTS equivalent")}</span><strong>${mapped.ielts}</strong></div>
          <div class="uni-kpi"><span>${label("الهدف النهائي", "Target level")}</span><strong>C1 Advanced (7.5+)</strong></div>
          <div class="uni-kpi"><span>${label("تقدم منهج C1", "C1 course progress")}</span><strong>${doneMods}/${C1_MODULES.length} (${pct}%)</strong></div>
          <div class="uni-kpi"><span>${label("حالة اللغات الخمس", "Five-language plan")}</span><strong>${st.holdOtherLangs ? label("⏸️ هولد (محفوظة)", "Paused") : label("▶️ نشطة", "Active")}</strong></div>
        </div>
      </div>

      <!-- HOLD CONTROL BAR (Zero-Deletion 1-Click Toggle) -->
      <div class="pro-card" style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border:1.5px solid rgba(234,179,8,0.42);">
        <div>
          <strong>${st.holdOtherLangs ? label("⏸️ اللغات الخمس (DE / ZH / RU / FR / IT) في وضع الهولد المؤقت الآن", "Your five-language plan is paused") : label("▶️ اللغات الخمس نشطة حالياً", "Your five-language plan is active")}</strong>
          <div class="muted" style="font-size:0.8rem;">${label("جميع دروسك وبطاقاتك ومكتبات اللغات الخمس محفوظة 100% ولن يُحذف منها أي شيء — يمكنك فك الهولد في أي لحظة!", "Your lessons, flashcards and libraries are saved. Resume whenever you like.")}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="${st.holdOtherLangs ? "navy" : "mini"}" onclick="QEN.toggleHold()">${st.holdOtherLangs ? label("▶️ فك الهولد وإرجاع اللغات الخمس", "Resume five-language plan") : label("⏸️ تفعيل الهولد والتركيز على الإنجليزية فقط", "Pause plan and focus on English")}</button>
          <button type="button" class="mini" onclick="QEN.setAccent('${st.accent === "en-GB" ? "en-US" : "en-GB"}')">${label("🔊 اللكنة:", "Accent:")} ${st.accent === "en-GB" ? label("🇬🇧 بريطانية (UK)", "British (UK)") : label("🇺🇸 أمريكية (US)", "American (US)")}</button>
        </div>
      </div>

      <div class="qx-tabs-bar" id="qenSubTabs"></div>
      <div id="qenSubBody"></div>
    `;
    renderSub();
  }

  function renderSub() {
    const tabs = document.getElementById("qenSubTabs");
    const body = document.getElementById("qenSubBody");
    if (!tabs || !body) return;

    const TABS = [
      ["overview", label("🏆 شهادتك وخطة 12 أسبوعاً", "Certificate and 12-week plan")],
      ["classics", label("📚 روايات الإنجليزية (12 رواية)", "English Classics (12 Books)")],
      ["reading", label("📖 القراءة الطويلة TFNG + WPM (أولوية #1)", "Reading practice")],
      ["oxford500", label("📦 بنك 500 كلمة Oxford C1", "Oxford C1 vocabulary")],
      ["writing", label("✍️ مصحّح المقالات C1 (أولوية #2)", "Essay feedback")],
      ["native", label("🎧 استماع بشري حقيقي (TED/BBC/Sec+)", "Listening practice")],
      ["drills", label("⚡ 100 تمرين قواعد C1", "Grammar drills")],
      ["schedule", label("📅 جدول الإنجليزية", "English schedule")],
      ["speaking", label("🎙️ التحدث A/B ومدربك الحي", "Speaking practice")]
    ];
    tabs.innerHTML = TABS.map(([id, lbl]) =>
      `<button type="button" class="${subTab === id ? "navy" : "mini"}" onclick="QEN.setTab('${id}')">${lbl}</button>`
    ).join("");

    if (subTab === "overview") {
      const e = st.efset;
      const mapped = mapEfsetToCefr(e.overall);
      const weak = getWeakestSkill();
      body.innerHTML = `
        <div class="os-grid-2">
          <div class="pro-card" style="border:2px solid rgba(234,179,8,0.5);">
            <h3 style="margin-top:0;">🌍 الخطوة 1: أقوى اختبار تحديد مستوى مجاني معتمد دولياً (EF SET)</h3>
            <p class="muted" style="font-size:0.84rem;line-height:1.7;">
              اختبار <strong>EF SET</strong> (نسخة <strong>90 دقيقة — 4 مهارات كاملة</strong>) مجاني 100% ويعطيك <strong>شهادة PDF رسمية معتمدة دولياً</strong> بمقياس <strong>CEFR (A1–C2)</strong> قابلة للإضافة مباشرة على LinkedIn والسيرة الذاتية.
            </p>
            <ul style="font-size:0.82rem;line-height:1.75;padding-inline-start:18px;margin:8px 0 12px;">
              <li>اختر نسخة <strong>90-minute EF SET (Reading + Listening + Writing + Speaking)</strong>.</li>
              <li>تأكد أنك في مكان هادئ مع سماعة ومايكروفون (المؤقت لا يتوقف).</li>
              <li>بعد انتهاء الاختبار، أدخل درجاتك الـ 4 هنا في البطاقة المجاورة لنضبط لك خطتك إلى C1 بالملّي!</li>
            </ul>
            <a href="https://www.efset.org" target="_blank" rel="noopener noreferrer" class="navy mini" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;padding:10px 16px;border-radius:11px;font-weight:800;">🚀 إعادة اختبار EF SET عند الترقية ↗</a>
            ${e.certUrl ? `<a href="${esc(e.certUrl)}" target="_blank" rel="noopener noreferrer" class="mini" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;padding:10px 14px;border-radius:11px;border:1px solid rgba(234,179,8,0.45);margin-inline-start:6px;font-weight:800;">🏅 عرض شهادتك الموثّقة (${esc(e.overall)}/100) ↗</a>` : ""}
          </div>

          <div class="pro-card">
            <h3 style="margin-top:0;">🎯 الخطوة 2: أدخل نتيجتك من EF SET لمعايرة خطة C1</h3>
            <div class="os-grid-2" style="gap:8px;margin-bottom:8px;">
              <label style="font-size:0.78rem;">الدرجة الكلية (0–100):<input id="qenOv" type="number" min="0" max="100" class="input-field" style="width:100%;margin-top:3px;" value="${e.overall || ""}" placeholder="مثلاً 58" /></label>
              <label style="font-size:0.78rem;">Reading القراءة:<input id="qenR" type="number" min="0" max="100" class="input-field" style="width:100%;margin-top:3px;" value="${e.reading || ""}" placeholder="0-100" /></label>
              <label style="font-size:0.78rem;">Listening الاستماع:<input id="qenL" type="number" min="0" max="100" class="input-field" style="width:100%;margin-top:3px;" value="${e.listening || ""}" placeholder="0-100" /></label>
              <label style="font-size:0.78rem;">Writing الكتابة:<input id="qenW" type="number" min="0" max="100" class="input-field" style="width:100%;margin-top:3px;" value="${e.writing || ""}" placeholder="0-100" /></label>
              <label style="font-size:0.78rem;">Speaking التحدث:<input id="qenS" type="number" min="0" max="100" class="input-field" style="width:100%;margin-top:3px;" value="${e.speaking || ""}" placeholder="0-100" /></label>
              <label style="font-size:0.78rem;">رابط شهادتك (اختياري):<input id="qenCert" class="input-field" style="width:100%;margin-top:3px;direction:ltr;" value="${esc(e.certUrl)}" placeholder="cert.efset.org/..." /></label>
            </div>
            <button type="button" class="navy" onclick="QEN.saveEfsetScores()">💾 حفظ النتيجة ومعايرة خطتي إلى C1</button>
          </div>
        </div>

        <div class="pro-card" style="margin-top:12px;">
          <h3 style="margin-top:0;">🗺️ تشخيص مهارات فيصل الأربع وخارطة الوصول إلى C1 (61–70)</h3>
          <div class="os-grid-3" style="margin-bottom:12px;">
            <div class="os-stat-box" style="border-inline-start:4px solid #10b981;"><span>🎧 Listening (نقطة قوتك #1)</span><strong>${e.listening}/100 — B2 Upper</strong></div>
            <div class="os-stat-box" style="border-inline-start:4px solid #10b981;"><span>🎙️ Speaking (قوي جداً!)</span><strong>${e.speaking}/100 — B2 Upper</strong></div>
            <div class="os-stat-box" style="border-inline-start:4px solid #f59e0b;"><span>✍️ Writing (أولوية #2)</span><strong>${e.writing}/100 — B1 → C1</strong></div>
            <div class="os-stat-box" style="border-inline-start:4px solid #ef4444;"><span>📖 Reading (أولوية #1)</span><strong>${e.reading}/100 — B1 → C1</strong></div>
            <div class="os-stat-box"><span>المدة المقدّرة إلى C1</span><strong>${mapped.weeksToC1} أسبوع</strong></div>
            <div class="os-stat-box"><span>الهدف القادم (بعد 3 أسابيع)</span><strong>تجاوز B2 (56+/100)</strong></div>
          </div>
          <div style="padding:11px 14px;border-radius:12px;background:rgba(15,76,58,0.1);font-size:0.85rem;font-weight:700;">
            📌 ${mapped.track}
          </div>
        </div>

        <!-- STRICT 12-WEEK C1 PROGRAM WITH 3 MONTHLY EF SET GATES -->
        <div class="pro-card" style="margin-top:12px;">
          <h3 style="margin-top:0;">🗓️ برنامج الـ 12 أسبوعاً الصارم إلى C1 الحقيقي (1 يناير – 25 مارس 2027 • 3 بوابات EF SET)</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${((window.EN_C1_REAL && window.EN_C1_REAL.twelveWeekPlan) || []).map((w) => {
              const done = !!weekDone[w.wk];
              return `<div style="padding:11px 14px;border-radius:12px;border-inline-start:4px solid ${done ? "#10b981" : (w.gate ? "#eab308" : "#64748b")};background:rgba(148,163,184,0.07);">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <div><strong>الأسبوع ${w.wk}: ${w.phase}</strong> <span class="archive-pill" style="margin-inline-start:6px;">${w.focus}</span></div>
                  <button type="button" class="${done ? "navy" : "mini"}" onclick="QEN.toggleWeekDone(${w.wk})">${done ? "✅ منجز" : "إتمام الأسبوع"}</button>
                </div>
                <div class="muted" style="font-size:0.8rem;margin-top:5px;">📦 ${w.deck} • 📖 ${w.reading} • ✍️ ${w.writing}</div>
                ${w.gate ? `<div style="margin-top:6px;padding:6px 10px;border-radius:8px;background:rgba(234,179,8,0.16);font-size:0.8rem;font-weight:800;">${w.gate}</div>` : ""}
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "reading") {
      const longList = (window.EN_C1_REAL && window.EN_C1_REAL.longReadings) || [];
      if (readMode === "long" && longList.length) {
        const li = ((longIdx % longList.length) + longList.length) % longList.length;
        const art = longList[li];
        const totalWords = art.paragraphs.join(" ").split(/\s+/).length;
        body.innerHTML = `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div>
                <span class="archive-pill">${art.level} • مقال ${li + 1}/${longList.length} • ${totalWords} كلمة • أسئلة TFNG</span>
                <h3 style="margin:6px 0 0;direction:ltr;text-align:start;">${art.title}</h3>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="navy mini" onclick="QEN.setReadMode('long')">📖 مقالات 500 كلمة TFNG (${longList.length})</button>
                <button type="button" class="mini" onclick="QEN.setReadMode('short')">⚡ 30 نصاً سريعاً</button>
                <button type="button" class="mini" onclick="QEN.startWpmTimer()">⏱️ ${readStartTs ? "أنهيت القراءة (احسب WPM)" : "ابدأ حساب سرعتك WPM"}</button>
                <button type="button" class="${wordWiseOn ? "navy" : "mini"}" onclick="QEN.toggleWordWise()">💡 Kindle Word Wise C1: ${wordWiseOn ? "مفعّل" : "إظهار المعاني"}</button>
                <button type="button" class="mini" onclick="QEN.nextLong()">⏭️ المقال التالي</button>
              </div>
            </div>
            ${lastWpm ? `<div style="margin-bottom:10px;padding:8px 12px;border-radius:10px;background:rgba(16,185,129,0.14);font-size:0.83rem;font-weight:800;">⚡ سرعتك في القراءة الآن: ${lastWpm} كلمة/دقيقة (الهدف لمستوى C1: 200–250 WPM مع دقة ≥ 80%!)</div>` : ""}
            <div style="padding:18px 20px;border-radius:14px;background:rgba(15,76,58,0.06);direction:ltr;text-align:start;font-size:0.94rem;line-height:${wordWiseOn ? "2.35" : "1.9"};display:flex;flex-direction:column;gap:12px;margin-bottom:14px;">
              ${art.paragraphs.map((par) => `<p style="margin:0;">${wordWiseOn && window.Q36 ? Q36.applyWordWiseHtml(par) : par}</p>`).join("")}
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${art.qs.map((q, qi) => {
                const pk = longPicks[`${art.id}_${qi}`];
                return `<div style="padding:12px;border-radius:12px;background:rgba(148,163,184,0.08);">
                  <div style="font-weight:800;direction:ltr;text-align:start;margin-bottom:8px;"><span class="archive-pill" style="margin-inline-end:6px;">${q.type}</span> ${q.q}</div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${q.opts.map((o, oi) => `<button type="button" class="${pk === oi ? "navy" : "mini"}" style="direction:ltr;" onclick="QEN.pickLong('${art.id}_${qi}',${oi})">${o}</button>`).join("")}
                  </div>
                  ${pk !== undefined ? `<div style="margin-top:6px;font-size:0.82rem;font-weight:800;color:${pk === q.ans ? "#10b981" : "#ef4444"};">${pk === q.ans ? "✅ ممتاز! اجتزت فخ C1 بنجاح!" : `❌ الإجابة الصحيحة: ${q.opts[q.ans]}`} — ${q.exp}</div>` : ""}
                </div>`;
              }).join("")}
            </div>
          </div>
        `;
        return;
      }
      const allP = getPassages();
      const idx = ((readIdx % allP.length) + allP.length) % allP.length;
      const p = allP[idx];
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <span class="archive-pill">${p.level} • نص ${idx + 1} من ${allP.length}</span>
              <h3 style="margin:6px 0 0;direction:ltr;text-align:start;">${p.title}</h3>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="mini" onclick="QEN.setReadMode('long')">📖 مقالات 500 كلمة TFNG</button>
              <button type="button" class="navy mini" onclick="QEN.setReadMode('short')">⚡ 30 نصاً سريعاً</button>
              <select class="input-field" style="max-width:165px;" onchange="QEN.jumpPassage(Number(this.value))">
                ${allP.map((x, i) => `<option value="${i}" ${i === idx ? "selected" : ""}>${i + 1}. ${esc(x.level)}</option>`).join("")}
              </select>
              <button type="button" class="mini" onclick="QEN.speak('${esc(p.text)}')">🔊</button>
              <button type="button" class="mini" onclick="QEN.prevPassage()">→</button>
              <button type="button" class="navy mini" onclick="QEN.nextPassage()">←</button>
            </div>
          </div>
          <div style="padding:16px 18px;border-radius:14px;background:rgba(15,76,58,0.07);direction:ltr;text-align:start;font-size:0.95rem;line-height:1.85;margin-bottom:12px;">${p.text}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            ${p.vocab.map(([w, ar]) => `<div style="display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:10px;border:1px solid rgba(234,179,8,0.35);font-size:0.78rem;">
              <button type="button" class="mini" style="padding:2px 6px;" onclick="QEN.speak('${esc(w)}')" title="نطق">🔊</button>
              <strong>${w}</strong>: ${ar}
              <button type="button" class="mini" style="padding:2px 6px;" onclick="QEN.saveVocabToSrs('${esc(w)}','${esc(ar)}')" title="حفظ في SRS">+ SRS</button>
            </div>`).join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${p.qs.map((q, qi) => {
              const pk = readPicks[`${p.id}_${qi}`];
              return `<div style="padding:12px;border-radius:12px;background:rgba(148,163,184,0.08);">
                <div style="font-weight:800;direction:ltr;text-align:start;margin-bottom:8px;">${q.q}</div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${q.opts.map((o, oi) => `<button type="button" class="${pk === oi ? "navy" : "mini"}" style="direction:ltr;text-align:start;" onclick="QEN.pickRead('${p.id}_${qi}',${oi})">${String.fromCharCode(65 + oi)}) ${o}</button>`).join("")}
                </div>
                ${pk !== undefined ? `<div style="margin-top:6px;font-size:0.81rem;font-weight:800;color:${pk === q.ans ? "#10b981" : "#ef4444"};">${pk === q.ans ? "✅ تحليل قرائي دقيق بمستوى C1!" : `❌ الإجابة الأدق (${String.fromCharCode(65 + q.ans)})`} — ${q.exp}</div>` : ""}
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "oxford500") {
      const decks = (window.EN_C1_REAL && window.EN_C1_REAL.oxford500) || [];
      const cur = decks[deckIdx % Math.max(1, decks.length)] || { name: "", items: [] };
      const q = vocabFilter.trim().toLowerCase();
      const filtered = q ? cur.items.filter((it) => it.w.toLowerCase().includes(q) || it.ar.includes(q)) : cur.items;
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <h3 style="margin:0;">📦 بنك Oxford 500 كلمة ومتلازمة C1 الأكاديمية (10 حزم × 50 كلمة)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">احفظ حزمة واحدة كل أسبوع (50 كلمة) داخل SRS — بعد 10 أسابيع تتقن 500 مفردة C1 حقيقية!</p>
            </div>
            <button type="button" class="navy mini" onclick="QEN.saveDeckToSrs(${deckIdx})">📥 حفظ الـ 50 كلمة هذه في SRS</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <select class="input-field" style="flex:1;min-width:220px;" onchange="QEN.setDeck(Number(this.value))">
              ${decks.map((d, i) => `<option value="${i}" ${i === deckIdx ? "selected" : ""}>${esc(d.name)}</option>`).join("")}
            </select>
            <input class="input-field" style="flex:1;min-width:180px;" value="${esc(vocabFilter)}" placeholder="ابحث داخل الحزمة بالإنجليزي أو العربي..." oninput="QEN.setVocabFilter(this.value)" />
          </div>
          <div class="os-grid-3">
            ${filtered.map((it) => `
              <div style="padding:9px 11px;border-radius:11px;background:rgba(148,163,184,0.08);border:1px solid rgba(234,179,8,0.22);display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <div>
                  <div style="font-weight:800;direction:ltr;text-align:start;font-size:0.88rem;">${esc(it.w)}</div>
                  <div class="muted" style="font-size:0.76rem;">${esc(it.ar)}</div>
                </div>
                <div style="display:flex;gap:3px;">
                  <button type="button" class="mini" style="padding:3px 6px;" onclick="QEN.speak('${esc(it.w)}')">🔊</button>
                  <button type="button" class="mini" style="padding:3px 6px;" onclick="QEN.saveVocabToSrs('${esc(it.w)}','${esc(it.ar)}')">+</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "native") {
      const tracks = (window.EN_C1_REAL && window.EN_C1_REAL.nativeListening) || [];
      body.innerHTML = `
        <div class="pro-card">
          <h3 style="margin-top:0;">🎧 مسار الاستماع البشري الحقيقي غير المصطنع (B2: 56 → C1: 68+)</h3>
          <p class="muted" style="font-size:0.83rem;">تدرّب على متحدثين أصليين حقيقيين بسرعة طبيعية (TED / BBC UK / Professor Messer Security+) — ارفع السرعة داخل يوتيوب إلى 1.15x!</p>
          <div style="display:flex;flex-direction:column;gap:14px;margin-top:12px;">
            ${tracks.map((tr) => `
              <div class="pro-card" style="border-inline-start:4px solid #eab308;">
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                  <strong>${tr.title}</strong>
                  <span class="archive-pill">${tr.source} • ${tr.accent}</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;align-items:center;">
                  <iframe src="https://www.youtube-nocookie.com/embed/${tr.ytId}" style="width:100%;height:215px;border:0;border-radius:12px;" allowfullscreen></iframe>
                  <div style="font-size:0.83rem;line-height:1.75;">
                    <div><strong>🎯 هدف الجلسة:</strong> ${tr.focus}</div>
                    <div style="margin-top:8px;"><strong>📝 مهمة التطبيق:</strong> ${tr.task}</div>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "schedule") {
      const todayKey = new Date().toISOString().slice(0, 10);
      const slots = DAILY_SLOTS_REGULAR;
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <h3 style="margin:0;">📅 جدولك الواقعي (🕌 صفر محاضرات من 05:00 إلى 05:30 ص لصلاة الفجر)</h3>

            </div>
          </div>
          <div class="os-grid-2" style="margin-top:10px;">
            ${slots.map((sl) => {
              const k = `${todayKey}_${sl.id}`;
              const done = !!st.dailyChecks[k];
              return `<div class="pro-card" style="border-inline-start:4px solid ${done ? "#10b981" : "#eab308"};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="archive-pill">${sl.time} (${sl.mins})</span>
                  <button type="button" class="${done ? "navy" : "mini"}" onclick="QEN.toggleDaily('${k}')">${done ? "✅ منجزة اليوم" : "✓ تسجيل الإنجاز"}</button>
                </div>
                <h4 style="margin:8px 0 4px;">${sl.title}</h4>
                <p class="muted" style="margin:0;font-size:0.81rem;">${sl.desc}</p>
              </div>`;
            }).join("")}
          </div>
          <div style="margin-top:12px;padding:11px 14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);font-size:0.84rem;font-weight:800;">
            🕌 فترة صلاة الفجر (05:00 ص – 05:30 ص): محجوزة ومغلقة تماماً في جميع جداول المنصة (الإنجليزية + اللغات الخمس + تقويم الآيفون).
          </div>
        </div>
      `;
    } else if (subTab === "curriculum") {
      body.innerHTML = `
        <div class="os-grid-2">
          ${C1_MODULES.map((m) => {
            const done = !!st.completedLessons[m.id];
            return `<div class="pro-card" style="border-inline-start:4px solid ${done ? "#10b981" : "#0f4c3a"};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="archive-pill">${m.lvl} • ${m.track}</span>
                <button type="button" class="${done ? "navy" : "mini"}" onclick="QEN.toggleMod('${m.id}')">${done ? "✅ مكتملة" : "إكمال الوحدة"}</button>
              </div>
              <h4 style="margin:8px 0 3px;direction:ltr;text-align:start;">${m.title}</h4>
              <div class="muted" style="font-size:0.8rem;margin-bottom:8px;">${m.ar}</div>
              <div style="padding:8px 10px;border-radius:10px;background:rgba(234,179,8,0.1);font-size:0.78rem;direction:ltr;margin-bottom:8px;"><strong>Key C1 Patterns:</strong> ${m.key}</div>
              <div style="padding:9px 11px;border-radius:10px;background:rgba(15,76,58,0.08);font-size:0.82rem;direction:ltr;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>“${m.ex}”</span>
                <button type="button" class="mini" onclick="QEN.speak('${esc(m.ex)}')">🔊</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      `;
    } else if (subTab === "drills") {
      const allD = getDrills();
      const idx = ((drillIdx % allD.length) + allD.length) % allD.length;
      const d = allD[idx];
      const solvedCnt = Object.values(drillSolved).filter(Boolean).length;
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <span class="archive-pill">بنك C1: تمرين ${idx + 1} من ${allD.length} • المتقَن: ${solvedCnt}/${allD.length}</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="mini" onclick="QEN.randomDrill()">🎲 تمرين عشوائي</button>
              <button type="button" class="navy mini" onclick="QEN.nextDrill()">⏭️ التالي</button>
            </div>
          </div>
          <h3 style="direction:ltr;text-align:start;margin:0 0 12px;">${d.q}</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${d.opts.map((o, oi) => `<button type="button" class="mini" style="direction:ltr;text-align:start;padding:10px 14px;" onclick="QEN.answerDrill(${oi})">${String.fromCharCode(65 + oi)}) ${o}</button>`).join("")}
          </div>
          ${drillFb ? `
            <div style="margin-top:12px;padding:10px 13px;border-radius:10px;background:rgba(16,185,129,0.12);font-size:0.84rem;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>${drillFb}</span>
              ${window.Q36 ? `<button type="button" class="mini navy" onclick="Q36.explainWrongAnswer('${esc(d.q).replace(/'/g, "\\'")}','${esc(lastDrillPick).replace(/'/g, "\\'")}','${esc(d.opts[d.ans]).replace(/'/g, "\\'")}','en')">🤖 اشرح لي بالتفصيل بـ Ollama (S04)</button>` : ""}
            </div>
          ` : ""}
        </div>
      `;
    } else if (subTab === "writing") {
      const prompts = (window.EN_C1_REAL && window.EN_C1_REAL.writingPrompts) || [];
      const curP = prompts[promptIdx % Math.max(1, prompts.length)] || { type: "C1", title: "Executive Writing", prompt: "Write a 200-word C1 response." };
      const rep = analyzeWriting(st.writingDraft);
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h3 style="margin:0;">✍️ مصحّح المقالات والتقارير الحقيقي (IELTS 4 Criteria + كشف الأخطاء النحوية)</h3>
            <select class="input-field" style="max-width:260px;" onchange="QEN.setWritingPrompt(Number(this.value))">
              ${prompts.map((pr, i) => `<option value="${i}" ${i === promptIdx ? "selected" : ""}>[${pr.type}] ${pr.title}</option>`).join("")}
            </select>
          </div>
          <div style="padding:11px 14px;border-radius:12px;background:rgba(15,76,58,0.08);direction:ltr;text-align:start;font-size:0.86rem;font-weight:700;margin-bottom:8px;">${esc(curP.prompt)}</div>
          <textarea id="qenWriteIn" class="input-field" rows="7" style="width:100%;direction:ltr;margin:6px 0;" placeholder="Write your 180–250 word C1 essay or executive memo here..." oninput="QEN.updateDraft(this.value)">${esc(st.writingDraft)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="navy" onclick="QEN.runRealEssayGrader()" ${gradeBusy ? "disabled" : ""}>${gradeBusy ? "⏳ جاري فحص القواعد ومعايير IELTS الأربعة..." : "🔬 صحّح مقالي الآن (كشف الأخطاء + درجة EF SET و IELTS)"}</button>
            <button type="button" class="mini" onclick="switchView('super36');Q36 && Q36.setTab('en_c1')">🏛️ بنك مانشستر + Band 9 + مُرقّي C1</button>
            <button type="button" class="mini" onclick="QOS && QOS.openHub('schedule')">⚙️ إعدادات الذكاء (Ollama / Groq / Gemini)</button>
          </div>
          <div style="margin-bottom:12px;display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
            <span class="muted" style="font-size:0.76rem;font-weight:700;">🏛️ إدراج صيغة مانشستر C1 بضغطة:</span>
            ${["Notwithstanding significant progress, ", "What distinguishes resilient systems is ", "Empirical evidence strongly suggests that ", "Admittedly, this introduces friction; nevertheless, ", "Taken together, these considerations underscore the imperative of "].map((ph) => `<button type="button" class="mini" style="font-size:0.74rem;direction:ltr;" onclick="QEN.insertPhrase('${esc(ph).replace(/'/g, "\\'")}')">+ ${esc(ph.slice(0, 26))}…</button>`).join("")}
          </div>
          ${gradeReport && gradeReport.aiReport ? `
            <div style="padding:14px 16px;border-radius:14px;background:rgba(16,185,129,0.1);border:1.5px solid rgba(16,185,129,0.35);white-space:pre-wrap;font-size:0.85rem;line-height:1.8;">
              <strong>🤖 تقرير الممتحِن (${esc(gradeReport.engine)}):</strong>\n\n${esc(gradeReport.aiReport)}
            </div>
          ` : (gradeReport && gradeReport.criteria ? `
            <div style="padding:14px 16px;border-radius:14px;background:rgba(15,76,58,0.08);border:1.5px solid rgba(234,179,8,0.4);">
              <div style="font-size:0.78rem;opacity:0.8;margin-bottom:8px;">🔬 ${esc(gradeReport.engine)}</div>
              <div class="os-grid-3" style="margin-bottom:10px;">
                <div class="os-stat-box"><span>تقدير EF SET Writing</span><strong>${gradeReport.efEstimate}/100</strong></div>
                <div class="os-stat-box"><span>المعادل في IELTS</span><strong>${gradeReport.ieltsBand}</strong></div>
                <div class="os-stat-box"><span>الكلمات / التنوع</span><strong>${gradeReport.wordCount} كلمة • ${gradeReport.lexRatio}%</strong></div>
              </div>
              <div class="os-grid-2" style="margin-bottom:10px;font-size:0.82rem;">
                <div>• Task Achievement: <strong>${gradeReport.criteria.task}/25</strong></div>
                <div>• Coherence &amp; Cohesion: <strong>${gradeReport.criteria.coherence}/25</strong></div>
                <div>• Lexical Resource: <strong>${gradeReport.criteria.lexical}/25</strong></div>
                <div>• Grammar Accuracy: <strong>${gradeReport.criteria.grammar}/25</strong></div>
              </div>
              ${gradeReport.errors && gradeReport.errors.length ? `
                <div style="padding:10px 12px;border-radius:10px;background:rgba(239,68,68,0.1);margin-bottom:8px;">
                  <strong>⚠️ أخطاء وترقيات رُصدت في نصك (${gradeReport.errors.length}):</strong>
                  <ul style="margin:6px 0 0;padding-inline-start:18px;font-size:0.82rem;line-height:1.7;">
                    ${gradeReport.errors.map((err) => `<li>${esc(err)}</li>`).join("")}
                  </ul>
                </div>
              ` : `<div style="color:#10b981;font-weight:800;font-size:0.84rem;margin-bottom:6px;">✅ لم تُرصد أخطاء قواعدية شائعة في نصك!</div>`}
              <div style="font-size:0.8rem;">تعبيرات C1 المستخدمة بنجاح: <strong>${(gradeReport.foundC1 || []).join(", ") || "أضف: However, In light of, Mitigate, Rarely, Whereas"}</strong></div>
            </div>
          ` : (rep ? `<div style="font-size:0.82rem;" class="muted">مسوّدتك الحالية: ${rep.wordCount} كلمة — اضغط «🔬 صحّح مقالي الآن» للحصول على التقرير التفصيلي.</div>` : ""))}
        </div>
      `;
    } else if (subTab === "speaking") {
      const promptEn = "Describe a high-stakes technical challenge in the energy sector and explain how structured governance mitigated the risk.";
      const curPh = PHONEME_SENTENCES[phonemeIdx % PHONEME_SENTENCES.length];
      body.innerHTML = `
        <div class="pro-card" style="margin-bottom:14px;border:1.5px solid rgba(16,185,129,0.42);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div>
              <h3 style="margin:0;">🔬 مختبر تقييم النطق الفونيمي الدقيق (مخارج الحروف للمتحدث العربي)</h3>
              <div class="muted" style="font-size:0.78rem;">يكشف دقة كل كلمة (أخضر/برتقالي/أحمر) + مخارج <code>/p/ vs /b/</code> و <code>/v/ vs /f/</code> و <code>th</code> و <code>-ed</code> والنبر الصوتي!</div>
            </div>
            <span class="archive-pill">${esc(curPh.focus)}</span>
          </div>
          <div style="padding:12px 14px;border-radius:12px;background:rgba(15,76,58,0.1);direction:ltr;font-weight:800;font-size:1.02rem;line-height:1.65;margin-bottom:10px;">
            “${esc(curPh.txt)}”
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
            <button type="button" class="mini" onclick="QEN.speak('${esc(curPh.txt).replace(/'/g, "\\'")}')">🔊 اسمع النطق المثالي (${st.accent})</button>
            <button type="button" class="navy" onclick="QEN.listenPhonemeMic()" ${phonemeBusy ? "disabled" : ""}>${phonemeBusy ? "⏳ جاري التحليل الفونيمي..." : "🎙️ تحدّث الآن للتقييم الفونيمي"}</button>
            <button type="button" class="mini" onclick="QEN.nextPhonemeSentence()">⏭️ جملة تدريب أخرى (${(phonemeIdx % PHONEME_SENTENCES.length) + 1}/${PHONEME_SENTENCES.length})</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <input id="qenPhonemeIn" class="input-field" style="flex:1;direction:ltr;min-width:220px;" value="${esc(phonemeSpoken)}" placeholder="النص الملتقط من صوتك يظهر هنا (أو اكتبه للفحص الفوري)..." onkeydown="if(event.key==='Enter') QEN.assessPhonemeNow()" />
            <button type="button" class="mini" onclick="QEN.assessPhonemeNow()">🔬 فحص التطابق</button>
          </div>
          ${phonemeResult ? `
            <div style="margin-top:12px;padding:12px;border-radius:12px;background:rgba(15,23,42,0.06);border:1px solid rgba(148,163,184,0.28);">
              <div class="os-grid-3" style="margin-bottom:10px;">
                <div class="os-stat-box"><span>🎯 الدقة (Accuracy)</span><strong style="color:${phonemeResult.accuracy >= 80 ? "#10b981" : phonemeResult.accuracy >= 60 ? "#eab308" : "#ef4444"};">${phonemeResult.accuracy}%</strong></div>
                <div class="os-stat-box"><span>🌊 الطلاقة (Fluency)</span><strong>${phonemeResult.fluency}%</strong></div>
                <div class="os-stat-box"><span>✅ الاكتمال (Completeness)</span><strong>${phonemeResult.completeness}%</strong></div>
              </div>
              <div style="direction:ltr;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                ${(phonemeResult.words || []).map((w) => {
                  const bg = w.status === "ok" ? "rgba(16,185,129,0.18)" : w.status === "close" ? "rgba(234,179,8,0.22)" : "rgba(239,68,68,0.2)";
                  const bd = w.status === "ok" ? "#10b981" : w.status === "close" ? "#eab308" : "#ef4444";
                  return `<span title="نُطقت: ${esc(w.spoken)}" style="padding:4px 9px;border-radius:8px;background:${bg};border:1px solid ${bd};font-weight:700;font-size:0.86rem;">${esc(w.word)}${w.status !== "ok" ? ` <small style="opacity:0.78;">(${esc(w.spoken)})</small>` : ""}</span>`;
                }).join("")}
              </div>
              ${(phonemeResult.phonemeTips || []).length ? `
                <div style="font-size:0.82rem;line-height:1.75;">
                  <strong>🧠 تشخيص مخارج الحروف (Phoneme Coaching):</strong>
                  <ul style="margin:4px 0 0;padding-inline-start:18px;">
                    ${phonemeResult.phonemeTips.map((t) => `<li>${esc(t)}</li>`).join("")}
                  </ul>
                </div>
              ` : ""}
              <div class="muted" style="font-size:0.74rem;margin-top:6px;">المحرك: ${esc(phonemeResult.engine)}${phonemeResult.azureConfigured ? " • Azure Speech Ready" : ""}</div>
            </div>
          ` : ""}
        </div>

        <div class="os-grid-2">
          <div class="pro-card">
            <h3 style="margin-top:0;">🎙️ تدريب التحدث C1 (تسجيل ومقارنة A/B)</h3>
            <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.08);direction:ltr;margin-bottom:10px;font-weight:700;">“${promptEn}”</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="mini" onclick="QEN.speak('${esc(promptEn)}')">🔊 اسمع السؤال باللكنة ${st.accent}</button>
              <button type="button" class="navy" onclick="QEN.toggleSpeakRec()">${isRec ? "⏹️ إيقاف وحفظ التسجيل" : "🎙️ ابدأ التحدث الآن (دقيقتان)"}</button>
            </div>
            ${lastRecUrl ? `<audio controls src="${lastRecUrl}" style="width:100%;margin-top:12px;"></audio>` : ""}
          </div>

          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
              <h3 style="margin:0;">🗣️ مدرب C1 الحي (صوت + تصحيح فوري)</h3>
              <button type="button" class="navy mini" onclick="QEN.startTutorVoice()">🎙️ تحدث بالمايك</button>
            </div>
            <div style="max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;margin-bottom:8px;">
              ${st.tutorLog.map((m) => `<div style="padding:9px 11px;border-radius:11px;background:${m.who === "tutor" ? "rgba(15,76,58,0.12)" : "rgba(234,179,8,0.16)"};font-size:0.82rem;line-height:1.6;direction:ltr;white-space:pre-wrap;"><strong>${m.who === "tutor" ? "🇬🇧 C1 Coach" : "👨‍💻 Faisal"}:</strong> ${esc(m.text)}</div>`).join("")}
            </div>
            <div style="display:flex;gap:6px;">
              <input id="qenTutorIn" class="input-field" style="flex:1;direction:ltr;" placeholder="Type or speak in English for instant C1 upgrade..." onkeydown="if(event.key==='Enter') QEN.sendTutorMsg()" />
              <button type="button" class="navy mini" onclick="QEN.sendTutorMsg()">Send ▶</button>
            </div>
          </div>
        </div>
      `;
    } else if (subTab === "classics") {
      if (window.QREADER && window.QREADER.render) {
        window.QREADER.render(body, { scope: "en" });
      } else {
        body.innerHTML = `<div class="pro-card">⏳ جاري تحميل قارئ الكلاسيكيات...</div>`;
      }
    }
  }

  function boot() {
    syncHoldModeToDom();
  }

  window.QEN = {
    isHoldActive: () => !!st.holdOtherLangs,
    getEfset: () => st.efset,
    toggleHold,
    renderView,
    renderSub,
    setTab(t) { subTab = t; renderSub(); },
    setAccent(a) { st.accent = a; save(); renderView(); },
    saveEfsetScores,
    toggleDaily(k) { st.dailyChecks[k] = !st.dailyChecks[k]; save(); renderSub(); },
    toggleMod(id) { st.completedLessons[id] = !st.completedLessons[id]; save(); renderView(); },
    speak: speakEn,
    nextDrill() { drillIdx++; drillFb = ""; renderSub(); },
    randomDrill() { const n = getDrills().length; drillIdx = Math.floor(Math.random() * n); drillFb = ""; renderSub(); },
    answerDrill(oi) {
      const allD = getDrills();
      const idx = ((drillIdx % allD.length) + allD.length) % allD.length;
      const d = allD[idx];
      lastDrillPick = d.opts[oi] || "";
      if (oi === d.ans) {
        drillSolved[idx] = true;
        drillFb = `✅ إجابة ممتازة بمستوى C1! ${d.exp}`;
      } else {
        if (window.Q36 && Q36.logMistake) Q36.logMistake("en", d.q, d.opts[oi], d.opts[d.ans], d.exp);
        drillFb = `❌ الإجابة الأدق (${String.fromCharCode(65 + d.ans)}): ${d.exp}`;
      }
      renderSub();
    },
    toggleWordWise() { wordWiseOn = !wordWiseOn; renderSub(); },
    insertPhrase(ph) {
      st.writingDraft = (st.writingDraft ? st.writingDraft.trimEnd() + " " : "") + ph;
      save();
      renderSub();
      toast("🏛️ أُدرجت صيغة جامعة مانشستر داخل مسوّدتك!", "ok");
    },
    updateDraft(v) { st.writingDraft = v; save(); },
    askAiGradeWriting() {
      if (!st.writingDraft.trim()) return toast("✍️ اكتب فقرة قصيرة أولاً ليقيّمها المدرب!", "warn");
      subTab = "speaking";
      renderSub();
      sendTutorMsg("Please evaluate this paragraph for C1 level and suggest 3 executive C1 upgrades:\n" + st.writingDraft);
    },
    toggleSpeakRec,
    sendTutorMsg,
    startTutorVoice,
    listenPhonemeMic,
    assessPhonemeNow,
    nextPhonemeSentence() { phonemeIdx++; phonemeSpoken = ""; phonemeResult = null; renderSub(); },
    nextPassage() { readIdx++; renderSub(); },
    prevPassage() { readIdx--; renderSub(); },
    jumpPassage(i) { readIdx = i; renderSub(); },
    pickRead(k, oi) { readPicks[k] = oi; renderSub(); },
    saveVocabToSrs,
    saveDeckToSrs,
    runRealEssayGrader,
    setReadMode(m) { readMode = m; readStartTs = 0; lastWpm = 0; renderSub(); },
    nextLong() { longIdx++; readStartTs = 0; lastWpm = 0; renderSub(); },
    pickLong(k, oi) { longPicks[k] = oi; renderSub(); },
    startWpmTimer() {
      const list = (window.EN_C1_REAL && window.EN_C1_REAL.longReadings) || [];
      const art = list[((longIdx % list.length) + list.length) % list.length];
      if (!readStartTs) {
        readStartTs = Date.now();
        lastWpm = 0;
        toast("⏱️ بدأ المؤقت! اقرأ المقال بتركيز ثم اضغط الزر مرة ثانية عند الانتهاء.", "ok");
      } else {
        const mins = Math.max(0.25, (Date.now() - readStartTs) / 60000);
        const words = art ? art.paragraphs.join(" ").split(/\s+/).length : 460;
        lastWpm = Math.round(words / mins);
        readStartTs = 0;
        toast(`⚡ سرعتك في القراءة: ${lastWpm} كلمة/دقيقة!`, "ok");
      }
      renderSub();
    },
    setDeck(i) { deckIdx = i; renderSub(); },
    setVocabFilter(v) { vocabFilter = v; renderSub(); },
    setWritingPrompt(i) { promptIdx = i; gradeReport = null; renderSub(); },
    toggleWeekDone(wk) {
      weekDone[wk] = !weekDone[wk];
      try { localStorage.setItem("madar_c1_weeks_v54", JSON.stringify(weekDone)); } catch (_) {}
      renderSub();
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
