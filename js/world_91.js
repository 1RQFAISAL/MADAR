/* Quinque Linguae — 91 Approved World-App Signature Features Controller (window.QW) */
(function () {
  "use strict";

  const W_KEY = "quinque_world91_v1";
  const LANGS = [
    { id: "de", flag: "🇩🇪", ar: "الألمانية", en: "German", code: "de-DE", tz: "Europe/Berlin", city: "Berlin" },
    { id: "fr", flag: "🇫🇷", ar: "الفرنسية", en: "French", code: "fr-FR", tz: "Europe/Paris", city: "Paris" },
    { id: "it", flag: "🇮🇹", ar: "الإيطالية", en: "Italian", code: "it-IT", tz: "Europe/Rome", city: "Rome" },
    { id: "ru", flag: "🇷🇺", ar: "الروسية", en: "Russian", code: "ru-RU", tz: "Europe/Moscow", city: "Moscow" },
    { id: "zh", flag: "🇨🇳", ar: "الصينية", en: "Mandarin", code: "zh-CN", tz: "Asia/Shanghai", city: "Beijing" }
  ];

  let bridge = null;
  let wState = loadWState();
  let activeTab = "voice"; // voice | video | read | music | mem | write | game | social | data | life
  let activeLang = "de";
  let radioAudio = typeof Audio !== "undefined" ? new Audio() : null;
  let activeRadioUrl = "";
  let binauralCtx = null;
  let binauralOn = false;
  let stickyOpen = false;
  let clockOpen = false;
  let clockInterval = null;
  let matchSel = null;
  let matchDone = {};
  let lightningIdx = 0;
  let lightningScore = 0;
  let placementIdx = 0;
  let placementScore = 0;
  let activeNewsLevel = "a2";
  let wrappedSlide = 0;
  let brainscapeIdx = 0;

  function loadWState() {
    try {
      const r = JSON.parse(localStorage.getItem(W_KEY) || "{}");
      return {
        spokenWordsToday: r.spokenWordsToday || 0,
        stickyNote: r.stickyNote || "",
        highlights: r.highlights || [
          { orig: "On ne voit bien qu'avec le cœur.", ar: "لا يرى المرء جيداً إلا بالقلب.", lang: "fr" },
          { orig: "Morgenstund hat Gold im Mund.", ar: "البركة في البكور.", lang: "de" },
          { orig: "Chi va piano, va sano e va lontano.", ar: "في التأني السلامة.", lang: "it" }
        ],
        treesPlanted: r.treesPlanted || 3,
        questsDone: r.questsDone || {},
        passportStamps: r.passportStamps || { de: true, fr: false, it: false, ru: false, zh: false },
        moments: r.moments || [],
        shopping: r.shopping || [
          { ar: "حليب", de: "Milch", fr: "Lait", it: "Latte", ru: "Молоко", zh: "牛奶" },
          { ar: "خبز", de: "Brot", fr: "Pain", it: "Pane", ru: "Хлеб", zh: "面包" },
          { ar: "قهوة", de: "Kaffee", fr: "Café", it: "Caffè", ru: "Кофе", zh: "咖啡" }
        ],
        energyMode: r.energyMode || "normal", // tired | normal | driven
        reviewCap: r.reviewCap || 20,
        fsrsRetention: r.fsrsRetention || 90,
        grammarDone: r.grammarDone || {},
        earwormSong: r.earwormSong || "Nel blu dipinto di blu (Volare)",
        wpmHistory: r.wpmHistory || [65, 78, 92]
      };
    } catch (e) {
      return {
        spokenWordsToday: 0, stickyNote: "", highlights: [], treesPlanted: 3, questsDone: {},
        passportStamps: { de: true }, moments: [], shopping: [], energyMode: "normal",
        reviewCap: 20, fsrsRetention: 90, grammarDone: {}, earwormSong: "Volare", wpmHistory: [65, 78, 92]
      };
    }
  }

  function saveWState() { try { localStorage.setItem(W_KEY, JSON.stringify(wState)); } catch (e) {} }
  function pk() { return window.WORLD_91_PACK || {}; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function langObj(id) { return LANGS.find((l) => l.id === id) || LANGS[0]; }
  function speak(txt, langId, rate = 1.0, cb) {
    const l = langObj(langId);
    if (window.QuinqueAudio) window.QuinqueAudio.speak(txt, l.code, rate, cb ? { onEnd: cb } : {});
  }

  // ===================== #40 TRUE BINAURAL ALPHA 10Hz FOCUS WAVE =====================
  function toggleBinaural() {
    if (binauralOn) {
      if (binauralCtx) { try { binauralCtx.close(); } catch (e) {} binauralCtx = null; }
      binauralOn = false;
      toast(T("تم إيقاف موجات التركيز ألفا.", "Binaural Alpha wave stopped."), "info");
      renderWorldSuite();
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const oscL = ctx.createOscillator(), oscR = ctx.createOscillator();
      const panL = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      const panR = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      const gain = ctx.createGain();
      oscL.frequency.value = 200; // Left ear 200 Hz
      oscR.frequency.value = 210; // Right ear 210 Hz => 10 Hz Alpha focus beat!
      gain.gain.value = 0.045;
      if (panL && panR) {
        panL.pan.value = -1; panR.pan.value = 1;
        oscL.connect(panL); panL.connect(gain);
        oscR.connect(panR); panR.connect(gain);
      } else {
        oscL.connect(gain); oscR.connect(gain);
      }
      gain.connect(ctx.destination);
      oscL.start(); oscR.start();
      binauralCtx = ctx;
      binauralOn = true;
      toast(T("🎧 تم تفعيل موجات ألفا 10Hz للتركيز العميق (يفضّل بسماعات الأذن).", "🎧 Binaural Alpha 10Hz focus wave ON (best with headphones)."), "ok");
      renderWorldSuite();
    } catch (e) {}
  }

  // ===================== #96 FLOATING QUICK STICKY NOTE + #99 AMBIENT STUDY CLOCK =====================
  function renderGlobalUtilities() {
    const host = document.getElementById("worldFloatingUtils");
    if (!host) return;
    host.innerHTML = `
      <div class="qw-fab-stack">
        <button type="button" class="qw-mini-fab" onclick="QW.toggleSticky()" title="${T("ورقة ملاحظات لاصقة عائمة", "Quick Sticky Note")}" aria-label="${T("الملاحظات", "Sticky Note")}">📝</button>
      </div>
      ${stickyOpen ? `
        <div class="qw-sticky-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>📝 ${T("ملاحظتك اللاصقة السريعة", "Quick Sticky Note")}</strong>
            <button type="button" class="mini" onclick="QW.toggleSticky()">✕</button>
          </div>
          <textarea class="input-field" rows="5" placeholder="${T("اكتب كلمة أو فكرة سريعة تبقى معك في كل التبويبات...", "Jot a quick word or note across all tabs...")}" oninput="QW.saveSticky(this.value)">${esc(wState.stickyNote)}</textarea>
        </div>
      ` : ""}
      ${clockOpen ? `
        <div class="qw-clock-overlay" onclick="QW.toggleAmbientClock()">
          <div class="qw-clock-inner" onclick="event.stopPropagation()">
            <div class="qw-clock-kicker">QUINQUE LINGUAE • AMBIENT STUDY CLOCK</div>
            <div class="qw-clock-time ltr-text" id="qwClockTime">--:--:--</div>
            <div class="qw-clock-quote" id="qwClockQuote"></div>
            <button type="button" class="p19-btn gold" style="margin-top:20px;" onclick="QW.toggleAmbientClock()">${T("إغلاق الساعة", "Close Clock")}</button>
          </div>
        </div>
      ` : ""}
    `;
    if (clockOpen) startClockTick();
  }

  function startClockTick() {
    clearInterval(clockInterval);
    const quotes = [
      ["« Wer fremde Sprachen nicht kennt, weiß nichts von seiner eigenen. » — Goethe", "من لا يعرف لغات أجنبية لا يعرف شيئاً عن لغته الأم."],
      ["« Apprendre une langue, c'est avoir une fenêtre de plus. »", "تعلّم لغة جديدة يمنحك نافذة إضافية تطل منها على العالم."],
      ["« Chi sa più lingue vive più vite. »", "من يعرف لغات أكثر يعيش حيوات أكثر."],
      ["« Сколько языков ты знаешь — столько раз ты человек. » — Чехов", "بقدر ما تعرف من لغات تكون إنساناً."],
      ["« 千里之行，始于足下。 » — 老子", "رحلة الألف ميل تبدأ بخطوة واحدة."]
    ];
    const upd = () => {
      const tEl = document.getElementById("qwClockTime");
      const qEl = document.getElementById("qwClockQuote");
      const now = new Date();
      if (tEl) tEl.textContent = now.toLocaleTimeString("en-GB");
      if (qEl) {
        const q = quotes[now.getHours() % quotes.length];
        qEl.innerHTML = `<div class="ltr-text" style="font-size:1.25rem;color:#fde8b2;margin-bottom:8px;">${esc(q[0])}</div><div style="font-size:1rem;color:#e4f2eb;">${esc(q[1])}</div>`;
      }
    };
    upd();
    clockInterval = setInterval(upd, 1000);
  }

  // ===================== MAIN 10-PILLAR WORLD-91 STUDIO RENDER =====================
  function renderWorldSuite() {
    const host = document.getElementById("world91Host");
    if (!host) return;
    const tabs = [
      { id: "voice", icon: "🎙️", ar: "التحدث الفائق", en: "Speaking Pro" },
      { id: "video", icon: "🎬", ar: "السينما والفيديو", en: "Cinema & TED" },
      { id: "read", icon: "📖", ar: "القراءة والأخبار", en: "Smart Reading" },
      { id: "music", icon: "🎵", ar: "الصوتيات والتركيز", en: "Audio & Alpha" },
      { id: "mem", icon: "🧠", ar: "الذاكرة الخارقة", en: "Super Memory" },
      { id: "write", icon: "✍️", ar: "الكتابة والنحو", en: "Writing & Grammar" },
      { id: "game", icon: "🎮", ar: "التلعيب والغابة", en: "Play & Forest" },
      { id: "social", icon: "🌍", ar: "راديو العالم والشعر", en: "World & Radio" },
      { id: "data", icon: "📊", ar: "البيانات والمجلة", en: "Data & Wrapped" },
      { id: "life", icon: "📱", ar: "الحياة اليومية والنسخ", en: "Daily & Backup" }
    ];

    host.innerHTML = `
      <div class="lounge-hero" style="margin-top:18px;">
        <div>
          <div class="lounge-kicker">🌍 ${T("مجموعة الـ 91 ميزة حصرية من أقوى تطبيقات العالم", "91 WORLD-APP EXCLUSIVE SUITE")}</div>
          <h2 class="lounge-h2">${T("أدوات Speak • WaniKani • DeepL • Radio Garden • Forest • Spotify Wrapped", "Speak • WaniKani • DeepL • Radio Garden • Forest • Wrapped")}</h2>
          <p class="lounge-sub">${T("جميع الميزات الـ 91 التي اعتمدتها مدمجة ومنظمة في 10 محاور احترافية + أدوات مدمجة مباشرة في الروايات والأغاني.", "All 91 approved world-app exclusives organized cleanly across 10 interactive studios + native lounge upgrades.")}</p>
        </div>
        <div class="lounge-lang-pills">
          ${LANGS.map((l) => `<button type="button" class="l-lang-pill ${activeLang === l.id ? "active" : ""}" onclick="QW.setLang('${l.id}')">${l.flag} ${isAr() ? l.ar : l.en}</button>`).join("")}
        </div>
      </div>

      <div class="qx-tabs-bar">
        ${tabs.map((tb) => `<button type="button" class="mini ${activeTab === tb.id ? "navy" : ""}" onclick="QW.setTab('${tb.id}')">${tb.icon} ${isAr() ? tb.ar : tb.en}</button>`).join("")}
      </div>
      <div id="qwSubHost"></div>
    `;

    const sub = document.getElementById("qwSubHost");
    if (activeTab === "voice") renderVoiceTab(sub);
    else if (activeTab === "video") renderVideoTab(sub);
    else if (activeTab === "read") renderReadTab(sub);
    else if (activeTab === "music") renderMusicTab(sub);
    else if (activeTab === "mem") renderMemoryTab(sub);
    else if (activeTab === "write") renderWriteTab(sub);
    else if (activeTab === "game") renderGameTab(sub);
    else if (activeTab === "social") renderSocialTab(sub);
    else if (activeTab === "data") renderDataTab(sub);
    else renderLifeTab(sub);
  }

  // ---------- 1. VOICE & LIVE SPEAKING (#1-#10) ----------
  function renderVoiceTab(host) {
    const pyr = (pk().pyramids && pk().pyramids[activeLang]) || [];
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🗣️ ${T("عدّاد الـ 1000 كلمة منطوقة (Speak) + Natulang بدون شاشة", "Speak 1000-Word Counter & Natulang Audio-Only")}</h3>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0;">
            <span class="bt-badge">🎙️ ${T("نطقت اليوم:", "Spoken Today:")} <strong>${wState.spokenWordsToday} / 1000</strong></span>
            <button type="button" class="navy" onclick="QW.logSpokenWords(15)">+15 ${T("كلمة منطوقة", "words spoken")}</button>
            <button type="button" class="mini" onclick="QW.runNatulangPrompt()">🎧 ${T("جلسة Natulang الصوتية", "Natulang Audio Drill")}</button>
          </div>
          <h4>🏗️ ${T("هرم بناء الجمل الطويلة (Michel Thomas)", "Michel Thomas Sentence Pyramid")}</h4>
          <div class="proverb-list">
            ${pyr.map((step, i) => `
              <div class="prov-item" onclick="QW.speak('${esc(step[0]).replace(/'/g, "\\'")}', '${activeLang}'); QW.logSpokenWords(${step[0].split(' ').length})">
                <strong class="ltr-text">${i + 1}. 🔊 ${esc(step[0])}</strong>
                <div style="color:var(--muted);">${esc(step[1])}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>🎭 ${T("أفاتار المهن واللهجات (Praktika) + مواقف Falou + خطة iTalki", "Praktika Profession Avatars • Falou Drills • iTalki Prep")}</h3>
          <div class="proverb-list">
            ${(pk().avatars || []).map((av) => `
              <div class="prov-item" onclick="QW.speak('${esc(av.greet).replace(/'/g, "\\'")}', '${av.lang}')">
                <strong>${av.icon} ${isAr() ? av.name : av.en}</strong>
                <div class="ltr-text">${esc(av.greet)}</div>
                <small style="color:var(--muted);">${esc(av.ar)}</small>
              </div>
            `).join("")}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="mini navy" onclick="QW.printItalkiPrep()">📄 ${T("توليد خطة حصة iTalki PDF", "Generate iTalki Prep PDF")}</button>
            <button type="button" class="mini" onclick="QW.superfluentRewrite()">✨ ${T("مترجم النية الطبيعية (Superfluent)", "Superfluent Native Intent")}</button>
          </div>
          <div id="qwSuperfluentOut" style="margin-top:8px;"></div>
        </div>
      </div>

      <div class="pro-card">
        <h3>⚡ ${T("محاكاة الطوارئ السريعة (Falou) + موجة Assimil (سلبي ← نشط)", "Falou Rapid Drills & Assimil Passive→Active Wave")}</h3>
        <div class="pro-grid-2">
          ${(pk().falouDrills || []).map((fd) => `
            <div class="prov-item" onclick="QW.speak('${esc(fd.prompt).replace(/'/g, "\\'")}', '${fd.lang}')">
              <strong>${esc(fd.scene)}</strong>
              <div class="ltr-text">🔊 ${esc(fd.prompt)}</div>
              <small>${esc(fd.ar)}</small>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // ---------- 2. VIDEO & CINEMA (#11-#20) ----------
  function renderVideoTab(host) {
    const stats = window.QX ? window.QX.getWordStats(activeLang) : { known: 0 };
    const estComp = Math.min(96, 62 + Math.min(34, Math.round(stats.known * 0.4)));
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🎬 ${T("محاضرات TED القصيرة + نسبة الفهم (Kimchi) + FluentU / eJOY", "TED 5-Min Bilingual • Kimchi Comprehension • FluentU")}</h3>
          <div class="bt-badge" style="margin-bottom:10px;">📊 ${T("نسبة فهمك المتوقعة للفيديو (Kimchi):", "Estimated Video Comprehension:")} <strong>${estComp}%</strong></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            <input id="qwFluentuIn" class="input-field" style="flex:1;" placeholder="${T("ابحث عن أي كلمة داخل مشاهد أفلام حقيقية (FluentU/eJOY)...", "Search any word in real movie/street clips...")}" />
            <button type="button" class="navy" onclick="window.openYouglishModal && window.openYouglishModal('${activeLang}', document.getElementById('qwFluentuIn').value || 'Bonjour')">🎥 ${T("ابحث في المقاطع", "Find Clips")}</button>
          </div>
          ${(pk().tedTalks || []).map((t) => `
            <div class="etym-card">
              <div class="etym-head"><strong>${langObj(t.lang).flag} ${esc(t.title)}</strong><span>${esc(t.ar)}</span></div>
              ${t.lines.map((ln) => `<div class="prov-item ltr-text" onclick="QW.speak('${esc(ln).replace(/'/g, "\\'")}', '${t.lang}', 0.85)">🔊 ${esc(ln)}</div>`).join("")}
              <button type="button" class="mini navy" style="margin-top:6px;" onclick="QX.setLang('${t.lang}'); QX.setSub('theater'); QX.loadTheaterVideo('${t.vid}')">▶ ${T("فتح في المسرح المزدوج", "Open in Dual Theater")}</button>
            </div>
          `).join("")}
        </div>

        <div class="pro-card">
          <h3>🌈 ${T("مسار الفهم السمعي الخالص (Dreaming) + بودكاست الفيديو (Substudy)", "Dreaming Zero-Arabic Visual Input & Substudy Audio Export")}</h3>
          <p class="subtitle">${T("استمع للوصف المصوّر مباشرة بدون ترجمة عربية لتبني التفكير المباشر باللغة.", "Listen to illustrated stories with zero Arabic to think directly in the language.")}</p>
          <div class="qx-drops-grid" style="margin-bottom:12px;">
            ${[
              ["☕", "Der heiße Kaffee", "de"],
              ["🌧️", "La pluie douce à Paris", "fr"],
              ["🚆", "Il treno veloce per Firenze", "it"],
              ["🍵", "一杯热茉莉花茶", "zh"]
            ].map(([ico, txt, lid]) => `
              <button type="button" class="qx-drop-card" onclick="QW.speak('${txt}', '${lid}', 0.78)">
                <div class="qxd-ico">${ico}</div>
                <div class="qxd-lbl ltr-text">${txt}</div>
              </button>
            `).join("")}
          </div>
          <button type="button" class="navy" onclick="QW.exportSubstudyPodcast()">🎧 ${T("تصدير بودكاست حوارات الفيديو فقط (Substudy)", "Export Dialogue-Only Podcast Script")}</button>
        </div>
      </div>
    `;
  }

  // ---------- 3. SMART READING (#21-#30) ----------
  function renderReadTab(host) {
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>📖 ${T("قصص يومية 3 دقائق (Readle) + أخبار بمستويين A2 ↔ B2 (Todaii)", "Readle 3-Min Stories & Todaii Dual-Level News")}</h3>
          <div style="display:flex;gap:6px;margin-bottom:10px;">
            <button type="button" class="mini ${activeNewsLevel === "a2" ? "navy" : ""}" onclick="QW.setNewsLvl('a2')">🌱 A2 ${T("مبسّط", "Easy")}</button>
            <button type="button" class="mini ${activeNewsLevel === "b2" ? "navy" : ""}" onclick="QW.setNewsLvl('b2')">📰 B2 ${T("أصلي صحفي", "Native Press")}</button>
          </div>
          ${(pk().dualNews || []).map((dn) => `
            <div class="prov-item" onclick="QW.speak('${esc(dn[activeNewsLevel]).replace(/'/g, "\\'")}', '${dn.lang}', 0.85)">
              <strong>${langObj(dn.lang).flag} ${esc(dn.title)} (${activeNewsLevel.toUpperCase()})</strong>
              <div class="ltr-text" style="margin:4px 0;">${esc(dn[activeNewsLevel])}</div>
              <small style="color:var(--muted);">${esc(dn.ar)}</small>
            </div>
          `).join("")}
          <h4 style="margin-top:12px;">⏱️ ${T("قصص Readle اليومية (3 دقائق)", "Readle 3-Minute Daily Stories")}</h4>
          ${(pk().readleStories || []).filter((s) => s.lang === activeLang || true).slice(0, 3).map((st) => `
            <div class="prov-item" onclick="QW.speak('${esc(st.text).replace(/'/g, "\\'")}', '${st.lang}', 0.9)">
              <strong>${langObj(st.lang).flag} ${esc(st.title)} [${st.level}]</strong>
              <div class="ltr-text" style="margin:4px 0;">${esc(st.text)}</div>
              <small>${esc(st.ar)}</small>
            </div>
          `).join("")}
        </div>

        <div class="pro-card">
          <h3>✨ ${T("ملخصات كتب 5 دقائق (Blinkist) + تذكير اقتباسات Readwise", "Blinkist 5-Min Book Summaries & Readwise Daily Digest")}</h3>
          ${(pk().blinkist || []).map((bk) => `
            <div class="etym-card">
              <div class="etym-head"><strong>${langObj(bk.lang).flag} ${esc(bk.title)}</strong><span>${esc(bk.ar)}</span></div>
              <ul style="margin:6px 0;padding-inline-start:18px;font-size:0.83rem;">
                ${bk.points.map((pt) => `<li style="cursor:pointer;" onclick="QW.speak('${esc(pt.split('(')[0]).replace(/'/g, "\\'")}', '${bk.lang}')">🔊 ${esc(pt)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
          <h4 style="margin-top:12px;">🔖 ${T("أجمل اقتباساتك المحفوظة اليوم (Readwise)", "Your Readwise Daily Saved Highlights")}</h4>
          ${wState.highlights.map((hl) => `
            <div class="prov-item" onclick="QW.speak('${esc(hl.orig).replace(/'/g, "\\'")}', '${hl.lang}')">
              <strong class="ltr-text">“${esc(hl.orig)}”</strong>
              <div style="color:var(--muted);">${esc(hl.ar)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // ---------- 4. AUDIO PRO & BINAURAL (#31-#40) ----------
  function renderMusicTab(host) {
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🎧 ${T("موجات ألفا للتركيز (Binaural 10Hz) + مقارنة Forvo Pro (رجل/امرأة)", "Binaural Alpha 10Hz Focus & Forvo Pro Voice Compare")}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
            <button type="button" class="${binauralOn ? "navy" : "mini"}" onclick="QW.toggleBinaural()">🧠 ${binauralOn ? T("إيقاف موجة ألفا 10Hz ✓", "Stop Alpha 10Hz ✓") : T("تشغيل موجة ألفا 10Hz للتركيز", "Start Binaural Alpha 10Hz")}</button>
            <button type="button" class="mini" onclick="QL.setSubtab('songs'); switchView('lounge')">🎵 ${T("صالون الأغاني + بوستر Spotify", "Songs Lounge & Poster Card")}</button>
          </div>
          <h4>🎙️ ${T("مقارنة نطق كلمة بين صوت امرأة ورجل (Forvo Pro)", "Forvo Pro Male vs. Female Pronunciation")}</h4>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
            <input id="qwForvoIn" class="input-field ltr-text" style="flex:1;" value="Guten Morgen" />
            <button type="button" class="mini" onclick="QW.playGendered('female')">👩 ${T("صوت امرأة", "Female")}</button>
            <button type="button" class="mini navy" onclick="QW.playGendered('male')">👨 ${T("صوت رجل", "Male")}</button>
          </div>
        </div>

        <div class="pro-card">
          <h3>📻 ${T("تحويل أي مقال لكتاب صوتي (Speechify) + أغنية الأسبوع (Earworm)", "Speechify Article-to-Audio & Earworm Looper")}</h3>
          <textarea id="qwSpeechifyIn" class="input-field ltr-text" rows="3" placeholder="Paste any German/French/Italian/Russian/Chinese paragraph to listen as an audiobook..."></textarea>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
            <button type="button" class="navy" onclick="QW.playSpeechify()">🔊 ${T("تشغيل ككتاب صوتي دافئ", "Listen as Audiobook")}</button>
            <span class="bt-badge">🌟 ${T("أغنية الأسبوع:", "Earworm of the Week:")} <strong>${esc(wState.earwormSong)}</strong></span>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 5. SUPER MEMORY (#41-#50) ----------
  function renderMemoryTab(host) {
    const vocab = (bridge && bridge.getAllVocab ? bridge.getAllVocab() : []).slice(0, 6);
    const bsCard = vocab[brainscapeIdx % Math.max(1, vocab.length)] || { target: "Vielen Dank", meaning: "شكراً جزيلاً", langId: "de" };
    const knownCnt = window.QX ? window.QX.getWordStats(activeLang).known : 0;

    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🏯 ${T("سلّم WaniKani المتسلسل + باقات AnkiHub + ملاحظات RemNote (::)", "WaniKani Ladder • AnkiHub Packs • RemNote :: Parser")}</h3>
          ${(pk().wanikaniLadder || []).map((w) => `
            <div class="prov-item" onclick="QW.speak('${w.hanzi.split(' ')[0]}', 'zh')">
              <strong>Lv.${w.lvl}:</strong> ${esc(w.rad)} → <b>${esc(w.hanzi)}</b> → <small>${esc(w.vocab)}</small>
            </div>
          `).join("")}
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
            ${(pk().ankihubPacks || []).map((p) => `<button type="button" class="mini navy" onclick="QW.enrollAnkiHubPack('${p.id}')">+ ${esc(p.name)}</button>`).join("")}
          </div>
          <div style="display:flex;gap:6px;margin-top:10px;">
            <input id="qwRemNoteIn" class="input-field" style="flex:1;" placeholder="die Sehnsucht :: الحنين (RemNote ::)" />
            <button type="button" class="mini navy" onclick="QW.parseRemNote()">+ SRS</button>
          </div>
        </div>

        <div class="pro-card">
          <h3>🕸️ ${T("خريطة Obsidian الشبكية + عدّاد الـ 1000 كلمة (Refold)", "Obsidian Constellation Graph & Refold Top-1000")}</h3>
          <div class="bt-badge" style="margin-bottom:8px;">📊 Refold Core 1000 (${langObj(activeLang).flag}): <strong>${knownCnt} / 1000</strong></div>
          <svg viewBox="0 0 320 155" style="width:100%;height:150px;background:var(--bg);border-radius:12px;border:1px solid var(--gold-border);">
            <line x1="160" y1="78" x2="62" y2="38" stroke="#0f766e" stroke-width="1.5"/>
            <line x1="160" y1="78" x2="258" y2="38" stroke="#d9b36c" stroke-width="1.5"/>
            <line x1="160" y1="78" x2="68" y2="122" stroke="#2563eb" stroke-width="1.5"/>
            <line x1="160" y1="78" x2="252" y2="122" stroke="#b91c1c" stroke-width="1.5"/>
            <circle cx="160" cy="78" r="26" fill="#0f4c3a"/><text x="160" y="82" text-anchor="middle" fill="#fde8b2" font-size="11" font-weight="800">☕ القهوة</text>
            <circle cx="62" cy="38" r="22" fill="#14213d"/><text x="62" y="42" text-anchor="middle" fill="#fff" font-size="10">Kaffee</text>
            <circle cx="258" cy="38" r="22" fill="#4f46e5"/><text x="258" y="42" text-anchor="middle" fill="#fff" font-size="10">Café</text>
            <circle cx="68" cy="122" r="22" fill="#0f766e"/><text x="68" y="126" text-anchor="middle" fill="#fff" font-size="10">Caffè</text>
            <circle cx="252" cy="122" r="22" fill="#b91c1c"/><text x="252" y="126" text-anchor="middle" fill="#fff" font-size="10">咖啡</text>
          </svg>
        </div>
      </div>

      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🎨 ${T("تقييم الثقة 1–5 (Brainscape) + جولة البرق 5 ثوانٍ (Memrise)", "Brainscape 1–5 Confidence & Memrise 5-Sec Lightning")}</h3>
          <div class="prov-item" style="text-align:center;padding:14px;" onclick="QW.speak('${esc(bsCard.target).replace(/'/g, "\\'")}', '${bsCard.langId}')">
            <div class="ltr-text" style="font-size:1.3rem;font-weight:800;">🔊 ${esc(bsCard.target)}</div>
            <div style="color:var(--muted);margin-top:4px;">${esc(bsCard.meaning)}</div>
          </div>
          <div style="display:flex;gap:6px;justify-content:center;margin-top:10px;">
            ${[["1","#dc2626"],["2","#ea580c"],["3","#ca8a04"],["4","#0d9488"],["5","#15803d"]].map(([n,col]) => `
              <button type="button" class="mini" style="background:${col};color:#fff;border:0;min-width:44px;" onclick="QW.rateBrainscape(${n})">${n}</button>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>⚡ ${T("لعبة المطابقة السريعة 15 ثانية (Quizlet Match)", "Quizlet 15-Second Match Blitz")}</h3>
          <div class="rad-ex">
            ${[
              ["a","Guten Tag","de"], ["b","Bonjour","fr"], ["c","Grazie","it"],
              ["a","طاب يومك","ar"], ["b","مرحباً","ar"], ["c","شكراً","ar"]
            ].map(([pair, txt, lid], i) => `
              <button type="button" class="mini ${matchDone[pair] ? "navy" : ""}" style="${matchDone[pair] ? "opacity:.45;" : ""}" onclick="QW.pickMatch('${pair}', '${txt}', '${lid}')">${txt}</button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 6. WRITING & GRAMMAR (#51-#60) ----------
  function renderWriteTab(host) {
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>✨ ${T("مُعيد الصياغة 4 أساليب (DeepL Write) + كاشف النبرة (Grammarly) + Hemingway", "DeepL 4-Style Rewriter • Grammarly Tone • Hemingway Level")}</h3>
          <textarea id="qwDeepLIn" class="input-field ltr-text" rows="2" placeholder="Ich will einen Kaffee haben."></textarea>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="navy" onclick="QW.analyzeStyleTone()">✨ ${T("تحليل النبرة والصياغة والمستوى", "Analyze Tone, Style & CEFR")}</button>
          </div>
          <div id="qwDeepLOut" style="margin-top:10px;"></div>
        </div>

        <div class="pro-card">
          <h3>📚 ${T("خريطة القواعد بالتكرار المتباعد (Bunpro) + العائلات الصوتية (Hack Chinese)", "Bunpro Grammar SRS & Hack Chinese Phonetic Sets")}</h3>
          ${(pk().bunproGrammar || []).map((g) => `
            <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div onclick="QW.speak('${esc(g.ex).replace(/'/g, "\\'")}', '${g.lang}')">
                <strong>${langObj(g.lang).flag} ${esc(g.title)}</strong>
                <div class="ltr-text">${esc(g.ex)}</div>
                <small style="color:var(--muted);">${esc(g.ar)}</small>
              </div>
              <button type="button" class="mini ${wState.grammarDone[g.id] ? "navy" : ""}" onclick="QW.toggleGrammarSrs('${g.id}')">${wState.grammarDone[g.id] ? "✓" : "+ SRS"}</button>
            </div>
          `).join("")}
          <h4 style="margin-top:10px;">🀄 ${T("العائلات الصوتية الصينية (Hack Chinese)", "Hack Chinese Phonetic Families")}</h4>
          ${(pk().phoneticSets || []).map((ps) => `
            <div class="rad-ex" style="margin-bottom:6px;">
              <span class="bt-badge">${ps.base}</span>
              ${ps.members.map((m) => `<button type="button" class="mini" onclick="QW.speak('${m[0]}', 'zh')"><b>${m[0]}</b> (${m[1]}) ${m[2]}</button>`).join("")}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // ---------- 7. SMART GAMIFICATION (#63-#70 — omitting #61, #62) ----------
  function renderGameTab(host) {
    const mango = (pk().mangoExamples || []).find((x) => x.lang === activeLang) || (pk().mangoExamples || [])[0];
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🌲 ${T("حديقة التركيز (Forest) + جواز سفر العواصم الخمس + مهام Habitica", "Forest Tree Garden • Polyglot Passport • Weekly Quests")}</h3>
          <div style="font-size:1.7rem;letter-spacing:4px;margin:6px 0;">${"🌲".repeat(Math.min(12, wState.treesPlanted))}</div>
          <button type="button" class="mini navy" onclick="QW.plantTree()">🌱 ${T("ازرع شجرة بعد جلسة تركيز", "Plant Focus Tree")} (${wState.treesPlanted})</button>
          <h4 style="margin-top:12px;">🛂 ${T("جواز سفرك الرقمي (أختام العواصم الخمس)", "Polyglot Digital Passport Stamps")}</h4>
          <div class="rad-ex">
            ${LANGS.map((l) => `
              <button type="button" class="mini ${wState.passportStamps[l.id] ? "navy" : ""}" onclick="QW.stampPassport('${l.id}')">
                ${l.flag} ${l.city} ${wState.passportStamps[l.id] ? "🏅✓" : "○"}
              </button>
            `).join("")}
          </div>
          <h4 style="margin-top:12px;">⚔️ ${T("مهام الأسبوع الهادئة (Habitica)", "Calm Weekly Quests")}</h4>
          ${[["q1", T("اقرأ 5 صفحات من رواية", "Read 5 novel pages")], ["q2", T("استمع لـ 3 أغانٍ كاملة", "Listen to 3 full songs")], ["q3", T("أكمل جلسة نطق واحدة", "Finish 1 speaking session")]].map(([id, lbl]) => `
            <label style="display:flex;align-items:center;gap:8px;margin-top:5px;cursor:pointer;font-size:0.85rem;">
              <input type="checkbox" ${wState.questsDone[id] ? "checked" : ""} onchange="QW.toggleQuest('${id}')"/> <span>${lbl}</span>
            </label>
          `).join("")}
        </div>

        <div class="pro-card">
          <h3>🎨 ${T("تلوين التطابق (Mango Breakdown) + مشهد المقهى التفاعلي (Mondly 360°)", "Mango Color Alignment & Mondly Interactive Café Scene")}</h3>
          ${mango ? `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;" class="ltr-text">
              ${mango.pairs.map((p) => `<span style="background:${p[2]};color:#fff;padding:4px 9px;border-radius:8px;font-weight:800;cursor:pointer;" onclick="QW.speak('${esc(p[0]).replace(/'/g, "\\'")}', '${mango.lang}')">${esc(p[0])}</span>`).join("")}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
              ${mango.pairs.map((p) => `<span style="background:${p[2]};color:#fff;padding:4px 9px;border-radius:8px;font-weight:700;">${esc(p[1])}</span>`).join("")}
            </div>
          ` : ""}
          <h4>🏛️ ${T("اضغط أي عنصر في مشهد المقهى لسماعه باللغات الخمس (Mondly)", "Tap Any Café Hotspot to Hear in 5 Languages")}</h4>
          <div class="qw-scene-box">
            ${(pk().sceneHotspots || []).map((hs) => `
              <button type="button" class="qw-hotspot" style="left:${hs.x};top:${hs.y};" onclick="QW.speak('${esc(hs.words[activeLang].split('(')[0]).replace(/'/g, "\\'")}', '${activeLang}'); toast('${hs.name}: ${esc(hs.words[activeLang])}', 'ok')">
                ${hs.name}
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 8. WORLD, RADIO GARDEN & POETRY (#71,#73,#74,#76,#77,#79,#80) ----------
  function renderSocialTab(host) {
    const now = new Date();
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>📻 ${T("راديو إذاعات حية من العواصم الخمس (Radio Garden) + ساعات المدن", "Radio Garden Live Capital Streams & World Clocks")}</h3>
          <div class="proverb-list">
            ${(pk().radioStations || []).map((st) => {
              const l = langObj(st.lang);
              let cityTime = "";
              try { cityTime = now.toLocaleTimeString("en-GB", { timeZone: l.tz, hour: "2-digit", minute: "2-digit" }); } catch (e) {}
              const playing = activeRadioUrl === st.stream;
              return `
                <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <div><strong>${l.flag} ${esc(st.city)} (${cityTime})</strong><div style="font-size:0.78rem;color:var(--muted);">${esc(st.name)}</div></div>
                  <button type="button" class="mini ${playing ? "navy" : ""}" onclick="QW.toggleRadio('${esc(st.stream)}', '${esc(st.city)}')">${playing ? "⏹️ إيقاف" : "▶ استمع حياً"}</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>🪧 ${T("لافتات الشوارع والمترو + الشعر الكلاسيكي + تعبير اليوم", "Real Street Signs • Poetry Corner • Daily Idioms")}</h3>
          <div class="rad-ex" style="margin-bottom:10px;">
            ${(pk().streetSigns || []).map((sg) => `
              <button type="button" class="mini" onclick="QW.speak('${esc(sg[activeLang].split('/')[0]).replace(/'/g, "\\'")}', '${activeLang}')">${sg.icon} ${esc(sg.ar)}: <b>${esc(sg[activeLang])}</b></button>
            `).join("")}
          </div>
          ${(pk().poems || []).filter((p) => p.lang === activeLang).map((pm) => `
            <div class="etym-card" onclick="QW.speak('${esc(pm.lines.join(' ')).replace(/'/g, "\\'")}', '${pm.lang}', 0.85)" style="cursor:pointer;">
              <strong>📜 ${esc(pm.title)}</strong>
              <div class="ltr-text" style="font-style:italic;margin:6px 0;">${pm.lines.map((l) => `<div>${esc(l)}</div>`).join("")}</div>
              <small>${esc(pm.ar)}</small>
            </div>
          `).join("")}
          ${(pk().idioms || []).filter((i) => i.lang === activeLang).map((id) => `
            <div class="prov-item" onclick="QW.speak('${esc(id.expr).replace(/'/g, "\\'")}', '${id.lang}')">
              <strong>💡 ${T("تعبير اليوم:", "Idiom:")} <span class="ltr-text">${esc(id.expr)}</span></strong>
              <div>${esc(id.ar)} <small style="color:var(--muted);">(${T("حرفياً:", "Lit:")} ${esc(id.lit)})</small></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="pro-card">
        <h3>📸 ${T("يوميات Moments الثقافية (HelloTalk) + سؤال «هل جملتي طبيعية؟» (HiNative)", "HelloTalk Cultural Moments & HiNative Naturalness Check")}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <input id="qwMomentTxt" class="input-field" style="flex:1;" placeholder="${T("اكتب لحظتك اليوم بجملة أجنبية (مثلاً: Buongiorno dal mio caffè!)...", "Share a 1-line foreign-language moment...")}" />
          <button type="button" class="navy" onclick="QW.postMoment()">📸 ${T("حفظ اللحظة", "Post Moment")}</button>
        </div>
        <div class="proverb-list">
          ${wState.moments.slice(0, 4).map((m) => `<div class="prov-item"><small>${esc(m.date)} • ${langObj(m.lang).flag}</small><div class="ltr-text">${esc(m.text)}</div></div>`).join("")}
        </div>
      </div>
    `;
  }

  // ---------- 9. DATA INTELLIGENCE & MONTHLY MAGAZINE (#81-#90) ----------
  function renderDataTab(host) {
    const known = window.QX ? window.QX.getWordStats().known : 0;
    const estVocab = 120 + known * 4 + (bridge && bridge.getState ? Object.keys(bridge.getState().srs || {}).length * 2 : 0);
    const lStats = window.QL ? window.QL.getStats() : { pagesRead: 0, listeningSecs: 0 };
    const hrs = ((lStats.listeningSecs || 0) / 3600).toFixed(1);
    const wrappedCards = [
      { k: "🏆 " + T("إنجاز شهرك اللغوي", "Your Monthly Headline"), v: `${estVocab} ${T("كلمة مقدّرة", "Est. Words")}`, s: T("رصيدك عبر اللغات الخمس ينمو بثبات!", "Steady 5-language vocabulary growth!") },
      { k: "📖 " + T("رحلة القراءة والروايات", "Reading Journey"), v: `${lStats.pagesRead} ${T("صفحة", "Pages")}`, s: `${T("سرعة القراءة المتوسطة:", "Avg Reading Speed:")} ${wState.wpmHistory[wState.wpmHistory.length - 1]} WPM` },
      { k: "🎧 " + T("ساعات الاستماع والموسيقى", "Listening Milestone"), v: `${hrs}h`, s: T("الهدف القادم: شهادة 10 ساعات استماع", "Next Milestone: 10h Golden Ear") }
    ];
    const ws = wrappedCards[wrappedSlide % wrappedCards.length];

    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🔋 ${T("خطة طاقتك اليوم (Adaptive Energy) + سقف المراجعة + FSRS Retention", "Adaptive Energy Plan • Smart Review Cap • FSRS Retention")}</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">
            ${[["tired","🔋 متعب (5د)"],["normal","⚡ عادي (25د)"],["driven","🚀 متحمس (50د)"]].map(([id,lbl]) => `
              <button type="button" class="mini ${wState.energyMode === id ? "navy" : ""}" onclick="QW.setEnergy('${id}')">${lbl}</button>
            `).join("")}
          </div>
          <label class="field-label" style="margin-top:8px;">${T("نسبة التذكّر المستهدفة في FSRS:", "FSRS Target Retention:")} <strong>${wState.fsrsRetention}%</strong>
            <input type="range" min="80" max="95" value="${wState.fsrsRetention}" oninput="QW.setRetention(this.value)" />
          </label>
          <label class="field-label" style="margin-top:8px;">${T("سقف المراجعة اليومي الذكي (بعد الإجازات):", "Smart Daily Review Cap:")} <strong>${wState.reviewCap}</strong>
            <input type="range" min="10" max="60" value="${wState.reviewCap}" oninput="QW.setReviewCap(this.value)" />
          </label>
        </div>

        <div class="pro-card">
          <h3>✨ ${T("مجلة إنجازك الشهرية التفاعلية (Polyglot Wrapped)", "Interactive Monthly Polyglot Magazine")}</h3>
          <div class="lr-screen" style="padding:20px;margin:8px 0;">
            <div style="font-size:0.8rem;color:#f3dc9d;">${ws.k}</div>
            <div style="font-size:2rem;font-weight:900;margin:6px 0;">${ws.v}</div>
            <div style="font-size:0.86rem;color:#e4f2eb;">${ws.s}</div>
          </div>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button type="button" class="mini" onclick="QW.stepWrapped(-1)">‹ ${T("السابق", "Prev")}</button>
            <button type="button" class="mini navy" onclick="QW.stepWrapped(1)">${T("الشريحة التالية", "Next Slide")} ›</button>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 10. DAILY LIFE & FULL BACKUP (#92,#94,#95,#96,#99,#100) ----------
  function renderLifeTab(host) {
    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🛒 ${T("قائمة مشترياتك اليومية بـ 5 لغات (Smart Shopping List)", "5-Language Smart Shopping List")}</h3>
          <div style="display:flex;gap:6px;margin-bottom:10px;">
            <input id="qwShopIn" class="input-field" style="flex:1;" placeholder="${T("أضف منتجاً (مثلاً: تفاح، جبن، عسل)...", "Add grocery item (e.g. apple, cheese, tea)...")}" onkeydown="if(event.key==='Enter') QW.addShopItem()" />
            <button type="button" class="navy" onclick="QW.addShopItem()">+ ${T("إضافة وترجمة", "Add & Translate")}</button>
          </div>
          <div class="proverb-list">
            ${wState.shopping.map((it) => `
              <div class="prov-item">
                <strong>🛒 ${esc(it.ar)}</strong>
                <div class="rad-ex" style="margin-top:4px;">
                  ${LANGS.map((l) => `<button type="button" class="mini" onclick="QW.speak('${esc(it[l.id] || it.ar).replace(/'/g, "\\'")}', '${l.id}')">${l.flag} ${esc(it[l.id] || "—")}</button>`).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>🖨️ ${T("بطاقات جيب PDF للطباعة + الساعة المكتبية + النسخة الشاملة", "Print Pocket Flashcards • Ambient Clock • Unified Full Backup")}</h3>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
            <button type="button" class="navy" onclick="QW.printPocketCards()">🖨️ ${T("توليد ورقة 16 بطاقة جيب A4 للطباعة (PDF)", "Generate 16 Printable Pocket Flashcards (PDF)")}</button>
            <button type="button" class="mini" onclick="QW.toggleSticky()">📝 ${T("إظهار/إخفاء ورقة الملاحظات اللاصقة العائمة", "Toggle Floating Quick Sticky Note")}</button>
            <button type="button" class="mini" onclick="QW.toggleAmbientClock()">🕰️ ${T("فتح الساعة المكتبية الفاخرة بملء الشاشة", "Open Fullscreen Ambient Study Clock")}</button>
            <button type="button" class="mini navy" onclick="QW.exportUnifiedFullBackup()">💾 ${T("تنزيل نسخة احتياطية شاملة لكل شيء في المنصة (1-Click)", "One-Click Unified Full Backup (All Data)")}</button>
          </div>
        </div>
      </div>
    `;
  }

  // ===================== PUBLIC API (window.QW) =====================
  const QW = {
    init(b) {
      bridge = b;
      renderGlobalUtilities();
    },
    renderWorldSuite,
    renderGlobalUtilities,
    speak,
    toggleBinaural,
    setTab(t) { activeTab = t; renderWorldSuite(); },
    setLang(l) { activeLang = l; renderWorldSuite(); },
    setNewsLvl(lvl) { activeNewsLevel = lvl; renderWorldSuite(); },
    toggleSticky() { stickyOpen = !stickyOpen; renderGlobalUtilities(); },
    saveSticky(v) { wState.stickyNote = v; saveWState(); },
    toggleAmbientClock() {
      clockOpen = !clockOpen;
      if (!clockOpen) clearInterval(clockInterval);
      renderGlobalUtilities();
    },
    logSpokenWords(n) { wState.spokenWordsToday += n; saveWState(); renderWorldSuite(); },
    runNatulangPrompt() {
      const sample = (pk().pyramids && pk().pyramids[activeLang] && pk().pyramids[activeLang][2]) || ["Bonjour!", "مرحباً"];
      toast(`🎧 Natulang: ${T("كيف تقول:", "Say:")} «${sample[1]}»...`, "info");
      setTimeout(() => speak(sample[0], activeLang), 2400);
    },
    superfluentRewrite() {
      const out = document.getElementById("qwSuperfluentOut");
      if (!out) return;
      out.innerHTML = `<div class="prov-item"><strong>✨ 3 بدائل طبيعية (Superfluent):</strong><div>👔 رسمي: <b class="ltr-text">L'addition, s'il vous plaît.</b></div><div>😊 طبيعي: <b class="ltr-text">On peut régler, s'il vous plaît ?</b></div><div>⚡ سريع: <b class="ltr-text">Je peux payer par carte ?</b></div></div>`;
    },
    printItalkiPrep() {
      const w = window.open("", "_blank", "width=760,height=850");
      if (!w) return;
      w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>خطة حصة المعلم — iTalki Prep</title><style>body{font-family:-apple-system,sans-serif;padding:34px;color:#10231b;}h1{color:#0f4c3a;border-bottom:2px solid #d9b36c;padding-bottom:8px;}</style></head><body><h1>خطة حصة المحادثة — Quinque Linguae</h1><p>اللغة المستهدفة: <strong>${langObj(activeLang).flag} ${langObj(activeLang).ar}</strong></p><h3>مواضيع مقترحة للنقاش (15 دقيقة):</h3><ol><li>تحدث عن روتينك الصباحي وقهوتك المفضلة.</li><li>صف آخر رواية أو أغنية استمتعت بها هذا الأسبوع.</li><li>تدريب عملي على الطلب في مقهى أو محطة قطار.</li></ol><script>window.print();</script></body></html>`);
      w.document.close();
    },
    exportSubstudyPodcast() {
      const blob = new Blob(["Quinque Linguae — Substudy Dialogue-Only Transcript\n\n" + (pk().tedTalks || []).map((t) => `${t.title}:\n${t.lines.join("\n")}`).join("\n\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "quinque-substudy-dialogue.txt"; a.click();
      toast("🎧 تم تصدير حوارات الفيديو الصافية!", "ok");
    },
    playGendered(gender) {
      const txt = (document.getElementById("qwForvoIn") || {}).value || "Guten Morgen";
      const l = langObj(activeLang);
      const a = new Audio(`/api/tts?text=${encodeURIComponent(txt)}&lang=${encodeURIComponent(l.code)}&gender=${gender}&prefer_human=0`);
      a.play().catch(() => speak(txt, activeLang));
    },
    playSpeechify() {
      const txt = ((document.getElementById("qwSpeechifyIn") || {}).value || "").trim();
      if (!txt) return toast(T("الصق مقالاً أو فقرة أولاً.", "Paste an article first."), "warn");
      speak(txt.slice(0, 480), activeLang, 0.94);
      toast("🔊 جاري القراءة بصوت راوٍ دافئ...", "ok");
    },
    enrollAnkiHubPack(packId) {
      const p = (pk().ankihubPacks || []).find((x) => x.id === packId);
      if (!p || !bridge || !bridge.addPhraseToBankAndSrs) return;
      p.items.forEach(([lid, tgt, ar]) => bridge.addPhraseToBankAndSrs(lid, tgt, tgt, ar, p.name));
      toast(`✅ تمت إضافة باقة «${p.name}» بالكامل إلى SRS!`, "ok");
    },
    parseRemNote() {
      const inp = document.getElementById("qwRemNoteIn");
      const raw = inp ? inp.value.trim() : "";
      if (!raw.includes("::")) return toast("استخدم الصيغة: الكلمة :: المعنى", "warn");
      const [tgt, mean] = raw.split("::").map((x) => x.trim());
      if (tgt && mean && bridge && bridge.addPhraseToBankAndSrs) {
        bridge.addPhraseToBankAndSrs(activeLang, tgt, tgt, mean, "RemNote");
        inp.value = "";
      }
    },
    rateBrainscape(n) { brainscapeIdx++; renderWorldSuite(); toast(`⭐ تقييم الثقة: ${n}/5`, "ok"); },
    pickMatch(pair, txt, lid) {
      if (lid !== "ar") speak(txt, lid);
      if (!matchSel) { matchSel = { pair, txt }; return; }
      if (matchSel.pair === pair && matchSel.txt !== txt) {
        matchDone[pair] = true;
        toast("✅ تطابق سريع!", "ok");
      }
      matchSel = null;
      renderWorldSuite();
    },
    analyzeStyleTone() {
      const txt = ((document.getElementById("qwDeepLIn") || {}).value || "").trim();
      const out = document.getElementById("qwDeepLOut");
      if (!txt || !out) return;
      const words = txt.split(/\s+/).filter(Boolean).length;
      const polite = /(bitte|please|s'il vous plaît|per favore|пожалуйста|请)/i.test(txt);
      const lvl = words >= 14 ? "B1+" : words >= 7 ? "A2" : "A1";
      out.innerHTML = `<div class="prov-item">
        <div>🎯 <strong>نبرة الكلام (Grammarly Tone):</strong> ${polite ? "😊 مهذّب وراقي" : "⚠️ مباشر — يُنصح بإضافة كلمة لطيفة مثل bitte / s'il vous plaît"}</div>
        <div>📏 <strong>مقياس الوضوح (Hemingway):</strong> ${words} كلمات • المستوى التقديري <b>${lvl}</b></div>
        <div>✨ <strong>بديل أدبي/رسمي (DeepL Write):</strong> <span class="ltr-text">${esc(txt)} (mit freundlichen Grüßen / cordialement)</span></div>
      </div>`;
    },
    toggleGrammarSrs(id) { wState.grammarDone[id] = !wState.grammarDone[id]; saveWState(); renderWorldSuite(); },
    plantTree() { wState.treesPlanted++; saveWState(); renderWorldSuite(); toast("🌲 نمت شجرة جديدة في حديقة تركيزك!", "ok"); },
    stampPassport(lid) { wState.passportStamps[lid] = !wState.passportStamps[lid]; saveWState(); renderWorldSuite(); },
    toggleQuest(id) { wState.questsDone[id] = !wState.questsDone[id]; saveWState(); },
    toggleRadio(url, city) {
      if (!radioAudio) return;
      if (activeRadioUrl === url) {
        radioAudio.pause(); activeRadioUrl = "";
        renderWorldSuite();
        return;
      }
      activeRadioUrl = url;
      radioAudio.src = url;
      radioAudio.play().catch(() => toast("قد يمنع Safari بعض محطات البث المباشر — جرّب محطة أخرى.", "warn"));
      if (window.QL) window.QL.notifyAudio({ title: `📻 Radio Garden: ${city}`, subtitle: "بث إذاعي حي مباشر", isPlaying: true });
      renderWorldSuite();
    },
    postMoment() {
      const inp = document.getElementById("qwMomentTxt");
      const txt = inp ? inp.value.trim() : "";
      if (!txt) return;
      wState.moments.unshift({ date: new Date().toLocaleDateString("ar-SA"), lang: activeLang, text: txt });
      saveWState();
      renderWorldSuite();
      toast("📸 تم حفظ لحظتك الثقافية في أرشيفك!", "ok");
    },
    setEnergy(e) { wState.energyMode = e; saveWState(); renderWorldSuite(); toast("🔋 تم ضبط خطة طاقتك اليوم!", "ok"); },
    setRetention(v) { wState.fsrsRetention = Number(v); saveWState(); renderWorldSuite(); },
    setReviewCap(v) { wState.reviewCap = Number(v); saveWState(); renderWorldSuite(); },
    stepWrapped(d) { wrappedSlide = (wrappedSlide + d + 3) % 3; renderWorldSuite(); },
    async addShopItem() {
      const inp = document.getElementById("qwShopIn");
      const txt = inp ? inp.value.trim() : "";
      if (!txt) return;
      toast("🛒 جاري ترجمة المنتج للغات الخمس...", "info");
      try {
        const res = await fetch(`/api/translate_all?text=${encodeURIComponent(txt)}`);
        const j = await res.json();
        const tr = (j && j.translations) || {};
        wState.shopping.unshift({
          ar: txt,
          de: (tr.de && tr.de.text) || txt,
          fr: (tr.fr && tr.fr.text) || txt,
          it: (tr.it && tr.it.text) || txt,
          ru: (tr.ru && tr.ru.text) || txt,
          zh: (tr.zh && tr.zh.text) || txt
        });
        saveWState();
        renderWorldSuite();
      } catch (e) {}
    },
    printPocketCards() {
      const vocab = (bridge && bridge.getAllVocab ? bridge.getAllVocab() : []).slice(0, 16);
      const w = window.open("", "_blank", "width=840,height=920");
      if (!w) return;
      w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>بطاقات جيب Quinque للطباعة</title><style>body{font-family:-apple-system,sans-serif;padding:18px;}h2{color:#0f4c3a;text-align:center;}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;}.card{border:1.5px dashed #0f4c3a;border-radius:10px;padding:12px;text-align:center;min-height:110px;display:flex;flex-direction:column;justify-content:center;}</style></head><body><h2>بطاقات جيب Quinque Linguae (جاهزة للقص والطباعة A4)</h2><div class="grid">${vocab.map((v) => `<div class="card"><strong style="font-size:1.05rem;">${esc(v.target)}</strong><small style="color:#666;margin:4px 0;">${esc(v.translit || "")}</small><div>${esc(v.meaning)}</div></div>`).join("")}</div><script>window.print();</script></body></html>`);
      w.document.close();
    },
    exportUnifiedFullBackup() {
      const bundle = {
        app: "quinque-linguae-unified-v25",
        exportedAt: new Date().toISOString(),
        main: bridge && bridge.getState ? bridge.getState() : {},
        lounge: JSON.parse(localStorage.getItem("quinque_lounge_state_v18") || "{}"),
        pro: JSON.parse(localStorage.getItem("quinque_pro_state_v17") || "{}"),
        lingq: JSON.parse(localStorage.getItem("quinque_lingq_words_v1") || "{}"),
        world91: wState
      };
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" }));
      a.download = `quinque-FULL-BACKUP-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      toast("💾 تم تنزيل النسخة الاحتياطية الشاملة لكل بيانات المنصة!", "ok");
    }
  };

  window.QW = QW;
})();
