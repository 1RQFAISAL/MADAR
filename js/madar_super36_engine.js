/* ============================================================================
 * MADAR GLOBAL 600 APPS -> 36 SUPER-FEATURES ENGINE (v62 — window.Q36)
 * 100% Isolated inside ☀️ Sun Realm — Zero distraction in 🌑 Eclipse University!
 * Implements ALL 36 Distilled World-Best Language Features (S01–S36):
 *   UNIVERSAL (S01–S12): LingQ Word-Knowledge Coloring, Anki FSRS Scheduler,
 *     Auto-Pause + 5s Replay, Duolingo Max 'Explain My Answer' (Ollama),
 *     LyricsTraining Song Cloze, Clozemaster Sprint, LangCorrect/HiNative Journal,
 *     Readwise Golden Sentences, Magoosh Mistake Notebook, Newsela Difficulty Switcher,
 *     Conjuguemos 60s Verb Sprint, Speechling Waveform + Filler-Word/WPM Counter.
 *   ENGLISH C1 (S13–S20): Kindle Word Wise, Manchester Academic Phrasebank,
 *     Flo-Joe CAE Transformations, Power Thesaurus B1->C1 Upgrader, Ozdic Collocations,
 *     IELTS Band 9 Side-by-Side, Quill Sentence Combining + Hemingway Readability,
 *     Etymonline Roots Decoder.
 *   CHINESE (S21–S24): Du Chinese 4-Tone Colors + Pinyin Toggle, 20 Tone Pairs + Sandhi,
 *     Purple Culture HSK Text Analyzer, Outlier Scientific Anatomy + Measure Words.
 *   GERMAN (S25–S28): Duden der/die/das Colorizer + Race, Komposita Word Splitter,
 *     Verbformen 4-Cases + haben/sein + Prefixes, heise/BSI Cyber-German Bridge.
 *   FRENCH (S29–S32): La Dictée Audio Checker, Kwiziq + Bescherelle Conjugator,
 *     Minimal Pairs (u vs ou) + Slow vs Parisian Street, Michel Thomas EN<->FR Cognates.
 *   ITALIAN (S33–S34): Doppie Lab (casa vs cassa) + Stress Shift, Preposizioni + Verb Preps.
 *   RUSSIAN (S35–S36): OpenRussian Auto-Stress + 6-Cases One-Screen Matrix,
 *     Cooljugator Verb Pairs (НСВ<->СВ) + Motion Verbs + False-Friend Cyrillic Shield.
 * ============================================================================ */
