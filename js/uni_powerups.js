/* Quinque Global University — Energy/Electricity IT+OT GRC Power-Ups (#U1-#U10) & Class of 2027 Countdown (window.QUP, v28) */
(function () {
  "use strict";

  const KEY = "quinque_uni_powerups_v28";
  let bridge = null;
  let uniLabSub = "pbq"; // pbq | viva | srs | labs
  let careerSub = "templates"; // templates | mapper | audit | interview | tabletop
  let vivaIdx = 0;
  let vivaShown = false;
  let srsIdx = 0;
  let srsFlipped = false;
  let activeTplKey = "soa";
  let activeMapKey = "dmz";
  let auditChoice = {};
  let intOpen = {};
  let ttChoice = {};
  let pbqStatus = {};

  function pData() { return (window.QUINQUE_UNI_DATA && window.QUINQUE_UNI_DATA.POWERUPS_DATA) || {}; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }

  function defaultState() {
    return {
      milestones: {}, // { m1: true }
      srsSchedule: {}, // { s1: "الأربعاء القادم" }
      labChecks: {}, // { "SEC-301_0": true }
      orgName: "شركة الطاقة والكهرباء (CNI)",
      cvDept: "إدارة تقنية المعلومات / العمليات"
    };
  }

  let pState = (() => {
    try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
    catch (e) { return defaultState(); }
  })();

  function save() { try { localStorage.setItem(KEY, JSON.stringify(pState)); } catch (e) {} }

  function daysUntilGraduation() {
    const target = new Date((pData().GRADUATION_DATE || "2027-12-31") + "T23:59:59");
    const diff = Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }

  function rerender() {
    if (window.QU && typeof window.QU.renderUniversityView === "function") window.QU.renderUniversityView();
  }

  // ===================== TAB A: CLASS OF DEC 2027 COUNTDOWN + #U10 INTERNAL TRANSFER =====================
  function renderRoadmap2027Tab(host) {
    const pd = pData();
    const daysLeft = daysUntilGraduation();
    const quarters = pd.COUNTDOWN_2027 || [];
    const allTasks = quarters.flatMap((q) => q.tasks || []);
    const doneTasks = allTasks.filter((t) => pState.milestones[t.id]).length;
    const pct = allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0;

    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:14px;border-inline-start:5px solid #c99a45;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge level">🎓 ${T("عدّاد التخرج الرسمي — دفعة نهاية 2027 (علوم حاسب + IT/OT GRC & Security+)", "Official Graduation Countdown — Class of Dec 2027 (CS + IT/OT GRC & Security+)")}</span>
            <h3 style="margin:8px 0 4px;">⚡ ${T(`متبقّي ${daysLeft} يوماً على تخرجك (نهاية 2027) — إنجازك الحالي: ${pct}%`, `${daysLeft} Days Until Graduation (Dec 2027) — Progress: ${pct}%`)}</h3>
            <p class="subtitle">${T("مسار مخصّص لقطاع الطاقة والكهرباء (CNI): يجمع الفصلين (36 ساعة) + شهادة Security+ SY0-701 + مشروع تخرجك (Compliance-as-Code IT/OT GRC Engine) + الانتقال الداخلي!", "Tailored for Energy/Electricity (CNI): 2 Terms (36 Credits) + Security+ SY0-701 + CS Graduation Capstone + 90-Day Internal Transfer!")}</p>
          </div>
          <div style="text-align:center;min-width:120px;background:rgba(15,76,58,0.08);padding:10px 14px;border-radius:12px;">
            <div style="font-size:1.65rem;font-weight:900;color:#0f4c3a;">${daysLeft}</div>
            <div style="font-size:0.74rem;font-weight:800;color:var(--muted);">${T("يوماً حتى التخرج", "days left")}</div>
          </div>
        </div>
      </div>

      <!-- 4 Quarters Interactive Checklist -->
      <div class="uni-sy0-grid" style="margin-bottom:16px;">
        ${quarters.map((q) => {
          const qDone = (q.tasks || []).filter((t) => pState.milestones[t.id]).length;
          return `
            <div class="pro-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="bt-badge level">${esc(q.tag)}</span>
                <strong style="font-size:0.78rem;color:#0f766e;">${qDone}/${(q.tasks || []).length}</strong>
              </div>
              <h4 style="margin:8px 0;">${esc(isAr() ? q.arTitle : q.enTitle)}</h4>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${(q.tasks || []).map((tk) => {
                  const chk = Boolean(pState.milestones[tk.id]);
                  return `<label class="uni-chk-row ${chk ? "done" : ""}"><input type="checkbox" ${chk ? "checked" : ""} onchange="QUP.toggleMilestone('${tk.id}')" /><span>${esc(tk.text)}</span></label>`;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- #U10 READY-TO-COPY INTERNAL TRANSFER SCRIPTS (ENERGY/ELECTRICITY) -->
      <div class="pro-card" style="margin-bottom:14px;">
        <h3>📩 #U10 ${T("رسائل الانتقال الداخلي الجاهزة للنسخ (Teams / Email لمدير الأمن السيبراني في شركة الطاقة والكهرباء)", "Ready-to-Send Internal Transfer Scripts (Teams / Email)")}</h3>
        <div class="uni-exams-grid">
          ${(pd.TRANSFER_SCRIPTS || []).map((sc) => `
            <div class="prov-item">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                <strong style="font-size:0.84rem;">${esc(sc.titleAr)}</strong>
                <button type="button" class="mini navy" onclick="QUP.copyScript('${sc.id}')">📋 ${T("نسخ", "Copy")}</button>
              </div>
              <pre class="uni-pre-box">${esc(sc.body)}</pre>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- ATS INTERNAL CV BULLET GENERATOR -->
      <div class="pro-card">
        <h3>📄 ${T("مولّد نقاط السيرة الذاتية الداخلية (ATS CV Bullets — لخريج CS + IT/OT GRC)", "Internal ATS CV Bullet Generator (CS + IT/OT GRC Energy)")}</h3>
        <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">
          <input class="input-field" style="flex:1;min-width:200px;" value="${esc(pState.cvDept)}" oninput="QUP.setCvDept(this.value)" placeholder="${T("إدارتك الحالية بالشركة...", "Current department...")}" />
          <button type="button" class="navy mini" onclick="QUP.copyCvBullets()">📋 ${T("نسخ نقاط السيرة الذاتية", "Copy ATS CV Bullets")}</button>
        </div>
        <pre id="qupCvBox" class="uni-pre-box ltr-text">${esc(buildCvBullets())}</pre>
      </div>
    `;
  }

  function buildCvBullets() {
    const masteredTools = (window.QET && window.QET.getMasteredNames) ? window.QET.getMasteredNames() : [];
    const stackLine = masteredTools.length
      ? masteredTools.join(", ")
      : "SAP (S/4HANA/IS-U), SAP Fiori, SAP C4C, Verint, Cisco (ISE/Firepower/IE), IFS (EAM), FFMS, UDS";
    return `• Computer Science Candidate (Class of Dec 2027) & Internal Employee (${pState.cvDept}) specializing in Energy/Critical Infrastructure IT & OT Cybersecurity Governance, Risk & Compliance (GRC).
• Certified / Prepared in CompTIA Security+ (SY0-701), aligned with Saudi NCA ECC-2:2024, NCA CSCC-1:2019, NCA OTCC-1:2022, NCA CCC, HCIS directives, SDAIA PDPL, NIST CSF 2.0, NIST SP 800-82r3, and ISO/IEC 27001:2022.
• Hands-on GRC, Access Control (SoD/PAM) & Compliance Auditing across live utility enterprise stack: ${stackLine}.
• Engineered a Compliance-as-Code IT/OT GRC Capstone Platform (Python/Web) automating multi-framework control mapping (Test Once, Comply Many), Likelihood×Impact Risk Registers, and Executive Board Dashboards.
• Built hands-on Enterprise GRC Deliverables: NCA ECC/OTCC Gap Assessment, ISO 27001 Statement of Applicability (SoA), Purdue Model Level 3.5 IT/OT DMZ Controls, OEM Vendor TPRM Assessments, and POA&M tracking.`;
  }

  // ===================== TAB B: ACADEMIC POWER-UPS (#U1 PBQs, #U2 VIVA, #U3 SRS, #U4 GRADED LABS) =====================
  function renderUniLabsTab(host) {
    const pd = pData();
    const subs = [
      { id: "pbq", ar: "⚡ #U1 محاكي PBQs (SY0-701 & OT)", en: "⚡ #U1 SY0-701 & OT PBQs" },
      { id: "viva", ar: "🎓 #U2 ساعات المكتب والاختبار الشفهي", en: "🎓 #U2 Cambridge/MIT Viva" },
      { id: "srs", ar: "🧠 #U3 بطاقات Uni SRS (الأربعاء/الخميس)", en: "🧠 #U3 Uni SRS Deck" },
      { id: "labs", ar: "🔬 #U4 الواجبات المقيّمة (ترفع المعدل /20)", en: "🔬 #U4 Graded Labs (/20 GPA)" }
    ];
    host.innerHTML = `
      <div class="qx-tabs-bar" style="margin-bottom:12px;">
        ${subs.map((s) => `<button type="button" class="mini ${uniLabSub === s.id ? "navy" : ""}" onclick="QUP.setUniLabSub('${s.id}')">${isAr() ? s.ar : s.en}</button>`).join("")}
      </div>
      <div id="qupUniLabBody"></div>
    `;
    const body = document.getElementById("qupUniLabBody");
    if (uniLabSub === "pbq") {
      body.innerHTML = (pd.PBQS || []).map((q) => {
        const st = pbqStatus[q.id];
        return `
          <div class="pro-card" style="margin-bottom:12px;">
            <span class="bt-badge level">${esc(q.badge)}</span>
            <h3 style="margin:6px 0;">${esc(q.titleAr)}</h3>
            <pre class="uni-code-dark ltr-text">${esc(q.log)}</pre>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
              ${q.fields.map((f) => `
                <label style="font-size:0.78rem;font-weight:800;">${esc(f.label)}:
                  <select id="pbq_${q.id}_${f.id}" class="filter-select">
                    ${f.opts.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}
                  </select>
                </label>
              `).join("")}
              <button type="button" class="navy mini" onclick="QUP.checkPbq('${q.id}')">✅ ${T("تحقق من الحل", "Grade PBQ")}</button>
            </div>
            ${st ? `<div class="uni-why-box" style="border-color:${st.ok ? "#15803d" : "#dc2626"};background:${st.ok ? "rgba(21,128,61,0.1)" : "rgba(220,38,38,0.1)"};">${esc(st.msg)}</div>` : ""}
          </div>
        `;
      }).join("");
    } else if (uniLabSub === "viva") {
      const vivas = pd.VIVAS || [];
      const cur = vivas[vivaIdx] || vivas[0];
      body.innerHTML = `
        <div class="pro-card">
          <h3>🎓 #U2 ${T("ساعات المكتب والاختبار الشفهي الجامعي (Cambridge / MIT / NCA OTCC)", "Professor Office Hours & Oral Viva Examination")}</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">
            ${vivas.map((v, i) => `<button type="button" class="mini ${vivaIdx === i ? "navy" : ""}" onclick="QUP.setViva(${i})">${esc(v.prof)}</button>`).join("")}
          </div>
          <div class="uni-why-box" style="font-size:0.95rem;font-weight:800;">${esc(cur.prof)}:<br/>«${esc(cur.q)}»</div>
          <div style="margin-top:10px;">
            <button type="button" class="navy mini" onclick="QUP.toggleVivaRubric()">💡 ${vivaShown ? T("إخفاء معيار الإجابة", "Hide A+ Rubric") : T("اكشف معيار إجابة A+ الكاملة", "Reveal A+ Viva Rubric")}</button>
          </div>
          ${vivaShown ? `<div class="uni-zobda-box" style="margin-top:10px;">${esc(cur.rubric)}</div>` : ""}
        </div>
      `;
    } else if (uniLabSub === "srs") {
      const deck = pd.SRS_DECK || [];
      const card = deck[srsIdx] || deck[0];
      const sched = pState.srsSchedule[card.id] || T("لم تُراجع بعد", "Not reviewed yet");
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <h3 style="margin:0;">🧠 #U3 ${T("بطاقات المراجعة المتباعدة الجامعية (مخصّصة ليومي الأربعاء والخميس)", "University SRS Deck (Wed/Thu Review)")}</h3>
            <span class="bt-badge level">${srsIdx + 1} / ${deck.length} • ${esc(sched)}</span>
          </div>
          <div class="uni-srs-card" onclick="QUP.flipSrs()">
            <div style="font-size:0.78rem;color:#fde8b2;font-weight:800;">${esc(card.course)}</div>
            <div style="font-size:1.12rem;font-weight:900;margin:10px 0;">${esc(card.front)}</div>
            ${srsFlipped ? `<div class="uni-srs-back">${esc(card.back)}</div>` : `<div style="font-size:0.8rem;color:#c9e8d9;">👆 ${T("اضغط البطاقة لقلبها ورؤية الإجابة الدقيقة", "Click card to reveal answer")}</div>`}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="mini" onclick="QUP.rateSrs('${card.id}', '🔴 تكرر يوم الأربعاء')">🔴 ${T("نسيتها (الأربعاء)", "Again (Wed)")}</button>
            <button type="button" class="mini" onclick="QUP.rateSrs('${card.id}', '🟡 تكرر يوم الخميس')">🟡 ${T("صعبة (الخميس)", "Hard (Thu)")}</button>
            <button type="button" class="mini navy" onclick="QUP.rateSrs('${card.id}', '🟢 محفوظة للميدتيرم (14 يوم)')">🟢 ${T("أتقنتها (للميدتيرم)", "Mastered (14d)")}</button>
            <button type="button" class="mini" onclick="QUP.stepSrs(1)">${T("البطاقة التالية ›", "Next Card ›")}</button>
          </div>
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="pro-card" style="margin-bottom:12px;">
          <p class="subtitle" style="margin:0;">🔬 ${T("كل معيار تفعّله في المختبر العملي يحسب تلقائياً (+5 درجات) ويرسل درجتك فوراً لخانة «أعمال السنة /20» في السجل الأكاديمي وحاسبة المعدل GPA!", "Every completed lab rubric criterion (+5 pts) automatically syncs your /20 Lab score straight into your official GPA Gradebook!")}</p>
        </div>
        <div class="uni-sy0-grid">
          ${(pd.GRADED_LABS || []).map((lab) => {
            let pts = 0;
            lab.items.forEach((_, idx) => { if (pState.labChecks[`${lab.code}_${idx}`]) pts += 5; });
            return `
              <div class="pro-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong>${esc(lab.titleAr)}</strong>
                  <span class="bt-badge level">${pts} / 20</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;">
                  ${lab.items.map((it, idx) => {
                    const k = `${lab.code}_${idx}`;
                    const chk = Boolean(pState.labChecks[k]);
                    return `<label class="uni-chk-row ${chk ? "done" : ""}"><input type="checkbox" ${chk ? "checked" : ""} onchange="QUP.toggleLab('${lab.code}', ${idx})" /><span>${esc(it)}</span></label>`;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }
  }

  // ===================== TAB C: CAREER & ENERGY GRC ARSENAL (#U5-#U9) =====================
  function renderCareerHubTab(host) {
    const pd = pData();
    const subs = [
      { id: "templates", ar: "📄 #U5 وثائق الشركات الـ 5", en: "📄 #U5 5 GRC Templates" },
      { id: "mapper", ar: "🧭 #U6 رادار 7 أطر (OTCC/HCIS)", en: "🧭 #U6 7-Framework Mapper" },
      { id: "audit", ar: "🕵️ #U7 لجنة التدقيق الخارجي", en: "🕵️ #U7 Live Audit Defense" },
      { id: "interview", ar: "🎤 #U8 مقابلة الـ CISO للطاقة", en: "🎤 #U8 Energy CISO Interview" },
      { id: "tabletop", ar: "🚨 #U9 حوادث المحطات و PDPL", en: "🚨 #U9 Crisis Tabletop" }
    ];
    host.innerHTML = `
      <div class="qx-tabs-bar" style="margin-bottom:12px;">
        ${subs.map((s) => `<button type="button" class="mini ${careerSub === s.id ? "navy" : ""}" onclick="QUP.setCareerSub('${s.id}')">${isAr() ? s.ar : s.en}</button>`).join("")}
      </div>
      <div id="qupCareerBody"></div>
    `;
    const body = document.getElementById("qupCareerBody");

    if (careerSub === "templates") {
      const tpls = pd.TEMPLATES_5 || {};
      const cur = tpls[activeTplKey] || Object.values(tpls)[0];
      const txt = cur ? cur.build(pState.orgName || "Energy Co.") : "";
      body.innerHTML = `
        <div class="pro-card">
          <h3>📄 #U5 ${T("استوديو وثائق الشركات الحقيقية لقطاع الطاقة والكهرباء (جاهزة للتسليم والمقابلات)", "Enterprise Energy IT/OT GRC Document Templates Studio")}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
            <input class="input-field" style="flex:1;min-width:200px;" value="${esc(pState.orgName)}" oninput="QUP.setOrgName(this.value)" placeholder="${T("اسم الجهة/الشركة الافتراضية...", "Organization name...")}" />
            <button type="button" class="mini navy" onclick="QUP.copyTemplate()">📋 ${T("نسخ الوثيقة", "Copy")}</button>
            <button type="button" class="mini" onclick="QUP.downloadTemplate()">⬇️ ${T("تحميل .md", "Download .md")}</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            ${Object.entries(tpls).map(([k, v]) => `<button type="button" class="mini ${activeTplKey === k ? "navy" : ""}" onclick="QUP.setTpl('${k}')">${esc(v.nameAr)}</button>`).join("")}
          </div>
          <pre id="qupTplPre" class="uni-pre-box ltr-text">${esc(txt)}</pre>
        </div>
      `;
    } else if (careerSub === "mapper") {
      const maps = pd.FRAMEWORK_MAP || {};
      const cur = maps[activeMapKey] || Object.values(maps)[0];
      body.innerHTML = `
        <div class="pro-card">
          <h3>🧭 #U6 ${T("رادار الربط بين 7 أطر عالمية وسعودية (Test Once, Comply Many — شامل NCA OTCC & HCIS!)", "7-Framework Cross-Mapper (NCA ECC/OTCC/CSCC + HCIS + NIST + ISO/IEC 62443 + SY0-701)")}</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">
            ${Object.entries(maps).map(([k, v]) => `<button type="button" class="mini ${activeMapKey === k ? "navy" : ""}" onclick="QUP.setMap('${k}')">${esc(v.labelAr)}</button>`).join("")}
          </div>
          <div class="uni-exams-grid">
            ${(cur.rows || []).map((r) => `<div class="prov-item"><strong style="color:#0f4c3a;">${esc(r[0])}</strong><div style="margin-top:4px;font-size:0.84rem;">${esc(r[1])}</div></div>`).join("")}
          </div>
        </div>
      `;
    } else if (careerSub === "audit") {
      body.innerHTML = (pd.AUDIT_DEFENSE || []).map((ad) => {
        const picked = auditChoice[ad.id];
        return `
          <div class="pro-card" style="margin-bottom:12px;">
            <h4 style="margin:0 0 6px;">${esc(ad.titleAr)}</h4>
            <div class="uni-why-box" style="border-color:#d97706;background:#fffbeb;color:#78350f;">${esc(ad.auditor)}</div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;">
              ${ad.opts.map((o, idx) => `<button type="button" class="mini" style="text-align:start;padding:9px 12px;" onclick="QUP.pickAudit('${ad.id}', ${idx})">${esc(o.txt)}</button>`).join("")}
            </div>
            ${picked ? `<div class="uni-why-box" style="margin-top:10px;border-color:${picked.k === "ok" ? "#15803d" : picked.k === "mid" ? "#d97706" : "#dc2626"};">${esc(picked.verdict)}</div>` : ""}
          </div>
        `;
      }).join("");
    } else if (careerSub === "interview") {
      body.innerHTML = (pd.CISO_INTERVIEWS || []).map((it, idx) => `
        <div class="pro-card" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong style="font-size:0.92rem;">🎤 ${esc(it.q)}</strong>
            <button type="button" class="mini navy" onclick="QUP.toggleInt(${idx})">${intOpen[idx] ? T("إخفاء الإجابة", "Hide") : T("🏆 الإجابة النموذجية", "🏆 Model Answer")}</button>
          </div>
          ${intOpen[idx] ? `<div class="uni-zobda-box" style="margin-top:10px;">${esc(it.a)}</div>` : ""}
        </div>
      `).join("");
    } else {
      body.innerHTML = (pd.TABLETOP_DRILLS || []).map((tt) => {
        const picked = ttChoice[tt.id];
        return `
          <div class="pro-card" style="margin-bottom:12px;">
            <h4 style="margin:0 0 6px;">${esc(tt.titleAr)}</h4>
            <p class="subtitle" style="margin:0 0 10px;">${esc(tt.brief)}</p>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${tt.choices.map((c, idx) => `<button type="button" class="mini" style="text-align:start;padding:10px 12px;" onclick="QUP.pickTabletop('${tt.id}', ${idx})">${esc(c.txt)}</button>`).join("")}
            </div>
            ${picked ? `<div class="uni-why-box" style="margin-top:10px;border-color:${picked.k === "ok" ? "#15803d" : "#dc2626"};">${esc(picked.res)}</div>` : ""}
          </div>
        `;
      }).join("");
    }
  }

  const QUP = {
    init(b) { bridge = b; },
    daysUntilGraduation,
    renderRoadmap2027Tab,
    renderUniLabsTab,
    renderCareerHubTab,
    toggleMilestone(id) { pState.milestones[id] = !pState.milestones[id]; save(); rerender(); },
    setUniLabSub(s) { uniLabSub = s; rerender(); },
    setCareerSub(s) { careerSub = s; rerender(); },
    checkPbq(id) {
      const q = (pData().PBQS || []).find((x) => x.id === id);
      if (!q) return;
      const ok = q.fields.every((f) => {
        const el = document.getElementById(`pbq_${id}_${f.id}`);
        return el && el.value === f.ans;
      });
      pbqStatus[id] = { ok, msg: ok ? q.explain : "❌ راجع السجل بعناية وأعد ضبط الحقول وفق السياسة الأمنية وضوابط SY0-701 / NCA OTCC!" };
      rerender();
    },
    setViva(i) { vivaIdx = i; vivaShown = false; rerender(); },
    toggleVivaRubric() { vivaShown = !vivaShown; rerender(); },
    flipSrs() { srsFlipped = !srsFlipped; rerender(); },
    rateSrs(id, lbl) {
      pState.srsSchedule[id] = lbl;
      save();
      srsFlipped = false;
      const len = (pData().SRS_DECK || []).length || 1;
      srsIdx = (srsIdx + 1) % len;
      toast(`📅 ${lbl}`, "ok");
      rerender();
    },
    stepSrs(d) {
      const len = (pData().SRS_DECK || []).length || 1;
      srsIdx = (srsIdx + d + len) % len;
      srsFlipped = false;
      rerender();
    },
    toggleLab(code, idx) {
      const k = `${code}_${idx}`;
      pState.labChecks[k] = !pState.labChecks[k];
      save();
      const lab = (pData().GRADED_LABS || []).find((l) => l.code === code);
      let pts = 0;
      if (lab) lab.items.forEach((_, i) => { if (pState.labChecks[`${code}_${i}`]) pts += 5; });
      if (window.QU && typeof window.QU.syncLabGrade === "function") window.QU.syncLabGrade(code, pts);
      toast(`🔬 ${code}: ${pts}/20 ${T("تم تحديث درجة أعمال السنة في GPA!", "synced to GPA!")}`, "ok");
      rerender();
    },
    setOrgName(v) { pState.orgName = v; save(); const el = document.getElementById("qupTplPre"); const cur = (pData().TEMPLATES_5 || {})[activeTplKey]; if (el && cur) el.textContent = cur.build(v || "Energy Co."); },
    setTpl(k) { activeTplKey = k; rerender(); },
    copyTemplate() {
      const cur = (pData().TEMPLATES_5 || {})[activeTplKey];
      if (!cur) return;
      navigator.clipboard.writeText(cur.build(pState.orgName || "Energy Co.")).then(() => toast("✅ تم نسخ الوثيقة الجاهزة!", "ok"));
    },
    downloadTemplate() {
      const cur = (pData().TEMPLATES_5 || {})[activeTplKey];
      if (!cur) return;
      const blob = new Blob([cur.build(pState.orgName || "Energy Co.")], { type: "text/markdown;charset=utf-8" });
      const u = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = u; a.download = `Energy-GRC-${activeTplKey}.md`; a.click();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
      toast("⬇️ تم تحميل الوثيقة!", "ok");
    },
    setMap(k) { activeMapKey = k; rerender(); },
    pickAudit(id, idx) {
      const ad = (pData().AUDIT_DEFENSE || []).find((x) => x.id === id);
      if (ad && ad.opts[idx]) auditChoice[id] = ad.opts[idx];
      rerender();
    },
    toggleInt(idx) { intOpen[idx] = !intOpen[idx]; rerender(); },
    pickTabletop(id, idx) {
      const tt = (pData().TABLETOP_DRILLS || []).find((x) => x.id === id);
      if (tt && tt.choices[idx]) ttChoice[id] = tt.choices[idx];
      rerender();
    },
    copyScript(id) {
      const sc = (pData().TRANSFER_SCRIPTS || []).find((x) => x.id === id);
      if (!sc) return;
      navigator.clipboard.writeText(sc.body).then(() => toast("✅ تم نسخ الرسالة الجاهزة للإرسال في Teams/Email!", "ok"));
    },
    setCvDept(v) { pState.cvDept = v; save(); const el = document.getElementById("qupCvBox"); if (el) el.textContent = buildCvBullets(); },
    copyCvBullets() {
      navigator.clipboard.writeText(buildCvBullets()).then(() => toast("✅ تم نسخ نقاط السيرة الذاتية ATS!", "ok"));
    }
  };

  window.QUP = QUP;
})();
