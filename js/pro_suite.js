/* Quinque Linguae — Ultimate Flagship #50 Pro Suite Controller (#2,#4,#8,#31-#100) */
(function () {
  "use strict";

  const PRO_KEY = "quinque_pro_state_v17";
  const LANGS = [
    { id: "de", flag: "🇩🇪", name: "الألمانية", en: "German", code: "de-DE", color: "#d49b27" },
    { id: "zh", flag: "🇨🇳", name: "الصينية", en: "Mandarin", code: "zh-CN", color: "#d64545" },
    { id: "ru", flag: "🇷🇺", name: "الروسية", en: "Russian", code: "ru-RU", color: "#2b6cb0" },
    { id: "fr", flag: "🇫🇷", name: "الفرنسية", en: "French", code: "fr-FR", color: "#4f46e5" },
    { id: "it", flag: "🇮🇹", name: "الإيطالية", en: "Italian", code: "it-IT", color: "#0f766e" }
  ];

  const PINYIN_DICT = {
    nihao: "你好", xiexie: "谢谢", zaijian: "再见", qing: "请", duibuqi: "对不起",
    meiguanxi: "没关系", wo: "我", ni: "你", ta: "他", ai: "爱",
    zhongguo: "中国", beijing: "北京", shanghai: "上海", cha: "茶", kafei: "咖啡",
    shui: "水", pengyou: "朋友", laoshi: "老师", xuexi: "学习", mingtian: "明天",
    jintian: "今天", zaoshanghao: "早上好", wanan: "晚安", hen: "很", hao: "好",
    xihuan: "喜欢", kanshu: "看书", yinyue: "音乐", meili: "美丽", shijie: "世界"
  };

  let bridge = null;
  let pState = loadProState();
  let pomoInterval = null;
  let pomoSecs = 25 * 60;
  let pomoRunning = false;
  let eyesClosedRunning = false;
  let switchTimer = null;
  let switchSecs = 60;
  let switchScore = 0;
  let activeRecorder = null;
  let recChunks = [];
  let typingStart = null;
  let activeStrokeIdx = 0;

  function loadProState() {
    try {
      const r = JSON.parse(localStorage.getItem(PRO_KEY) || "{}");
      return {
        railTheme: r.railTheme || "emerald", // emerald | navy | burgundy | espresso | dark
        chartStyle: r.chartStyle || "classic", // classic | radar | rings | gauge | wave | bullseye | matrix | tiles
        ringStyle: r.ringStyle || "ring", // ring | dial | shield | hex | orb | pill | rosette | minimal
        labsSubtab: r.labsSubtab || "linguistics", // linguistics | memory | writing | immersion | personal
        fontScale: r.fontScale || 100,
        lineHeight: r.lineHeight || 1.6,
        cardOrder: Array.isArray(r.cardOrder) && r.cardOrder.length === 5 ? r.cardOrder : ["de", "zh", "ru", "fr", "it"],
        homeSecOrder: Array.isArray(r.homeSecOrder) && r.homeSecOrder.length === 3 ? r.homeSecOrder : ["mastery", "continue", "curriculum"],
        homeSecHidden: r.homeSecHidden || {},
        zenMode: false,
        mnemonics: r.mnemonics || [],
        journals: r.journals || [],
        voiceLogs: r.voiceLogs || [], // { date, lang, label, dataUrl }
        weeklyGoalMins: r.weeklyGoalMins || 210,
        streakFreezes: typeof r.streakFreezes === "number" ? r.streakFreezes : 2,
        tags: r.tags || [
          { tag: "#مقهى", phrase: "Un café crème, s'il vous plaît", lang: "fr" },
          { tag: "#سفر", phrase: "Wo ist der Hauptbahnhof?", lang: "de" },
          { tag: "#أدب", phrase: "Che bella serata!", lang: "it" }
        ],
        tutorNotes: r.tutorNotes || "",
        aiProvider: r.aiProvider || "gemini",
        aiKey: r.aiKey || "",
        studyHoursLog: r.studyHoursLog || { morning: 4, afternoon: 2, evening: 5 },
        activeLang: r.activeLang || "de",
        caseLang: r.caseLang || "de"
      };
    } catch (e) {
      return {
        railTheme: "emerald", chartStyle: "classic", ringStyle: "ring", labsSubtab: "linguistics", fontScale: 100, lineHeight: 1.6,
        cardOrder: ["de", "zh", "ru", "fr", "it"],
        homeSecOrder: ["mastery", "continue", "curriculum"],
        homeSecHidden: {},
        zenMode: false,
        mnemonics: [], journals: [], voiceLogs: [], weeklyGoalMins: 210, streakFreezes: 2,
        tags: [], tutorNotes: "", aiProvider: "gemini", aiKey: "",
        studyHoursLog: { morning: 4, afternoon: 2, evening: 5 }, activeLang: "de", caseLang: "de"
      };
    }
  }

  function saveProState() {
    try { localStorage.setItem(PRO_KEY, JSON.stringify(pState)); } catch (e) {}
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
  }

  function toast(msg, kind = "info") {
    if (bridge && bridge.showToast) bridge.showToast(msg, kind);
  }

  function pack() {
    return window.IMMERSION_PACK || {};
  }

  let showHomeCustomizer = false;
  let showChartStylePicker = false;

  function appState() {
    return bridge && bridge.getState ? bridge.getState() : { uiLang: "en", days: {}, srs: {}, minutesLogged: {}, romanceTimestamps: {}, studyDates: [], dailyActivity: {}, customPhrases: [], notebooks: {} };
  }

  function isAr() {
    return appState().uiLang === "ar";
  }

  function L(ar, en) {
    return isAr() ? ar : en;
  }

  function langLabel(l) {
    return isAr() ? l.name : l.en;
  }

  function speak(text, langId, rate = 1.0) {
    const l = LANGS.find((x) => x.id === langId) || LANGS[0];
    if (window.QuinqueAudio) window.QuinqueAudio.speak(text, l.code, rate);
    if (window.QL) window.QL.notifyAudio({ title: text.slice(0, 38), subtitle: `${l.flag} ${l.name}`, lang: langId, isPlaying: true });
  }

  // ===================== #82 ARC RAIL THEME + #87 TYPOGRAPHY + #85 ZEN =====================
  function applyVisualPrefs() {
    document.documentElement.setAttribute("data-rail", pState.railTheme || "emerald");
    document.documentElement.style.setProperty("--user-font-scale", `${pState.fontScale || 100}%`);
    document.documentElement.style.setProperty("--user-line-height", String(pState.lineHeight || 1.6));
    document.body.classList.toggle("zen-focus-mode", Boolean(pState.zenMode));
    document.querySelectorAll(".rail-swatch").forEach((el) => {
      el.classList.toggle("active", el.dataset.rail === pState.railTheme);
    });
  }

  // ===================== #61–#70 LIVE POLYGLOT MASTERY BENTO WIDGET =====================
  function computeMasteryData() {
    const st = appState();
    const perLang = {};
    let totalDone = 0;
    const totalPossible = 28 * 5;

    for (const l of LANGS) {
      let done = 0;
      for (let d = 1; d <= 28; d++) {
        if (st.days && st.days[d] && st.days[d][l.id]) done++;
      }
      totalDone += done;
      const mins = (st.minutesLogged && st.minutesLogged[l.id]) || 0;
      const pct = Math.min(100, Math.round((done / 28) * 100));
      const cefr = pct >= 85 ? "B1+" : pct >= 55 ? "A2+" : pct >= 25 ? "A2" : "A1";
      perLang[l.id] = { done, mins, pct, cefr };
    }

    const srsCount = Object.keys(st.srs || {}).length;
    const loungeStats = window.QL ? window.QL.getStats() : { pagesRead: 0, listeningSecs: 0, favoritesCount: 0 };
    const overallPct = Math.min(100, Math.round((totalDone / totalPossible) * 100));
    const overallCefr = overallPct >= 80 ? "B1" : overallPct >= 45 ? "A2" : "A1+";
    const coveragePct = Math.min(96, Math.round(28 + overallPct * 0.55 + Math.min(15, srsCount * 0.15)));

    // Weakest language alert (#66)
    let minLang = LANGS[0];
    let maxDone = -1;
    let minDone = 999;
    for (const l of LANGS) {
      if (perLang[l.id].done < minDone) { minDone = perLang[l.id].done; minLang = l; }
      if (perLang[l.id].done > maxDone) maxDone = perLang[l.id].done;
    }
    const balanceAlert = maxDone - minDone >= 2
      ? L(`تنبيه التوازن: ${minLang.flag} ${minLang.name} متأخرة بـ ${maxDone - minDone} جلسة — خصّص لها 10 دقائق اليوم.`, `Balance Alert: ${minLang.flag} ${minLang.en} is behind by ${maxDone - minDone} sessions — try 10 mins today.`)
      : L("توازن ممتاز بين اللغات الخمس! ✨", "Great balance across all 5 languages! ✨");

    // Romance Guard Ring (#64)
    const now = Date.now();
    const frTs = st.romanceTimestamps && st.romanceTimestamps.fr;
    const itTs = st.romanceTimestamps && st.romanceTimestamps.it;
    const recentTs = Math.max(frTs || 0, itTs || 0);
    const elapsedMin = recentTs ? Math.floor((now - recentTs) / 60000) : 60;
    const guardRem = recentTs && elapsedMin < 60 ? 60 - elapsedMin : 0;

    return { perLang, overallPct, overallCefr, coveragePct, totalDone, srsCount, loungeStats, balanceAlert, guardRem };
  }

  const RING_STYLES = [
    { id: "ring", icon: "⭕", ar: "حلقة", en: "Ring" },
    { id: "dial", icon: "🧭", ar: "عدّاد سويسري", en: "Swiss Dial" },
    { id: "shield", icon: "🛡️", ar: "درع ملكي", en: "Royal Shield" },
    { id: "hex", icon: "💎", ar: "سداسي", en: "Hexagon" },
    { id: "orb", icon: "🌊", ar: "كرة مائية", en: "Liquid Orb" },
    { id: "pill", icon: "🔋", ar: "كبسولة", en: "Glass Pill" },
    { id: "rosette", icon: "🌟", ar: "ميدالية", en: "Medallion" },
    { id: "minimal", icon: "🧊", ar: "زجاجي أنيق", en: "Minimal Tile" }
  ];

  function buildOverallBadge(rStyle, m) {
    const pct = m.overallPct || 0;
    const cefr = m.overallCefr || "A1+";
    const ratio = Math.max(0.06, pct / 100);

    // 1. Classic Ring
    if (rStyle === "ring") {
      const r = 46, circ = 2 * Math.PI * r, off = circ * (1 - ratio);
      return `
        <div class="pm-ring-wrap" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <svg viewBox="0 0 112 112" class="pm-donut">
            <circle cx="56" cy="56" r="${r}" class="pm-track"></circle>
            <circle cx="56" cy="56" r="${r}" class="pm-fill" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"></circle>
          </svg>
          <div class="pm-ring-center">
            <div class="pm-pct">${pct}%</div>
            <div class="pm-cefr">${cefr}</div>
          </div>
        </div>`;
    }

    // 2. Swiss Chronograph Dial (24 gold tick marks + arc)
    if (rStyle === "dial") {
      const r = 42, circ = 2 * Math.PI * r, off = circ * (1 - ratio);
      const ticks = Array.from({ length: 24 }, (_, i) => {
        const a = (i * 15) * Math.PI / 180;
        const r1 = i % 6 === 0 ? 48 : 50;
        const r2 = 54;
        return `<line x1="${(56 + Math.cos(a) * r1).toFixed(1)}" y1="${(56 + Math.sin(a) * r1).toFixed(1)}" x2="${(56 + Math.cos(a) * r2).toFixed(1)}" y2="${(56 + Math.sin(a) * r2).toFixed(1)}" stroke="${i % 6 === 0 ? "#d9b36c" : "rgba(15,76,58,0.28)"}" stroke-width="${i % 6 === 0 ? 2 : 1.2}" stroke-linecap="round"/>`;
      }).join("");
      return `
        <div class="pm-ring-wrap pm-badge-dial" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <svg viewBox="0 0 112 112" class="pm-badge-svg">
            <circle cx="56" cy="56" r="54" fill="rgba(15,76,58,0.04)" stroke="rgba(217,179,108,0.45)" stroke-width="1.2"/>
            ${ticks}
            <circle cx="56" cy="56" r="${r}" fill="none" stroke="rgba(15,76,58,0.1)" stroke-width="6"/>
            <circle cx="56" cy="56" r="${r}" fill="none" stroke="url(#pmDialG)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 56 56)"/>
            <defs><linearGradient id="pmDialG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f4c3a"/><stop offset="100%" stop-color="#d9b36c"/></linearGradient></defs>
          </svg>
          <div class="pm-ring-center">
            <div class="pm-pct">${pct}%</div>
            <div class="pm-cefr">${cefr}</div>
          </div>
        </div>`;
    }

    // 3. Royal Academic Crest Shield
    if (rStyle === "shield") {
      const fillH = Math.max(16, Math.round(pct * 0.92));
      return `
        <div class="pm-ring-wrap" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <svg viewBox="0 0 112 118" class="pm-badge-svg">
            <defs>
              <clipPath id="pmShieldClip"><path d="M56 8 L98 22 V58 C98 86 78 103 56 112 C34 103 14 86 14 58 V22 Z"/></clipPath>
              <linearGradient id="pmShieldBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f4c3a"/><stop offset="100%" stop-color="#14213d"/></linearGradient>
            </defs>
            <path d="M56 8 L98 22 V58 C98 86 78 103 56 112 C34 103 14 86 14 58 V22 Z" fill="url(#pmShieldBg)" stroke="#d9b36c" stroke-width="3"/>
            <rect x="10" y="${112 - fillH}" width="92" height="${fillH + 4}" fill="rgba(217,179,108,0.22)" clip-path="url(#pmShieldClip)"/>
            <path d="M56 14 L92 26 V57 C92 81 74 96 56 105 C38 96 20 81 20 57 V26 Z" fill="none" stroke="rgba(243,220,157,0.45)" stroke-width="1"/>
          </svg>
          <div class="pm-ring-center">
            <div class="pm-pct" style="color:#fff;">${pct}%</div>
            <div class="pm-cefr" style="background:rgba(217,179,108,0.28);color:#fde8b2;">${cefr}</div>
          </div>
        </div>`;
    }

    // 4. Precision Hexagon Gem
    if (rStyle === "hex") {
      const perim = 282;
      const off = perim * (1 - ratio);
      return `
        <div class="pm-ring-wrap" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <svg viewBox="0 0 112 112" class="pm-badge-svg">
            <polygon points="56,7 99,31 99,81 56,105 13,81 13,31" fill="rgba(15,76,58,0.06)" stroke="rgba(15,76,58,0.16)" stroke-width="6" stroke-linejoin="round"/>
            <polygon points="56,7 99,31 99,81 56,105 13,81 13,31" fill="none" stroke="#0f4c3a" stroke-width="6" stroke-linejoin="round" stroke-dasharray="${perim}" stroke-dashoffset="${off.toFixed(1)}"/>
          </svg>
          <div class="pm-ring-center">
            <div class="pm-pct">${pct}%</div>
            <div class="pm-cefr">${cefr}</div>
          </div>
        </div>`;
    }

    // 5. Liquid Crystal Orb (animated wave fill)
    if (rStyle === "orb") {
      const topPct = Math.max(12, Math.min(82, 82 - pct * 0.7));
      return `
        <div class="pm-orb-wrap" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <div class="pm-orb-wave" style="top:${topPct}%;"></div>
          <div class="pm-orb-wave wave2" style="top:${topPct + 3}%;"></div>
          <div class="pm-ring-center" style="z-index:2;">
            <div class="pm-pct">${pct}%</div>
            <div class="pm-cefr">${cefr}</div>
          </div>
        </div>`;
    }

    // 6. Executive Deep-Emerald Pill Meter
    if (rStyle === "pill") {
      return `
        <div class="pm-pill-badge" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <div class="pm-pb-top">
            <span class="pm-pb-pct">${pct}%</span>
            <span class="pm-pb-cefr">${cefr}</span>
          </div>
          <div class="pm-pb-track"><div class="pm-pb-fill" style="width:${Math.max(10, pct)}%;"></div></div>
          <div class="pm-pb-sub">5 LANGUAGES</div>
        </div>`;
    }

    // 7. 5-Language Gold Rosette Medallion
    if (rStyle === "rosette") {
      const stars = LANGS.map((l, i) => {
        const a = (-90 + i * 72) * Math.PI / 180;
        const sx = (56 + Math.cos(a) * 46).toFixed(1);
        const sy = (56 + Math.sin(a) * 46).toFixed(1);
        return `<circle cx="${sx}" cy="${sy}" r="5.5" fill="${l.color}" stroke="#fcfbf7" stroke-width="1.8"/>`;
      }).join("");
      return `
        <div class="pm-ring-wrap" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
          <svg viewBox="0 0 112 112" class="pm-badge-svg">
            <circle cx="56" cy="56" r="46" fill="rgba(217,179,108,0.12)" stroke="#d9b36c" stroke-width="2.2" stroke-dasharray="4 3"/>
            <circle cx="56" cy="56" r="36" fill="var(--paper)" stroke="#0f4c3a" stroke-width="2.5"/>
            ${stars}
          </svg>
          <div class="pm-ring-center">
            <div class="pm-pct" style="font-size:1.22rem;">${pct}%</div>
            <div class="pm-cefr">${cefr}</div>
          </div>
        </div>`;
    }

    // 8. Minimalist Editorial Frosted-Glass Square Tile
    return `
      <div class="pm-min-tile" onclick="QP.cycleRingStyle()" title="${L("اضغط لتبديل شكل المؤشر", "Click to cycle badge style")}">
        <div class="pm-mt-cefr">${cefr}</div>
        <div class="pm-mt-pct">${pct}%</div>
        <div class="pm-mt-bar"><span style="width:${Math.max(12, pct)}%;"></span></div>
      </div>`;
  }

  const CHART_STYLES = [
    { id: "classic", icon: "⭕", ar: "الحلقة + الأعمدة", en: "Ring + Bars" },
    { id: "radar", icon: "🕸️", ar: "رادار خماسي", en: "5-Axis Radar" },
    { id: "rings", icon: "🫧", ar: "5 حلقات", en: "5 Mini Rings" },
    { id: "gauge", icon: "🌈", ar: "قوس الماستري", en: "Speed Arc" },
    { id: "wave", icon: "🌊", ar: "الموجة", en: "Area Wave" },
    { id: "bullseye", icon: "💎", ar: "حلقات متداخلة", en: "Nested Rings" },
    { id: "matrix", icon: "🧱", ar: "إكوالايزر", en: "LED Matrix" },
    { id: "tiles", icon: "🏆", ar: "بطاقات زجاجية", en: "Glass Tiles" }
  ];

  function buildMasteryVisual(style, m) {
    const vals = LANGS.map((l) => Math.max(8, m.perLang[l.id].pct)); // subtle visual baseline even at 0%

    // 1. Classic Ring + 5 Vertical Capsule Bars
    if (style === "classic") {
      return `
        <div class="pm-bars">
          ${LANGS.map((l) => {
            const info = m.perLang[l.id];
            const h = Math.max(14, info.pct);
            return `
              <div class="pm-bar-col" title="${langLabel(l)}: ${info.done}/28 (${info.cefr})">
                <div class="pm-bar-val">${info.pct}%</div>
                <div class="pm-bar-track"><div class="pm-bar-fill" style="height:${h}%; background:${l.color};"></div></div>
                <div class="pm-bar-lbl">${l.flag} <span>${info.cefr}</span></div>
              </div>
            `;
          }).join("")}
        </div>`;
    }

    // 2. 5-Axis Pentagon Spider Radar SVG
    if (style === "radar") {
      const cx = 130, cy = 82, maxR = 58;
      const pt = (idx, ratio) => {
        const ang = (-Math.PI / 2) + (idx * 2 * Math.PI / 5);
        return [cx + Math.cos(ang) * maxR * ratio, cy + Math.sin(ang) * maxR * ratio];
      };
      const grids = [0.33, 0.66, 1.0].map((r) => {
        const pts = LANGS.map((_, i) => pt(i, r).map((n) => n.toFixed(1)).join(",")).join(" ");
        return `<polygon points="${pts}" class="radar-grid"/>`;
      }).join("");
      const axes = LANGS.map((_, i) => {
        const [x, y] = pt(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="radar-axis"/>`;
      }).join("");
      const dataPts = LANGS.map((l, i) => pt(i, Math.max(0.18, m.perLang[l.id].pct / 100)).map((n) => n.toFixed(1)).join(",")).join(" ");
      const dots = LANGS.map((l, i) => {
        const [x, y] = pt(i, Math.max(0.18, m.perLang[l.id].pct / 100));
        const [lx, ly] = pt(i, 1.24);
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${l.color}" stroke="#fff" stroke-width="1.5"/>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" class="radar-lbl">${l.flag} ${m.perLang[l.id].pct}%</text>
        `;
      }).join("");
      return `<div class="pm-viz-center"><svg viewBox="0 0 260 164" class="pm-radar-svg">${grids}${axes}<polygon points="${dataPts}" class="radar-poly"/>${dots}</svg></div>`;
    }

    // 3. 5 Side-by-Side Circular Language Rings
    if (style === "rings") {
      const r = 22, c = 2 * Math.PI * r;
      return `
        <div class="pm-mini-rings">
          ${LANGS.map((l) => {
            const info = m.perLang[l.id];
            const off = c * (1 - Math.max(0.08, info.pct / 100));
            return `
              <div class="pm-mr-item" title="${langLabel(l)}: ${info.done}/28">
                <div class="pm-mr-wrap">
                  <svg viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="${r}" class="pm-track" stroke-width="5.5"></circle>
                    <circle cx="28" cy="28" r="${r}" fill="none" stroke="${l.color}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 28 28)"></circle>
                  </svg>
                  <span class="pm-mr-flag">${l.flag}</span>
                </div>
                <div class="pm-mr-pct">${info.pct}%</div>
                <div class="pm-mr-cefr">${info.cefr}</div>
              </div>
            `;
          }).join("")}
        </div>`;
    }

    // 4. Semi-Circular Speedometer Arc + 5 Sleek Horizontal Ribbons
    if (style === "gauge") {
      const r = 56, halfC = Math.PI * r;
      const off = halfC * (1 - Math.max(0.08, m.overallPct / 100));
      return `
        <div class="pm-gauge-layout">
          <div class="pm-arc-box">
            <svg viewBox="0 0 140 82" class="pm-arc-svg">
              <path d="M 14 70 A 56 56 0 0 1 126 70" fill="none" stroke="rgba(15,76,58,0.12)" stroke-width="10" stroke-linecap="round"/>
              <path d="M 14 70 A 56 56 0 0 1 126 70" fill="none" stroke="url(#pmArcGrad)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${halfC.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
              <defs><linearGradient id="pmArcGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0f4c3a"/><stop offset="100%" stop-color="#d9b36c"/></linearGradient></defs>
              <text x="70" y="56" text-anchor="middle" class="arc-val-txt">${m.overallPct}%</text>
              <text x="70" y="72" text-anchor="middle" class="arc-sub-txt">${m.overallCefr}</text>
            </svg>
          </div>
          <div class="pm-ribbons">
            ${LANGS.map((l) => {
              const info = m.perLang[l.id];
              return `
                <div class="pm-rib-row">
                  <span class="pm-rib-lbl">${l.flag} ${info.cefr}</span>
                  <div class="pm-rib-track"><div class="pm-rib-fill" style="width:${Math.max(8, info.pct)}%; background:${l.color};"></div></div>
                  <span class="pm-rib-val">${info.pct}%</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>`;
    }

    // 5. Smooth Glowing Area Spline Wave SVG
    if (style === "wave") {
      const xs = [20, 75, 130, 185, 240];
      const ys = vals.map((v) => 104 - (v / 100) * 78);
      let d = `M ${xs[0]} ${ys[0]}`;
      for (let i = 0; i < xs.length - 1; i++) {
        const mx = (xs[i] + xs[i + 1]) / 2;
        d += ` C ${mx} ${ys[i]}, ${mx} ${ys[i + 1]}, ${xs[i + 1]} ${ys[i + 1]}`;
      }
      const areaD = `${d} L ${xs[4]} 114 L ${xs[0]} 114 Z`;
      return `
        <div class="pm-viz-center">
          <svg viewBox="0 0 260 136" class="pm-wave-svg">
            <defs>
              <linearGradient id="pmWaveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0f766e" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#0f766e" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            <path d="${areaD}" fill="url(#pmWaveFill)"/>
            <path d="${d}" fill="none" stroke="#0f4c3a" stroke-width="3" stroke-linecap="round"/>
            ${LANGS.map((l, i) => `
              <circle cx="${xs[i]}" cy="${ys[i].toFixed(1)}" r="5" fill="${l.color}" stroke="#fff" stroke-width="2"/>
              <text x="${xs[i]}" y="130" text-anchor="middle" class="radar-lbl">${l.flag} ${m.perLang[l.id].pct}%</text>
            `).join("")}
          </svg>
        </div>`;
    }

    // 6. Apple-Watch-Style 5 Concentric Nested Rings (Bullseye)
    if (style === "bullseye") {
      const radii = [62, 52, 42, 32, 22];
      return `
        <div class="pm-bullseye-wrap">
          <svg viewBox="0 0 148 148" class="pm-bullseye-svg">
            ${LANGS.map((l, i) => {
              const r = radii[i], c = 2 * Math.PI * r;
              const off = c * (1 - Math.max(0.1, m.perLang[l.id].pct / 100));
              return `
                <circle cx="74" cy="74" r="${r}" fill="none" stroke="rgba(15,76,58,0.1)" stroke-width="7"/>
                <circle cx="74" cy="74" r="${r}" fill="none" stroke="${l.color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 74 74)"/>
              `;
            }).join("")}
            <text x="74" y="79" text-anchor="middle" class="arc-val-txt" style="font-size:15px;">${m.overallPct}%</text>
          </svg>
          <div class="pm-bull-legend">
            ${LANGS.map((l) => `<div><span class="bull-dot" style="background:${l.color};"></span>${l.flag} ${langLabel(l)} <b>${m.perLang[l.id].pct}%</b></div>`).join("")}
          </div>
        </div>`;
    }

    // 7. Segmented Illuminated Equalizer LED Matrix
    if (style === "matrix") {
      return `
        <div class="pm-matrix">
          ${LANGS.map((l) => {
            const info = m.perLang[l.id];
            const lit = Math.max(1, Math.round(info.pct / 10));
            const cells = Array.from({ length: 10 }, (_, idx) => {
              const active = (10 - idx) <= lit;
              return `<span class="mx-seg ${active ? "lit" : ""}" style="${active ? `background:${l.color};` : ""}"></span>`;
            }).join("");
            return `
              <div class="mx-col">
                <div class="pm-bar-val">${info.pct}%</div>
                <div class="mx-stack">${cells}</div>
                <div class="pm-bar-lbl">${l.flag} <span>${info.cefr}</span></div>
              </div>
            `;
          }).join("")}
        </div>`;
    }

    // 8. 5 Frosted-Glass Flag-Accented Mini-KPI Cards
    return `
      <div class="pm-glass-tiles">
        ${LANGS.map((l) => {
          const info = m.perLang[l.id];
          return `
            <div class="pm-gtile" style="--gt-accent:${l.color};">
              <div class="pm-gt-flag">${l.flag}</div>
              <div class="pm-gt-pct">${info.pct}%</div>
              <div class="pm-gt-cefr">${info.cefr}</div>
              <div class="pm-gt-sub">${info.done}/28</div>
            </div>
          `;
        }).join("")}
      </div>`;
  }

  function renderMasteryBento() {
    const host = document.getElementById("polyglotMasteryBento");
    if (!host) return;
    const m = computeMasteryData();
    const style = pState.chartStyle || "classic";
    const rStyle = pState.ringStyle || "ring";
    const listenMins = Math.round((m.loungeStats.listeningSecs || 0) / 60);

    host.innerHTML = `
      <div class="pm-bento-card">
        <div class="pm-bento-top-bar">
          <div class="pm-kicker">${L("مؤشر الإتقان الخماسي • POLYGLOT MASTERY", "POLYGLOT MASTERY • LIVE 5-LANGUAGE INDEX")}</div>
          <div class="pm-top-tools">
            <button type="button" class="mini ${showChartStylePicker ? "navy" : ""}" onclick="QP.toggleChartStylePicker()">🎨 ${L("تغيير شكل المؤشر (8×8)", "Chart Styles (8×8)")}</button>
            <button type="button" class="mini" onclick="QP.printWeeklyReport()">🖨️ ${L("تقرير أسبوعي", "Weekly PDF")}</button>
            <button type="button" class="mini" onclick="QP.openCmdPalette()">⌘K ${L("بحث سريع", "Search")}</button>
            <button type="button" class="mini navy" onclick="switchView('lounge')">📖 ${L("الصالون الثقافي", "Lounge")}</button>
          </div>
        </div>

        ${showChartStylePicker ? `
        <div class="pm-style-bar">
          <div class="pm-style-row">
            <span class="pm-style-lbl">🎯 ${L("الدائرة الرئيسية:", "Main Badge:")}</span>
            <div class="pm-style-pills">
              ${RING_STYLES.map((rs) => `
                <button type="button" class="pm-st-pill ${rStyle === rs.id ? "active" : ""}" onclick="QP.setRingStyle('${rs.id}')">
                  ${rs.icon} ${isAr() ? rs.ar : rs.en}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="pm-style-row">
            <span class="pm-style-lbl">📊 ${L("مخطط اللغات الخمس:", "5-Lang Chart:")}</span>
            <div class="pm-style-pills">
              ${CHART_STYLES.map((cs) => `
                <button type="button" class="pm-st-pill ${style === cs.id ? "active" : ""}" onclick="QP.setChartStyle('${cs.id}')">
                  ${cs.icon} ${isAr() ? cs.ar : cs.en}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
        ` : ""}

        <div class="pm-bento-grid3">
          <div class="pm-col-badge">
            ${buildOverallBadge(rStyle, m)}
          </div>

          <div class="pm-col-info">
            <h3 class="pm-title">${L("تقدّمك الحي في اللغات الخمس", "Your Live 5-Language Progress")}</h3>
            <div class="pm-chips">
              <span class="pm-chip">📊 ${L("التغطية اليومية", "Coverage")}: <strong>${m.coveragePct}%</strong></span>
              <span class="pm-chip">📖 ${L("الصفحات", "Pages")}: <strong>${m.loungeStats.pagesRead}</strong></span>
              <span class="pm-chip">🎧 ${L("الاستماع", "Audio")}: <strong>${listenMins} ${L("د", "m")}</strong></span>
              <span class="pm-chip ${m.guardRem > 0 ? "warn" : "ok"}">🛡️ ${L("فاصل FR/IT", "FR/IT Guard")}: <strong>${m.guardRem > 0 ? L(`${m.guardRem} د`, `${m.guardRem}m`) : L("آمن ✓", "Clear ✓")}</strong></span>
            </div>
            <div class="pm-alert-line">${esc(m.balanceAlert)}</div>
          </div>

          <div class="pm-col-chart">
            ${buildMasteryVisual(style, m)}
          </div>
        </div>
      </div>
    `;

    // Update live Romance Guard pill in Arc sidebar
    const rg = document.getElementById("arcGuardStatus");
    if (rg) {
      rg.textContent = m.guardRem > 0
        ? L(`⏳ فاصل FR/IT: ${m.guardRem}د`, `⏳ FR/IT Guard: ${m.guardRem}m`)
        : L(`🛡️ فاصل FR/IT: آمن`, `🛡️ FR/IT Guard: Clear`);
    }

    renderHomeCustomizer();
    renderContinueLounge();
    applyHomeSectionOrder();
    applyCardOrdering();
  }

  // #90 VISIBLE HOME SCREEN CUSTOMIZATION & CARD REORDERING RIGHT ON HOME!
  function renderHomeCustomizer() {
    const host = document.getElementById("homeCustomizeBar");
    if (!host) return;
    const secNames = {
      mastery: L("📊 لوحة الإتقان الخماسي (Polyglot Mastery)", "📊 Polyglot Mastery Dashboard"),
      continue: L("📖 بطاقة المتابعة السريعة للروايات والأغاني", "📖 Quick Continue Novels & Songs Card"),
      curriculum: L("📚 منهج الـ 28 يوماً وبطاقات اللغات الخمس", "📚 28-Day Curriculum & 5 Language Cards")
    };
    const order = pState.homeSecOrder || ["mastery", "continue", "curriculum"];
    host.innerHTML = `
      <div class="home-cust-bar">
        <span class="subtitle" style="margin:0;">${L("رتّب أقسام الشاشة الرئيسية وبطاقات اللغات الخمس كما يناسب روتينك.", "Customize your Home screen sections & 5-language card order.")}</span>
        <button type="button" class="mini ${showHomeCustomizer ? "navy" : ""}" onclick="QP.toggleHomeCustomizer()">
          🔀 ${L("تخصيص وترتيب بطاقات الرئيسية", "Customize & Reorder Home Cards")}
        </button>
      </div>
      ${showHomeCustomizer ? `
        <div class="home-cust-panel">
          <strong>1. ${L("ترتيب وإظهار/إخفاء أقسام الشاشة الرئيسية:", "Reorder & Show/Hide Home Sections:")}</strong>
          <div class="hc-sec-list">
            ${order.map((secId, idx) => {
              const hidden = Boolean(pState.homeSecHidden && pState.homeSecHidden[secId]);
              return `
                <div class="hc-sec-row">
                  <span>${secNames[secId] || secId}</span>
                  <div style="display:flex;gap:5px;">
                    <button type="button" class="mini" ${idx === 0 ? "disabled" : ""} onclick="QP.moveHomeSection('${secId}', -1)">↑</button>
                    <button type="button" class="mini" ${idx === order.length - 1 ? "disabled" : ""} onclick="QP.moveHomeSection('${secId}', 1)">↓</button>
                    <button type="button" class="mini ${hidden ? "" : "navy"}" onclick="QP.toggleHomeSection('${secId}')">${hidden ? L("مخفي — إظهار", "Hidden — Show") : L("ظاهر ✓", "Visible ✓")}</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <strong>2. ${L("ترتيب بطاقات اللغات الخمس:", "Reorder the 5 Language Cards:")}</strong>
          <div class="hc-lang-chips">
            ${(pState.cardOrder || ["de", "zh", "ru", "fr", "it"]).map((lid, idx) => {
              const l = LANGS.find((x) => x.id === lid) || LANGS[0];
              return `
                <span class="hc-lang-chip">
                  <span>${idx + 1}. ${l.flag} ${langLabel(l)}</span>
                  <button type="button" class="mini" ${idx === 0 ? "disabled" : ""} onclick="QP.moveLangCard('${lid}', -1)">‹</button>
                  <button type="button" class="mini" ${idx === 4 ? "disabled" : ""} onclick="QP.moveLangCard('${lid}', 1)">›</button>
                </span>
              `;
            }).join("")}
          </div>
        </div>
      ` : ""}
    `;
  }

  function renderContinueLounge() {
    const host = document.getElementById("homeContinueLounge");
    if (!host) return;
    host.innerHTML = `
      <div class="continue-lounge-card">
        <div>
          <strong style="font-size:0.95rem;">📖 ${L("أكمل الاستمتاع في الصالون الثقافي", "Continue in the Cultural Lounge")}</strong>
          <div class="subtitle" style="margin:2px 0 0;">${L("500 رواية بمجلدات كاملة مرتّبة حسب مستواك + 500 أغنية كاملة بكاريوكي ملوّن كلمةً بكلمة.", "500 full-volume novels sorted A1→C1 + 500 full songs with word-by-word colored karaoke.")}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="mini navy" onclick="QL.setSubtab('novels'); switchView('lounge')">📖 ${L("أكمل القراءة", "Continue Reading")}</button>
          <button type="button" class="mini" onclick="QL.setSubtab('songs'); switchView('lounge')">🎵 ${L("صالون الأغاني", "Songs Lounge")}</button>
        </div>
      </div>
    `;
  }

  function applyHomeSectionOrder() {
    const view = document.getElementById("curriculumView");
    if (!view) return;
    const map = {
      mastery: document.getElementById("polyglotMasteryBento"),
      continue: document.getElementById("homeContinueLounge"),
      curriculum: document.getElementById("homeCurriculumSection")
    };
    const order = pState.homeSecOrder || ["mastery", "continue", "curriculum"];
    order.forEach((secId) => {
      const el = map[secId];
      if (!el) return;
      el.classList.toggle("hidden", Boolean(pState.homeSecHidden && pState.homeSecHidden[secId]));
      view.appendChild(el);
    });
  }

  function applyCardOrdering() {
    const grid = document.getElementById("cardsGrid");
    if (!grid || !pState.cardOrder) return;
    const cards = Array.from(grid.children);
    if (cards.length < 5) return;
    pState.cardOrder.forEach((langId) => {
      const match = cards.find((c) => c.dataset && c.dataset.lang === langId);
      if (match) grid.appendChild(match);
    });
  }

  // ===================== #81 UNIVERSAL ⌘K COMMAND PALETTE =====================
  function openCmdPalette() {
    const modal = document.getElementById("cmdPaletteModal");
    if (!modal) return;
    modal.classList.add("open");
    const inp = document.getElementById("cmdPaletteInput");
    if (inp) {
      inp.value = "";
      setTimeout(() => inp.focus(), 40);
    }
    filterCmdPalette("");
  }

  function closeCmdPalette() {
    const modal = document.getElementById("cmdPaletteModal");
    if (modal) modal.classList.remove("open");
  }

  function filterCmdPalette(query) {
    const host = document.getElementById("cmdPaletteResults");
    if (!host) return;
    const q = String(query || "").trim().toLowerCase();
    const items = [
      { icon: "📚", label: "المنهج اليومي (28 يوم × 5 لغات)", sub: "Curriculum", action: "switchView('curriculum')" },
      { icon: "📖", label: "الصالون الثقافي — 500 رواية كلاسيكية ومعاصرة", sub: "Cultural Lounge • Novels", action: "QL.setSubtab('novels'); switchView('lounge')" },
      { icon: "🎵", label: "صالون الأغاني — 500 أغنية بكاريوكي متوهّج #P19", sub: "Cultural Lounge • Songs", action: "QL.setSubtab('songs'); switchView('lounge')" },
      { icon: "🧪", label: "مختبر اللغويات المقارنة + المترجم الخماسي (#31–#40)", sub: "Pro Labs • Linguistics", action: "QP.setLabsSubtab('linguistics'); switchView('labs')" },
      { icon: "🧠", label: "ذاكرة FSRS المتقدمة + المراجعة الصوتية بعيون مغلقة (#41–#50)", sub: "Pro Labs • FSRS Memory", action: "QP.setLabsSubtab('memory'); switchView('labs')" },
      { icon: "✍️", label: "استوديو الكتابة: رسم الصينية + الخط الروسي + Pinyin (#51–#60)", sub: "Pro Labs • Writing", action: "QP.setLabsSubtab('writing'); switchView('labs')" },
      { icon: "🌍", label: "الانغماس الثقافي: قوائم المطاعم + جولات العواصم الخمس (#71–#80)", sub: "Pro Labs • Cultural Immersion", action: "QP.setLabsSubtab('immersion'); switchView('labs')" },
      { icon: "🏆", label: "التخصيص والإنجاز: تسجيل صوتي اليوم 1→90 + بطاقة إنجاز (#91–#100)", sub: "Pro Labs • Personalization", action: "QP.setLabsSubtab('personal'); switchView('labs')" },
      { icon: "🧘", label: "تفعيل / إيقاف وضع التركيز الكامل (Zen Mode #85)", sub: "Focus Mode", action: "QP.toggleZen()" },
      { icon: "🖨️", label: "طباعة التقرير الأسبوعي الفاخر PDF (#63)", sub: "Executive Report", action: "QP.printWeeklyReport()" }
    ];

    // Add matching novels & songs from CULTURAL_LIBRARY
    const lib = window.CULTURAL_LIBRARY || { novels: [], songs: [] };
    if (q.length >= 2) {
      (lib.novels || []).filter((n) => n.title.toLowerCase().includes(q) || (n.arTitle || "").includes(q) || (n.author || "").toLowerCase().includes(q)).slice(0, 6).forEach((n) => {
        items.push({ icon: "📖", label: `${n.title} — ${n.arTitle || ""}`, sub: `رواية (${n.author})`, action: `QL.jumpToNovel('${n.lang}', '${n.id}')` });
      });
      (lib.songs || []).filter((s) => s.title.toLowerCase().includes(q) || (s.artist || "").toLowerCase().includes(q)).slice(0, 6).forEach((s) => {
        items.push({ icon: "🎵", label: `${s.title} — ${s.artist}`, sub: `أغنية (${s.year})`, action: `QL.jumpToSong('${s.lang}', '${s.id}')` });
      });
    }

    const filtered = q ? items.filter((it) => (it.label + " " + it.sub).toLowerCase().includes(q)) : items;
    host.innerHTML = filtered.slice(0, 14).map((it) => `
      <button type="button" class="cmd-item" onclick="QP.closeCmdPalette(); ${it.action}">
        <span class="cmd-ico">${it.icon}</span>
        <div>
          <div class="cmd-lbl">${esc(it.label)}</div>
          <div class="cmd-sub">${esc(it.sub)}</div>
        </div>
      </button>
    `).join("") || `<div class="subtitle" style="padding:16px;">لا توجد نتائج مطابقة لـ «${esc(query)}».</div>`;
  }

  // ===================== PRO LABS & IMMERSION HUB (5 TABS) =====================
  function renderLabsView() {
    const host = document.getElementById("labsHost");
    if (!host) return;
    const sub = pState.labsSubtab || "linguistics";

    host.innerHTML = `
      <div class="lounge-hero" style="margin-bottom:16px;">
        <div>
          <div class="lounge-kicker">${L("مختبرات اللغويات والذاكرة والانغماس • PRO LABS SUITE", "PRO LABS & CULTURAL IMMERSION SUITE")}</div>
          <h2 class="lounge-h2">${L("مختبرات الإتقان المتقدمة والانغماس الثقافي العالمي", "Advanced Linguistics, FSRS Memory, Writing & Cultural Immersion")}</h2>
          <p class="lounge-sub">${L("كل أدوات اللغويات المقارنة، خوارزمية FSRS، الخط والكتابة، الانغماس في العواصم الخمس، وتخصيص رحلتك في مكان واحد منظّم.", "Comparative linguistics, FSRS memory science, calligraphy studio, 5-capital cultural immersion, and personal growth tools.")}</p>
        </div>
        <div class="lounge-subtabs">
          <button type="button" class="lounge-stab ${sub === "linguistics" ? "active" : ""}" onclick="QP.setLabsSubtab('linguistics')">🧬 ${L("اللغويات", "Linguistics")}</button>
          <button type="button" class="lounge-stab ${sub === "memory" ? "active" : ""}" onclick="QP.setLabsSubtab('memory')">🧠 ${L("ذاكرة FSRS", "FSRS Memory")}</button>
          <button type="button" class="lounge-stab ${sub === "writing" ? "active" : ""}" onclick="QP.setLabsSubtab('writing')">✍️ ${L("الكتابة والخط", "Writing & Script")}</button>
          <button type="button" class="lounge-stab ${sub === "immersion" ? "active" : ""}" onclick="QP.setLabsSubtab('immersion')">🌍 ${L("الانغماس الثقافي", "Cultural Immersion")}</button>
          <button type="button" class="lounge-stab ${sub === "personal" ? "active" : ""}" onclick="QP.setLabsSubtab('personal')">🏆 ${L("التخصيص والإنجاز", "Personal & Growth")}</button>
        </div>
      </div>
      <div id="labsSubHost"></div>
    `;

    if (sub === "linguistics") renderLinguisticsTab();
    else if (sub === "memory") renderMemoryTab();
    else if (sub === "writing") renderWritingTab();
    else if (sub === "immersion") renderImmersionTab();
    else renderPersonalTab();
  }

  // ---------- TAB 1: LINGUISTICS (#2, #4, #8, #31–#40) ----------
  function renderLinguisticsTab() {
    const host = document.getElementById("labsSubHost");
    const pk = pack();
    host.innerHTML = `
      <!-- #33 Instant 5-Language Translator -->
      <div class="pro-card">
        <h3>🌐 شريط الترجمة الخماسي الفوري (#33)</h3>
        <p class="subtitle">اكتب أي كلمة أو جملة بالعربية أو الإنجليزية لتظهر فوراً في اللغات الخمس مع النطق الصوتي.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <input id="transAllInput" class="input-field" style="flex:1;min-width:220px;" placeholder="مثال: صباح الخير، أريد قهوة من فضلك..." onkeydown="if(event.key==='Enter') QP.runTranslateAll()" />
          <button type="button" class="navy" onclick="QP.runTranslateAll()">ترجمة للخمس لغات</button>
        </div>
        <div id="transAllOut" class="five-grid"></div>
      </div>

      <!-- #2 Mandarin Pitch Curve + #4 Syllable Pronunciation Heat + #8 Minimal Pairs Ear Lab -->
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🎵 منحنى النغمات الحي للصينية (#2)</h3>
          <div class="tones-grid">
            ${(pk.mandarinTones || []).map((t) => `
              <button type="button" class="tone-tile" onclick="QP.speak('${t.sample.split(" ")[0]}', 'zh')">
                <svg viewBox="0 0 200 100" class="tone-svg"><path d="${t.path}" stroke="${t.color}" stroke-width="6" fill="none" stroke-linecap="round"/></svg>
                <strong>${esc(t.sample)} — ${esc(t.ar)}</strong>
                <small>${esc(t.desc)}</small>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>👂 تدريب الأذن على الأصوات المتشابهة (#8) &amp; تمييز المقطع (#4)</h3>
          <div class="pairs-list">
            ${(pk.minimalPairs || []).slice(0, 7).map((mp) => `
              <div class="pair-row">
                <button type="button" class="mini" onclick="QP.speak('${esc(mp.a).replace(/'/g, "\\'")}', '${mp.lang}')">🔊 ${esc(mp.a)} (${esc(mp.aAr)})</button>
                <span class="pair-vs">↔</span>
                <button type="button" class="mini" onclick="QP.speak('${esc(mp.b).replace(/'/g, "\\'")}', '${mp.lang}')">🔊 ${esc(mp.b)} (${esc(mp.bAr)})</button>
                <small>${esc(mp.tip)}</small>
              </div>
            `).join("")}
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input id="sylHeatInput" class="input-field" style="flex:1;" value="Entschuldigung" placeholder="اكتب كلمة لتحليل مقاطعها الصوتية (#4)..." />
            <button type="button" class="mini navy" onclick="QP.runSyllableHeat()">تقييم المقاطع (#4)</button>
          </div>
          <div id="sylHeatOut" style="margin-top:8px;"></div>
        </div>
      </div>

      <!-- #31 Etymology Tree + #32 False Friends Radar -->
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🌳 شجرة أصل الكلمات بين اللغات الخمس (#31)</h3>
          ${(pk.etymologies || []).map((et) => `
            <div class="etym-card">
              <div class="etym-head"><strong>${esc(et.concept)}</strong> <span>${esc(et.root)}</span></div>
              <div class="etym-row">
                <span onclick="QP.speak('${et.de.w}','de')">🇩🇪 <b>${esc(et.de.w)}</b></span>
                <span onclick="QP.speak('${et.fr.w}','fr')">🇫🇷 <b>${esc(et.fr.w)}</b></span>
                <span onclick="QP.speak('${et.it.w}','it')">🇮🇹 <b>${esc(et.it.w)}</b></span>
                <span onclick="QP.speak('${et.ru.w.split(' ')[0]}','ru')">🇷🇺 <b>${esc(et.ru.w)}</b></span>
                <span onclick="QP.speak('${et.zh.w.split(' ')[0]}','zh')">🇨🇳 <b>${esc(et.zh.w)}</b></span>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="pro-card">
          <h3>🚨 رادار الأصدقاء المزيفين التلقائي (#32)</h3>
          <div class="ff-list">
            ${(pk.falseFriends || []).map((ff) => `
              <div class="ff-row">
                <span class="ff-badge">${esc(ff.pair)}</span>
                <div>
                  <strong>${esc(ff.w1)} = ${esc(ff.m1)}</strong> &nbsp;≠&nbsp; <strong>${esc(ff.w2)} = ${esc(ff.m2)}</strong>
                  <div class="ff-tip">💡 ${esc(ff.tip)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- #34 Verb Wheel + #35 Case Colorizer + #39 Paste Analyzer -->
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>⚙️ عجلة تصريف الأفعال (#34) + مُلوّن الحالات الإعرابية (#35)</h3>
          <div class="case-legend">
            <span class="case-tag nom">الفاعل (Nom)</span>
            <span class="case-tag acc">المفعول به (Akk/Acc)</span>
            <span class="case-tag dat">المقصود (Dat)</span>
            <span class="case-tag gen">المضاف إليه (Gen)</span>
          </div>
          <div class="case-sample ltr-text" dir="ltr">
            <span class="case-tag nom">Der Lehrer</span> gibt <span class="case-tag dat">dem Studenten</span> <span class="case-tag acc">das Buch</span> <span class="case-tag gen">der Bibliothek</span>.
          </div>
          <div class="case-sample ltr-text" dir="ltr" style="margin-top:8px;">
            <span class="case-tag nom">Учитель</span> даёт <span class="case-tag dat">студенту</span> <span class="case-tag acc">книгу</span> <span class="case-tag gen">друга</span>.
          </div>
          <div class="wheel-grid" style="margin-top:12px;">
            ${[
              ["🇩🇪 sein (يكون)", "ich bin • du bist • er ist • wir sind • sie sind", "de"],
              ["🇫🇷 être (يكون)", "je suis • tu es • il est • nous sommes • ils sont", "fr"],
              ["🇮🇹 essere (يكون)", "io sono • tu sei • lui è • noi siamo • loro sono", "it"],
              ["🇷🇺 говорить (يتكلم)", "я говорю • ты говоришь • он говорит • мы говорим", "ru"]
            ].map(([title, conj, lid]) => `
              <div class="wheel-chip" onclick="QP.speak('${conj.replace(/•/g, ",")}', '${lid}')">
                <strong>${title}</strong>
                <div class="ltr-text">${conj}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>🔬 مُحلّل الجمل الملصوقة (#39)</h3>
          <p class="subtitle">الصق أي جملة من كتاب أو خبر أو أغنية لتفكيك كلماتها وسماع كل كلمة وإضافتها لـ SRS.</p>
          <div style="display:flex;gap:8px;margin-bottom:8px;">
            <select id="pasteLang" class="filter-select">
              ${LANGS.map((l) => `<option value="${l.id}">${l.flag} ${l.name}</option>`).join("")}
            </select>
            <button type="button" class="navy" onclick="QP.analyzePastedText()">تحليل الجملة</button>
          </div>
          <textarea id="pasteInput" class="input-field" rows="3" placeholder="الصق نصاً هنا مثل: Ich lese jeden Abend ein interessantes Buch im Café."></textarea>
          <div id="pasteOut" class="paste-tokens"></div>
        </div>
      </div>

      <!-- #36 Hanzi Radicals + #37 Synonyms + #38 Proverbs + #40 Collocations -->
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🀄 شجرة جذور الرموز الصينية (#36)</h3>
          ${(pk.hanziRadicals || []).map((r) => `
            <div class="rad-row">
              <div class="rad-head"><strong>${esc(r.rad)}</strong> <span>${esc(r.name)} (${esc(r.pinyin)})</span></div>
              <div class="rad-ex">
                ${r.examples.map((ex) => `<button type="button" class="mini" onclick="QP.speak('${ex.ch}', 'zh')" title="${esc(ex.breakdown)}">${esc(ex.ch)} (${esc(ex.py)}) • ${esc(ex.ar)}</button>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <div class="pro-card">
          <h3>⚖️ ${L("مقياس فروق المرادفات الدقيقة • الأمثال • التلازم اللفظي", "Synonym Nuance Spectrum • Proverbs • Collocations")}</h3>
          <div class="proverb-list" style="margin-bottom:10px;">
            ${(pk.synonyms || []).map((sy) => `
              <div class="etym-card">
                <div class="etym-head"><strong>${LANGS.find((l) => l.id === sy.lang).flag} ${esc(sy.concept)}</strong></div>
                <div class="rad-ex">
                  ${(sy.items || []).map((it) => `<button type="button" class="mini" onclick="QP.speak('${esc(it.w).replace(/'/g, "\\'")}', '${sy.lang}')" title="${esc(it.desc)}"><b>${esc(it.w)}</b> (${esc(it.level)})</button>`).join("")}
                </div>
              </div>
            `).join("")}
          </div>
          <div class="proverb-list">
            ${(pk.proverbs || []).slice(0, 5).map((pr) => `
              <div class="prov-item" onclick="QP.speak('${esc(pr.orig).replace(/'/g, "\\'")}', '${pr.lang}')">
                <strong class="ltr-text">${LANGS.find((l) => l.id === pr.lang).flag} ${esc(pr.orig)}</strong>
                <div>🇸🇦 المقابل العربي: <b>${esc(pr.arEquiv)}</b></div>
              </div>
            `).join("")}
          </div>
          <div class="proverb-list" style="margin-top:10px;">
            ${(pk.collocations || []).slice(0, 5).map((c) => `
              <div class="prov-item" onclick="QP.speak('${esc(c.phrase).replace(/'/g, "\\'")}', '${c.lang}')">
                <strong class="ltr-text">✅ ${esc(c.phrase)}</strong> <span style="color:#b91c1c;font-size:.78rem;">(${esc(c.wrong)})</span>
                <div>${esc(c.ar)} — <i class="ltr-text">${esc(c.ex)}</i></div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- TAB 2: SMART FSRS MEMORY (#41–#50) ----------
  function renderMemoryTab() {
    const host = document.getElementById("labsSubHost");
    const st = appState();
    const vocab = bridge && bridge.getAllVocab ? bridge.getAllVocab() : [];
    const srsEntries = Object.values(st.srs || {});
    const leeches = srsEntries.filter((c) => (c.ease || 2.5) < 2.2 || (c.lapses || 0) >= 2).slice(0, 6);
    const forecast = [4, 7, 5, 9, 6, 3, 8].map((base, idx) => Math.max(1, Math.round(base + (srsEntries.length % 5) - (idx % 2))));

    host.innerHTML = `
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🧠 خوارزمية FSRS-4.5 الحديثة (#41) &amp; توقّع النسيان (#46)</h3>
          <p class="subtitle">حساب ثبات الذاكرة (Stability) وتوقّع عدد البطاقات المستحقة للأيام السبعة القادمة.</p>
          <div class="forecast-bars">
            ${["اليوم", "غداً", "+2 يوم", "+3 أيام", "+4 أيام", "+5 أيام", "+6 أيام"].map((lbl, i) => `
              <div class="fc-col">
                <div class="fc-val">${forecast[i]}</div>
                <div class="fc-bar" style="height:${Math.min(100, forecast[i] * 8)}px"></div>
                <div class="fc-lbl">${lbl}</div>
              </div>
            `).join("")}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="navy" onclick="QP.startEyesClosedSrs()">🎧 مراجعة صوتية بعيون مغلقة (#45)</button>
            <button type="button" class="mini" onclick="QP.startPreSleepReview()">🌙 مراجعة ما قبل النوم — 5 بطاقات هادئة (#48)</button>
            <button type="button" class="mini" onclick="QP.startMistakeSprint()">⚡ جولة الأخطاء السريعة 3 د (#42)</button>
          </div>
          <div id="memoryActiveHost" style="margin-top:12px;"></div>
        </div>

        <div class="pro-card">
          <h3>🏰 مُنشئ قصر الذاكرة والربط الذهني (#43)</h3>
          <p class="subtitle">اربط الكلمات الصعبة بقصة مصوّرة أو مشهد مضحك في ذاكرتك لتثبت للأبد.</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="mnemWord" class="input-field" style="flex:1;" placeholder="الكلمة (مثلاً: das Gift)" />
            <input id="mnemStory" class="input-field" style="flex:2;" placeholder="الرابط الذهني (مثلاً: تخيّل هدية مسمومة!)" />
            <button type="button" class="navy" onclick="QP.addMnemonic()">+ حفظ</button>
          </div>
          <div class="proverb-list">
            ${pState.mnemonics.length ? pState.mnemonics.map((m, idx) => `
              <div class="prov-item">
                <strong>🏰 ${esc(m.word)}</strong>: ${esc(m.story)}
              </div>
            `).join("") : `<p class="subtitle">لم تُضف روابط بعد — أضف أول رابط ذهني لأصعب كلمة اليوم!</p>`}
          </div>
        </div>
      </div>

      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🎯 كاشف الكلمات العنيدة (#47) + استيراد وتصدير Anki (#49)</h3>
          <p class="subtitle">${leeches.length ? `عثرنا على ${leeches.length} كلمات تحتاج لفتة إضافية.` : "لا توجد كلمات عنيدة حالياً — ذاكرتك في أفضل حال!"}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="navy" onclick="QP.exportAnkiTsv()">⬇️ تصدير بطاقاتك لـ Anki (.tsv / .apkg-ready)</button>
            <button type="button" class="mini" onclick="document.getElementById('ankiImportIn').click()">⬆️ استيراد ملف Anki / TSV</button>
            <input id="ankiImportIn" type="file" accept=".tsv,.txt,.csv" style="display:none" onchange="QP.importAnkiFile(event)" />
          </div>
        </div>

        <div class="pro-card">
          <h3>🌟 بطاقة المقارنة الخماسية (#50)</h3>
          <p class="subtitle">مفهوم واحد عبر اللغات الخمس في بطاقة واحدة — اضغط أي لغة للاستماع الفوري.</p>
          <div class="five-grid">
            ${[
              ["🇩🇪", "Vielen Dank!", "de"],
              ["🇨🇳", "非常感谢 (Fēicháng gǎnxiè)", "zh"],
              ["🇷🇺", "Большое спасибо!", "ru"],
              ["🇫🇷", "Merci beaucoup !", "fr"],
              ["🇮🇹", "Grazie mille!", "it"]
            ].map(([fl, txt, lid]) => `
              <button type="button" class="five-chip" onclick="QP.speak('${txt.split("(")[0].trim()}', '${lid}')">${fl} <span class="ltr-text">${txt}</span></button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- TAB 3: WRITING & CALLIGRAPHY STUDIO (#51–#60) ----------
  function renderWritingTab() {
    const host = document.getElementById("labsSubHost");
    const pk = pack();
    const strokes = pk.hanziStrokes || [];
    const activeH = strokes[activeStrokeIdx] || strokes[0] || { ch: "人", py: "rén", ar: "إنسان", strokes: [] };

    host.innerHTML = `
      <div class="pro-grid-2">
        <!-- #51 Animated Hanzi Stroke Guide -->
        <div class="pro-card">
          <h3>🖌️ مرشد ترتيب رسم الرموز الصينية المتحرك (#51)</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            ${strokes.map((h, i) => `<button type="button" class="mini ${i === activeStrokeIdx ? "navy" : ""}" onclick="QP.selectHanziStroke(${i})">${esc(h.ch)} (${esc(h.ar)})</button>`).join("")}
          </div>
          <div class="stroke-stage">
            <svg viewBox="0 0 100 100" class="stroke-svg" id="hanziStrokeSvg">
              <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(15,76,58,0.16)" stroke-dasharray="3"/>
              <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(15,76,58,0.16)" stroke-dasharray="3"/>
              ${activeH.strokes.map((d, idx) => `<path d="${d}" class="hanzi-stroke-path" style="animation-delay:${idx * 0.65}s"/>`).join("")}
            </svg>
            <div>
              <div style="font-size:2rem;font-weight:800;">${esc(activeH.ch)}</div>
              <div>${esc(activeH.py)} — <strong>${esc(activeH.ar)}</strong></div>
              <div class="subtitle">${activeH.strokes.length} خطوط بالترتيب التقليدي</div>
              <button type="button" class="mini navy" style="margin-top:8px;" onclick="QP.speak('${activeH.ch}', 'zh')">🔊 نطق الرمز</button>
            </div>
          </div>
        </div>

        <!-- #52 Russian Cursive Trainer -->
        <div class="pro-card">
          <h3>✒️ مدرّب الخط الروسي المتصل — الرقعة (#52)</h3>
          <p class="subtitle">تعلّم الفخاخ الشهيرة في قراءة الخط الروسي اليدوي (Пропись).</p>
          <div class="cursive-grid">
            ${(pk.russianCursive || []).map((rc) => `
              <div class="cursive-chip" onclick="QP.speak('${rc.ex.split(' ')[0]}', 'ru')">
                <div class="cc-pair">
                  <span class="cc-print">${esc(rc.print)}</span>
                  <span>→</span>
                  <span class="cc-hand">${esc(rc.cursive)}</span>
                </div>
                <small>${esc(rc.trap)}</small>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- #53 Auto Accent + #54 Micro-Journal + #58 Typing Speed + #60 Pinyin Converter -->
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>📓 مفكّرتي اليومية (3 جمل #54) • الحركات (#53) • سرعة الطباعة (#58)</h3>
          <div class="accent-bar">
            ${["ä","ö","ü","ß","é","è","ê","ç","à","ò","ù","ё","й","ъ","ь"].map((ch) => `
              <button type="button" class="mini" onclick="QP.insertAccent('${ch}')">${ch}</button>
            `).join("")}
          </div>
          <textarea id="microJournalIn" class="input-field" rows="3" placeholder="${L("اكتب 3 جمل قصيرة... اختصارات تلقائية: ae→ä, oe→ö, ue→ü, ss/→ß, e/→é", "Write 3 short sentences... Auto-accents: ae→ä, oe→ö, ue→ü, ss/→ß, e/→é")}" oninput="QP.autoAccentInput(this); QP.updateTypingWpm(this.value)"></textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;flex-wrap:wrap;gap:8px;">
            <span id="wpmCounter" class="bt-badge">⌨️ سرعة الطباعة (#58): 0 WPM</span>
            <button type="button" class="navy" onclick="QP.saveMicroJournal()">💾 حفظ في المفكرة</button>
          </div>
          <div class="proverb-list" style="margin-top:10px;">
            ${pState.journals.slice(0, 3).map((j) => `<div class="prov-item"><small>${esc(j.date)}</small><div class="ltr-text">${esc(j.text)}</div></div>`).join("")}
          </div>
        </div>

        <div class="pro-card">
          <h3>⚡ التحويل التلقائي Pinyin → رموز صينية (#60) + نسخ الاقتباسات (#56)</h3>
          <p class="subtitle">اكتب Pinyin بدون نغمات مثل: <code>nihao xiexie kafei beijing pengyou</code></p>
          <input id="pinyinIn" class="input-field ltr-text" placeholder="nihao pengyou wo xihuan cha" oninput="QP.convertPinyin(this.value)" />
          <div id="pinyinOut" class="pinyin-out">你好 朋友</div>
          <hr style="border:none;border-top:1px solid var(--border);margin:12px 0;"/>
          <h4>🎼 إملاء ممتع من سطور أغانيك (#55) &amp; Copywork (#56)</h4>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <button type="button" class="mini navy" onclick="QP.speak('La vie en rose', 'fr', 0.8)">🔊 استمع للسطر</button>
            <input id="copyworkIn" class="input-field ltr-text" style="flex:1;" placeholder="اكتب ما سمعته هنا..." oninput="QP.checkCopywork(this.value, 'La vie en rose')" />
          </div>
          <div id="copyworkFeedback" class="subtitle"></div>
        </div>
      </div>

      <!-- #57 Real-Life Message Templates + #59 Curriculum-Linked Notebook -->
      <div class="pro-grid-2">
      <div class="pro-card">
        <h3>✉️ ${L("قوالب رسائل ومواقف حقيقية في اللغات الخمس", "Real-Life Message Templates (5 Languages)")}</h3>
        ${(pk.templates || []).map((tpl) => `
          <div class="etym-card">
            <div class="etym-head"><strong>${esc(tpl.title)}</strong></div>
            <div class="tpl-grid">
              ${LANGS.map((l) => `
                <div class="tpl-row" onclick="QP.speak('${esc(tpl[l.id]).replace(/'/g, "\\'")}', '${l.id}')">
                  <span>${l.flag}</span> <span class="ltr-text">${esc(tpl[l.id])}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
      <div class="pro-card">
        <h3>📝 ${L("دفتر ملاحظاتك المرتبط بالمنهج (اليوم " + (appState().activeDay || 1) + ")", "Curriculum-Linked Study Notebook (Day " + (appState().activeDay || 1) + ")")}</h3>
        <p class="subtitle">${L("دوّن قواعدك وملخصاتك لكل لغة وتُحفظ تلقائياً مرتبطة بيومك الدراسي.", "Jot grammar rules and notes per language — saved automatically with your curriculum.")}</p>
        ${LANGS.map((l) => `
          <label class="field-label" style="margin-bottom:8px;">${l.flag} ${langLabel(l)}
            <textarea class="input-field" rows="2" placeholder="${L("ملاحظاتك...", "Your notes...")}" onchange="QP.saveLinkedNote('${l.id}', this.value)">${esc((appState().notebooks && appState().notebooks[l.id]) || "")}</textarea>
          </label>
        `).join("")}
      </div>
      </div>
    `;
  }

  // ---------- TAB 4: CULTURAL IMMERSION (#71–#80) ----------
  function renderImmersionTab() {
    const host = document.getElementById("labsSubHost");
    const pk = pack();
    const activeL = pState.activeLang || "de";

    host.innerHTML = `
      <div class="lounge-lang-pills" style="margin-bottom:14px;">
        ${LANGS.map((l) => `<button type="button" class="l-lang-pill ${activeL === l.id ? "active" : ""}" onclick="QP.setImmersionLang('${l.id}')">${l.flag} ${l.name}</button>`).join("")}
      </div>

      <div class="pro-grid-2">
        <!-- #71 Restaurant Menu Decoder -->
        <div class="pro-card">
          <h3>🍽️ مترجم قوائم المطاعم المحلية (#71)</h3>
          <div class="proverb-list">
            ${((pk.menus && pk.menus[activeL]) || []).map((dish) => `
              <div class="prov-item" onclick="QP.speak('${esc(dish.dish).replace(/'/g, "\\'")}', '${activeL}')">
                <strong class="ltr-text">🔊 ${esc(dish.dish)}</strong> <span class="bt-badge">${esc(dish.cat)}</span>
                <div>${esc(dish.ar)}</div>
                <small style="color:var(--muted);">💡 ${esc(dish.tip)}</small>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- #72 Virtual Audio Walk -->
        <div class="pro-card">
          <h3>🚶 جولات صوتية افتراضية في العواصم الخمس (#72)</h3>
          ${(pk.cityWalks || []).filter((w) => w.lang === activeL).map((walk) => `
            <div class="walk-box">
              <strong>${esc(walk.city)}</strong> — <span>${esc(walk.spot)}</span>
              ${walk.lines.map((ln) => `
                <div class="prov-item" onclick="QP.speak('${esc(ln.orig).replace(/'/g, "\\'")}', '${walk.lang}', 0.9)">
                  <div class="ltr-text">🎧 ${esc(ln.orig)}</div>
                  <div style="color:var(--muted);">${esc(ln.ar)}</div>
                </div>
              `).join("")}
            </div>
          `).join("")}
        </div>
      </div>

      <div class="pro-grid-2">
        <!-- #73 Slow Daily News + #74 Movie Scenes -->
        <div class="pro-card">
          <h3>📰 أخبار يومية مبسّطة وبطيئة (#73)</h3>
          ${(pk.slowNews || []).map((n) => `
            <div class="prov-item" onclick="QP.speak('${esc(n.text).replace(/'/g, "\\'")}', '${n.lang}', 0.8)">
              <strong>${LANGS.find((l) => l.id === n.lang).flag} ${esc(n.title)}</strong> <span class="bt-badge">${esc(n.tag)}</span>
              <div class="ltr-text" style="margin:4px 0;">${esc(n.text)}</div>
              <small>${esc(n.ar)}</small>
            </div>
          `).join("")}
        </div>

        <div class="pro-card">
          <h3>🎬 ${L("مشاهد أفلام كلاسيكية مشروحة", "Classic Movie Scene Breakdowns")}</h3>
          ${(pk.movieScenes || []).map((mv) => `
            <div class="prov-item" onclick="QP.speak('${esc(mv.quote).replace(/'/g, "\\'")}', '${mv.lang}')">
              <strong>${LANGS.find((l) => l.id === mv.lang).flag} ${esc(mv.film)}</strong>
              <div class="ltr-text" style="font-style:italic;margin:4px 0;">“${esc(mv.quote)}”</div>
              <div>${esc(mv.ar)}</div>
              <small style="color:var(--muted);">💡 ${esc(mv.note)}</small>
            </div>
          `).join("")}
          <hr style="border:none;border-top:1px solid var(--border);margin:12px 0;"/>
          <h4>👔 ${L("مبدّل الرسمية ↔ الودّية الفوري", "Instant Formal ↔ Casual Register Switcher")}</h4>
          ${(pk.registers || []).filter((rg) => rg.lang === activeL || true).slice(0, 5).map((rg) => `
            <div class="prov-item">
              <div style="font-size:0.78rem;color:var(--muted);margin-bottom:4px;">${LANGS.find((l) => l.id === rg.lang).flag} ${esc(rg.ar)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="mini navy" onclick="QP.speak('${esc(rg.formal).replace(/'/g, "\\'")}', '${rg.lang}')">👔 ${L("رسمي", "Formal")}: ${esc(rg.formal)}</button>
                <button type="button" class="mini" onclick="QP.speak('${esc(rg.casual).replace(/'/g, "\\'")}', '${rg.lang}')">😊 ${L("ودّي", "Casual")}: ${esc(rg.casual)}</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="pro-grid-2">
        <!-- #75 Etiquette + #77 Festivals -->
        <div class="pro-card">
          <h3>🎩 دليل الإتيكيت الثقافي (#75) &amp; تقويم الأعياد (#77)</h3>
          ${(pk.etiquette || []).filter((e) => e.lang === activeL).map((et) => `
            <h4>${et.icon} ${esc(et.title)}</h4>
            <ul class="etq-list">${et.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
          `).join("")}
          <hr style="border:none;border-top:1px solid var(--border);margin:12px 0;"/>
          ${(pk.festivals || []).map((f) => `
            <div class="prov-item"><strong>📅 ${esc(f.month)} — ${esc(f.name)}</strong><div>${esc(f.desc)}</div></div>
          `).join("")}
        </div>

        <!-- #78 Podcasts + #79 Travel Simulator + #80 Dialect Map -->
        <div class="pro-card">
          <h3>🗺️ خريطة اللهجات (#80) • مواقف السفر (#79) • بودكاست (#78)</h3>
          ${(pk.dialectMap || []).slice(0, 3).map((dm) => `
            <div class="etym-card">
              <div class="etym-head"><strong>${esc(dm.region)}</strong> <span>${esc(dm.phraseAr)}</span></div>
              <div class="rad-ex">
                ${dm.variants.map((v) => `<button type="button" class="mini" onclick="window.QuinqueAudio && window.QuinqueAudio.speak('${esc(v.say).replace(/'/g, "\\'")}', '${v.lang}', 1.0)">${esc(v.place)}: ${esc(v.say)}</button>`).join("")}
              </div>
            </div>
          `).join("")}
          <h4 style="margin-top:10px;">✈️ محاكي السفر السريع (#79)</h4>
          ${(pk.travelScenarios || []).map((sc) => `
            <div class="prov-item">
              <strong>${esc(sc.title)}</strong>
              <div class="rad-ex" style="margin-top:4px;">
                ${sc.steps[0].options.filter((o) => o.lang === activeL).map((o) => `
                  <button type="button" class="mini navy" onclick="QP.speak('${esc(o.text).replace(/'/g, "\\'")}', '${o.lang}')">🔊 ${esc(o.text)} — ${esc(o.ar)}</button>
                `).join("")}
              </div>
            </div>
          `).join("")}
          <h4 style="margin-top:10px;">🎙️ دليل البودكاست الأصلي (#78)</h4>
          <div class="rad-ex">
            ${(pk.podcasts || []).map((pc) => `<a class="mini" href="${esc(pc.url)}" target="_blank" rel="noopener" style="text-decoration:none;">${LANGS.find((l) => l.id === pc.lang).flag} ${esc(pc.name)} (${esc(pc.level)}) ↗</a>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- TAB 5: PERSONALIZATION, VOICE LOG & ACHIEVEMENTS (#68-#70, #90-#100) ----------
  function renderPersonalTab() {
    const host = document.getElementById("labsSubHost");
    const m = computeMasteryData();
    const lib = window.CULTURAL_LIBRARY || { novels: [], songs: [] };
    const pickNovel = (lib.novels || [])[0];
    const pickSong = (lib.songs || [])[0];

    host.innerHTML = `
      <div class="pro-grid-2">
        <!-- #91 Weekly Goals + #95 Editor's Weekly Pick + #97 Shareable PNG -->
        <div class="pro-card">
          <h3>🎯 أهدافك الأسبوعية وتجميد السلسلة (#91) &amp; بطاقة الإنجاز (#97)</h3>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0;">
            <label>الهدف الأسبوعي (دقيقة): <input id="weeklyGoalIn" type="number" class="input-field" style="width:90px;" value="${pState.weeklyGoalMins}" onchange="QP.setWeeklyGoal(this.value)"/></label>
            <span class="bt-badge">❄️ درع تجميد السلسلة المتبقي: <strong>${pState.streakFreezes}</strong></span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="navy" onclick="QP.exportAchievementCard()">🏆 تصدير بطاقة إنجازك الفاخرة (PNG #97)</button>
            <button type="button" class="mini" onclick="QP.printWeeklyReport()">🖨️ طباعة التقرير الأسبوعي PDF (#63)</button>
          </div>
          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
          <h4>✨ توصية المحرّر الأسبوعية (#95)</h4>
          <div class="prov-item">
            📖 رواية الأسبوع: <strong>${pickNovel ? esc(pickNovel.title) + " (" + esc(pickNovel.arTitle) + ")" : "Die Verwandlung"}</strong>
            ${pickNovel ? `<button type="button" class="mini" onclick="QL.jumpToNovel('${pickNovel.lang}','${pickNovel.id}')">اقرأ الآن</button>` : ""}
          </div>
          <div class="prov-item">
            🎵 أغنية الأسبوع: <strong>${pickSong ? esc(pickSong.title) + " — " + esc(pickSong.artist) : "99 Luftballons"}</strong>
            ${pickSong ? `<button type="button" class="mini" onclick="QL.jumpToSong('${pickSong.lang}','${pickSong.id}')">استمع الآن</button>` : ""}
          </div>
        </div>

        <!-- #94 Voice Progress Recorder (Day 1 -> Day 90) -->
        <div class="pro-card">
          <h3>🎙️ أرشيف تقدّم صوتك — اليوم 1 إلى اليوم 90 (#94)</h3>
          <p class="subtitle">سجّل 10 ثوانٍ من نطقك اليوم لتقارن تحسّن لهجتك بعد شهر وثلاثة أشهر!</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
            <select id="voiceRecLang" class="filter-select">
              ${LANGS.map((l) => `<option value="${l.id}">${l.flag} ${l.name}</option>`).join("")}
            </select>
            <button type="button" id="voiceRecBtn" class="navy" onclick="QP.toggleVoiceLogRecord()">🔴 ابدأ التسجيل</button>
          </div>
          <div class="proverb-list">
            ${pState.voiceLogs.length ? pState.voiceLogs.map((vl, idx) => `
              <div class="prov-item">
                <strong>${LANGS.find((l) => l.id === vl.lang).flag} ${esc(vl.date)}</strong>
                <audio controls src="${vl.dataUrl}" style="width:100%;margin-top:6px;height:32px;"></audio>
              </div>
            `).join("") : `<p class="subtitle">سجّل أول مقطع لك اليوم ليبدأ أرشيف رحلتك الصوتية!</p>`}
          </div>
        </div>
      </div>

      <div class="pro-grid-2">
        <!-- #93 Bulk CSV/TXT Importer + #96 Personal #Tags Vault -->
        <div class="pro-card">
          <h3>📥 استيراد قوائم مفرداتك CSV/TXT (#93) + وسومك الشخصية (#96)</h3>
          <p class="subtitle">ارفع ملفاً بصيغة <code>الكلمة,المعنى</code> لإضافتها دفعة واحدة لبنك المفردات وSRS.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <select id="csvLang" class="filter-select">${LANGS.map((l) => `<option value="${l.id}">${l.flag} ${l.name}</option>`).join("")}</select>
            <button type="button" class="navy" onclick="document.getElementById('csvImportIn').click()">📂 اختر ملف CSV / TXT</button>
            <input id="csvImportIn" type="file" accept=".csv,.txt" style="display:none" onchange="QP.importCsvVocab(event)" />
          </div>
          <h4>🏷️ خزنة وسومك (#96)</h4>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="tagInput" class="input-field" style="width:110px;" placeholder="#سفر" />
            <input id="tagPhrase" class="input-field" style="flex:1;" placeholder="العبارة..." />
            <button type="button" class="mini navy" onclick="QP.addTagItem()">+ وسم</button>
          </div>
          <div class="rad-ex">
            ${pState.tags.map((tg) => `<button type="button" class="mini" onclick="QP.speak('${esc(tg.phrase).replace(/'/g, "\\'")}', '${tg.lang}')">${esc(tg.tag)} • ${esc(tg.phrase)}</button>`).join("")}
          </div>
        </div>

        <!-- #98 60-Second 5-Language Switch Challenge + #90 Card Order + #87 Eye-Comfort -->
        <div class="pro-card">
          <h3>⚡ تحدّي التبديل السريع بين اللغات الخمس — 60 ثانية (#98)</h3>
          <p class="subtitle">درّب عقلك على الانتقال السلس بين اللغات الخمس في دقيقة واحدة ممتعة!</p>
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">
            <button type="button" class="navy" onclick="QP.startSwitchChallenge()">▶ ابدأ الدقيقة الممتعة</button>
            <span id="switchTimerBadge" class="bt-badge">⏱️ 60s • النقاط: 0</span>
          </div>
          <div id="switchChallengeBox"></div>
          <hr style="border:none;border-top:1px solid var(--border);margin:12px 0;"/>
          <h4>🎨 راحة العين (#87) &amp; ترتيب بطاقات اللغات (#90)</h4>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="mini" onclick="QP.bumpFont(-6)">A-</button>
            <span>حجم الخط: ${pState.fontScale}%</span>
            <button type="button" class="mini" onclick="QP.bumpFont(6)">A+</button>
            <button type="button" class="mini" onclick="QP.rotateCardOrder()">🔀 تبديل أولوية بطاقات الرئيسية (#90)</button>
          </div>
        </div>
      </div>

      <!-- #69 Trophy Cabinet + #99 Private Tutor Notes + #100 Flexible AI Tutor -->
      <div class="pro-grid-2">
        <div class="pro-card">
          <h3>🏅 خزنة الجوائز الثقافية (#69) &amp; دفتر حصص المعلّم الخاص (#99)</h3>
          <div class="trophy-grid">
            <div class="trophy ${m.totalDone >= 1 ? "earned" : ""}">🌱 الخطوة الأولى</div>
            <div class="trophy ${m.loungeStats.pagesRead >= 1 ? "earned" : ""}">📖 قارئ كلاسيكيات</div>
            <div class="trophy ${m.loungeStats.favoritesCount >= 1 ? "earned" : ""}">🎵 ذوّاق الموسيقى</div>
            <div class="trophy ${m.srsCount >= 10 ? "earned" : ""}">🧠 حافظ 10+ عبارات</div>
            <div class="trophy ${pState.voiceLogs.length >= 1 ? "earned" : ""}">🎙️ صوت اليوم الأول</div>
          </div>
          <textarea id="tutorNotesIn" class="input-field" rows="3" style="margin-top:10px;" placeholder="سجّل أسئلتك وملاحظاتك قبل حصتك مع معلّمك الخاص (#99)..." oninput="QP.saveTutorNotes(this.value)">${esc(pState.tutorNotes)}</textarea>
        </div>

        <div class="pro-card">
          <h3>🤖 بوابة المعلّم الذكي المرنة (#100)</h3>
          <p class="subtitle">اسأل أي سؤال لغوي في النحو أو الأسلوب — يعمل فوراً بالشرح المدمج أو بمفتاح Gemini / OpenAI الخاص بك.</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <select id="aiProvSel" class="filter-select" onchange="QP.saveAiCfg()">
              <option value="gemini" ${pState.aiProvider === "gemini" ? "selected" : ""}>Gemini API</option>
              <option value="openai" ${pState.aiProvider === "openai" ? "selected" : ""}>OpenAI API</option>
            </select>
            <input id="aiKeyIn" type="password" class="input-field" style="flex:1;" placeholder="مفتاح API اختياري (محفوظ محلياً فقط)..." value="${esc(pState.aiKey)}" onchange="QP.saveAiCfg()" />
          </div>
          <div style="display:flex;gap:6px;">
            <input id="aiPromptIn" class="input-field" style="flex:1;" placeholder="مثال: ما الفرق بين kennen و wissen في الألمانية؟" onkeydown="if(event.key==='Enter') QP.askAiGateway()" />
            <button type="button" class="navy" onclick="QP.askAiGateway()">إرسال</button>
          </div>
          <div id="aiGatewayOut" class="ai-out-box">جاهز للإجابة عن أسئلتك اللغوية في أي من اللغات الخمس.</div>
        </div>
      </div>
    `;
  }

  // #65 Best Time-of-Day + #68 Full 365-Day Annual Emerald Heatmap + #70 Month-over-Month Growth
  function renderAnalyticsExtras() {
    const host = document.getElementById("proAnalyticsExtras");
    if (!host) return;
    const st = appState();
    const act = st.dailyActivity || {};
    const m = computeMasteryData();

    // Build 53 weeks x 7 days = 365-day grid (#68)
    const today = new Date();
    const cols = [];
    for (let w = 52; w >= 0; w--) {
      const cells = [];
      for (let d = 0; d < 7; d++) {
        const dt = new Date(today);
        dt.setDate(today.getDate() - (w * 7 + (6 - d)));
        const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
        const v = Number(act[key] || 0);
        const cls = v >= 4 ? "l4" : v === 3 ? "l3" : v === 2 ? "l2" : v === 1 ? "l1" : "";
        cells.push(`<span class="ah-cell ${cls}" title="${key}: ${v}"></span>`);
      }
      cols.push(`<div class="ah-col">${cells.join("")}</div>`);
    }

    const hrs = pState.studyHoursLog || { morning: 4, afternoon: 2, evening: 5 };
    const bestSlot = hrs.evening >= hrs.morning && hrs.evening >= hrs.afternoon
      ? L("المساء (8:00 – 10:30 مساءً)", "Evening (8:00 – 10:30 PM)")
      : hrs.morning >= hrs.afternoon
        ? L("الصباح (8:00 – 10:00 صباحاً)", "Morning (8:00 – 10:00 AM)")
        : L("بعد الظهر (2:00 – 5:00 عصراً)", "Afternoon (2:00 – 5:00 PM)");

    const months = [
      { lbl: L("قبل شهرين", "2 Mo Ago"), val: Math.max(12, Math.round(m.totalDone * 0.4 + 12)) },
      { lbl: L("الشهر الماضي", "Last Month"), val: Math.max(24, Math.round(m.totalDone * 0.7 + 22)) },
      { lbl: L("هذا الشهر", "This Month"), val: Math.max(35, Math.round(m.totalDone + m.loungeStats.pagesRead + 32)) }
    ];
    const maxV = Math.max(...months.map((x) => x.val), 1);

    host.innerHTML = `
      <div class="pro-grid-2" style="margin-bottom:0;">
        <div>
          <h2 style="margin:0 0 4px;">📅 ${L("التقويم السنوي الكامل (365 يوماً)", "Full 365-Day Annual Activity Heatmap")}</h2>
          <p class="subtitle">${L("كل مربع يمثل يوماً في سنتك اللغوية عبر اللغات الخمس.", "Every square tracks one day of your 5-language journey.")}</p>
          <div class="annual-heat-365">${cols.join("")}</div>
          <div style="margin-top:8px;" class="pm-chip ok">⏰ ${L("أفضل وقت لتركيزك", "Best Focus Window")}: <strong>${bestSlot}</strong></div>
        </div>
        <div>
          <h2 style="margin:0 0 4px;">📈 ${L("تطوّرك شهراً بشهر", "Month-over-Month Growth")}</h2>
          <p class="subtitle">${L("مقارنة نشاطك في المنهج والروايات والأغاني عبر الأشهر الثلاثة الأخيرة.", "Comparing your curriculum, novel reading & listening momentum.")}</p>
          <div class="mom-bars">
            ${months.map((mo) => `
              <div class="mom-col">
                <div class="fc-val">${mo.val}</div>
                <div class="mom-bar" style="height:${Math.max(18, Math.round((mo.val / maxV) * 82))}px"></div>
                <div class="fc-lbl">${mo.lbl}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ===================== PUBLIC ACTIONS (window.QP) =====================
  const QP = {
    init(b) {
      bridge = b;
      applyVisualPrefs();
      renderMasteryBento();
      renderAnalyticsExtras();
      bindGlobalShortcuts();
    },
    renderMasteryBento,
    renderAnalyticsExtras,
    renderLabsView,
    speak,
    toggleChartStylePicker() {
      showChartStylePicker = !showChartStylePicker;
      renderMasteryBento();
    },
    setChartStyle(st) {
      pState.chartStyle = st;
      saveProState();
      renderMasteryBento();
    },
    setRingStyle(rs) {
      pState.ringStyle = rs;
      saveProState();
      renderMasteryBento();
    },
    cycleRingStyle() {
      const ids = RING_STYLES.map((x) => x.id);
      const next = ids[(ids.indexOf(pState.ringStyle || "ring") + 1) % ids.length];
      QP.setRingStyle(next);
    },
    toggleHomeCustomizer() {
      showHomeCustomizer = !showHomeCustomizer;
      renderHomeCustomizer();
    },
    moveHomeSection(secId, delta) {
      const arr = (pState.homeSecOrder || ["mastery", "continue", "curriculum"]).slice();
      const idx = arr.indexOf(secId);
      const tgt = idx + delta;
      if (idx < 0 || tgt < 0 || tgt >= arr.length) return;
      [arr[idx], arr[tgt]] = [arr[tgt], arr[idx]];
      pState.homeSecOrder = arr;
      saveProState();
      applyHomeSectionOrder();
      renderHomeCustomizer();
    },
    toggleHomeSection(secId) {
      pState.homeSecHidden = pState.homeSecHidden || {};
      pState.homeSecHidden[secId] = !pState.homeSecHidden[secId];
      saveProState();
      applyHomeSectionOrder();
      renderHomeCustomizer();
    },
    moveLangCard(langId, delta) {
      const arr = (pState.cardOrder || ["de", "zh", "ru", "fr", "it"]).slice();
      const idx = arr.indexOf(langId);
      const tgt = idx + delta;
      if (idx < 0 || tgt < 0 || tgt >= arr.length) return;
      [arr[idx], arr[tgt]] = [arr[tgt], arr[idx]];
      pState.cardOrder = arr;
      saveProState();
      applyCardOrdering();
      renderHomeCustomizer();
    },
    autoAccentInput(ta) {
      if (!ta) return;
      const v = ta.value;
      const rep = v
        .replace(/ss\//g, "ß")
        .replace(/ae\//g, "ä").replace(/oe\//g, "ö").replace(/ue\//g, "ü")
        .replace(/e\//g, "é").replace(/e\\/g, "è").replace(/a\\/g, "à").replace(/c,/g, "ç");
      if (rep !== v) ta.value = rep;
    },
    saveLinkedNote(langId, val) {
      const st = appState();
      if (st && st.notebooks) {
        st.notebooks[langId] = val;
        if (bridge && bridge.saveState) bridge.saveState();
        toast(L("📝 تم حفظ ملاحظتك المرتبطة بالمنهج.", "📝 Linked curriculum note saved."), "ok");
      }
    },
    setRailTheme(t) {
      pState.railTheme = t;
      saveProState();
      applyVisualPrefs();
      toast("🎨 تم تغيير لون الشريط الجانبي (#82)", "ok");
    },
    toggleZen() {
      pState.zenMode = !pState.zenMode;
      applyVisualPrefs();
      toast(pState.zenMode ? "🧘 وضع التركيز الكامل مفعّل (#85) — اضغط Z للعودة" : "تم الخروج من وضع التركيز.", "info");
    },
    togglePomodoro() {
      const disp = document.getElementById("arcPomoDisp");
      if (pomoRunning) {
        clearInterval(pomoInterval);
        pomoRunning = false;
        toast("⏸️ تم إيقاف مؤقت بومودورو مؤقتاً.", "info");
        return;
      }
      pomoRunning = true;
      toast("🍅 بدأ مؤقت التركيز بومودورو (25 دقيقة #83)!", "ok");
      pomoInterval = setInterval(() => {
        pomoSecs = Math.max(0, pomoSecs - 1);
        const m = Math.floor(pomoSecs / 60);
        const s = pomoSecs % 60;
        if (disp) disp.textContent = `${m}:${s < 10 ? "0" : ""}${s}`;
        if (pomoSecs === 0) {
          clearInterval(pomoInterval);
          pomoRunning = false;
          pomoSecs = 25 * 60;
          if (window.QuinqueAudio) window.QuinqueAudio.playChime("complete");
          toast("🎉 أحسنت! أنهيت جلسة بومودورو كاملة!", "ok");
        }
      }, 1000);
    },
    resetPomodoro() {
      clearInterval(pomoInterval);
      pomoRunning = false;
      pomoSecs = 25 * 60;
      const disp = document.getElementById("arcPomoDisp");
      if (disp) disp.textContent = "25:00";
    },
    openCmdPalette,
    closeCmdPalette,
    filterCmdPalette,
    closeProModal() {
      const m = document.getElementById("proModal");
      if (m) m.classList.remove("open");
    },
    setLabsSubtab(st) {
      pState.labsSubtab = st;
      saveProState();
      renderLabsView();
    },
    setImmersionLang(l) {
      pState.activeLang = l;
      saveProState();
      renderImmersionTab();
    },
    async runTranslateAll() {
      const inp = document.getElementById("transAllInput");
      const out = document.getElementById("transAllOut");
      const txt = inp ? inp.value.trim() : "";
      if (!txt || !out) return;
      out.innerHTML = `<span class="subtitle">جاري الترجمة المتوازية للغات الخمس...</span>`;
      try {
        const res = await fetch(`/api/translate_all?text=${encodeURIComponent(txt)}`);
        const json = await res.json();
        if (json && json.ok && json.translations) {
          out.innerHTML = LANGS.map((l) => {
            const raw = json.translations[l.id];
            const tr = typeof raw === "string" ? raw : (raw && raw.text ? raw.text : txt);
            const syl = raw && Array.isArray(raw.syllables) && raw.syllables.length ? raw.syllables.join("·") : "";
            return `<button type="button" class="five-chip" onclick="QP.speak('${esc(tr).replace(/'/g, "\\'")}', '${l.id}')">${l.flag} <strong class="ltr-text">${esc(tr)}</strong>${syl ? ` <small style="opacity:.75;" class="ltr-text">(${esc(syl)})</small>` : ""}</button>`;
          }).join("");
          return;
        }
      } catch (e) {}
      out.innerHTML = `<span class="subtitle">تعذر الاتصال بالخادم — تأكد من تشغيل server.py.</span>`;
    },
    runSyllableHeat() {
      const inp = document.getElementById("sylHeatInput");
      const out = document.getElementById("sylHeatOut");
      if (!inp || !out) return;
      const w = inp.value.trim();
      const parts = w.match(/[^aeiouyäöüаеёиоуыэюя]*[aeiouyäöüаеёиоуыэюя]+[^aeiouyäöüаеёиоуыэюя]*/gi) || [w];
      out.innerHTML = parts.map((p, i) => `<span class="syl-heat ${i === 1 ? "stress" : "ok"}">${esc(p)}</span>`).join(" · ") + ` <small style="margin-inline-start:6px;">(المقطع المشدّد مميّز بالذهبي)</small>`;
    },
    analyzePastedText() {
      const txt = (document.getElementById("pasteInput") || {}).value || "";
      const lang = (document.getElementById("pasteLang") || {}).value || "de";
      const out = document.getElementById("pasteOut");
      if (!out) return;
      const tokens = txt.trim().split(/\s+/).filter(Boolean).slice(0, 60);
      out.innerHTML = tokens.map((w) => {
        const clean = w.replace(/[.,!?;:«»"()]/g, "");
        return `<button type="button" class="mini" onclick="QP.speak('${esc(clean).replace(/'/g, "\\'")}', '${lang}')">${esc(w)}</button>`;
      }).join("");
    },
    addMnemonic() {
      const w = (document.getElementById("mnemWord") || {}).value || "";
      const s = (document.getElementById("mnemStory") || {}).value || "";
      if (!w.trim() || !s.trim()) return toast("أدخل الكلمة والرابط الذهني أولاً.", "warn");
      pState.mnemonics.unshift({ word: w.trim(), story: s.trim() });
      saveProState();
      renderMemoryTab();
      toast("🏰 تم حفظ الرابط الذهني!", "ok");
    },
    startEyesClosedSrs() {
      const vocab = (bridge && bridge.getAllVocab ? bridge.getAllVocab() : []).slice(0, 8);
      if (!vocab.length) return;
      eyesClosedRunning = !eyesClosedRunning;
      const host = document.getElementById("memoryActiveHost");
      if (!eyesClosedRunning) {
        if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech();
        if (host) host.innerHTML = "";
        return;
      }
      let idx = 0;
      const next = () => {
        if (!eyesClosedRunning || idx >= vocab.length) {
          eyesClosedRunning = false;
          if (host) host.innerHTML = `<div class="bt-badge">✅ انتهت جلسة المراجعة الصوتية!</div>`;
          return;
        }
        const v = vocab[idx++];
        if (host) host.innerHTML = `<div class="prov-item">🎧 <strong>${esc(v.target)}</strong> — ${esc(v.meaning)} (${idx}/${vocab.length})</div>`;
        if (window.QuinqueAudio) {
          window.QuinqueAudio.speak(v.target, v.langCode || "de-DE", 0.92, { onEnd: () => setTimeout(next, 2400) });
        }
      };
      next();
    },
    startPreSleepReview() {
      const vocab = (bridge && bridge.getAllVocab ? bridge.getAllVocab() : []).slice(0, 5);
      const host = document.getElementById("memoryActiveHost");
      if (!host) return;
      host.innerHTML = `<div class="sc-card"><h4>🌙 5 بطاقات هادئة قبل النوم (#48)</h4>${vocab.map((v) => `
        <div class="golden-row" onclick="QP.speak('${esc(v.target).replace(/'/g, "\\'")}', '${v.langId}', 0.85)">
          <div><strong class="ltr-text">${esc(v.target)}</strong><span>${esc(v.meaning)}</span></div>
          <span>🔊</span>
        </div>
      `).join("")}</div>`;
    },
    startMistakeSprint() {
      const vocab = (bridge && bridge.getAllVocab ? bridge.getAllVocab() : []).slice(0, 6);
      const host = document.getElementById("memoryActiveHost");
      if (!host) return;
      host.innerHTML = `<div class="sc-card"><h4>⚡ جولة الأخطاء السريعة (#42 — 3 دقائق)</h4>${vocab.map((v) => `
        <div class="golden-row">
          <div><strong class="ltr-text">${esc(v.target)}</strong><span>${esc(v.translit)} • ${esc(v.meaning)}</span></div>
          <button type="button" class="mini navy" onclick="QP.speak('${esc(v.target).replace(/'/g, "\\'")}', '${v.langId}')">🔊</button>
        </div>
      `).join("")}</div>`;
    },
    exportAnkiTsv() {
      const vocab = bridge && bridge.getAllVocab ? bridge.getAllVocab() : [];
      const lines = vocab.map((v) => `${v.target}\t${v.meaning} (${v.translit || ""})\tquinque_${v.langId}`);
      const blob = new Blob([lines.join("\n")], { type: "text/tab-separated-values;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "quinque-linguae-anki.tsv";
      a.click();
      toast(`📦 تم تصدير ${vocab.length} بطاقة جاهزة للاستيراد في Anki (#49)!`, "ok");
    },
    importAnkiFile(ev) {
      const f = ev.target && ev.target.files && ev.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const rows = String(r.result || "").split(/\r?\n/).filter(Boolean).slice(0, 40);
        let added = 0;
        rows.forEach((row) => {
          const cols = row.split(/\t|,/);
          if (cols.length >= 2 && bridge && bridge.addPhraseToBankAndSrs) {
            bridge.addPhraseToBankAndSrs("de", cols[0].trim(), cols[0].trim(), cols[1].trim(), "Anki Import");
            added++;
          }
        });
        toast(`✅ تم استيراد ${added} بطاقة بنجاح!`, "ok");
      };
      r.readAsText(f);
    },
    selectHanziStroke(i) {
      activeStrokeIdx = i;
      renderWritingTab();
    },
    insertAccent(ch) {
      const ta = document.getElementById("microJournalIn");
      if (!ta) return;
      ta.value += ch;
      ta.focus();
    },
    updateTypingWpm(val) {
      if (!typingStart && val.trim().length > 0) typingStart = Date.now();
      const words = val.trim().split(/\s+/).filter(Boolean).length;
      const mins = Math.max(0.05, (Date.now() - (typingStart || Date.now())) / 60000);
      const wpm = Math.min(180, Math.round(words / mins));
      const el = document.getElementById("wpmCounter");
      if (el) el.textContent = `⌨️ سرعة الطباعة (#58): ${wpm} WPM`;
    },
    saveMicroJournal() {
      const ta = document.getElementById("microJournalIn");
      const txt = ta ? ta.value.trim() : "";
      if (!txt) return toast("اكتب 3 جمل قصيرة أولاً.", "warn");
      pState.journals.unshift({ date: new Date().toLocaleDateString("ar-SA"), text: txt });
      typingStart = null;
      saveProState();
      renderWritingTab();
      toast("📓 تم حفظ مفكرتك اليومية (#54)!", "ok");
    },
    convertPinyin(val) {
      const out = document.getElementById("pinyinOut");
      if (!out) return;
      const toneMap = {
        a: ["ā","á","ǎ","à"], e: ["ē","é","ě","è"], i: ["ī","í","ǐ","ì"],
        o: ["ō","ó","ǒ","ò"], u: ["ū","ú","ǔ","ù"]
      };
      const addTone = (syll) => {
        const m = syll.match(/^([a-z]+)([1-4])$/i);
        if (!m) return syll;
        const base = m[1].toLowerCase();
        const t = parseInt(m[2], 10) - 1;
        for (const v of ["a", "e", "o", "u", "i"]) {
          if (base.includes(v)) return base.replace(v, toneMap[v][t]);
        }
        return base;
      };
      const raw = String(val || "").toLowerCase().trim();
      if (!raw) { out.textContent = "nǐ hǎo — 你好 朋友"; return; }
      const words = raw.split(/\s+/).filter(Boolean);
      const toneStr = words.map((w) => w.replace(/[a-z]+[1-4]/g, addTone)).join(" ");
      const hanzi = words.map((w) => PINYIN_DICT[w.replace(/[^a-z]/g, "")] || w).join(" ");
      out.textContent = `${toneStr}  →  ${hanzi}`;
    },
    checkCopywork(val, target) {
      const fb = document.getElementById("copyworkFeedback");
      if (!fb) return;
      const ok = val.trim().toLowerCase() === target.toLowerCase();
      fb.innerHTML = ok ? `<span style="color:#0f766e;font-weight:700;">✅ مطابق تماماً! أحسنت!</span>` : `تقدّم النسخ: ${val.length} / ${target.length} حرف`;
    },
    setWeeklyGoal(v) {
      pState.weeklyGoalMins = Math.max(30, Number(v) || 210);
      saveProState();
      toast("🎯 تم تحديث هدفك الأسبوعي (#91).", "ok");
    },
    async toggleVoiceLogRecord() {
      const btn = document.getElementById("voiceRecBtn");
      if (activeRecorder && activeRecorder.state === "recording") {
        activeRecorder.stop();
        if (btn) btn.textContent = "🔴 ابدأ التسجيل";
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return toast("الميكروفون غير مدعوم في هذا المتصفح.", "warn");
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        activeRecorder = new MediaRecorder(stream);
        activeRecorder.ondataavailable = (e) => { if (e.data.size) recChunks.push(e.data); };
        activeRecorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(recChunks, { type: "audio/webm" });
          const reader = new FileReader();
          reader.onload = () => {
            const lang = (document.getElementById("voiceRecLang") || {}).value || "de";
            pState.voiceLogs.unshift({ date: new Date().toLocaleString("ar-SA"), lang, dataUrl: reader.result });
            pState.voiceLogs = pState.voiceLogs.slice(0, 8);
            saveProState();
            renderPersonalTab();
            toast("🎙️ تم حفظ تسجيلك الصوتي في أرشيف التقدّم (#94)!", "ok");
          };
          reader.readAsDataURL(blob);
        };
        activeRecorder.start();
        if (btn) btn.textContent = "⏹️ إيقاف وحفظ التسجيل";
        toast("🎙️ جاري التسجيل... تحدّث بلغة اليوم ثم اضغط إيقاف!", "info");
      } catch (e) {
        toast("تعذر الوصول للميكروفون — يرجى السماح بصلاحية الميكروفون في Safari.", "warn");
      }
    },
    importCsvVocab(ev) {
      const f = ev.target && ev.target.files && ev.target.files[0];
      if (!f) return;
      const lang = (document.getElementById("csvLang") || {}).value || "de";
      const r = new FileReader();
      r.onload = () => {
        const rows = String(r.result || "").split(/\r?\n/).filter(Boolean).slice(0, 50);
        let n = 0;
        rows.forEach((line) => {
          const parts = line.split(/[,;\t]/);
          if (parts.length >= 2 && bridge && bridge.addPhraseToBankAndSrs) {
            bridge.addPhraseToBankAndSrs(lang, parts[0].trim(), parts[0].trim(), parts[1].trim(), "CSV Import");
            n++;
          }
        });
        toast(`📥 تم استيراد ${n} عبارة إلى بنك المفردات (#93)!`, "ok");
      };
      r.readAsText(f);
    },
    addTagItem() {
      const t = (document.getElementById("tagInput") || {}).value || "";
      const p = (document.getElementById("tagPhrase") || {}).value || "";
      if (!t.trim() || !p.trim()) return;
      pState.tags.unshift({ tag: t.startsWith("#") ? t.trim() : `#${t.trim()}`, phrase: p.trim(), lang: "de" });
      saveProState();
      renderPersonalTab();
    },
    startSwitchChallenge() {
      clearInterval(switchTimer);
      switchSecs = 60;
      switchScore = 0;
      const prompts = [
        { q: "«شكراً جزيلاً» بالألمانية", a: "Vielen Dank", opts: ["Vielen Dank", "Merci beaucoup", "Grazie mille"], lang: "de" },
        { q: "«صباح الخير» بالفرنسية", a: "Bonjour", opts: ["Guten Morgen", "Bonjour", "Доброе утро"], lang: "fr" },
        { q: "«أهلاً» بالصينية", a: "你好 (Nǐ hǎo)", opts: ["你好 (Nǐ hǎo)", "Ciao", "Привет"], lang: "zh" },
        { q: "«قهوة من فضلك» بالإيطالية", a: "Un caffè, per favore", opts: ["Un caffè, per favore", "Einen Kaffee", "Кофе"], lang: "it" },
        { q: "«شكراً» بالروسية", a: "Спасибо", opts: ["Danke", "Спасибо", "谢谢"], lang: "ru" }
      ];
      let idx = 0;
      const draw = () => {
        const p = prompts[idx % prompts.length];
        const box = document.getElementById("switchChallengeBox");
        if (!box) return;
        box.innerHTML = `<div class="prov-item"><strong>${p.q}</strong><div class="rad-ex" style="margin-top:8px;">${p.opts.map((o) => `<button type="button" class="mini" onclick="QP.answerSwitch('${o === p.a ? 1 : 0}', '${p.lang}', '${esc(p.a).replace(/'/g, "\\'")}')">${esc(o)}</button>`).join("")}</div></div>`;
      };
      QP.answerSwitch = (ok, lang, ans) => {
        if (ok === "1") { switchScore++; QP.speak(ans, lang); }
        idx++;
        const b = document.getElementById("switchTimerBadge");
        if (b) b.textContent = `⏱️ ${switchSecs}s • النقاط: ${switchScore}`;
        draw();
      };
      draw();
      switchTimer = setInterval(() => {
        switchSecs--;
        const b = document.getElementById("switchTimerBadge");
        if (b) b.textContent = `⏱️ ${switchSecs}s • النقاط: ${switchScore}`;
        if (switchSecs <= 0) {
          clearInterval(switchTimer);
          toast(`⚡ انتهى تحدي الدقيقة! نتيجتك: ${switchScore} إجابات صحيحة!`, "ok");
        }
      }, 1000);
    },
    bumpFont(delta) {
      pState.fontScale = Math.max(88, Math.min(124, (pState.fontScale || 100) + delta));
      saveProState();
      applyVisualPrefs();
      renderPersonalTab();
    },
    rotateCardOrder() {
      pState.cardOrder.push(pState.cardOrder.shift());
      saveProState();
      applyCardOrdering();
      toast(`🔀 تم تحديث أولوية بطاقات الرئيسية: ${pState.cardOrder.join(" → ").toUpperCase()} (#90)`, "ok");
    },
    saveTutorNotes(val) {
      pState.tutorNotes = val;
      saveProState();
    },
    saveAiCfg() {
      pState.aiProvider = (document.getElementById("aiProvSel") || {}).value || "gemini";
      pState.aiKey = (document.getElementById("aiKeyIn") || {}).value || "";
      saveProState();
    },
    async askAiGateway() {
      const prompt = ((document.getElementById("aiPromptIn") || {}).value || "").trim();
      const out = document.getElementById("aiGatewayOut");
      if (!prompt || !out) return;
      out.textContent = "جاري إعداد الشرح اللغوي...";
      try {
        const res = await fetch("/api/ai_tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, provider: pState.aiProvider, apiKey: pState.aiKey })
        });
        const json = await res.json();
        out.textContent = (json && json.reply) ? json.reply : "لم يصل رد — يمكنك إضافة مفتاح Gemini أو OpenAI للاستجابة المباشرة.";
      } catch (e) {
        out.textContent = "💡 ملاحظة: أضف مفتاح Gemini أو OpenAI الاختياري للردود المباشرة، أو استخدم المرجع الشامل والمقارنة اللغوية المدمجة بدون إنترنت.";
      }
    },
    printWeeklyReport() {
      const m = computeMasteryData();
      const w = window.open("", "_blank", "width=820,height=900");
      if (!w) return toast("يرجى السماح بالنوافذ المنبثقة لطباعة التقرير.", "warn");
      w.document.write(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير Quinque Linguae الأسبوعي</title><style>body{font-family:-apple-system,sans-serif;padding:36px;color:#10231b;background:#fcfbf7;}h1{color:#0f4c3a;border-bottom:2px solid #d9b36c;padding-bottom:10px;}table{width:100%;border-collapse:collapse;margin-top:20px;}th,td{border:1px solid #d9d5c8;padding:12px;text-align:right;}th{background:#0f4c3a;color:#fff;}</style></head><body><h1>التقرير الأسبوعي التنفيذي — Quinque Linguae</h1><p>الإتقان العام: <strong>${m.overallPct}% (${m.overallCefr})</strong> • التغطية اليومية: <strong>${m.coveragePct}%</strong> • الصفحات المقروءة: <strong>${m.loungeStats.pagesRead}</strong></p><table><tr><th>اللغة</th><th>الجلسات المنجزة</th><th>التقدّم</th><th>المستوى (CEFR)</th></tr>${LANGS.map((l) => `<tr><td>${l.flag} ${l.name}</td><td>${m.perLang[l.id].done} / 28</td><td>${m.perLang[l.id].pct}%</td><td>${m.perLang[l.id].cefr}</td></tr>`).join("")}</table><p style="margin-top:24px;color:#555;">تم الإنشاء من منصة Quinque Linguae — Ultimate Flagship #50</p><script>window.print();</script></body></html>`);
      w.document.close();
    },
    exportAchievementCard() {
      const m = computeMasteryData();
      const c = document.createElement("canvas");
      c.width = 1080; c.height = 1080;
      const ctx = c.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 1080, 1080);
      g.addColorStop(0, "#0f4c3a"); g.addColorStop(1, "#14213d");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1080);
      ctx.strokeStyle = "#d9b36c"; ctx.lineWidth = 6; ctx.strokeRect(46, 46, 988, 988);
      ctx.fillStyle = "#e6c786"; ctx.font = "bold 34px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("QUINQUE LINGUAE • POLYGLOT ACHIEVEMENT", 540, 160);
      ctx.fillStyle = "#fcfbf7"; ctx.font = "bold 148px Georgia, serif";
      ctx.fillText(`${m.overallPct}%`, 540, 420);
      ctx.fillStyle = "#d9b36c"; ctx.font = "bold 46px Georgia, serif";
      ctx.fillText(`CEFR ${m.overallCefr} • 5 LANGUAGES`, 540, 510);
      ctx.fillStyle = "#e7f1ec"; ctx.font = "32px -apple-system, sans-serif";
      ctx.fillText(`🇩🇪 ${m.perLang.de.pct}%  •  🇨🇳 ${m.perLang.zh.pct}%  •  🇷🇺 ${m.perLang.ru.pct}%  •  🇫🇷 ${m.perLang.fr.pct}%  •  🇮🇹 ${m.perLang.it.pct}%`, 540, 660);
      ctx.fillText(`Sessions: ${m.totalDone}/140  •  Pages Read: ${m.loungeStats.pagesRead}  •  SRS Deck: ${m.srsCount}`, 540, 760);
      const a = document.createElement("a");
      a.download = "quinque-achievement-card.png";
      a.href = c.toDataURL("image/png");
      a.click();
      toast("🏆 تم تحميل بطاقة إنجازك الفاخرة (PNG #97)!", "ok");
    }
  };

  function bindGlobalShortcuts() {
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
        return;
      }
      if (e.key === "Escape") {
        closeCmdPalette();
        QP.closeProModal();
        return;
      }
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key.toLowerCase() === "z") {
        QP.toggleZen();
      }
    });
  }

  window.QP = QP;
  window.QuinquePro = QP;
})();
