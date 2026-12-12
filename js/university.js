/* Quinque Global University — Real World-Best Sec+ & GRC Academic Portal (window.QU, v27) */
(function () {
  "use strict";

  const UNI_KEY = "quinque_university_v27";
  let bridge = null;
  let activeTab = "schedule"; // schedule | courses | exams | secplus | grc | degree
  let activeCourseCode = "SEC-301";
  let inlinePdfUrl = "";
  let inlinePdfTitle = "";
  let localPdfBlobUrl = "";

  // 90-Min Lecture / Exam Hall Timer
  let timerSecs = 90 * 60;
  let timerRunning = false;
  let timerIv = null;
  let timerModeLabel = "محاضرة (90 دقيقة)";

  function data() { return window.QUINQUE_UNI_DATA || { META: {}, WEEKLY_SCHEDULE: [], COURSES: [], SY0_701_DOMAINS: [], GRC_AUDIT_CONTROLS: [], DEGREE_ROADMAP: [] }; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }

  function defaultState() {
    return {
      currentWeek: 1,
      attendance: {}, // { "w1_SEC-301": true, "w1_rev_wed": true }
      chaptersDone: {}, // { "sec1": true }
      notes: {}, // { "SEC-301": "..." }
      grades: {}, // { "SEC-301": { att: 10, lab: 18, mid: 26, fin: 35 } }
      sy0Done: {}, // { "1.1": true }
      grcAudit: {}, // { "A1": { status: "partial", note: "" } }
      risks: [
        { id: "R-01", asset: "بوابة الدخول عن بُعد (VPN / Admin)", threat: "استيلاء على الحسابات لعدم فرض MFA مقاوم للتصيد", like: 4, imp: 5, treatment: "Mitigate", owner: "IAM & Security Ops", control: "NCA ECC 2-2 / NIST PR.AA-03" },
        { id: "R-02", asset: "خادم قاعدة بيانات العملاء (PII)", threat: "تسرب بيانات شخصية وعدم التشفير أو تأخر الترقيع", like: 3, imp: 5, treatment: "Mitigate", owner: "DB & SecOps", control: "PDPL / NIST SP 800-53 SC-28" },
        { id: "R-03", asset: "مورد سحابي خارجي (SaaS Vendor)", threat: "اختراق سلسلة التوريد بدون شهادة SOC 2 Type II", like: 3, imp: 4, treatment: "Transfer / Mitigate", owner: "GRC & Procurement", control: "NCA ECC 4-1 / NIST GV.SC-06" }
      ]
    };
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(UNI_KEY) || "null");
      if (!raw || typeof raw !== "object") return defaultState();
      return Object.assign(defaultState(), raw);
    } catch (e) {
      return defaultState();
    }
  }

  let uState = loadState();
  function saveState() {
    try { localStorage.setItem(UNI_KEY, JSON.stringify(uState)); } catch (e) {}
  }

  function getCourse(code) {
    return (data().COURSES || []).find((c) => c.code === code) || (data().COURSES || [])[0];
  }

  function courseAttendanceStats(code) {
    const wks = Math.max(1, uState.currentWeek || 1);
    let attended = 0;
    for (let w = 1; w <= wks; w++) {
      if (uState.attendance[`w${w}_${code}`]) attended++;
    }
    const pct = Math.round((attended / wks) * 100);
    const absences = wks - attended;
    const totalTermClasses = data().META.totalWeeks || 14;
    const absencePctOfTerm = Math.round((absences / totalTermClasses) * 100);
    return { attended, wks, pct, absences, absencePctOfTerm, danger: absencePctOfTerm >= 20 };
  }

  function computeCourseTotal(code) {
    const g = uState.grades[code];
    if (!g) return null;
    if (!Number(g.lab || 0) && !Number(g.mid || 0) && !Number(g.fin || 0)) return null;
    const total = Math.min(100, Math.max(0, Number(g.att || 0) + Number(g.lab || 0) + Number(g.mid || 0) + Number(g.fin || 0)));
    let letter = "F", gp4 = 0, gp5 = 1.0;
    if (total >= 95) { letter = "A+"; gp4 = 4.0; gp5 = 5.0; }
    else if (total >= 90) { letter = "A"; gp4 = 3.75; gp5 = 4.75; }
    else if (total >= 85) { letter = "B+"; gp4 = 3.5; gp5 = 4.5; }
    else if (total >= 80) { letter = "B"; gp4 = 3.0; gp5 = 4.0; }
    else if (total >= 75) { letter = "C+"; gp4 = 2.5; gp5 = 3.5; }
    else if (total >= 70) { letter = "C"; gp4 = 2.0; gp5 = 3.0; }
    else if (total >= 65) { letter = "D+"; gp4 = 1.5; gp5 = 2.5; }
    else if (total >= 60) { letter = "D"; gp4 = 1.0; gp5 = 2.0; }
    return { total, letter, gp4, gp5 };
  }

  function computeTermGpa() {
    const courses = data().COURSES || [];
    let sum4 = 0, sum5 = 0, creds = 0;
    courses.forEach((c) => {
      const res = computeCourseTotal(c.code);
      if (res) {
        sum4 += res.gp4 * c.credits;
        sum5 += res.gp5 * c.credits;
        creds += c.credits;
      }
    });
    if (!creds) return { gpa4: "—", gpa5: "—", gradedCredits: 0 };
    return { gpa4: (sum4 / creds).toFixed(2), gpa5: (sum5 / creds).toFixed(2), gradedCredits: creds };
  }

  function computeOverallAttendance() {
    const courses = data().COURSES || [];
    const wks = Math.max(1, uState.currentWeek || 1);
    let total = courses.length * wks, hit = 0;
    courses.forEach((c) => {
      for (let w = 1; w <= wks; w++) if (uState.attendance[`w${w}_${c.code}`]) hit++;
    });
    return total ? Math.round((hit / total) * 100) : 0;
  }

  function computeSy0Readiness() {
    const domains = data().SY0_701_DOMAINS || [];
    let weighted = 0;
    domains.forEach((d) => {
      const total = d.objectives.length || 1;
      const done = d.objectives.filter((o) => uState.sy0Done[o.id]).length;
      weighted += (done / total) * d.weight;
    });
    const pct = Math.round(weighted);
    const estScore = Math.round(100 + (pct / 100) * 800);
    return { pct, estScore };
  }

  function fmtTimer(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    const el = document.getElementById("uniTimerClock");
    if (el) el.textContent = fmtTimer(timerSecs);
  }

  // ===================== MAIN RENDER =====================
  function renderUniversityView() {
    const host = document.getElementById("universityHost");
    if (!host) return;
    const d = data();
    const gpa = computeTermGpa();
    const attPct = (window.QSS && window.QSS.getOverallStrictAttendancePct) ? window.QSS.getOverallStrictAttendancePct() : computeOverallAttendance();
    const sy0 = computeSy0Readiness();
    const wk = uState.currentWeek || 1;
    const isMidWk = wk === (d.META.midtermWeek || 7);
    const isFinWk = wk === (d.META.finalWeek || 14);

    const tabs = [
      { id: "schedule", icon: "📅", ar: "الجدول الصارم (1/1/2027 • 12:15 ص)", en: "Strict Schedule (1/1/2027 • 00:15)" },
      { id: "professor", icon: "👨‍🏫", ar: "الدكتور والساعات المكتبية", en: "Professor & Office Hours" },
      { id: "drip", icon: "🗓️", ar: "خريطة التفعيل بالأسبوع والترم", en: "Term & Week Auto-Unlock" },
      { id: "elite", icon: "🏛️", ar: "مختبر النخبة والتخرج 2027", en: "2027 Elite & Graduation OS" },
      { id: "mobile", icon: "📱", ar: "الجوال والويدجت والإشعارات", en: "iPhone/iPad Widgets & Alerts" },
      { id: "courses", icon: "📚", ar: "المواد والكتب الكاملة + الزبدة", en: "Full Books, Chapters & Takeaways" },
      { id: "nca", icon: "🇸🇦", ar: "ضوابط NCA الكاملة (داخل المنصة)", en: "Full Saudi NCA Controls (In-App)" },
      { id: "exams", icon: "📝", ar: "الميدتيرم والفاينل + GPA", en: "Real Past Exams & GPA" },
      { id: "unilabs", icon: "⚡", ar: "اختبارات PBQs و Viva و SRS (#U1–#U4)", en: "PBQs, Viva, SRS & Labs (#U1–#U4)" },
      { id: "careerhub", icon: "💼", ar: "التدقيق ومقابلة CISO للطاقة (#U5–#U9)", en: "Energy GRC & CISO Hub (#U5–#U9)" },
      { id: "tools", icon: "🧰", ar: "منظومة برامج الطاقة (8 أنظمة + UDS)", en: "Energy Stack (8 Systems + UDS)" },
      { id: "roadmap2027", icon: "⏳", ar: "عدّاد التخرج 2027 + التحويل (#U10)", en: "2027 Countdown & Transfer (#U10)" },
      { id: "secplus", icon: "🎯", ar: "خريطة Security+ SY0-701", en: "Security+ SY0-701 Tracker" },
      { id: "grc", icon: "🛡️", ar: "مختبر GRC وسجل المخاطر", en: "GRC Audit & Risk Register" },
      { id: "degree", icon: "🎓", ar: "الدبلوم العالي ↔ البكالوريوس", en: "Diploma vs B.Sc. Roadmap" }
    ];
    const gradDays = (window.QUP && window.QUP.daysUntilGraduation) ? window.QUP.daysUntilGraduation() : 388;

    host.innerHTML = `
      <div class="lounge-hero uni-hero">
        <div>
          <div class="lounge-kicker">⚡ ${T("الجامعة العالمية للأمن السيبراني والحوكمة — مسار الطاقة والكهرباء (IT + OT GRC & Security+)", "GLOBAL CYBER & ENERGY IT/OT GRC UNIVERSITY TRACK")}</div>
          <h2 class="lounge-h2">${T("فصل دراسي حقيقي: 18 ساعة (6 مواد × 3 ساعات) — دفعة التخرج نهاية 2027", "Real University Term: 18 Credits (6 × 3h) — Class of Dec 2027")}</h2>
          <p class="lounge-sub">${T("الأحد/الإثنين/الثلاثاء محاضرات • الأربعاء/الخميس مراجعة — كتب حقيقية كاملة (NIST SP 800-82r3 OT + 800-53r5 + Cambridge SEv3 + OSTEP) + NCA ECC/CSCC/OTCC + الأسلحة العشرة (#U1–#U10).", "Sun/Mon/Tue Lectures • Wed/Thu Review — Full Official Books (NIST 800-82r3 OT + 800-53r5 + Cambridge SEv3 + OSTEP) + NCA ECC/CSCC/OTCC + All 10 Power-Ups (#U1–#U10).")}</p>
        </div>
        <div class="uni-kpi-strip">
          <div class="uni-kpi"><span>${T("التخرج (نهاية 2027)", "Grad Dec 2027")}</span><strong>${gradDays}d</strong></div>
          <div class="uni-kpi"><span>${T("الساعات المسجلة", "Credits")}</span><strong>18h</strong></div>
          <div class="uni-kpi"><span>${T("الأسبوع الحالي", "Week")}</span><strong>W${wk}/14</strong></div>
          <div class="uni-kpi"><span>${T("نسبة الحضور", "Attendance")}</span><strong>${attPct}%</strong></div>
          <div class="uni-kpi"><span>${T("المعدل (5.0 / 4.0)", "GPA (5/4)")}</span><strong>${gpa.gpa5} / ${gpa.gpa4}</strong></div>
          <div class="uni-kpi"><span>${T("جاهزية Sec+", "Sec+ Ready")}</span><strong>${sy0.pct}%</strong></div>
        </div>
      </div>

      <!-- 14-Week Academic Calendar Bar -->
      <div class="uni-week-strip">
        <div class="uni-wk-head">
          <strong>📆 ${T("التقويم الأكاديمي للفصل (14 أسبوعاً):", "14-Week Academic Term Calendar:")}</strong>
          ${isMidWk ? `<span class="uni-alert-pill mid">🔥 ${T("أسبوع اختبارات الميدتيرم الحقيقية (Midterm Week)!", "MIDTERM EXAM WEEK!")}</span>` : ""}
          ${isFinWk ? `<span class="uni-alert-pill fin">🏆 ${T("أسبوع الاختبارات النهائية (Final Exams Week)!", "FINAL EXAMS WEEK!")}</span>` : ""}
        </div>
        <div class="uni-wk-pills">
          ${Array.from({ length: 14 }, (_, i) => i + 1).map((w) => {
            const cls = w === 7 ? "is-mid" : w === 14 ? "is-fin" : "";
            const lbl = w === 7 ? `W7 ${T("ميدتيرم", "Mid")}` : w === 14 ? `W14 ${T("فاينل", "Final")}` : `W${w}`;
            return `<button type="button" class="mini ${wk === w ? "navy" : ""} ${cls}" onclick="QU.setWeek(${w})">${lbl}</button>`;
          }).join("")}
        </div>
      </div>

      <!-- Sub-Navigation -->
      <div class="qx-tabs-bar">
        ${tabs.map((tb) => {
          const locked = window.QDRIP && window.QDRIP.isTabLocked(tb.id);
          const badge = locked && window.QDRIP ? ` ${window.QDRIP.getTabScheduleBadge(tb.id)}` : "";
          return `<button type="button" class="mini ${activeTab === tb.id ? "navy" : ""} ${locked ? "is-drip-locked" : ""}" onclick="QU.setTab('${tb.id}')">${tb.icon} ${isAr() ? tb.ar : tb.en}${badge}</button>`;
        }).join("")}
      </div>

      ${window.QDRIP && window.QDRIP.renderThisWeekStrip ? window.QDRIP.renderThisWeekStrip() : ""}
      <div id="uniSubHost"></div>
    `;

    const sub = document.getElementById("uniSubHost");
    if (window.QDRIP && window.QDRIP.isTabLocked(activeTab)) {
      const mod = (window.QDRIP.CORE_MODULES || []).find((m) => m.tab === activeTab);
      const dt = mod ? window.QDRIP.calcUnlockDate(mod.term, mod.week) : { labelAr: "2027" };
      sub.innerHTML = `
        <div class="pro-card" style="text-align:center;padding:28px 18px;border-color:rgba(234,179,8,0.45);">
          <div style="font-size:2rem;margin-bottom:8px;">🔒</div>
          <h3 style="margin:0 0 6px;">${T("هذه الإضافة مجدولة للتفعيل التلقائي لاحقاً — ليبقى تركيزك 100%!", "Scheduled for Automatic Progressive Unlock")}</h3>
          <p class="subtitle" style="max-width:560px;margin:0 auto 12px;">
            ${mod ? T(`ستُفتح «${mod.titleAr}» تلقائياً في <strong>الترم ${mod.term} • الأسبوع ${mod.week}</strong> (${dt.labelAr}).`, `Unlocks automatically on Term ${mod.term} • Week ${mod.week}.`) : ""}
          </p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="navy mini" onclick="QU.setTab('drip')">🗓️ عرض خريطة التفعيل بالأسبوع</button>
            <button type="button" class="mini" onclick="QDRIP.toggleGateTabs()">🔓 فتح الكل للمعاينة الآن</button>
          </div>
        </div>
      `;
      return;
    }
    if (activeTab === "schedule") {
      if (window.QSS) window.QSS.renderStrictScheduleTab(sub, uState.currentWeek || 1);
      else renderScheduleTab(sub);
    }
    else if (activeTab === "professor" && window.QPROF) window.QPROF.renderProfessorTab(sub);
    else if (activeTab === "drip" && window.QDRIP) window.QDRIP.renderDripTab(sub);
    else if (activeTab === "elite" && window.QEE) window.QEE.renderHost(sub);
    else if (activeTab === "mobile" && window.QMW) window.QMW.renderMobileTab(sub);
    else if (activeTab === "courses") renderCoursesTab(sub);
    else if (activeTab === "nca" && window.QNCA) window.QNCA.renderHost(sub);
    else if (activeTab === "exams") renderExamsTab(sub);
    else if (activeTab === "unilabs" && window.QUP) window.QUP.renderUniLabsTab(sub);
    else if (activeTab === "careerhub" && window.QUP) window.QUP.renderCareerHubTab(sub);
    else if (activeTab === "tools" && window.QET) window.QET.renderEnergyToolsTab(sub);
    else if (activeTab === "roadmap2027" && window.QUP) window.QUP.renderRoadmap2027Tab(sub);
    else if (activeTab === "secplus") renderSecPlusTab(sub);
    else if (activeTab === "grc") renderGrcLabTab(sub);
    else renderDegreeTab(sub);
  }

  // ===================== 1. WEEKLY SCHEDULE & ATTENDANCE =====================
  function renderScheduleTab(host) {
    const d = data();
    const wk = uState.currentWeek || 1;
    host.innerHTML = `
      <!-- Live Lecture Hall Timer -->
      <div class="pro-card uni-timer-bar" style="margin-bottom:14px;">
        <div>
          <strong style="font-size:1rem;">⏱️ ${T("مؤقت قاعة المحاضرة / الاختبار الجامعي", "University Lecture & Exam Hall Timer")}</strong>
          <div class="subtitle">${esc(timerModeLabel)} — ${T(`الأسبوع ${wk} من 14`, `Week ${wk} of 14`)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span id="uniTimerClock" class="uni-clock ltr-text">${fmtTimer(timerSecs)}</span>
          <button type="button" class="navy mini" onclick="QU.toggleTimer()">${timerRunning ? T("❚❚ إيقاف مؤقت", "❚❚ Pause") : T("▶ بدء الجلسة", "▶ Start")}</button>
          <button type="button" class="mini" onclick="QU.setTimerPreset(90, 'محاضرة جامعية (90 د)')">90m ${T("محاضرة", "Class")}</button>
          <button type="button" class="mini" onclick="QU.setTimerPreset(45, 'جلسة مراجعة مكثفة (45 د)')">45m ${T("مراجعة", "Review")}</button>
          <button type="button" class="mini" onclick="QU.setTimerPreset(120, 'قاعة اختبار فاينل (120 د)')">120m ${T("فاينل", "Final")}</button>
        </div>
      </div>

      <!-- Sun-Thu Timetable Grid -->
      <div class="uni-timetable-grid">
        ${(d.WEEKLY_SCHEDULE || []).map((day) => {
          const isRev = day.type === "review";
          const revKey = `w${wk}_rev_${day.dayId}`;
          const revDone = Boolean(uState.attendance[revKey]);
          return `
            <div class="pro-card uni-day-card ${isRev ? "is-review" : "is-class"}">
              <div class="uni-day-head">
                <div>
                  <h3 style="margin:0;">${isRev ? "🔁" : "🎓"} ${isAr() ? day.ar : day.en}</h3>
                  <span class="bt-badge ${isRev ? "level" : ""}">${isAr() ? day.typeAr : day.typeEn}</span>
                </div>
                ${isRev ? `<button type="button" class="mini ${revDone ? "navy" : ""}" onclick="QU.toggleAttendance('${revKey}')">${revDone ? "✅ تمت المراجعة" : "⬜ إتمام المراجعة"}</button>` : ""}
              </div>
              <p class="subtitle" style="margin:6px 0 10px;">${isAr() ? day.noteAr : day.noteEn}</p>
              <div class="uni-day-slots">
                ${day.courses.map((code, idx) => {
                  const c = getCourse(code);
                  const attKey = `w${wk}_${code}`;
                  const present = Boolean(uState.attendance[attKey]);
                  const st = courseAttendanceStats(code);
                  return `
                    <div class="uni-slot-box">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                        <strong>${c.countryFlag} ${c.code} <small style="color:var(--muted);">(${c.credits}h)</small></strong>
                        <span class="bt-badge">${isRev ? T(`مراجعة #${idx + 1}`, `Review #${idx + 1}`) : T(`محاضرة #${idx + 1}`, `Class #${idx + 1}`)}</span>
                      </div>
                      <div style="font-weight:700;font-size:0.86rem;margin:4px 0;">${esc(isAr() ? c.titleAr : c.titleEn)}</div>
                      <div style="font-size:0.75rem;color:var(--muted);margin-bottom:8px;">🏛️ ${esc(c.institution)}</div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                        ${!isRev ? `<button type="button" class="mini ${present ? "navy" : ""}" onclick="QU.toggleAttendance('${attKey}')">${present ? T("✅ حاضر (W" + wk + ")", "✅ Attended") : T("⬜ سجّل حضوري", "⬜ Mark Present")}</button>` : ""}
                        <button type="button" class="mini" onclick="QU.openCourse('${c.code}')">📖 ${T("افتح الكتاب والزبدة", "Open Book & Summary")}</button>
                        <span style="font-size:0.72rem;color:${st.danger ? "#dc2626" : "#0f766e"};font-weight:800;">${T(`حضورك: ${st.pct}%`, `Att: ${st.pct}%`)}</span>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Attendance & Deprivation Guard Table -->
      <div class="pro-card" style="margin-top:14px;">
        <h3>📋 ${T("سجل الحضور الرسمي والإنذار الأكاديمي (حد الحرمان 25% غياب)", "Official Attendance Register & 25% Deprivation Guard")}</h3>
        <div class="uni-att-grid">
          ${(d.COURSES || []).map((c) => {
            const st = courseAttendanceStats(c.code);
            return `
              <div class="prov-item">
                <strong>${c.countryFlag} ${c.code} — ${esc(isAr() ? c.titleAr : c.titleEn)}</strong>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-top:6px;">
                  <span>${T(`حضرت ${st.attended} من ${st.wks} أسابيع`, `Attended ${st.attended}/${st.wks} wks`)}</span>
                  <strong style="color:${st.danger ? "#dc2626" : "#0f766e"};">${st.danger ? "⚠️ خطر حرمان!" : `✅ منتظم (${st.pct}%)`}</strong>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // ===================== 2. FULL REAL TEXTBOOKS, CHAPTERS & "الزبدة" =====================
  function renderCoursesTab(host) {
    const d = data();
    const c = getCourse(activeCourseCode);
    const doneCount = (c.chapters || []).filter((ch) => uState.chaptersDone[ch.id]).length;
    const chPct = c.chapters.length ? Math.round((doneCount / c.chapters.length) * 100) : 0;

    host.innerHTML = `
      <div class="uni-course-pills">
        ${(d.COURSES || []).map((co) => `
          <button type="button" class="mini ${co.code === c.code ? "navy" : ""}" onclick="QU.openCourse('${co.code}')">
            ${co.countryFlag} ${co.code} (${co.credits}h)
          </button>
        `).join("")}
      </div>

      <div class="pro-card uni-course-banner">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge level">${c.countryFlag} ${esc(isAr() ? c.countryAr : c.countryEn)} • ${c.credits} ${T("ساعات معتمدة", "Credit Hours")} • ${esc(c.classDayAr)} + ${T("مراجعة", "Review")} ${esc(c.reviewDayAr)}</span>
            <h3 style="margin:8px 0 4px;font-size:1.22rem;">${c.code}: ${esc(isAr() ? c.titleAr : c.titleEn)}</h3>
            <div style="font-size:0.84rem;color:var(--muted);">🏛️ ${esc(c.institution)}</div>
          </div>
          <div style="text-align:center;min-width:110px;">
            <div style="font-size:1.45rem;font-weight:900;color:#0f4c3a;">${chPct}%</div>
            <div style="font-size:0.74rem;color:var(--muted);">${doneCount}/${c.chapters.length} ${T("فصول مكتملة", "chapters done")}</div>
          </div>
        </div>
        <div class="uni-why-box">
          <strong>🌍 ${T("لماذا اخترنا منهج هذه الدولة تحديداً؟", "Why this country's curriculum is #1 globally:")}</strong>
          <span>${esc(isAr() ? c.whyBestAr : c.whyBestEn)}</span>
        </div>

        <!-- REAL TEXTBOOK + IN-APP PDF READER LAUNCHER -->
        <div class="uni-book-box">
          <div style="font-weight:900;font-size:0.96rem;">📘 ${T("الكتاب الجامعي الحقيقي الكامل والمصادر الأصلية:", "Official Full Textbook & Authentic Sources:")}</div>
          <div style="font-weight:800;margin-top:4px;" class="ltr-text">${esc(c.book.title)}</div>
          <div style="font-size:0.8rem;color:var(--muted);margin-bottom:10px;">✍️ ${esc(c.book.author)} • 📄 ${esc(c.book.pages)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${c.book.directPdf ? `<button type="button" class="navy mini" onclick="QU.openInlinePdf('${esc(c.book.directPdf)}', '${esc(c.book.title).replace(/'/g, "\\'")}')">📖 ${T("اقرأ الكتاب الكامل PDF داخل المنصة الآن", "Read Full Official PDF In-App")}</button>` : ""}
            <a href="${esc(c.book.webUrl)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini ${!c.book.directPdf ? "navy" : ""}">🌐 ${T("افتح الكتاب الرسمي الكامل", "Open Official Full Book")} ↗</button></a>
            ${c.book.lectureUrl === "#nca-encyclopedia"
              ? `<button type="button" class="navy mini" onclick="QU.setTab('nca')">🇸🇦 ${esc(isAr() ? c.book.lectureLabelAr : c.book.lectureLabelEn)}</button>`
              : `<a href="${esc(c.book.lectureUrl)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini">🎥 ${esc(isAr() ? c.book.lectureLabelAr : c.book.lectureLabelEn)} ↗</button></a>`}
            <button type="button" class="mini" onclick="document.getElementById('uniLocalPdfIn').click()">📂 ${T("افتح ملف PDF من جهازك هنا", "Open Local PDF Here")}</button>
            <input id="uniLocalPdfIn" type="file" accept="application/pdf,.pdf" style="display:none" onchange="QU.openLocalPdf(event)" />
          </div>
          ${(c.book.secondaryPdfs || []).length ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              ${c.book.secondaryPdfs.map((sp) => sp.url === "#nca-encyclopedia"
                ? `<button type="button" class="navy mini" onclick="QU.setTab('nca')">${esc(isAr() ? sp.labelAr : sp.labelEn)}</button>`
                : sp.externalOnly
                  ? `<a href="${esc(sp.url)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini">${esc(isAr() ? sp.labelAr : sp.labelEn)} ↗</button></a>`
                  : `<button type="button" class="mini" onclick="QU.openInlinePdf('${esc(sp.url)}', '${esc(isAr() ? sp.labelAr : sp.labelEn).replace(/'/g, "\\'")}')">${esc(isAr() ? sp.labelAr : sp.labelEn)}</button>`
              ).join("")}
            </div>
          ` : ""}
        </div>
      </div>

      <!-- EMBEDDED FULL-BOOK PDF READER (Caches locally on Mac for offline permanence!) -->
      ${inlinePdfUrl ? `
        <div class="pro-card uni-pdf-reader" style="margin-top:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <strong>📖 ${T("قارئ الكتاب الرسمي الكامل (مخزّن محلياً على جهازك):", "In-App Official Full Textbook PDF Reader:")} ${esc(inlinePdfTitle)}</strong>
            <div style="display:flex;gap:6px;">
              <a href="${esc(inlinePdfUrl)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini">↗ ${T("فتح بملء الشاشة", "Full Tab")}</button></a>
              <button type="button" class="mini" onclick="QU.closeInlinePdf()">✕ ${T("إغلاق القارئ", "Close Reader")}</button>
            </div>
          </div>
          <iframe src="${esc(inlinePdfUrl)}" class="uni-pdf-iframe" title="${esc(inlinePdfTitle)}"></iframe>
        </div>
      ` : ""}

      <!-- REAL CHAPTERS + "الزبدة الأكاديمية" AT THE END OF EVERY CHAPTER -->
      <div class="uni-chapters-list" style="margin-top:14px;">
        ${(c.chapters || []).map((ch) => {
          const done = Boolean(uState.chaptersDone[ch.id]);
          return `
            <div class="pro-card uni-ch-card ${done ? "ch-done" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                <div>
                  <span class="bt-badge">${esc(ch.num)} • ${esc(ch.pages)}</span>
                  <h4 style="margin:6px 0 2px;">${esc(isAr() ? ch.titleAr : ch.titleEn)}</h4>
                  <div style="font-size:0.78rem;color:var(--muted);" class="ltr-text">${esc(ch.titleEn)}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${ch.url === "#nca-encyclopedia"
                    ? `<button type="button" class="mini navy" onclick="QU.setTab('nca')">🇸🇦 ${T("افتح الضوابط كاملة داخل المنصة", "Open Full NCA Controls In-App")}</button>`
                    : ch.isPdf
                      ? `<button type="button" class="mini navy" onclick="QU.openInlinePdf('${esc(ch.url)}', '${esc(ch.num + " — " + ch.titleAr).replace(/'/g, "\\'")}')">📖 ${T("قراءة الفصل PDF", "Read PDF")}</button>`
                      : `<a href="${esc(ch.url)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini navy">📖 ${T("قراءة الفصل الأصلي", "Read Official Chapter")} ↗</button></a>`}
                  <button type="button" class="mini ${done ? "navy" : ""}" onclick="QU.toggleChapter('${ch.id}')">${done ? T("✅ أتممت الفصل", "✅ Completed") : T("⬜ تحديد كمكتمل", "⬜ Mark Done")}</button>
                </div>
              </div>
              <div class="uni-zobda-box">
                <div class="uni-zobda-head">📌 ${T("الزبدة الأكاديمية (أهم نقاط الاختبار والعمل الواقعي في هذا الفصل):", "Executive Key Takeaways (High-Yield Exam & Job Summary):")}</div>
                <ul class="uni-zobda-ul">
                  ${(ch.zobda || []).map((pt) => `<li>${esc(pt)}</li>`).join("")}
                </ul>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- CORNELL COURSE NOTES PAD -->
      <div class="pro-card" style="margin-top:14px;">
        <h3>📝 ${T(`دفتر محاضراتك وملخصاتك الخاصة — ${c.code}`, `Personal Cornell Lecture Notes — ${c.code}`)}</h3>
        <textarea class="input-field" style="width:100%;min-height:110px;margin-top:8px;" placeholder="${T("اكتب ملاحظاتك، الأسئلة الصعبة، وأرقام الصفحات المهمة للمراجعة يوم الأربعاء/الخميس...", "Write your lecture notes, tough concepts, and key pages for Wed/Thu review...")}" oninput="QU.saveNote('${c.code}', this.value)">${esc(uState.notes[c.code] || "")}</textarea>
      </div>
    `;
  }

  // ===================== 3. REAL PAST EXAMS & GPA GRADEBOOK =====================
  function renderExamsTab(host) {
    const d = data();
    const gpa = computeTermGpa();
    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:14px;">
        <h3>🏛️ ${T("أرشيف اختبارات الميدتيرم والفاينل الحقيقية (نماذج جامعية ومنظمات حقيقية منشورة رسمياً)", "Authentic Published Past Midterms, Finals & Official Certification Blueprints")}</h3>
        <p class="subtitle">${T("لا اختلاق من العدم! هذه أرشيفات الاختبارات الحقيقية التي يمتحن فيها طلاب UC Berkeley و MIT و University of Cambridge وممتحنو CompTIA و NIST — شغّل مؤقت قاعة الاختبار وحلها ثم سجّل درجتك الحقيقية بالأسفل.", "Zero fabricated fluff — sit real published past exams from UC Berkeley, MIT, Cambridge, CompTIA & NIST under our exam timer and log your real grades below.")}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <span id="uniTimerClock" class="uni-clock ltr-text">${fmtTimer(timerSecs)}</span>
          <button type="button" class="navy mini" onclick="QU.toggleTimer()">${timerRunning ? "❚❚ Pause" : "▶ " + T("ابدأ مؤقت الاختبار", "Start Exam Clock")}</button>
          <button type="button" class="mini" onclick="QU.setTimerPreset(60, 'ميدتيرم جامعي (60 د)')">60m Midterm</button>
          <button type="button" class="mini" onclick="QU.setTimerPreset(90, 'اختبار Security+ SY0-701 (90 د)')">90m Security+</button>
          <button type="button" class="mini" onclick="QU.setTimerPreset(120, 'فاينل جامعي كامل (120 د)')">120m Final</button>
        </div>

        <div class="uni-exams-grid">
          ${(d.COURSES || []).map((c) => `
            <div class="prov-item">
              <strong>${c.countryFlag} ${c.code} — ${esc(isAr() ? c.titleAr : c.titleEn)}</strong>
              <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
                ${(c.exams || []).map((ex) => ex.url === "#grc-lab"
                  ? `<button type="button" class="mini navy" onclick="QU.setTab('grc')">🛡️ ${esc(isAr() ? ex.labelAr : ex.labelEn)}</button>`
                  : `<a href="${esc(ex.url)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini" style="width:100%;text-align:start;">📄 [${esc(ex.kind)}] ${esc(isAr() ? ex.labelAr : ex.labelEn)} ↗</button></a>`
                ).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- OFFICIAL GRADEBOOK & GPA CALCULATOR (4.0 & 5.0 SAUDI SCALE) -->
      <div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">🎓 ${T("السجل الأكاديمي وحاسبة المعدل التراكمي الحقيقي (GPA 5.0 & 4.0)", "Official Gradebook & GPA Calculator (5.0 & 4.0 Scales)")}</h3>
            <p class="subtitle">${T("التوزيع الجامعي القياسي: حضور ومختبرات (10) + تدقيق وواجبات (20) + ميدتيرم (30) + فاينل (40) = 100", "Standard Academic Weights: Attendance (10) + Audits/Labs (20) + Midterm (30) + Final (40) = 100")}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="bt-badge level">GPA 5.0: <strong>${gpa.gpa5}</strong> | GPA 4.0: <strong>${gpa.gpa4}</strong></span>
            <button type="button" class="mini navy" onclick="QU.exportTranscript()">🖨️ ${T("تصدير السجل الأكاديمي", "Export Transcript")}</button>
          </div>
        </div>
        <div class="uni-grade-table-wrap">
          <table class="uni-table">
            <thead>
              <tr>
                <th>${T("المادة", "Course")}</th>
                <th>${T("الساعات", "Cr")}</th>
                <th>${T("حضور /10", "Att /10")}</th>
                <th>${T("أعمال /20", "Lab /20")}</th>
                <th>${T("ميدتيرم /30", "Mid /30")}</th>
                <th>${T("فاينل /40", "Fin /40")}</th>
                <th>${T("المجموع", "Total")}</th>
                <th>${T("التقدير", "Grade")}</th>
              </tr>
            </thead>
            <tbody>
              ${(d.COURSES || []).map((c) => {
                const g = uState.grades[c.code] || { att: "", lab: "", mid: "", fin: "" };
                const res = computeCourseTotal(c.code);
                return `
                  <tr>
                    <td><strong>${c.countryFlag} ${c.code}</strong></td>
                    <td>${c.credits}</td>
                    <td><input type="number" min="0" max="10" class="uni-num-in" value="${esc(g.att)}" onchange="QU.setGrade('${c.code}','att',this.value)" /></td>
                    <td><input type="number" min="0" max="20" class="uni-num-in" value="${esc(g.lab)}" onchange="QU.setGrade('${c.code}','lab',this.value)" /></td>
                    <td><input type="number" min="0" max="30" class="uni-num-in" value="${esc(g.mid)}" onchange="QU.setGrade('${c.code}','mid',this.value)" /></td>
                    <td><input type="number" min="0" max="40" class="uni-num-in" value="${esc(g.fin)}" onchange="QU.setGrade('${c.code}','fin',this.value)" /></td>
                    <td><strong>${res ? res.total : "—"}</strong></td>
                    <td><span class="bt-badge ${res && res.total >= 80 ? "level" : ""}">${res ? res.letter : "—"}</span></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ===================== 4. OFFICIAL COMPTIA SECURITY+ SY0-701 TRACKER =====================
  function renderSecPlusTab(host) {
    const d = data();
    const sy0 = computeSy0Readiness();
    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;">🎯 ${T("خريطة إتقان شهادة CompTIA Security+ (SY0-701) الرسمية", "Official CompTIA Security+ (SY0-701) Objective Mastery Tracker")}</h3>
            <p class="subtitle">${T("النجاح الرسمي يتطلب 750 من 900 (90 سؤالاً كحد أقصى في 90 دقيقة — شامل أسئلة الأداء PBQs). علّم كل هدف تتقنه!", "Passing score is 750/900 (max 90 questions in 90 mins including PBQs). Check off every official objective as you master it!")}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="bt-badge level">${T("التقدير المتوقع:", "Est. Score:")} <strong>${sy0.estScore} / 900</strong> (${sy0.estScore >= 750 ? "✅ " + T("جاهز للاختبار!", "Exam Ready!") : T("الهدف 750+", "Target 750+")})</span>
            <a href="https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini navy">🎥 Professor Messer SY0-701 ↗</button></a>
          </div>
        </div>
      </div>

      <div class="uni-sy0-grid">
        ${(d.SY0_701_DOMAINS || []).map((dom) => {
          const done = dom.objectives.filter((o) => uState.sy0Done[o.id]).length;
          const pct = Math.round((done / (dom.objectives.length || 1)) * 100);
          return `
            <div class="pro-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong>Domain ${dom.code}: ${esc(isAr() ? dom.ar : dom.en)}</strong>
                <span class="bt-badge level">${dom.weight}% ${T("من الاختبار", "weight")} • ${pct}%</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;">
                ${dom.objectives.map((o) => {
                  const chk = Boolean(uState.sy0Done[o.id]);
                  return `
                    <label class="uni-chk-row ${chk ? "done" : ""}">
                      <input type="checkbox" ${chk ? "checked" : ""} onchange="QU.toggleSy0('${o.id}')" />
                      <span class="ltr-text">${esc(o.text)}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ===================== 5. REAL GRC AUDIT & RISK REGISTER PORTFOLIO LAB =====================
  function renderGrcLabTab(host) {
    const d = data();
    const ctrls = d.GRC_AUDIT_CONTROLS || [];
    const compCount = ctrls.filter((x) => (uState.grcAudit[x.id] || {}).status === "compliant").length;
    const partCount = ctrls.filter((x) => (uState.grcAudit[x.id] || {}).status === "partial").length;
    const compPct = Math.round(((compCount + partCount * 0.5) / (ctrls.length || 1)) * 100);

    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;">🛡️ ${T("مختبر تدقيق GRC الحقيقي (NCA ECC-2:2024 ↔ NIST CSF 2.0 ↔ ISO 27001)", "Hands-On Enterprise GRC Audit Lab (NCA ECC-2:2024 ↔ NIST CSF 2.0 ↔ ISO 27001)")}</h3>
            <p class="subtitle">${T("أقوى ميزة للتوظيف في شركتك: طبّق تقييم فجوات حقيقي (Gap Assessment) وابنِ سجل مخاطر (Risk Register) ثم صدّره كتقرير جاهز لمقابلة العمل!", "Build a real-world Compliance Gap Assessment & Enterprise Risk Register and export it as a portfolio report for your company GRC interview!")}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="bt-badge level">${T("نسبة الامتثال:", "Compliance:")} <strong>${compPct}%</strong></span>
            <button type="button" class="navy mini" onclick="QU.exportGrcReport()">⬇️ ${T("تصدير تقرير GRC لمقابلة العمل (.md)", "Export GRC Portfolio Report")}</button>
          </div>
        </div>

        <div class="uni-grade-table-wrap" style="margin-top:12px;">
          <table class="uni-table">
            <thead>
              <tr>
                <th>NCA ECC</th>
                <th>NIST / ISO</th>
                <th>${T("الضابط والأدلة المطلوبة", "Control & Required Evidence")}</th>
                <th>${T("حالة الامتثال", "Status")}</th>
                <th>${T("ملاحظة التدقيق / الفجوة", "Audit Gap Note")}</th>
              </tr>
            </thead>
            <tbody>
              ${ctrls.map((ct) => {
                const st = uState.grcAudit[ct.id] || { status: "non", note: "" };
                return `
                  <tr>
                    <td><strong class="ltr-text">${esc(ct.nca)}</strong></td>
                    <td class="ltr-text" style="font-size:0.75rem;">${esc(ct.nist)}<br/><span style="color:var(--muted);">${esc(ct.iso)}</span></td>
                    <td>
                      <div style="font-weight:700;font-size:0.82rem;">${esc(isAr() ? ct.titleAr : ct.titleEn)}</div>
                      <div style="font-size:0.73rem;color:var(--muted);">📎 ${T("الدليل:", "Evidence:")} ${esc(ct.evidenceAr)}</div>
                    </td>
                    <td>
                      <select class="filter-select" onchange="QU.setAuditStatus('${ct.id}', this.value)">
                        <option value="non" ${st.status === "non" ? "selected" : ""}>🔴 ${T("غير ممتثل", "Non-Compliant")}</option>
                        <option value="partial" ${st.status === "partial" ? "selected" : ""}>🟡 ${T("امتثال جزئي", "Partial")}</option>
                        <option value="compliant" ${st.status === "compliant" ? "selected" : ""}>🟢 ${T("ممتثل بالكامل", "Compliant")}</option>
                      </select>
                    </td>
                    <td><input class="input-field" style="min-width:150px;" value="${esc(st.note)}" placeholder="${T("وصف الفجوة أو خطة الإغلاق...", "Gap or POA&M note...")}" onchange="QU.setAuditNote('${ct.id}', this.value)" /></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- ENTERPRISE RISK REGISTER -->
      <div class="pro-card">
        <h3>📊 ${T("سجل المخاطر المؤسسي (Enterprise Risk Register — Likelihood × Impact)", "Enterprise Risk Register (Likelihood × Impact Matrix)")}</h3>
        <div class="uni-risk-form">
          <input id="rkAsset" class="input-field" placeholder="${T("الأصل (مثلاً: خادم البريد / ERP)", "Asset (e.g. ERP / Email)")}" />
          <input id="rkThreat" class="input-field" placeholder="${T("التهديد أو الثغرة", "Threat / Vulnerability")}" />
          <select id="rkLike" class="filter-select"><option value="5">الاحتمالية: 5 (شبه مؤكد)</option><option value="4">4 (مرتفعة)</option><option value="3" selected>3 (متوسطة)</option><option value="2">2 (منخفضة)</option><option value="1">1 (نادرة)</option></select>
          <select id="rkImp" class="filter-select"><option value="5" selected>الأثر: 5 (كارثي)</option><option value="4">4 (كبير)</option><option value="3">3 (متوسط)</option><option value="2">2 (محدود)</option><option value="1">1 (طفيف)</option></select>
          <select id="rkTreat" class="filter-select"><option value="Mitigate">Mitigate (تخفيف)</option><option value="Transfer">Transfer (نقل/تأمين)</option><option value="Avoid">Avoid (تجنب)</option><option value="Accept">Accept (قبول)</option></select>
          <button type="button" class="navy mini" onclick="QU.addRisk()">+ ${T("إضافة خطر للسجل", "Add Risk")}</button>
        </div>
        <div class="uni-grade-table-wrap" style="margin-top:10px;">
          <table class="uni-table">
            <thead><tr><th>ID</th><th>${T("الأصل", "Asset")}</th><th>${T("التهديد", "Threat")}</th><th>L×I</th><th>${T("المعالجة", "Treatment")}</th><th>${T("الضابط المرجعي", "Control")}</th><th></th></tr></thead>
            <tbody>
              ${(uState.risks || []).map((r, i) => {
                const sc = Number(r.like) * Number(r.imp);
                const sev = sc >= 16 ? "🔴 Critical" : sc >= 10 ? "🟠 High" : sc >= 5 ? "🟡 Medium" : "🟢 Low";
                return `
                  <tr>
                    <td><strong>${esc(r.id)}</strong></td>
                    <td>${esc(r.asset)}</td>
                    <td>${esc(r.threat)}</td>
                    <td><strong>${sc}/25</strong> <small>${sev}</small></td>
                    <td>${esc(r.treatment)}</td>
                    <td class="ltr-text" style="font-size:0.75rem;">${esc(r.control || "NIST / NCA ECC")}</td>
                    <td><button type="button" class="mini" onclick="QU.delRisk(${i})">✕</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ===================== 6. DIPLOMA VS BACHELOR'S DEGREE ROADMAP =====================
  function renderDegreeTab(host) {
    const d = data();
    const rec = d.META.recommendedDegree || {};
    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:14px;border-inline-start:5px solid #0f4c3a;">
        <span class="bt-badge level">✅ ${T("التوصية المهنية والأكاديمية لحالتك", "Tailored Academic & Career Recommendation")}</span>
        <h3 style="margin:8px 0 6px;">${esc(isAr() ? rec.arTitle : rec.enTitle)}</h3>
        <p style="line-height:1.75;margin:0;">${esc(isAr() ? rec.whyAr : rec.whyEn)}</p>
      </div>

      <div class="pro-grid-2" style="margin-bottom:14px;">
        <div class="pro-card">
          <h4>🚀 ${T("مسار الدبلوم العالي التطبيقي (فصلان — 36 ساعة) [الأنسب للتوظيف السريع]", "Applied Higher Diploma (2 Terms — 36 Credits) [Fastest ROI]")}</h4>
          <ul class="uni-zobda-ul">
            <li>${T("المدة: فصلان دراسيان مكثفان (18 ساعة/ترم = 12 مادة عالمية قوية).", "Duration: 2 intensive terms (18 credits/term = 12 elite courses).")}</li>
            <li>${T("النتيجة المباشرة: اجتياز شهادة CompTIA Security+ (SY0-701) + ملف أعمال GRC حقيقي (NCA ECC + NIST CSF 2.0 + ISO 27001).", "Outcome: CompTIA SY0-701 ready + real GRC Audit & Risk Register portfolio.")}</li>
            <li>${T("مثالي للانتقال السريع إلى وظيفة GRC Analyst / Junior Cybersecurity Specialist في شركتك بأعلى راتب ممكن في أقصر وقت.", "Ideal for rapid transition into high-paying GRC Analyst / Cyber Specialist roles.")}</li>
          </ul>
        </div>
        <div class="pro-card">
          <h4>🏛️ ${T("مسار استكمال البكالوريوس التطبيقي (4 فصول — 72 ساعة تخصصية)", "Full B.Sc. Honors Bridge (4 Terms — 72 Specialization Credits)")}</h4>
          <ul class="uni-zobda-ul">
            <li>${T("تبني مباشرة على الفصلين الأول والثاني دون إعادة أي مادة!", "Builds directly on Semesters 1 & 2 with zero repeated credits.")}</li>
            <li>${T("تضيف حوكمة الذكاء الاصطناعي (NIST AI RMF / EU AI Act)، قياس المخاطر الكمي (FAIR)، أمن الأنظمة الصناعية (OT/ICS)، ومسار CISO.", "Adds AI Governance (NIST AI RMF), FAIR quantitative risk, OT/ICS, and CISO strategy.")}</li>
            <li>${T("يؤهلك لاحقاً لشهادات الرواتب التنفيذية: CISA و CISM و ISO 27001 Lead Auditor و CISSP.", "Prepares you for senior executive certs: CISA, CISM, ISO Lead Auditor & CISSP.")}</li>
          </ul>
        </div>
      </div>

      <div style="display:grid;gap:12px;">
        ${(d.DEGREE_ROADMAP || []).map((rm) => `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <h4 style="margin:0;">${esc(isAr() ? rm.titleAr : rm.titleEn)}</h4>
              <span class="bt-badge ${rm.status === "active" ? "level" : ""}">${rm.credits} ${T("ساعة", "Credits")}</span>
            </div>
            <ul class="uni-zobda-ul" style="margin-top:8px;">
              ${rm.items.map((it) => `<li>${esc(it)}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ===================== PUBLIC API =====================
  const QU = {
    init(b) { bridge = b; },
    renderUniversityView,
    setTab(tb) { activeTab = tb; renderUniversityView(); },
    setWeek(w) { uState.currentWeek = Number(w) || 1; saveState(); renderUniversityView(); },
    openCourse(code) { activeCourseCode = code; activeTab = "courses"; inlinePdfUrl = ""; renderUniversityView(); },
    toggleAttendance(key) {
      uState.attendance[key] = !uState.attendance[key];
      saveState();
      renderUniversityView();
      toast(uState.attendance[key] ? T("✅ تم تسجيل حضورك في السجل الأكاديمي!", "✅ Attendance logged!") : T("تم إلغاء تسجيل الحضور.", "Attendance unmarked."), "ok");
    },
    toggleChapter(id) {
      uState.chaptersDone[id] = !uState.chaptersDone[id];
      saveState();
      renderUniversityView();
    },
    saveNote(code, val) {
      uState.notes[code] = String(val || "");
      saveState();
    },
    openInlinePdf(remoteUrl, title) {
      inlinePdfUrl = `/api/uni_pdf?url=${encodeURIComponent(remoteUrl)}`;
      inlinePdfTitle = title || "Official Textbook PDF";
      renderUniversityView();
      toast(T("📖 جاري فتح وتخزين الكتاب الرسمي PDF محلياً على جهازك...", "📖 Opening & caching official PDF locally..."), "info");
    },
    openLocalPdf(ev) {
      const f = ev.target && ev.target.files && ev.target.files[0];
      if (!f) return;
      if (localPdfBlobUrl) try { URL.revokeObjectURL(localPdfBlobUrl); } catch (e) {}
      localPdfBlobUrl = URL.createObjectURL(f);
      inlinePdfUrl = localPdfBlobUrl;
      inlinePdfTitle = f.name;
      renderUniversityView();
      toast(`📂 ${f.name}`, "ok");
    },
    closeInlinePdf() { inlinePdfUrl = ""; renderUniversityView(); },
    setTimerPreset(mins, label) {
      clearInterval(timerIv);
      timerRunning = false;
      timerSecs = Number(mins) * 60;
      timerModeLabel = label || `${mins}m`;
      renderUniversityView();
    },
    toggleTimer() {
      if (timerRunning) {
        clearInterval(timerIv);
        timerRunning = false;
        renderUniversityView();
        return;
      }
      timerRunning = true;
      renderUniversityView();
      timerIv = setInterval(() => {
        if (timerSecs > 0) {
          timerSecs--;
          updateTimerDisplay();
        } else {
          clearInterval(timerIv);
          timerRunning = false;
          toast(T("🔔 انتهى وقت المحاضرة / الاختبار!", "🔔 Session timer finished!"), "ok");
          renderUniversityView();
        }
      }, 1000);
    },
    setGrade(code, field, val) {
      if (!uState.grades[code]) uState.grades[code] = { att: 0, lab: 0, mid: 0, fin: 0 };
      uState.grades[code][field] = val === "" ? "" : Number(val);
      saveState();
      renderUniversityView();
    },
    syncLabGrade(code, pts) {
      if (!uState.grades[code]) uState.grades[code] = { att: 10, lab: 0, mid: 0, fin: 0 };
      uState.grades[code].lab = Math.min(20, Math.max(0, Number(pts) || 0));
      saveState();
    },
    syncAttendanceGrade(code, score10) {
      if (!uState.grades[code]) uState.grades[code] = { att: 10, lab: 0, mid: 0, fin: 0 };
      uState.grades[code].att = Math.min(10, Math.max(0, Number(score10) || 0));
      saveState();
    },
    toggleSy0(id) {
      uState.sy0Done[id] = !uState.sy0Done[id];
      saveState();
      renderUniversityView();
    },
    setAuditStatus(id, status) {
      if (!uState.grcAudit[id]) uState.grcAudit[id] = { status: "non", note: "" };
      uState.grcAudit[id].status = status;
      saveState();
      renderUniversityView();
    },
    setAuditNote(id, note) {
      if (!uState.grcAudit[id]) uState.grcAudit[id] = { status: "non", note: "" };
      uState.grcAudit[id].note = note;
      saveState();
    },
    addRisk() {
      const asset = (document.getElementById("rkAsset") || {}).value || "";
      const threat = (document.getElementById("rkThreat") || {}).value || "";
      if (!asset.trim() || !threat.trim()) return toast(T("أدخل اسم الأصل والتهديد أولاً.", "Enter asset and threat first."), "warn");
      const like = Number((document.getElementById("rkLike") || {}).value || 3);
      const imp = Number((document.getElementById("rkImp") || {}).value || 4);
      const treatment = (document.getElementById("rkTreat") || {}).value || "Mitigate";
      uState.risks.unshift({ id: `R-0${uState.risks.length + 1}`, asset: asset.trim(), threat: threat.trim(), like, imp, treatment, control: "NCA ECC / NIST CSF 2.0" });
      saveState();
      renderUniversityView();
      toast(T("✅ تمت إضافة الخطر إلى سجل المخاطر!", "✅ Risk added to register!"), "ok");
    },
    delRisk(idx) {
      uState.risks.splice(idx, 1);
      saveState();
      renderUniversityView();
    },
    exportGrcReport() {
      const d = data();
      const lines = [
        "# Enterprise GRC Compliance Gap Assessment & Risk Register",
        `Generated: ${new Date().toISOString().slice(0, 10)}`,
        "Frameworks: Saudi NCA ECC-2:2024 • NIST CSF 2.0 • ISO/IEC 27001:2022",
        "",
        "## 1. Compliance Gap Assessment",
        "| NCA ECC | NIST / ISO | Control | Status | Audit Note |",
        "|---|---|---|---|---|",
        ...(d.GRC_AUDIT_CONTROLS || []).map((c) => {
          const st = uState.grcAudit[c.id] || { status: "non", note: "" };
          return `| ${c.nca} | ${c.nist} / ${c.iso} | ${c.titleEn} | ${st.status.toUpperCase()} | ${st.note || "—"} |`;
        }),
        "",
        "## 2. Enterprise Risk Register",
        "| ID | Asset | Threat | Score (L×I) | Treatment | Control |",
        "|---|---|---|---|---|---|",
        ...(uState.risks || []).map((r) => `| ${r.id} | ${r.asset} | ${r.threat} | ${r.like * r.imp}/25 | ${r.treatment} | ${r.control || ""} |`)
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `GRC-Audit-Risk-Register-${new Date().toISOString().slice(0, 10)}.md`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(T("⬇️ تم تصدير تقرير GRC وسجل المخاطر الجاهز لمقابلات العمل!", "⬇️ Exported GRC Audit & Risk Register!"), "ok");
    },
    exportTranscript() {
      const d = data();
      const gpa = computeTermGpa();
      const w = window.open("", "_blank");
      if (!w) return toast("Allow popups to print transcript", "warn");
      w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>Academic Transcript — Sec+ & GRC</title><style>body{font-family:Georgia,sans-serif;padding:32px;color:#14213d}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #cbd5e1;padding:10px;text-align:right}th{background:#0f4c3a;color:#fff}</style></head><body><h1>🏛️ السجل الأكاديمي الرسمي — المسار العالمي (Sec+ & GRC)</h1><p>الفصل الدراسي الأول • 18 ساعة معتمدة • المعدل التراكمي: <strong>${gpa.gpa5} / 5.0</strong> (<strong>${gpa.gpa4} / 4.0</strong>)</p><table><thead><tr><th>الرمز</th><th>المادة</th><th>المنهج المرجعي</th><th>الساعات</th><th>الدرجة</th><th>التقدير</th></tr></thead><tbody>${(d.COURSES || []).map((c) => { const r = computeCourseTotal(c.code); return `<tr><td>${c.code}</td><td>${c.titleAr}</td><td>${c.institution}</td><td>${c.credits}</td><td>${r ? r.total : "—"}</td><td>${r ? r.letter : "—"}</td></tr>`; }).join("")}</tbody></table></body></html>`);
      w.document.close();
      w.print();
    }
  };

  window.QU = QU;
})();
