/* Quinque Global University — Energy Tech Stack & Enterprise Systems Lab (window.QET, v29)
 * Covers: VERINT, SAP, CISCO, IFS, FFMS, FIORI, C4C + RSA Archer, Claroty, Splunk, CyberArk, Tenable
 */
(function () {
  "use strict";

  const KEY = "quinque_energy_tools_v29";
  let bridge = null;
  let subTab = "your7"; // your7 | sectools | sim_audit | sim_siem | sim_archer
  let activeSysId = "sap";
  let auditFlags = {};
  let siemResults = {};
  let archerSys = "VERINT";
  let archerSev = "High";
  let archerGap = "عدم تفعيل الحذف التلقائي للتسجيلات الصوتية بعد انتهاء مدة الاحتفاظ (PDPL) وغياب تنبيه التحميل الجماعي في SIEM.";
  let archerOwner = "مدير أنظمة مركز الاتصال و GRC";

  function d() { return window.QUINQUE_ENERGY_TOOLS || { YOUR_7_SYSTEMS: [], SECURITY_TOOLS_6: [], ACCESS_AUDIT_ROWS: [], SIEM_SCENARIOS: [] }; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }

  let eState = (() => {
    try { return Object.assign({ mastered: {} }, JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
    catch (e) { return { mastered: {} }; }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(eState)); } catch (e) {} }
  function rerender() { if (window.QU && window.QU.renderUniversityView) window.QU.renderUniversityView(); }

  function getMasteredNames() {
    const names = [];
    (d().YOUR_7_SYSTEMS || []).forEach((s) => { if (eState.mastered[s.id]) names.push(s.name.split(" ")[0] === "SAP" ? s.name.split("(")[0].trim() : s.name.split(" ")[0]); });
    (d().SECURITY_TOOLS_6 || []).forEach((t) => { if (eState.mastered[t.id]) names.push(t.tools.split("•")[0].trim()); });
    return names;
  }

  function renderEnergyToolsTab(host) {
    const data = d();
    const totalItems = (data.YOUR_7_SYSTEMS || []).length + (data.SECURITY_TOOLS_6 || []).length;
    const masteredCount = Object.values(eState.mastered || {}).filter(Boolean).length;

    const subs = [
      { id: "your7", ar: "⚡ منظومتك الـ 8 (SAP/FIORI/C4C/VERINT/CISCO/IFS/FFMS/UDS)", en: "⚡ Your 8 Enterprise Systems (+ UDS)" },
      { id: "sectools", ar: "🛡️ أدوات الأمن و GRC للطاقة (Archer/Claroty/Splunk/CyberArk)", en: "🛡️ Energy Cyber & GRC Stack" },
      { id: "sim_audit", ar: "🔍 محاكي تدقيق SAP SoD / C4C / IFS / UDS", en: "🔍 SAP SoD, C4C & UDS Audit Lab" },
      { id: "sim_siem", ar: "📊 محاكي Splunk/KQL على VERINT/CISCO/FFMS", en: "📊 Splunk/KQL Lab (VERINT/CISCO/FFMS)" },
      { id: "sim_archer", ar: "🎫 محاكي تذاكر RSA Archer / ServiceNow POA&M", en: "🎫 Archer / ServiceNow Ticket Sim" }
    ];

    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:12px;border-inline-start:5px solid #0f4c3a;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge level">🧰 ${T("معمل برامج قطاع الطاقة ومنظومتك الفعلية (8 أنظمة حية)", "Energy Enterprise Software & Live Systems Lab (8 Systems)")}</span>
            <h3 style="margin:6px 0 3px;">VERINT • SAP • FIORI • C4C • CISCO • IFS • FFMS • UDS + Energy GRC/OT Tools</h3>
            <p class="subtitle" style="margin:0;">${T("ادرس كيف تدقّق وتحمي الأنظمة الـ 8 التي تعمل عليها شركتك فعلياً وفق Security+ و NCA (ECC/CSCC/OTCC/CCC) و PDPL و HCIS — كل نظام تتقنه ينضاف تلقائياً في سيرتك الذاتية ATS!", "Master how to audit & secure your company's exact 8 live enterprise systems under Security+, NCA (ECC/CSCC/OTCC/CCC), PDPL & HCIS!")}</p>
          </div>
          <span class="bt-badge level">${T("أتقنت:", "Mastered:")} <strong>${masteredCount} / ${totalItems}</strong></span>
        </div>
      </div>

      <div class="qx-tabs-bar" style="margin-bottom:12px;">
        ${subs.map((s) => `<button type="button" class="mini ${subTab === s.id ? "navy" : ""}" onclick="QET.setSub('${s.id}')">${isAr() ? s.ar : s.en}</button>`).join("")}
      </div>

      <div id="qetBodyHost"></div>
    `;

    const body = document.getElementById("qetBodyHost");
    if (subTab === "your7") renderYour7(body);
    else if (subTab === "sectools") renderSecTools(body);
    else if (subTab === "sim_audit") renderAccessAuditSim(body);
    else if (subTab === "sim_siem") renderSiemSim(body);
    else renderArcherSim(body);
  }

  function renderYour7(host) {
    const list = d().YOUR_7_SYSTEMS || [];
    const cur = list.find((s) => s.id === activeSysId) || list[0];
    const done = Boolean(eState.mastered[cur.id]);

    host.innerHTML = `
      <div class="uni-course-pills">
        ${list.map((s) => `
          <button type="button" class="mini ${s.id === cur.id ? "navy" : ""}" onclick="QET.selectSys('${s.id}')">
            ${s.icon} ${esc(s.name.split("(")[0].trim())} ${eState.mastered[s.id] ? "✅" : ""}
          </button>
        `).join("")}
      </div>

      <div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge level">${esc(cur.classification)}</span>
            <h3 style="margin:8px 0 4px;font-size:1.2rem;">${cur.icon} ${esc(cur.name)}</h3>
            <p class="subtitle" style="margin:0;">${esc(isAr() ? cur.roleAr : cur.roleEn)}</p>
          </div>
          <button type="button" class="mini ${done ? "navy" : ""}" onclick="QET.toggleMaster('${cur.id}')">${done ? T("✅ أتقنت تدقيق هذا النظام (مضاف للـ CV)", "✅ Mastered (Added to CV)") : T("⬜ تحديد كمتقَن وإضافته للـ CV", "⬜ Mark Mastered")}</button>
        </div>

        <div class="uni-zobda-box" style="margin-top:12px;">
          <div class="uni-zobda-head">🚨 ${T("أخطر 4 مخاطر وملاحظات تدقيق يبحث عنها مدقق GRC في هذا النظام:", "Top 4 Real GRC & Security+ Audit Risks in This System:")}</div>
          <ul class="uni-zobda-ul">
            ${(cur.risks || []).map((r) => `<li>${esc(r)}</li>`).join("")}
          </ul>
        </div>

        <div class="uni-exams-grid" style="margin-top:12px;">
          <div class="prov-item">
            <strong style="color:#0f4c3a;">🧭 ${T("الضوابط التنظيمية المرتبطة به:", "Mapped Regulatory Controls:")}</strong>
            <div style="margin-top:5px;font-size:0.83rem;">${esc(cur.controls)}</div>
          </div>
          <div class="prov-item">
            <strong style="color:#0f4c3a;">📎 ${T("الأدلة (Evidence) التي تطلبها كمدقق GRC:", "Audit Evidence to Request:")}</strong>
            <div style="margin-top:5px;font-size:0.83rem;">${esc(cur.evidence)}</div>
          </div>
        </div>

        <div class="uni-why-box" style="margin-top:12px;">
          <strong>🎤 ${T("الجملة الذهبية التي تقولها في مقابلة عملك عن هذا النظام:", "Golden Interview Talking Point:")}</strong>
          <div style="margin-top:4px;">${esc(cur.interviewLine)}</div>
        </div>
      </div>
    `;
  }

  function renderSecTools(host) {
    const list = d().SECURITY_TOOLS_6 || [];
    host.innerHTML = `
      <div class="uni-sy0-grid">
        ${list.map((t) => {
          const done = Boolean(eState.mastered[t.id]);
          return `
            <div class="pro-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="bt-badge level">${esc(t.catAr)}</span>
                <button type="button" class="mini ${done ? "navy" : ""}" onclick="QET.toggleMaster('${t.id}')">${done ? "✅ متقَن" : "⬜ إتقان"}</button>
              </div>
              <h4 style="margin:8px 0 4px;" class="ltr-text">${esc(t.tools)}</h4>
              <div style="font-size:0.78rem;color:#0f766e;font-weight:800;margin-bottom:6px;">🧭 ${esc(t.maps)}</div>
              <p class="subtitle" style="margin:0 0 10px;">🎓 <strong>${T("كيف تتدرب مجاناً:", "Free Hands-On Path:")}</strong> ${esc(t.freePath)}</p>
              <a href="${esc(t.url)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="mini navy">🌐 ${T("افتح بوابة التدريب/الأداة المجانية", "Open Official Free Portal")} ↗</button></a>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderAccessAuditSim(host) {
    const rows = d().ACCESS_AUDIT_ROWS || [];
    host.innerHTML = `
      <div class="pro-card">
        <h3>🔍 ${T("محاكي مراجعة الصلاحيات الفعلي: اكشف مخالفات SAP SoD و FIORI و C4C و IFS و FFMS!", "Live Access Review Lab: Flag Violations across SAP SoD, FIORI, C4C, IFS & FFMS")}</h3>
        <p class="subtitle">${T("أمامك 4 سجلات حقيقية من أنظمة شركتك؛ بصفتك محلل GRC، حدد أيها «مخالفة تدقيق» وأيها «سليم وممتثل»:", "Review these 4 live enterprise records — mark each as Audit Violation or Compliant:")}</p>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
          ${rows.map((r) => {
            const pick = auditFlags[r.id];
            const ok = pick && ((pick === "viol" && r.violation) || (pick === "ok" && !r.violation));
            return `
              <div class="prov-item">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>[${esc(r.sys)}] ${esc(r.user)}</strong>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="mini ${pick === "viol" ? "navy" : ""}" onclick="QET.flagAudit('${r.id}','viol')">🚨 ${T("تسجيل مخالفة تدقيق", "Flag Violation")}</button>
                    <button type="button" class="mini ${pick === "ok" ? "navy" : ""}" onclick="QET.flagAudit('${r.id}','ok')">✅ ${T("سليم وممتثل", "Compliant")}</button>
                  </div>
                </div>
                <div class="ltr-text" style="font-size:0.8rem;color:var(--muted);margin:6px 0;">${esc(r.perms)}</div>
                ${pick ? `<div class="uni-why-box" style="margin-top:6px;border-color:${ok ? "#15803d" : "#dc2626"};">${ok ? "🎯 قرارك كمدقق صحيح! — " : "⚠️ راجع قرارك! — "}${esc(r.why)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderSiemSim(host) {
    const list = d().SIEM_SCENARIOS || [];
    host.innerHTML = list.map((sc) => {
      const res = siemResults[sc.id];
      return `
        <div class="pro-card" style="margin-bottom:12px;">
          <h4 style="margin:0 0 4px;">${esc(sc.titleAr)}</h4>
          <p class="subtitle" style="margin:0 0 10px;">${esc(sc.context)}</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${sc.queries.map((q, idx) => `
              <button type="button" class="mini" style="text-align:left;direction:ltr;padding:9px 12px;font-family:ui-monospace,monospace;" onclick="QET.runSiem('${sc.id}', ${idx})">▶ ${esc(q.code)}</button>
            `).join("")}
          </div>
          ${res ? `<div class="uni-why-box" style="margin-top:10px;border-color:${res.k === "ok" ? "#15803d" : "#dc2626"};">${esc(res.result)}</div>` : ""}
        </div>
      `;
    }).join("");
  }

  function renderArcherSim(host) {
    const ticket = `=========================================================
RSA ARCHER / SERVICENOW GRC — AUDIT FINDING & POA&M TICKET
=========================================================
Ticket ID: GRC-2027-${Math.floor(100 + Math.random() * 899)}
Target Enterprise System: ${archerSys}
Severity Rating: ${archerSev}
Regulatory Mapping: NCA ECC-2:2024 / CSCC / OTCC / SDAIA PDPL
Finding Description:
  ${archerGap}
Remediation Owner: ${archerOwner}
SLA Target Closure: ${archerSev === "Critical" ? "15 Days" : archerSev === "High" ? "30 Days" : "60 Days"}
Required Closure Evidence:
  Screenshot/Log Export + Change Ticket + GRC Re-test Sign-off
=========================================================`;

    host.innerHTML = `
      <div class="pro-card">
        <h3>🎫 ${T("محاكي إنشاء تذكرة ملاحظة تدقيق (RSA Archer / ServiceNow GRC POA&M)", "RSA Archer / ServiceNow GRC Audit Finding & POA&M Ticket Simulator")}</h3>
        <div class="uni-risk-form" style="margin-bottom:12px;">
          <select class="filter-select" onchange="QET.setArcher('sys', this.value)">
            ${["VERINT", "SAP (S/4HANA / IS-U)", "SAP FIORI", "SAP C4C", "CISCO (ISE / Firepower / IE)", "IFS (EAM)", "FFMS (Mobile Field)", "UDS (Unified Dispatch System)"].map((x) => `<option value="${esc(x)}" ${archerSys === x ? "selected" : ""}>${esc(x)}</option>`).join("")}
          </select>
          <select class="filter-select" onchange="QET.setArcher('sev', this.value)">
            ${["Critical", "High", "Medium"].map((x) => `<option value="${x}" ${archerSev === x ? "selected" : ""}>Severity: ${x}</option>`).join("")}
          </select>
          <input class="input-field" value="${esc(archerOwner)}" oninput="QET.setArcher('owner', this.value)" placeholder="المالك المسؤول..." />
        </div>
        <textarea class="input-field" style="width:100%;min-height:70px;margin-bottom:10px;" oninput="QET.setArcher('gap', this.value)">${esc(archerGap)}</textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong>📄 ${T("معاينة التذكرة الجاهزة لـ RSA Archer / ServiceNow:", "Live Generated GRC Ticket:")}</strong>
          <button type="button" class="navy mini" onclick="QET.copyArcherTicket()">📋 ${T("نسخ التذكرة", "Copy Ticket")}</button>
        </div>
        <pre id="qetArcherPre" class="uni-pre-box ltr-text">${esc(ticket)}</pre>
      </div>
    `;
  }

  const QET = {
    init(b) { bridge = b; },
    renderEnergyToolsTab,
    getMasteredNames,
    setSub(s) { subTab = s; rerender(); },
    selectSys(id) { activeSysId = id; rerender(); },
    toggleMaster(id) {
      eState.mastered[id] = !eState.mastered[id];
      save();
      toast(eState.mastered[id] ? T("✅ تم حفظ إتقانك وإضافته لمولّد السيرة الذاتية ATS!", "✅ Saved & synced to ATS CV Builder!") : T("تم إلغاء التحديد.", "Unmarked."), "ok");
      rerender();
    },
    flagAudit(id, val) { auditFlags[id] = val; rerender(); },
    runSiem(id, idx) {
      const sc = (d().SIEM_SCENARIOS || []).find((x) => x.id === id);
      if (sc && sc.queries[idx]) siemResults[id] = sc.queries[idx];
      rerender();
    },
    setArcher(field, val) {
      if (field === "sys") archerSys = val;
      else if (field === "sev") archerSev = val;
      else if (field === "owner") archerOwner = val;
      else if (field === "gap") archerGap = val;
      if (field === "sys" || field === "sev") rerender();
      else {
        const pre = document.getElementById("qetArcherPre");
        if (pre) rerender();
      }
    },
    copyArcherTicket() {
      const pre = document.getElementById("qetArcherPre");
      if (pre) navigator.clipboard.writeText(pre.textContent || "").then(() => toast("✅ تم نسخ تذكرة Archer / ServiceNow GRC!", "ok"));
    }
  };

  window.QET = QET;
})();
