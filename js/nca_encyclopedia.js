/* ============================================================================
 * MADAR IN-PLATFORM SAUDI NCA REGULATORY ENCYCLOPEDIA (v61 — window.QNCA)
 * 100% INSIDE THE PLATFORM — ZERO EXTERNAL DOWNLOAD LINKS!
 * Covers ECC-2:2024 • OTCC-1:2022 • CSCC-1:2019 • CCC-2:2024
 * With live search, Energy/SAP/CISCO/UDS mapping, Audit Evidence & +SRS!
 * ============================================================================ */
(function () {
  "use strict";

  const AUDIT_KEY = "madar_nca_audit_checks_v61";
  let activeFw = "ECC";
  let query = "";
  let checks = loadChecks();

  function loadChecks() {
    try { return JSON.parse(localStorage.getItem(AUDIT_KEY) || "{}") || {}; } catch (_) { return {}; }
  }
  function saveChecks() {
    try { localStorage.setItem(AUDIT_KEY, JSON.stringify(checks)); } catch (_) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  }

  function addControlToSrs(code, sub, ar) {
    try {
      const key = "madar_anki_imported_v48";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      const front = `${code} — ${sub}`;
      if (!prev.some((x) => x.front === front)) {
        prev.unshift({ id: "nca_" + Date.now(), front, back: ar, lang: "NCA-GRC", addedAt: Date.now() });
        localStorage.setItem(key, JSON.stringify(prev.slice(0, 2000)));
      }
      if (window.showToast) window.showToast(`⭐ تم حفظ الضابط ${code} في بطاقات المراجعة (SRS)!`, "ok");
    } catch (_) {}
  }

  function renderHost(host) {
    if (!host) return;
    const fws = (window.NCA_FULL && window.NCA_FULL.frameworks) || [];
    const cur = fws.find((f) => f.id === activeFw) || fws[0];
    if (!cur) { host.innerHTML = `<div class="pro-card">جاري تحميل موسوعة ضوابط NCA...</div>`; return; }

    const allControls = fws.reduce((s, f) => s + f.controls.length, 0);
    const auditedAll = Object.values(checks).filter(Boolean).length;
    const q = query.trim().toLowerCase();
    const list = q
      ? cur.controls.filter((c) => `${c.code} ${c.domain} ${c.sub} ${c.ar} ${c.en} ${c.energy} ${c.evidence}`.toLowerCase().includes(q))
      : cur.controls;

    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:12px;border:1.5px solid rgba(16,185,129,0.4);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;">🇸🇦 موسوعة ضوابط الهيئة الوطنية للأمن السيبراني (NCA) — كاملة داخل المنصة بدون روابط خارجية</h2>
            <p class="muted" style="margin:3px 0 0;font-size:0.82rem;">جميع الضوابط الأساسية والتشغيلية والحساسة والسحابية بنصها العربي والإنجليزي + التطبيق العملي على أنظمة الطاقة + أدلة التدقيق — تعمل 100% Offline!</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="archive-pill">✅ تم تدقيق: ${auditedAll}/${allControls} ضابط</span>
            <button type="button" class="navy mini" onclick="window.print()">🖨️ طباعة كمرجع PDF</button>
          </div>
        </div>
        <div class="qx-tabs-bar" style="margin-bottom:10px;">
          ${fws.map((f) => `<button type="button" class="${f.id === cur.id ? "navy" : "mini"}" onclick="QNCA.setFw('${f.id}')">${f.badge} (${f.controls.length} ضابط)</button>`).join("")}
        </div>
        <div style="padding:11px 14px;border-radius:12px;background:rgba(16,185,129,0.1);margin-bottom:10px;">
          <div style="font-weight:900;">${esc(cur.titleAr)}</div>
          <div class="muted" style="font-size:0.78rem;direction:ltr;text-align:start;margin:2px 0 4px;">${esc(cur.titleEn)}</div>
          <div style="font-size:0.83rem;line-height:1.6;">${esc(cur.summary)}</div>
        </div>
        <input class="input-field" style="width:100%;" value="${esc(query)}" placeholder="🔍 ابحث برقم الضابط (مثل OTCC 2-1 أو ECC 2-2) أو بالكلمة (Data Diode / SAP / SoD / MFA / SIEM / DR)..." oninput="QNCA.setQuery(this.value)" />
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        ${list.map((c) => {
          const ok = !!checks[c.code];
          return `<div class="pro-card" style="border-inline-start:4px solid ${ok ? "#10b981" : "#eab308"};">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <div>
                <span class="archive-pill">${esc(c.code)}</span>
                <strong style="margin-inline-start:8px;font-size:0.95rem;">${esc(c.sub)}</strong>
                <span class="muted" style="font-size:0.76rem;margin-inline-start:6px;">(${esc(c.domain)})</span>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="mini" onclick="QNCA.addToSrs('${esc(c.code)}','${esc(c.sub)}','${esc(c.ar)}')">+ SRS</button>
                <button type="button" class="${ok ? "navy" : "mini"}" onclick="QNCA.toggleCheck('${esc(c.code)}')">${ok ? "✅ مُتقَن / مُدقَّق" : "✓ تحديد كمُتقَن"}</button>
              </div>
            </div>
            <div style="font-size:0.87rem;line-height:1.75;margin-bottom:6px;">${esc(c.ar)}</div>
            <div class="muted" style="font-size:0.8rem;direction:ltr;text-align:start;margin-bottom:8px;">${esc(c.en)}</div>
            <div class="os-grid-2" style="gap:8px;font-size:0.8rem;">
              <div style="padding:8px 10px;border-radius:10px;background:rgba(37,99,235,0.12);"><strong>⚡ التطبيق في قطاع الطاقة (SAP / CISCO / UDS):</strong><br/>${esc(c.energy)}</div>
              <div style="padding:8px 10px;border-radius:10px;background:rgba(234,179,8,0.12);"><strong>📁 أدلة التدقيق المطلوبة (Audit Evidence):</strong><br/>${esc(c.evidence)}</div>
            </div>
          </div>`;
        }).join("")}
      </div>
    `;
  }

  let lastHost = null;
  window.QNCA = {
    renderHost(h) { lastHost = h; renderHost(h); },
    setFw(id) { activeFw = id; query = ""; if (lastHost) renderHost(lastHost); },
    setQuery(v) { query = v; if (lastHost) renderHost(lastHost); },
    toggleCheck(code) { checks[code] = !checks[code]; saveChecks(); if (lastHost) renderHost(lastHost); },
    addToSrs: addControlToSrs
  };
})();
