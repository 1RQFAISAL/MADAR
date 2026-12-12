/* ============================================================================
 * MADAR OS CORE (v48 — window.QOS)
 * Powers Shared Personal OS Infrastructure across ☀️ Sun & 🌑 Eclipse:
 *   #1  Cross-Device SQLite Vault Sync (Mac <-> iPhone <-> iPad)
 *   #2  macOS LaunchAgent 24/7 Auto-Start Control
 *   #3  Tonight's Mission Command Strip (Zero Decision Fatigue)
 *   #6  Offline F9 Fonts Status & Trigger
 *   #8  Tailscale Private Mesh Status & Setup
 *   #11 Automated Friday Executive Briefing (Printable Scorecard)
 *   #13 Privacy Blur & 4-Digit PIN Lock
 *   #14 Flexible Schedule, Shift & Curriculum Editor (incl. Spanish ES toggle!)
 *   #19 Circadian Burnout & Fatigue Shield (15-min Minimum Effective Dose)
 *   #20 Anki (.csv/.tsv) Import & Export Engine
 *   #21 2027 Legacy Timeline (Printable Journey to Dec 2027)
 *   #23 Faisal's Daily Audio Briefing Podcast MP3 (edge_tts Saudi Voice)
 *   #28 Ebbinghaus Memory Decay Radar & 7-Min Memory Rescue
 *   #29 Nightly Prep Agent & iCloud Drive Backup
 * ============================================================================ */