(function () {
  "use strict";

  const KEY = "madar_super36_state_v62";
  let st = loadState();
  let activeTab = "universal"; // universal | en_c1 | zh_lab | de_lab | fr_lab | it_lab | ru_lab | vault
  let clozeIdx = 0;
  let clozeLang = "all";
  let clozeFb = "";
  let sprintRunning = false;
  let sprintSecs = 60;
  let sprintScore = 0;
  let sprintStreak = 0;
  let sprintIdx = 0;
  let sprintLang = "all";
  let sprintIv = null;
  let caeIdx = 0;
  let caeFb = "";
  let combIdx = 0;
  let combShow = false;
  let genderIdx = 0;
  let genderFb = "";
  let dicteeIdx = 0;
  let dicteeFb = "";
  let aiBusy = false;
  let aiJournalResult = "";
  let newselaResult = "";
  let explainModalText = "";
  let zhShowPinyin = true;
  let zhAnalyzerText = "我每天学习语言，网络安全和能源技术非常重要，希望今天开始准备。";
  let deSplitInput = "Informationssicherheitsrichtlinie";
  let ruStressInput = "Привет! Сегодня утром я изучаю язык и безопасность. Хорошо работать в городе.";
  let upgraderInput = "We have a very big problem because of bad policies, and we need to use many tools to reduce risk.";
  // v63: Extra 10 specialized tools + 600-App Directory state
  let dirLang = "en";
  let dirSearch = "";
  let dirCat = "all";
  let ruTypeIdx = 0;
  let ruTypeFb = "";
  let delfTimerSecs = 600;
  let delfTimerIv = null;
  let delfPromptIdx = 0;
  let ukUsSample = "We must optimise and analyse our organisation's defense program and prioritise color standards.";

  // S12: Live Audio Waveform & Filler Word Counter
  let waveStream = null;
  let waveCtx = null;
  let waveRaf = null;
  let fillerRec = null;
  let fillerRunning = false;
  let fillerStartTs = 0;
  let fillerTranscript = "";
  let fillerStats = null;

  function loadState() {
    try {
      const r = JSON.parse(localStorage.getItem(KEY) || "null");
      if (r && typeof r === "object") {
        return Object.assign({
          knownWords: {},       // S01: { "en:mitigate": "known" | "learning" }
          goldenSentences: [],  // S08: [{ id, lang, text, note, date }]
          mistakes: [],         // S09: [{ id, lang, prompt, wrong, correct, exp, date }]
          fsrsCards: {},        // S02: { cardId: { s: 1.5, d: 5, reps: 1, nextDue: ts } }
          journalEntries: []    // S07: [{ lang, text, feedback, date }]
        }, r);
      }
    } catch (_) {}
    return { knownWords: {}, goldenSentences: [], mistakes: [], fsrsCards: {}, journalEntries: [] };
  }

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
  }

  function D() { return window.MADAR_S36_DATA || {}; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }

  function speak(text, bcp) {
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(text, bcp || "en-GB", 0.96);
      return;
    }
    if (typeof window.speakPhrase === "function") {
      window.speakPhrase(text, bcp || "en-GB");
      return;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = bcp || "en-GB";
        u.rate = 0.96;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  function addToSrs(front, back) {
    try {
      const key = "madar_anki_imported_v48";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.unshift({ front: String(front).slice(0, 180), back: String(back).slice(0, 260) });
      localStorage.setItem(key, JSON.stringify(prev.slice(0, 2000)));
      toast("📥 تمت الإضافة لبطاقات المراجعة المتباعدة SRS / FSRS!", "ok");
    } catch (_) {}
  }

  // ==================== S01: LINGQ WORD-KNOWLEDGE COLORING ====================
  function cycleWordStatus(lang, rawWord) {
    const clean = String(rawWord || "").toLowerCase().replace(/^[^\w\u00C0-\u024F\u0400-\u04FF\u4E00-\u9FFF]+|[^\w\u00C0-\u024F\u0400-\u04FF\u4E00-\u9FFF]+$/g, "");
    if (!clean) return;
    const k = `${lang}:${clean}`;
    const cur = st.knownWords[k] || "new";
    const next = cur === "new" ? "learning" : cur === "learning" ? "known" : "new";
    if (next === "new") delete st.knownWords[k];
    else st.knownWords[k] = next;
    saveState();
    const lbl = next === "known" ? "✅ متقنة (أبيض)" : next === "learning" ? "🟡 قيد التعلم (أصفر)" : "🔵 جديدة (أزرق)";
    toast(`LingQ: «${clean}» ← ${lbl}`, "ok");
    renderSub();
  }

  function countKnownStats() {
    let known = 0, learning = 0;
    Object.values(st.knownWords || {}).forEach((v) => {
      if (v === "known") known++;
      else if (v === "learning") learning++;
    });
    return { known, learning };
  }

  function renderLingqInteractiveText(lang, text) {
    return String(text || "").split(/(\s+)/).map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.toLowerCase().replace(/^[^\w\u00C0-\u024F\u0400-\u04FF\u4E00-\u9FFF]+|[^\w\u00C0-\u024F\u0400-\u04FF\u4E00-\u9FFF]+$/g, "");
      if (!clean || clean.length < 2) return esc(tok);
      const stVal = st.knownWords[`${lang}:${clean}`] || "new";
      const style = stVal === "known"
        ? "background:transparent;border-bottom:1px dotted rgba(16,185,129,0.35);"
        : stVal === "learning"
          ? "background:rgba(234,179,8,0.28);border-radius:5px;padding:0 3px;"
          : "background:rgba(59,130,246,0.22);border-radius:5px;padding:0 3px;";
      const ww = lang === "en" && D().wordWiseC1 && D().wordWiseC1[clean];
      const hintHtml = ww ? `<sup style="font-size:0.65rem;color:#eab308;margin-inline-start:2px;font-weight:700;">(${esc(ww)})</sup>` : "";
      return `<span style="cursor:pointer;${style}" title="اضغط لتبديل الحالة (جديدة ← قيد التعلم ← متقنة)" onclick="Q36.cycleWordStatus('${lang}','${esc(clean).replace(/'/g, "\\'")}')">${esc(tok)}${hintHtml}</span>`;
    }).join("");
  }

  // ==================== S02: ANKI FSRS NEXT-GEN ALGORITHM ====================
  // Real FSRS v4.5 inspired Stability / Difficulty / Retrievability formula
  function fsrsSchedule(cardId, grade) {
    // grade: 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
    const now = Date.now();
    const prev = st.fsrsCards[cardId] || { s: 1.0, d: 5.0, reps: 0, lastAt: now };
    const elapsedDays = Math.max(0.05, (now - (prev.lastAt || now)) / 86400000);
    const R = Math.pow(1 + elapsedDays / (9 * Math.max(0.2, prev.s)), -1); // Retrievability
    let d = Math.max(1, Math.min(10, prev.d - 0.55 * (grade - 3)));
    let s = prev.s;
    if (grade === 1) {
      s = Math.max(0.4, prev.s * 0.35);
    } else {
      const mult = grade === 2 ? 1.25 : grade === 3 ? (2.1 + (1 - R) * 1.4) : (3.2 + (1 - R) * 1.8);
      s = Math.min(365, Math.max(1, prev.s * mult * (11 - d) / 6));
    }
    const nextDays = Math.max(1, Math.round(s * 0.9)); // target 90% retention
    st.fsrsCards[cardId] = {
      s: Number(s.toFixed(2)),
      d: Number(d.toFixed(2)),
      r: Number((R * 100).toFixed(0)),
      reps: (prev.reps || 0) + 1,
      lastAt: now,
      nextDays,
      nextDue: now + nextDays * 86400000
    };
    saveState();
    return st.fsrsCards[cardId];
  }

  // ==================== S04: DUOLINGO MAX 'EXPLAIN MY ANSWER' (OLLAMA AI) ====================
  async function callLocalAi(prompt, persona) {
    const gkey = window.QOS && QOS.getGeminiKey ? QOS.getGeminiKey() : "";
    const grkey = window.QOS && QOS.getGroqKey ? QOS.getGroqKey() : "";
    const res = await fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, persona: persona || "en_c1", geminiKey: gkey, groqKey: grkey })
    }).then((r) => r.json());
    return res;
  }

  async function explainWrongAnswer(question, userPick, correctPick, lang) {
    toast("🤖 جاري سؤال ذكاء Ollama المحلي: لماذا الإجابة الصحيحة أدق؟...", "ok");
    try {
      const q = `Explain concisely in clear Arabic (3–4 bullet points) why "${correctPick}" is the right answer instead of "${userPick}" for this ${lang || "language"} question:\n${question}\nGive 1 short example sentence.`;
      const res = await callLocalAi(q, lang === "en" ? "en_c1" : (lang || "en_c1"));
      explainModalText = (res && res.reply) || `الإجابة الأدق هي «${correctPick}» لأنها تتوافق مع السياق النحوي والمعجمي للجملة.`;
      showExplainPopup(explainModalText, (res && res.engine) || "Ollama Local");
    } catch (_) {
      showExplainPopup(`الإجابة الأدق هي «${correctPick}» بدلاً من «${userPick}» لتوافقها مع البنية النحوية في الجملة.`, "Local Fallback");
    }
  }

  function showExplainPopup(txt, engine) {
    let box = document.getElementById("q36ExplainModal");
    if (!box) {
      box = document.createElement("div");
      box.id = "q36ExplainModal";
      box.className = "modal-backdrop";
      box.style.zIndex = "1700";
      box.onclick = () => box.classList.remove("open");
      document.body.appendChild(box);
    }
    box.innerHTML = `
      <div class="modal" style="max-width:600px;" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <span class="slot-tag">🤖 S04 • DUOLINGO MAX STYLE — EXPLAIN MY ANSWER (${esc(engine)})</span>
            <h2 style="margin:4px 0 0;">لماذا هذه الإجابة هي الصحيحة؟</h2>
          </div>
          <button type="button" class="mini" onclick="document.getElementById('q36ExplainModal').classList.remove('open')">✕</button>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(15,76,58,0.1);white-space:pre-wrap;line-height:1.8;font-size:0.88rem;">${esc(txt)}</div>
      </div>
    `;
    box.classList.add("open");
  }

  // ==================== S08 & S09: GOLDEN SENTENCES & MISTAKE NOTEBOOK ====================
  function saveGoldenSentence(lang, text, note) {
    const t = String(text || "").trim();
    if (!t) return toast("⚠️ أدخل الجملة الذهبية أولاً.", "warn");
    st.goldenSentences.unshift({
      id: "gs_" + Date.now(),
      lang: lang || "en",
      text: t,
      note: String(note || "").trim(),
      date: new Date().toISOString().slice(0, 10)
    });
    st.goldenSentences = st.goldenSentences.slice(0, 200);
    saveState();
    toast("✨ حُفظت الجملة الذهبية في خزنة Readwise / Glasp!", "ok");
    if (activeTab === "vault") renderSub();
  }

  function logMistake(lang, prompt, wrong, correct, exp) {
    st.mistakes.unshift({
      id: "mk_" + Date.now(),
      lang: lang || "en",
      prompt: String(prompt || "").slice(0, 200),
      wrong: String(wrong || "").slice(0, 80),
      correct: String(correct || "").slice(0, 80),
      exp: String(exp || "").slice(0, 220),
      date: new Date().toISOString().slice(0, 10)
    });
    st.mistakes = st.mistakes.slice(0, 150);
    saveState();
  }

  // ==================== S13: KINDLE WORD WISE C1 HELPER (USED IN QEN TOO!) ====================
  function applyWordWiseHtml(plainText) {
    const dict = D().wordWiseC1 || {};
    return String(plainText || "").split(/(\b[A-Za-z]{4,}\b)/).map((part) => {
      const low = part.toLowerCase();
      const hint = dict[low] || dict[low.replace(/(s|ed|ing)$/, "")];
      if (!hint) return esc(part);
      return `<ruby style="ruby-position:over;"><span style="border-bottom:1.5px dotted #eab308;font-weight:700;">${esc(part)}</span><rt style="font-size:0.68rem;color:#eab308;font-weight:700;">${esc(hint)}</rt></ruby>`;
    }).join("");
  }

  // ==================== S12: LIVE WAVEFORM + FILLER WORD & WPM COUNTER ====================
  async function toggleFillerMic() {
    if (fillerRunning) {
      fillerRunning = false;
      try { if (fillerRec) fillerRec.stop(); } catch (_) {}
      try { if (waveRaf) cancelAnimationFrame(waveRaf); } catch (_) {}
      try { if (waveStream) waveStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      analyzeFillers();
      renderSub();
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("🎙️ يمكنك لصق نص تحدثك بالأسفل لتحليل كلمات الحشو وسرعة الكلام.", "warn");
    fillerRunning = true;
    fillerStartTs = Date.now();
    fillerTranscript = "";
    fillerStats = null;
    renderSub();

    // Start live Web Audio Waveform canvas
    try {
      waveStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      waveCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = waveCtx.createMediaStreamSource(waveStream);
      const analyser = waveCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);
      const draw = () => {
        if (!fillerRunning) return;
        const cv = document.getElementById("q36WaveCanvas");
        if (cv) {
          const ctx = cv.getContext("2d");
          analyser.getByteTimeDomainData(buf);
          ctx.fillStyle = "#091815";
          ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = "#10b981";
          ctx.beginPath();
          const slice = cv.width / buf.length;
          let x = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = buf[i] / 128.0;
            const y = (v * cv.height) / 2;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            x += slice;
          }
          ctx.lineTo(cv.width, cv.height / 2);
          ctx.stroke();
        }
        waveRaf = requestAnimationFrame(draw);
      };
      draw();
    } catch (_) {}

    try {
      fillerRec = new SR();
      fillerRec.lang = "en-GB";
      fillerRec.continuous = true;
      fillerRec.interimResults = true;
      fillerRec.onresult = (e) => {
        let full = "";
        for (let i = 0; i < e.results.length; i++) full += e.results[i][0].transcript + " ";
        fillerTranscript = full.trim();
        const el = document.getElementById("q36FillerLiveTxt");
        if (el) el.textContent = fillerTranscript;
      };
      fillerRec.start();
      toast("🎙️ تحدّث بالإنجليزية الآن (30–60 ثانية) لرسم موجتك وكشف كلمات الحشو و WPM!", "ok");
    } catch (_) {
      fillerRunning = false;
      renderSub();
    }
  }

  function analyzeFillers(manualTxt) {
    const txt = (typeof manualTxt === "string" ? manualTxt : fillerTranscript || ((document.getElementById("q36FillerManual") || {}).value || "")).trim();
    if (!txt) return;
    const words = txt.split(/\s+/).filter(Boolean);
    const secs = fillerStartTs ? Math.max(8, (Date.now() - fillerStartTs) / 1000) : Math.max(15, words.length / 2.2);
    const wpm = Math.round((words.length / secs) * 60);
    const re = /\b(um+|uh+|like|basically|actually|you know|sort of|kind of|literally|so yeah)\b/gi;
    const hits = txt.match(re) || [];
    fillerStats = {
      words: words.length,
      wpm,
      fillers: hits.length,
      fillerList: hits,
      pace: wpm < 110 ? "هادئ (ممتاز للوضوح)" : wpm <= 155 ? "مثالي C1 التنفيذي (110–155 WPM) ✅" : "سريع قليلاً — تنفّس واهدأ"
    };
  }

  // ==================== S11: CONJUGUEMOS 60-SECOND VERB SPRINT ====================
  function startVerbSprint() {
    clearInterval(sprintIv);
    sprintRunning = true;
    sprintSecs = 60;
    sprintScore = 0;
    sprintStreak = 0;
    sprintIdx = 0;
    renderSub();
    setTimeout(() => { const inp = document.getElementById("q36SprintIn"); if (inp) inp.focus(); }, 60);
    sprintIv = setInterval(() => {
      sprintSecs--;
      const el = document.getElementById("q36SprintClock");
      if (el) el.textContent = sprintSecs + "s";
      if (sprintSecs <= 0) {
        clearInterval(sprintIv);
        sprintRunning = false;
        toast(`🏆 انتهى سباق الـ 60 ثانية! نتيجتك: ${sprintScore} تصريف صحيح!`, "ok");
        renderSub();
      }
    }, 1000);
  }

  function submitVerbSprint() {
    const all = (D().verbSprint || []).filter((v) => sprintLang === "all" || v.lang === sprintLang);
    if (!all.length) return;
    const cur = all[sprintIdx % all.length];
    const val = ((document.getElementById("q36SprintIn") || {}).value || "").trim().toLowerCase();
    if (!val) return;
    const ok = (cur.alts || [cur.ans]).map((a) => a.toLowerCase()).includes(val);
    if (ok) {
      sprintScore++;
      sprintStreak++;
      toast(`✅ صحيح! (${cur.ans}) — سلسلة ${sprintStreak}🔥`, "ok");
    } else {
      sprintStreak = 0;
      logMistake(cur.lang, `Verb Sprint: ${cur.prompt}`, val, cur.ans, "تصريف الفعل الصحيح في سباق الـ 60 ثانية");
      toast(`❌ الصحيح: ${cur.ans} (أُضيف لدفتر أخطائك!)`, "warn");
    }
    sprintIdx++;
    renderSub();
    setTimeout(() => { const inp = document.getElementById("q36SprintIn"); if (inp) inp.focus(); }, 40);
  }

  // ==================== S07 & S10: OLLAMA JOURNAL + NEWSELA DIFFICULTY SWITCHER ====================
  async function checkJournalNatural() {
    const lang = (document.getElementById("q36JournalLang") || {}).value || "en";
    const text = ((document.getElementById("q36JournalText") || {}).value || "").trim();
    if (!text) return toast("✍️ اكتب 2–3 أسطر من يومياتك أولاً!", "warn");
    aiBusy = true;
    renderSub();
    try {
      const prompt = `Act as a native ${lang} editor (LangCorrect + HiNative style). 1) Rate naturalness /10. 2) Provide the exact natural native rewrite. 3) List 2-3 brief corrections in Arabic.\nStudent journal:\n${text}`;
      const res = await callLocalAi(prompt, lang === "en" ? "en_c1" : lang);
      aiJournalResult = (res && res.reply) || "صياغة جميلة! واصل الكتابة اليومية.";
      st.journalEntries.unshift({ lang, text, feedback: aiJournalResult, date: new Date().toISOString().slice(0, 10) });
      st.journalEntries = st.journalEntries.slice(0, 40);
      saveState();
      toast("✅ تم تصحيح يومياتك ومقارنتها بأسلوب أهل اللغة!", "ok");
    } catch (_) {
      toast("⚠️ تعذر الاتصال بالذكاء المحلي.", "warn");
    } finally {
      aiBusy = false;
      renderSub();
    }
  }

  async function runNewselaRewrite(level) {
    const text = ((document.getElementById("q36NewselaIn") || {}).value || "").trim();
    if (!text) return toast("📰 الصق فقرة أو خبراً أولاً لتغيير مستواه!", "warn");
    aiBusy = true;
    renderSub();
    try {
      const prompt = `Rewrite the following text to CEFR level ${level} (keep the exact same meaning, adjust vocabulary and sentence structure strictly to ${level}). Then list 4 key ${level} words with brief Arabic meanings:\n\n${text}`;
      const res = await callLocalAi(prompt, "en_c1");
      newselaResult = `[مستوى ${level} — ${(res && res.engine) || "Ollama"}]\n\n` + ((res && res.reply) || text);
      toast(`✨ تم تحويل النص إلى مستوى ${level} بنجاح!`, "ok");
    } catch (_) {
      toast("⚠️ تعذر التحويل.", "warn");
    } finally {
      aiBusy = false;
      renderSub();
    }
  }

  // ==================== S16 & S19: B1->C1 UPGRADER & HEMINGWAY READABILITY ====================
  function analyzeUpgraderAndReadability(raw) {
    const txt = String(raw || "");
    const found = [];
    (D().b1Upgrader || []).forEach((u) => {
      const re = new RegExp("\\b" + u.b1.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi");
      if (re.test(txt)) found.push(u);
    });
    const sents = txt.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
    const words = txt.split(/\s+/).filter(Boolean);
    const avgLen = sents.length ? (words.length / sents.length).toFixed(1) : 0;
    const longSents = sents.filter((s) => s.split(/\s+/).length > 26).length;
    const passiveHits = (txt.match(/\b(is|are|was|were|been|being)\s+\w+ed\b/gi) || []).length;
    return { found, words: words.length, sents: sents.length, avgLen, longSents, passiveHits };
  }

  // ==================== S23: PURPLE CULTURE HSK TEXT ANALYZER ====================
  function renderZhHskAnalysis(text) {
    const dict = D().zhHskDict || {};
    const toneColors = { 1: "#ef4444", 2: "#10b981", 3: "#3b82f6", 4: "#a855f7", 5: "#94a3b8" };
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, total: 0 };
    const html = Array.from(String(text || "")).map((ch) => {
      const info = dict[ch];
      if (!info) return `<span>${esc(ch)}</span>`;
      const [hsk, py, tone, ar] = info;
      counts[hsk] = (counts[hsk] || 0) + 1;
      counts.total++;
      const col = toneColors[tone] || "#eab308";
      return `<ruby title="HSK ${hsk} • ${py} • ${ar}" style="margin:0 2px;cursor:pointer;" onclick="Q36.speak('${esc(ch)}','zh-CN')"><span style="color:${col};font-weight:900;font-size:1.3rem;">${esc(ch)}</span>${zhShowPinyin ? `<rt style="font-size:0.68rem;color:${col};">${esc(py)}</rt>` : ""}</ruby>`;
    }).join("");
    return { html, counts };
  }

  // ==================== S26: GERMAN KOMPOSITA SPLITTER ====================
  function splitGermanCompound(word) {
    const low = String(word || "").trim().toLowerCase();
    const partsDict = D().deKompositaParts || {};
    const keys = Object.keys(partsDict).sort((a, b) => b.length - a.length);
    const out = [];
    let i = 0;
    while (i < low.length) {
      let matched = false;
      for (const k of keys) {
        if (low.startsWith(k, i)) {
          out.push({ part: k, ar: partsDict[k] });
          i += k.length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        if (out.length && out[out.length - 1].ar === "جذر/رابط") out[out.length - 1].part += low[i];
        else out.push({ part: low[i], ar: "جذر/رابط" });
        i++;
      }
    }
    return out;
  }

  // ==================== S35: OPENRUSSIAN AUTO-STRESS ANNOTATOR ====================
  function applyRussianStress(text) {
    const dict = D().ruStressDict || {};
    return String(text || "").replace(/[А-Яа-яЁё]+/g, (w) => {
      const hit = dict[w.toLowerCase()];
      if (!hit) return w;
      return w[0] === w[0].toUpperCase() ? hit[0].toUpperCase() + hit.slice(1) : hit;
    });
  }

  // ==================== MAIN VIEW RENDERER ====================
  function renderView() {
    const host = document.getElementById("super36Host");
    if (!host) return;
    const ks = countKnownStats();
    host.innerHTML = `
      <div class="lounge-hero" style="margin-bottom:14px;">
        <div>
          <span class="kicker">🌍 مختبر مَدار العالمي للغات الست • 600 تطبيق × 46 أداة تفاعلية</span>
          <h2>🚀 مختبر النخبة العالمي: أفضل 600 موقع وتطبيق للغات الست في مكان واحد</h2>
          <p>LingQ • FSRS • Duolingo Max • Clozemaster • Conjuguemos • Kindle Word Wise • Manchester Phrasebank • Flo-Joe CAE • Du Chinese • Duden • La Dictée • Doppie • OpenRussian — كلها حية وتفاعلية 100% داخل مَدار!</p>
        </div>
        <div class="uni-kpi-strip">
          <div class="uni-kpi"><span>كلماتك المتقنة (LingQ)</span><strong>${ks.known} ✅</strong></div>
          <div class="uni-kpi"><span>قيد التعلم (أصفر)</span><strong>${ks.learning} 🟡</strong></div>
          <div class="uni-kpi"><span>جملك الذهبية (Readwise)</span><strong>${st.goldenSentences.length} ✨</strong></div>
          <div class="uni-kpi"><span>دفتر الأخطاء (Magoosh)</span><strong>${st.mistakes.length} 🎯</strong></div>
        </div>
      </div>
      <div class="qx-tabs-bar" id="q36Tabs" style="margin-bottom:12px;"></div>
      <div id="q36Body"></div>
    `;
    renderSub();
  }

  function renderSub() {
    const tabsEl = document.getElementById("q36Tabs");
    const body = document.getElementById("q36Body");
    if (!tabsEl || !body) return;

    const TABS = [
      ["phonon", "🎙️ استوديو Phonon (17 لغة)"],
      ["dir600", "🌐 دليل الـ 600 تطبيق (100×6)"],
      ["universal", "🌍 شاملة للغات الـ 6 (S01–S12)"],
      ["en_c1", "🇬🇧 الإنجليزية C1 (S13–S20)"],
      ["zh_lab", "🇨🇳 الصينية HSK (S21–S24)"],
      ["de_lab", "🇩🇪 الألمانية (S25–S28)"],
      ["fr_lab", "🇫🇷 الفرنسية (S29–S32)"],
      ["it_lab", "🇮🇹 الإيطالية (S33–S34)"],
      ["ru_lab", "🇷🇺 الروسية (S35–S36)"],
      ["extra10", "⚡ الـ 10 أدوات المتخصصة (S37–S46)"],
      ["vault", "✨ الجمل الذهبية + الأخطاء + FSRS"]
    ];
    tabsEl.innerHTML = TABS.map(([id, lbl]) =>
      `<button type="button" class="${activeTab === id ? "navy" : "mini"}" onclick="Q36.setTab('${id}')">${lbl}</button>`
    ).join("");

    if (activeTab === "phonon" && window.QPHONON) window.QPHONON.renderStudio(body);
    else if (activeTab === "dir600") renderDir600Tab(body);
    else if (activeTab === "universal") renderUniversalTab(body);
    else if (activeTab === "en_c1") renderEnglishC1Tab(body);
    else if (activeTab === "zh_lab") renderChineseTab(body);
    else if (activeTab === "de_lab") renderGermanTab(body);
    else if (activeTab === "fr_lab") renderFrenchTab(body);
    else if (activeTab === "it_lab") renderItalianTab(body);
    else if (activeTab === "ru_lab") renderRussianTab(body);
    else if (activeTab === "extra10") renderExtra10Tab(body);
    else renderVaultTab(body);
  }

  // -------------------- TAB 0: FULL 600 APPS & SITES DIRECTORY (100 × 6) --------------------
  function launchAppFeatureInMadar(lang, cat) {
    if (cat === "video") { if (typeof switchView === "function") switchView("sunElite"); if (window.QSE_LANG) QSE_LANG.setTab("youtube"); return; }
    if (cat === "literature" || (cat === "listening" && lang !== "en")) { if (typeof switchView === "function") switchView("lounge"); return; }
    if (lang === "en") {
      if (cat === "exams" || cat === "reading") { if (typeof switchView === "function") switchView("englishC1"); return; }
      activeTab = "en_c1"; renderSub(); return;
    }
    const map = { zh: "zh_lab", de: "de_lab", fr: "fr_lab", it: "it_lab", ru: "ru_lab" };
    activeTab = map[lang] || "universal";
    renderSub();
    toast("⚡ تم فتح الأداة التفاعلية المقابلة داخل مَدار!", "ok");
  }

  function renderDir600Tab(body) {
    const dir = window.MADAR_600_DIR || {};
    const langMeta = [
      ["all", "🌍 الكل (600)"], ["en", "🇬🇧 الإنجليزية (100)"], ["zh", "🇨🇳 الصينية (100)"],
      ["de", "🇩🇪 الألمانية (100)"], ["fr", "🇫🇷 الفرنسية (100)"], ["it", "🇮🇹 الإيطالية (100)"], ["ru", "🇷🇺 الروسية (100)"]
    ];
    const flags = { en: "🇬🇧", zh: "🇨🇳", de: "🇩🇪", fr: "🇫🇷", it: "🇮🇹", ru: "🇷🇺" };
    const catNames = {
      all: "كل التصنيفات", reading: "📖 قراءة", listening: "🎧 استماع", pronunciation: "🎙️ نطق",
      grammar: "✍️ قواعد", vocab: "📚 معاجم", exams: "🏆 اختبارات", video: "🎬 فيديو",
      speaking: "🗣️ محادثة", literature: "🏛️ أدب", specialized: "⚡ متخصصة"
    };
    const flat = [];
    Object.entries(dir).forEach(([lc, arr]) => {
      (arr || []).forEach((it, idx) => flat.push({ lang: lc, num: idx + 1, name: it[0], cat: it[1], strength: it[2] }));
    });
    const q = (dirSearch || "").trim().toLowerCase();
    const filtered = flat.filter((x) => {
      if (dirLang !== "all" && x.lang !== dirLang) return false;
      if (dirCat !== "all" && x.cat !== dirCat) return false;
      if (q && !(x.name + " " + x.strength).toLowerCase().includes(q)) return false;
      return true;
    });
    body.innerHTML = `
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">🌐 دليل الـ 600 موقع وتطبيق عالمي داخل مَدار (100 لكل لغة × 6 لغات)</h3>
            <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">كل منصة من الـ 600 مربوطة مباشرةً بأداتها التفاعلية الحية داخل منصتك مَدار — ابحث واضغط «⚡ شغّل ميزته»!</p>
          </div>
          <span class="archive-pill">الظاهر الآن: ${filtered.length} / ${flat.length}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          ${langMeta.map(([k, lbl]) => `<button type="button" class="${dirLang === k ? "navy" : "mini"}" onclick="Q36.setDirLang('${k}')">${lbl}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input class="input-field" style="flex:1;min-width:210px;" placeholder="🔍 ابحث باسم أي تطبيق من الـ 600 (LingQ, Pleco, Duden, Kwiziq, OpenRussian...)..." value="${esc(dirSearch)}" oninput="Q36.setDirSearch(this.value)" />
          <select class="input-field" onchange="Q36.setDirCat(this.value)">
            ${Object.entries(catNames).map(([k, v]) => `<option value="${k}" ${dirCat === k ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="dir600-grid">
        ${filtered.slice(0, 120).map((x) => `
          <div class="pro-card dir600-card">
            <div class="dir600-top">
              <span class="dir600-pill">${flags[x.lang] || ""} #${x.num} • ${catNames[x.cat] || x.cat}</span>
            </div>
            <div class="dir600-name">${esc(x.name)}</div>
            <div class="muted dir600-desc">${esc(x.strength)}</div>
            <button type="button" class="navy mini dir600-launch" onclick="Q36.launchAppFeatureInMadar('${x.lang}','${x.cat}')">⚡ شغّل ميزته في مَدار</button>
          </div>
        `).join("")}
      </div>
      ${filtered.length > 120 ? `<div class="muted" style="text-align:center;margin-top:10px;font-size:0.82rem;">تم عرض أول 120 نتيجة — اختر لغة محددة (100 تطبيق) أو استخدم البحث للوصول الفوري لأي تطبيق من الـ 600!</div>` : ""}
    `;
  }

  // -------------------- TAB 9: 10 REMAINING SPECIALIZED TOOLS (S37–S46) --------------------
  function renderExtra10Tab(body) {
    const E = window.MADAR_S46_EXTRA || {};
    const ukHits = (E.ukUsPairs || []).filter(([uk]) => new RegExp("\\b" + uk.split(" ")[0] + "\\b", "i").test(ukUsSample));
    const usHits = (E.ukUsPairs || []).filter(([, us]) => new RegExp("\\b" + us + "\\b", "i").test(ukUsSample));
    const ruTw = (E.ruTypingWords || [])[ruTypeIdx % Math.max(1, (E.ruTypingWords || []).length)];
    const delfP = (E.frDelfB1Prompts || [])[delfPromptIdx % Math.max(1, (E.frDelfB1Prompts || []).length)];

    body.innerHTML = `
      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S37 Phrasal Verb Logic + Synonym Nuance -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🇬🇧 S37 خريطة منطق Phrasal Verbs + فروق المترادفات الدقيقة</h3>
          ${(E.phrasalLogic || []).map((p) => `<div style="padding:7px 9px;border-radius:9px;background:rgba(15,76,58,0.08);margin-bottom:6px;font-size:0.8rem;"><strong>${esc(p.prep)}</strong><div style="direction:ltr;margin-top:2px;">${esc(p.exs.join(" • "))}</div></div>`).join("")}
          <strong style="display:block;margin:8px 0 5px;font-size:0.84rem;">💎 فروق المترادفات (Merriam-Webster C1):</strong>
          ${(E.synonymNuances || []).map((s) => `<div style="padding:7px 9px;border-radius:9px;background:rgba(234,179,8,0.1);margin-bottom:5px;font-size:0.78rem;white-space:pre-wrap;"><strong style="direction:ltr;">${esc(s.group)}</strong> (${esc(s.ar)})\n${esc(s.notes)}</div>`).join("")}
        </div>

        <!-- S38 UK vs US Consistency + Top Arabic-Speaker Pitfalls -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🇬🇧 S38 فحص اتساق اللهجة (UK vs US) + أشهر أخطاء المتحدث العربي</h3>
          <textarea class="input-field" rows="2" style="width:100%;direction:ltr;margin-bottom:6px;" oninput="Q36.setUkUsSample(this.value)">${esc(ukUsSample)}</textarea>
          <div style="padding:8px 10px;border-radius:9px;background:rgba(15,76,58,0.1);font-size:0.8rem;margin-bottom:10px;">
            🇬🇧 كلمات بريطانية: <strong>${ukHits.map((x) => x[0]).join(", ") || "لا يوجد"}</strong> • 🇺🇸 أمريكية: <strong>${usHits.map((x) => x[1]).join(", ") || "لا يوجد"}</strong>
            ${ukHits.length && usHits.length ? `<div style="color:#ef4444;font-weight:800;margin-top:3px;">⚠️ تنبيه خلط اللهجتين! في IELTS/EF SET اختر إما بريطاني 100% أو أمريكي 100%.</div>` : `<div style="color:#10b981;font-weight:800;margin-top:3px;">✅ اتساق إملائي سليم!</div>`}
          </div>
          <div style="max-height:245px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${(E.arabicPitfallsEn || []).map((p) => `<div style="padding:7px 9px;border-radius:9px;background:rgba(239,68,68,0.08);font-size:0.79rem;"><div style="direction:ltr;color:#ef4444;text-decoration:line-through;">${esc(p.wrong)}</div><div style="direction:ltr;color:#10b981;font-weight:800;">✅ ${esc(p.right)}</div><div class="muted">${esc(p.why)}</div></div>`).join("")}
          </div>
        </div>
      </div>

      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S39-S40 Chinese Pinyin Soundboard + Chengyu + Tricky Minimal Sounds -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🇨🇳 S39–S40 لوحة Pinyin الصوتية (4 نغمات) + الأمثال الصينية Chengyu</h3>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${(E.zhPinyinBoard || []).map(([t1, t2, t3, t4, ar]) => `
              <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;font-size:0.8rem;">
                ${[t1, t2, t3, t4].map((py) => `<button type="button" class="mini" onclick="Q36.speak('${esc(py)}','zh-CN')">🔊 ${esc(py)}</button>`).join("")}
                <span class="muted">${esc(ar)}</span>
              </div>
            `).join("")}
          </div>
          <strong style="font-size:0.83rem;">🏛️ أمثال صينية (Chengyu 成语) + الأصوات الصعبة:</strong>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
            ${(E.zhChengyu || []).map((c) => `<button type="button" class="mini" style="text-align:right;padding:7px;" onclick="Q36.speak('${esc(c.hz)}','zh-CN')"><strong>${esc(c.hz)}</strong> <small>(${esc(c.py)})</small><div class="muted" style="font-size:0.73rem;">${esc(c.ar)}</div></button>`).join("")}
          </div>
          ${(E.zhTrickySounds || []).map((s) => `<div style="margin-top:6px;font-size:0.78rem;padding:6px 8px;border-radius:8px;background:rgba(234,179,8,0.1);"><button type="button" class="mini" onclick="Q36.speak('${esc(s.a.split(" ")[0])}','zh-CN')">🔊 ${esc(s.a)}</button> ⇄ <button type="button" class="mini" onclick="Q36.speak('${esc(s.b.split(" ")[0])}','zh-CN')">🔊 ${esc(s.b)}</button> — ${esc(s.tip)}</div>`).join("")}
        </div>

        <!-- S41 German Formal Engineering Emails + Confusable Verbs -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🇩🇪 S41 قوالب الإيميل الألماني الرسمي للهندسة + الأفعال المتشابهة</h3>
          ${(E.deEmailTemplates || []).map((em) => `
            <div style="padding:9px;border-radius:10px;background:rgba(15,76,58,0.08);margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <strong style="font-size:0.82rem;">${esc(em.title)}</strong>
                <button type="button" class="mini navy" onclick="Q36.copyPhrase('${esc(em.text).replace(/'/g, "\\'").replace(/\n/g, "\\n")}')">📋 نسخ القالب</button>
              </div>
              <pre style="margin:0;white-space:pre-wrap;direction:ltr;font-family:inherit;font-size:0.78rem;">${esc(em.text)}</pre>
            </div>
          `).join("")}
          ${(E.deConfusables || []).map(([pair, note]) => `<div style="padding:6px 9px;border-radius:8px;background:rgba(234,179,8,0.1);margin-bottom:5px;font-size:0.79rem;"><strong style="direction:ltr;">${esc(pair)}:</strong> ${esc(note)}</div>`).join("")}
        </div>
      </div>

      <div class="os-grid-2">
        <!-- S42-S44 French Etiquette, PC vs Imp, DELF B1 10-Min Sim + Italian Expressions -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🇫🇷 S42–S43 الإتيكيت الفرنسي + Passé Composé vs Imparfait + محاكي DELF B1</h3>
          ${(E.frEtiquette || []).map(([t, d]) => `<div style="font-size:0.8rem;margin-bottom:5px;"><strong>• ${esc(t)}:</strong> ${esc(d)}</div>`).join("")}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0;">
            ${(E.frPcVsImp || []).map((x) => `<div style="padding:8px;border-radius:9px;background:rgba(15,76,58,0.08);font-size:0.78rem;"><strong>${esc(x.tense)}</strong><div style="direction:ltr;margin:3px 0;font-weight:700;">${esc(x.ex)}</div><div class="muted">${esc(x.rule)}</div></div>`).join("")}
          </div>
          <div style="padding:10px;border-radius:10px;background:rgba(234,179,8,0.12);margin-bottom:10px;font-size:0.81rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>🎤 محاكي التحدث DELF B1 (تحضير 10 دقائق):</strong>
              <strong id="q36DelfClock" style="color:#eab308;">${Math.floor(delfTimerSecs / 60)}:${String(delfTimerSecs % 60).padStart(2, "0")}</strong>
            </div>
            <div style="direction:ltr;margin:6px 0;font-weight:700;">${esc(delfP || "")}</div>
            <div style="display:flex;gap:6px;"><button type="button" class="navy mini" onclick="Q36.toggleDelfTimer()">${delfTimerIv ? "⏹️ إيقاف" : "⏱️ ابدأ مؤقت 10 د"}</button><button type="button" class="mini" onclick="Q36.nextDelfPrompt()">⏭️ موضوع آخر</button></div>
          </div>
          <h4 style="margin:6px 0;">🇮🇹 S44 التعابير الإيطالية الحية + أشهر الأخطاء:</h4>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px;">
            ${(E.itExpressions || []).map(([ex, ar]) => `<button type="button" class="mini" onclick="Q36.speak('${esc(ex)}','it-IT')">🔊 <strong>${esc(ex)}</strong> — ${esc(ar)}</button>`).join("")}
          </div>
          ${(E.itCommonMistakes || []).map(([w, r]) => `<div style="font-size:0.78rem;margin-top:3px;"><span style="color:#ef4444;">${esc(w)}</span> ← <strong style="color:#10b981;">${esc(r)}</strong></div>`).join("")}
        </div>

        <!-- S45-S46 Russian Cyrillic Typing Trainer (ЙЦУКЕН) + Minimal Pairs + Cognates -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🇷🇺 S45–S46 مدرب لوحة المفاتيح الروسية (ЙЦУКЕН) + الأزواج الصوتية + Cognates</h3>
          ${ruTw ? `
            <div style="padding:11px;border-radius:11px;background:rgba(15,76,58,0.1);margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:1.3rem;direction:ltr;">${esc(ruTw.ru)} <span class="muted" style="font-size:0.85rem;">(${esc(ruTw.hint)})</span></strong>
                <button type="button" class="mini" onclick="Q36.speak('${esc(ruTw.ru)}','ru-RU')">🔊</button>
              </div>
              <div class="muted" style="font-size:0.76rem;margin:4px 0;">مفاتيح لوحة Mac الإنجليزية المقابلة: <code style="direction:ltr;">${esc(ruTw.keys)}</code></div>
              <div style="display:flex;gap:6px;margin-top:6px;">
                <input id="q36RuTypeIn" class="input-field" style="flex:1;direction:ltr;" placeholder="اكتب الكلمة بالسيريلية هنا..." onkeydown="if(event.key==='Enter') Q36.checkRuType()" />
                <button type="button" class="navy mini" onclick="Q36.checkRuType()">✓ تحقق</button>
                <button type="button" class="mini" onclick="Q36.nextRuType()">⏭️</button>
              </div>
              ${ruTypeFb ? `<div style="margin-top:6px;font-size:0.82rem;font-weight:700;">${ruTypeFb}</div>` : ""}
            </div>
          ` : ""}
          <strong style="font-size:0.82rem;">🎙️ الأزواج الصوتية الدقيقة (ш vs щ • ы vs и):</strong>
          ${(E.ruMinimalPairs || []).map((p) => `<div style="padding:6px 8px;border-radius:8px;background:rgba(234,179,8,0.1);margin:5px 0;font-size:0.79rem;"><button type="button" class="mini" onclick="Q36.speak('${esc(p.a.split("(")[0])}','ru-RU')">🔊 ${esc(p.a)}</button> ⇄ <button type="button" class="mini" onclick="Q36.speak('${esc(p.b.split("(")[0])}','ru-RU')">🔊 ${esc(p.b)}</button><div class="muted" style="margin-top:2px;">${esc(p.tip)}</div></div>`).join("")}
          <strong style="display:block;margin:8px 0 4px;font-size:0.82rem;">⚡ 12 كلمة روسية تعرفها فعلاً (Cognates):</strong>
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            ${(E.ruCognates || []).map(([ru, ar]) => `<button type="button" class="mini" onclick="Q36.speak('${esc(ru)}','ru-RU')">🔊 ${esc(ru)} (${esc(ar)})</button>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // -------------------- TAB 1: UNIVERSAL S01–S12 --------------------
  function renderUniversalTab(body) {
    const clList = (D().clozeBank || []).filter((c) => clozeLang === "all" || c.lang === clozeLang);
    const curCl = clList[((clozeIdx % Math.max(1, clList.length)) + Math.max(1, clList.length)) % Math.max(1, clList.length)];
    const spList = (D().verbSprint || []).filter((v) => sprintLang === "all" || v.lang === sprintLang);
    const curSp = spList[sprintIdx % Math.max(1, spList.length)];
    const sampleLingq = "Notwithstanding initial operational friction, robust governance and deliberate daily reading mitigate residual risk and foster unprecedented fluency.";

    body.innerHTML = `
      <!-- S01 LingQ + S13 Word Wise Interactive Reader -->
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h3 style="margin:0;">🔵🟡⚪ S01 قارئ LingQ الذكي لتلوين معرفة الكلمات (+ تلميحات Word Wise C1)</h3>
          <span class="archive-pill">اضغط على أي كلمة لتبديل حالتها: 🔵 جديدة ← 🟡 قيد التعلم ← ⚪ متقنة</span>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(15,76,58,0.08);direction:ltr;font-size:1.05rem;line-height:2.1;">
          ${renderLingqInteractiveText("en", sampleLingq)}
        </div>
        <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="mini" onclick="Q36.speak('${esc(sampleLingq)}','en-GB')">🔊 اسمع الفقرة</button>
          <button type="button" class="navy mini" onclick="Q36.saveGoldenSentence('en','${esc(sampleLingq)}','S01/S08 جملة C1 ذهبية')">✨ حفظ كجملة ذهبية (Readwise S08)</button>
        </div>
      </div>

      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S06 Clozemaster + S04 Explain My Answer -->
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <h3 style="margin:0;">⚡ S06 لعبة Clozemaster السياقية (كل اللغات الست)</h3>
            <select class="input-field" style="padding:4px 8px;" onchange="Q36.setClozeLang(this.value)">
              <option value="all" ${clozeLang === "all" ? "selected" : ""}>كل اللغات الـ 6</option>
              <option value="en" ${clozeLang === "en" ? "selected" : ""}>🇬🇧 الإنجليزية</option>
              <option value="zh" ${clozeLang === "zh" ? "selected" : ""}>🇨🇳 الصينية</option>
              <option value="de" ${clozeLang === "de" ? "selected" : ""}>🇩🇪 الألمانية</option>
              <option value="fr" ${clozeLang === "fr" ? "selected" : ""}>🇫🇷 الفرنسية</option>
              <option value="it" ${clozeLang === "it" ? "selected" : ""}>🇮🇹 الإيطالية</option>
              <option value="ru" ${clozeLang === "ru" ? "selected" : ""}>🇷🇺 الروسية</option>
            </select>
          </div>
          ${curCl ? `
            <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.1);font-size:1.02rem;font-weight:800;direction:ltr;margin-bottom:10px;">
              ${curCl.flag} ${esc(curCl.s)}
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
              ${curCl.opts.map((op) => `<button type="button" class="mini" style="padding:9px;font-weight:700;" onclick="Q36.answerCloze('${esc(op).replace(/'/g, "\\'")}')">${esc(op)}</button>`).join("")}
            </div>
            ${clozeFb ? `<div style="margin-top:10px;padding:10px;border-radius:10px;background:rgba(234,179,8,0.14);font-size:0.84rem;">${clozeFb}</div>` : ""}
            <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="navy mini" onclick="Q36.nextCloze()">⏭️ الجملة التالية</button>
              <button type="button" class="mini" onclick="Q36.explainWrongAnswer('${esc(curCl.s).replace(/'/g, "\\'")}','خيار آخر','${esc(curCl.ans).replace(/'/g, "\\'")}','${curCl.lang}')">🤖 S04 اشرح لي بـ Ollama</button>
            </div>
          ` : ""}
        </div>

        <!-- S11 Conjuguemos 60s Verb Sprint -->
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <h3 style="margin:0;">⏱️ S11 سباق تصريف الأفعال بـ 60 ثانية (Conjuguemos)</h3>
            <strong id="q36SprintClock" style="font-size:1.15rem;color:#eab308;">${sprintSecs}s</strong>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            <select class="input-field" style="padding:4px 8px;" onchange="Q36.setSprintLang(this.value)">
              <option value="all" ${sprintLang === "all" ? "selected" : ""}>كل اللغات</option>
              <option value="de" ${sprintLang === "de" ? "selected" : ""}>🇩🇪 ألماني</option>
              <option value="fr" ${sprintLang === "fr" ? "selected" : ""}>🇫🇷 فرنسي</option>
              <option value="it" ${sprintLang === "it" ? "selected" : ""}>🇮🇹 إيطالي</option>
              <option value="ru" ${sprintLang === "ru" ? "selected" : ""}>🇷🇺 روسي</option>
              <option value="en" ${sprintLang === "en" ? "selected" : ""}>🇬🇧 إنجليزي C1</option>
            </select>
            <button type="button" class="navy mini" onclick="Q36.startVerbSprint()">${sprintRunning ? "🔄 إعادة السباق" : "🚀 ابدأ سباق 60 ثانية"}</button>
            <span class="archive-pill">النقاط: ${sprintScore} • السلسلة: ${sprintStreak}🔥</span>
          </div>
          ${curSp ? `
            <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.1);font-size:1rem;font-weight:800;direction:ltr;margin-bottom:8px;">
              ${curSp.flag} ${esc(curSp.prompt)}
            </div>
            <div style="display:flex;gap:6px;">
              <input id="q36SprintIn" class="input-field" style="flex:1;direction:ltr;" placeholder="اكتب التصريف واضغط Enter..." onkeydown="if(event.key==='Enter') Q36.submitVerbSprint()" />
              <button type="button" class="navy mini" onclick="Q36.submitVerbSprint()">✓ تحقق</button>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S07 LangCorrect + HiNative Journal -->
        <div class="pro-card">
          <h3 style="margin-top:0;">✍️ S07 يومياتي بـ 3 أسطر + فحص «هل صياغتي طبيعية؟» (Ollama AI)</h3>
          <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
            <select id="q36JournalLang" class="input-field">
              <option value="en">🇬🇧 الإنجليزية C1</option>
              <option value="de">🇩🇪 الألمانية</option>
              <option value="zh">🇨🇳 الصينية</option>
              <option value="fr">🇫🇷 الفرنسية</option>
              <option value="it">🇮🇹 الإيطالية</option>
              <option value="ru">🇷🇺 الروسية</option>
            </select>
            <button type="button" class="navy mini" onclick="Q36.checkJournalNatural()" ${aiBusy ? "disabled" : ""}>${aiBusy ? "⏳ جاري التقييم بـ Ollama..." : "🤖 صحّح يومياتي بأسلوب أهل اللغة"}</button>
          </div>
          <textarea id="q36JournalText" class="input-field" rows="3" style="width:100%;" placeholder="اكتب 2–3 أسطر بأي لغة من اللغات الست لتقارنها بالصياغة الطبيعية لأهل اللغة..."></textarea>
          ${aiJournalResult ? `<div style="margin-top:10px;padding:10px;border-radius:10px;background:rgba(16,185,129,0.1);white-space:pre-wrap;font-size:0.84rem;line-height:1.7;">${esc(aiJournalResult)}</div>` : ""}
        </div>

        <!-- S10 Newsela Adaptive Difficulty Switcher -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🎚️ S10 مبدّل صعوبة المقالات الذكي (Newsela • B1 ⇄ B2 ⇄ C1/C2)</h3>
          <textarea id="q36NewselaIn" class="input-field" rows="3" style="width:100%;direction:ltr;margin-bottom:8px;" placeholder="Paste any English/target paragraph here to simplify to B1 or upgrade to C1/C2..."></textarea>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mini" onclick="Q36.runNewselaRewrite('B1')" ${aiBusy ? "disabled" : ""}>🟢 بسّط إلى B1</button>
            <button type="button" class="mini" onclick="Q36.runNewselaRewrite('B2')" ${aiBusy ? "disabled" : ""}>🟡 حوّل إلى B2</button>
            <button type="button" class="navy mini" onclick="Q36.runNewselaRewrite('C1/C2 Executive')" ${aiBusy ? "disabled" : ""}>🔥 ارفع إلى C1/C2 التنفيذي</button>
          </div>
          ${newselaResult ? `<div style="margin-top:10px;padding:10px;border-radius:10px;background:rgba(15,76,58,0.1);white-space:pre-wrap;font-size:0.84rem;line-height:1.7;direction:ltr;">${esc(newselaResult)}</div>` : ""}
        </div>
      </div>

      <!-- S12 Speechling Live Waveform + Toastmasters Filler-Word & WPM Counter -->
      <div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <h3 style="margin:0;">🎙️ S12 موجة الصوت الحية (Speechling) + عدّاد كلمات الحشو و WPM (Toastmasters)</h3>
            <div class="muted" style="font-size:0.78rem;">يرسم موجة صوتك لحظياً ويكشف كلمات الحشو (um/uh/like/actually) وسرعة كلامك (WPM) لتتحدث كمدير تنفيذي!</div>
          </div>
          <button type="button" class="navy" onclick="Q36.toggleFillerMic()">${fillerRunning ? "⏹️ إيقاف وتحليل النطق" : "🎙️ ابدأ التحدث والتحليل الحي"}</button>
        </div>
        <canvas id="q36WaveCanvas" width="760" height="72" style="width:100%;height:72px;border-radius:10px;background:#091815;border:1px solid rgba(16,185,129,0.35);margin-bottom:8px;"></canvas>
        <div id="q36FillerLiveTxt" style="font-size:0.84rem;direction:ltr;min-height:22px;opacity:0.85;margin-bottom:8px;">${esc(fillerTranscript)}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <input id="q36FillerManual" class="input-field" style="flex:1;direction:ltr;" placeholder="أو الصق نص حديثك هنا لتحليل كلمات الحشو وسرعة الكلام..." />
          <button type="button" class="mini" onclick="Q36.analyzeFillersManual()">🔬 تحليل الحشو و WPM</button>
        </div>
        ${fillerStats ? `
          <div class="os-grid-3" style="margin-top:10px;">
            <div class="os-stat-box"><span>⚡ سرعة الكلام (WPM)</span><strong>${fillerStats.wpm} كلمة/د</strong></div>
            <div class="os-stat-box"><span>🚫 كلمات الحشو (Fillers)</span><strong style="color:${fillerStats.fillers === 0 ? "#10b981" : "#f59e0b"};">${fillerStats.fillers} ${fillerStats.fillerList.length ? "(" + esc(fillerStats.fillerList.slice(0, 4).join(", ")) + ")" : "✅ صفر!"}</strong></div>
            <div class="os-stat-box"><span>🎯 التقييم التنفيذي</span><strong>${esc(fillerStats.pace)}</strong></div>
          </div>
        ` : ""}
      </div>
    `;
  }

  // -------------------- TAB 2: ENGLISH C1 S13–S20 --------------------
  function renderEnglishC1Tab(body) {
    const caeList = D().caeTransformations || [];
    const curCae = caeList[((caeIdx % Math.max(1, caeList.length)) + Math.max(1, caeList.length)) % Math.max(1, caeList.length)];
    const combList = D().sentenceCombining || [];
    const curComb = combList[((combIdx % Math.max(1, combList.length)) + Math.max(1, combList.length)) % Math.max(1, combList.length)];
    const upg = analyzeUpgraderAndReadability(upgraderInput);
    const pb = D().manchesterPhrasebank || {};

    body.innerHTML = `
      <!-- S14 University of Manchester Academic Phrasebank -->
      <div class="pro-card" style="margin-bottom:12px;">
        <h3 style="margin-top:0;">🏛️ S14 بنك صيغ جامعة مانشستر الأكاديمية (Manchester Academic Phrasebank)</h3>
        <p class="muted" style="font-size:0.8rem;margin:0 0 10px;">اضغط على أي صيغة C1 لنسخها فوراً وإدراجها في مقالاتك وتقاريرك التنفيذية!</p>
        <div class="os-grid-2">
          ${Object.entries(pb).map(([cat, arr]) => `
            <div style="padding:10px;border-radius:12px;background:rgba(15,76,58,0.08);border:1px solid rgba(234,179,8,0.22);">
              <strong style="font-size:0.84rem;color:#eab308;">${esc(cat)}</strong>
              <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;">
                ${arr.map((p) => `<button type="button" class="mini" style="text-align:left;direction:ltr;white-space:normal;line-height:1.4;" onclick="Q36.copyPhrase('${esc(p).replace(/'/g, "\\'")}')">📋 ${esc(p)}</button>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S15 Flo-Joe Cambridge CAE Key Word Transformation -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🏆 S15 مختبر Flo-Joe CAE (تحويل الجمل واشتقاق الكلمات — سرّ C1!)</h3>
          ${curCae ? `
            <span class="archive-pill">${curCae.kind === "KWT" ? "Key Word Transformation" : "Word Formation"} • ${(caeIdx % caeList.length) + 1}/${caeList.length}</span>
            <div style="padding:11px;border-radius:10px;background:rgba(15,76,58,0.1);direction:ltr;margin:8px 0;font-weight:700;">${esc(curCae.prompt)}</div>
            <div style="margin-bottom:8px;direction:ltr;"><strong>KEYWORD:</strong> <span class="archive-pill" style="background:rgba(234,179,8,0.22);font-weight:900;">${esc(curCae.keyword)}</span></div>
            <div style="direction:ltr;font-size:0.9rem;margin-bottom:8px;">${esc(curCae.template)}</div>
            <div style="display:flex;gap:6px;">
              <input id="q36CaeIn" class="input-field" style="flex:1;direction:ltr;" placeholder="اكتب الإجابة الدقيقة بـ 2–5 كلمات..." onkeydown="if(event.key==='Enter') Q36.checkCae()" />
              <button type="button" class="navy mini" onclick="Q36.checkCae()">✓ فحص</button>
              <button type="button" class="mini" onclick="Q36.nextCae()">⏭️</button>
            </div>
            ${caeFb ? `<div style="margin-top:8px;padding:9px;border-radius:10px;background:rgba(234,179,8,0.15);font-size:0.83rem;">${caeFb}</div>` : ""}
          ` : ""}
        </div>

        <!-- S16 Power Thesaurus B1->C1 Upgrader + S19 Hemingway Readability -->
        <div class="pro-card">
          <h3 style="margin-top:0;">⚡ S16 مُرقّي كلمات B1 → C1 + مقياس وضوح Hemingway</h3>
          <textarea id="q36UpgIn" class="input-field" rows="3" style="width:100%;direction:ltr;margin-bottom:8px;" oninput="Q36.updateUpgrader(this.value)">${esc(upgraderInput)}</textarea>
          <div class="os-grid-3" style="margin-bottom:8px;">
            <div class="os-stat-box"><span>متوسط طول الجملة</span><strong>${upg.avgLen} كلمة</strong></div>
            <div class="os-stat-box"><span>جمل طويلة (&gt;26)</span><strong>${upg.longSents}</strong></div>
            <div class="os-stat-box"><span>مبني للمجهول</span><strong>${upg.passiveHits}</strong></div>
          </div>
          ${upg.found.length ? `
            <div style="font-size:0.82rem;display:flex;flex-direction:column;gap:5px;">
              <strong>🚀 ترقيات C1 المكتشفة فوراً في نصك:</strong>
              ${upg.found.map((u) => `<div style="padding:6px 9px;border-radius:8px;background:rgba(16,185,129,0.12);"><strong style="color:#ef4444;text-decoration:line-through;">${esc(u.b1)}</strong> ← <strong style="color:#10b981;">${esc(u.c1.join(" / "))}</strong> <span class="muted">(${esc(u.ar)})</span></div>`).join("")}
            </div>
          ` : `<div class="muted" style="font-size:0.82rem;">✅ ممتاز! لا توجد كلمات B1 مستهلكة ضعيفة في نصك!</div>`}
        </div>
      </div>

      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S17 Ozdic / Longman Collocations -->
        <div class="pro-card">
          <h3 style="margin-top:0;">📚 S17 باحث المتلازمات اللفظية (Ozdic / Longman Collocations)</h3>
          <div style="max-height:270px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;">
            ${(D().collocations || []).map((c) => `
              <div style="padding:8px 10px;border-radius:10px;background:rgba(15,76,58,0.08);">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="direction:ltr;">${esc(c.word)} <span class="muted">(${esc(c.ar)})</span></strong>
                  <button type="button" class="mini" onclick="Q36.addToSrs('Collocations: ${esc(c.word)}','${esc(c.combos.join(" • "))}')">+ SRS</button>
                </div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;direction:ltr;">
                  ${c.combos.map((cb) => `<span class="archive-pill" style="cursor:pointer;" onclick="Q36.speak('${esc(cb)}','en-GB')">🔊 ${esc(cb)}</span>`).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- S19 Quill Sentence Combining + S20 Etymonline Roots -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🧩 S19 مختبر دمج الجمل (Quill.org) + S20 جذور Etymonline</h3>
          ${curComb ? `
            <div style="padding:10px;border-radius:10px;background:rgba(15,76,58,0.08);margin-bottom:10px;">
              <div style="font-size:0.8rem;color:#eab308;font-weight:700;">ادمج هذه الجمل البسيطة في جملة C1 واحدة: (${esc(curComb.hint)})</div>
              <ul style="margin:6px 0;direction:ltr;font-size:0.86rem;">${curComb.parts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="navy mini" onclick="Q36.toggleCombAns()">${combShow ? "إخفاء النموذج" : "👁️ عرض صياغة C1 المثالية"}</button>
                <button type="button" class="mini" onclick="Q36.nextComb()">⏭️ تحدٍّ آخر</button>
              </div>
              ${combShow ? `<div style="margin-top:8px;padding:8px;border-radius:8px;background:rgba(16,185,129,0.14);direction:ltr;font-weight:700;">✅ ${esc(curComb.target)}</div>` : ""}
            </div>
          ` : ""}
          <div style="max-height:175px;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            ${(D().etymologyRoots || []).map((r) => `
              <div style="padding:7px 9px;border-radius:9px;background:rgba(234,179,8,0.1);font-size:0.78rem;">
                <strong>${esc(r.root)}</strong> <span class="muted">(${esc(r.origin)})</span>
                <div style="direction:ltr;margin-top:3px;">${esc(r.words.join(" • "))}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- S18 IELTS Advantage Band 8.5–9.0 Side-by-Side Models -->
      <div class="pro-card">
        <h3 style="margin-top:0;">🏅 S18 نماذج مقالات Band 8.5–9.0 مفككة للمقارنة (IELTS Advantage + Kindle Word Wise)</h3>
        <div class="os-grid-2">
          ${(D().band9Models || []).map((m) => `
            <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.08);border:1px solid rgba(234,179,8,0.28);">
              <strong style="direction:ltr;display:block;margin-bottom:6px;color:#eab308;">${esc(m.title)}</strong>
              <div style="direction:ltr;font-size:0.84rem;line-height:1.95;white-space:pre-wrap;">${applyWordWiseHtml(m.essay)}</div>
              <div style="margin-top:8px;display:flex;gap:5px;flex-wrap:wrap;">
                ${m.highlights.map((h) => `<span class="archive-pill">⭐ ${esc(h)}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // -------------------- TAB 3: CHINESE S21–S24 --------------------
  function renderChineseTab(body) {
    const an = renderZhHskAnalysis(zhAnalyzerText);
    body.innerHTML = `
      <!-- S21 & S23 Du Chinese 4-Tone Colorizer + Purple Culture HSK Analyzer -->
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h3 style="margin:0;">🎨 S21 & S23 تلوين النغمات الأربع (Du Chinese) + محلل مستوى HSK (Purple Culture)</h3>
          <button type="button" class="navy mini" onclick="Q36.toggleZhPinyin()">${zhShowPinyin ? "🙈 إخفاء Pinyin (تحدي القراءة)" : "👁️ إظهار Pinyin"}</button>
        </div>
        <div style="font-size:0.78rem;margin-bottom:8px;display:flex;gap:10px;flex-wrap:wrap;">
          <span style="color:#ef4444;font-weight:800;">● النغمة 1 (ثابتة عالية ā)</span>
          <span style="color:#10b981;font-weight:800;">● النغمة 2 (صاعدة á)</span>
          <span style="color:#3b82f6;font-weight:800;">● النغمة 3 (هابطة-صاعدة ǎ)</span>
          <span style="color:#a855f7;font-weight:800;">● النغمة 4 (هابطة حادة à)</span>
        </div>
        <textarea class="input-field" rows="2" style="width:100%;margin-bottom:10px;" oninput="Q36.setZhAnalyzer(this.value)">${esc(zhAnalyzerText)}</textarea>
        <div style="padding:14px;border-radius:12px;background:rgba(15,76,58,0.08);line-height:2.6;">${an.html}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:0.8rem;">
          <span class="archive-pill">HSK1: ${an.counts[1] || 0}</span>
          <span class="archive-pill">HSK2: ${an.counts[2] || 0}</span>
          <span class="archive-pill">HSK3: ${an.counts[3] || 0}</span>
          <span class="archive-pill">HSK4: ${an.counts[4] || 0}</span>
          <span class="archive-pill">HSK5: ${an.counts[5] || 0}</span>
          <button type="button" class="mini" onclick="Q36.speak('${esc(zhAnalyzerText).replace(/'/g, "\\'")}','zh-CN')">🔊 اسمع النص كاملاً</button>
        </div>
      </div>

      <!-- S22 Sinosplice 20 Tone Pairs + Tone Sandhi -->
      <div class="pro-card" style="margin-bottom:12px;">
        <h3 style="margin-top:0;">🎵 S22 مختبر أزواج النغمات الـ 20 + تغيّر النغمات (Tone Sandhi)</h3>
        <p class="muted" style="font-size:0.8rem;margin:0 0 10px;">اضغط على أي زوج لسماعه بصوت صيني نقي وتقليد مسار النغمة فوراً — السر الذهبي لإتقان النطق الصيني!</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:8px;">
          ${(D().zhTonePairs || []).map((t) => `
            <button type="button" class="mini" style="padding:10px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:3px;" onclick="Q36.speak('${esc(t.hz)}','zh-CN')">
              <span style="font-size:0.7rem;color:#eab308;font-weight:800;">${esc(t.pair)}</span>
              <strong style="font-size:1.3rem;">${esc(t.hz)}</strong>
              <span style="font-size:0.78rem;direction:ltr;">${esc(t.py)}</span>
              <span class="muted" style="font-size:0.72rem;">${esc(t.ar)}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <!-- S24 Outlier Scientific Anatomy + Measure Words -->
      <div class="os-grid-2">
        <div class="pro-card">
          <h3 style="margin-top:0;">🔬 S24 التشريح العلمي للرموز الصينية (Outlier + Look-Alikes)</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${(D().zhAnatomy || []).map((a) => `
              <div style="padding:9px 11px;border-radius:10px;background:rgba(15,76,58,0.08);">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:1.25rem;">${esc(a.ch)} <span style="font-size:0.85rem;">(${esc(a.py)} • ${esc(a.ar)})</span></strong>
                  <button type="button" class="mini" onclick="Q36.speak('${esc(a.ch[0])}','zh-CN')">🔊</button>
                </div>
                <div style="font-size:0.8rem;margin-top:4px;">🧩 الدلالي: <strong>${esc(a.sem)}</strong> • 🎵 الصوتي/المنطق: ${esc(a.phon)}</div>
                <div style="font-size:0.76rem;color:#eab308;margin-top:2px;">⚠️ ${esc(a.warn)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3 style="margin-top:0;">📏 دليل كلمات القياس الصينية (Measure Words 量词)</h3>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${(D().zhMeasureWords || []).map(([mw, use, ex]) => `
              <div style="padding:8px 10px;border-radius:10px;background:rgba(234,179,8,0.1);font-size:0.82rem;">
                <strong style="font-size:0.95rem;">${esc(mw)}</strong> — ${esc(use)}
                <div class="muted" style="margin-top:2px;">مثال: ${esc(ex)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // -------------------- TAB 4: GERMAN S25–S28 --------------------
  function renderGermanTab(body) {
    const gList = D().deGenderWords || [];
    const curG = gList[((genderIdx % Math.max(1, gList.length)) + Math.max(1, gList.length)) % Math.max(1, gList.length)];
    const splitParts = splitGermanCompound(deSplitInput);

    body.innerHTML = `
      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S25 Duden der/die/das Colorizer & Race -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🎨 S25 سباق أدوات التعريف الألمانية (Duden: der أزرق • die أحمر • das أخضر)</h3>
          ${curG ? `
            <div style="text-align:center;padding:18px;border-radius:14px;background:rgba(15,76,58,0.08);margin:10px 0;">
              <div style="font-size:1.5rem;font-weight:900;direction:ltr;">___ ${esc(curG.w)}</div>
              <div class="muted" style="font-size:0.88rem;margin-top:4px;">(${esc(curG.ar)})</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
              <button type="button" class="mini" style="background:rgba(59,130,246,0.18);border-color:#3b82f6;font-weight:900;" onclick="Q36.pickDeGender('der')">🔵 der (مذكر)</button>
              <button type="button" class="mini" style="background:rgba(239,68,68,0.18);border-color:#ef4444;font-weight:900;" onclick="Q36.pickDeGender('die')">🔴 die (مؤنث)</button>
              <button type="button" class="mini" style="background:rgba(16,185,129,0.18);border-color:#10b981;font-weight:900;" onclick="Q36.pickDeGender('das')">🟢 das (محايد)</button>
            </div>
            ${genderFb ? `<div style="margin-top:10px;padding:9px;border-radius:10px;background:rgba(234,179,8,0.15);font-size:0.84rem;">${genderFb}</div>` : ""}
            <button type="button" class="navy mini" style="margin-top:8px;" onclick="Q36.nextDeGender()">⏭️ الكلمة التالية</button>
          ` : ""}
        </div>

        <!-- S26 Wiktionary Komposita Word Splitter -->
        <div class="pro-card">
          <h3 style="margin-top:0;">✂️ S26 مُفكّك الكلمات الألمانية الطويلة (Komposita Splitter)</h3>
          <p class="muted" style="font-size:0.8rem;margin:0 0 8px;">اكتب أي كلمة ألمانية مركّبة طويلة وسيفككها لك تلقائياً إلى جذورها ومعانيها!</p>
          <input class="input-field" style="width:100%;direction:ltr;margin-bottom:8px;" value="${esc(deSplitInput)}" oninput="Q36.setDeSplit(this.value)" />
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
            ${["Informationssicherheitsrichtlinie", "Stromnetzwerk", "Datenschutz", "Notfallmanagement", "Krankenhaus", "Hauptbahnhof"].map((ex) =>
              `<button type="button" class="mini" onclick="Q36.setDeSplit('${ex}')">${ex}</button>`
            ).join("")}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:12px;border-radius:12px;background:rgba(15,76,58,0.1);">
            ${splitParts.map((p) => `<div style="padding:7px 11px;border-radius:10px;background:rgba(234,179,8,0.18);text-align:center;"><strong style="direction:ltr;display:block;">${esc(p.part)}</strong><small>${esc(p.ar)}</small></div>`).join(" <span>+</span> ")}
          </div>
        </div>
      </div>

      <div class="os-grid-2">
        <!-- S27 Verbformen 4-Cases + Prefixes -->
        <div class="pro-card">
          <h3 style="margin-top:0;">📐 S27 الحالات الإعرابية الـ 4 (Kasus) + خريطة البادئات</h3>
          <table style="width:100%;font-size:0.8rem;border-collapse:collapse;margin-bottom:10px;direction:ltr;">
            <tr style="background:rgba(15,76,58,0.18);"><th>Kasus</th><th>🔵 der</th><th>🔴 die</th><th>🟢 das</th><th>Plural</th></tr>
            <tr><td><strong>Nominativ (فاعل)</strong></td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
            <tr><td><strong>Akkusativ (مفعول)</strong></td><td style="color:#eab308;font-weight:900;">den / einen</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
            <tr><td><strong>Dativ (غير مباشر)</strong></td><td>dem / einem</td><td>der / einer</td><td>dem / einem</td><td>den (+n)</td></tr>
            <tr><td><strong>Genitiv (إضافة)</strong></td><td>des (+s)</td><td>der</td><td>des (+s)</td><td>der</td></tr>
          </table>
          ${(D().dePrefixes || []).map(([pr, desc, ex]) => `<div style="font-size:0.8rem;padding:5px 0;border-bottom:1px dashed rgba(148,163,184,0.2);"><strong>${esc(pr)}</strong> — ${esc(desc)} <span class="muted" style="direction:ltr;">(${esc(ex)})</span></div>`).join("")}
        </div>

        <!-- S28 heise / BSI Cyber-German Bridge -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🛡️ S28 جسر الأمن السيبراني والهندسة الألمانية (heise / BSI IT-Grundschutz)</h3>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${(D().deBsiCyber || []).map(([de, ar, tag]) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:9px;background:rgba(15,76,58,0.08);font-size:0.82rem;gap:6px;">
                <div><strong style="direction:ltr;">${esc(de)}</strong> — ${esc(ar)} <span class="archive-pill">${esc(tag)}</span></div>
                <div style="display:flex;gap:4px;">
                  <button type="button" class="mini" onclick="Q36.speak('${esc(de).replace(/'/g, "\\'")}','de-DE')">🔊</button>
                  <button type="button" class="mini navy" onclick="Q36.addToSrs('${esc(de).replace(/'/g, "\\'")}','${esc(ar)} (${esc(tag)})')">+ SRS</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // -------------------- TAB 5: FRENCH S29–S32 --------------------
  function renderFrenchTab(body) {
    const dicList = D().frDictee || [];
    const curD = dicList[((dicteeIdx % Math.max(1, dicList.length)) + Math.max(1, dicList.length)) % Math.max(1, dicList.length)];
    body.innerHTML = `
      <div class="os-grid-2" style="margin-bottom:12px;">
        <!-- S29 La Dictée -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🎧 S29 مختبر الإملاء الفرنسي (La Dictée — كشف الحروف الصامتة والـ Accents)</h3>
          ${curD ? `
            <span class="archive-pill">المستوى ${esc(curD.lvl)}</span>
            <p class="muted" style="font-size:0.82rem;margin:6px 0;">المعنى: <strong>${esc(curD.ar)}</strong></p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="navy mini" onclick="Q36.speak('${esc(curD.fr).replace(/'/g, "\\'")}','fr-FR')">🔊 اسمع جملة الإملاء</button>
              <button type="button" class="mini" onclick="Q36.nextDictee()">⏭️ جملة أخرى</button>
            </div>
            <textarea id="q36DicteeIn" class="input-field" rows="2" style="width:100%;direction:ltr;margin-bottom:8px;" placeholder="اكتب ما سمعته بالفرنسية مع علامات التشكيل (é, è, ê, ç)..."></textarea>
            <button type="button" class="navy mini" onclick="Q36.checkDictee()">✓ صحّح إملائي</button>
            ${dicteeFb ? `<div style="margin-top:8px;padding:9px;border-radius:10px;background:rgba(234,179,8,0.14);font-size:0.83rem;">${dicteeFb}</div>` : ""}
          ` : ""}
        </div>

        <!-- S31 Minimal Pairs + Slow vs Parisian Street -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🎙️ S31 الأزواج الصوتية الفرنسية (u vs ou) + الرسمي vs الشارع الباريسي</h3>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${(D().frMinimalPairs || []).map((mp) => `
              <div style="padding:8px 10px;border-radius:10px;background:rgba(15,76,58,0.08);font-size:0.82rem;">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  <button type="button" class="mini navy" onclick="Q36.speak('${esc(mp.a).replace(/'/g, "\\'")}','fr-FR')">🔊 ${esc(mp.a)}</button>
                  <span>⇄</span>
                  <button type="button" class="mini" onclick="Q36.speak('${esc(mp.b).replace(/'/g, "\\'")}','fr-FR')">🔊 ${esc(mp.b)}</button>
                </div>
                <div class="muted" style="font-size:0.77rem;margin-top:4px;">${esc(mp.note)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="os-grid-2">
        <!-- S30 Bescherelle Conjugator -->
        <div class="pro-card">
          <h3 style="margin-top:0;">📖 S30 جداول تصريف Bescherelle لأهم الأفعال الشاذة</h3>
          <div style="display:flex;flex-direction:column;gap:7px;max-height:280px;overflow-y:auto;">
            ${(D().frBescherelle || []).map((v) => `
              <div style="padding:8px 10px;border-radius:10px;background:rgba(15,76,58,0.08);font-size:0.8rem;">
                <strong>${esc(v.v)}</strong>
                <div style="direction:ltr;margin-top:3px;"><strong>Présent:</strong> ${esc(v.pres)}</div>
                <div style="direction:ltr;color:#eab308;"><strong>PC:</strong> ${esc(v.pc)} • <strong>Imp:</strong> ${esc(v.imp)} • <strong>Fut:</strong> ${esc(v.fut)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- S32 Michel Thomas EN <-> FR Cognates Bridge -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🌉 S32 جسر الإنجليزية ↔ الفرنسية (اكسب 500 كلمة فرنسية في 3 دقائق!)</h3>
          ${(D().frCognates || []).map(([rule, words]) => `
            <div style="padding:8px 10px;border-radius:10px;background:rgba(234,179,8,0.1);margin-bottom:7px;font-size:0.82rem;">
              <strong>${esc(rule)}</strong>
              <div style="direction:ltr;margin-top:3px;">${esc(words)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // -------------------- TAB 6: ITALIAN S33–S34 --------------------
  function renderItalianTab(body) {
    body.innerHTML = `
      <div class="os-grid-2">
        <!-- S33 Italy Made Easy Doppie + Stress Shift -->
        <div class="pro-card">
          <h3 style="margin-top:0;">🎵 S33 مختبر الحروف المضاعفة الإيطالية (Doppie) وتغيّر النبر</h3>
          <p class="muted" style="font-size:0.8rem;margin:0 0 10px;">اسمع الفرق الدقيق بين الحرف المفرد والمشدّد (casa vs cassa) — مفتاح النطق الإيطالي الصافي!</p>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${(D().itDoppie || []).map((d) => `
              <div style="padding:9px 11px;border-radius:10px;background:rgba(15,76,58,0.08);font-size:0.82rem;">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  <button type="button" class="mini" onclick="Q36.speak('${esc(d.single)}','it-IT')">🔊 ${esc(d.single)} (${esc(d.sAr)})</button>
                  <span>⇄</span>
                  <button type="button" class="mini navy" onclick="Q36.speak('${esc(d.dbl)}','it-IT')">🔊 ${esc(d.dbl)} (${esc(d.dAr)})</button>
                </div>
                <div class="muted" style="font-size:0.76rem;margin-top:4px;">💡 ${esc(d.tip)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- S34 Preposizioni Articolate + Verb Preps -->
        <div class="pro-card">
          <h3 style="margin-top:0;">📐 S34 مصفوفة حروف الجر المركبة (Preposizioni Articolate) + أفعالها</h3>
          <table style="width:100%;font-size:0.78rem;border-collapse:collapse;margin-bottom:12px;direction:ltr;text-align:center;">
            <tr style="background:rgba(15,76,58,0.18);"><th>Prep</th><th>il</th><th>lo</th><th>la</th><th>l'</th><th>i</th><th>gli</th><th>le</th></tr>
            <tr><td><strong>di</strong></td><td>del</td><td>dello</td><td>della</td><td>dell'</td><td>dei</td><td>degli</td><td>delle</td></tr>
            <tr><td><strong>a</strong></td><td>al</td><td>allo</td><td>alla</td><td>all'</td><td>ai</td><td>agli</td><td>alle</td></tr>
            <tr><td><strong>da</strong></td><td>dal</td><td>dallo</td><td>dalla</td><td>dall'</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
            <tr><td><strong>in</strong></td><td>nel</td><td>nello</td><td>nella</td><td>nell'</td><td>nei</td><td>negli</td><td>nelle</td></tr>
            <tr><td><strong>su</strong></td><td>sul</td><td>sullo</td><td>sulla</td><td>sull'</td><td>sui</td><td>sugli</td><td>sulle</td></tr>
          </table>
          <strong style="font-size:0.84rem;">🔗 حرف الجر الإلزامي مع أهم الأفعال الإيطالية (Sabatini Coletti):</strong>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;">
            ${(D().itVerbPreps || []).map(([vp, ar, ex]) => `
              <div style="padding:7px 9px;border-radius:9px;background:rgba(234,179,8,0.1);font-size:0.8rem;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <div><strong style="direction:ltr;">${esc(vp)}</strong> (${esc(ar)}) — <span style="direction:ltr;">${esc(ex)}</span></div>
                <button type="button" class="mini" onclick="Q36.speak('${esc(ex).replace(/'/g, "\\'")}','it-IT')">🔊</button>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // -------------------- TAB 7: RUSSIAN S35–S36 --------------------
  function renderRussianTab(body) {
    const stressed = applyRussianStress(ruStressInput);
    body.innerHTML = `
      <!-- S35 OpenRussian Auto-Stress + 6 Cases One-Screen Matrix -->
      <div class="pro-card" style="margin-bottom:12px;">
        <h3 style="margin-top:0;">🎯 S35 مُضيف علامات النبر الروسي التلقائي (Ударение — OpenRussian / Russiangram)</h3>
        <textarea class="input-field" rows="2" style="width:100%;direction:ltr;margin-bottom:8px;" oninput="Q36.setRuStress(this.value)">${esc(ruStressInput)}</textarea>
        <div style="padding:12px;border-radius:12px;background:rgba(15,76,58,0.1);direction:ltr;font-size:1.08rem;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span>${esc(stressed)}</span>
          <button type="button" class="navy mini" onclick="Q36.speak('${esc(ruStressInput).replace(/'/g, "\\'")}','ru-RU')">🔊 اسمع بالنبر الصحيح</button>
        </div>
      </div>

      <div class="pro-card" style="margin-bottom:12px;">
        <h3 style="margin-top:0;">📐 لوحة الحالات الإعرابية الروسية الـ 6 في شاشة واحدة (Падежи)</h3>
        <div class="os-grid-3">
          ${(D().ruSixCases || []).map((c) => `
            <div style="padding:10px;border-radius:11px;background:rgba(15,76,58,0.08);border-inline-start:3px solid #eab308;font-size:0.8rem;">
              <strong>${esc(c.name)}</strong>
              <div style="color:#eab308;direction:ltr;margin:3px 0;">${esc(c.q)}</div>
              <div>${esc(c.use)}</div>
              <div style="direction:ltr;font-weight:700;margin-top:4px;">${esc(c.ex)}</div>
              <div class="muted" style="font-size:0.74rem;">النهايات: ${esc(c.end)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- S36 Verb Pairs + Motion Verbs + False-Friend Cyrillic Letters -->
      <div class="os-grid-2">
        <div class="pro-card">
          <h3 style="margin-top:0;">🔄 S36 أزواج الأفعال الروسية (НСВ ↔ СВ) + أفعال الحركة</h3>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${(D().ruVerbPairs || []).map(([imp, perf, ar]) => `
              <div style="padding:8px 10px;border-radius:9px;background:rgba(15,76,58,0.08);font-size:0.82rem;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <div><strong style="direction:ltr;">${esc(imp)} ⇄ ${esc(perf)}</strong> — ${esc(ar)}</div>
                <button type="button" class="mini" onclick="Q36.speak('${esc(imp.split(" ")[0])}, ${esc(perf.split(" ")[0])}','ru-RU')">🔊</button>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3 style="margin-top:0;">⚠️ درع الحروف السيريلية المخادعة (False-Friend Cyrillic Letters)</h3>
          <p class="muted" style="font-size:0.8rem;margin:0 0 8px;">حروف تبدو كالإنجليزية تماماً لكن نطقها مختلف كلياً:</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
            ${(D().ruFalseLetters || []).map(([lettr, sound, ex]) => `
              <div style="padding:9px;border-radius:10px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.28);font-size:0.82rem;">
                <strong style="font-size:1.15rem;color:#ef4444;">${esc(lettr)}</strong> → <strong>${esc(sound)}</strong>
                <div class="muted" style="margin-top:3px;direction:ltr;">${esc(ex)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // -------------------- TAB 8: S02 FSRS + S08 GOLDEN SENTENCES + S09 MISTAKE NOTEBOOK --------------------
  function renderVaultTab(body) {
    const fsrsCount = Object.keys(st.fsrsCards || {}).length;
    body.innerHTML = `
      <!-- S02 Anki FSRS Engine Control -->
      <div class="pro-card" style="margin-bottom:12px;border:1.5px solid rgba(16,185,129,0.4);">
        <h3 style="margin-top:0;">🧠 S02 محرك التكرار المتباعد المطور (Anki FSRS Algorithm — ثبات 90% بوقت أقل 30%)</h3>
        <p class="muted" style="font-size:0.82rem;">يحسب تلقائياً الاستقرار (Stability) والصعوبة (Difficulty) واحتمالية التذكر (Retrievability) لكل بطاقة — جرّب تقييم بطاقة نموذجية الآن:</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="mini" onclick="Q36.testFsrs(1)">1️⃣ نسيتها (Again)</button>
          <button type="button" class="mini" onclick="Q36.testFsrs(2)">2️⃣ صعبة (Hard)</button>
          <button type="button" class="navy mini" onclick="Q36.testFsrs(3)">3️⃣ جيدة (Good)</button>
          <button type="button" class="mini" onclick="Q36.testFsrs(4)">4️⃣ سهلة جداً (Easy)</button>
          <span class="archive-pill">بطاقات مجدولة بـ FSRS: ${fsrsCount}</span>
        </div>
      </div>

      <div class="os-grid-2">
        <!-- S08 Readwise / Glasp Golden Sentences Vault -->
        <div class="pro-card">
          <h3 style="margin-top:0;">✨ S08 خزنة الجمل الذهبية (Readwise / Glasp Vault — ${st.goldenSentences.length})</h3>
          <div style="display:flex;gap:6px;margin-bottom:10px;">
            <input id="q36GsIn" class="input-field" style="flex:1;" placeholder="أضف جملة ذهبية أعجبتك من أي مقال أو رواية..." />
            <button type="button" class="navy mini" onclick="Q36.saveGsFromInput()">+ حفظ</button>
          </div>
          <div style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;">
            ${st.goldenSentences.map((g, i) => `
              <div style="padding:9px 11px;border-radius:10px;background:rgba(234,179,8,0.12);font-size:0.83rem;">
                <div style="font-weight:700;">${esc(g.text)}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:5px;">
                  <span class="muted" style="font-size:0.74rem;">${esc(g.lang.toUpperCase())} • ${esc(g.date)}</span>
                  <div style="display:flex;gap:4px;">
                    <button type="button" class="mini" onclick="Q36.addToSrs('${esc(g.text).replace(/'/g, "\\'")}','${esc(g.note || "Golden Sentence")}')">+ SRS</button>
                    <button type="button" class="mini" onclick="Q36.delGolden(${i})">🗑️</button>
                  </div>
                </div>
              </div>
            `).join("") || `<div class="muted" style="font-size:0.82rem;">لم تحفظ جملاً ذهبية بعد — احفظ أي جملة من القراءة أو الأغاني!</div>`}
          </div>
        </div>

        <!-- S09 Magoosh Smart Mistake Notebook -->
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3 style="margin:0;">🎯 S09 دفتر أخطائي الذكي التلقائي (Magoosh Mistake Notebook — ${st.mistakes.length})</h3>
            ${st.mistakes.length ? `<button type="button" class="mini" onclick="Q36.clearMistakes()">🧹 تصفير</button>` : ""}
          </div>
          <div style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;">
            ${st.mistakes.map((m, i) => `
              <div style="padding:9px 11px;border-radius:10px;background:rgba(239,68,68,0.09);border-inline-start:3px solid #ef4444;font-size:0.81rem;">
                <div style="font-weight:700;">${esc(m.prompt)}</div>
                <div style="margin-top:4px;">❌ إجابتك: <span style="color:#ef4444;">${esc(m.wrong)}</span> • ✅ الصحيح: <strong style="color:#10b981;">${esc(m.correct)}</strong></div>
                <div style="display:flex;gap:6px;margin-top:5px;">
                  <button type="button" class="mini" onclick="Q36.explainWrongAnswer('${esc(m.prompt).replace(/'/g, "\\'")}','${esc(m.wrong).replace(/'/g, "\\'")}','${esc(m.correct).replace(/'/g, "\\'")}','${esc(m.lang)}')">🤖 اشرح لي بـ Ollama</button>
                  <button type="button" class="mini navy" onclick="Q36.markMistakeFixed(${i})">✅ أتقنتها!</button>
                </div>
              </div>
            `).join("") || `<div class="muted" style="font-size:0.82rem;">🎉 دفتر أخطائك نظيف تماماً! أي خطأ في التدريبات يُسجّل هنا تلقائياً لإنقاذه.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== PUBLIC API ====================
  window.Q36 = {
    renderView,
    renderSub,
    setTab(t) { activeTab = t; renderSub(); },
    speak,
    addToSrs,
    cycleWordStatus,
    fsrsSchedule,
    explainWrongAnswer,
    saveGoldenSentence,
    logMistake,
    applyWordWiseHtml,
    testFsrs(g) {
      const r = fsrsSchedule("demo_c1_card", g);
      toast(`🧠 FSRS: المراجعة القادمة بعد ${r.nextDays} يوم (ثبات S=${r.s} • صعوبة D=${r.d})!`, "ok");
      renderSub();
    },
    setClozeLang(l) { clozeLang = l; clozeIdx = 0; clozeFb = ""; renderSub(); },
    nextCloze() { clozeIdx++; clozeFb = ""; renderSub(); },
    answerCloze(pick) {
      const clList = (D().clozeBank || []).filter((c) => clozeLang === "all" || c.lang === clozeLang);
      const cur = clList[((clozeIdx % Math.max(1, clList.length)) + Math.max(1, clList.length)) % Math.max(1, clList.length)];
      if (!cur) return;
      if (pick === cur.ans) {
        clozeFb = `✅ إجابة ممتازة! ${cur.exp}`;
      } else {
        logMistake(cur.lang, cur.s, pick, cur.ans, cur.exp);
        clozeFb = `❌ الصحيح هو «${cur.ans}» (حُفظ في دفتر أخطائك!) — ${cur.exp}`;
      }
      renderSub();
    },
    setSprintLang(l) { sprintLang = l; sprintIdx = 0; renderSub(); },
    startVerbSprint,
    submitVerbSprint,
    checkJournalNatural,
    runNewselaRewrite,
    toggleFillerMic,
    analyzeFillersManual() { analyzeFillers(); renderSub(); },
    copyPhrase(p) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(p).catch(() => {});
      toast(`📋 نُسخت الصيغة: ${p.slice(0, 42)}...`, "ok");
    },
    checkCae() {
      const list = D().caeTransformations || [];
      const cur = list[((caeIdx % list.length) + list.length) % list.length];
      const val = ((document.getElementById("q36CaeIn") || {}).value || "").trim().toLowerCase();
      if (!val) return;
      if (val === cur.ans.toLowerCase()) {
        caeFb = `✅ عبقري C1! ${cur.exp}`;
      } else {
        logMistake("en", `CAE ${cur.keyword}: ${cur.prompt}`, val, cur.ans, cur.exp);
        caeFb = `❌ الإجابة الأدق: «${cur.ans}» — ${cur.exp}`;
      }
      renderSub();
    },
    nextCae() { caeIdx++; caeFb = ""; renderSub(); },
    updateUpgrader(v) { upgraderInput = v; renderSub(); },
    toggleCombAns() { combShow = !combShow; renderSub(); },
    nextComb() { combIdx++; combShow = false; renderSub(); },
    toggleZhPinyin() { zhShowPinyin = !zhShowPinyin; renderSub(); },
    setZhAnalyzer(v) { zhAnalyzerText = v; renderSub(); },
    pickDeGender(g) {
      const list = D().deGenderWords || [];
      const cur = list[((genderIdx % list.length) + list.length) % list.length];
      if (!cur) return;
      if (g === cur.g) {
        genderFb = `✅ ممتاز! ${cur.g} ${cur.w} — ${cur.rule}`;
      } else {
        logMistake("de", `أداة تعريف: ${cur.w} (${cur.ar})`, g, cur.g, cur.rule);
        genderFb = `❌ الصحيح: ${cur.g} ${cur.w} — ${cur.rule}`;
      }
      renderSub();
    },
    nextDeGender() { genderIdx++; genderFb = ""; renderSub(); },
    setDeSplit(v) { deSplitInput = v; renderSub(); },
    checkDictee() {
      const list = D().frDictee || [];
      const cur = list[((dicteeIdx % list.length) + list.length) % list.length];
      const val = ((document.getElementById("q36DicteeIn") || {}).value || "").trim();
      if (!val) return;
      const norm = (s) => s.toLowerCase().replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
      if (norm(val) === norm(cur.fr)) {
        dicteeFb = `✅ إملاء فرنسي مثالي 100%! ${cur.trap}`;
      } else {
        logMistake("fr", "La Dictée FR", val, cur.fr, cur.trap);
        dicteeFb = `🔎 النص الصحيح:<br/><strong style="direction:ltr;display:block;margin:4px 0;">${esc(cur.fr)}</strong>💡 ${cur.trap}`;
      }
      renderSub();
    },
    nextDictee() { dicteeIdx++; dicteeFb = ""; renderSub(); },
    setRuStress(v) { ruStressInput = v; renderSub(); },
    saveGsFromInput() {
      const v = ((document.getElementById("q36GsIn") || {}).value || "").trim();
      if (!v) return;
      saveGoldenSentence("en", v, "ملاحظة شخصية");
    },
    delGolden(i) { st.goldenSentences.splice(i, 1); saveState(); renderSub(); },
    markMistakeFixed(i) { st.mistakes.splice(i, 1); saveState(); toast("🎉 ممتاز! أُزيل الخطأ بعد إتقانه.", "ok"); renderSub(); },
    clearMistakes() { st.mistakes = []; saveState(); renderSub(); },
    setDirLang(l) { dirLang = l; renderSub(); },
    setDirSearch(v) { dirSearch = v; renderSub(); },
    setDirCat(c) { dirCat = c; renderSub(); },
    launchAppFeatureInMadar,
    setUkUsSample(v) { ukUsSample = v; renderSub(); },
    toggleDelfTimer() {
      if (delfTimerIv) { clearInterval(delfTimerIv); delfTimerIv = null; renderSub(); return; }
      delfTimerSecs = 600;
      delfTimerIv = setInterval(() => {
        delfTimerSecs--;
        const el = document.getElementById("q36DelfClock");
        if (el) el.textContent = `${Math.floor(delfTimerSecs / 60)}:${String(delfTimerSecs % 60).padStart(2, "0")}`;
        if (delfTimerSecs <= 0) { clearInterval(delfTimerIv); delfTimerIv = null; toast("🎤 انتهت الـ 10 دقائق — ابدأ عرض رأيك بالفرنسية الآن!", "ok"); renderSub(); }
      }, 1000);
      renderSub();
    },
    nextDelfPrompt() { delfPromptIdx++; renderSub(); },
    checkRuType() {
      const list = (window.MADAR_S46_EXTRA && window.MADAR_S46_EXTRA.ruTypingWords) || [];
      const cur = list[ruTypeIdx % Math.max(1, list.length)];
      const val = ((document.getElementById("q36RuTypeIn") || {}).value || "").trim().toLowerCase();
      if (!cur || !val) return;
      if (val === cur.ru.toLowerCase()) { ruTypeFb = "✅ طباعة سيريلية دقيقة 100%!"; toast("✅ ممتاز!", "ok"); }
      else ruTypeFb = `❌ الصحيح: ${cur.ru}`;
      renderSub();
    },
    nextRuType() { ruTypeIdx++; ruTypeFb = ""; renderSub(); }
  };
})();
