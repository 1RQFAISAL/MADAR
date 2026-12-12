/* MADAR (مَدار) — Academic Term & Week Progressive Auto-Unlock Engine (window.QDRIP, v33)
 * Prevents cognitive overload: approved university add-ons & advanced modules unlock AUTOMATICALLY
 * on their exact Term (1/2/3) & Week (1–12) starting 2027-01-01!
 */
(function () {
  "use strict";

  const KEY = "madar_uni_drip_v33";
  let bridge = null;

  const TERMS = [
    { id: 1, nameAr: "الترم 1: شتاء 2027 (التأسيس والشبكات وGRC)", nameEn: "Term 1: Winter 2027 (Foundations & GRC)", start: "2027-01-03", weeks: 12, color: "#38bdf8" },
    { id: 2, nameAr: "الترم 2: صيف 2027 (أنظمة الطاقة الـ 8 و OT/SCADA)", nameEn: "Term 2: Summer 2027 (8 Energy Systems & OT)", start: "2027-04-18", weeks: 12, color: "#f59e0b" },
    { id: 3, nameAr: "الترم 3: خريف التخرج 2027 (التدقيق و Sec+ والمشروع)", nameEn: "Term 3: Fall Graduation 2027 (Capstone & Sec+)", start: "2027-08-29", weeks: 12, color: "#a855f7" }
  ];

  const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  // Core built-in University modules mapped to their natural Term & Week
  const CORE_MODULES = [
    { id: "MOD-SCHED", tab: "schedule", titleAr: "الجدول الصارم بعد 12:15 ص + التحضير الفوري", titleEn: "Strict 00:15 AM Timetable & Attendance", term: 1, week: 1, course: "ALL", kind: "core", descAr: "مفتوح من أول يوم لضبط الحضور الصارم والغياب التلقائي." },
    { id: "MOD-PROF", tab: "professor", titleAr: "قاعة الدكتور الحقيقي والساعات المكتبية", titleEn: "Real Professor & Office Hours Desk", term: 1, week: 1, course: "ALL", kind: "core", descAr: "شرح الفصول، الأسئلة الفجائية، وطلبات تغيير الأوقات والأعذار." },
    { id: "MOD-BOOKS", tab: "courses", titleAr: "الكتب الجامعية الرسمية (PDF) + الزبدة الأكاديمية", titleEn: "Full Official Textbooks & Takeaways", term: 1, week: 1, course: "SEC/GRC/NET", kind: "core", descAr: "الكتب الكاملة مع القارئ المدمج والزبدة في نهاية كل فصل." },
    { id: "MOD-SECPLUS", tab: "secplus", titleAr: "خريطة أهداف CompTIA Security+ (SY0-701)", titleEn: "CompTIA Security+ SY0-701 Tracker", term: 1, week: 2, course: "SEC-301", kind: "core", descAr: "متابعة المجالات الخمسة ودرجة الجاهزية المتوقعة." },
    { id: "MOD-GRC", tab: "grc", titleAr: "مختبر GRC وسجل المخاطر وتدقيق NCA ECC", titleEn: "GRC Audit & Risk Register Lab", term: 1, week: 3, course: "GRC-302/303", kind: "core", descAr: "تقييم الضوابط وبناء سجل المخاطر المهني." },
    { id: "MOD-EXAMS", tab: "exams", titleAr: "قاعات الميدتيرم والفاينل + حاسبة المعدل GPA", titleEn: "Past Exams & GPA Gradebook", term: 1, week: 5, course: "ALL", kind: "core", descAr: "تُفعّل تلقائياً قبل أسبوع الميدتيرم للاستعداد المبكر." },
    { id: "MOD-UNILABS", tab: "unilabs", titleAr: "اختبارات PBQs ومناقشة Viva و SRS الجامعي (#U1–#U4)", titleEn: "PBQs, Viva Oral Exam & Graded Labs", term: 1, week: 6, course: "SEC/NET", kind: "core", descAr: "محاكاة أسئلة الأداء العملية والاختبار الشفهي." },
    { id: "MOD-TOOLS", tab: "tools", titleAr: "منظومة برامج الطاقة الثمانية (SAP/VERINT/CISCO/IFS/FFMS/FIORI/C4C/UDS)", titleEn: "8 Live Energy Systems Audit Lab", term: 2, week: 1, course: "OT/SAP", kind: "core", descAr: "تُفتح مع بداية الترم الثاني للغوص في أنظمة شركتك الحية!" },
    { id: "MOD-CAREER", tab: "careerhub", titleAr: "مركز التدقيق الخارجي ومقابلة CISO وأزمات الطاقة (#U5–#U9)", titleEn: "External Audit Defense & CISO Interview", term: 2, week: 6, course: "GRC/OTCC", kind: "core", descAr: "تجهيزك للدفاع أمام المدققين ومقابلة مدير الأمن السيبراني." },
    { id: "MOD-ROADMAP", tab: "roadmap2027", titleAr: "عدّاد التخرج نهاية 2027 + خطة النقل الداخلي 90 يوماً (#U10)", titleEn: "Class of 2027 & 90-Day Transfer Playbook", term: 3, week: 1, course: "CAREER", kind: "core", descAr: "تتفعّل مع بداية ترم التخرج لتحقيق النقل الداخلي والترقية." }
  ];

  // Starter approved add-ons scheduled cleanly across Terms 1-3 so user immediately sees progressive auto-unlock!
  const DEFAULT_SCHEDULED = [
    { id: "U151", title: "درع العين الليلي الدافئ (Circadian Amber)", cat: "دراسة ما بعد منتصف الليل", term: 1, week: 1, course: "NIGHT", ex: "تدفئة الشاشة تلقائياً بعد 12:00 ص أثناء محاضرة 12:15 ص.", ben: "حماية العين والنوم بعد المحاضرات الليلية." },
    { id: "U157", title: "الوضع الليلي لقارئ PDF (Dark Invert)", cat: "دراسة ما بعد منتصف الليل", term: 1, week: 1, course: "BOOKS", ex: "قراءة كتاب NIST 800-82r3 بخلفية داكنة مريحة فجراً.", ben: "قراءة مئات الصفحات بدون إجهاد بصري." },
    { id: "U101", title: "مفكّك حزم Wireshark تفاعلي", cat: "معامل Sec+ والشبكات", term: 1, week: 2, course: "NET-304", ex: "تحليل مصافحة TLS 1.3 وكشف ARP مزوّر.", ben: "إتقان أسئلة تحليل الحزم في SY0-701 و NET-304." },
    { id: "U112", title: "خزنة الأدلة الرقمية المنظمة (Evidence Vault)", cat: "أتمتة GRC Engineer", term: 1, week: 5, course: "GRC-303", ex: "وسم دليل مراجعة صلاحيات SAP ببصمة SHA-256.", ben: "ممارسة عمل مدققي الشركات الكبرى فعلياً." },
    { id: "U121", title: "باني نموذج Purdue بالسحب والإفلات", cat: "مختبرات OT/SCADA والطاقة", term: 2, week: 1, course: "OT/SCADA", ex: "توزيع PI Historian في DMZ 3.5 و SAP في Level 4.", ben: "إتقان معمارية أمن محطات الكهرباء." },
    { id: "U132", title: "كاشف تعارضات SAP SoD التفاعلي", cat: "تدقيق الأنظمة الثمانية", term: 2, week: 4, course: "SAP", ex: "كشف تعارض FK01 (إنشاء مورد) مع F110 (دفع آلي).", ben: "أعلى مهارة تدقيق مطلوبة في شركات SAP." },
    { id: "U171", title: "غرفة عمليات مشروع التخرج (Capstone War Room)", cat: "مشروع تخرج 2027", term: 3, week: 1, course: "CAPSTONE", ex: "إدارة مشروع أتمتة IT/OT GRC حتى المناقشة.", ben: "إنجاز مشروع تخرج أسطوري بلا ضغط." },
    { id: "U181", title: "دليل خطوات استرداد «هدف» (HRDF)", cat: "الشهادات والرواتب", term: 3, week: 4, course: "CAREER", ex: "استرداد رسوم Security+ كاملة وفق شروط هدف.", ben: "توفير آلاف الريالات من تكلفة شهاداتك." }
  ];

  function getCatalogUni100() {
    return (window.MADAR_200_CATALOG && window.MADAR_200_CATALOG.UNI_100) || DEFAULT_SCHEDULED;
  }

  function defaultState() {
    return {
      progressiveGateTabs: false, // When true, upcoming core tabs show lock badge & auto-open on their Term/Week!
      showLockedTools: false, // ZERO CLUTTER default: shows ONLY unlocked tools for your current Term & Week!
      simMode: "auto", // "auto" (uses real clock) | "sim" (user preview slider)
      simTerm: 1,
      simWeek: 1,
      filterTerm: 0, // 0 = all, 1, 2, 3
      customMoves: {} // { "U101": { term: 1, week: 2 } }
    };
  }

  let st = (() => {
    try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
    catch (e) { return defaultState(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  function getAllScheduledTools() {
    return getCatalogUni100().map((it) => {
      const mv = (st.customMoves || {})[it.id];
      return mv ? Object.assign({}, it, { term: mv.term, week: mv.week }) : it;
    });
  }

  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function rerender() { if (window.QU && window.QU.renderUniversityView) window.QU.renderUniversityView(); }

  function calcUnlockDate(termId, weekNum) {
    const t = TERMS.find((x) => x.id === Number(termId)) || TERMS[0];
    const p = t.start.split("-").map(Number);
    const d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + (Math.max(1, Number(weekNum)) - 1) * 7));
    const iso = d.toISOString().slice(0, 10);
    const labelAr = `${d.getUTCDate()} ${MONTHS_AR[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    return { date: d, iso, labelAr };
  }

  function getCurrentAcademicPos() {
    if (st.simMode === "sim") {
      return { term: st.simTerm, week: st.simWeek, preLaunch: false, isSim: true };
    }
    const now = new Date();
    const launch = new Date("2027-01-01T00:00:00+03:00");
    if (now < launch) {
      const daysToLaunch = Math.max(0, Math.ceil((launch - now) / 86400000));
      return { term: 1, week: 1, preLaunch: true, daysToLaunch, isSim: false };
    }
    for (let i = TERMS.length - 1; i >= 0; i--) {
      const t = TERMS[i];
      const start = new Date(`${t.start}T00:15:00+03:00`);
      if (now >= start) {
        const w = Math.min(t.weeks, Math.max(1, Math.floor((now - start) / (7 * 86400000)) + 1));
        return { term: t.id, week: w, preLaunch: false, isSim: false };
      }
    }
    return { term: 1, week: 1, preLaunch: false, isSim: false };
  }

  function compareTW(t1, w1, t2, w2) {
    if (t1 !== t2) return t1 - t2;
    return w1 - w2;
  }

  function isUnlocked(termId, weekNum) {
    const pos = getCurrentAcademicPos();
    return compareTW(pos.term, pos.week, Number(termId), Number(weekNum)) >= 0;
  }

  function isTabLocked(tabId) {
    if (!st.progressiveGateTabs) return false;
    const mod = CORE_MODULES.find((m) => m.tab === tabId);
    if (!mod) return false;
    return !isUnlocked(mod.term, mod.week);
  }

  function getTabScheduleBadge(tabId) {
    const mod = CORE_MODULES.find((m) => m.tab === tabId);
    if (!mod) return "";
    const open = isUnlocked(mod.term, mod.week);
    return open ? "" : `🔒 T${mod.term}W${mod.week}`;
  }

  function getUnlockSummary() {
    const pos = getCurrentAcademicPos();
    const allItems = getAllScheduledTools();
    const openItems = allItems.filter((x) => isUnlocked(x.term, x.week));
    const thisWeekItems = allItems.filter((x) => Number(x.term) === pos.term && Number(x.week) === pos.week);
    const nextItem = allItems
      .filter((x) => !isUnlocked(x.term, x.week))
      .sort((a, b) => compareTW(a.term, a.week, b.term, b.week))[0] || null;
    return { pos, total: allItems.length, openCount: openItems.length, lockedCount: allItems.length - openItems.length, thisWeekItems, nextItem };
  }

  function renderThisWeekStrip() {
    const sum = getUnlockSummary();
    if (!sum.thisWeekItems.length) return "";
    return `
      <div class="pro-card" style="margin-bottom:12px;border-color:rgba(16,185,129,0.45);padding:11px 14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <strong style="font-size:0.86rem;">⚡ ${T(`أدوات أسبوعك المفتوحة تلقائياً الآن (الترم ${sum.pos.term} • الأسبوع ${sum.pos.week}) — ${sum.thisWeekItems.length} أدوات مركّزة بلا زحمة:`, `Unlocked This Week (T${sum.pos.term}•W${sum.pos.week}):`)}</strong>
          <button type="button" class="mini" onclick="QU.setTab('drip')">🗓️ كل الـ 100 أداة (${sum.openCount} مفتوحة / ${sum.lockedCount} مجدولة)</button>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          ${sum.thisWeekItems.map((it) => `<button type="button" class="mini navy" onclick="QMU && QMU.openTool('${it.id}')">🚀 #${it.id} ${esc(it.title)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  function renderDripTab(host) {
    if (!host) return;
    const pos = getCurrentAcademicPos();
    const sum = getUnlockSummary();
    const curTermObj = TERMS.find((t) => t.id === pos.term) || TERMS[0];

    const allScheduled = getAllScheduledTools();
    const filteredApproved = allScheduled
      .filter((it) => {
        const open = isUnlocked(it.term, it.week);
        if (!st.showLockedTools && !open) return false;
        if (st.filterTerm !== 0 && Number(it.term) !== st.filterTerm) return false;
        return true;
      })
      .sort((a, b) => compareTW(a.term, a.week, b.term, b.week));

    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:14px;border-color:rgba(234,179,8,0.45);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge level">🗓️ ${T("محرك التفعيل التدريجي التلقائي للـ 100 أداة جامعية (#U101–#U200)", "Progressive 100-Tool Term & Week Auto-Unlock Engine")}</span>
            <h3 style="margin:6px 0 4px;">${T("الـ 100 أداة جامعية مبنية ومجدولة بالكامل — وتُفتح تلقائياً في أسبوعها بلا أي زحمة!", "All 100 University Tools Built & Auto-Scheduled — Zero Clutter!")}</h3>
            <p class="subtitle" style="margin:0;">
              ${pos.isSim
                ? T(`🧪 وضع المعاينة النشط الآن: <strong>الترم ${pos.term} • الأسبوع ${pos.week}</strong> (${curTermObj.nameAr}).`, `🧪 Preview Simulator Active: Term ${pos.term} • Week ${pos.week}.`)
                : pos.preLaunch
                  ? T(`⏳ انطلاق السنة الدراسية الرسمية <strong>1/1/2027</strong> (متبقي ${pos.daysToLaunch} يوماً) — المفتوح الآن تلقائياً: <strong>أدوات الترم 1 • الأسبوع 1 (${sum.openCount} أدوات فقط!)</strong>.`, `⏳ Official Launch 2027-01-01 (${pos.daysToLaunch}d left) — Term 1 • Week 1 active.`)
                  : T(`📍 موقعك الأكاديمي الحالي تلقائياً: <strong>الترم ${pos.term} • الأسبوع ${pos.week}</strong> — تتحدث المنصة وتفتح الأدوات الجديدة تلقائياً كل أحد 12:15 ص!`, `📍 Live Academic Position: Term ${pos.term} • Week ${pos.week}.`)}
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="mini ${st.showLockedTools ? "navy" : ""}" onclick="QDRIP.toggleShowLocked()">
              ${st.showLockedTools ? "👁️ إظهار الأدوات المجدولة القادمة: مفعّل" : "✨ عرض المفتوح حالياً فقط (صفر زحمة)"}
            </button>
            <button type="button" class="mini ${st.progressiveGateTabs ? "navy" : ""}" onclick="QDRIP.toggleGateTabs()">
              ${st.progressiveGateTabs ? "🔒 تدرّج التبويبات الأساسية: مفعّل" : "🔓 تدرّج التبويبات الأساسية: مفتوح للعرض"}
            </button>
            <button type="button" class="mini ${st.simMode === "sim" ? "navy" : ""}" onclick="QDRIP.toggleSimMode()">
              ${st.simMode === "sim" ? "🧪 إيقاف المحاكاة والعودة للتاريخ الحقيقي" : "🧪 جرّب محاكاة التفعيل عبر الأسابيع"}
            </button>
          </div>
        </div>

        ${st.simMode === "sim" ? `
          <div class="drip-sim-bar">
            <strong>🧪 ${T("اختبر كيف تتفتح الـ 100 أداة تلقائياً مع مرور الأترام والأسابيع:", "Test Progressive Auto-Unlock Across Terms & Weeks:")}</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;">
              ${TERMS.map((t) => `<button type="button" class="mini ${st.simTerm === t.id ? "navy" : ""}" onclick="QDRIP.setSim(${t.id}, ${st.simWeek})">${t.id === 1 ? "❄️" : t.id === 2 ? "⚡" : "🎓"} الترم ${t.id}</button>`).join("")}
              <label style="font-size:0.82rem;font-weight:800;">الأسبوع: <strong id="dripSimWkVal">W${st.simWeek}</strong>
                <input type="range" min="1" max="12" value="${st.simWeek}" oninput="QDRIP.setSim(${st.simTerm}, Number(this.value))" style="vertical-align:middle;margin-inline-start:6px;" />
              </label>
              <span class="bt-badge">${calcUnlockDate(st.simTerm, st.simWeek).labelAr}</span>
            </div>
          </div>
        ` : ""}

        <div class="drip-kpi-row">
          <div class="drip-kpi"><span>${T("المفتوح وجاهز للتشغيل الآن", "Unlocked & Live Now")}</span><strong style="color:#10b981;">${sum.openCount} / ${sum.total}</strong></div>
          <div class="drip-kpi"><span>${T("مخفي تلقائياً حتى أسبوعه", "Hidden Until Its Week")}</span><strong style="color:#f59e0b;">${sum.lockedCount}</strong></div>
          <div class="drip-kpi"><span>${T("التفعيل التلقائي القادم", "Next Auto-Unlock")}</span><strong>${sum.nextItem ? `T${sum.nextItem.term}•W${sum.nextItem.week} (${calcUnlockDate(sum.nextItem.term, sum.nextItem.week).labelAr})` : "✅ الكل مفتوح"}</strong></div>
        </div>
      </div>

      <!-- Approved 100 Interactive Tools Scheduled by Term & Week -->
      <div class="pro-card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">🚀 ${T(`الأدوات التفاعلية المفعّلة الآن (${filteredApproved.length} ظاهرة من أصل ${sum.total})`, `Active Interactive Tools (${filteredApproved.length} shown)`)}</h3>
            <div class="subtitle">${T("اضغط «🚀 تشغيل الأداة الآن» على أي أداة مفتوحة لاستخدامها فوراً — والأدوات القادمة تبقى مخفية حتى أسبوعها!", "Click Launch on any unlocked tool — upcoming tools stay hidden automatically!")}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[0, 1, 2, 3].map((n) => `<button type="button" class="mini ${st.filterTerm === n ? "navy" : ""}" onclick="QDRIP.setFilterTerm(${n})">${n === 0 ? "الكل" : "الترم " + n}</button>`).join("")}
          </div>
        </div>

        <div class="drip-cards-grid">
          ${filteredApproved.map((it) => {
            const open = isUnlocked(it.term, it.week);
            const dt = calcUnlockDate(it.term, it.week);
            return `
              <div class="drip-card ${open ? "is-open" : "is-locked"}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="bt-badge level">#${esc(it.id)} • ${esc(it.course || "UNI")}</span>
                  <span class="drip-pill ${open ? "open" : "wait"}">${open ? "✅ مفتوحة وشغّالة" : `🔒 تُفتح تلقائياً T${it.term}•W${it.week}`}</span>
                </div>
                <strong style="display:block;margin:6px 0 3px;font-size:0.9rem;">${esc(it.title)}</strong>
                <div style="font-size:0.76rem;color:var(--muted);margin-bottom:6px;">💡 ${esc(it.ex || it.cat || "")}</div>
                <div style="font-size:0.74rem;margin-bottom:8px;">🎯 ${esc(it.ben || "")}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;border-top:1px solid rgba(148,163,184,0.18);padding-top:7px;">
                  <span style="font-size:0.72rem;font-weight:800;">📅 T${it.term}•W${it.week} (${dt.labelAr})</span>
                  <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">
                    ${open
                      ? `<button type="button" class="navy mini" onclick="QMU && QMU.openTool('${esc(it.id)}')">🚀 تشغيل الأداة</button>`
                      : `<span style="font-size:0.7rem;color:#fbbf24;font-weight:800;">مخفية حتى ${dt.labelAr}</span>`}
                    <select class="input-field" style="padding:2px 5px;font-size:0.7rem;" onchange="QDRIP.moveItem('${esc(it.id)}', Number(this.value), ${it.week})" aria-label="Term">
                      <option value="1" ${Number(it.term) === 1 ? "selected" : ""}>T1</option>
                      <option value="2" ${Number(it.term) === 2 ? "selected" : ""}>T2</option>
                      <option value="3" ${Number(it.term) === 3 ? "selected" : ""}>T3</option>
                    </select>
                    <select class="input-field" style="padding:2px 5px;font-size:0.7rem;" onchange="QDRIP.moveItem('${esc(it.id)}', ${it.term}, Number(this.value))" aria-label="Week">
                      ${Array.from({ length: 12 }, (_, i) => i + 1).map((w) => `<option value="${w}" ${Number(it.week) === w ? "selected" : ""}>W${w}</option>`).join("")}
                    </select>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- 3-Term Visual Timeline for Core University Modules -->
      <div class="pro-card">
        <h3 style="margin-top:0;">🗺️ ${T("خريطة التفعيل التلقائي للوحدات الأساسية عبر الأترام الثلاثة (2027)", "3-Term 2027 Progressive Roadmap (Core Modules)")}</h3>
        <div class="drip-terms-grid">
          ${TERMS.map((t) => {
            const mods = CORE_MODULES.filter((m) => m.term === t.id);
            return `
              <div class="drip-term-col" style="border-top:3px solid ${t.color};">
                <div style="font-weight:900;font-size:0.9rem;margin-bottom:8px;">${isAr() ? t.nameAr : t.nameEn}</div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${mods.map((m) => {
                    const open = isUnlocked(m.term, m.week);
                    const dt = calcUnlockDate(m.term, m.week);
                    return `
                      <div class="drip-mod-item ${open ? "is-open" : "is-locked"}">
                        <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;">
                          <strong style="font-size:0.8rem;">${open ? "✅" : "🔒"} ${esc(isAr() ? m.titleAr : m.titleEn)}</strong>
                          <span class="bt-badge">W${m.week}</span>
                        </div>
                        <div style="font-size:0.73rem;color:var(--muted);margin:3px 0 6px;">${esc(m.descAr)}</div>
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                          <span style="font-size:0.7rem;opacity:0.85;">📅 ${dt.labelAr}</span>
                          ${open || !st.progressiveGateTabs
                            ? `<button type="button" class="mini navy" onclick="QU.setTab('${m.tab}')">افتح الآن ←</button>`
                            : `<span style="font-size:0.7rem;color:#fbbf24;font-weight:800;">يُفتح تلقائياً T${m.term}•W${m.week}</span>`}
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  window.QDRIP = {
    init(b) { bridge = b; },
    TERMS,
    CORE_MODULES,
    calcUnlockDate,
    getCurrentAcademicPos,
    isUnlocked,
    isTabLocked,
    getTabScheduleBadge,
    getUnlockSummary,
    renderThisWeekStrip,
    renderDripTab,
    toggleShowLocked() {
      st.showLockedTools = !st.showLockedTools;
      save();
      rerender();
    },
    toggleGateTabs() {
      st.progressiveGateTabs = !st.progressiveGateTabs;
      save();
      toast(st.progressiveGateTabs ? "🔒 تم تفعيل التدرّج التلقائي للتبويبات حسب الترم والأسبوع!" : "🔓 تم فتح جميع التبويبات للمعاينة الحرة.", "ok");
      rerender();
    },
    toggleSimMode() {
      st.simMode = st.simMode === "sim" ? "auto" : "sim";
      save();
      rerender();
    },
    setSim(term, week) {
      st.simMode = "sim";
      st.simTerm = term;
      st.simWeek = week;
      save();
      rerender();
    },
    setFilterTerm(t) { st.filterTerm = t; save(); rerender(); },
    moveItem(id, term, week) {
      st.customMoves = st.customMoves || {};
      st.customMoves[id] = { term, week };
      save();
      toast(`🗓️ تم نقل #${id} إلى الترم ${term} • الأسبوع ${week} (${calcUnlockDate(term, week).labelAr})!`, "ok");
      rerender();
    },
    resetDefaults() {
      st.customMoves = {};
      save();
      toast("↺ تمت استعادة الجدولة الرسمية للـ 100 أداة.", "info");
      rerender();
    }
  };
})();
