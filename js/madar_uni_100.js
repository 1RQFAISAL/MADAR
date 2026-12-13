/* MADAR (مَدار) — All 100 University Interactive Tools Engine (#U101–#U200, window.QMU, v34)
 * Every single approved University tool unlocks progressively by Term & Week (via QDRIP)
 * and launches a real interactive workbench — ZERO static text placeholders, ZERO UI clutter!
 */
(function () {
  "use strict";

  const STORE_KEY = "madar_uni100_state_v34";
  let bridge = null;
  let activeToolId = "";
  let gammaCtx = null;
  let gammaOsc = null;
  let stretchIv = null;
  let stretchSecs = 45 * 60;
  let wpmStart = 0;

  function defaultStore() {
    return {
      amberPct: 0,
      pdfDark: false,
      zeroBeep: false,
      gammaOn: false,
      energyLevel: "high",
      contractSigned: false,
      contractName: "",
      vault: [
        { id: "EV-01", title: "مراجعة صلاحيات SAP Q1", ctrl: "NCA ECC 2-2", hash: "e3b0c44298fc1c149afbf4c8996fb924", exp: "2027-04-01" },
        { id: "EV-02", title: "سجل فحص منافذ USB لمحطة التحويل", ctrl: "NCA OTCC 2-10 / HCIS", hash: "8f434346648f6b96df89dda901c5176b", exp: "2027-05-15" }
      ],
      exceptions: [
        { id: "EX-01", title: "تأجيل ترقيع SCADA HMI حتى نافذة صيانة الربيع", comp: "قفل USB + Passive IDS (Nozomi)", exp: "2027-05-01", signoff: "مدير أمن OT" }
      ],
      kanban: [
        { id: "K1", col: "done", txt: "اعتماد مقترح مشروع أتمتة IT/OT GRC (NCA + NIST)" },
        { id: "K2", col: "doing", txt: "تصميم قاعدة بيانات الربط بين ECC و OTCC و 800-82r3" },
        { id: "K3", col: "todo", txt: "بناء لوحة Power BI وتجهيز عرض المناقشة (ديسمبر 2027)" }
      ],
      bookmarks: { "SEC-301": 1, "GRC-302": 14, "GRC-303": 8, "NET-304": 1, "CRY-305": 22, "SYS-306": 1 },
      toughQs: [
        { course: "GRC-303", q: "الفرق الدقيق بين ضوابط NCA CSCC و NCA OTCC في محطات التوزيع؟" }
      ],
      champLog: [
        { date: "2027-01-15", note: "المساهمة في مراجعة صلاحيات 12 مستخدماً وتوثيق إغلاق ملاحظة ECC 2-2" }
      ],
      ceus: { secplus: 12, target: 50, exp: "2030-06-01" },
      checks: {},
      raci: [
        { ctrl: "NCA ECC 2-2 (إدارة الهويات والصلاحيات)", R: "فريق IAM", A: "مدير الأمن السيبراني", C: "محلل GRC", I: "الموارد البشرية HR" },
        { ctrl: "NCA OTCC 2-11 (وصول موردي OEM عن بُعد)", R: "مهندس OT / CyberArk", A: "مدير أمن OT", C: "فريق GRC", I: "مدير المحطة" },
        { ctrl: "SDAIA PDPL (تسجيلات VERINT وحمايتها)", R: "مدير مركز الاتصال", A: "مسؤول حماية البيانات DPO", C: "GRC والقانونية", I: "تقنية المعلومات" }
      ],
      aclOrder: [
        { id: "R1", action: "ALLOW", proto: "HTTPS (443)", src: "Any", dst: "SAP Fiori WAF" },
        { id: "R2", action: "DENY", proto: "Telnet (23)", src: "Any", dst: "Cisco Switch" },
        { id: "R3", action: "ALLOW", proto: "SSH (22)", src: "Admin VLAN 99", dst: "UDS Linux" },
        { id: "R4", action: "DENY", proto: "ANY", src: "Any", dst: "Any (Implicit Deny)" }
      ],
      rfcOrder: ["CPU Registers & Cache", "RAM (الذاكرة العشوائية الحية)", "Network State & Swap", "Hard Disk / SSD", "Remote Logs & Backup Tapes"],
      errors: [
        { q: "سؤال RPO vs RTO في خطة التعافي", cause: "تسرع قراءة" }
      ],
      drillIdx: {},
      drillScore: {}
    };
  }

  let st = (() => {
    try { return Object.assign(defaultStore(), JSON.parse(localStorage.getItem(STORE_KEY) || "null") || {}); }
    catch (e) { return defaultStore(); }
  })();
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function allUni() { return (window.MADAR_200_CATALOG && window.MADAR_200_CATALOG.UNI_100) || []; }
  function getTool(id) { return allUni().find((x) => x.id === id); }

  // ===================== GLOBAL PLATFORM EFFECTS (U151, U157, U154, U158) =====================
  function applyGlobalEffects() {
    document.documentElement.classList.toggle("madar-pdf-dark", Boolean(st.pdfDark));
    document.documentElement.classList.toggle("madar-zero-beep", Boolean(st.zeroBeep));
    let overlay = document.getElementById("madarAmberShield");
    if (st.amberPct > 0) {
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "madarAmberShield";
        overlay.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9990;transition:opacity .25s ease;mix-blend-mode:multiply;";
        document.body.appendChild(overlay);
      }
      overlay.style.background = `rgba(255, 162, 54, ${(st.amberPct / 100) * 0.42})`;
      overlay.style.display = "block";
    } else if (overlay) {
      overlay.style.display = "none";
    }
  }

  function toggleGamma40Hz(on) {
    st.gammaOn = typeof on === "boolean" ? on : !st.gammaOn;
    save();
    try {
      if (st.gammaOn) {
        gammaCtx = gammaCtx || new (window.AudioContext || window.webkitAudioContext)();
        const o1 = gammaCtx.createOscillator(), o2 = gammaCtx.createOscillator(), g = gammaCtx.createGain();
        o1.frequency.value = 200; o2.frequency.value = 240; // 40Hz binaural beat!
        g.gain.value = 0.028;
        o1.connect(g); o2.connect(g); g.connect(gammaCtx.destination);
        o1.start(); o2.start();
        gammaOsc = [o1, o2, g];
        toast("🎧 تم تشغيل موجات التركيز 40Hz Gamma بهدوء.", "ok");
      } else if (gammaOsc) {
        gammaOsc[0].stop(); gammaOsc[1].stop(); gammaOsc = null;
        toast("🔇 تم إيقاف موجات التركيز 40Hz.", "info");
      }
    } catch (e) {}
    rerenderModal();
  }

  // ===================== SHARED RICH DATASETS FOR SPECIALIZED TOOLS =====================
  const SAP_TCODES = [
    { code: "SU01", risk: "حرج", desc: "إنشاء وتعديل حسابات وصلاحيات المستخدمين", ctrl: "حصره بـ Security Admin فقط + مراجعة ربع سنوية (NCA ECC 2-2)" },
    { code: "SE38", risk: "حرج", desc: "تشغيل وتعديل برامج ABAP مباشرة في الإنتاج", ctrl: "يُمنع تماماً في الإنتاج — عبر Firefighter EAM فقط!" },
    { code: "FK01", risk: "عالٍ", desc: "إنشاء سجل مورد جديد (Vendor Master)", ctrl: "فصل المهام عن F110 و FB60 (SAP SoD)" },
    { code: "F110", risk: "حرج", desc: "تنفيذ الدفع الآلي للبنوك والموردين", ctrl: "ممنوع جمعه مع FK01 أو ME21N — اعتماد ثنائي!" },
    { code: "ME21N", risk: "عالٍ", desc: "إنشاء أمر شراء (Purchase Order)", ctrl: "فصله عن MIGO (استلام بضاعة) و MIRO (اعتماد فاتورة)" },
    { code: "MIGO", risk: "متوسط-عالٍ", desc: "تأكيد استلام البضائع والخدمات", ctrl: "فصله عن منشئ أمر الشراء ME21N" },
    { code: "FB60", risk: "عالٍ", desc: "إدخال فاتورة مورد", ctrl: "فصله عن FK01 و F110 لمنع الفواتير الوهمية" },
    { code: "PFCG", risk: "حرج", desc: "إنشاء وتعديل الأدوار والصلاحيات (Roles)", ctrl: "مراجعة كل تغيير مع تذكرة تغيير معتمدة (Change Mgmt)" },
    { code: "SM59", risk: "عالٍ", desc: "إدارة وصلات RFC بين SAP والأنظمة الخارجية", ctrl: "تشفير SNC ومنع الحسابات ذات الصلاحية الكاملة" },
    { code: "SE16N", risk: "حرج", desc: "عرض وتعديل جداول قاعدة بيانات SAP مباشرة", ctrl: "تعطيل وضع التعديل (&SAP_EDIT) نهائياً في الإنتاج" }
  ];

  const SAP_SOD_PAIRS = {
    "FK01+F110": { level: "حرج 🔴", msg: "تعارض احتيال مالي خطير! نفس الموظف يستطيع إنشاء مورد وهمي ثم صرف المبلغ لحسابه فوراً!", fix: "فصل الصلاحيتين بين إدارتين + مراقبة تقارير التغيير الأسبوعية." },
    "FK01+FB60": { level: "حرج 🔴", msg: "تعارض إنشاء مورد + تسجيل فاتورة — يمكّن من تمرير فواتير غير حقيقية!", fix: "إلغاء إحدى الصلاحيتين وتفعيل Workflow اعتماد مزدوج." },
    "ME21N+MIGO": { level: "عالٍ 🟠", msg: "نفس الشخص يطلب الشراء ويؤكد استلام البضاعة بدون رقابة مستقلة!", fix: "تعيين أمين مستودع مستقل لتأكيد MIGO." },
    "SU01+PFCG": { level: "حرج 🔴", msg: "يستطيع منح نفسه أي صلاحية وتعديل الأدوار بدون مراجعة (Superuser Risk)!", fix: "حصره في Firefighter EAM مسجل بالكامل ومراجعته خلال 48 ساعة." },
    "ME21N+F110": { level: "حرج 🔴", msg: "إنشاء أمر شراء + تنفيذ الدفع البنكي — خرق صارخ لفصل المهام (CSCC)!", fix: "الفصل الصارم بين المشتريات والخزينة المالية." }
  };

  const PORTS_40 = [
    [22, "SSH", "آمن ✅ (بديل Telnet 23)"], [23, "Telnet", "خطير 🔴 (نص مكشوف!)"], [53, "DNS", "تحويل الأسماء (TCP/UDP)"],
    [80, "HTTP", "غير مشفر 🟠"], [443, "HTTPS/TLS", "آمن ✅ (بوابة SAP Fiori)"], [389, "LDAP", "غير مشفر (استبدله بـ 636 LDAPS)"],
    [636, "LDAPS", "آمن ✅"], [3389, "RDP", "حساس 🟠 (عبر CyberArk/VPN فقط)"], [502, "Modbus TCP", "OT/SCADA 🔴 (بدون تشفير أصلي!)"],
    [20000, "DNP3", "محطات الكهرباء OT ⚡"], [2404, "IEC-104", "بروتوكول تحكم الشبكة الكهربائية ⚡"], [161, "SNMP", "استخدم SNMPv3 الآمن فقط!"]
  ];

  const ACRONYMS_BANK = [
    ["OCSP", "Online Certificate Status Protocol (التحقق الفوري من إلغاء الشهادة)"],
    ["MTBF", "Mean Time Between Failures (متوسط الوقت بين الأعطال)"],
    ["RPO", "Recovery Point Objective (أقصى مقدار بيانات مسموح فقدانه)"],
    ["RTO", "Recovery Time Objective (أقصى زمن مسموح لإعادة الخدمة)"],
    ["CASB", "Cloud Access Security Broker (وسيط أمان الوصول السحابي)"],
    ["SIEM", "Security Information and Event Management (Splunk / Sentinel)"],
    ["PAM", "Privileged Access Management (CyberArk لحسابات الموردين والمدراء)"],
    ["SoD", "Segregation of Duties (فصل المهام الحرجة في SAP)"],
    ["DMZ", "Demilitarized Zone (المنطقة العازلة Level 3.5 بين IT و OT)"],
    ["PLC", "Programmable Logic Controller (وحدة التحكم المنطقي في المحطة)"],
    ["BIA", "Business Impact Analysis (تحليل أثر انقطاع الخدمة على الأعمال)"],
    ["SLE", "Single Loss Expectancy (الخسارة المتوقعة من حادثة واحدة = AV × EF)"]
  ];

  const GLOSSARY_AR = [
    ["Attestation", "إثبات موثّق وتوقيع رسمي من مالك النظام يؤكد مراجعة الصلاحيات أو سلامة الضابط."],
    ["Non-repudiation", "عدم الإنكار — ضمان عدم قدرة المرسل على إنكار إرساله عبر التوقيع الرقمي."],
    ["Compensating Control", "ضابط تعويضي — حماية بديلة مؤقتة عندما يتعذر تطبيق الضابط الأصلي (مثل قفل USB عند تأجيل ترقيع SCADA)."],
    ["Zero Trust", "الثقة الصفرية — لا تثق أبداً بأي جهاز أو مستخدم وتحقق دائماً من الهوية والصلاحية."],
    ["Air Gap", "العزل الهوائي الفيزيائي — فصل شبكة OT تماماً عن الإنترنت والشبكة المكتبية."],
    ["Data Diode", "صمام بيانات أحادي الاتجاه يسمح بخروج قراءات المحطة ويمنع دخول أي أوامر فيزيائياً."],
    ["Firefighter EAM", "حساب طوارئ مؤقت ومراقَب بالكامل في SAP يُستخدم لحل الأعطال الحرجة فقط."],
    ["Purdue Model", "نموذج طبقي (0–5) لعزل أنظمة التحكم الصناعي OT عن أنظمة الأعمال IT."],
    ["POA&M", "خطة الإجراءات والمواعيد لإغلاق الثغرات وملاحظات التدقيق (Plan of Action & Milestones)."],
    ["Idempotent", "عملية برمجية إذا كررتها عدة مرات تعطي نفس النتيجة بدون أثر جانبي أو تكرار."]
  ];

  const EXAM_QUESTIONS = {
    sy0: [
      { dom: "D1", q: "أثناء تدقيق شركة كهرباء، تعذّر ترقيع خادم HMI قديم لمدة 30 يوماً. ما الضابط الأنسب مؤقتاً؟", opts: ["فصل المحطة عن الخدمة فوراً", "تطبيق ضابط تعويضي (Compensating Control) مثل عزل الشبكة + Passive IDS", "تجاهل الثغرة", "إيقاف الجدار الناري"], ans: 1, exp: "الضابط التعويضي يحمي الأصول الحرجة حتى نافذة الصيانة المخططة دون قطع الكهرباء!" },
      { dom: "D2", q: "أي هجوم يستغل ثقة المتصفح في جلسة مستخدم مسجل دخول في SAP Fiori لتنفيذ طلب غير مصرح؟", opts: ["CSRF", "ARP Poisoning", "Rainbow Table", "Bluejacking"], ans: 0, exp: "CSRF يستغل الجلسة النشطة؛ الحماية عبر Anti-CSRF Token و SameSite Cookies." },
      { dom: "D3", q: "أين يُوضع خادم AVEVA PI Historian في نموذج Purdue لحماية شبكة المحطة؟", opts: ["Level 0 بجانب الحساسات", "Level 3.5 (OT DMZ)", "على الإنترنت العام مباشرة", "في شبكة الضيوف"], ans: 1, exp: "Level 3.5 DMZ يعزل شبكة OT عن شبكة المكاتب IT ويسمح بنقل البيانات بأمان." },
      { dom: "D4", q: "ما الترتيب الصحيح لجمع الأدلة الرقمية حسب RFC 3227 (الأكثر تطايراً أولاً)؟", opts: ["القرص الصلب ثم RAM", "سجلات المعالج Cache ← RAM ← الشبكة ← القرص الصلب", "النسخ الاحتياطية أولاً", "السجلات البعيدة أولاً"], ans: 1, exp: "تُجمع الذاكرة المتطايرة (Cache/RAM) أولاً قبل ضياعها عند إطفاء الجهاز!" },
      { dom: "D5", q: "خادم قيمته 800,000 ريال، معامل التعرض 25%، والتكرار المتوقع مرتين سنوياً. ما قيمة ALE؟", opts: ["200,000 ريال", "400,000 ريال", "800,000 ريال", "100,000 ريال"], ans: 1, exp: "SLE = 800,000 × 0.25 = 200,000؛ و ALE = SLE × ARO = 200,000 × 2 = 400,000 ريال!" }
    ],
    cisa: [
      { q: "اكتشف مدقق GRC وجود 5 حسابات مقاولين منتهية عقودهم ما زالت نشطة في IFS. ما الإجراء الأول (FIRST)؟", opts: ["حذف قاعدة البيانات", "التحقق من الأدلة وإبلاغ مالك النظام لتعطيلها فوراً وتوثيق الملاحظة", "تجاهلها حتى السنة القادمة", "تغيير كلمة مرور المدير فقط"], ans: 1, exp: "في منهجية ISACA CISA: التحقق من الدليل + إبلاغ المالك للتصحيح الفوري + توثيق الفجوة الجذرية في إجراءات إنهاء العقود." },
      { q: "عند مراجعة خطة استمرارية الأعمال لنظام UDS، ما الدليل الأقوى على فاعليتها؟", opts: ["وجود وثيقة PDF جميلة", "نتائج وتقرير اختبار محاكاة فعلي (Failover Test) وتصحيح فجواته", "توقيع المدير فقط", "تخزينها في المجلد المشترك"], ans: 1, exp: "المدقق يطلب دائماً دليل الاختبار الفعلي (Test Evidence) لا مجرد وجود سياسة مكتوبة!" }
    ],
    capstone: [
      { q: "لجنة المناقشة: «كيف يضمن مشروعك عدم تزوير أو تعديل أدلة التدقيق بعد رفعها؟»", pts: ["استخدام بصمة SHA-256 فور رفع الدليل وتخزينها في سجل غير قابل للتعديل (Immutable Audit Log)", "ربط كل دليل بمُعرّف المستخدم والوقت (Timestamp)", "التحقق الآلي من البصمة عند استعراض الدليل أمام المدقق"] },
      { q: "لجنة المناقشة: «لماذا ربطت بين NCA OTCC و NIST SP 800-82r3 في مشروع واحد؟»", pts: ["لتطبيق مبدأ Test Once, Comply Many وتقليص جهد التدقيق بنسبة 60%", "تغطية الإلزام الوطني السعودي (NCA) مع العمق الهندسي العالمي (NIST)", "خدمة قطاع الطاقة والكهرباء الحرج (CNI) مباشرة"] }
    ]
  };

  // ===================== MODAL HOST =====================
  function ensureModal() {
    if (!document.getElementById("madarToolModal")) {
      const m = document.createElement("div");
      m.id = "madarToolModal";
      m.className = "modal-backdrop";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.onclick = () => closeTool();
      m.innerHTML = `<div class="modal madar-hub-modal" onclick="event.stopPropagation()">
        <div class="modal-head">
          <h2 id="madarToolTitle" style="font-size:1.06rem;margin:0;">أداة مَدار التفاعلية</h2>
          <button type="button" class="mini" onclick="QMU.closeTool()">✕ إغلاق</button>
        </div>
        <div id="madarToolBody"></div>
      </div>`;
      document.body.appendChild(m);
    }
  }

  function openTool(id) {
    const t = getTool(id);
    if (!t) return;
    ensureModal();
    activeToolId = id;
    document.getElementById("madarToolTitle").textContent = `🌑 #${t.id} — ${t.title} (T${t.term} • W${t.week})`;
    document.getElementById("madarToolBody").innerHTML = renderToolBody(t);
    document.getElementById("madarToolModal").classList.add("open");
  }

  function closeTool() {
    activeToolId = "";
    const m = document.getElementById("madarToolModal");
    if (m) m.classList.remove("open");
  }

  function rerenderModal() {
    if (!activeToolId) return;
    const t = getTool(activeToolId);
    const b = document.getElementById("madarToolBody");
    if (t && b) b.innerHTML = renderToolBody(t);
  }

  // ===================== ENGINE DISPATCHER FOR ALL 100 UNIVERSITY TOOLS =====================
  function renderToolBody(t) {
    const hdr = `
      <div class="pro-card" style="margin-bottom:12px;border-color:rgba(59,130,246,0.35);">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="bt-badge level">#${esc(t.id)} • ${esc(t.course)}</span>
          <span class="bt-badge">🗓️ الترم ${t.term} • الأسبوع ${t.week} (${esc(t.unlockLabel || t.unlockIso)})</span>
        </div>
        <div style="font-size:0.82rem;line-height:1.55;">
          <div><strong>💡 المثال العملي:</strong> ${esc(t.ex)}</div>
          <div style="margin-top:3px;color:#10b981;"><strong>🎯 الفائدة لك:</strong> ${esc(t.ben)}</div>
        </div>
      </div>
    `;
    let ui = "";
    switch (t.engine) {
      case "live_toggle": ui = renderLiveToggle(t); break;
      case "inspector": ui = renderInspector(t); break;
      case "arena_calc": ui = renderArenaCalc(t); break;
      case "order_lab": ui = renderOrderLab(t); break;
      case "terminal_script": ui = renderTerminalScript(t); break;
      case "sod_matrix": ui = renderSodMatrix(t); break;
      case "vault_tracker": ui = renderVaultTracker(t); break;
      case "exam_drill": ui = renderExamDrill(t); break;
      case "checklist_audit": ui = renderChecklistAudit(t); break;
      case "book_search_audio": ui = renderBookSearchAudio(t); break;
      default: ui = renderCareerBuilder(t); break;
    }
    return hdr + ui;
  }

  // 1) LIVE PLATFORM TOGGLES (U151, U152, U154, U157, U158, U194)
  function renderLiveToggle(t) {
    if (t.id === "U151") {
      return `<div class="pro-card">
        <strong>🌙 درع العين الليلي الدافئ (يُطبّق فوراً على المنصة بالكامل!)</strong>
        <p class="subtitle">اسحب المؤشر لتقليل الضوء الأزرق أثناء محاضرات 12:15 ص – 03:30 ص:</p>
        <div style="display:flex;align-items:center;gap:10px;margin:10px 0;">
          <input type="range" min="0" max="45" value="${st.amberPct}" oninput="QMU.setAmber(Number(this.value))" style="flex:1;" />
          <strong>${st.amberPct}% دفء</strong>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="mini" onclick="QMU.setAmber(0)">إيقاف (0%)</button>
          <button type="button" class="mini navy" onclick="QMU.setAmber(22)">وضع منتصف الليل المثالي (22%)</button>
          <button type="button" class="mini" onclick="QMU.setAmber(38)">دفء عميق للفجر (38%)</button>
        </div>
      </div>`;
    }
    if (t.id === "U157") {
      return `<div class="pro-card">
        <strong>📖 الوضع الليلي لقارئ الكتب PDF (Dark Invert)</strong>
        <p class="subtitle">يعكس تلقائياً صفحات كتب NIST SP 800-82r3 و Cambridge البيضاء إلى وضع داكن ناعم للعين!</p>
        <button type="button" class="navy mini" onclick="QMU.togglePdfDark()">${st.pdfDark ? "✅ الوضع الليلي للـ PDF مفعّل (اضغط للإيقاف)" : "🌙 تفعيل الوضع الليلي لقارئ PDF الآن"}</button>
      </div>`;
    }
    if (t.id === "U154") {
      return `<div class="pro-card">
        <strong>🎧 موجات التيقّظ الليلي (40Hz Gamma Binaural Audio)</strong>
        <p class="subtitle">توليد حي عبر Web Audio لرفع التركيز أثناء القراءة العميقة بعد منتصف الليل.</p>
        <button type="button" class="navy mini" onclick="QMU.toggleGamma()">${st.gammaOn ? "⏹️ إيقاف موجات 40Hz" : "▶️ تشغيل موجات 40Hz الآن"}</button>
      </div>`;
    }
    if (t.id === "U158") {
      return `<div class="pro-card">
        <strong>🔕 وضع الصمت الليلي الكامل (Zero Beep + Visual Flash)</strong>
        <p class="subtitle">يستبدل أي تنبيهات صوتية بوميض إطاري ذهبي هادئ احترامًا لهدوء ساعات الفجر.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="navy mini" onclick="QMU.toggleZeroBeep()">${st.zeroBeep ? "✅ الصمت الليلي مفعّل" : "🔕 تفعيل وضع الصمت الليلي"}</button>
          <button type="button" class="mini" onclick="QMU.flashAmber()">✨ تجربة الوميض البصري الهادئ</button>
        </div>
      </div>`;
    }
    const mm = String(Math.floor(stretchSecs / 60)).padStart(2, "0");
    const ss = String(stretchSecs % 60).padStart(2, "0");
    return `<div class="pro-card">
      <strong>⏱️ ${esc(t.title)}</strong>
      <div style="font-size:2rem;font-weight:900;margin:10px 0;" class="ltr-text" id="qmuStretchDisp">${mm}:${ss}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="navy mini" onclick="QMU.toggleStretchTimer()">${stretchIv ? "❚❚ إيقاف مؤقت" : "▶ بدء المؤقت"}</button>
        <button type="button" class="mini" onclick="QMU.resetStretch(45)">45 دقيقة (تركيز)</button>
        <button type="button" class="mini" onclick="QMU.resetStretch(15)">15 دقيقة (استراحة 01:45 ص)</button>
        <button type="button" class="mini" onclick="QMU.flashAmber()">🔔 جرس استعادة التركيز</button>
      </div>
    </div>`;
  }

  // 2) CLICKABLE INSPECTORS (U101, U106, U107, U122, U131, U136, U191, U193)
  function renderInspector(t) {
    if (t.id === "U136") {
      return `<div class="pro-card">
        <strong>🔍 مدقق إعدادات سويتشات وجدران CISCO (IOS-XE Security Linter)</strong>
        <p class="subtitle">الصق مقتطف إعداد Cisco أو عدّل المثال ثم اضغط فحص لكشف الثغرات وربطها بـ NCA ECC 2-5:</p>
        <textarea id="qmuCiscoIn" class="input-field ltr-text" style="width:100%;min-height:110px;font-family:monospace;">hostname SW-ENERGY-01
line vty 0 4
 transport input telnet ssh
 enable password cisco123
snmp-server community public RO
ip http server</textarea>
        <button type="button" class="navy mini" style="margin-top:8px;" onclick="QMU.auditCisco()">⚡ فحص إعدادات Cisco الآن</button>
        <div id="qmuCiscoOut" style="margin-top:10px;"></div>
      </div>`;
    }
    if (t.id === "U131") {
      return `<div class="pro-card">
        <strong>🛡️ دليل أكواد SAP الحساسة (T-Code Security Directory)</strong>
        <input class="input-field" style="width:100%;margin:8px 0;" placeholder="ابحث بكود SAP (مثل SU01, F110, SE38, FK01)..." oninput="QMU.filterTcodes(this.value)" />
        <div id="qmuTcodeList">${SAP_TCODES.map((x) => `
          <div class="prov-item" style="margin-bottom:6px;">
            <div style="display:flex;justify-content:space-between;gap:8px;"><strong class="ltr-text">${x.code}</strong><span class="bt-badge">${x.risk}</span></div>
            <div style="font-size:0.8rem;margin:3px 0;">${x.desc}</div>
            <div style="font-size:0.74rem;color:#10b981;">🛡️ ${x.ctrl}</div>
          </div>
        `).join("")}</div>
      </div>`;
    }
    if (t.id === "U193") {
      return `<div class="pro-card" style="border-color:rgba(234,179,8,0.45);">
        <strong>📜 عقد الالتزام الأكاديمي الذاتي (دفعة نهاية 2027)</strong>
        <p style="font-size:0.84rem;line-height:1.7;">أتعهد أمام نفسي بالانضباط التام في حضور محاضرات 12:15 ص (الأحد–الثلاثاء) ومراجعة الأربعاء/الخميس، وعدم التهاون في الحضور الصارم، وإنهاء شهادة CompTIA Security+ ومسار IT/OT GRC قبل ديسمبر 2027.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <input id="qmuSignName" class="input-field" style="flex:1;" placeholder="اكتب اسمك للتوقيع الرسمي..." value="${esc(st.contractName)}" />
          <button type="button" class="navy mini" onclick="QMU.signContract()">✍️ ${st.contractSigned ? "تحديث التوقيع ✅" : "توقيع العقد الآن"}</button>
        </div>
        ${st.contractSigned ? `<div style="margin-top:8px;color:#10b981;font-weight:900;">✅ تم توقيع العقد الرسمي باسم: ${esc(st.contractName)} — التزام حديدي!</div>` : ""}
      </div>`;
    }
    if (t.id === "U191") {
      return `<div class="pro-card">
        <strong>🏆 لوحة قائمة العميد للشرف (Dean's Honor List — GPA ≥ 4.75/5.0)</strong>
        <p class="subtitle">اضبط درجاتك المتوقعة لترى فوراً أهليتك لمرتبة الشرف الأولى:</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0;">
          <div class="drip-kpi"><span>شرط الشرف الأولى</span><strong>≥ 4.75 / 5.0</strong></div>
          <div class="drip-kpi"><span>شرط الشرف الثانية</span><strong>≥ 4.25 / 5.0</strong></div>
          <div class="drip-kpi"><span>الحضور المطلوب</span><strong>≥ 85% صارم</strong></div>
        </div>
        <button type="button" class="navy mini" onclick="QMU.closeTool();QU && QU.setTab('exams')">📝 افتح سجل درجاتك وحاسبة GPA ←</button>
      </div>`;
    }
    const presets = {
      U101: [
        { k: "Ethernet Src MAC", v: "00:1a:2b:3c:4d:5e (Spoofed ARP!)", bad: true, note: "🔴 اكتشاف هجوم ARP Spoofing! عنوان MAC غريب ينتحل البوابة (Default Gateway)." },
        { k: "IPv4 Src → Dst", v: "10.20.4.15 → 10.20.4.1 (TCP/443)", bad: false, note: "✅ نطاق شبكة داخلية سليم ومنفذ HTTPS 443." },
        { k: "TLS Handshake", v: "TLS 1.0 (Deprecated!) + RC4", bad: true, note: "🔴 ثغرة خطيرة! يجب الترقية إلى TLS 1.3 وتعطيل TLS 1.0/1.1 وفق NCA ECC 2-8." }
      ],
      U106: [
        { k: "Subject (CN / SAN)", v: "fiori.energy-corp.sa", bad: false, note: "✅ يطابق النطاق الرسمي للبوابة." },
        { k: "Issuer (CA)", v: "Self-Signed Root (CN=fiori.energy-corp.sa)", bad: true, note: "🔴 شهادة موقّعة ذاتياً! غير موثوقة وتسمح بهجوم MITM." },
        { k: "Valid To / Key", v: "2026-01-10 (Expired!) • RSA-1024", bad: true, note: "🔴 منتهية الصلاحية وطول المفتاح ضعيف (يجب RSA-2048 أو ECDSA P-256)!" }
      ],
      U107: [
        { k: "From Header", v: "CFO <cfo@energy-c0rp.sa> (حرف صفر 0 بدل o!)", bad: true, note: "🔴 انتحال نطاق (Typosquatting) للتصيد المالي (BEC)!" },
        { k: "SPF / DKIM", v: "SPF=Softfail • DKIM=None", bad: true, note: "🔴 الخادم المرسل غير مصرح له الإرسال باسم الشركة!" },
        { k: "DMARC Policy", v: "p=reject → Action: QUARANTINE/REJECT", bad: false, note: "✅ سياسة DMARC p=reject تحمي الشركة وتوقف الرسالة فوراً." }
      ],
      U122: [
        { k: "Transaction / Port", v: "TCP Port 502 (Modbus TCP — Cleartext)", bad: false, note: "ℹ️ منفذ Modbus القياسي؛ لا يملك تشفيراً أصلياً لذا يُعزل بشبكة OT." },
        { k: "Function Code 0x03", v: "Read Holding Registers (قراءة حرارة المحوّل)", bad: false, note: "✅ أمر قراءة آمن ومصرّح لمراقبة المحطة." },
        { k: "Function Code 0x05/0x06", v: "Write Single Coil / Register (فصل قاطع الكهرباء!)", bad: true, note: "🔴 أمر كتابة خطير من IP غير مصرح! يجب إطلاق تنبيه فوري في Nozomi/Claroty!" }
      ]
    };
    const fields = presets[t.id] || presets.U101;
    return `<div class="pro-card">
      <strong>🔬 اضغط على أي حقل أدناه لفحصه وكشف الثغرة الخفية:</strong>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
        ${fields.map((f, i) => `
          <button type="button" class="prov-item" style="text-align:start;cursor:pointer;border:1.5px solid rgba(148,163,184,0.3);" onclick="document.getElementById('qmuInsp_${i}').style.display='block'">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong>${esc(f.k)}</strong>
              <code class="ltr-text">${esc(f.v)}</code>
            </div>
            <div id="qmuInsp_${i}" style="display:none;margin-top:6px;font-size:0.8rem;font-weight:800;color:${f.bad ? "#f87171" : "#34d399"};">${esc(f.note)}</div>
          </button>
        `).join("")}
      </div>
    </div>`;
  }

  // 3) TIMED ARENAS & CALCULATORS (U102, U109, U117, U126, U135, U150, U153, U161, U165, U182, U187, U192, U196, U199)
  function renderArenaCalc(t) {
    if (t.id === "U102") {
      return `<div class="pro-card">
        <strong>⚡ حلبة حساب الشبكات السريعة (CIDR Arena)</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;">
          <label>قناع الشبكة: <select id="qmuCidrSel" class="input-field" onchange="QMU.calcCidr()">
            <option value="24">/24 (255.255.255.0)</option>
            <option value="25">/25 (255.255.255.128)</option>
            <option value="26" selected>/26 (255.255.255.192)</option>
            <option value="27">/27 (255.255.255.224)</option>
            <option value="28">/28 (255.255.255.240)</option>
            <option value="30">/30 (255.255.255.252)</option>
          </select></label>
          <input id="qmuCidrGuess" type="number" class="input-field" style="width:150px;" placeholder="كم مضيفاً صالحاً؟" />
          <button type="button" class="navy mini" onclick="QMU.checkCidr()">تحقق من إجابتك</button>
        </div>
        <div id="qmuCidrOut" style="font-size:0.84rem;font-weight:800;"></div>
      </div>`;
    }
    if (t.id === "U109") {
      return `<div class="pro-card">
        <strong>🧮 حاسبة المخاطر الفورية (SLE / ALE)</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:10px 0;">
          <label>قيمة الأصل AV (ريال)<input id="qmuAv" type="number" class="input-field" style="width:100%;" value="800000" oninput="QMU.calcSle()" /></label>
          <label>معامل التعرض EF (%)<input id="qmuEf" type="number" class="input-field" style="width:100%;" value="30" oninput="QMU.calcSle()" /></label>
          <label>التكرار السنوي ARO<input id="qmuAro" type="number" step="0.1" class="input-field" style="width:100%;" value="2" oninput="QMU.calcSle()" /></label>
        </div>
        <div id="qmuSleOut" class="drip-kpi"><strong>SLE = 240,000 ريال • ALE = 480,000 ريال سنوياً</strong></div>
      </div>`;
    }
    if (t.id === "U117" || t.id === "U182") {
      return `<div class="pro-card">
        <strong>💰 ${esc(t.title)} (بالريال السعودي)</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:10px 0;">
          <label>التكلفة (ريال)<input id="qmuRoiCost" type="number" class="input-field" style="width:100%;" value="${t.id === "U182" ? 1650 : 200000}" oninput="QMU.calcRoi()" /></label>
          <label>${t.id === "U182" ? "الزيادة السنوية المتوقعة (ريال)" : "الخسارة السنوية المتفاداة (ريال)"}<input id="qmuRoiGain" type="number" class="input-field" style="width:100%;" value="${t.id === "U182" ? 48000 : 2000000}" oninput="QMU.calcRoi()" /></label>
        </div>
        <div id="qmuRoiOut" class="drip-kpi"><strong style="color:#10b981;">العائد المتوقع = ${t.id === "U182" ? "2,809% (استرداد خلال أسبوعين!)" : "900% — مقنع فوراً لمجلس الإدارة!"}</strong></div>
      </div>`;
    }
    if (t.id === "U135") {
      return `<div class="pro-card">
        <strong>🎙️ حاسبة مدة احتفاظ تسجيلات VERINT وفق SDAIA PDPL</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <select id="qmuVerintType" class="input-field" onchange="QMU.calcVerint()">
            <option value="90">مكالمة استفسار عادية (90 يوماً)</option>
            <option value="365">شكوى فواتير ومشتركين (سنة كاملة — 365 يوماً)</option>
            <option value="1825">نزاع مالي أو تنظيمي رسمي (5 سنوات — 1825 يوماً)</option>
          </select>
        </div>
        <div id="qmuVerintOut" class="drip-kpi"><strong>السياسة المعتمدة: حذف آلي بعد 90 يوماً + تشفير AES-256 + إخفاء أرقام البطاقات (PCI/PDPL).</strong></div>
      </div>`;
    }
    if (t.id === "U150") {
      return `<div class="pro-card">
        <strong>🎯 تنبؤ الدرجة المطلوبة في الفاينل لضمان A+</strong>
        <label>مجموع أعمال الفصل الحالية (من 60):
          <input id="qmuCurPts" type="number" min="0" max="60" value="54" class="input-field" style="width:90px;margin-inline-start:8px;" oninput="QMU.calcFinalNeed()" />
        </label>
        <div id="qmuFinalOut" class="drip-kpi" style="margin-top:10px;"><strong>لضمان A+ (95): تحتاج 41/40 (أو A من 90: تحتاج 36/40 • B+ من 85: تحتاج 31/40)</strong></div>
      </div>`;
    }
    if (t.id === "U153") {
      return `<div class="pro-card">
        <strong>☕ حاسبة آخر فنجان قهوة والنوم الصحي لجدول 12:15 ص</strong>
        <label>ساعة نومك المستهدفة صباحاً (مثلاً 4 = 04:00 ص):
          <input id="qmuSleepH" type="number" min="1" max="11" value="4" class="input-field" style="width:80px;margin-inline-start:8px;" oninput="QMU.calcCaffeine()" />
        </label>
        <div id="qmuCafOut" class="drip-kpi" style="margin-top:10px;"><strong>☕ آخر فنجان قهوة مسموح: الساعة 08:00 م (قبل النوم بـ 8 ساعات لضمان نوم عميق!).</strong></div>
      </div>`;
    }
    if (t.id === "U161") {
      return `<div class="pro-card">
        <strong>📚 مقسّم صفحات الكتب الضخمة (Page Pacer)</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <label>إجمالي الصفحات<input id="qmuPages" type="number" value="1200" class="input-field" style="width:110px;" oninput="QMU.calcPacer()" /></label>
          <label>عدد الأسابيع<input id="qmuWks" type="number" value="12" class="input-field" style="width:90px;" oninput="QMU.calcPacer()" /></label>
        </div>
        <div id="qmuPacerOut" class="drip-kpi"><strong>المطلوب: 100 صفحة أسبوعياً (~20 صفحة فقط في كل يوم دراسة من الأحد للخميس!).</strong></div>
      </div>`;
    }
    if (t.id === "U165") {
      return `<div class="pro-card">
        <strong>⏱️ مؤقت قياس سرعة قراءة المراجع الإنجليزية (WPM)</strong>
        <p class="subtitle">اقرأ فقرة من 150 كلمة إنجليزية من NIST ثم أوقف المؤقت لحساب سرعتك:</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <button type="button" class="navy mini" onclick="QMU.startWpm()">▶ بدء القراءة</button>
          <button type="button" class="mini" onclick="QMU.stopWpm(150)">⏹️ انتهيت (150 كلمة)</button>
        </div>
        <div id="qmuWpmOut" style="font-weight:900;color:#10b981;"></div>
      </div>`;
    }
    const gradDays = Math.max(0, Math.ceil((new Date("2027-12-31T00:00:00+03:00") - Date.now()) / 86400000));
    return `<div class="pro-card">
      <strong>📊 ${esc(t.title)}</strong>
      <div class="drip-kpi-row">
        <div class="drip-kpi"><span>الأيام حتى 31 ديسمبر 2027</span><strong style="color:#eab308;">${gradDays} يوماً</strong></div>
        <div class="drip-kpi"><span>نقاط CEUs المسجلة (Sec+)</span><strong>${st.ceus.secplus} / ${st.ceus.target}</strong></div>
        <div class="drip-kpi"><span>عبء الساعات الأسبوعي</span><strong>18 ساعة متوازنة ✅</strong></div>
      </div>
      <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="navy mini" onclick="QMU.addCeu(5)">+5 نقاط CEU</button>
        <button type="button" class="mini" onclick="QMU.calcOutage()">⚡ احسب أثر انقطاع 30 دقيقة لمحطة كهرباء</button>
      </div>
      <div id="qmuBiaOut" style="margin-top:8px;font-size:0.82rem;"></div>
    </div>`;
  }

  // 4) INTERACTIVE ORDERING & FLOW LABS (U103, U108, U110, U121, U124, U128, U130, U138, U139, U140)
  function renderOrderLab(t) {
    if (t.id === "U103") {
      return `<div class="pro-card">
        <strong>🧱 باني سلاسل الجدران النارية (Firewall ACL Order Lab)</strong>
        <p class="subtitle">تذكّر: القاعدة الأولى المطابقة تُنفّذ أولاً! جرّب تحريك القواعد ثم أرسل حزمة اختبار:</p>
        <div style="display:flex;flex-direction:column;gap:6px;margin:10px 0;">
          ${st.aclOrder.map((r, i) => `
            <div class="prov-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span><strong>#${i + 1} [${r.action}]</strong> ${esc(r.proto)} • ${esc(r.src)} → ${esc(r.dst)}</span>
              <div>
                ${i > 0 ? `<button type="button" class="mini" onclick="QMU.moveAcl(${i},${i - 1})">⬆️</button>` : ""}
                ${i < st.aclOrder.length - 1 ? `<button type="button" class="mini" onclick="QMU.moveAcl(${i},${i + 1})">⬇️</button>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
        <button type="button" class="navy mini" onclick="QMU.testAclPacket()">🚀 أرسل حزمة اختبار HTTPS (443) و Telnet (23)</button>
        <div id="qmuAclOut" style="margin-top:8px;font-size:0.82rem;font-weight:800;"></div>
      </div>`;
    }
    if (t.id === "U121") {
      return `<div class="pro-card">
        <strong>🏭 معمارية نموذج Purdue لمحطات الكهرباء (Levels 0 – 5) — اضغط أي مستوى لاختبار فهمك:</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:8px;">
          ${[
            ["Level 5 — Enterprise WAN", "بوابة الإنترنت والخدمات السحابية و SAP C4C"],
            ["Level 4 — Enterprise IT", "SAP S/4HANA • FIORI • VERINT • IFS • المكاتب"],
            ["Level 3.5 — OT DMZ 🛡️", "AVEVA PI Historian • CyberArk Jump Host • Data Diode"],
            ["Level 3 — Site Operations", "خوادم SCADA الرئيسية • خادم UDS للمراقبة"],
            ["Level 2 — Area Control", "شاشات HMI وغرفة التحكم المحلية بالمحطة"],
            ["Level 0–1 — Physical & PLC", "المرحّلات، وحدات PLC/RTU، ومحولات الكهرباء ⚡"]
          ].map(([lv, desc], i) => `<button type="button" class="drip-mod-item is-open" style="text-align:start;cursor:pointer;" onclick="QMU.toggleCheck('purdue_${i}')"><strong>${st.checks["purdue_" + i] ? "✅ " : ""}${lv}</strong><div style="font-size:0.78rem;margin-top:4px;">${desc}</div></button>`).join("")}
        </div>
      </div>`;
    }
    if (t.id === "U124") {
      return `<div class="pro-card">
        <strong>🔒 محاكي صمام البيانات أحادي الاتجاه (Unidirectional Data Diode)</strong>
        <p class="subtitle">جرّب إرسال حزمة من شبكة المحطة (OT) إلى المكاتب (IT) مقابل العكس:</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <button type="button" class="navy mini" onclick="QMU.testDiode('ot2it')">📤 أرسل قراءة حرارة المحوّل (OT ➔ IT)</button>
          <button type="button" class="mini" onclick="QMU.testDiode('it2ot')">📥 حاول إرسال أمر تحكم (IT ➔ OT)</button>
        </div>
        <div id="qmuDiodeOut" class="drip-kpi"><strong>جاهز للاختبار — الصمام الضوئي يسمح بالضوء باتجاه واحد فقط!</strong></div>
      </div>`;
    }
    if (t.id === "U140") {
      return `<div class="pro-card">
        <strong>🗺️ خريطة تدفق البيانات الشاملة للأنظمة الثمانية في شركتك (اضغط على أي نظام لفحص ضابطه):</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:12px 0;">
          ${[
            ["1. VERINT", "تشفير AES-256 + حذف مجدول وفق SDAIA PDPL"],
            ["2. SAP C4C", "عزل بيانات المشتركين + حماية OAuth/MFA"],
            ["3. UDS", "توافر عالٍ HA/DR + شهادات mTLS متبادلة"],
            ["4. FFMS", "إدارة أجهزة MDM + قفل ومسح فوري عند الفقدان"],
            ["5. IFS EAM", "مراجعة عقود المقاولين ومنع الحسابات اليتيمة"],
            ["6. SAP & FIORI", "فصل المهام SoD + مراجعة Firefighter + WAF"],
            ["7. CISCO", "802.1X ISE + SSH فقط + عزل VLAN 99"]
          ].map(([nm, note]) => `<button type="button" class="mini navy" onclick="document.getElementById('qmuSys8Out').textContent='🛡️ ' + '${nm}: ${note}'">${nm}</button>`).join(" ➔ ")}
        </div>
        <div id="qmuSys8Out" class="drip-kpi"><strong>اضغط أي نظام أعلاه لعرض نقطة الخطر والضابط الإلزامي أمام المدقق!</strong></div>
      </div>`;
    }
    const stepsMap = {
      U110: st.rfcOrder,
      U108: ["VLAN 10: شبكة المكاتب والموظفين (802.1X)", "VLAN 20: كاميرات CCTV وأنظمة HCIS", "VLAN 50: شبكة الضيوف المعزولة كلياً", "VLAN 99: إدارة سويتشات Cisco عبر SSH/ISE فقط"],
      U128: ["1. رصد الأمر المشبوه عبر Nozomi/Claroty (بدون فصل عشوائي!)", "2. إبلاغ مهندس غرفة التحكم فوراً (السلامة البشرية أولاً)", "3. التحويل للوضع اليدوي الآمن بالمحطة", "4. عزل وصلة IT/OT وحفظ أدلة الحزمة Modbus", "5. التبليغ النظامي لـ NCA وإعداد تقرير الجذور"],
      U130: ["1. طلب صيانة OEM من Siemens/GE عبر تذكرة معتمدة", "2. موافقة مدير أمن OT بمدة محددة (ساعتان فقط JIT)", "3. دخول عبر CyberArk Jump Host بتسجيل فيديو كامل", "4. مصادقة MFA ومراقبة حية من مهندس المحطة", "5. إغلاق آلي للجلسة وتدوير كلمة المرور فوراً"],
      U138: ["1. استلام بلاغ فقدان تابلت FFMS الميداني", "2. إرسال أمر القفل الفوري عبر MDM خلال دقيقتين", "3. سحب رموز الجلسة (Revoke OAuth Tokens) من C4C/UDS", "4. تنفيذ المسح عن بُعد (Remote Wipe) لبيانات المشتركين", "5. تحرير محضر عدم تسرب لـ PDPL وإعادة التخصيص"],
      U139: ["1. تعطل العقدة الأساسية لنظام UDS وقت ذروة الصيف", "2. فحص صحة الشهادات المتبادلة (mTLS) على العقدة الثانوية", "3. التحويل التلقائي (Failover) خلال أقل من 120 ثانية (RTO)", "4. التحقق من صفر فقدان لبلاغات الطوارئ (RPO ≈ 0)"]
    };
    const steps = stepsMap[t.id] || stepsMap.U130;
    return `<div class="pro-card">
      <strong>📋 تسلسل التنفيذ التفاعلي الصحيح (اضغط على كل خطوة لتأكيد إتقانها):</strong>
      <div style="display:flex;flex-direction:column;gap:7px;margin-top:10px;">
        ${steps.map((s, idx) => {
          const ck = Boolean(st.checks[`${t.id}_${idx}`]);
          return `<label class="prov-item" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
            <input type="checkbox" ${ck ? "checked" : ""} onchange="QMU.toggleCheck('${t.id}_${idx}')" />
            <span style="font-size:0.84rem;${ck ? "text-decoration:line-through;opacity:0.75;" : ""}">${esc(s)}</span>
          </label>`;
        }).join("")}
      </div>
    </div>`;
  }

  // 5) TERMINAL, PYTHON SCRIPT, POWER BI CSV & POLICY DIFF (U104, U111, U113, U114, U164, U175, U179)
  function renderTerminalScript(t) {
    if (t.id === "U104") {
      return `<div class="pro-card">
        <strong>🐧 محاكي تقوية خادم لينكس (Linux Hardening Terminal)</strong>
        <p class="subtitle">اكتب أمر تقوية (جرّب: <code>PermitRootLogin no</code> أو <code>ufw enable</code> أو <code>chmod 600 /etc/shadow</code>):</p>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <input id="qmuLinuxCmd" class="input-field ltr-text" style="flex:1;font-family:monospace;" placeholder="sudo ufw enable" />
          <button type="button" class="navy mini" onclick="QMU.runLinuxCmd()">تنفيذ ⚡</button>
        </div>
        <div id="qmuLinuxOut" class="drip-kpi"><strong>CIS Hardening Score: 40% — بانتظار أوامر التقوية!</strong></div>
      </div>`;
    }
    if (t.id === "U114") {
      return `<div class="pro-card">
        <strong>🔍 مقارن إصدارات السياسات (Live Policy Diff)</strong>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0;">
          <textarea id="qmuDiffOld" class="input-field" style="min-height:90px;">طول كلمة المرور: 8 أحرف
المصادقة الثنائية: SMS فقط
مدة الخمول: 60 دقيقة</textarea>
          <textarea id="qmuDiffNew" class="input-field" style="min-height:90px;">طول كلمة المرور: 14 حرفاً (NCA ECC 2-2)
المصادقة الثنائية: FIDO2 / Authenticator المقاوم للتصيد
مدة الخمول: 15 دقيقة تلقائياً</textarea>
        </div>
        <button type="button" class="navy mini" onclick="QMU.runPolicyDiff()">⚡ إظهار الفروقات بالأخضر والأحمر</button>
        <div id="qmuDiffOut" style="margin-top:8px;"></div>
      </div>`;
    }
    if (t.id === "U113") {
      return `<div class="pro-card">
        <strong>📊 مصدّر بيانات Power BI الجاهز للامتثال (NCA ECC &amp; OTCC CSV)</strong>
        <p class="subtitle">يولّد ملف CSV نظيفاً ومرتباً لفتحه مباشرة في Power BI Desktop وبناء لوحة قيادة حية!</p>
        <button type="button" class="navy mini" onclick="QMU.downloadPowerBiCsv()">⬇️ تنزيل ملف PowerBI_NCA_Compliance.csv</button>
      </div>`;
    }
    const templates = {
      U111: `# MADAR GRC Engineer — Orphan Account Detector (HR vs Active Directory)\nimport csv\nhr_active = {"emp101", "emp102", "emp103"}\nad_enabled = {"emp101", "emp102", "emp103", "contractor_99"}\norphans = ad_enabled - hr_active\nprint("NCA ECC 2-2 Orphan Accounts Found:", orphans)\n`,
      U164: `IEEE Citations Ready for Capstone 2027:\n[1] NIST, "Guide to Operational Technology (OT) Security," SP 800-82 Rev. 3, 2023.\n[2] National Cybersecurity Authority (NCA), "Essential Cybersecurity Controls (ECC-2:2024)," Riyadh, 2024.\n[3] R. Anderson, "Security Engineering," 3rd ed., Cambridge / Wiley, 2020.\n`,
      U175: `# ⚡ Energy IT/OT GRC Automation Platform (CS Capstone 2027)\n![NCA ECC](https://img.shields.io/badge/NCA-ECC%20%26%20OTCC-0f4c3a) ![NIST](https://img.shields.io/badge/NIST-800--82r3-1d4ed8)\n\n## Overview\nUnified compliance mapper & automated evidence vault tailored for Saudi Critical Energy Infrastructure.\n`,
      U179: `Title: Automated Unified Control Mapping for Energy IT/OT Infrastructure (NCA OTCC × NIST SP 800-82r3)\nAbstract: This paper presents a lightweight GRC engineering framework reducing audit evidence duplication by 60%...\nI. Introduction\nII. Purdue DMZ & Mapping Architecture\nIII. Evaluation & Results\n`
    };
    const code = templates[t.id] || templates.U111;
    return `<div class="pro-card">
      <strong>💻 مولّد الكود والقوالب الجاهزة للنسخ والتحميل</strong>
      <pre id="qmuGenCode" class="ltr-text" style="background:#090f1d;color:#e2e8f0;padding:12px;border-radius:12px;overflow:auto;font-size:0.78rem;">${esc(code)}</pre>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        <button type="button" class="navy mini" onclick="QMU.copyById('qmuGenCode')">📋 نسخ الكود بالكامل</button>
        <button type="button" class="mini" onclick="QMU.downloadText('${t.id}_madar.txt', document.getElementById('qmuGenCode').textContent)">⬇️ تحميل كملف</button>
      </div>
    </div>`;
  }

  // 6) SAP SoD MATRIX, 5×5 HEATMAP, RACI, UCF, IEC 62443, CERTS COMPARE
  function renderSodMatrix(t) {
    if (t.id === "U132") {
      return `<div class="pro-card">
        <strong>🚨 كاشف تعارضات فصل المهام التفاعلي (SAP SoD Detector)</strong>
        <p class="subtitle">اختر صلاحيتين لموظف واحد في SAP ليكشف لك المحرك فوراً هل بينهما تعارض احتيال مالي:</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
          <select id="qmuSodA" class="input-field">${SAP_TCODES.map((x) => `<option value="${x.code}">${x.code} — ${x.desc}</option>`).join("")}</select>
          <select id="qmuSodB" class="input-field">${SAP_TCODES.map((x, i) => `<option value="${x.code}" ${i === 3 ? "selected" : ""}>${x.code} — ${x.desc}</option>`).join("")}</select>
          <button type="button" class="navy mini" onclick="QMU.checkSod()">🔍 افحص التعارض الآن</button>
        </div>
        <div id="qmuSodOut" class="drip-kpi"><strong>جرّب FK01 + F110 أو ME21N + MIGO واضغط فحص!</strong></div>
      </div>`;
    }
    if (t.id === "U115") {
      return `<div class="pro-card">
        <strong>🔥 خريطة حرارة المخاطر التفاعلية (5×5 Risk Heatmap — اضغط أي مربع لمعاينة مستوى الخطر!)</strong>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:10px 0;text-align:center;font-weight:900;font-size:0.78rem;">
          ${[5, 4, 3, 2, 1].map((imp) => [1, 2, 3, 4, 5].map((lk) => {
            const sc = imp * lk;
            const bg = sc >= 16 ? "#dc2626" : sc >= 10 ? "#ea580c" : sc >= 5 ? "#ca8a04" : "#15803d";
            const tag = (imp === 5 && lk === 4) ? "OEM!" : (imp === 5 && lk === 3) ? "PII" : (imp === 4 && lk === 3) ? "SaaS" : sc;
            return `<button type="button" style="background:${bg};color:#fff;padding:12px 4px;border-radius:8px;border:none;cursor:pointer;font-weight:900;" onclick="document.getElementById('qmuHeatOut').textContent='الأثر ${imp} × الاحتمال ${lk} = درجة الخطر ${sc}/25 (${sc >= 16 ? "حرج — معالجة فورية!" : sc >= 10 ? "عالٍ" : "مقبول مع مراقبة"})'">${tag}</button>`;
          }).join("")).join("")}
        </div>
        <div id="qmuHeatOut" style="font-size:0.8rem;font-weight:800;color:#fde047;">المربع الأحمر (20/25 = OEM!) ينخفض للأصفر (6/25) فور تطبيق CyberArk Jump Host!</div>
      </div>`;
    }
    if (t.id === "U118") {
      return `<div class="pro-card">
        <strong>👥 مصفوفة المسؤوليات التفاعلية (RACI Matrix — قابلة للتصدير)</strong>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
          ${st.raci.map((r) => `
            <div class="prov-item">
              <strong>${esc(r.ctrl)}</strong>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px;font-size:0.76rem;">
                <div><strong>R منفذ:</strong> ${esc(r.R)}</div>
                <div><strong>A مسؤول:</strong> ${esc(r.A)}</div>
                <div><strong>C مستشار:</strong> ${esc(r.C)}</div>
                <div><strong>I مبلّغ:</strong> ${esc(r.I)}</div>
              </div>
            </div>
          `).join("")}
        </div>
        <button type="button" class="navy mini" style="margin-top:8px;" onclick="QMU.downloadText('MADAR_RACI_Matrix.csv','Control,R,A,C,I\\nECC-2-2,IAM,CISO,GRC,HR\\nOTCC-2-11,OT_Cyber,OT_Mgr,GRC,Plant_Mgr\\n')">⬇️ تصدير RACI كملف CSV</button>
      </div>`;
    }
    return `<div class="pro-card">
      <strong>⚖️ ${esc(t.title)} — اختر العنصر للاعتماد:</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:10px;">
        ${(t.id === "U186"
          ? [["ISACA CISA", "الذهب للتدقيق والحوكمة — طلب ضخم في البنوك والطاقة", "الأفضل بعد Security+ لـ IT GRC"],
             ["ISO 27001 Lead Auditor", "تأهيل قيادي لتدقيق أنظمة إدارة أمن المعلومات", "ممتازة للترقية السريعة"],
             ["GIAC GICSP", "الأعلى راتباً وندرة في أمن محطات الكهرباء OT/SCADA", "هدف 2028 بعد دخول فريق OT!"]]
          : t.id === "U129"
            ? [["SL-1 (خطأ بشري)", "حماية أساسية ضد الأخطاء غير المقصودة", "شبكات المراقبة غير الحرجة"],
               ["SL-2 (مهاجم بسيط)", "حماية ضد مهاجم بأدوات متاحة ووقت محدود", "الأنظمة المساعدة"],
               ["SL-3 (مهاجم متقدم) ⭐", "المستوى المستهدف لمحطات التحويل وشبكات SCADA!", "يتطلب عزل DMZ + MFA + Passive IDS"],
               ["SL-4 (دول متقدمة)", "أعلى حماية للمرافق الاستراتيجية السيادية", "Data Diode + مراقبة 24/7"]]
            : [["CTRL-IAM-01 (موحّد)", "NCA ECC 2-2 + ISO A.8.5 + NIST IA-2", "تقليص جهد جمع الأدلة 60%!"],
               ["CTRL-OT-02 (موحّد)", "NCA OTCC 2-11 + IEC 62443 + NIST 800-82", "دليل واحد يغطي 3 مدققين!"],
               ["CTRL-PRIV-03 (موحّد)", "SDAIA PDPL + ISO 27701 + VERINT Policy", "حماية مركز الاتصال من الغرامات"]]).map(([a, b, c], i) => `
          <button type="button" class="drip-mod-item is-open" style="text-align:start;cursor:pointer;" onclick="QMU.toggleCheck('${t.id}_sel_${i}')"><strong>${st.checks[t.id + "_sel_" + i] ? "✅ " : ""}${a}</strong><div style="font-size:0.78rem;margin:4px 0;">${b}</div><div style="font-size:0.74rem;color:#10b981;">🎯 ${c}</div></button>
        `).join("")}
      </div>
    </div>`;
  }

  // 7) STATEFUL WORKBENCHES & VAULTS (U112, U116, U171, U168, U170, U185, etc.)
  function renderVaultTracker(t) {
    if (t.id === "U112") {
      return `<div class="pro-card">
        <strong>🔐 خزنة الأدلة الرقمية ببصمة SHA-256 الحقيقية</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
          <input id="qmuEvTitle" class="input-field" style="flex:1;" placeholder="اسم الدليل (مثلاً: لقطة مراجعة UDS Q2)" />
          <input id="qmuEvCtrl" class="input-field" style="width:140px;" placeholder="الضابط (ECC 2-2)" />
          <button type="button" class="navy mini" onclick="QMU.addEvidence()">+ حفظ ببصمة SHA-256</button>
        </div>
        ${st.vault.map((v) => `
          <div class="prov-item" style="margin-bottom:6px;">
            <div style="display:flex;justify-content:space-between;gap:6px;"><strong>${esc(v.title)}</strong><span class="bt-badge">${esc(v.ctrl)}</span></div>
            <div class="ltr-text" style="font-size:0.7rem;color:#93c5fd;margin-top:3px;">SHA-256: ${esc(v.hash)} • صالح حتى ${esc(v.exp)}</div>
          </div>
        `).join("")}
      </div>`;
    }
    if (t.id === "U171") {
      return `<div class="pro-card">
        <strong>🚀 غرفة عمليات مشروع تخرج علوم الحاسب 2027 (Kanban)</strong>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <input id="qmuKbIn" class="input-field" style="flex:1;" placeholder="أضف مهمة لمشروع التخرج..." />
          <button type="button" class="navy mini" onclick="QMU.addKanban()">+ إضافة</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${[["todo", "📋 قيد الانتظار"], ["doing", "⚡ جاري التنفيذ"], ["done", "✅ مكتمل"]].map(([c, lbl]) => `
            <div class="drip-term-col">
              <strong style="font-size:0.8rem;">${lbl}</strong>
              <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;">
                ${st.kanban.filter((k) => k.col === c).map((k) => `
                  <div class="drip-mod-item" style="font-size:0.76rem;">
                    <div>${esc(k.txt)}</div>
                    <button type="button" class="mini" style="margin-top:4px;" onclick="QMU.advanceKanban('${k.id}')">نقل للمرحلة التالية ←</button>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>`;
    }
    if (t.id === "U170") {
      return `<div class="pro-card">
        <strong>❓ دفتر الأسئلة الصعبة للساعات المكتبية (مرتبط بقاعة الدكتور!)</strong>
        <div style="display:flex;gap:6px;margin:8px 0;">
          <input id="qmuTqIn" class="input-field" style="flex:1;" placeholder="اكتب أي نقطة صعبة تريد سؤال الدكتور عنها..." />
          <button type="button" class="navy mini" onclick="QMU.addToughQ()">+ حفظ السؤال</button>
        </div>
        ${st.toughQs.map((x) => `<div class="prov-item" style="margin-bottom:6px;"><strong>${esc(x.course)}:</strong> ${esc(x.q)}</div>`).join("")}
        <button type="button" class="mini navy" style="margin-top:6px;" onclick="QMU.closeTool();QU && QU.setTab('professor')">👨‍🏫 افتح قاعة الدكتور والساعات المكتبية ←</button>
      </div>`;
    }
    if (t.id === "U168") {
      return `<div class="pro-card">
        <strong>🔖 علامة التوقف الذكية برقم الصفحة (#page=) في الكتب الستة</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-top:8px;">
          ${Object.keys(st.bookmarks).map((code) => `
            <div class="drip-kpi">
              <span>${code}</span>
              <div style="display:flex;gap:6px;align-items:center;">
                <input type="number" min="1" class="input-field" style="width:80px;" value="${st.bookmarks[code]}" onchange="QMU.saveBookmark('${code}', Number(this.value))" />
                <span style="font-size:0.74rem;">صفحة</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>`;
    }
    return `<div class="pro-card">
      <strong>🗂️ ${esc(t.title)}</strong>
      <div style="display:flex;gap:6px;margin:8px 0;">
        <input id="qmuChampIn" class="input-field" style="flex:1;" placeholder="أضف سجلاً جديداً أو ملاحظة..." />
        <button type="button" class="navy mini" onclick="QMU.addChampNote()">+ حفظ في السجل</button>
      </div>
      ${st.champLog.map((x) => `<div class="prov-item" style="margin-bottom:6px;"><strong>${esc(x.date)}:</strong> ${esc(x.note)}</div>`).join("")}
    </div>`;
  }

  // 8) TIMED EXAM DRILLS (U105, U141–U146, U148, U149, U176)
  function renderExamDrill(t) {
    if (t.id === "U105") {
      return `<div class="pro-card">
        <strong>📡 رادار المنافذ والبروتوكولات (SY0-701 + OT Ports)</strong>
        <input class="input-field" style="width:100%;margin:8px 0;" placeholder="ابحث برقم المنفذ أو البروتوكول (مثل 502, SSH, 443, DNP3)..." oninput="document.querySelectorAll('.qmu-port-c').forEach(e=>e.style.display=e.textContent.toLowerCase().includes(this.value.toLowerCase())?'block':'none')" />
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:7px;">
          ${PORTS_40.map(([p, name, note]) => `<div class="drip-mod-item is-open qmu-port-c"><strong class="ltr-text">Port ${p} — ${name}</strong><div style="font-size:0.75rem;margin-top:3px;">${note}</div></div>`).join("")}
        </div>
      </div>`;
    }
    if (t.id === "U144") {
      const idx = st.drillIdx.acr || 0;
      const item = ACRONYMS_BANK[idx % ACRONYMS_BANK.length];
      return `<div class="pro-card" style="text-align:center;">
        <strong>⚡ جولة البرق لاختصارات Security+ (Acronym Blitz)</strong>
        <div style="font-size:2.1rem;font-weight:900;color:#fde047;margin:12px 0;" class="ltr-text">${item[0]}</div>
        <div id="qmuAcrAns" style="display:none;font-size:0.9rem;color:#34d399;font-weight:800;margin-bottom:10px;">${item[1]}</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="mini" onclick="document.getElementById('qmuAcrAns').style.display='block'">👁️ إظهار المعنى الدقيق</button>
          <button type="button" class="navy mini" onclick="QMU.nextDrill('acr')">الاختصار التالي ⚡</button>
        </div>
      </div>`;
    }
    if (t.id === "U176" || t.id === "U145") {
      const idx = st.drillIdx.cap || 0;
      const item = EXAM_QUESTIONS.capstone[idx % EXAM_QUESTIONS.capstone.length];
      return `<div class="pro-card">
        <strong>🎓 ${esc(t.title)}</strong>
        <p style="font-weight:900;font-size:0.94rem;">${esc(item.q)}</p>
        <textarea class="input-field" style="width:100%;min-height:80px;margin:8px 0;" placeholder="اكتب إجابتك التحليلية هنا ثم قارنها بمعيار النقاط المرجعي..."></textarea>
        <button type="button" class="mini" onclick="document.getElementById('qmuRubric').style.display='block'">✅ إظهار معيار التصحيح النموذجي</button>
        <button type="button" class="navy mini" onclick="QMU.nextDrill('cap')">السؤال التالي ←</button>
        <ul id="qmuRubric" style="display:none;margin-top:8px;font-size:0.82rem;color:#34d399;">${item.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`;
    }
    const bank = t.id === "U148" ? EXAM_QUESTIONS.cisa : EXAM_QUESTIONS.sy0;
    const idx = st.drillIdx[t.id] || 0;
    const q = bank[idx % bank.length];
    return `<div class="pro-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>📝 ${esc(t.title)} (سؤال ${(idx % bank.length) + 1}/${bank.length})</strong>
        <span class="bt-badge level">النقاط: ${st.drillScore[t.id] || 0}</span>
      </div>
      <p style="font-weight:900;margin:10px 0;">${esc(q.q)}</p>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${q.opts.map((o, oi) => `<button type="button" class="mini" style="text-align:start;" onclick="QMU.answerExam('${t.id}',${oi},${q.ans},'${esc(q.exp).replace(/'/g, "\\'")}')">${oi + 1}) ${esc(o)}</button>`).join("")}
      </div>
      <div id="qmuExamFb" style="margin-top:10px;font-size:0.82rem;font-weight:800;"></div>
      <button type="button" class="navy mini" style="margin-top:8px;" onclick="QMU.nextDrill('${t.id}')">السؤال التالي ←</button>
    </div>`;
  }

  // 9) SCORING AUDITS & JOB MATCHER (U125, U127, U178, U181, U188, U189)
  function renderChecklistAudit(t) {
    if (t.id === "U188") {
      return `<div class="pro-card">
        <strong>🎯 رادار مطابقة الوصف الوظيفي (GRC / Energy Cyber JD Matcher)</strong>
        <p class="subtitle">الصق وصف أي وظيفة داخلية أو خارجية لحساب نسبة تطابق مهاراتك معها فوراً:</p>
        <textarea id="qmuJdIn" class="input-field" style="width:100%;min-height:90px;">Looking for Energy GRC Analyst with NCA ECC, NCA OTCC, NIST CSF, ISO 27001, CompTIA Security+, SAP SoD, Risk Register, Power BI, and PDPL experience.</textarea>
        <button type="button" class="navy mini" style="margin-top:8px;" onclick="QMU.matchJd()">🔍 احسب نسبة التطابق الآن</button>
        <div id="qmuJdOut" style="margin-top:10px;"></div>
      </div>`;
    }
    const lists = {
      U125: ["قفل جميع منافذ USB فيزيائياً على أجهزة غرفة التحكم", "دخول ببطاقتين (Dual-Factor Badge) لمنطقة المحطة الحساسة", "ربط كاميرات CCTV بمركز المراقبة وتخزين 90 يوماً", "فصل مسار الزوار والمقاولين بسجل مرافقة إلزامي"],
      U127: ["توقيع رقمي مشفر لتحديثات العدادات الذكية (AMI Firmware)", "تشفير قناة الاتصال بين العداد والمجمّع (TLS/AES)", "رصد محاولات التلاعب المادي بالعداد (Tamper Alert)", "فصل شبكة AMI عن نظام الفوترة SAP IS-U عبر DMZ"],
      U178: ["استخدام Prepared Statements لمنع SQL Injection", "تفعيل حماية CSRF وكوكيز HttpOnly/SameSite", "تشفير كلمات المرور بـ Argon2/bcrypt (لا MD5/SHA1!)", "عدم وجود مفاتيح API داخل الكود المصدري أو GitHub"],
      U181: ["الجنسية السعودية والتسجيل في بوابة هدف (طاقات)", "الشهادة ضمن القائمة المعتمدة (CompTIA Security+ معتمدة!)", "عدم سداد جهة العمل لرسوم الاختبار مسبقاً", "رفع الشهادة وإيصال السداد خلال المدة النظامية لاسترداد الرسوم"],
      U189: ["ISC2 Certified in Cybersecurity (CC) — تدريب واختبار مجاني!", "CISA ICS/OT Free Cybersecurity Courses — معتمدة دولياً للطاقة", "Splunk Free + KQL Learning Path — خبرة عملية للـ SIEM", "ServiceNow Personal Developer Instance (PDI) — تدريب GRC حقيقي"]
    };
    const arr = lists[t.id] || lists.U181;
    const done = arr.filter((_, i) => st.checks[`${t.id}_${i}`]).length;
    return `<div class="pro-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>✅ قائمة التدقيق والجاهزية التفاعلية</strong>
        <span class="bt-badge level">${Math.round((done / arr.length) * 100)}% جاهزية (${done}/${arr.length})</span>
      </div>
      ${arr.map((item, i) => `
        <label class="prov-item" style="display:flex;align-items:center;gap:8px;margin-bottom:6px;cursor:pointer;">
          <input type="checkbox" ${st.checks[`${t.id}_${i}`] ? "checked" : ""} onchange="QMU.toggleCheck('${t.id}_${i}')" />
          <span style="font-size:0.84rem;">${esc(item)}</span>
        </label>
      `).join("")}
    </div>`;
  }

  // 10) BOOK SEARCH, GLOSSARY & DRIVE-TO-WORK AUDIO (U163, U166, U167, U169)
  function renderBookSearchAudio(t) {
    if (t.id === "U166") {
      return `<div class="pro-card">
        <strong>📖 قاموس المصطلحات الأمنية والـ GRC الفوري (EN ➔ AR — بدون إنترنت)</strong>
        <input class="input-field" style="width:100%;margin:8px 0;" placeholder="ابحث عن مصطلح (مثل Zero Trust, Attestation, Data Diode)..." oninput="QMU.filterGlossary(this.value)" />
        <div id="qmuGlossList">${GLOSSARY_AR.map(([term, def]) => `<div class="prov-item" style="margin-bottom:6px;"><strong class="ltr-text">${term}</strong><div style="font-size:0.8rem;margin-top:3px;">${def}</div></div>`).join("")}</div>
      </div>`;
    }
    if (t.id === "U169") {
      return `<div class="pro-card">
        <strong>🚗 مذكرة «زبدة الأسبوع» الصوتية للاستماع في السيارة</strong>
        <p class="subtitle">يقرأ لك أهم زبدات المواد الست متتالية بالصوت لتثبيتها في طريق الدوام!</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="navy mini" onclick="QMU.playWeeklyZobdaAudio()">▶️ تشغيل الزبدة الصوتية الآن</button>
          <button type="button" class="mini" onclick="window.speechSynthesis && window.speechSynthesis.cancel()">⏹️ إيقاف الصوت</button>
        </div>
      </div>`;
    }
    return `<div class="pro-card">
      <strong>🔎 بحث شامل عبر فهارس وزبدات الكتب الجامعية الستة</strong>
      <input class="input-field" style="width:100%;margin:8px 0;" placeholder="ابحث عن أي مفهوم (مثل NIST, TLS, OTCC, Buffer, Purdue)..." oninput="QMU.searchAllBooks(this.value)" />
      <div id="qmuBookSearchOut" style="font-size:0.82rem;color:var(--muted);">اكتب أي كلمة للبحث الفوري في جميع المواد الست!</div>
    </div>`;
  }

  // 11) PRINTABLE & COPYABLE CAREER / CAPSTONE BUILDERS
  function renderCareerBuilder(t) {
    const contentMap = {
      U147: "ورقة مراجعة الصفحة الواحدة لليلة الاختبار:\n• المنافذ: SSH 22 | HTTPS 443 | LDAPS 636 | Modbus 502 | DNP3 20000\n• المعادلات: SLE = AV × EF | ALE = SLE × ARO\n• الأدلة RFC 3227: Cache → RAM → Swap → Disk → Tapes\n• الطاقة السعودية: NCA ECC-2:2024 + OTCC-1:2022 + CSCC + HCIS + PDPL",
      U183: "عنوان LinkedIn المقترح:\nCS Senior ('27) | CompTIA Security+ | Energy Sector IT/OT GRC (NCA ECC, OTCC, CSCC, NIST 800-82r3 & SAP SoD)\n\nنبذة احترافية:\nطالب علوم حاسب (دفعة 2027) وخبرة عملية في قطاع الطاقة والكهرباء مع الأنظمة الحية (SAP, FIORI, C4C, VERINT, CISCO, IFS, FFMS, UDS) وبناء أتمتة الامتثال للضوابط السعودية والدولية.",
      U184: "نص احترافي للتفاوض عند النقل الداخلي لفريق الأمن السيبراني:\n«شكراً لثقتكم بانضمامي لفريق GRC والأمن السيبراني. نظراً لخبرتي المسبقة بأنظمة الشركة الـ 8 وحصولي على CompTIA Security+ وإتقاني لضوابط NCA ECC/OTCC، أتطلع لمواءمة الدرجة والراتب مع سلم وظائف الأمن السيبراني المعتمد في الشركة.»",
      U190: "خارطة طريق 5 سنوات في قطاع الطاقة (2027–2032):\n• 2027: IT/OT GRC Analyst (Security+ + التخرج + النقل الداخلي)\n• 2029: Senior Energy GRC Specialist (CISA + ISO 27001 LA)\n• 2031: OT Security & Governance Lead (GIAC GICSP + IEC 62443)\n• 2032+: مدير حوكمة وأمن طاقة (Energy Cyber / GRC Manager)"
    };
    const txt = contentMap[t.id] || `${t.title}\n\n• التطبيق العملي: ${t.ex}\n• العائد المباشر: ${t.ben}\n• الجدولة المعتمدة: الترم ${t.term} • الأسبوع ${t.week} (${t.unlockLabel || t.unlockIso})`;
    return `<div class="pro-card">
      <strong>📄 ${esc(t.title)} — جاهز للنسخ والطباعة</strong>
      <textarea id="qmuBuilderTxt" class="input-field" style="width:100%;min-height:150px;margin:8px 0;">${esc(txt)}</textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="navy mini" onclick="QMU.copyById('qmuBuilderTxt')">📋 نسخ النص</button>
        <button type="button" class="mini" onclick="window.print()">🖨️ طباعة / حفظ PDF</button>
      </div>
    </div>`;
  }

  // ===================== PUBLIC API =====================
  window.QMU = {
    init(b) {
      bridge = b;
      applyGlobalEffects();
    },
    openTool,
    closeTool,
    setAmber(v) { st.amberPct = v; save(); applyGlobalEffects(); rerenderModal(); },
    togglePdfDark() { st.pdfDark = !st.pdfDark; save(); applyGlobalEffects(); rerenderModal(); toast(st.pdfDark ? "🌙 تم تفعيل الوضع الليلي لقارئ PDF!" : "☀️ تم إيقاف الوضع الليلي للـ PDF.", "ok"); },
    toggleZeroBeep() { st.zeroBeep = !st.zeroBeep; save(); applyGlobalEffects(); rerenderModal(); },
    toggleGamma() { toggleGamma40Hz(); },
    flashAmber() {
      document.body.style.boxShadow = "inset 0 0 0 8px rgba(234,179,8,0.75)";
      setTimeout(() => { document.body.style.boxShadow = ""; }, 700);
    },
    toggleStretchTimer() {
      if (stretchIv) { clearInterval(stretchIv); stretchIv = null; rerenderModal(); return; }
      stretchIv = setInterval(() => {
        if (stretchSecs > 0) stretchSecs--;
        const d = document.getElementById("qmuStretchDisp");
        if (d) d.textContent = `${String(Math.floor(stretchSecs / 60)).padStart(2, "0")}:${String(stretchSecs % 60).padStart(2, "0")}`;
        if (stretchSecs === 0) { clearInterval(stretchIv); stretchIv = null; window.QMU.flashAmber(); toast("💧 حان وقت الاستراحة وشرب الماء وتمدد الظهر!", "ok"); }
      }, 1000);
      rerenderModal();
    },
    resetStretch(mins) { if (stretchIv) { clearInterval(stretchIv); stretchIv = null; } stretchSecs = mins * 60; rerenderModal(); },
    auditCisco() {
      const txt = (document.getElementById("qmuCiscoIn") || {}).value || "";
      const hits = [];
      if (/telnet/i.test(txt)) hits.push("🔴 خطير: بروتوكول Telnet مفعّل! استبدله بـ `transport input ssh` (NCA ECC 2-5).");
      if (/enable password/i.test(txt)) hits.push("🔴 خطير: كلمة سر غير مشفرة! استخدم `enable secret` بدلاً منها.");
      if (/community public/i.test(txt)) hits.push("🟠 تنبيه: SNMP عام (public)! رقّ إلى SNMPv3 مع تشفير AES.");
      if (/ip http server/i.test(txt)) hits.push("🟠 تنبيه: واجهة HTTP غير مشفرة مفعّلة! أوقفها بـ `no ip http server`.");
      const out = document.getElementById("qmuCiscoOut");
      if (out) out.innerHTML = hits.length ? hits.map((h) => `<div class="prov-item" style="margin-bottom:5px;font-size:0.8rem;">${h}</div>`).join("") : `<div style="color:#10b981;font-weight:900;">✅ إعداد نظيف وآمن وفق NCA ECC 2-5!</div>`;
    },
    filterTcodes(q) {
      const s = (q || "").trim().toLowerCase();
      const box = document.getElementById("qmuTcodeList");
      if (!box) return;
      box.innerHTML = SAP_TCODES.filter((x) => !s || (`${x.code} ${x.desc} ${x.ctrl}`).toLowerCase().includes(s)).map((x) => `
        <div class="prov-item" style="margin-bottom:6px;"><strong class="ltr-text">${x.code} (${x.risk})</strong> — ${x.desc}<div style="font-size:0.74rem;color:#10b981;">🛡️ ${x.ctrl}</div></div>
      `).join("");
    },
    signContract() {
      const nm = ((document.getElementById("qmuSignName") || {}).value || "").trim();
      if (!nm) return toast("اكتب اسمك أولاً!", "warn");
      st.contractName = nm; st.contractSigned = true; save(); rerenderModal(); toast("✍️ تم توقيع عقد الالتزام الأكاديمي!", "ok");
    },
    calcCidr() {},
    checkCidr() {
      const p = Number((document.getElementById("qmuCidrSel") || {}).value || 26);
      const g = Number((document.getElementById("qmuCidrGuess") || {}).value || 0);
      const ans = Math.pow(2, 32 - p) - 2;
      const out = document.getElementById("qmuCidrOut");
      if (out) out.innerHTML = g === ans ? `<span style="color:#10b981;">✅ إجابة عبقرية! في /${p} يوجد بالضبط ${ans} مضيفاً صالحاً!</span>` : `<span style="color:#f59e0b;">❌ الصحيح لـ /${p} هو <strong>${ans}</strong> مضيفاً (2^${32 - p} − 2).</span>`;
    },
    calcSle() {
      const av = Number((document.getElementById("qmuAv") || {}).value || 0);
      const ef = Number((document.getElementById("qmuEf") || {}).value || 0) / 100;
      const aro = Number((document.getElementById("qmuAro") || {}).value || 0);
      const sle = Math.round(av * ef), ale = Math.round(sle * aro);
      const out = document.getElementById("qmuSleOut");
      if (out) out.innerHTML = `<strong>SLE = ${sle.toLocaleString()} ريال • ALE = ${ale.toLocaleString()} ريال سنوياً</strong>`;
    },
    calcRoi() {
      const c = Math.max(1, Number((document.getElementById("qmuRoiCost") || {}).value || 1));
      const g = Number((document.getElementById("qmuRoiGain") || {}).value || 0);
      const roi = Math.round(((g - c) / c) * 100);
      const out = document.getElementById("qmuRoiOut");
      if (out) out.innerHTML = `<strong style="color:${roi > 0 ? "#10b981" : "#ef4444"};">العائد المالي (ROSI/ROI) = ${roi.toLocaleString()}% — صافي الربح السنوي ${(g - c).toLocaleString()} ريال!</strong>`;
    },
    calcVerint() {
      const days = Number((document.getElementById("qmuVerintType") || {}).value || 90);
      const out = document.getElementById("qmuVerintOut");
      if (out) out.innerHTML = `<strong>السياسة المعتمدة: حذف آلي مجدول بعد ${days} يوماً + تشفير AES-256 + إثبات حذف لمدقق PDPL.</strong>`;
    },
    calcFinalNeed() {
      const cur = Number((document.getElementById("qmuCurPts") || {}).value || 0);
      const out = document.getElementById("qmuFinalOut");
      const nAplus = Math.max(0, 95 - cur), nA = Math.max(0, 90 - cur), nBp = Math.max(0, 85 - cur);
      if (out) out.innerHTML = `<strong>لضمان A+ (95): تحتاج ${nAplus}/40 • لـ A (90): تحتاج ${nA}/40 • لـ B+ (85): تحتاج ${nBp}/40</strong>`;
    },
    calcCaffeine() {
      const h = Number((document.getElementById("qmuSleepH") || {}).value || 4);
      const cut = (h - 8 + 24) % 24;
      const lbl = cut >= 12 ? `${cut === 12 ? 12 : cut - 12}:00 م` : `${cut || 12}:00 ص`;
      const out = document.getElementById("qmuCafOut");
      if (out) out.innerHTML = `<strong>☕ آخر فنجان قهوة مسموح: الساعة ${lbl} لضمان نوم عميق بعد محاضرات الفجر!</strong>`;
    },
    calcPacer() {
      const p = Number((document.getElementById("qmuPages") || {}).value || 1200);
      const w = Math.max(1, Number((document.getElementById("qmuWks") || {}).value || 12));
      const pw = Math.ceil(p / w), pd = Math.ceil(pw / 5);
      const out = document.getElementById("qmuPacerOut");
      if (out) out.innerHTML = `<strong>المطلوب: ${pw} صفحة أسبوعياً (~${pd} صفحة فقط في كل يوم دراسة من الأحد للخميس!).</strong>`;
    },
    startWpm() { wpmStart = Date.now(); const o = document.getElementById("qmuWpmOut"); if (o) o.textContent = "⏱️ المؤقت يعمل الآن... اقرأ الفقرة ثم اضغط انتهيت!"; },
    stopWpm(words) {
      if (!wpmStart) return;
      const secs = Math.max(1, (Date.now() - wpmStart) / 1000);
      const wpm = Math.round((words / secs) * 60);
      const o = document.getElementById("qmuWpmOut");
      if (o) o.textContent = `🚀 سرعتك الحالية: ${wpm} كلمة/دقيقة (${secs.toFixed(1)} ثانية)!`;
      wpmStart = 0;
    },
    addCeu(n) { st.ceus.secplus += n; save(); rerenderModal(); toast(`+${n} نقاط CEU مسجلة!`, "ok"); },
    calcOutage() { const o = document.getElementById("qmuBiaOut"); if (o) o.innerHTML = "<strong>⚡ تقدير BIA: توقف 30 دقيقة لـ 50,000 مشترك = أثر تنظيمي حرج + خسارة تشغيلية متوقعة > 1.8 مليون ريال!</strong>"; },
    moveAcl(a, b) { const tmp = st.aclOrder[a]; st.aclOrder[a] = st.aclOrder[b]; st.aclOrder[b] = tmp; save(); rerenderModal(); },
    testAclPacket() {
      const denyAllIdx = st.aclOrder.findIndex((r) => r.proto === "ANY");
      const httpsIdx = st.aclOrder.findIndex((r) => r.proto.includes("443"));
      const out = document.getElementById("qmuAclOut");
      if (out) out.innerHTML = denyAllIdx < httpsIdx
        ? `<span style="color:#ef4444;">🔴 خطأ Shadow Rule! قاعدة DENY ANY تسبق ALLOW HTTPS فتمنع وصول موظفي SAP Fiori!</span>`
        : `<span style="color:#10b981;">✅ ترتيب احترافي! HTTPS 443 مرّت بنجاح، و Telnet 23 حُظرت فوراً!</span>`;
    },
    testDiode(dir) {
      const out = document.getElementById("qmuDiodeOut");
      if (out) out.innerHTML = dir === "ot2it"
        ? `<strong style="color:#10b981;">✅ عبرت حزمة قراءة المحوّل من OT إلى PI Historian (DMZ 3.5) بأمان!</strong>`
        : `<strong style="color:#ef4444;">🚫 مرفوض فيزيائياً! لا يوجد ليزر عكسي في Data Diode — مستحيل اختراق المحطة من IT!</strong>`;
    },
    toggleCheck(k) { st.checks[k] = !st.checks[k]; save(); rerenderModal(); },
    runLinuxCmd() {
      const cmd = ((document.getElementById("qmuLinuxCmd") || {}).value || "").toLowerCase();
      const out = document.getElementById("qmuLinuxOut");
      if (!out) return;
      if (cmd.includes("permitrootlogin") || cmd.includes("ufw") || cmd.includes("chmod") || cmd.includes("ssh")) {
        out.innerHTML = `<strong style="color:#10b981;">✅ أمر تقوية ممتاز! ارتفع CIS Hardening Score إلى 92% لخادم UDS!</strong>`;
      } else {
        out.innerHTML = `<strong style="color:#f59e0b;">💡 جرّب أوامر مثل: <code>PermitRootLogin no</code> أو <code>sudo ufw enable</code> أو <code>chmod 600 /etc/shadow</code>.</strong>`;
      }
    },
    runPolicyDiff() {
      const o = ((document.getElementById("qmuDiffOld") || {}).value || "").split("\n");
      const n = ((document.getElementById("qmuDiffNew") || {}).value || "").split("\n");
      const box = document.getElementById("qmuDiffOut");
      if (!box) return;
      const lines = [];
      const max = Math.max(o.length, n.length);
      for (let i = 0; i < max; i++) {
        if (o[i] === n[i]) lines.push(`<div style="opacity:0.7;">  ${esc(n[i] || "")}</div>`);
        else {
          if (o[i]) lines.push(`<div style="background:rgba(239,68,68,0.18);color:#fca5a5;padding:2px 6px;">- ${esc(o[i])}</div>`);
          if (n[i]) lines.push(`<div style="background:rgba(16,185,129,0.18);color:#6ee7b7;padding:2px 6px;">+ ${esc(n[i])}</div>`);
        }
      }
      box.innerHTML = lines.join("");
    },
    downloadPowerBiCsv() {
      const csv = "Control_ID,Framework,Domain,Status,Compliance_Pct,Owner\nECC-2-2,NCA ECC-2:2024,IAM,Compliant,95,IAM Team\nOTCC-2-11,NCA OTCC-1:2022,Remote OEM,In Progress,75,OT Cyber\nPDPL-VERINT,SDAIA PDPL,Retention,Compliant,90,DPO\nSAP-SOD-01,NCA CSCC,Financial SoD,Review,85,GRC Team\n";
      window.QMU.downloadText("PowerBI_NCA_Compliance.csv", csv);
    },
    checkSod() {
      const a = (document.getElementById("qmuSodA") || {}).value;
      const b = (document.getElementById("qmuSodB") || {}).value;
      const key1 = `${a}+${b}`, key2 = `${b}+${a}`;
      const hit = SAP_SOD_PAIRS[key1] || SAP_SOD_PAIRS[key2];
      const out = document.getElementById("qmuSodOut");
      if (!out) return;
      if (a === b) out.innerHTML = `<strong>اختر صلاحيتين مختلفتين لفحص التعارض!</strong>`;
      else if (hit) out.innerHTML = `<strong style="color:#f87171;">${hit.level} ${hit.msg}</strong><div style="font-size:0.78rem;color:#34d399;margin-top:4px;">🛡️ العلاج: ${hit.fix}</div>`;
      else out.innerHTML = `<strong style="color:#10b981;">✅ لا يوجد تعارض SoD مالي مباشر بين ${a} و ${b} (يُكتفى بالمراجعة الدورية).</strong>`;
    },
    async addEvidence() {
      const title = ((document.getElementById("qmuEvTitle") || {}).value || "").trim();
      const ctrl = ((document.getElementById("qmuEvCtrl") || {}).value || "NCA ECC").trim();
      if (!title) return toast("اكتب اسم الدليل أولاً!", "warn");
      let hashHex = Math.random().toString(16).slice(2) + Date.now().toString(16);
      try {
        if (window.crypto && window.crypto.subtle) {
          const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(title + "|" + Date.now()));
          hashHex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
        }
      } catch (e) {}
      st.vault.unshift({ id: "EV-" + (st.vault.length + 1), title, ctrl, hash: hashHex, exp: "2027-06-30" });
      save(); rerenderModal(); toast("🔐 تم توثيق الدليل ببصمة SHA-256!", "ok");
    },
    addKanban() {
      const v = ((document.getElementById("qmuKbIn") || {}).value || "").trim();
      if (!v) return;
      st.kanban.push({ id: "K" + Date.now(), col: "todo", txt: v }); save(); rerenderModal();
    },
    advanceKanban(id) {
      const k = st.kanban.find((x) => x.id === id);
      if (!k) return;
      k.col = k.col === "todo" ? "doing" : k.col === "doing" ? "done" : "todo";
      save(); rerenderModal();
    },
    addToughQ() {
      const q = ((document.getElementById("qmuTqIn") || {}).value || "").trim();
      if (!q) return;
      st.toughQs.unshift({ course: "سؤال للساعات المكتبية", q }); save(); rerenderModal();
    },
    saveBookmark(code, pg) { st.bookmarks[code] = pg; save(); toast(`🔖 تم حفظ التوقف عند صفحة ${pg} في ${code}!`, "ok"); },
    addChampNote() {
      const v = ((document.getElementById("qmuChampIn") || {}).value || "").trim();
      if (!v) return;
      st.champLog.unshift({ date: new Date().toISOString().slice(0, 10), note: v }); save(); rerenderModal();
    },
    nextDrill(k) { st.drillIdx[k] = (st.drillIdx[k] || 0) + 1; save(); rerenderModal(); },
    answerExam(tid, pick, ans, exp) {
      const fb = document.getElementById("qmuExamFb");
      if (pick === ans) {
        st.drillScore[tid] = (st.drillScore[tid] || 0) + 10; save();
        if (fb) fb.innerHTML = `<span style="color:#10b981;">✅ إجابة صحيحة (+10 نقاط)! ${exp}</span>`;
      } else if (fb) {
        fb.innerHTML = `<span style="color:#f87171;">❌ ليست الأدق — الصحيح: ${exp}</span>`;
      }
    },
    matchJd() {
      const txt = ((document.getElementById("qmuJdIn") || {}).value || "").toLowerCase();
      const mySkills = ["nca ecc", "nca otcc", "nist", "iso 27001", "security+", "sap", "sod", "risk", "power bi", "pdpl", "scada", "ot", "hcis", "cisco", "verint"];
      const matched = mySkills.filter((k) => txt.includes(k));
      const pct = Math.min(100, Math.round((matched.length / Math.max(4, matched.length + 1)) * 100));
      const out = document.getElementById("qmuJdOut");
      if (out) out.innerHTML = `<div class="drip-kpi"><strong style="color:#10b981;">🎯 نسبة تطابقك مع الوظيفة: ${pct}%!</strong><div style="font-size:0.78rem;margin-top:4px;">المهارات المتطابقة: ${matched.map((m) => m.toUpperCase()).join(" • ")}</div></div>`;
    },
    filterGlossary(q) {
      const s = (q || "").trim().toLowerCase();
      const box = document.getElementById("qmuGlossList");
      if (box) box.innerHTML = GLOSSARY_AR.filter(([a, b]) => !s || (`${a} ${b}`).toLowerCase().includes(s)).map(([a, b]) => `<div class="prov-item" style="margin-bottom:6px;"><strong class="ltr-text">${a}</strong><div style="font-size:0.8rem;">${b}</div></div>`).join("");
    },
    playWeeklyZobdaAudio() {
      const txt = "زبدة أسبوعك الجامعي في مَدار: أولاً، الضابط التعويضي يحمي محطات الكهرباء عند تأجيل ترقيع SCADA. ثانياً، خادم PI Historian يُوضع في الطبقة ثلاثة فاصلة خمسة DMZ. ثالثاً، في SAP يُمنع جمع صلاحية إنشاء المورد مع صلاحية الدفع الآلي تطبيقاً لفصل المهام.";
      if (window.QuinqueAudio && window.QuinqueAudio.speak) {
        window.QuinqueAudio.speak(txt, "ar-SA", 0.96);
        return;
      }
      if (!("speechSynthesis" in window)) return toast("الصوت غير متاح في هذا المتصفح.", "warn");
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = "ar-SA"; u.rate = 0.96;
      window.speechSynthesis.speak(u);
      toast("🚗 تم تشغيل زبدة الأسبوع الصوتية!", "ok");
    },
    searchAllBooks(q) {
      const s = (q || "").trim().toLowerCase();
      const box = document.getElementById("qmuBookSearchOut");
      if (!box || !s) return;
      const courses = (window.QUINQUE_UNI_DATA && window.QUINQUE_UNI_DATA.COURSES) || [];
      const hits = [];
      courses.forEach((c) => (c.chapters || []).forEach((ch) => {
        const hay = `${c.code} ${ch.titleAr} ${ch.titleEn} ${(ch.zobda || []).join(" ")}`.toLowerCase();
        if (hay.includes(s)) hits.push(`<div class="prov-item" style="margin-bottom:5px;"><strong>${c.code} • ${esc(ch.num)}</strong>: ${esc(ch.titleAr)}</div>`);
      }));
      box.innerHTML = hits.length ? hits.slice(0, 12).join("") : "لا توجد نتائج مطابقة لهذا المصطلح.";
    },
    copyById(id) {
      const el = document.getElementById(id);
      const txt = el ? (el.value !== undefined ? el.value : el.textContent) : "";
      navigator.clipboard.writeText(txt).then(() => toast("✅ تم النسخ بنجاح!", "ok"));
    },
    downloadText(fname, text) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
      a.download = fname; a.click();
      toast(`⬇️ تم تنزيل ${fname}!`, "ok");
    }
  };
})();
