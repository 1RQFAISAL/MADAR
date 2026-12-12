/* Quinque Global University — Strict Real-Time Attendance Engine, Visual Timetable, Interactive Map & Charts (window.QSS, v30) */
(function () {
  "use strict";

  const KEY = "quinque_uni_strict_v32";
  let bridge = null;
  let showShiftSettings = false;
  let activeExcuseKey = "";

  // Preset Shifts (Default: After-Midnight 00:15 AM – 03:30 AM, starting officially 2027-01-01!)
  const SHIFTS = {
    midnight: { labelAr: "الفترة الرسمية بعد 12 بالليل (12:15 ص – 03:30 ص)", c1: [0, 15, 1, 45], c2: [2, 0, 3, 30], r1: [0, 15, 1, 5], r2: [1, 15, 2, 5], r3: [2, 15, 3, 5] },
    midnightLate: { labelAr: "بعد منتصف الليل متأخر (01:00 ص – 04:15 ص)", c1: [1, 0, 2, 30], c2: [2, 45, 4, 15], r1: [1, 0, 1, 50], r2: [2, 0, 2, 50], r3: [3, 0, 3, 50] },
    evening: { labelAr: "الفترة المسائية (06:00 م – 09:15 م)", c1: [18, 0, 19, 30], c2: [19, 45, 21, 15], r1: [18, 0, 18, 50], r2: [19, 0, 19, 50], r3: [20, 0, 20, 50] },
    morning: { labelAr: "الفترة الصباحية (08:00 ص – 11:15 ص)", c1: [8, 0, 9, 30], c2: [9, 45, 11, 15], r1: [8, 0, 8, 50], r2: [9, 0, 9, 50], r3: [10, 0, 10, 50] }
  };

  function defaultState() {
    return {
      shiftId: "midnight",
      officialTermOpen: "2027-01-01",
      termStartSunday: "2027-01-03", // First Sunday right after 1/1/2027 (Fri)
      records: {}, // { "w1_SEC-301": { status: "present"|"late"|"excused", at: ISO, reason?: "", permitId?: "" } }
      overrides: {}, // { "w1_SEC-301": { newDate: "2027-01-04", hm: [1,30,3,0], note: "", permitId: "" } }
      selectedMapNode: "SEC-301"
    };
  }

  let sState = (() => {
    try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
    catch (e) { return defaultState(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(sState)); } catch (e) {} }

  function data() { return window.QUINQUE_UNI_DATA || { COURSES: [], WEEKLY_SCHEDULE: [], META: { totalWeeks: 14 } }; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function rerender() { if (window.QU && window.QU.renderUniversityView) window.QU.renderUniversityView(); }

  function pad2(n) { return String(n).padStart(2, "0"); }
  function fmtHM(h, m) {
    const ampm = h >= 12 ? T("م", "PM") : T("ص", "AM");
    const h12 = h % 12 || 12;
    return `${pad2(h12)}:${pad2(m)} ${ampm}`;
  }
  function fmtRange(arr) { return `${fmtHM(arr[0], arr[1])} – ${fmtHM(arr[2], arr[3])}`; }

  function buildSessionDate(weekNum, dayOffset, hmArr) {
    const parts = (sState.termStartSunday || "2027-01-03").split("-").map(Number);
    const start = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 3, hmArr[0], hmArr[1], 0, 0);
    start.setDate(start.getDate() + (weekNum - 1) * 7 + dayOffset);
    const end = new Date(start.getTime());
    end.setHours(hmArr[2], hmArr[3], 0, 0);
    return { start, end };
  }

  function getWeekSessions(weekNum) {
    const sh = SHIFTS[sState.shiftId] || SHIFTS.midnight;
    const blueprint = [
      { dayOffset: 0, dayAr: "الأحد", dayEn: "Sun", slot: 1, kind: "class", code: "SEC-301", hm: sh.c1 },
      { dayOffset: 0, dayAr: "الأحد", dayEn: "Sun", slot: 2, kind: "class", code: "GRC-302", hm: sh.c2 },
      { dayOffset: 1, dayAr: "الإثنين", dayEn: "Mon", slot: 1, kind: "class", code: "GRC-303", hm: sh.c1 },
      { dayOffset: 1, dayAr: "الإثنين", dayEn: "Mon", slot: 2, kind: "class", code: "NET-304", hm: sh.c2 },
      { dayOffset: 2, dayAr: "الثلاثاء", dayEn: "Tue", slot: 1, kind: "class", code: "CRY-305", hm: sh.c1 },
      { dayOffset: 2, dayAr: "الثلاثاء", dayEn: "Tue", slot: 2, kind: "class", code: "SYS-306", hm: sh.c2 },
      { dayOffset: 3, dayAr: "الأربعاء", dayEn: "Wed", slot: 1, kind: "review", code: "SEC-301", hm: sh.r1 },
      { dayOffset: 3, dayAr: "الأربعاء", dayEn: "Wed", slot: 2, kind: "review", code: "GRC-302", hm: sh.r2 },
      { dayOffset: 3, dayAr: "الأربعاء", dayEn: "Wed", slot: 3, kind: "review", code: "GRC-303", hm: sh.r3 },
      { dayOffset: 4, dayAr: "الخميس", dayEn: "Thu", slot: 1, kind: "review", code: "NET-304", hm: sh.r1 },
      { dayOffset: 4, dayAr: "الخميس", dayEn: "Thu", slot: 2, kind: "review", code: "CRY-305", hm: sh.r2 },
      { dayOffset: 4, dayAr: "الخميس", dayEn: "Thu", slot: 3, kind: "review", code: "SYS-306", hm: sh.r3 }
    ];
    return blueprint.map((b) => {
      const key = `w${weekNum}_${b.kind === "review" ? "rev_" : ""}${b.code}`;
      const ov = (sState.overrides || {})[key];
      let hm = b.hm;
      let { start, end } = buildSessionDate(weekNum, b.dayOffset, b.hm);
      let rescheduledNote = "";
      if (ov) {
        if (ov.hm) hm = ov.hm;
        if (ov.newDate) {
          const p = ov.newDate.split("-").map(Number);
          start = new Date(p[0], (p[1] || 1) - 1, p[2] || 1, hm[0], hm[1], 0, 0);
          end = new Date(p[0], (p[1] || 1) - 1, p[2] || 1, hm[2], hm[3], 0, 0);
        } else {
          start.setHours(hm[0], hm[1], 0, 0);
          end.setHours(hm[2], hm[3], 0, 0);
        }
        rescheduledNote = ov.note || T("معدّل بإذن الدكتور", "Approved by Professor");
      }
      return Object.assign({}, b, { key, week: weekNum, hm, start, end, rescheduledNote });
    });
  }

  // STRICT REAL-TIME EVALUATION (ZERO MERCY!)
  function evalSession(sess, nowMs) {
    const rec = sState.records[sess.key];
    if (rec && rec.status === "present") return { state: "present", label: T("✅ حاضر بالوقت", "✅ Present"), cls: "st-ok", canCheckIn: false };
    if (rec && rec.status === "late") return { state: "late", label: T("🟡 متأخر", "🟡 Late"), cls: "st-late", canCheckIn: false };
    if (rec && rec.status === "excused") return { state: "excused", label: T("📄 عذر رسمي", "📄 Excused"), cls: "st-exc", canCheckIn: false, reason: rec.reason || "" };

    const stMs = sess.start.getTime();
    const onTimeEnd = stMs + 15 * 60 * 1000;
    const lateEnd = stMs + 30 * 60 * 1000;

    if (nowMs < stMs) {
      const minsUntil = Math.ceil((stMs - nowMs) / 60000);
      const hrs = Math.floor(minsUntil / 60);
      const rem = minsUntil % 60;
      const cd = hrs >= 24 ? `${Math.floor(hrs / 24)}ي ${hrs % 24}س` : hrs > 0 ? `${hrs}س ${rem}د` : `${rem}د`;
      return { state: "locked", label: T(`🔒 مقفلة (خلال ${cd})`, `🔒 Opens in ${cd}`), cls: "st-lock", canCheckIn: false };
    }
    if (nowMs <= onTimeEnd) {
      return { state: "open_ontime", label: T("🟢 التحضير مفتوح الآن!", "🟢 Check-In OPEN!"), cls: "st-open", canCheckIn: true, checkKind: "present" };
    }
    if (nowMs <= lateEnd) {
      return { state: "open_late", label: T("🟡 تحضير متأخر (ينغلق قريباً!)", "🟡 Late Check-In OPEN"), cls: "st-open-late", canCheckIn: true, checkKind: "late" };
    }
    // STRICT AUTO-ABSENCE: missed the 30-min real-time check-in window!
    return { state: "absent", label: T("🔴 غائب (محسوب تلقائياً!)", "🔴 ABSENT (Auto-Logged)"), cls: "st-abs", canCheckIn: false, canExcuse: true };
  }

  function computeCourseStrictStats(code) {
    const nowMs = Date.now();
    const totalWeeks = (data().META && data().META.totalWeeks) || 14;
    let passed = 0, present = 0, late = 0, excused = 0, absent = 0;
    for (let w = 1; w <= totalWeeks; w++) {
      const sess = getWeekSessions(w).find((s) => s.kind === "class" && s.code === code);
      if (!sess) continue;
      const ev = evalSession(sess, nowMs);
      if (ev.state === "present") { present++; passed++; }
      else if (ev.state === "late") { late++; passed++; }
      else if (ev.state === "excused") { excused++; passed++; }
      else if (ev.state === "absent") { absent++; passed++; }
    }
    // Every 3 lates = 1 real counted absence!
    const effectiveAbsences = absent + Math.floor(late / 3);
    const absPct = Math.round((effectiveAbsences / totalWeeks) * 100);
    const attPct = passed ? Math.round(((present + late + excused) / passed) * 100) : 100;
    const score10 = Math.max(0, Math.round(10 - effectiveAbsences * 2.5));
    let standing = T("✅ منتظم", "✅ Good Standing");
    let standingCls = "ok";
    if (absPct >= 25) { standing = T("⛔ محروم (DN ≥ 25%)", "⛔ DEPRIVED (DN)"); standingCls = "dn"; }
    else if (effectiveAbsences === 3) { standing = T("🚨 إنذار نهائي (3 غيابات)", "🚨 Final Warning"); standingCls = "warn2"; }
    else if (effectiveAbsences === 2) { standing = T("⚠️ إنذار أول (غيابان)", "⚠️ Warning 1"); standingCls = "warn1"; }
    return { passed, present, late, excused, absent, effectiveAbsences, absPct, attPct, score10, standing, standingCls };
  }

  function getOverallStrictAttendancePct() {
    const courses = data().COURSES || [];
    if (!courses.length) return 100;
    let sum = 0;
    courses.forEach((c) => { sum += computeCourseStrictStats(c.code).attPct; });
    return Math.round(sum / courses.length);
  }

  function getCourseObj(code) {
    return (data().COURSES || []).find((c) => c.code === code) || { code, countryFlag: "🎓", titleAr: code, titleEn: code, institution: "" };
  }

  // ===================== MAIN RENDER FOR STRICT SCHEDULE + MAP + CHARTS =====================
  function renderStrictScheduleTab(host, currentWeek) {
    const wk = currentWeek || 1;
    const now = new Date();
    const nowMs = now.getTime();
    const sh = SHIFTS[sState.shiftId] || SHIFTS.midnight;
    const sessions = getWeekSessions(wk);
    const courses = data().COURSES || [];
    const termOpenDate = new Date("2027-01-01T00:00:00");
    const daysToJan1 = Math.max(0, Math.ceil((termOpenDate.getTime() - nowMs) / 86400000));

    // Find active or next upcoming class in this week
    let liveNow = sessions.find((s) => { const ev = evalSession(s, nowMs); return ev.canCheckIn; });
    let nextUp = sessions.find((s) => s.start.getTime() > nowMs);

    // Sync strict attendance grades into GPA gradebook silently
    if (window.QU && typeof window.QU.syncAttendanceGrade === "function") {
      courses.forEach((c) => {
        const st = computeCourseStrictStats(c.code);
        if (st.passed > 0) window.QU.syncAttendanceGrade(c.code, st.score10);
      });
    }

    const days = [
      { off: 0, ar: "الأحد", en: "Sun", type: "class", badge: T("مادتان • محاضرات", "2 Lectures") },
      { off: 1, ar: "الإثنين", en: "Mon", type: "class", badge: T("مادتان • محاضرات", "2 Lectures") },
      { off: 2, ar: "الثلاثاء", en: "Tue", type: "class", badge: T("مادتان • محاضرات", "2 Lectures") },
      { off: 3, ar: "الأربعاء", en: "Wed", type: "review", badge: T("مراجعة 3 مواد", "Review 3") },
      { off: 4, ar: "الخميس", en: "Thu", type: "review", badge: T("مراجعة 3 مواد", "Review 3") }
    ];

    host.innerHTML = `
      <!-- STRICT ZERO-MERCY ATTENDANCE RADAR BAR -->
      <div class="pro-card qss-strict-banner" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge" style="background:#fee2e2;color:#991b1b;font-weight:900;">⚖️ ${T("نظام الحضور الصارم (بداية الفصل: 1/1/2027 • بعد 12 بالليل 12:15 ص – 03:30 ص)", "STRICT REAL-TIME ATTENDANCE (STARTS 1/1/2027 • AFTER MIDNIGHT 00:15–03:30)")}</span>
            <h3 style="margin:7px 0 4px;">🌙 ${T("بداية الدراسة الرسمية:", "Official Term Launch:")} <span class="ltr-text">2027-01-01</span> ${daysToJan1 > 0 ? `<small style="color:#d97706;">(${T(`متبقّي ${daysToJan1} يوماً • أول محاضرة أحد 2027-01-03 الساعة 12:15 ص`, `${daysToJan1}d until launch`)})</small>` : ""}</h3>
            <p class="subtitle" style="margin:0;">${esc(sh.labelAr)} — ${T("بوابة التحضير تفتح أول 15 دقيقة (حاضر)، ثم 16–30 دقيقة (متأخر)، وبعد 30 دقيقة = غياب تلقائي! ولأي ظرف أو تغيير وقت أو تأجيل، اطلب الإذن رسمياً من الدكتور في الساعات المكتبية.", "Check-in opens first 15m (Present), 16–30m (Late), after 30m = AUTOMATIC ABSENCE! Need a reschedule or excuse? Visit Professor Office Hours.")}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${liveNow ? `<button type="button" class="navy mini" onclick="QSS.checkIn('${liveNow.key}', '${evalSession(liveNow, nowMs).checkKind}')">🟢 ${T("حضّرني الآن:", "Check In Now:")} ${liveNow.code}</button>` : ""}
            <button type="button" class="navy mini" onclick="QU.setTab('professor')">👨‍🏫 ${T("الساعات المكتبية (استئذان / تأجيل)", "Professor Office Hours")}</button>
            <button type="button" class="mini" onclick="QSS.toggleShiftSettings()">⚙️ ${T("إعدادات الوقت", "Shift Settings")}</button>
          </div>
        </div>

        ${nextUp ? `<div style="margin-top:8px;font-size:0.82rem;font-weight:800;color:#0f4c3a;">⏭️ ${T("الموعد القادم:", "Next Session:")} ${nextUp.dayAr} ${nextUp.start.toLocaleDateString("en-CA")} (${fmtRange(nextUp.hm)}) — ${nextUp.code} (${nextUp.kind === "review" ? T("مراجعة", "Review") : T("محاضرة", "Lecture")})</div>` : ""}

        ${showShiftSettings ? `
          <div class="qss-settings-box">
            <div style="font-weight:800;margin-bottom:8px;">⚙️ ${T("إعداد أوقات الكلاسات وتاريخ بداية الفصل (يُستخدم فقط عند طلبك تغيير الوقت الرسمي):", "Official Term Start Date & Shift Window:")}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <label style="font-size:0.8rem;font-weight:700;">${T("فترة المحاضرات:", "Class Shift:")}
                <select class="filter-select" onchange="QSS.setShift(this.value)">
                  ${Object.entries(SHIFTS).map(([k, v]) => `<option value="${k}" ${sState.shiftId === k ? "selected" : ""}>${esc(v.labelAr)}</option>`).join("")}
                </select>
              </label>
              <label style="font-size:0.8rem;font-weight:700;">${T("الأحد بداية الأسبوع 1:", "Term Start Sunday:")}
                <input type="date" class="input-field" value="${esc(sState.termStartSunday)}" onchange="QSS.setTermStart(this.value)" />
              </label>
            </div>
          </div>
        ` : ""}
      </div>

      <!-- 1. VISUAL TIME-BLOCK WEEKLY SCHEDULE (EXACT DAYS, EXACT DATES & EXACT TIMES!) -->
      <div class="pro-card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <h3 style="margin:0;">📅 ${T(`جدول الكلاسات والأوقات الدقيقة — الأسبوع ${wk} من 14`, `Exact Timed Class & Review Timetable — Week ${wk} of 14`)}</h3>
          <span class="bt-badge level">${T("الأحد–الثلاثاء: 6 محاضرات (9 ساعات) • الأربعاء–الخميس: 6 مراجعات (5 ساعات)", "Sun–Tue: 6 Lectures • Wed–Thu: 6 Reviews")}</span>
        </div>
        <div class="qss-week-grid">
          ${days.map((dy) => {
            const daySess = sessions.filter((s) => s.dayOffset === dy.off);
            const dateStr = daySess[0] ? daySess[0].start.toLocaleDateString("en-CA") : "";
            const isToday = daySess[0] && daySess[0].start.toDateString() === now.toDateString();
            return `
              <div class="qss-day-col ${dy.type} ${isToday ? "is-today" : ""}">
                <div class="qss-day-top">
                  <div>
                    <strong>${isAr() ? dy.ar : dy.en} ${isToday ? `<span class="qss-today-dot">• ${T("اليوم", "TODAY")}</span>` : ""}</strong>
                    <div style="font-size:0.72rem;color:var(--muted);" class="ltr-text">${dateStr}</div>
                  </div>
                  <span class="bt-badge">${esc(dy.badge)}</span>
                </div>
                <div class="qss-slots-stack">
                  ${daySess.map((s) => {
                    const c = getCourseObj(s.code);
                    const ev = evalSession(s, nowMs);
                    return `
                      <div class="qss-slot-card ${ev.cls}">
                        <div class="qss-slot-time ltr-text">⏰ ${fmtRange(s.hm)} ${s.rescheduledNote ? `<span style="color:#3b82f6;">• 📝 ${esc(s.rescheduledNote)}</span>` : ""}</div>
                        <div style="font-weight:900;font-size:0.86rem;margin:3px 0;">${c.countryFlag} ${s.code} <small style="font-weight:600;color:var(--muted);">(${s.kind === "review" ? T("مراجعة", "Review") : T("محاضرة 3h", "Class")})</small></div>
                        <div style="font-size:0.76rem;color:var(--muted);margin-bottom:6px;">${esc(isAr() ? c.titleAr : c.titleEn)}</div>
                        <div class="qss-slot-foot">
                          <span class="qss-st-pill ${ev.cls}">${esc(ev.label)}</span>
                          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                            ${ev.canCheckIn ? `<button type="button" class="navy mini" onclick="QSS.checkIn('${s.key}', '${ev.checkKind}')">✅ ${T("سجّل حضوري الآن", "Check In Now")}</button>` : ""}
                            ${ev.canExcuse ? `<button type="button" class="mini" onclick="QSS.openExcuse('${s.key}')">📄 ${T("عذر رسمي", "Excuse")}</button>` : ""}
                            <button type="button" class="mini" onclick="QU.openCourse('${s.code}')">📖 ${T("الكتاب", "Book")}</button>
                          </div>
                          ${activeExcuseKey === s.key ? `
                            <div style="margin-top:6px;display:flex;gap:4px;">
                              <input id="excIn_${s.key}" class="input-field" style="flex:1;padding:4px 6px;font-size:0.75rem;" placeholder="${T("اكتب سبب العذر الرسمي (مرضي/عمل طارئ)...", "Official excuse reason...")}" />
                              <button type="button" class="navy mini" onclick="QSS.submitExcuse('${s.key}')">${T("حفظ", "Save")}</button>
                            </div>
                          ` : ""}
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

      <!-- 2. INTERACTIVE SVG CURRICULUM & DEPENDENCY MAP -->
      <div class="pro-card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <h3 style="margin:0;">🗺️ ${T("الخريطة التفاعلية للمسار الجامعي وقطاع الطاقة (اضغط أي عقدة لفتحها مباشرة!)", "Interactive Curriculum & Career Dependency Map (Click Any Node!)")}</h3>
            <p class="subtitle" style="margin:0;">${T("تربط محاضراتك الست بالأسبوع 7 (الميدتيرم) ← شهادة Security+ ← منظومة أنظمتك الـ 8 ← مشروع التخرج 2027 ← وظيفة Energy IT/OT GRC!", "Visual path from your 6 courses → Week 7 Midterm → Security+ → 8 Energy Systems → 2027 Capstone → Energy IT/OT GRC Role!")}</p>
          </div>
        </div>
        ${renderInteractiveMapSvg()}
      </div>

      <!-- 3. LIVE ANALYTICS CHARTS (WEEKLY TIME LOAD + STRICT 25% DN GUARD CHART) -->
      <div class="pro-grid-2" style="margin-bottom:14px;">
        <div class="pro-card">
          <h3 style="margin:0 0 6px;">📊 ${T("الرسم البياني لتوزيع ساعات الدراسة الأسبوعية (الأحد ← الخميس)", "Weekly Study Time Distribution Chart (Sun–Thu)")}</h3>
          <p class="subtitle" style="margin:0 0 10px;">${T("الأحد–الثلاثاء: 180 دقيقة محاضرات يومياً | الأربعاء–الخميس: 150 دقيقة مراجعة يومياً (إجمالي 14 ساعة صافية أسبوعياً)", "Sun–Tue: 180m Lectures/day | Wed–Thu: 150m Review/day (14 pure hours/week)")}</p>
          ${renderWeeklyHoursChartSvg()}
        </div>
        <div class="pro-card">
          <h3 style="margin:0 0 6px;">🚨 ${T("مخطط الغياب الحقيقي وحد الحرمان الجامعي (25% DN Guard)", "Strict Absence Rate vs 25% Deprivation (DN) Limit Chart")}</h3>
          <p class="subtitle" style="margin:0 0 10px;">${T("الخط الأحمر المتقطع = 25% (4 غيابات = حرمان تلقائي من الفاينل وخصم من GPA!)", "Red dashed line = 25% (4 absences = Automatic DN Deprivation!)")}</p>
          ${renderDnGuardChartSvg()}
        </div>
      </div>

      <!-- 4. STRICT ATTENDANCE REGISTER TABLE -->
      <div class="pro-card">
        <h3 style="margin:0 0 8px;">📋 ${T("السجل الرسمي للحضور والغياب والإنذارات الأكاديمية (14 أسبوعاً)", "Official Strict Attendance, Absence & Warning Register")}</h3>
        <div class="uni-grade-table-wrap">
          <table class="uni-table">
            <thead>
              <tr>
                <th>${T("المادة", "Course")}</th>
                <th>${T("الموعد الثابت", "Fixed Slot")}</th>
                <th>${T("حاضر", "Present")}</th>
                <th>${T("متأخر", "Late")}</th>
                <th>${T("غياب فعلي", "Absences")}</th>
                <th>${T("نسبة الغياب", "Abs %")}</th>
                <th>${T("درجة الحضور /10", "Att /10")}</th>
                <th>${T("الحالة النظامية", "Standing")}</th>
              </tr>
            </thead>
            <tbody>
              ${courses.map((c) => {
                const st = computeCourseStrictStats(c.code);
                const slot = getWeekSessions(1).find((x) => x.kind === "class" && x.code === c.code);
                return `
                  <tr>
                    <td><strong>${c.countryFlag} ${c.code}</strong></td>
                    <td style="font-size:0.78rem;">${slot ? `${slot.dayAr} ${fmtRange(slot.hm)}` : ""}</td>
                    <td><strong style="color:#15803d;">${st.present}</strong></td>
                    <td><strong style="color:#d97706;">${st.late}</strong></td>
                    <td><strong style="color:${st.effectiveAbsences > 0 ? "#dc2626" : "inherit"};">${st.effectiveAbsences}</strong></td>
                    <td><strong>${st.absPct}%</strong></td>
                    <td><strong>${st.score10} / 10</strong></td>
                    <td><span class="bt-badge ${st.standingCls === "dn" ? "" : "level"}" style="${st.standingCls === "dn" ? "background:#fee2e2;color:#991b1b;" : st.standingCls.startsWith("warn") ? "background:#fef3c7;color:#92400e;" : ""}">${st.standing}</span></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderInteractiveMapSvg() {
    const nodes = [
      { id: "SEC-301", x: 90, y: 46, lbl: "🇺🇸 SEC-301", sub: "الأحد 1 • SY0-701", color: "#0f4c3a", action: "QU.openCourse('SEC-301')" },
      { id: "GRC-302", x: 90, y: 112, lbl: "🇺🇸 GRC-302", sub: "الأحد 2 • NIST CSF", color: "#0f4c3a", action: "QU.openCourse('GRC-302')" },
      { id: "GRC-303", x: 90, y: 178, lbl: "⚡ GRC-303", sub: "الإثنين 1 • OTCC/800-82", color: "#b45309", action: "QU.openCourse('GRC-303')" },
      { id: "NET-304", x: 265, y: 46, lbl: "🇨🇭 NET-304", sub: "الإثنين 2 • ETH NetSec", color: "#1d4ed8", action: "QU.openCourse('NET-304')" },
      { id: "CRY-305", x: 265, y: 112, lbl: "🇬🇧 CRY-305", sub: "الثلاثاء 1 • Cambridge", color: "#6d28d9", action: "QU.openCourse('CRY-305')" },
      { id: "SYS-306", x: 265, y: 178, lbl: "🇺🇸 SYS-306", sub: "الثلاثاء 2 • MIT 6.858", color: "#0e7490", action: "QU.openCourse('SYS-306')" },
      { id: "MID", x: 445, y: 74, lbl: "🔥 W7 Midterm", sub: "MIT/Berkeley/Cambridge", color: "#d97706", action: "QU.setTab('exams')" },
      { id: "TOOLS", x: 445, y: 152, lbl: "🧰 8 أنظمة الطاقة", sub: "SAP/VERINT/CISCO/IFS/UDS", color: "#0f766e", action: "QU.setTab('tools')" },
      { id: "CERT", x: 625, y: 74, lbl: "🎯 Security+ SY0-701", sub: "الربع 2 (أبريل 2027)", color: "#15803d", action: "QU.setTab('secplus')" },
      { id: "GRAD", x: 625, y: 152, lbl: "🎓 تخرج 2027 + GRC", sub: "مشروع التخرج + التحويل", color: "#14213d", action: "QU.setTab('roadmap2027')" }
    ];
    const edges = [
      [162, 46, 372, 74], [162, 112, 372, 74], [162, 178, 372, 152],
      [338, 46, 372, 74], [338, 112, 372, 74], [338, 178, 372, 152],
      [518, 74, 552, 74], [518, 152, 552, 152], [518, 74, 552, 152]
    ];
    return `
      <div class="qss-map-wrap">
        <svg viewBox="0 0 720 226" class="qss-svg">
          <defs>
            <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8f6ef"/><stop offset="100%" stop-color="#eef5f1"/></linearGradient>
          </defs>
          <rect width="720" height="226" rx="14" fill="url(#mapBg)" stroke="rgba(15,76,58,0.2)"/>
          ${edges.map((e) => `<line x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}" stroke="rgba(15,76,58,0.28)" stroke-width="2" stroke-dasharray="4 3"/>`).join("")}
          ${nodes.map((n) => `
            <g class="qss-node" onclick="${n.action}">
              <rect x="${n.x - 74}" y="${n.y - 24}" width="148" height="48" rx="11" fill="${n.color}" />
              <text x="${n.x}" y="${n.y - 4}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">${esc(n.lbl)}</text>
              <text x="${n.x}" y="${n.y + 13}" text-anchor="middle" fill="#fde8b2" font-size="8.7" font-weight="700">${esc(n.sub)}</text>
            </g>
          `).join("")}
        </svg>
      </div>
    `;
  }

  function renderWeeklyHoursChartSvg() {
    const bars = [
      { lbl: "الأحد", mins: 180, hrs: "3.0h", color: "#0f4c3a", kind: "محاضرتان" },
      { lbl: "الإثنين", mins: 180, hrs: "3.0h", color: "#0f4c3a", kind: "محاضرتان" },
      { lbl: "الثلاثاء", mins: 180, hrs: "3.0h", color: "#0f4c3a", kind: "محاضرتان" },
      { lbl: "الأربعاء", mins: 150, hrs: "2.5h", color: "#c99a45", kind: "مراجعة 3" },
      { lbl: "الخميس", mins: 150, hrs: "2.5h", color: "#c99a45", kind: "مراجعة 3" },
      { lbl: "الجمعة", mins: 0, hrs: "راحة", color: "#cbd5e1", kind: "إجازة" },
      { lbl: "السبت", mins: 0, hrs: "راحة", color: "#cbd5e1", kind: "إجازة" }
    ];
    return `
      <svg viewBox="0 0 420 170" class="qss-svg">
        <line x1="20" y1="132" x2="405" y2="132" stroke="rgba(20,33,61,0.18)" stroke-width="1.2"/>
        ${bars.map((b, i) => {
          const x = 32 + i * 54;
          const h = Math.max(6, Math.round((b.mins / 180) * 94));
          const y = 132 - h;
          return `
            <rect x="${x}" y="${y}" width="34" height="${h}" rx="7" fill="${b.color}"/>
            <text x="${x + 17}" y="${y - 6}" text-anchor="middle" fill="#14213d" font-size="10" font-weight="800">${b.hrs}</text>
            <text x="${x + 17}" y="148" text-anchor="middle" fill="#14213d" font-size="9.5" font-weight="800">${b.lbl}</text>
            <text x="${x + 17}" y="161" text-anchor="middle" fill="#64748b" font-size="8">${b.kind}</text>
          `;
        }).join("")}
      </svg>
    `;
  }

  function renderDnGuardChartSvg() {
    const courses = data().COURSES || [];
    const maxPct = 35;
    const dnY = 132 - Math.round((25 / maxPct) * 96);
    return `
      <svg viewBox="0 0 420 170" class="qss-svg">
        <line x1="20" y1="132" x2="405" y2="132" stroke="rgba(20,33,61,0.18)" stroke-width="1.2"/>
        <!-- 25% DN Danger Line -->
        <line x1="20" y1="${dnY}" x2="405" y2="${dnY}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>
        <text x="398" y="${dnY - 5}" text-anchor="end" fill="#dc2626" font-size="9" font-weight="900">⛔ 25% حد الحرمان (DN)</text>
        ${courses.map((c, i) => {
          const st = computeCourseStrictStats(c.code);
          const x = 34 + i * 62;
          const h = Math.max(6, Math.round((Math.min(maxPct, st.absPct) / maxPct) * 96));
          const y = 132 - h;
          const col = st.absPct >= 25 ? "#dc2626" : st.absPct >= 14 ? "#d97706" : "#0f766e";
          return `
            <rect x="${x}" y="${y}" width="36" height="${h}" rx="7" fill="${col}"/>
            <text x="${x + 18}" y="${y - 5}" text-anchor="middle" fill="${col}" font-size="10" font-weight="900">${st.absPct}%</text>
            <text x="${x + 18}" y="148" text-anchor="middle" fill="#14213d" font-size="9" font-weight="800">${c.code}</text>
            <text x="${x + 18}" y="161" text-anchor="middle" fill="#64748b" font-size="8">${st.effectiveAbsences} غياب</text>
          `;
        }).join("")}
      </svg>
    `;
  }

  const QSS = {
    init(b) { bridge = b; },
    renderStrictScheduleTab,
    getOverallStrictAttendancePct,
    getWeekSessions,
    computeCourseStrictStats,
    applyProfessorOverride(key, cfg) {
      if (!cfg) return;
      if (cfg.type === "excuse") {
        sState.records[key] = { status: "excused", at: new Date().toISOString(), reason: cfg.reason || "إذن رسمي من الدكتور", permitId: cfg.permitId || "" };
      } else if (cfg.type === "reschedule" || cfg.type === "postpone") {
        if (!sState.overrides) sState.overrides = {};
        sState.overrides[key] = {
          newDate: cfg.newDate || "",
          hm: cfg.hm || [1, 30, 3, 0],
          note: `${cfg.permitId || ""} (${cfg.profName || "إذن الدكتور"})`
        };
      }
      save();
      rerender();
    },
    toggleShiftSettings() { showShiftSettings = !showShiftSettings; rerender(); },
    setShift(id) {
      sState.shiftId = SHIFTS[id] ? id : "evening";
      save();
      toast(`⚙️ ${T("تم تحديث فترة الكلاسات الرسمية بنجاح.", "Official class shift updated.")}`, "ok");
      rerender();
    },
    setTermStart(dateStr) {
      if (!dateStr) return;
      sState.termStartSunday = dateStr;
      save();
      toast(`📅 ${T("تم ضبط تاريخ بداية الفصل الدراسي!", "Term start date updated!")}`, "ok");
      rerender();
    },
    checkIn(key, kind) {
      sState.records[key] = { status: kind === "late" ? "late" : "present", at: new Date().toISOString() };
      save();
      toast(kind === "late" ? T("🟡 تم تسجيل حضورك متأخراً (تذكّر: كل 3 تأخيرات = 1 غياب!).", "🟡 Checked in LATE (3 Lates = 1 Absence).") : T("✅ تم تسجيل حضورك بالوقت الفعلي بنجاح!", "✅ Checked in ON TIME!"), "ok");
      rerender();
    },
    openExcuse(key) { activeExcuseKey = activeExcuseKey === key ? "" : key; rerender(); },
    submitExcuse(key) {
      const el = document.getElementById(`excIn_${key}`);
      const reason = el ? el.value.trim() : "";
      if (!reason) return toast(T("اكتب سبب العذر الرسمي أولاً!", "Enter an official excuse reason first!"), "warn");
      sState.records[key] = { status: "excused", at: new Date().toISOString(), reason };
      activeExcuseKey = "";
      save();
      toast(`📄 ${T("تم قبول وتوثيق العذر الرسمي بطلبك.", "Official excuse logged.")}`, "ok");
      rerender();
    }
  };

  window.QSS = QSS;
})();