(function () {
  "use strict";

  const OS_KEY = "madar_os_state_v48";
  const DEFAULT_STATE = {
    pinHash: "",
    privacyBlurred: false,
    burnoutMode: false,
    lastSleepHours: 7,
    shiftType: "normal",
    spanishEnabled: false,
    uniStartTime: "00:15",
    langStartTime: "03:45",
    customCourses: [],
    lastStudied: {
      de: Date.now() - 10 * 3600000,
      zh: Date.now() - 80 * 3600000,
      ru: Date.now() - 48 * 3600000,
      fr: Date.now() - 26 * 3600000,
      it: Date.now() - 95 * 3600000,
      d1: Date.now() - 12 * 3600000,
      d2: Date.now() - 36 * 3600000,
      d3: Date.now() - 78 * 3600000,
      d4: Date.now() - 20 * 3600000,
      d5: Date.now() - 88 * 3600000
    },
    milestones: [
      { date: "2026-12-08", title: "إطلاق منصة مَدار | MADAR v48 بشعار MS4 وخط F9", realm: "both", done: true },
      { date: "2026-12-09", title: "🏅 شهادة EF SET الرسمية: 50/100 B1+ (استماع 56 B2 • تحدث 53 B2) — بدء خطة C1", realm: "sun", done: true },
      { date: "2027-01-01", title: "انطلاق الفصل الجامعي الصارم (18 ساعة • 12:15 ص)", realm: "eclipse", done: false },
      { date: "2027-03-15", title: "إتقان أول 300 كلمة + A1 في اللغات الخمس", realm: "sun", done: false },
      { date: "2027-06-30", title: "تخطي 85%+ في محاكي CompTIA Security+ SY0-701", realm: "eclipse", done: false },
      { date: "2027-09-15", title: "إنجاز مشروع التخرج في أمن الطاقة و NCA OTCC", realm: "eclipse", done: false },
      { date: "2027-12-31", title: "🎓 يوم التخرج الجامعي + دبلوم اللغات الخمس B1", realm: "both", done: false }
    ],
    geminiKey: "",
    groqKey: "",
    azureKey: "",
    azureRegion: "eastus",
    lastBriefingUrl: "",
    lastSyncRev: 0,
    lastSyncTime: "",
    csFinals: [
      { id: "cs1", name: "شبكات الحاسب / أمن المعلومات", date: "2026-12-16", total: 8, done: 2 },
      { id: "cs2", name: "نظم التشغيل / قواعد البيانات", date: "2026-12-21", total: 10, done: 3 },
      { id: "cs3", name: "هندسة البرمجيات / الخوارزميات", date: "2026-12-27", total: 9, done: 2 }
    ]
  };

  let st = loadState();
  let sysStatus = null;
  let activeHubTab = "mission";

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(OS_KEY) || "null");
      if (raw && typeof raw === "object") {
        return Object.assign({}, DEFAULT_STATE, raw, {
          lastStudied: Object.assign({}, DEFAULT_STATE.lastStudied, raw.lastStudied || {}),
          milestones: Array.isArray(raw.milestones) && raw.milestones.length ? raw.milestones : DEFAULT_STATE.milestones,
          csFinals: Array.isArray(raw.csFinals) && raw.csFinals.length ? raw.csFinals : DEFAULT_STATE.csFinals
        });
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState() {
    try { localStorage.setItem(OS_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function toast(msg, kind) {
    if (typeof window.showToast === "function") window.showToast(msg, kind);
  }

  function curRealm() {
    return document.documentElement.getAttribute("data-realm") || "sun";
  }

  function detectDevice() {
    const ua = navigator.userAgent || "";
    if (/iPhone/i.test(ua)) return "iPhone-13-mini";
    if (/iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "iPad-Air-11";
    return "MacBook-Air-M2";
  }

  // ==================== #1 FULL CROSS-DEVICE SQLITE VAULT SYNC ====================
  function collectAllLocalKeys() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith("quinque_") || k.startsWith("madar_") || k.startsWith("ql_")) {
        out[k] = localStorage.getItem(k);
      }
    }
    return out;
  }

  async function pushVault(silent) {
    try {
      const res = await fetch("/api/vault/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: collectAllLocalKeys(), device: detectDevice() })
      }).then((r) => r.json());
      if (res && res.ok) {
        st.lastSyncRev = res.rev;
        st.lastSyncTime = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        saveState();
        if (!silent) toast(`☁️ تمت مزامنة ${res.savedKeys} ملف تقدم بنجاح (النسخة #${res.rev})!`, "ok");
        renderHubModalBody();
      }
      return res;
    } catch (e) {
      if (!silent) toast("⚠️ تعذر الاتصال بسيرفر المزامنة المحلي.", "warn");
      return null;
    }
  }

  async function pullVault(silent) {
    try {
      const res = await fetch("/api/vault/pull").then((r) => r.json());
      if (res && res.ok && res.items && res.keyCount > 0) {
        let applied = 0;
        Object.entries(res.items).forEach(([k, v]) => {
          if (k && typeof v === "string") {
            localStorage.setItem(k, v);
            applied++;
          }
        });
        st = loadState();
        st.lastSyncRev = res.rev;
        st.lastSyncTime = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        saveState();
        if (!silent) {
          toast(`✅ تم سحب ${applied} سجل تقدم من خزنة أجهزتك (${res.lastDevice})! جاري التحديث...`, "ok");
          setTimeout(() => location.reload(), 650);
        }
      } else if (!silent) {
        toast("ℹ️ الخزنة المركزية فارغة — اضغط «رفع تقدم هذا الجهاز» أولاً.", "warn");
      }
      return res;
    } catch (e) {
      if (!silent) toast("⚠️ تعذر سحب البيانات من السيرفر.", "warn");
      return null;
    }
  }

  // ==================== #13 PRIVACY BLUR & 4-DIGIT PIN LOCK ====================
  function ensurePrivacyOverlay() {
    if (document.getElementById("madarPrivacyLock")) return;
    const ov = document.createElement("div");
    ov.id = "madarPrivacyLock";
    ov.className = "madar-privacy-overlay";
    ov.innerHTML = `
      <div class="madar-privacy-card">
        <img src="assets/madar_logo_sun.png?v=48" alt="MADAR" style="width:64px;height:64px;border-radius:16px;margin-bottom:10px;border:1.5px solid #eab308;" />
        <h2 style="margin:0 0 6px;">🔒 وضع الخصوصية مفعّل</h2>
        <p style="font-size:0.84rem;opacity:0.8;margin:0 0 14px;">تم إخفاء الدرجات والملاحظات والسجلات الحساسة مؤقتاً.</p>
        <div id="madarPinBox" style="display:none;margin-bottom:12px;">
          <input id="madarPinUnlockIn" type="password" inputmode="numeric" maxlength="6" class="input-field" placeholder="أدخل الرمز السري (PIN)" style="text-align:center;font-size:1.1rem;letter-spacing:6px;width:190px;" onkeydown="if(event.key==='Enter') QOS.unlockPrivacy()" />
        </div>
        <button type="button" class="navy" onclick="QOS.unlockPrivacy()">🔓 فتح الشاشة والعودة للعمل</button>
      </div>
    `;
    document.body.appendChild(ov);
  }

  function simpleHash(pin) {
    let h = 2166136261;
    for (let i = 0; i < pin.length; i++) {
      h ^= pin.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "p_" + (h >>> 0).toString(16);
  }

  function togglePrivacyLock(force) {
    ensurePrivacyOverlay();
    const on = typeof force === "boolean" ? force : !st.privacyBlurred;
    st.privacyBlurred = on;
    saveState();
    const ov = document.getElementById("madarPrivacyLock");
    const pinBox = document.getElementById("madarPinBox");
    if (ov) ov.classList.toggle("open", on);
    if (pinBox) pinBox.style.display = st.pinHash ? "block" : "none";
    document.body.classList.toggle("madar-privacy-active", on);
    if (on && st.pinHash) {
      setTimeout(() => { const inp = document.getElementById("madarPinUnlockIn"); if (inp) { inp.value = ""; inp.focus(); } }, 80);
    }
  }

  function unlockPrivacy() {
    if (st.pinHash) {
      const val = ((document.getElementById("madarPinUnlockIn") || {}).value || "").trim();
      if (simpleHash(val) !== st.pinHash) {
        toast("❌ الرمز السري غير صحيح!", "warn");
        return;
      }
    }
    togglePrivacyLock(false);
  }

  function setPin(pin) {
    const clean = String(pin || "").trim();
    if (!clean) {
      st.pinHash = "";
      saveState();
      toast("🔓 تم إزالة الرمز السري — القفل الآن بالتمويه السريع فقط.", "ok");
    } else if (clean.length < 4) {
      toast("⚠️ أدخل 4 أرقام على الأقل للرمز السري.", "warn");
      return;
    } else {
      st.pinHash = simpleHash(clean);
      saveState();
      toast("🔐 تم حفظ الرمز السري بنجاح!", "ok");
    }
    renderHubModalBody();
  }

  // ==================== #3 TONIGHT'S MISSION STRIP + #19 BURNOUT SHIELD ====================
  function ensureMissionStrip() {
    const header = document.querySelector(".top-header.flagship-header");
    if (!header) return;
    let strip = document.getElementById("madarTonightStrip");
    if (!strip) {
      strip = document.createElement("div");
      strip.id = "madarTonightStrip";
      strip.className = "madar-tonight-strip";
      header.insertAdjacentElement("afterend", strip);
    }
    renderMissionStrip();
  }

  function getTonightMissionData() {
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const realm = curRealm();
    if (st.burnoutMode) {
      return {
        badge: "🩺 وضع الحفاظ الذكي (15 د)",
        title: realm === "eclipse"
          ? "مهمة الحد الأدنى الليلة: 10 أسئلة Security+ سريعة + تسجيل حضور محاضرة واحدة فقط"
          : "مهمة الحد الأدنى الليلة: 5 دقائق استماع + 10 بطاقات SRS للحفاظ على السلسلة بدون إرهاق",
        ctaLabel: realm === "eclipse" ? "▶ ابدأ 10 أسئلة سريعة" : "▶ ابدأ إنقاذ السلسلة",
        ctaFn: realm === "eclipse" ? "QEE && QEE.openSub('exam')" : "switchView('srs')"
      };
    }
    if (realm === "eclipse") {
      const isLive = mins >= 15 && mins <= 210;
      return {
        badge: isLive ? "🔴 قاعة الجامعة مفتوحة الآن" : `🌑 مهمة الليلة • ${st.uniStartTime} ص`,
        title: isLive
          ? "محاضرة جامعة أمن الطاقة والحوكمة شغالة الآن (12:15 ص – 03:30 ص) — سجّل حضورك وافتح الكتاب"
          : `الخطوة التالية: حضّر ملخص محاضرة ${st.uniStartTime} ص + 15 دقيقة مختبر Security+ / NCA OTCC`,
        ctaLabel: isLive ? "🎓 دخول القاعة الآن" : "🏛️ فتح مختبر النخبة 2027",
        ctaFn: isLive ? "QU && QU.setTab('schedule')" : "QU && QU.setTab('elite')"
      };
    }
    const isFajr = mins >= 300 && mins <= 330;
    if (isFajr) {
      return {
        badge: "🕌 وقت صلاة الفجر (05:00 – 05:30 ص)",
        title: "تقبّل الله طاعتك يا فيصل — لا توجد أي محاضرات من 05:00 إلى 05:30 ص.",
        ctaLabel: "✨ استراحة مباركة",
        ctaFn: "QOS.openHub('mission')"
      };
    }
    const isLangTime = mins >= 225 && mins <= 295;
    if (window.QEN && window.QEN.isHoldActive && window.QEN.isHoldActive()) {
      const ar = document.documentElement.lang === "ar";
      return {
        englishSession: true,
        badge: ar ? "جلسة اليوم: الإنجليزية C1 — 25 دقيقة" : "Today’s English session — 25 minutes",
        title: ar ? "تدريب مركّز على القراءة والكتابة (خطة الوصول لـ C1)" : "Focused reading & writing practice (C1 roadmap)",
        ctaLabel: ar ? "🎯 ابدأ جلسة الإنجليزية" : "🎯 Start English session",
        ctaFn: "QOS.enterLectureFocus()"
      };
    }
    return {
      badge: isLangTime ? "☀️ محاضرة اللغات الآن (03:45 – 04:55 ص)" : `☀️ مهمة اليوم • ${st.langStartTime} ص (🕌 الفجر محجوز 05:00–05:30)`,
      title: isLangTime
        ? "وقتك الذهبي لأكاديمية اللغات الخمس (03:45 ص – 04:55 ص • تنتهي قبل صلاة الفجر!) — انطلق!"
        : `الخطوة التالية: جلسة اللغات الخمس (${st.langStartTime} – 04:55 ص) + مراجعة بطاقات SRS${st.spanishEnabled ? " (+ الإسبانية ES مفعّلة)" : ""}`,
      ctaLabel: isLangTime ? "🎓 دخول أكاديمية اللغات" : "🌟 استوديو النخبة للغات",
      ctaFn: isLangTime ? "switchView('langAcademy')" : "switchView('sunElite')"
    };
  }

  function renderMissionStrip() {
    const strip = document.getElementById("madarTonightStrip");
    if (!strip) return;
    const m = getTonightMissionData();
    strip.classList.toggle("is-burnout", !!st.burnoutMode);
    strip.classList.toggle("english-session", !!m.englishSession);
    if (m.englishSession) {
      const ar = document.documentElement.lang === "ar";
      const showPlan = ar ? "عرض الخطة الكاملة" : "Show full plan";
      const hidePlan = ar ? "إخفاء الخطة الكاملة" : "Hide full plan";
      const expanded = strip.classList.contains("plan-open");
      strip.innerHTML = `
        <div class="mts-main" dir="auto"><strong>${m.badge}</strong><span class="mts-text">${m.title}</span></div>
        <div class="mts-actions"><button type="button" class="navy mini" onclick="${m.ctaFn}">${m.ctaLabel}</button>
        <button type="button" class="mini" aria-controls="curriculumView" aria-expanded="${expanded}">${expanded ? hidePlan : showPlan}</button></div>`;
      const toggle = strip.querySelector("[aria-expanded]");
      toggle.onclick = () => {
        const open = strip.classList.toggle("plan-open");
        if (open) switchView("curriculum");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? hidePlan : showPlan;
      };
      return;
    }
    strip.innerHTML = `
      <div class="mts-main">
        <span class="mts-badge">${m.badge}</span>
        <span class="mts-text">${esc(m.title)}</span>
      </div>
      <div class="mts-actions">
        <button type="button" class="navy mini" onclick="QOS.enterLectureFocus()">🎯 دخول المحاضرة (بدون تشويش)</button>
        <button type="button" class="mini" onclick="${m.ctaFn}">${m.ctaLabel}</button>
        <button type="button" class="mini" onclick="QOS.toggleBurnout()" title="درع الإرهاق: يقلّص جلسة الليلة إلى 15 دقيقة عند قلة النوم">${st.burnoutMode ? "⚡ وضع عادي" : "🩺 مرهق؟"}</button>
        <button type="button" class="mini" onclick="QOS.openHub('mission')" title="مركز مَدار OS: المزامنة، التقرير الأسبوعي، رادار النسيان، البودكاست، Anki، التايملاين">⚙️ مركز OS</button>
      </div>
    `;
  }

  let focusTimerId = null;
  let focusSecs = 0;

  function ensureFocusBar() {
    if (document.getElementById("madarFocusClassroomBar")) return;
    const bar = document.createElement("div");
    bar.id = "madarFocusClassroomBar";
    bar.className = "madar-focus-classroom-bar";
    document.body.appendChild(bar);
  }

  function renderFocusBar() {
    const bar = document.getElementById("madarFocusClassroomBar");
    if (!bar) return;
    const realm = curRealm();
    const isEn = realm === "sun" && window.QEN && window.QEN.isHoldActive && window.QEN.isHoldActive();
    const label = realm === "eclipse"
      ? "🌑 قاعة محاضرة الجامعة (وضع التركيز الصامت)"
      : (isEn ? "🇬🇧 قاعة الإنجليزية C1 (وضع التركيز الصامت)" : "☀️ قاعة أكاديمية اللغات الخمس (وضع التركيز الصامت)");
    const mm = String(Math.floor(focusSecs / 60)).padStart(2, "0");
    const ss = String(focusSecs % 60).padStart(2, "0");
    const quickLinks = realm === "eclipse"
      ? `<button type="button" class="mini" onclick="QU && QU.setTab('schedule')">📅 الحضور والجدول</button><button type="button" class="mini" onclick="QU && QU.setTab('courses')">📚 الكتب</button><button type="button" class="mini" onclick="QU && QU.setTab('elite')">🏛️ مختبر النخبة</button>`
      : (isEn
        ? `<button type="button" class="mini" onclick="QEN && QEN.setTab('reading')">📖 القراءة الطويلة</button><button type="button" class="mini" onclick="QEN && QEN.setTab('writing')">✍️ الكتابة</button><button type="button" class="mini" onclick="QEN && QEN.setTab('oxford500')">📦 500 كلمة</button>`
        : `<button type="button" class="mini" onclick="switchView('langAcademy')">🎓 جدول اللغات</button><button type="button" class="mini" onclick="switchView('srs')">🧠 المراجعة SRS</button>`);

    bar.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="mts-badge">🎯 تركيز 100%</span>
        <strong style="font-size:0.86rem;">${label}</strong>
        <span id="madarFocusClock" style="font-variant-numeric:tabular-nums;font-weight:900;color:#eab308;font-size:0.92rem;">⏱️ ${mm}:${ss}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${quickLinks}
        <button type="button" class="navy mini" onclick="QOS.exitLectureFocus()">✕ خروج من وضع التركيز</button>
      </div>
    `;
  }

  function enterLectureFocus() {
    ensureFocusBar();
    const realm = curRealm();
    const isEn = realm === "sun" && window.QEN && window.QEN.isHoldActive && window.QEN.isHoldActive();
    if (realm === "eclipse") {
      if (typeof window.switchView === "function") window.switchView("university");
      if (window.QU && window.QU.setTab) window.QU.setTab("schedule");
    } else if (isEn) {
      if (typeof window.switchView === "function") window.switchView("englishC1");
      if (window.QEN && window.QEN.setTab) window.QEN.setTab("reading");
    } else {
      if (typeof window.switchView === "function") window.switchView("langAcademy");
    }
    document.documentElement.classList.add("madar-lecture-focus");
    focusSecs = 0;
    if (focusTimerId) clearInterval(focusTimerId);
    renderFocusBar();
    focusTimerId = setInterval(() => {
      focusSecs++;
      const el = document.getElementById("madarFocusClock");
      if (el) {
        const mm = String(Math.floor(focusSecs / 60)).padStart(2, "0");
        const ss = String(focusSecs % 60).padStart(2, "0");
        el.textContent = `⏱️ ${mm}:${ss}`;
      }
    }, 1000);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast("🎯 دخلت قاعة المحاضرة بدون تشويش — تم إخفاء كل العناصر الجانبية لتركيز 100%!", "ok");
  }

  function exitLectureFocus() {
    document.documentElement.classList.remove("madar-lecture-focus");
    if (focusTimerId) { clearInterval(focusTimerId); focusTimerId = null; }
    toast("✅ تم الخروج من وضع التركيز الصامت وعودة الواجهة الكاملة.", "ok");
  }

  function toggleBurnout() {
    st.burnoutMode = !st.burnoutMode;
    saveState();
    renderMissionStrip();
    toast(st.burnoutMode ? "🩺 تم تفعيل درع الإرهاق: جلسة الليلة مقلّصة إلى 15 دقيقة عالية العائد." : "⚡ تم العودة لوضع الأداء الكامل!", "ok");
    renderHubModalBody();
  }

  // ==================== #23 DAILY AUDIO BRIEFING PODCAST (edge_tts MP3) ====================
  async function generatePodcast() {
    const realm = curRealm();
    const btn = document.getElementById("qosPodcastBtn");
    if (btn) { btn.disabled = true; btn.textContent = "⏳ جاري توليد حلقة اليوم بالصوت السعودي..."; }
    try {
      const custom = (document.getElementById("qosPodcastScript") || {}).value || "";
      const res = await fetch("/api/briefing/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ script: custom, realm })
      }).then((r) => r.json());
      if (res && res.ok) {
        st.lastBriefingUrl = res.url;
        saveState();
        toast(`🎙️ حلقة اليوم جاهزة (${res.sizeKB} KB) — يمكنك تشغيلها أو تحميلها للسيارة!`, "ok");
        renderHubModalBody();
      } else {
        toast("⚠️ تعذر توليد الحلقة الصوتية الآن.", "warn");
      }
    } catch (e) {
      toast("⚠️ تأكد من تشغيل السيرفر والاتصال لتوليد الصوت.", "warn");
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "🎙️ توليد حلقة بودكاست اليوم (MP3)"; }
    }
  }

  // ==================== #20 ANKI (.CSV / .TSV) IMPORT & EXPORT ====================
  function exportAnkiCsv() {
    const srsRaw = JSON.parse(localStorage.getItem("quinque_srs_v1") || "null") || {};
    const cards = Object.values(srsRaw.cards || srsRaw || {});
    const rows = [["Front", "Back", "Language", "Tags"]];
    if (Array.isArray(cards) && cards.length) {
      cards.forEach((c) => {
        if (c && (c.front || c.target || c.word)) {
          rows.push([
            c.front || c.target || c.word || "",
            c.back || c.ar || c.en || c.meaning || "",
            c.lang || "MADAR",
            "MADAR_2027"
          ]);
        }
      });
    } else {
      rows.push(["Guten Abend, wie geht es Ihnen?", "مساء الخير، كيف حالك؟", "de", "MADAR_DE"]);
      rows.push(["NCA OTCC 2-1", "عزل شبكة التقنيات التشغيلية OT عبر IDMZ و Data Diode", "GRC", "MADAR_UNI"]);
      rows.push(["CompTIA SY0-701: Least Privilege", "منح المستخدم أقل صلاحية ممكنة لأداء مهمته فقط", "Sec+", "MADAR_UNI"]);
    }
    const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `MADAR_Anki_Export_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast(`📤 تم تصدير ${rows.length - 1} بطاقة بصيغة Anki CSV جاهزة للاستيراد!`, "ok");
  }

  function importAnkiFile(evt) {
    const file = evt.target && evt.target.files && evt.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const imported = [];
      lines.forEach((ln, idx) => {
        if (idx === 0 && /^front[,;\t]/i.test(ln)) return;
        const sep = ln.includes("\t") ? "\t" : (ln.includes(";") ? ";" : ",");
        const parts = ln.split(sep).map((p) => p.replace(/^"|"$/g, "").trim());
        if (parts.length >= 2 && parts[0]) {
          imported.push({ id: "anki_" + Date.now() + "_" + idx, front: parts[0], back: parts[1], lang: parts[2] || "custom", addedAt: Date.now() });
        }
      });
      const prev = JSON.parse(localStorage.getItem("madar_anki_imported_v48") || "[]");
      localStorage.setItem("madar_anki_imported_v48", JSON.stringify(imported.concat(prev).slice(0, 2000)));
      toast(`📥 تم استيراد ${imported.length} بطاقة بنجاح من ${file.name}!`, "ok");
      renderHubModalBody();
    };
    reader.readAsText(file);
  }

  // ==================== #28 MEMORY DECAY RADAR ====================
  function computeDecayItems() {
    const now = Date.now();
    const defs = [
      { key: "de", label: "الألمانية 🇩🇪 (Goethe)", realm: "sun" },
      { key: "zh", label: "الصينية 🇨🇳 (HSK)", realm: "sun" },
      { key: "ru", label: "الروسية 🇷🇺 (TORFL)", realm: "sun" },
      { key: "fr", label: "الفرنسية 🇫🇷 (DELF)", realm: "sun" },
      { key: "it", label: "الإيطالية 🇮🇹 (CILS)", realm: "sun" },
      { key: "d1", label: "Sec+ 1.0 المفاهيم العامة", realm: "eclipse" },
      { key: "d2", label: "Sec+ 2.0 التهديدات والثغرات", realm: "eclipse" },
      { key: "d3", label: "Sec+ 3.0 البنية والأمن OT/IT", realm: "eclipse" },
      { key: "d4", label: "Sec+ 4.0 العمليات والاستجابة", realm: "eclipse" },
      { key: "d5", label: "Sec+ 5.0 الحوكمة NCA GRC", realm: "eclipse" }
    ];
    return defs.map((d) => {
      const hrs = Math.max(1, Math.round((now - (st.lastStudied[d.key] || now - 90 * 3600000)) / 3600000));
      const retention = Math.max(18, Math.round(100 * Math.exp(-hrs / 96)));
      return Object.assign({}, d, { hrs, retention, urgent: hrs >= 72 });
    });
  }

  function markReviewed(key) {
    st.lastStudied[key] = Date.now();
    saveState();
    toast("✅ تم إنعاش الذاكرة لهذا المجال إلى 100%!", "ok");
    renderHubModalBody();
  }

  // ==================== #21 LEGACY TIMELINE ====================
  function addMilestone() {
    const title = ((document.getElementById("qosMsTitle") || {}).value || "").trim();
    const date = (document.getElementById("qosMsDate") || {}).value || new Date().toISOString().slice(0, 10);
    if (!title) return toast("⚠️ اكتب عنوان المحطة أو الإنجاز أولاً.", "warn");
    st.milestones.push({ date, title, realm: curRealm(), done: true });
    st.milestones.sort((a, b) => a.date.localeCompare(b.date));
    saveState();
    toast("🏆 تمت إضافة الإنجاز إلى سجل رحلة 2027!", "ok");
    renderHubModalBody();
  }

  function toggleMilestone(idx) {
    if (!st.milestones[idx]) return;
    st.milestones[idx].done = !st.milestones[idx].done;
    saveState();
    renderHubModalBody();
  }

  // ==================== #14 FLEXIBLE SCHEDULE & SPANISH TOGGLE ====================
  function saveSchedulePrefs() {
    const uni = (document.getElementById("qosUniStart") || {}).value || "00:15";
    const lang = (document.getElementById("qosLangStart") || {}).value || "03:45";
    const shift = (document.getElementById("qosShiftSel") || {}).value || "normal";
    const es = !!(document.getElementById("qosEsChk") || {}).checked;
    const gkey = ((document.getElementById("qosGeminiKey") || {}).value || "").trim();
    const grkey = ((document.getElementById("qosGroqKey") || {}).value || "").trim();
    const azkey = ((document.getElementById("qosAzureKey") || {}).value || "").trim();
    const azreg = ((document.getElementById("qosAzureRegion") || {}).value || "eastus").trim();
    st.uniStartTime = uni;
    st.langStartTime = lang;
    st.shiftType = shift;
    st.spanishEnabled = es;
    st.geminiKey = gkey;
    st.groqKey = grkey;
    st.azureKey = azkey;
    st.azureRegion = azreg || "eastus";
    saveState();
    renderMissionStrip();
    toast("✅ تم حفظ إعدادات الشفت، الأوقات، والذكاء الدائم (AI + Pronunciation) بنجاح!", "ok");
    renderHubModalBody();
  }

  // ==================== OPEN UNIVERSAL NOTEBOOK & SVG MIND-MAP (v61) ====================
  let knNotes = [];
  let knFilter = "";
  let knLoaded = false;

  async function loadKnowledgeNotes() {
    try {
      const res = await fetch("/api/knowledge/list").then((r) => r.json());
      if (res && res.ok) {
        knNotes = res.notes || [];
        knLoaded = true;
      }
    } catch (_) {}
    if (activeHubTab === "knowledge") renderHubModalBody();
  }

  async function saveKnowledgeNote() {
    const domain = ((document.getElementById("qosKnDomain") || {}).value || "معرفة عامة").trim();
    const title = ((document.getElementById("qosKnTitle") || {}).value || "").trim();
    const body = ((document.getElementById("qosKnBody") || {}).value || "").trim();
    const links = ((document.getElementById("qosKnLinks") || {}).value || "").trim();
    if (!title) return toast("⚠️ أدخل عنوان الملاحظة أو الفكرة أولاً.", "warn");
    try {
      const res = await fetch("/api/knowledge/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain, title, body, links })
      }).then((r) => r.json());
      if (res && res.ok) {
        toast("🧠 تم حفظ الملاحظة وربطها تلقائياً في الخريطة الذهنية (SQLite)!", "ok");
        await loadKnowledgeNotes();
      } else {
        toast(`⚠️ ${(res && res.error) || "تعذر الحفظ"}`, "warn");
      }
    } catch (_) {
      toast("⚠️ تعذر الاتصال بسيرفر حفظ الملاحظات.", "warn");
    }
  }

  async function deleteKnowledgeNote(id) {
    try {
      await fetch("/api/knowledge/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      toast("🗑️ تم حذف الملاحظة.", "ok");
      await loadKnowledgeNotes();
    } catch (_) {}
  }

  function addKnowledgeToSrs(title, body, domain) {
    try {
      const key = "madar_anki_imported_v48";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.unshift({ front: `[${domain}] ${title}`, back: (body || title).slice(0, 260) });
      localStorage.setItem(key, JSON.stringify(prev.slice(0, 2000)));
      toast("🧠 تمت إضافة الملاحظة إلى بطاقات المراجعة المتباعدة SRS / Anki!", "ok");
    } catch (_) {}
  }

  function buildMindMapSvg(notes) {
    const W = 760, H = 310, cx = W / 2, cy = H / 2;
    const domains = [];
    const domMap = {};
    (notes || []).forEach((n) => {
      const d = n.domain || "معرفة عامة";
      if (!domMap[d]) { domMap[d] = []; domains.push(d); }
      domMap[d].push(n);
    });
    const palette = ["#10b981", "#eab308", "#38bdf8", "#a855f7", "#f97316", "#ec4899"];
    let edges = "", nodes = "";
    const dCount = Math.max(1, domains.length);
    domains.slice(0, 8).forEach((dom, i) => {
      const ang = (Math.PI * 2 * i) / dCount - Math.PI / 2;
      const dx = Math.round(cx + Math.cos(ang) * 145);
      const dy = Math.round(cy + Math.sin(ang) * 95);
      const col = palette[i % palette.length];
      edges += `<line x1="${cx}" y1="${cy}" x2="${dx}" y2="${dy}" stroke="${col}" stroke-width="2.2" stroke-opacity="0.72" />`;
      const items = domMap[dom].slice(0, 3);
      items.forEach((it, j) => {
        const subAng = ang + (j - (items.length - 1) / 2) * 0.42;
        const nx = Math.max(68, Math.min(W - 68, Math.round(dx + Math.cos(subAng) * 118)));
        const ny = Math.max(26, Math.min(H - 26, Math.round(dy + Math.sin(subAng) * 62)));
        edges += `<line x1="${dx}" y1="${dy}" x2="${nx}" y2="${ny}" stroke="${col}" stroke-width="1.3" stroke-dasharray="4 3" stroke-opacity="0.65" />`;
        const lbl = (it.title || "").slice(0, 20) + ((it.title || "").length > 20 ? "…" : "");
        nodes += `<g style="cursor:pointer;" onclick="QOS.filterKnowledge('${esc(dom).replace(/'/g, "\\'")}')">
          <rect x="${nx - 62}" y="${ny - 13}" width="124" height="26" rx="9" fill="#0f172a" stroke="${col}" stroke-width="1.2" />
          <text x="${nx}" y="${ny + 4}" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">${esc(lbl)}</text>
        </g>`;
      });
      const dLbl = dom.slice(0, 18);
      nodes += `<g style="cursor:pointer;" onclick="QOS.filterKnowledge('${esc(dom).replace(/'/g, "\\'")}')">
        <rect x="${dx - 58}" y="${dy - 15}" width="116" height="30" rx="14" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="1.8" />
        <text x="${dx}" y="${dy + 4}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">${esc(dLbl)} (${domMap[dom].length})</text>
      </g>`;
    });
    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;border-radius:14px;background:radial-gradient(circle at 50% 50%, #102a22 0%, #091319 100%);border:1px solid rgba(234,179,8,0.35);">
        ${edges}
        <g style="cursor:pointer;" onclick="QOS.filterKnowledge('')">
          <circle cx="${cx}" cy="${cy}" r="36" fill="#0f4c3a" stroke="#eab308" stroke-width="2.5" />
          <text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="#fef08a" font-size="12" font-weight="900">مَدار</text>
          <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#e2e8f0" font-size="9.5">${notes.length} عقدة</text>
        </g>
        ${nodes}
      </svg>
    `;
  }

  // ==================== #2 / #6 / #8 / #29 SYSTEM ACTIONS ====================
  async function refreshSystemStatus() {
    try {
      sysStatus = await fetch("/api/system/status").then((r) => r.json());
    } catch (_) {}
    renderHubModalBody();
  }

  async function runIcloudBackup() {
    toast("⏳ جاري أخذ نسخة احتياطية كاملة وحفظها في iCloud Drive...", "ok");
    try {
      const res = await fetch("/api/system/backup_icloud", { method: "POST" }).then((r) => r.json());
      if (res && res.ok) {
        toast(res.icloudBackedUp
          ? `☁️ تم الحفظ في iCloud Drive بنجاح (${res.keyCount} سجل • ${res.sizeKB} KB)!`
          : `💾 تم الحفظ محلياً في الماك (${res.sizeKB} KB) — فعّل iCloud Drive للحفظ السحابي التلقائي.`, "ok");
        refreshSystemStatus();
      }
    } catch (_) {
      toast("⚠️ تعذر تشغيل النسخ الاحتياطي.", "warn");
    }
  }

  async function cacheOfflineFonts() {
    toast("⏳ جاري تحميل وتخزين خطوط F9 (Amiri + IBM Plex) للعمل بدون إنترنت...", "ok");
    try {
      const res = await fetch("/api/system/cache_fonts", { method: "POST" }).then((r) => r.json());
      if (res && res.ok) {
        toast(`✅ تم حفظ ${res.totalFiles} ملف خط محلياً (100% Offline)!`, "ok");
        refreshSystemStatus();
      } else {
        toast("⚠️ تعذر تحميل ملفات الخط — تأكد من الاتصال بالإنترنت.", "warn");
      }
    } catch (_) {}
  }

  // ==================== HUB MODAL UI ====================
  function ensureHubModal() {
    if (document.getElementById("madarOsModal")) return;
    const m = document.createElement("div");
    m.id = "madarOsModal";
    m.className = "modal-backdrop";
    m.style.zIndex = "1550";
    m.onclick = () => closeHub();
    m.innerHTML = `
      <div class="modal madar-os-modal" onclick="event.stopPropagation()">
        <div class="modal-head" style="margin-bottom:10px;">
          <div>
            <h2 style="margin:0;">⚙️ مركز نظام مَدار | MADAR Personal OS</h2>
            <p class="muted" style="margin:2px 0 0;font-size:0.78rem;">المزامنة الكاملة، التقرير الأسبوعي، رادار النسيان، البودكاست اليومي، Anki، التايملاين، الخصوصية، والنظام</p>
          </div>
          <button type="button" class="navy mini" onclick="QOS.closeHub()">✕ إغلاق</button>
        </div>
        <div class="qx-tabs-bar" id="madarOsTabs" style="margin-bottom:12px;"></div>
        <div id="madarOsBody"></div>
      </div>
    `;
    document.body.appendChild(m);
  }

  function openHub(tab) {
    ensureHubModal();
    if (tab) activeHubTab = tab;
    const m = document.getElementById("madarOsModal");
    if (m) m.classList.add("open");
    renderHubModalBody();
    refreshSystemStatus();
  }

  function closeHub() {
    const m = document.getElementById("madarOsModal");
    if (m) m.classList.remove("open");
  }

  function renderHubModalBody() {
    const tabsEl = document.getElementById("madarOsTabs");
    const body = document.getElementById("madarOsBody");
    if (!tabsEl || !body) return;

    const TABS = [
      ["knowledge", "🧠 دفتر المعرفة والخرائط"],
      ["mission", "☁️ المزامنة و Google One / iCloud"],
      ["podcast", "🎙️ بودكاست اليوم (#23)"],
      ["decay", "🧬 رادار النسيان (#28)"],
      ["friday", "📊 التقرير الأسبوعي (#11)"],
      ["schedule", "🔄 الشفت والذكاء الدائم AI (#5,#14)"],
      ["anki", "📥 استيراد/تصدير Anki (#20)"],
      ["timeline", "🏆 سجل رحلة 2027 (#21)"],
      ["privacy", "🔒 الخصوصية و PIN (#13)"]
    ];
    tabsEl.innerHTML = TABS.map(([id, lbl]) =>
      `<button type="button" class="${activeHubTab === id ? "navy" : "mini"}" onclick="QOS.setHubTab('${id}')">${lbl}</button>`
    ).join("");

    if (activeHubTab === "knowledge") {
      if (!knLoaded) { loadKnowledgeNotes(); }
      const q = (knFilter || "").trim().toLowerCase();
      const filtered = knNotes.filter((n) => !q || (n.domain + " " + n.title + " " + n.body + " " + (n.links_csv || "")).toLowerCase().includes(q));
      body.innerHTML = `
        <div class="pro-card" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div>
              <h3 style="margin:0;">🧠 دفتر المعرفة المفتوح والخريطة الذهنية التفاعلية (لأي تخصص في العالم)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">دوّن أفكارك في أي مجال (حاسب، أمن طاقة، لغات، استثمار، كتب، قرآن، مشاريع) ← تُرسم خريطة ذهنية SVG تلقائياً وتُحفظ في SQLite وتُزامَن بين أجهزتك!</p>
            </div>
            <div style="display:flex;gap:6px;">
              <input class="input-field" style="width:180px;" placeholder="بحث أو تصفية مجال..." value="${esc(knFilter)}" oninput="QOS.filterKnowledge(this.value)" />
              ${knFilter ? `<button type="button" class="mini" onclick="QOS.filterKnowledge('')">الكل</button>` : ""}
            </div>
          </div>
          ${buildMindMapSvg(knNotes)}
        </div>

        <div class="pro-card" style="margin-bottom:12px;">
          <h4 style="margin:0 0 8px;">➕ أضف ملاحظة / عقدة معرفية جديدة</h4>
          <div class="os-grid-2" style="margin-bottom:8px;">
            <input id="qosKnDomain" class="input-field" placeholder="التخصص / المجال (مثلاً: علوم الحاسب، استثمار، طب، لغات...)" />
            <input id="qosKnTitle" class="input-field" placeholder="عنوان الفكرة أو الملخص..." />
          </div>
          <textarea id="qosKnBody" class="input-field" rows="3" style="width:100%;margin-bottom:8px;" placeholder="اكتب الخلاصة، القوانين، الروابط الذهنية، أو أسئلة المراجعة..."></textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="qosKnLinks" class="input-field" style="flex:1;min-width:200px;" placeholder="وسوم وروابط مفصولة بفاصلة (مثلاً: NCA OTCC, OSTEP, C1)" />
            <button type="button" class="navy" onclick="QOS.saveKnowledgeNote()">💾 حفظ وربط بالخريطة الذهنية</button>
          </div>
        </div>

        <div class="os-grid-2">
          ${filtered.map((n) => `
            <div class="pro-card" style="border-inline-start:4px solid #10b981;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                <div>
                  <span class="archive-pill">${esc(n.domain)}</span>
                  <h4 style="margin:6px 0 4px;">${esc(n.title)}</h4>
                </div>
                <div style="display:flex;gap:4px;">
                  <button type="button" class="mini navy" onclick="QOS.addKnowledgeToSrs('${esc(n.title).replace(/'/g, "\\'")}', '${esc(n.body).replace(/'/g, "\\'").replace(/\n/g, " ")}', '${esc(n.domain).replace(/'/g, "\\'")}')">+ SRS</button>
                  <button type="button" class="mini" onclick="QOS.deleteKnowledgeNote('${esc(n.id)}')">🗑️</button>
                </div>
              </div>
              <p style="font-size:0.82rem;line-height:1.7;white-space:pre-wrap;margin:4px 0 8px;">${esc(n.body)}</p>
              ${n.links_csv ? `<div style="display:flex;gap:4px;flex-wrap:wrap;">${n.links_csv.split(",").filter(Boolean).map((tg) => `<span class="archive-pill" style="font-size:0.72rem;cursor:pointer;" onclick="QOS.filterKnowledge('${esc(tg.trim()).replace(/'/g, "\\'")}')">#${esc(tg.trim())}</span>`).join("")}</div>` : ""}
              <div class="muted" style="font-size:0.72rem;margin-top:6px;">🕒 ${esc(n.updated_at)}</div>
            </div>
          `).join("") || `<div class="muted" style="font-size:0.84rem;">لا توجد ملاحظات مطابقة — أضف أول ملاحظة بالأعلى!</div>`}
        </div>
      `;
    } else if (activeHubTab === "csfinals") {
      const finals = st.csFinals || [];
      body.innerHTML = `
        <div class="pro-card">
          <h3 style="margin-top:0;">🎓 لوحة اختباراتك النهائية في علوم الحاسب (تنتهي 29-12-2026)</h3>
          <p class="muted" style="font-size:0.82rem;">سجّل موادك الفعلية وتواريخها وتابع الفصول المنجزة أولاً بأول (تختفي تلقائياً من الشريط العلوي بعد 29 ديسمبر 2026).</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 14px;">
            <input id="qosCsName" class="input-field" style="flex:2;min-width:160px;" placeholder="اسم المادة (مثلاً: الذكاء الاصطناعي / نظم تشغيل)..." />
            <input id="qosCsDate" type="date" class="input-field" value="2026-12-20" />
            <input id="qosCsTot" type="number" min="1" max="30" class="input-field" style="width:95px;" value="8" placeholder="الفصول" />
            <button type="button" class="navy mini" onclick="QOS.addCsFinal()">+ إضافة مادة</button>
          </div>
          <div class="os-grid-2">
            ${finals.map((f, i) => {
              const pct = Math.min(100, Math.round((f.done / Math.max(1, f.total)) * 100));
              const dLeft = Math.max(0, Math.ceil((new Date(f.date + "T08:00:00+03:00") - new Date()) / 86400000));
              return `<div class="pro-card" style="border-inline-start:4px solid ${pct >= 100 ? "#10b981" : "#eab308"};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong>${esc(f.name)}</strong>
                  <button type="button" class="mini" onclick="QOS.delCsFinal(${i})" title="حذف">🗑️</button>
                </div>
                <div class="muted" style="font-size:0.78rem;margin:4px 0;">📅 ${esc(f.date)} • المتبقي: <strong>${dLeft} يوم</strong> • التقدم: <strong>${f.done}/${f.total} (${pct}%)</strong></div>
                <div style="height:7px;border-radius:99px;background:rgba(148,163,184,0.22);overflow:hidden;margin:6px 0 8px;">
                  <div style="height:100%;width:${pct}%;background:${pct >= 100 ? "#10b981" : "#eab308"};"></div>
                </div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="navy mini" onclick="QOS.stepCsFinal(${i}, 1)">+1 فصل أُنجز</button>
                  <button type="button" class="mini" onclick="QOS.stepCsFinal(${i}, -1)">-1</button>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    } else if (activeHubTab === "mission") {
      const s = sysStatus || {};
      body.innerHTML = `
        <div class="os-grid-2">
          <div class="pro-card">
            <h3>☁️ #1 المزامنة الكاملة بين الماك والآيفون والآيباد</h3>
            <p class="muted" style="font-size:0.82rem;">تزامن فوري عبر SQLite Vault لجميع سجلات الحضور، الدرجات، SRS، الملاحظات، والملفات.</p>
            <div class="os-kpi-row">
              <span>الجهاز: <strong>${detectDevice()}</strong></span>
              <span>إصدار الخزنة: <strong>#${s.vaultRev || st.lastSyncRev || 0}</strong></span>
              <span>السجلات المحفوظة: <strong>${s.vaultKeys || 0}</strong></span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button type="button" class="navy mini" onclick="QOS.pushVault()">⬆️ رفع تقدم هذا الجهاز للخزنة</button>
              <button type="button" class="mini" onclick="QOS.pullVault()">⬇️ سحب التقدم من الخزنة لهذا الجهاز</button>
            </div>
          </div>

          <div class="pro-card">
            <h3>☁️ #29 النسخ الاحتياطي المزدوج (Google One + iCloud Drive)</h3>
            <p class="muted" style="font-size:0.82rem;">يكتشف تلقائياً مجلد Google Drive (Google One) على الماك + iCloud Drive ويحفظ نسختك فيهما معاً!</p>
            <div style="font-size:0.78rem;margin-bottom:10px;line-height:1.7;">
              • Google One (Google Drive): <strong>${s.googleDriveAvailable ? "✅ متصل وجاهز للنسخ" : "⏳ ثبّت Google Drive للماك ليتصل تلقائياً"}</strong><br/>
              • iCloud Drive: <strong>${s.icloudAvailable ? "✅ متاح ومتصل" : "📁 حفظ محلي"}</strong><br/>
              • ذكاء AI المحلي (Ollama M2): <strong>${s.ollamaRunning ? "✅ شغال" : "أمر التثبيت: brew install ollama && ollama pull qwen2.5:7b"}</strong>
            </div>
            <button type="button" class="navy mini" onclick="QOS.runIcloudBackup()">☁️ نسخ احتياطي فوري (Google One + iCloud)</button>
          </div>

          <div class="pro-card">
            <h3>🚀 #2 التشغيل التلقائي 24/7 على الماك (LaunchAgent)</h3>
            <p class="muted" style="font-size:0.82rem;">يشغّل مَدار تلقائياً مع كل تشغيل للماك + يفعّل النسخ الليلي الساعة 11:30 مساءً.</p>
            <div style="font-size:0.78rem;margin-bottom:8px;">الحالة: <strong>${s.launchAgentInstalled ? "✅ مفعّل 24/7" : "⏳ جاهز للتفعيل بأمر واحد"}</strong></div>
            <code style="display:block;padding:8px;border-radius:8px;background:rgba(0,0,0,0.22);font-size:0.74rem;direction:ltr;">bash scripts/install_madar_launchagent.sh</code>
          </div>

          <div class="pro-card">
            <h3>🌍 #8 الوصول من خارج البيت (Tailscale) + #6 الخطوط Offline</h3>
            <p class="muted" style="font-size:0.82rem;">رابط خاص مشفّر يعمل من الدوام والسيارة + حفظ خطوط F9 للعمل بدون إنترنت.</p>
            <div style="font-size:0.78rem;margin-bottom:8px;">
              • Tailscale: <strong>${s.tailscaleUrl ? s.tailscaleUrl : "ثبّت تطبيق Tailscale على الماك والآيفون لربطهما مجاناً"}</strong><br/>
              • خطوط F9 بدون نت: <strong>${s.offlineFontsReady ? `✅ محفوظة محلياً (${s.offlineFontsCount} ملف)` : "⏳ اضغط للتحميل المحلي"}</strong>
            </div>
            <button type="button" class="mini" onclick="QOS.cacheOfflineFonts()">⬇️ تحميل خطوط F9 للعمل بدون إنترنت</button>
          </div>
        </div>
      `;
    } else if (activeHubTab === "podcast") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>🎙️ #23 بودكاست فيصل الصوتي اليومي (MP3 بصوت سعودي طبيعي)</h3>
          <p class="muted" style="font-size:0.84rem;">يولّد حلقة MP3 يومية باسمك تراجع فيها محاضرة الليلة ومصطلحات اللغات الخمس — مثالية للسيارة والطريق للدوام.</p>
          <textarea id="qosPodcastScript" class="input-field" rows="4" style="width:100%;margin:8px 0;" placeholder="اتركه فارغاً لتوليد نشرة الليلة تلقائياً (الجامعة + اللغات الخمس)، أو اكتب نصاً مخصصاً ليقرأه لك..."></textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button id="qosPodcastBtn" type="button" class="navy" onclick="QOS.generatePodcast()">🎙️ توليد حلقة بودكاست اليوم (MP3)</button>
            ${st.lastBriefingUrl ? `<a class="mini" style="text-decoration:none;padding:8px 12px;border-radius:10px;border:1px solid rgba(234,179,8,0.45);" href="${st.lastBriefingUrl}" download>⬇️ تحميل ملف MP3 للآيفون</a>` : ""}
          </div>
          ${st.lastBriefingUrl ? `<audio controls src="${st.lastBriefingUrl}" style="width:100%;margin-top:14px;"></audio>` : ""}
        </div>
      `;
    } else if (activeHubTab === "decay") {
      const items = computeDecayItems();
      const urgentCount = items.filter((i) => i.urgent).length;
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;">🧬 #28 رادار منحنى النسيان (Ebbinghaus Decay Radar)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">يكشف أي لغة أو مجال Security+ مرّ عليه أكثر من 72 ساعة ويحتاج «إنقاذ ذاكرة» سريع.</p>
            </div>
            <span class="archive-pill">${urgentCount} مجالات تحتاج إنقاذ الآن</span>
          </div>
          <div class="os-grid-2">
            ${items.map((it) => `
              <div class="os-decay-row ${it.urgent ? "is-urgent" : ""}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                  <strong>${it.label}</strong>
                  <span style="font-size:0.76rem;font-weight:800;color:${it.urgent ? "#ef4444" : "#10b981"};">${it.retention}% (${it.hrs} ساعة)</span>
                </div>
                <div style="height:7px;border-radius:99px;background:rgba(148,163,184,0.22);overflow:hidden;margin-bottom:8px;">
                  <div style="height:100%;width:${it.retention}%;background:${it.urgent ? "#ef4444" : "#10b981"};"></div>
                </div>
                <button type="button" class="mini" onclick="QOS.markReviewed('${it.key}')">⚡ أتممت مراجعة سريعة (7 د) → إنعاش 100%</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (activeHubTab === "friday") {
      const items = computeDecayItems();
      const weakest = items.slice().sort((a, b) => a.retention - b.retention)[0];
      const attPct = window.QSS && window.QSS.getOverallStrictAttendancePct ? window.QSS.getOverallStrictAttendancePct() : 100;
      const dnWarn = attPct < 85 ? "⚠️ تنبيه: اقتربت نسبة الغياب من منطقة الخطر (حد الحرمان 25%)" : "✅ حضورك ممتاز وآمن بعيداً عن خطر الحرمان (DN)";
      body.innerHTML = `
        <div class="pro-card" style="border:2px solid rgba(234,179,8,0.45);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <h3 style="margin:0;">📊 #11 التقرير الأسبوعي التنفيذي — فيصل (دفعة 2027)</h3>
            <button type="button" class="navy mini" onclick="window.print()">🖨️ طباعة / حفظ PDF</button>
          </div>
          <div class="os-grid-3" style="margin-bottom:12px;">
            <div class="os-stat-box"><span>نسبة الحضور الجامعي</span><strong>${attPct}%</strong></div>
            <div class="os-stat-box"><span>أضعف مجال حالياً</span><strong>${weakest.label}</strong></div>
            <div class="os-stat-box"><span>وضع الإرهاق</span><strong>${st.burnoutMode ? "حفاظ ذكي 15 د" : "أداء كامل"}</strong></div>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:rgba(16,185,129,0.1);margin-bottom:12px;font-size:0.84rem;">${dnWarn}</div>
          <h4 style="margin:8px 0 6px;">🎯 خطة الأسبوع القادم (3 خطوات عملية مركّزة):</h4>
          <ol style="margin:0;padding-inline-start:20px;line-height:1.85;font-size:0.85rem;">
            <li>خصّص 20 دقيقة لإنعاش <strong>${weakest.label}</strong> (ثباته الحالي ${weakest.retention}%).</li>
            <li>أنجز اختبار محاكي Security+ مصغّر (25 سؤال + 1 PBQ) وراجع أخطاء Domain 3 و 5.</li>
            <li>استمع لحلقة بودكاست مَدار اليومية أثناء القيادة للدوام للحفاظ على التعرّض السمعي للغات الخمس.</li>
          </ol>
        </div>
      `;
    } else if (activeHubTab === "schedule") {
      const s = sysStatus || {};
      body.innerHTML = `
        <div class="pro-card" style="margin-bottom:12px;border:1.5px solid rgba(16,185,129,0.4);">
          <h3 style="margin-top:0;">🤖 تفعيل الذكاء الاصطناعي الحيّ دائماً (Always-On AI: محلي على M2 أو سحابي مجاني)</h3>
          <p class="muted" style="font-size:0.82rem;">يعمل تلقائياً بالترتيب: <strong>1) Ollama المحلي على MacBook M2 (100% مجاني وبدون نت!)</strong> ← <strong>2) Groq المجاني (Llama 3.3 70B سريع جداً)</strong> ← <strong>3) Gemini 2.0 Flash</strong> ← الذكاء المدمج.</p>
          <div style="padding:10px 12px;border-radius:10px;background:rgba(15,76,58,0.1);margin-bottom:10px;font-size:0.8rem;">
            حالة Ollama المحلي على جهازك M2 الآن: <strong>${s.ollamaRunning ? "✅ شغال 24/7 بدون نت!" : "⏳ غير مشغّل بعد — لتثبيته وتشغيله للأبد بأمر واحد في Terminal:"}</strong>
            <code style="display:block;margin-top:6px;padding:7px 10px;border-radius:8px;background:rgba(0,0,0,0.22);direction:ltr;font-size:0.75rem;">bash /Users/vr/Desktop/quinque-linguae/scripts/install_local_ai_ollama.sh</code>
          </div>
          <div class="os-grid-2">
            <label style="display:block;font-size:0.82rem;">⚡ مفتاح Groq المجاني (الأسرع عالمياً — console.groq.com):
              <input id="qosGroqKey" type="password" class="input-field" style="width:100%;margin-top:4px;" value="${esc(st.groqKey || "")}" placeholder="gsk_... (اختياري ومجاني)" />
            </label>
            <label style="display:block;font-size:0.82rem;">✨ مفتاح Gemini 2.0 Flash (اختياري):
              <input id="qosGeminiKey" type="password" class="input-field" style="width:100%;margin-top:4px;" value="${esc(st.geminiKey || "")}" placeholder="AIza..." />
            </label>
            <label style="display:block;font-size:0.82rem;">🔬 مفتاح Azure Speech (اختياري لتقييم النطق السحابي المتقدم):
              <input id="qosAzureKey" type="password" class="input-field" style="width:100%;margin-top:4px;" value="${esc(st.azureKey || "")}" placeholder="اختياري — التقييم الفونيمي المحلي يعمل بدونه" />
            </label>
            <label style="display:block;font-size:0.82rem;">🌍 منطقة Azure Speech (Region):
              <input id="qosAzureRegion" class="input-field" style="width:100%;margin-top:4px;" value="${esc(st.azureRegion || "eastus")}" placeholder="eastus / uae / westeurope" />
            </label>
          </div>
        </div>

        <div class="pro-card">
          <h3>🔄 #14 المحرّر المرن للجدول والشفت والإسبانية</h3>
          <div class="os-grid-2" style="margin-top:10px;">
            <label style="display:block;font-size:0.82rem;">⏰ وقت بدء محاضرات الجامعة:
              <input id="qosUniStart" type="time" class="input-field" style="width:100%;margin-top:4px;" value="${esc(st.uniStartTime)}" />
            </label>
            <label style="display:block;font-size:0.82rem;">☀️ وقت بدء أكاديمية اللغات (بعد الفجر 05:30 أو 03:45–04:55):
              <input id="qosLangStart" type="time" class="input-field" style="width:100%;margin-top:4px;" value="${esc(st.langStartTime)}" />
            </label>
            <label style="display:block;font-size:0.82rem;">🏢 شفت الدوام الحالي:
              <select id="qosShiftSel" class="input-field" style="width:100%;margin-top:4px;">
                <option value="normal" ${st.shiftType === "normal" ? "selected" : ""}>دوام صباحي اعتيادي</option>
                <option value="evening" ${st.shiftType === "evening" ? "selected" : ""}>شفت مسائي</option>
                <option value="night" ${st.shiftType === "night" ? "selected" : ""}>شفت ليلي / طوارئ طاقة</option>
              </select>
            </label>
          </div>
          <label style="display:flex;align-items:center;gap:8px;margin:14px 0;font-size:0.86rem;font-weight:700;cursor:pointer;">
            <input id="qosEsChk" type="checkbox" ${st.spanishEnabled ? "checked" : ""} />
            🇪🇸 تفعيل المسار الإضافي للغة الإسبانية (Spanish ES — معزول عن الفرنسية والإيطالية)
          </label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="navy" onclick="QOS.saveSchedulePrefs()">💾 حفظ الإعدادات وتطبيقها فوراً</button>
            <button type="button" class="mini" onclick="QOS.toggleBurnout()">${st.burnoutMode ? "⚡ إلغاء درع الإرهاق" : "🩺 تفعيل درع الإرهاق (15 د)"}</button>
          </div>
        </div>
      `;
    } else if (activeHubTab === "anki") {
      const imp = JSON.parse(localStorage.getItem("madar_anki_imported_v48") || "[]");
      body.innerHTML = `
        <div class="pro-card">
          <h3>📥 #20 استيراد وتصدير حزم Anki (CSV / TSV)</h3>
          <p class="muted" style="font-size:0.84rem;">استورد حزم Security+ SY0-701 أو Goethe/HSK/DELF/CILS/TORFL بصيغة CSV/TSV، أو صدّر بطاقاتك لـ Anki بضغطة زر.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0;">
            <label class="navy mini" style="cursor:pointer;display:inline-flex;align-items:center;padding:9px 14px;border-radius:10px;">
              📥 استيراد ملف Anki (.csv / .tsv / .txt)
              <input type="file" accept=".csv,.tsv,.txt" style="display:none;" onchange="QOS.importAnkiFile(event)" />
            </label>
            <button type="button" class="mini" onclick="QOS.exportAnkiCsv()">📤 تصدير بطاقات مَدار إلى Anki CSV</button>
          </div>
          <div style="font-size:0.82rem;margin-top:8px;">البطاقات المستوردة حالياً: <strong>${imp.length} بطاقة</strong></div>
          ${imp.length ? `<div style="max-height:190px;overflow-y:auto;margin-top:8px;display:flex;flex-direction:column;gap:5px;">${imp.slice(0, 12).map((c) => `<div style="padding:7px 10px;border-radius:8px;background:rgba(148,163,184,0.1);font-size:0.8rem;"><strong>${esc(c.front)}</strong> ← ${esc(c.back)}</div>`).join("")}</div>` : ""}
        </div>
      `;
    } else if (activeHubTab === "timeline") {
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <h3 style="margin:0;">🏆 #21 السجل الزمني لرحلة التخرج 2027 (Legacy Timeline)</h3>
            <button type="button" class="mini" onclick="window.print()">🖨️ طباعة ككتاب تذكاري PDF</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            <input id="qosMsDate" type="date" class="input-field" value="${new Date().toISOString().slice(0, 10)}" />
            <input id="qosMsTitle" class="input-field" style="flex:1;min-width:200px;" placeholder="سجّل إنجازاً جديداً (مثلاً: أنهيت أول 100 حرف صيني أو اجتزت اختبار...)" />
            <button type="button" class="navy mini" onclick="QOS.addMilestone()">+ إضافة محطة</button>
          </div>
          <div class="os-timeline">
            ${st.milestones.map((m, i) => `
              <div class="os-tl-item ${m.done ? "is-done" : ""}" onclick="QOS.toggleMilestone(${i})">
                <span class="os-tl-dot">${m.done ? "✓" : "○"}</span>
                <div>
                  <div style="font-size:0.74rem;opacity:0.72;">${esc(m.date)}</div>
                  <div style="font-weight:800;font-size:0.88rem;">${esc(m.title)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (activeHubTab === "privacy") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>🔒 #13 قفل الخصوصية والتمويه السريع (للدوام والأماكن العامة)</h3>
          <p class="muted" style="font-size:0.84rem;">اضغط أيقونة القفل 🔒 في أعلى القائمة الجانبية في أي لحظة لتمويه الشاشة بالكامل وحماية درجاتك وملاحظاتك.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0;">
            <input id="qosPinSetIn" type="password" inputmode="numeric" maxlength="6" class="input-field" placeholder="رمز سري جديد (4+ أرقام)" />
            <button type="button" class="navy mini" onclick="QOS.setPin((document.getElementById('qosPinSetIn')||{}).value)">🔐 حفظ الرمز السري</button>
            ${st.pinHash ? `<button type="button" class="mini" onclick="QOS.setPin('')">إلغاء الرمز السري</button>` : ""}
          </div>
          <button type="button" class="mini" onclick="QOS.closeHub();QOS.togglePrivacyLock(true)">👁️ تجربة قفل الخصوصية الآن</button>
        </div>
      `;
    }
  }

  function boot() {
    ensurePrivacyOverlay();
    ensureMissionStrip();
    if (st.privacyBlurred) togglePrivacyLock(true);

    // Watch realm changes so Tonight's Mission always matches Sun vs Eclipse cleanly
    const obs = new MutationObserver(() => renderMissionStrip());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-realm", "lang"] });

    // Gentle auto-push every 3 minutes when active so cross-device vault stays fresh
    setInterval(() => { pushVault(true); }, 180000);
  }

  window.QOS = {
    getState: () => st,
    getGeminiKey: () => st.geminiKey || "",
    getGroqKey: () => st.groqKey || "",
    getAzureConfig: () => ({ key: st.azureKey || "", region: st.azureRegion || "eastus" }),
    openHub,
    closeHub,
    setHubTab(t) { activeHubTab = t; if (t === "knowledge") loadKnowledgeNotes(); else renderHubModalBody(); },
    loadKnowledgeNotes,
    saveKnowledgeNote,
    deleteKnowledgeNote,
    addKnowledgeToSrs,
    filterKnowledge(q) { knFilter = q || ""; renderHubModalBody(); },
    pushVault,
    pullVault,
    togglePrivacyLock,
    unlockPrivacy,
    setPin,
    toggleBurnout,
    enterLectureFocus,
    exitLectureFocus,
    generatePodcast,
    exportAnkiCsv,
    importAnkiFile,
    markReviewed,
    addMilestone,
    toggleMilestone,
    saveSchedulePrefs,
    runIcloudBackup,
    cacheOfflineFonts,
    renderMissionStrip,
    addCsFinal() {
      const name = ((document.getElementById("qosCsName") || {}).value || "").trim();
      const date = (document.getElementById("qosCsDate") || {}).value || "2026-12-20";
      const total = Math.max(1, Number((document.getElementById("qosCsTot") || {}).value) || 8);
      if (!name) return toast("⚠️ اكتب اسم المادة أولاً.", "warn");
      st.csFinals = st.csFinals || [];
      st.csFinals.push({ id: "cs_" + Date.now(), name, date, total, done: 0 });
      st.csFinals.sort((a, b) => a.date.localeCompare(b.date));
      saveState();
      renderHubModalBody();
    },
    stepCsFinal(i, d) {
      if (!st.csFinals || !st.csFinals[i]) return;
      st.csFinals[i].done = Math.max(0, Math.min(st.csFinals[i].total, st.csFinals[i].done + d));
      saveState();
      renderHubModalBody();
    },
    delCsFinal(i) {
      if (!st.csFinals) return;
      st.csFinals.splice(i, 1);
      saveState();
      renderHubModalBody();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
