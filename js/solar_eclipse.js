/* Quinque Linguae × Energy University — Solar Horizon Eclipse Architecture (50 Upgrades: #S01-#S50, window.QSE, v31)
 * ☀️ SUN REALM  = 100% Pure 5-Language Sanctuary (ZERO University distraction!)
 * 🌑 ECLIPSE    = 100% Pure Energy Cyber & GRC University (ZERO Languages distraction!)
 */
(function () {
  "use strict";

  const KEY = "quinque_solar_eclipse_v31";
  let bridge = null;
  let busy = false;
  let drawerOpen = false;
  let audioCtx = null;
  let ambientNode = null;
  let ambientOn = false;
  let holdIv = null;
  let holdPct = 0;
  let sessionStartTs = Date.now();
  let starAnimId = null;

  const SUN_THEMES = {
    florence: { ar: "صباح فلورنسا", en: "Florentine Morning" },
    paris: { ar: "كريم باريس", en: "Parisian Cream" },
    kyoto: { ar: "ورق كيوتو", en: "Kyoto Washi" },
    aegean: { ar: "شمس إيجة", en: "Aegean Sun" },
    sage: { ar: "حديقة بروفانس", en: "Provence Sage" },
    ivory: { ar: "عاجي ملكي", en: "Royal Ivory" }
  };

  const ECLIPSE_THEMES = {
    corona: { ar: "الكسوف الذهبي الكلي", en: "Total Corona Gold" },
    cobalt: { ar: "فضاء الكوبالت العميق", en: "Deep Space Cobalt" },
    aurora: { ar: "الشفق الزمردي", en: "Aurora Emerald" },
    blood: { ar: "قمر الدم القرمزي", en: "Blood Moon Crimson" },
    flare: { ar: "توهج الطاقة الكهرماني", en: "Solar Flare Amber" },
    obsidian: { ar: "أوبسيديان مطلق", en: "Obsidian Pure" }
  };

  const UNI_RAIL_ITEMS = [
    { tab: "schedule", ar: "📅 الجدول الصارم (12:15 ص)", en: "📅 Strict Schedule (00:15 AM)" },
    { tab: "elite", ar: "🏛️ مختبر النخبة والتخرج 2027", en: "🏛️ 2027 Elite & War Room" },
    { tab: "professor", ar: "👨‍🏫 الدكتور والساعات المكتبية", en: "👨‍🏫 Professor & Office Hours" },
    { tab: "drip", ar: "🗓️ التفعيل بالأسبوع والترم", en: "🗓️ Term & Week Auto-Unlock" },
    { tab: "mobile", ar: "📱 الجوال والويدجت والإشعارات", en: "📱 iPhone/iPad & Widgets" },
    { tab: "courses", ar: "📚 الكتب الكاملة + الزبدة", en: "📚 Full Books & Takeaways" },
    { tab: "nca", ar: "🇸🇦 ضوابط NCA الكاملة (داخل المنصة)", en: "🇸🇦 Saudi NCA Controls (In-App)" },
    { tab: "exams", ar: "📝 الميدتيرم والفاينل + GPA", en: "📝 Past Exams & GPA" },
    { tab: "unilabs", ar: "⚡ PBQs و Viva و SRS", en: "⚡ PBQs, Viva & SRS" },
    { tab: "careerhub", ar: "💼 التدقيق ومقابلة CISO", en: "💼 Audit & CISO Hub" },
    { tab: "tools", ar: "🧰 8 أنظمة الطاقة + UDS", en: "🧰 8 Energy Systems + UDS" },
    { tab: "roadmap2027", ar: "⏳ عدّاد التخرج 2027", en: "⏳ Class of 2027 Plan" },
    { tab: "secplus", ar: "🎯 خريطة Security+ SY0-701", en: "🎯 Security+ SY0-701" },
    { tab: "grc", ar: "🛡️ مختبر GRC وسجل المخاطر", en: "🛡️ GRC & Risk Lab" },
    { tab: "degree", ar: "🎓 الدبلوم ↔ البكالوريوس", en: "🎓 Diploma vs B.Sc." }
  ];

  // Catalog of all 50 engineered upgrades (#S01–#S50) for the Observatory Drawer
  const FEATURES_50 = [
    ["#S01","موجة الكسوف الدائرية المنطلقة من موقع الكوكب الحقيقي"],["#S02","أشعة تاج الشمس الذهبية الدوّارة في وضع اللغات"],
    ["#S03","تأثير الخاتم الماسي الفلكي (Diamond Ring) في وضع الكسوف"],["#S04","وميض حبات بيلي (Baily's Beads) لحظة العبور"],
    ["#S05","سماء النجوم المتلألئة والشهب في عالم الكسوف"],["#S06","أشعة الشمس الدافئة في أفق عالم اللغات"],
    ["#S07","قوس ارتفاع الشمس الحي بتوقيت الرياض"],["#S08","6 ثيمات فلكية للكسوف (الذهبي، الكوبالت، الشفق، الدموي...)"],
    ["#S09","6 ثيمات نهارية للغات (فلورنسا، باريس، كيوتو، إيجة...)"],["#S10","تبديل تلقائي للخطوط (أدبي سيريف ⇄ هندسي رقمي)"],
    ["#S11","نغمة الشروق الموسيقية (Web Audio) عند دخول اللغات"],["#S12","موجة باس سينمائية عميقة عند دخول الكسوف الجامعي"],
    ["#S13","نقرة ميكانيكية ناعمة عند لمس مدار الكوكب"],["#S14","صوت محيطي دافئ للغات (نسيم هادئ)"],
    ["#S15","موجات تركيز عميق للكسوف (Brown/Alpha Drone)"],["#S16","مفتاح كتم شامل لجميع الأصوات"],
    ["#S17","نبض فلكي هادئ قبل محاضرة 18:00 بـ 10 دقائق"],["#S18","وضع الضغط المطوّل (0.5ث) لمنع التبديل بالخطأ"],
    ["#S19","اختصار لوحة المفاتيح الفوري (⌥E أو ⌘⇧E)"],["#S20","استراحة التنفس الذهني (3 ثوانٍ) أثناء العبور"],
    ["#S21","عزل 100% لعالم اللغات (إخفاء كل أثر للجامعة)"],["#S22","عزل 100% لعالم الجامعة (إخفاء كل أثر للغات)"],
    ["#S23","شريط Arc الجانبي يتحوّل كلياً لـ 10 روابط جامعية بالكسوف"],["#S24","كسوف تلقائي الساعة 18:00 وقت المحاضرات"],
    ["#S25","قفل الكسوف الصارم وقت المحاضرة (18:00–21:15)"],["#S26","فتح تلقائي على شمس اللغات يومي الجمعة والسبت"],
    ["#S27","حساب طور القمر الفلكي الحقيقي لليوم"],["#S28","ذاكرة مستقلة لآخر صفحة في كل عالم"],
    ["#S29","ميزان الدقائق اليومي (شمس اللغات ⇄ كسوف الجامعة)"],["#S30","تأكيد لطيف قبل الخروج المبكر من جلسة الجامعة"],
    ["#S31","حلقة التقدم المدارية SVG حول الكوكب"],["#S32","نقطة المدار الذكية تظهر فقط قبل الكلاس بـ 15د"],
    ["#S33","تحكم كامل بموقع الكوكب (4 زوايا)"],["#S34","3 أحجام للكوكب (كبير / متوسط / همس 36px)"],
    ["#S35","شريط التحية الفلكية السياقية"],["#S36","مرصد شروق وغروب وزاوية الشمس الحية"],
    ["#S37","عدّاد جلسات الكسوف الكلي المنجزة"],["#S38","5 أوسمة فلكية متدرجة للإنجاز"],
    ["#S39","وضع الأفق الصامت (إخفاء الرأس للقراءة العميقة)"],["#S40","توهج مغناطيسي يتبع حركة الماوس حول الكوكب"],
    ["#S41","3 سرعات لحركة الكسوف (خاطف / سينمائي / تأملي)"],["#S42","تغيير عنوان تبويب متصفح Safari تلقائياً حسب العالم"],
    ["#S43","مزامنة مؤقت البومودورو (25د لغات ⇄ 45د جامعة)"],["#S44","دمج تبديل العالم داخل البحث السريع ⌘K"],
    ["#S45","عدّاد تنازلي حي بالساعة والثانية للكسوف القادم (18:00)"],["#S46","نية جلسة اليوم المستقلة لكل عالم"],
    ["#S47","إخفاء نظيف تلقائي عند طباعة السجل الأكاديمي أو البطاقات"],["#S48","وضع تقليل الحركة السلس (Reduced Motion)"],
    ["#S49","حفظ واستعادة كاملة لإعدادات المرصد"],["#S50","مرصد التحكم الشامل بجميع الإضافات الخمسين (✦)"]
  ];

  function defaultState() {
    return {
      realm: "sun", // "sun" (Languages 100%) | "eclipse" (University 100%)
      sunTheme: "florence",
      eclipseTheme: "corona",
      lastLangView: "curriculum",
      lastUniTab: "schedule",
      soundOn: true,
      starsOn: true,
      coronaOn: true,
      holdToCross: false,
      breathPause: false,
      autoEclipse18: false,
      strictVaultLock: false,
      weekendSun: true,
      exitConfirm: false,
      zenHorizon: false,
      reducedMotion: false,
      orbPos: "top-left", // top-left | top-right | bottom-left | bottom-right
      orbSize: "md", // sm | md | lg
      speed: "cinematic", // fast | cinematic | meditative
      sunMinsToday: 0,
      eclipseMinsToday: 0,
      eclipseSessions: 0,
      dayKey: new Date().toISOString().slice(0, 10),
      intentSun: "قراءة 5 صفحات من الرواية الإيطالية + مراجعة SRS",
      intentEclipse: "حضور محاضرة 18:00 + إنهاء فصل NIST SP 800-82r3"
    };
  }

  let st = (() => {
    try {
      const raw = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "null") || {});
      const today = new Date().toISOString().slice(0, 10);
      if (raw.dayKey !== today) { raw.dayKey = today; raw.sunMinsToday = 0; raw.eclipseMinsToday = 0; }
      return raw;
    } catch (e) { return defaultState(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }

  // ===================== #S11-#S16 WEB AUDIO SYNTHESIS ENGINE =====================
  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTransitionTone(toRealm) {
    if (!st.soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = toRealm === "sun" ? [392, 493.88, 587.33, 783.99] : [110, 164.81, 220];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = toRealm === "sun" ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(toRealm === "sun" ? 0.045 : 0.06, now + idx * 0.06 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + (toRealm === "sun" ? 0.7 : 0.95));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 1.05);
    });
  }

  function playHoverTick() {
    if (!st.soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = 1150;
    g.gain.setValueAtTime(0.015, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.035);
  }

  function toggleAmbientSound() {
    if (ambientOn) {
      try { if (ambientNode) ambientNode.stop(); } catch (e) {}
      ambientNode = null;
      ambientOn = false;
      renderObsDrawer();
      return;
    }
    const ctx = ensureAudio();
    if (!ctx) return;
    const bufferSize = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const out = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      out[i] = (last + 0.02 * white) / 1.02;
      last = out[i];
      out[i] *= 1.8;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = "lowpass";
    filt.frequency.value = st.realm === "eclipse" ? 210 : 480;
    const g = ctx.createGain();
    g.gain.value = 0.07;
    src.connect(filt); filt.connect(g); g.connect(ctx.destination);
    src.start();
    ambientNode = src;
    ambientOn = true;
    toast(st.realm === "eclipse" ? T("🌌 تم تشغيل موجات تركيز الكسوف العميقة", "🌌 Eclipse Focus Drone ON") : T("🌿 تم تشغيل نسيم نهار اللغات الهادئ", "🌿 Sun Ambient Breeze ON"), "ok");
    renderObsDrawer();
  }

  // ===================== #S27 & #S36 REAL ASTRONOMY HELPERS =====================
  function getRealMoonPhase() {
    // Synodic month = 29.53058867 days from known new moon 2000-01-06 18:14 UTC
    const knownNew = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (Date.now() - knownNew) / 86400000;
    const cycle = ((days % 29.53058867) + 29.53058867) % 29.53058867;
    const pct = Math.round((cycle / 29.53058867) * 100);
    if (cycle < 1.85 || cycle >= 27.68) return { icon: "🌑", ar: "محاق (New Moon)", pct };
    if (cycle < 7.38) return { icon: "🌒", ar: "هلال متزايد", pct };
    if (cycle < 11.07) return { icon: "🌓", ar: "تربيع أول", pct };
    if (cycle < 14.77) return { icon: "🌔", ar: "أحدب متزايد", pct };
    if (cycle < 16.61) return { icon: "🌕", ar: "بدر مكتمل", pct };
    if (cycle < 22.15) return { icon: "🌖", ar: "أحدب متناقص", pct };
    if (cycle < 25.84) return { icon: "🌗", ar: "تربيع أخير", pct };
    return { icon: "🌘", ar: "هلال متناقص", pct };
  }

  function getTimeToNext18() {
    const now = new Date();
    const target = new Date(now);
    target.setHours(0, 15, 0, 0);
    if (now >= target) target.setDate(target.getDate() + 1);
    const diffSec = Math.max(0, Math.floor((target - now) / 1000));
    const h = String(Math.floor(diffSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
    const s = String(diffSec % 60).padStart(2, "0");
    return { str: `${h}:${m}:${s}`, minsLeft: Math.floor(diffSec / 60) };
  }

  function isInsideStrictClassHours() {
    const now = new Date();
    const d = now.getDay(); // 0=Sun..4=Thu
    const mins = now.getHours() * 60 + now.getMinutes();
    return d >= 0 && d <= 4 && mins >= 15 && mins <= 3 * 60 + 30;
  }

  function getAstronomicalRank() {
    const n = st.eclipseSessions || 0;
    if (n >= 50) return "👑 Total Eclipse Master";
    if (n >= 25) return "⚡ Corona GRC Engineer";
    if (n >= 10) return "🌑 Umbra Cyber Analyst";
    if (n >= 3) return "☀️ Solstice Polyglot";
    return "🌅 Dawn Scholar";
  }

  // ===================== #S05 SUBTLE ECLIPSE STARFIELD CANVAS =====================
  function updateStarfield() {
    let cv = document.getElementById("qseStarfield");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.id = "qseStarfield";
      cv.className = "qse-starfield";
      document.body.prepend(cv);
    }
    const active = st.realm === "eclipse" && st.starsOn && !st.reducedMotion;
    cv.style.display = active ? "block" : "none";
    if (starAnimId) { cancelAnimationFrame(starAnimId); starAnimId = null; }
    if (!active) return;

    const ctx = cv.getContext("2d");
    const resize = () => { cv.width = window.innerWidth; cv.height = window.innerHeight; };
    resize();
    const stars = Array.from({ length: 68 }, () => ({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height,
      r: 0.6 + Math.random() * 1.5,
      a: Math.random(),
      s: 0.005 + Math.random() * 0.014
    }));
    const draw = () => {
      if (st.realm !== "eclipse" || !st.starsOn) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      stars.forEach((p) => {
        p.a += p.s;
        const alpha = 0.2 + 0.65 * Math.abs(Math.sin(p.a));
        ctx.fillStyle = `rgba(253, 232, 178, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      starAnimId = requestAnimationFrame(draw);
    };
    draw();
  }

  // ===================== #S21-#S23 TRUE 100% REALM ISOLATION ENGINE =====================
  function applyRealmIsolation(realm) {
    const isUni = realm === "eclipse";
    const root = document.documentElement;
    root.setAttribute("data-realm", realm);
    root.setAttribute("data-sun-theme", st.sunTheme);
    root.setAttribute("data-eclipse-theme", st.eclipseTheme);
    root.classList.toggle("qse-zen-horizon", Boolean(st.zenHorizon));

    // #S42 Dynamic Safari Tab Title (Unified Comprehensive Brand: MADAR | مَدار)
    const br = (window.QMW && window.QMW.getBrand) ? window.QMW.getBrand() : { ar: "مَدار", en: "MADAR" };
    document.title = isUni
      ? `🌑 ${br.ar} (${br.en}) — جامعة أمن الطاقة و GRC`
      : `☀️ ${br.ar} (${br.en}) — ملاذ اللغات الخمس`;

    // #S23 Morph Arc Sidebar Navigation Completely!
    const arcNav = document.querySelector(".arc-nav");
    if (arcNav) {
      let uniRail = document.getElementById("qseUniRailNav");
      if (isUni) {
        if (!uniRail) {
          uniRail = document.createElement("div");
          uniRail.id = "qseUniRailNav";
          uniRail.className = "qse-uni-rail";
          arcNav.appendChild(uniRail);
        }
        uniRail.innerHTML = `
          <div class="arc-nav-sec" style="color:#fde047;">🌑 ${T("كلية الطاقة و GRC (18 ساعة)", "ENERGY CYBER UNIVERSITY")}</div>
          <button type="button" class="arc-nav-item qse-uni-link" onclick="QSOC && QSOC.open({realm:'eclipse'})">
            <span>🏛️ ${T("المعلّم السقراطي (Sec+ / NCA)", "Socratic Tutor (0→5)")}</span><span class="arc-nav-badge">0→5</span>
          </button>
          ${UNI_RAIL_ITEMS.map((it) => `
            <button type="button" class="arc-nav-item qse-uni-link" data-utab="${it.tab}" onclick="QSE.goUniTab('${it.tab}')">
              <span>${isAr() ? it.ar : it.en}</span>
            </button>
          `).join("")}
        `;
      } else if (uniRail) {
        uniRail.remove();
      }
    }

    // Update Arc brand title/subtitle AND top header pill/subtitle for 100% pure realm isolation!
    const bTitle = document.querySelector(".arc-brand-title");
    const bSub = document.getElementById("arcBrandSub");
    const crest = document.querySelector(".arc-crest");
    const archPill = document.getElementById("archivePill");
    const appSub = document.getElementById("appSubtitle");
    if (bTitle) bTitle.textContent = isUni ? `${br.ar} • الجامعة` : `${br.ar} • اللغات`;
    if (bSub) bSub.textContent = isUni ? T("أمن الطاقة و GRC • دفعة 2027", "Sec+ & Energy GRC • 2027") : T("ملاذ اللغات الخمس", "5-Language Sanctuary");
    const logoSrc = "assets/madar_logo_sun.png?v=48";
    document.querySelectorAll(".madar-crest-img").forEach((img) => { img.src = logoSrc; });
    const fav = document.getElementById("madarFavicon");
    if (fav) fav.href = logoSrc;
    if (archPill) archPill.textContent = isUni ? T("كلية الطاقة و GRC • 18 ساعة", "Energy Cyber & GRC • 18h") : T("أكاديمية اللغات الخمس • 15 ساعة", "5-Languages Academy • 15h");
    if (appSub) appSub.textContent = isUni
      ? T("محاضرات 12:15 ص • حضور صارم • Security+ SY0-701 • NCA ECC/OTCC/CSCC • دفعة 2027", "00:15 AM Strict Lectures • Security+ SY0-701 • NCA ECC/OTCC • Class of 2027")
      : T("أكاديمية اللغات الخمس (Goethe / HSK / TORFL / DELF / CILS) • الصالون الثقافي • 100 أداة متدرّجة", "5-Languages Academy (Goethe / HSK / TORFL / DELF / CILS) • Cultural Lounge • 100 Labs");

    // Switch visible application view cleanly
    if (typeof window.switchView === "function") {
      if (isUni) {
        window.switchView("university");
        if (window.QU && st.lastUniTab) window.QU.setTab(st.lastUniTab);
      } else {
        const target = st.lastLangView && st.lastLangView !== "university" ? st.lastLangView : "curriculum";
        window.switchView(target);
      }
    }

    updateStarfield();
    renderCelestialOrb();
    if (drawerOpen) renderObsDrawer();
  }

  // ===================== #S01 RADIAL SOLAR ECLIPSE TRANSITION =====================
  function triggerRealmShift(targetRealm) {
    if (busy) return;
    const next = targetRealm || (st.realm === "sun" ? "eclipse" : "sun");
    if (next === st.realm) return;

    // #S25 Strict Class Vault Lock
    if (next === "sun" && st.strictVaultLock && isInsideStrictClassHours()) {
      const ok = window.confirm(T("🔒 قفل الكسوف الصارم مفعّل وقت المحاضرة (18:00–21:15)! هل أنت متأكد من طلب تجاوز استثنائي للخروج إلى اللغات؟", "🔒 Strict 18:00 Class Vault Lock is active! Confirm override?"));
      if (!ok) return;
    }

    // #S30 Exit Confirmation Guard
    if (next === "sun" && st.exitConfirm) {
      const mins = Math.round((Date.now() - sessionStartTs) / 60000);
      if (mins < 25) {
        const ok = window.confirm(T(`أمضيت ${mins} دقيقة فقط في جلسة الجامعة (الهدف 25 دقيقة). هل تريد الانتقال لنهار اللغات الآن؟`, `Only ${mins}m spent in University session. Switch to Languages now?`));
        if (!ok) return;
      }
    }

    // Track minutes spent in previous realm (#S29)
    const elapsedMins = Math.max(1, Math.round((Date.now() - sessionStartTs) / 60000));
    if (st.realm === "sun") st.sunMinsToday += Math.min(180, elapsedMins);
    else {
      st.eclipseMinsToday += Math.min(180, elapsedMins);
      st.eclipseSessions = (st.eclipseSessions || 0) + 1;
    }
    sessionStartTs = Date.now();

    // Remember current Languages view before leaving (#S28)
    if (st.realm === "sun") {
      const activeArc = document.querySelector(".arc-nav-item.active");
      if (activeArc && activeArc.dataset.arcView && activeArc.dataset.arcView !== "university") {
        st.lastLangView = activeArc.dataset.arcView;
      }
    }

    playTransitionTone(next);

    if (st.reducedMotion) {
      st.realm = next;
      save();
      applyRealmIsolation(next);
      return;
    }

    busy = true;
    const dur = st.speed === "fast" ? 360 : st.speed === "meditative" ? 1150 : 720;
    const wave = document.getElementById("qseEclipseWave");
    const orb = document.getElementById("qseMainOrb");
    const rect = orb ? orb.getBoundingClientRect() : { left: 48, top: 48, width: 52, height: 52 };
    const cx = Math.round(rect.left + rect.width / 2);
    const cy = Math.round(rect.top + rect.height / 2);

    wave.style.setProperty("--ox", `${cx}px`);
    wave.style.setProperty("--oy", `${cy}px`);
    wave.style.setProperty("--dur", `${dur}ms`);
    wave.className = `qse-wave ${next === "eclipse" ? "to-eclipse" : "to-sun"} active`;
    wave.innerHTML = st.breathPause
      ? `<div class="qse-breath-ring"><span>${next === "eclipse" ? "🌑 تنفّس بهدوء… دخول كلية الطاقة" : "☀️ تنفّس بهدوء… دخول ملاذ اللغات"}</span></div>`
      : `<div class="qse-baily-bead">${next === "eclipse" ? "🌑" : "☀️"}</div>`;

    const swapDelay = st.breathPause ? 1500 : Math.round(dur * 0.56);
    const endDelay = st.breathPause ? 2200 : dur + 180;

    setTimeout(() => {
      st.realm = next;
      save();
      applyRealmIsolation(next);
    }, swapDelay);

    setTimeout(() => {
      wave.classList.remove("active");
      busy = false;
    }, endDelay);
  }

  // ===================== RENDER CELESTIAL ORB + OBSERVATORY DRAWER =====================
  function ensureDom() {
    if (!document.getElementById("qseEclipseWave")) {
      const w = document.createElement("div");
      w.id = "qseEclipseWave";
      w.className = "qse-wave";
      document.body.appendChild(w);
    }
    if (!document.getElementById("qseOrbDock")) {
      const d = document.createElement("div");
      d.id = "qseOrbDock";
      document.body.appendChild(d);
    }
    if (!document.getElementById("qseObsBackdrop")) {
      const b = document.createElement("div");
      b.id = "qseObsBackdrop";
      b.className = "qse-obs-backdrop";
      b.onclick = () => QSE.toggleDrawer(false);
      b.innerHTML = `<aside id="qseObsDrawer" class="qse-obs-drawer" onclick="event.stopPropagation()"></aside>`;
      document.body.appendChild(b);
    }
  }

  function renderCelestialOrb() {
    ensureDom();
    const dock = document.getElementById("qseOrbDock");
    if (!dock) return;
    const isUni = st.realm === "eclipse";
    const t18 = getTimeToNext18();
    const nearClass = !isUni && t18.minsLeft <= 15; // #S32 Smart Orbit Dot ONLY within 15m of class!
    const ringPct = isUni ? 82 : 68;
    const dash = Math.round((ringPct / 100) * 163);

    dock.className = `qse-orb-dock pos-${st.orbPos} sz-${st.orbSize}`;
    dock.innerHTML = `
      <div class="qse-orb-wrap">
        <button type="button" id="qseMainOrb"
          class="qse-orb ${isUni ? "is-eclipse" : "is-sun"} ${st.coronaOn ? "corona-on" : ""}"
          onmouseenter="QSE.onOrbHover()"
          onmousedown="QSE.onOrbDown()"
          onmouseup="QSE.onOrbUp()"
          onmouseleave="QSE.onOrbUp()"
          onclick="QSE.onOrbClick()"
          title="${isUni ? T("العودة إلى ☀️ نهار اللغات الخمس (⌥E)", "Return to ☀️ Languages Sanctuary (⌥E)") : T("العبور إلى 🌑 كسوف كلية الطاقة والجامعة (⌥E)", "Enter 🌑 Energy & Cyber University (⌥E)")}">
          <svg class="qse-orbit-svg" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2.2"/>
            <circle cx="30" cy="30" r="26" fill="none" stroke="${isUni ? "#60a5fa" : "#facc15"}" stroke-width="2.5" stroke-dasharray="${dash} 170" stroke-linecap="round" transform="rotate(-90 30 30)"/>
          </svg>
          <span class="qse-orb-core">${isUni ? "🌑" : "☀️"}</span>
          ${isUni ? `<span class="qse-diamond-ring"></span>` : `<span class="qse-sun-rays"></span>`}
          ${nearClass ? `<span class="qse-near-dot" title="محاضرتك تبدأ خلال أقل من 15 دقيقة!"></span>` : ""}
          <span class="qse-hold-ring" id="qseHoldRing"></span>
        </button>
        <button type="button" class="qse-star-btn" onclick="QSE.toggleDrawer()" title="${T("مرصد الشمس والكسوف (50 إضافة)", "Solar & Eclipse Observatory (50 Upgrades)")}">✦</button>
      </div>
    `;
  }

  function renderObsDrawer() {
    const bd = document.getElementById("qseObsBackdrop");
    const el = document.getElementById("qseObsDrawer");
    if (!bd || !el) return;
    bd.classList.toggle("open", drawerOpen);
    if (!drawerOpen) return;

    const moon = getRealMoonPhase();
    const t18 = getTimeToNext18();
    const isUni = st.realm === "eclipse";
    const now = new Date();
    const hrPct = Math.min(100, Math.max(0, Math.round(((now.getHours() + now.getMinutes() / 60 - 6) / 12) * 100)));
    const sunX = 16 + Math.round((hrPct / 100) * 248);
    const sunY = 66 - Math.round(Math.sin((hrPct / 100) * Math.PI) * 48);

    el.innerHTML = `
      <div class="qse-obs-head">
        <div>
          <div style="font-size:0.72rem;color:#fde047;font-weight:800;">✦ SOLAR HORIZON ECLIPSE • 50 UPGRADES (#S01–#S50)</div>
          <h3 style="margin:3px 0 0;font-size:1.15rem;">${T("مرصد الشمس والكسوف (عزل 100% للتركيز)", "Solar & Eclipse Observatory")}</h3>
        </div>
        <button type="button" class="mini" onclick="QSE.toggleDrawer(false)">✕</button>
      </div>

      <div class="qse-obs-body">
        <!-- Quick Switch & Astronomy Telemetry (#S07, #S27, #S37, #S38, #S45) -->
        <div class="qse-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="mini ${!isUni ? "navy" : ""}" onclick="QSE.switchTo('sun')">☀️ ${T("نهار اللغات (تركيز 100%)", "Sun: Languages 100%")}</button>
            <button type="button" class="mini ${isUni ? "navy" : ""}" onclick="QSE.switchTo('eclipse')">🌑 ${T("كسوف الجامعة (18 ساعة)", "Eclipse: University 18h")}</button>
          </div>
          <svg viewBox="0 0 280 82" style="width:100%;height:78px;background:rgba(0,0,0,0.22);border-radius:10px;">
            <path d="M16,66 Q140,-18 264,66" fill="none" stroke="rgba(253,224,71,0.35)" stroke-width="1.8" stroke-dasharray="4 3"/>
            <line x1="12" y1="66" x2="268" y2="66" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
            <circle cx="${sunX}" cy="${sunY}" r="8" fill="${isUni ? "#60a5fa" : "#fde047"}"/>
            <text x="16" y="78" fill="#94a3b8" font-size="8.5">06:00 شروق</text>
            <text x="140" y="78" text-anchor="middle" fill="#fde047" font-size="8.5">${moon.icon} ${moon.ar}</text>
            <text x="264" y="78" text-anchor="end" fill="#93c5fd" font-size="8.5">18:00 الكسوف</text>
          </svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;font-size:0.76rem;">
            <div class="qse-kpi"><span>🌙 لكلاس بعد 12 بالليل (12:15 ص)</span><strong class="ltr-text">${t18.str}</strong></div>
            <div class="qse-kpi"><span>🏆 رتبتك الفلكية</span><strong>${getAstronomicalRank()}</strong></div>
            <div class="qse-kpi"><span>☀️ دقائق اللغات اليوم</span><strong>${st.sunMinsToday} د</strong></div>
            <div class="qse-kpi"><span>🌑 دقائق الجامعة اليوم</span><strong>${st.eclipseMinsToday} د</strong></div>
          </div>
        </div>

        <!-- #S46 Daily Intentions Per Realm -->
        <div class="qse-card">
          <strong>🎯 ${T("نية جلسة اليوم (مستقلة لكل عالم #S46)", "Daily Realm Intentions (#S46)")}</strong>
          <label style="display:block;font-size:0.75rem;margin-top:6px;">☀️ ${T("نية اللغات:", "Languages Intention:")}
            <input class="input-field" style="width:100%;margin-top:3px;" value="${esc(st.intentSun)}" oninput="QSE.setField('intentSun', this.value)" />
          </label>
          <label style="display:block;font-size:0.75rem;margin-top:6px;">🌑 ${T("نية الجامعة:", "University Intention:")}
            <input class="input-field" style="width:100%;margin-top:3px;" value="${esc(st.intentEclipse)}" oninput="QSE.setField('intentEclipse', this.value)" />
          </label>
        </div>

        <!-- #S08 & #S09 6 Sun Themes & 6 Eclipse Themes -->
        <div class="qse-card">
          <strong>🎨 ${T("6 ثيمات نهارية للغات (#S09)", "6 Daylight Sanctuary Themes (#S09)")}</strong>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin:6px 0 10px;">
            ${Object.entries(SUN_THEMES).map(([k, v]) => `<button type="button" class="mini ${st.sunTheme === k ? "navy" : ""}" onclick="QSE.setSunTheme('${k}')">${isAr() ? v.ar : v.en}</button>`).join("")}
          </div>
          <strong>🌌 ${T("6 ثيمات فلكية للكسوف (#S08)", "6 Eclipse Night Themes (#S08)")}</strong>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
            ${Object.entries(ECLIPSE_THEMES).map(([k, v]) => `<button type="button" class="mini ${st.eclipseTheme === k ? "navy" : ""}" onclick="QSE.setEclipseTheme('${k}')">${isAr() ? v.ar : v.en}</button>`).join("")}
          </div>
        </div>

        <!-- Live Interactive Controls (#S05, #S11-#S20, #S24-#S48) -->
        <div class="qse-card">
          <strong>⚙️ ${T("ضوابط العزل الصارم والصوت والحركة", "Strict Isolation, Sound & Motion Controls")}</strong>
          <div style="display:grid;gap:6px;margin-top:8px;font-size:0.8rem;">
            ${[
              ["soundOn", "🔊 نغمات الشروق والكسوف الصوتية (#S11–#S13)"],
              ["starsOn", "✨ سماء النجوم الحية في عالم الكسوف (#S05)"],
              ["coronaOn", "👑 أشعة التاج والخاتم الماسي (#S02–#S03)"],
              ["holdToCross", "🔑 الضغط المطوّل (0.5ث) للعبور المقصود (#S18)"],
              ["breathPause", "🧘 استراحة تنفس 3 ثوانٍ أثناء الكسوف (#S20)"],
              ["autoEclipse18", "⏰ كسوف تلقائي وقت المحاضرات 18:00 (#S24)"],
              ["strictVaultLock", "🔒 قفل اللغات الصارم وقت المحاضرة (#S25)"],
              ["exitConfirm", "🛡️ تأكيد قبل مغادرة الجامعة مبكراً (#S30)"],
              ["zenHorizon", "📖 إخفاء الرأس للقراءة العميقة (#S39)"],
              ["reducedMotion", "⚡ تقليل الحركة (انتقال فوري #S48)"]
            ].map(([k, lbl]) => `
              <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:rgba(255,255,255,0.05);padding:6px 9px;border-radius:9px;cursor:pointer;">
                <span>${lbl}</span>
                <input type="checkbox" ${st[k] ? "checked" : ""} onchange="QSE.toggleFlag('${k}')" />
              </label>
            `).join("")}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="mini ${ambientOn ? "navy" : ""}" onclick="QSE.toggleAmbient()">${ambientOn ? "⏹️ إيقاف الصوت المحيطي" : "🎧 تشغيل صوت التركيز المحيطي (#S14/#S15)"}</button>
            <select class="filter-select" onchange="QSE.setField('orbPos', this.value)">
              <option value="top-left" ${st.orbPos === "top-left" ? "selected" : ""}>موقع الكوكب: أعلى اليسار</option>
              <option value="top-right" ${st.orbPos === "top-right" ? "selected" : ""}>أعلى اليمين</option>
              <option value="bottom-left" ${st.orbPos === "bottom-left" ? "selected" : ""}>أسفل اليسار</option>
              <option value="bottom-right" ${st.orbPos === "bottom-right" ? "selected" : ""}>أسفل اليمين</option>
            </select>
            <select class="filter-select" onchange="QSE.setField('orbSize', this.value)">
              <option value="sm" ${st.orbSize === "sm" ? "selected" : ""}>الحجم: همس (36px)</option>
              <option value="md" ${st.orbSize === "md" ? "selected" : ""}>متوسط (48px)</option>
              <option value="lg" ${st.orbSize === "lg" ? "selected" : ""}>فخم (58px)</option>
            </select>
            <select class="filter-select" onchange="QSE.setField('speed', this.value)">
              <option value="fast" ${st.speed === "fast" ? "selected" : ""}>السرعة: خاطف</option>
              <option value="cinematic" ${st.speed === "cinematic" ? "selected" : ""}>سينمائي</option>
              <option value="meditative" ${st.speed === "meditative" ? "selected" : ""}>تأملي</option>
            </select>
          </div>
        </div>

        <!-- Complete 50-Upgrade Verified Checklist (#S01–#S50) -->
        <div class="qse-card">
          <strong>📜 ${T("قائمة الـ 50 إضافة المفعّلة في معمارية الشمس والكسوف:", "All 50 Engineered Solar-Eclipse Upgrades:")}</strong>
          <div style="display:grid;gap:4px;margin-top:8px;max-height:220px;overflow-y:auto;font-size:0.74rem;">
            ${FEATURES_50.map((f) => `<div style="padding:4px 7px;border-radius:7px;background:rgba(255,255,255,0.04);"><strong style="color:#fde047;">${f[0]}</strong> ${f[1]}</div>`).join("")}
          </div>
          <button type="button" class="mini" style="margin-top:8px;" onclick="QSE.resetDefaults()">↻ ${T("استعادة الإعدادات الذهبية (#S49)", "Reset Defaults (#S49)")}</button>
        </div>
      </div>
    `;
  }

  // ===================== KEYBOARD SHORTCUT (#S19: Alt+E / Cmd+Shift+E) =====================
  document.addEventListener("keydown", (e) => {
    if ((e.altKey && (e.code === "KeyE" || e.key === "e" || e.key === "E")) || ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code === "KeyE")) {
      e.preventDefault();
      triggerRealmShift();
    }
  });

  const QSE = {
    init(b) {
      bridge = b;
      // Optional auto-eclipse during strict 18:00 class hours (#S24) or Weekend Sun (#S26)
      const day = new Date().getDay();
      if (st.autoEclipse18 && isInsideStrictClassHours()) st.realm = "eclipse";
      else if (st.weekendSun && (day === 5 || day === 6) && !localStorage.getItem(KEY)) st.realm = "sun";

      ensureDom();
      applyRealmIsolation(st.realm);
      setInterval(() => {
        if (st.autoEclipse18 && st.realm === "sun" && isInsideStrictClassHours()) {
          triggerRealmShift("eclipse");
        }
      }, 60000);
    },
    triggerRealmShift,
    switchTo(r) { drawerOpen = false; renderObsDrawer(); triggerRealmShift(r); },
    goUniTab(tab) {
      st.lastUniTab = tab;
      save();
      if (window.QU) window.QU.setTab(tab);
      document.querySelectorAll(".qse-uni-link").forEach((b) => b.classList.toggle("active", b.dataset.utab === tab));
    },
    toggleDrawer(force) {
      drawerOpen = typeof force === "boolean" ? force : !drawerOpen;
      renderObsDrawer();
    },
    onOrbHover() { playHoverTick(); },
    onOrbDown() {
      if (!st.holdToCross) return;
      holdPct = 0;
      clearInterval(holdIv);
      holdIv = setInterval(() => {
        holdPct += 12;
        const r = document.getElementById("qseHoldRing");
        if (r) r.style.setProperty("--hp", `${Math.min(100, holdPct)}%`);
        if (holdPct >= 100) {
          clearInterval(holdIv);
          holdPct = 0;
          triggerRealmShift();
        }
      }, 50);
    },
    onOrbUp() {
      clearInterval(holdIv);
      const r = document.getElementById("qseHoldRing");
      if (r) r.style.setProperty("--hp", "0%");
    },
    onOrbClick() {
      if (!st.holdToCross) triggerRealmShift();
    },
    setSunTheme(k) { st.sunTheme = k; save(); applyRealmIsolation(st.realm); },
    setEclipseTheme(k) { st.eclipseTheme = k; save(); applyRealmIsolation(st.realm); },
    toggleFlag(k) { st[k] = !st[k]; save(); applyRealmIsolation(st.realm); },
    setField(k, v) { st[k] = v; save(); renderCelestialOrb(); if (drawerOpen) renderObsDrawer(); },
    toggleAmbient: toggleAmbientSound,
    syncUiLang() { applyRealmIsolation(st.realm); },
    resetDefaults() {
      st = defaultState();
      save();
      applyRealmIsolation(st.realm);
      toast("✨ تم استعادة إعدادات الشمس والكسوف الذهبية!", "ok");
    }
  };

  window.QSE = QSE;
})();
