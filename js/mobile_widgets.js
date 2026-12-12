/* MADAR (مَدار) — iPhone 13 mini, iPad Air 11" & MacBook M2 Responsive Engine,
 * Real iOS/iPadOS Notifications (.ics + Web Push) & Live Home/Lock Screen Widgets Hub (window.QMW, v33)
 */
(function () {
  "use strict";

  const BRAND_KEY = "madar_brand_v33";
  const NOTIF_KEY = "madar_notif_cfg_v33";
  let bridge = null;
  let drawerOpen = false;
  let modalOpen = false;
  let liveNet = null;
  let liveUniW = null;
  let liveLangW = null;
  let notifTimer = null;

  const BRAND_PRESETS = [
    { ar: "مَدار", en: "MADAR", subAr: "اللغات وجامعة أمن الطاقة", subEn: "Languages & Energy Cyber Uni", badge: "مَدار" },
    { ar: "أُفُق", en: "HORIZON", subAr: "منصة اللغات والجامعة", subEn: "Solar & Eclipse Academy", badge: "أُفُق" },
    { ar: "سولاريس", en: "SOLARIS", subAr: "الشمس والكسوف للتعلّم", subEn: "Dual-Realm Mastery OS", badge: "سولاريس" },
    { ar: "مِحور", en: "MIHWAR", subAr: "محور المعرفة واللغات", subEn: "Unified Knowledge Hub", badge: "مِحور" }
  ];

  let brand = (() => {
    try { return Object.assign({}, BRAND_PRESETS[0], JSON.parse(localStorage.getItem(BRAND_KEY) || "null") || {}); }
    catch (e) { return Object.assign({}, BRAND_PRESETS[0]); }
  })();

  let nCfg = (() => {
    try {
      return Object.assign({ enabled: false, lead30: true, lead10: true, exam24h: true, dailyLangHour: 9, fired: {} }, JSON.parse(localStorage.getItem(NOTIF_KEY) || "null") || {});
    } catch (e) {
      return { enabled: false, lead30: true, lead10: true, exam24h: true, dailyLangHour: 9, fired: {} };
    }
  })();

  function saveBrand() { try { localStorage.setItem(BRAND_KEY, JSON.stringify(brand)); } catch (e) {} }
  function saveNotif() { try { localStorage.setItem(NOTIF_KEY, JSON.stringify(nCfg)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function curRealm() { return document.documentElement.getAttribute("data-realm") || "sun"; }

  function getBrandLabel() {
    return isAr() ? `${brand.ar} | ${brand.en}` : `${brand.en} | ${brand.ar}`;
  }

  function applyBrandToDom() {
    const realm = curRealm();
    const isUni = realm === "eclipse";
    const full = getBrandLabel();
    const h1 = document.querySelector(".top-header h1");
    if (h1) h1.textContent = full;
    const bTitle = document.querySelector(".arc-brand-title");
    if (bTitle) bTitle.textContent = isUni ? `${brand.ar} • الجامعة` : `${brand.ar} • اللغات`;
    const bSub = document.getElementById("arcBrandSub");
    if (bSub) bSub.textContent = isUni ? T("أمن الطاقة و GRC • دفعة 2027", "Energy Cyber & GRC • 2027") : T("ملاذ اللغات الخمس", "5-Language Sanctuary");
    const logoSrc = "assets/madar_logo_sun.png?v=48";
    document.querySelectorAll(".madar-crest-img").forEach((img) => { img.src = logoSrc; });
    const fav = document.getElementById("madarFavicon");
    if (fav) fav.href = logoSrc;
    document.title = isUni
      ? `🌑 ${brand.ar} (${brand.en}) — جامعة أمن الطاقة و GRC`
      : `☀️ ${brand.ar} (${brand.en}) — ملاذ اللغات الخمس`;
  }

  // ===================== MOBILE & IPAD RESPONSIVE NAVIGATION =====================
  function ensureMobileChrome() {
    if (!document.getElementById("madarDrawerBackdrop")) {
      const bd = document.createElement("div");
      bd.id = "madarDrawerBackdrop";
      bd.className = "madar-drawer-backdrop";
      bd.onclick = () => toggleMobileDrawer(false);
      document.body.appendChild(bd);
    }
    if (!document.getElementById("madarMobileDock")) {
      const dock = document.createElement("nav");
      dock.id = "madarMobileDock";
      dock.className = "madar-mobile-dock";
      dock.setAttribute("aria-label", "MADAR Mobile Navigation");
      document.body.appendChild(dock);
    }
    if (!document.getElementById("madarIpadMenuBtn")) {
      const btn = document.createElement("button");
      btn.id = "madarIpadMenuBtn";
      btn.type = "button";
      btn.className = "madar-ipad-menu-btn";
      btn.setAttribute("aria-label", "Toggle Sidebar Menu");
      btn.innerHTML = "☰";
      btn.onclick = () => toggleMobileDrawer();
      document.body.appendChild(btn);
    }
    if (!document.getElementById("madarMobileHubModal")) {
      const m = document.createElement("div");
      m.id = "madarMobileHubModal";
      m.className = "modal-backdrop";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.onclick = () => closeHubModal();
      m.innerHTML = `<div class="modal madar-hub-modal" onclick="event.stopPropagation()">
        <div class="modal-head">
          <h2 style="font-size:1.08rem;margin:0;">📱 ${T("ربط iPhone 13 mini و iPad Air 11\" والويدجت والإشعارات", "iPhone, iPad, Widgets & Notifications Hub")}</h2>
          <button type="button" class="mini" onclick="QMW.closeHubModal()">✕ ${T("إغلاق", "Close")}</button>
        </div>
        <div id="madarHubModalBody"></div>
      </div>`;
      document.body.appendChild(m);
    }
    renderMobileDock();
  }

  const RAIL_COLLAPSED_KEY = "madar_rail_collapsed_v45";

  function toggleMobileDrawer(force) {
    drawerOpen = typeof force === "boolean" ? force : !drawerOpen;
    document.body.classList.toggle("madar-drawer-open", drawerOpen);
  }

  function toggleSidebar(force) {
    if (window.innerWidth >= 1200) {
      const next = typeof force === "boolean"
        ? force
        : !document.documentElement.classList.contains("madar-rail-collapsed");
      document.documentElement.classList.toggle("madar-rail-collapsed", next);
      try { localStorage.setItem(RAIL_COLLAPSED_KEY, next ? "1" : "0"); } catch (_) {}
    } else {
      toggleMobileDrawer(force);
    }
  }

  function initSidebarState() {
    // Clean up cancelled 10-styles attribute/storage if present
    try { localStorage.removeItem("madar_site_style_v44"); } catch (_) {}
    document.documentElement.removeAttribute("data-site-style");
    try {
      if (localStorage.getItem(RAIL_COLLAPSED_KEY) === "1" && window.innerWidth >= 1200) {
        document.documentElement.classList.add("madar-rail-collapsed");
      }
    } catch (_) {}
    if (!window.__madarRailKeyBound) {
      window.__madarRailKeyBound = true;
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "\\") {
          e.preventDefault();
          toggleSidebar();
        }
      });
    }
  }

  function renderMobileDock() {
    const dock = document.getElementById("madarMobileDock");
    if (!dock) return;
    const isUni = curRealm() === "eclipse";
    const items = isUni
      ? [
          { icon: "📅", lbl: T("الجدول", "Sched"), fn: "QMW.goUni('schedule')" },
          { icon: "👨‍🏫", lbl: T("الدكتور", "Prof"), fn: "QMW.goUni('professor')" },
          { icon: "🗓️", lbl: T("التفعيل", "Drip"), fn: "QMW.goUni('drip')" },
          { icon: "📱", lbl: T("الويدجت", "Widgets"), fn: "QMW.openHubModal()" },
          { icon: "☰", lbl: T("القائمة", "Menu"), fn: "QMW.toggleMobileDrawer()" }
        ]
      : [
          { icon: "🎓", lbl: T("الأكاديمية", "Academy"), fn: "QMW.goLang('langAcademy')" },
          { icon: "📚", lbl: T("المنهج", "Learn"), fn: "QMW.goLang('curriculum')" },
          { icon: "✨", lbl: T("100 أداة", "100 Labs"), fn: "QMW.goLang('lang100')" },
          { icon: "📱", lbl: T("الويدجت", "Widgets"), fn: "QMW.openHubModal()" },
          { icon: "☰", lbl: T("القائمة", "Menu"), fn: "QMW.toggleMobileDrawer()" }
        ];
    dock.innerHTML = items.map((it) => `
      <button type="button" class="madar-dock-btn" onclick="${it.fn}">
        <span class="madar-dock-ico">${it.icon}</span>
        <span class="madar-dock-lbl">${it.lbl}</span>
      </button>
    `).join("");
  }

  // ===================== LIVE SERVER SYNC & DATA FETCH =====================
  async function syncStateToServer() {
    try {
      const strictRaw = JSON.parse(localStorage.getItem("quinque_uni_strict_v32") || "null") || {};
      const appSt = bridge && bridge.getState ? bridge.getState() : {};
      const payload = {
        brand: getBrandLabel(),
        overrides: strictRaw.overrides || {},
        attendancePct: window.QSS && window.QSS.getOverallStrictAttendancePct ? window.QSS.getOverallStrictAttendancePct() : 100,
        streakDays: appSt.streak || 1
      };
      await fetch("/api/sync/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }

  async function refreshWidgetData() {
    await syncStateToServer();
    try {
      const [r1, r2, r3] = await Promise.all([
        fetch("/api/network_info").then((r) => r.json()).catch(() => null),
        fetch("/api/widget/university").then((r) => r.json()).catch(() => null),
        fetch("/api/widget/languages").then((r) => r.json()).catch(() => null)
      ]);
      if (r1 && r1.ok) liveNet = r1;
      if (r2 && r2.ok) liveUniW = r2;
      if (r3 && r3.ok) liveLangW = r3;
    } catch (e) {}
  }

  // ===================== BROWSER & PWA NOTIFICATION ENGINE =====================
  async function enableBrowserNotifications() {
    if (!("Notification" in window)) {
      toast(T("المتصفح لا يدعم Web Notifications هنا — استخدم إشعارات تقويم Apple (.ics) بالأسفل، تعمل 100% على iPhone و iPad!", "Use Apple Calendar (.ics) alerts below for guaranteed iPhone/iPad notifications!"), "warn");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      nCfg.enabled = true;
      saveNotif();
      fireNotification(`☀️🌑 ${brand.ar} | ${brand.en}`, T("تم تفعيل إشعارات المحاضرات (12:15 ص) والاختبارات والجرعة اليومية للغات بنجاح!", "Lecture, Exam & Daily Language notifications enabled!"));
      toast(T("🔔 تم تفعيل الإشعارات الفورية بنجاح!", "🔔 Notifications enabled!"), "ok");
      renderHubIntoOpenHosts();
    } else {
      toast(T("⚠️ لم يتم منح إذن الإشعارات — يمكنك تفعيل إشعارات تقويم آبل (.ics) المضمونة 100% على جوالك!", "⚠️ Permission denied — use Apple Calendar (.ics) alerts below!"), "warn");
    }
  }

  function fireNotification(title, body) {
    try {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, { body, icon: "assets/apple-touch-icon.png", badge: "assets/apple-touch-icon.png" });
      }
    } catch (e) {}
  }

  function sendTestNotification() {
    const ns = liveUniW && liveUniW.nextSession;
    const msg = ns
      ? `⏰ المحاضرة القادمة: ${ns.code} (${ns.timeLabel}) — ${ns.countdownAr} • التحضير الصارم يفتح 15 دقيقة فقط!`
      : `⏰ اختبار إشعار ${brand.ar}: محاضرة SEC-301 تبدأ 12:15 ص — جاهز للحضور؟`;
    if ("Notification" in window && Notification.permission === "granted") {
      fireNotification(`🌑 ${brand.ar} — تنبيه محاضرة`, msg);
      toast("🔔 تم إرسال إشعار تجريبي إلى جهازك الآن!", "ok");
    } else {
      enableBrowserNotifications();
    }
  }

  function startNotificationWatcher() {
    if (notifTimer) clearInterval(notifTimer);
    notifTimer = setInterval(() => {
      if (!nCfg.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
      if (!liveUniW || !liveUniW.nextSession) return;
      const ns = liveUniW.nextSession;
      const mins = Number(ns.minsUntil || 9999);
      const key30 = `30_${ns.code}_${ns.date}`;
      const key10 = `10_${ns.code}_${ns.date}`;
      if (nCfg.lead30 && mins <= 30 && mins > 10 && !nCfg.fired[key30]) {
        nCfg.fired[key30] = true; saveNotif();
        fireNotification(`⏰ باقي 30 دقيقة — ${ns.code}`, `${ns.courseAr} مع ${ns.professor} الساعة ${ns.timeLabel}`);
      }
      if (nCfg.lead10 && mins <= 10 && mins >= 0 && !nCfg.fired[key10]) {
        nCfg.fired[key10] = true; saveNotif();
        fireNotification(`🟢 التحضير الصارم قريباً — ${ns.code}`, `باقي ${mins} دقائق على فتح التحضير (${ns.timeLabel})!`);
      }
    }, 60000);
  }

  // ===================== LIVE WIDGETS & MOBILE HUB RENDERER =====================
  function buildHubHtml() {
    const net = liveNet || { lanUrl: window.location.origin, bonjourUrl: window.location.origin, icsUrl: "/api/calendar/madar_2027.ics", scriptableUniUrl: "/api/widget/scriptable_uni.js", scriptableLangUrl: "/api/widget/scriptable_lang.js" };
    const uw = liveUniW || {};
    const ns = uw.nextSession || { code: "SEC-301", courseAr: "أمن المعلومات والشبكات", professor: "د. طارق المنصور", date: "2027-01-03", timeLabel: "12:15 ص – 01:45 ص", countdownAr: "انطلاق 1/1/2027" };
    const nx = uw.nextExam || { code: "SEC-301", title: "ميدتيرم SEC-301", date: "2027-02-07", daysLeft: 61 };
    const lw = liveLangW || { date: new Date().toISOString().slice(0, 10), theme: "جرعة اليوم الخماسية", tip: "تتحدث تلقائياً كل يوم!", items: [] };
    const permState = ("Notification" in window) ? Notification.permission : "unsupported";

    return `
      <!-- 1. Comprehensive Brand Selector -->
      <div class="pro-card" style="margin-bottom:12px;border-color:rgba(234,179,8,0.4);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>🏷️ ${T("اسم المنصة الشامل (يجمع عالم اللغات ☀️ + عالم الجامعة 🌑)", "Comprehensive Unified Platform Name")}</strong>
            <div class="subtitle">${T(`الاسم المعتمد حالياً: <strong>${esc(brand.ar)} | ${esc(brand.en)}</strong> — يمكنك التبديل أو كتابة اسمك المفضل بضغطة:`, `Active Name: ${esc(brand.en)}`)}</div>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          ${BRAND_PRESETS.map((p, idx) => `<button type="button" class="mini ${brand.en === p.en ? "navy" : ""}" onclick="QMW.setBrandPreset(${idx})">${p.ar} | ${p.en}</button>`).join("")}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <input id="madarCustomAr" class="input-field" style="flex:1;min-width:130px;" placeholder="الاسم بالعربي (مثل: مَدار)" value="${esc(brand.ar)}" />
          <input id="madarCustomEn" class="input-field" style="flex:1;min-width:130px;" placeholder="English Name (e.g. MADAR)" value="${esc(brand.en)}" />
          <button type="button" class="navy mini" onclick="QMW.saveCustomBrand()">💾 حفظ الاسم</button>
        </div>
      </div>

      <!-- 2. Multi-Device Connection (iPhone 13 mini + iPad Air 11" + MacBook M2 13") -->
      <div class="pro-card" style="margin-bottom:12px;">
        <strong>📱 ${T("افتح «مَدار» الآن على iPhone 13 mini و iPad Air 11\" (متجاوب 100% + PWA)", "Open MADAR on iPhone 13 mini & iPad Air 11\"")}</strong>
        <p class="subtitle" style="margin:4px 0 8px;">${T("على نفس شبكة الواي فاي، افتح هذا الرابط في Safari على الآيفون والآيباد ← اضغط زر المشاركة (⬆️) ← «إضافة إلى الشاشة الرئيسية» ليصبح تطبيقاً حقيقياً بأيقونة مَدار!", "Open on iPhone/iPad Safari → Share → Add to Home Screen for native full-screen app experience.")}</p>
        <div class="madar-url-row">
          <code class="ltr-text" style="font-size:0.86rem;font-weight:900;">${esc(net.lanUrl)}</code>
          <button type="button" class="navy mini" onclick="QMW.copyText('${esc(net.lanUrl)}', 'تم نسخ رابط الواي فاي للآيفون والآيباد!')">📋 نسخ رابط iPhone/iPad</button>
        </div>
        <div style="font-size:0.75rem;color:var(--muted);margin-top:6px;">
          ✅ <strong>iPhone 13 mini (375px):</strong> شريط سفلي أصلي (معزول لكل عالم) + احترام النوتش ومؤشر الشاشة السفلية.<br/>
          ✅ <strong>iPad Air 11" (820px / 1180px):</strong> قائمة جانبية ذكية قابلة للطي + شبكة بطاقات مزدوجة رحبة.<br/>
          ✅ <strong>MacBook Air M2 13" (1470px):</strong> شريط Arc الكامل + اختصارات الكيبورد ⌘K و ⌥E.
        </div>
      </div>

      <!-- 3. Real iPhone/iPad Notifications (.ics Native Apple Calendar + Live Web Push) -->
      <div class="pro-card" style="margin-bottom:12px;border-color:rgba(16,185,129,0.45);">
        <strong>🔔 ${T("إشعارات جوالك الحقيقية بمواعيد المحاضرات (12:15 ص) والاختبارات!", "Real iPhone & iPad Lecture & Exam Notifications")}</strong>
        <p class="subtitle" style="margin:4px 0 10px;">${T("الطريقة الأضمن على iPhone و iPad (تعمل 100% حتى لو الماك مغلق أو أنت خارج البيت!): أضف تقويم مَدار 2027 المدمج فيه تنبيهات آبل قبل كل محاضرة بـ 30 دقيقة و 10 دقائق، وقبل كل ميدتيرم وفاينل بـ 24 ساعة!", "Add MADAR 2027 Apple Calendar (.ics) with built-in iOS alerts (-30m, -10m, -24h exams) — works even when Mac is asleep!")}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="/api/calendar/madar_2027.ics" download="madar_2027_schedule.ics" style="text-decoration:none;">
            <button type="button" class="navy mini">📅 إضافة جدول 2027 وإشعاراته لتقويم iPhone/iPad (.ics)</button>
          </a>
          <button type="button" class="mini" onclick="QMW.enableBrowserNotifications()">
            ${permState === "granted" ? "✅ إشعارات المتصفح/PWA مفعّلة" : "🔔 تفعيل إشعارات المتصفح / PWA"}
          </button>
          <button type="button" class="mini" onclick="QMW.sendTestNotification()">🧪 إرسال إشعار تجريبي الآن</button>
        </div>
      </div>

      <!-- 4. Live Interactive iOS/iPadOS Widgets Preview + 1-Click Scriptable Install -->
      <div class="madar-widgets-grid">
        <!-- Widget 1: University Live Widget -->
        <div class="madar-ios-widget is-eclipse">
          <div class="mw-top">
            <span style="color:#fde047;font-weight:900;">🌑 ويدجت مَدار الجامعي • T${uw.currentTerm || 1} W${uw.currentWeek || 1}</span>
            <span style="color:#34d399;font-size:0.72rem;font-weight:800;">● مباشر</span>
          </div>
          <div class="mw-title">${esc(ns.code)} — ${esc(ns.courseAr)}</div>
          <div class="mw-meta">⏰ ${esc(ns.timeLabel)} • 📅 ${esc(ns.date)}</div>
          <div class="mw-cd">⚡ ${esc(ns.countdownAr)} • 👨‍🏫 ${esc(ns.professor)}</div>
          <div class="mw-foot">
            <span>📝 أقرب اختبار: ${esc(nx.code)} (${esc(nx.date)})</span>
            <span>🎓 التخرج: ${uw.gradDaysLeft || 388} يوم</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
            <a href="/api/widget/scriptable_uni.js" download="MADAR_University_Widget.js" style="text-decoration:none;">
              <button type="button" class="mini navy">⬇️ تحميل ويدجت الجامعة للآيفون/الآيباد</button>
            </a>
            <button type="button" class="mini" onclick="QMW.copyWidgetScript('uni')">📋 نسخ الكود لـ Scriptable</button>
          </div>
        </div>

        <!-- Widget 2: Daily Live 5-Languages Widget -->
        <div class="madar-ios-widget is-sun">
          <div class="mw-top">
            <span style="color:#fde68a;font-weight:900;">☀️ ويدجت مَدار للغات المباشر • ${esc(lw.theme)}</span>
            <span style="color:#a7f3d0;font-size:0.72rem;font-weight:800;">🔄 ${esc(lw.date)}</span>
          </div>
          <div class="mw-lang-list">
            ${(lw.items || []).map((it) => `
              <div class="mw-lang-row ${it.isFocus ? "is-focus" : ""}">
                <div><strong>${esc(it.label)}</strong> <span class="ltr-text">${esc(it.text)}</span></div>
                <div style="font-size:0.72rem;color:#d1fae5;">${esc(it.ar)} • <span style="opacity:0.85;">${esc(it.pron)}</span></div>
              </div>
            `).join("")}
          </div>
          <div style="font-size:0.73rem;color:#fde68a;margin-top:6px;">💡 ${esc(lw.tip)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
            <a href="/api/widget/scriptable_lang.js" download="MADAR_Daily_Languages_Widget.js" style="text-decoration:none;">
              <button type="button" class="mini navy">⬇️ تحميل ويدجت اللغات اليومي المباشر</button>
            </a>
            <button type="button" class="mini" onclick="QMW.copyWidgetScript('lang')">📋 نسخ الكود لـ Scriptable</button>
          </div>
        </div>
      </div>

      <div class="pro-card" style="margin-top:12px;">
        <strong>🧭 ${T("خطوات تثبيت الويدجت على شاشة iPhone 13 mini و iPad Air 11\" في 30 ثانية:", "30-Second iPhone & iPad Widget Setup:")}</strong>
        <ol style="margin:6px 0 0;padding-inline-start:18px;font-size:0.8rem;line-height:1.75;">
          <li>حمّل تطبيق <strong>Scriptable</strong> المجاني الرسمي من App Store على الآيفون والآيباد.</li>
          <li>اضغط «📋 نسخ الكود» للويدجت الجامعي أو ويدجت اللغات اليومي المباشر، ثم في Scriptable اضغط <strong>(+)</strong> والصقه واحفظه.</li>
          <li>على الشاشة الرئيسية للآيفون/الآيباد: اضغط مطوّلاً ← <strong>(+) إضافة ويدجت</strong> ← اختر <strong>Scriptable</strong> (حجم متوسط أو كبير أو شاشة القفل) ← اختر سكربت مَدار!</li>
          <li><strong>يعمل تلقائياً كل يوم</strong> (يجلب التحديث المباشر من الماك عبر الواي فاي، وفيه قاعدة بيانات مدمجة ليعمل يومياً حتى لو كنت خارج البيت!).</li>
        </ol>
      </div>
    `;
  }

  function renderHubIntoOpenHosts() {
    const mBody = document.getElementById("madarHubModalBody");
    if (mBody && modalOpen) mBody.innerHTML = buildHubHtml();
    const tabHost = document.getElementById("madarUniMobileTabHost");
    if (tabHost) tabHost.innerHTML = buildHubHtml();
  }

  async function openHubModal() {
    ensureMobileChrome();
    modalOpen = true;
    const modal = document.getElementById("madarMobileHubModal");
    if (modal) modal.classList.add("open");
    renderHubIntoOpenHosts();
    await refreshWidgetData();
    renderHubIntoOpenHosts();
  }

  function closeHubModal() {
    modalOpen = false;
    const modal = document.getElementById("madarMobileHubModal");
    if (modal) modal.classList.remove("open");
  }

  async function renderMobileTab(host) {
    if (!host) return;
    host.innerHTML = `<div id="madarUniMobileTabHost">${buildHubHtml()}</div>`;
    await refreshWidgetData();
    renderHubIntoOpenHosts();
  }

  async function copyWidgetScript(kind) {
    const url = kind === "uni" ? "/api/widget/scriptable_uni.js" : "/api/widget/scriptable_lang.js";
    try {
      const code = await fetch(url).then((r) => r.text());
      await navigator.clipboard.writeText(code);
      toast(kind === "uni" ? "✅ تم نسخ كود ويدجت الجامعة للآيفون والآيباد! الصقه في Scriptable." : "✅ تم نسخ كود ويدجت اللغات اليومي المباشر! الصقه في Scriptable.", "ok");
    } catch (e) {
      toast("استخدم زر التحميل المباشر المجاور لحفظ ملف الويدجت.", "warn");
    }
  }

  window.QMW = {
    init(b) {
      bridge = b;
      ensureMobileChrome();
      initSidebarState();
      applyBrandToDom();
      refreshWidgetData().then(() => startNotificationWatcher());
      // Keep dock & brand synced whenever realm toggles
      const obs = new MutationObserver(() => {
        applyBrandToDom();
        renderMobileDock();
      });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-realm"] });
    },
    getBrand() { return brand; },
    getBrandLabel,
    applyBrandToDom,
    toggleMobileDrawer,
    toggleSidebar,
    openHubModal,
    closeHubModal,
    renderMobileTab,
    enableBrowserNotifications,
    sendTestNotification,
    copyWidgetScript,
    syncStateToServer,
    goUni(tab) {
      toggleMobileDrawer(false);
      if (window.QSE && window.QSE.goUniTab) window.QSE.goUniTab(tab);
      else if (window.QU) window.QU.setTab(tab);
    },
    goLang(view) {
      toggleMobileDrawer(false);
      if (typeof window.switchView === "function") window.switchView(view);
    },
    setBrandPreset(idx) {
      if (!BRAND_PRESETS[idx]) return;
      brand = Object.assign({}, BRAND_PRESETS[idx]);
      saveBrand();
      applyBrandToDom();
      renderHubIntoOpenHosts();
      toast(`✨ تم اعتماد اسم المنصة الشامل: ${brand.ar} | ${brand.en}`, "ok");
    },
    saveCustomBrand() {
      const ar = (document.getElementById("madarCustomAr") || {}).value || "";
      const en = (document.getElementById("madarCustomEn") || {}).value || "";
      if (!ar.trim() && !en.trim()) return;
      brand.ar = ar.trim() || brand.ar;
      brand.en = en.trim() || brand.en;
      saveBrand();
      applyBrandToDom();
      renderHubIntoOpenHosts();
      toast(`✨ تم تحديث اسم المنصة إلى: ${brand.ar} | ${brand.en}`, "ok");
    },
    copyText(txt, okMsg) {
      navigator.clipboard.writeText(txt).then(() => toast(okMsg || "✅ تم النسخ!", "ok"));
    }
  };
})();
