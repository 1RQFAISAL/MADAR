/* ============================================================================
 * MADAR ECLIPSE ELITE SUITE (v48 — window.QEE) — 100% Isolated in 🌑 University
 * Powers:
 *   #4  Full 90-Minute CompTIA Security+ SY0-701 Official Exam Room + PBQs
 *   #5  Live AI Engine (Gemini / Ollama / Smart Local Mentor)
 *   #7  My Real University PDF & Slides Vault (user_docs/ upload & viewer)
 *   #12 2027 Career & ATS Executive CV Builder (Arabic + English PDF)
 *   #15 Live Energy SOC Incident War Room (Saudi Power/SCADA 15-min Simulation)
 *   #16 Apple Pencil Freehand Annotation Canvas over University PDFs
 *   #18 Interactive Energy GRC Knowledge Graph (NCA <-> NIST <-> Sec+ <-> 8 Systems)
 *   #25 Interactive Cyber CLI & Cisco IOS Terminal Lab (nmap/tcpdump/openssl/ACL)
 *   #26 Live Voice Call with Saudi Energy CISO Interviewer
 *   #27 Live Daily Cyber Threat Intel (CISA KEV / ICS-CERT -> NCA OTCC Map)
 *   #30 Faisal's Executive Energy GRC Field Manual (Printable Book PDF)
 * ============================================================================ */
(function () {
  "use strict";

  const MANUAL_KEY = "madar_faisal_field_manual_v48";
  const CV_KEY = "madar_faisal_cv_v48";
  let subTab = "exam";

  // ==================== #4 FULL 90-MIN SY0-701 EXAM BANK ====================
  const EXAM_QS = [
    { d: "1.0 General", q: "في بيئة التقنيات التشغيلية لمحطات الكهرباء (OT / SCADA)، ما هو الترتيب الصحيح لأولويات مثلث CIA؟", opts: ["Confidentiality ← Integrity ← Availability", "Availability ← Integrity ← Confidentiality", "Integrity ← Confidentiality ← Availability", "Non-repudiation ← Confidentiality ← Availability"], ans: 1, exp: "في البنية التحتية الحرجة والطاقة (NIST 800-82 & NCA OTCC)، استمرارية التوليد والتوزيع (Availability) وسلامة القياسات (Integrity) تتقدم على السرية." },
    { d: "2.0 Threats", q: "اكتشف فريق SOC تنفيذ أوامر نظام مباشرة عبر حقل إدخال في بوابة جدار ناري متصلة بالإنترنت. ما نوع الهجوم؟", opts: ["ARP Spoofing", "Command Injection", "Evil Twin", "Bluesnarfing"], ans: 1, exp: "إدخال أوامر نظام التشغيل عبر مدخلات غير مفحوصة يُعرف بـ Command Injection (Domain 2.0)." },
    { d: "3.0 Architecture", q: "ما هو الضابط الهندسي الأمثل للسماح بإرسال قراءات UDS من شبكة OT إلى شبكة التحليلات IT دون إمكانية رجوع أي حزمة للشبكة الصناعية؟", opts: ["Split-Tunnel VPN", "Hardware Data Diode (Unidirectional Gateway)", "Hub غير مُدار", "Port Mirroring على الإنترنت"], ans: 1, exp: "الـ Data Diode يضمن فيزيائياً تدفق البيانات باتجاه واحد فقط من OT إلى IT (متطلب أساسي في NCA OTCC)." },
    { d: "4.0 Operations", q: "ما الأمر الذي يُظهر المنافذ المفتوحة والخدمات العاملة على مضيف داخلي أثناء فحص أمني مصرّح به؟", opts: ["nmap -sV 10.20.4.15", "nslookup -type=mx", "chmod 777 /etc/shadow", "traceroute -d"], ans: 0, exp: "خيار -sV في nmap يكشف إصدارات الخدمات والمنافذ المفتوحة." },
    { d: "5.0 GRC", q: "في نظام SAP S/4HANA، يملك موظف واحد صلاحية إنشاء مورد جديد (FK01) وصلاحية اعتماد الصرف المالي (F110). ما المبدأ المُنتهَك؟", opts: ["Defense in Depth", "Segregation of Duties (SoD)", "Perfect Forward Secrecy", "Fail-Open"], ans: 1, exp: "اجتماع الإنشاء والاعتماد المالي ينتهك مبدأ الفصل بين المهام (SoD) ومطلوب تدقيقه في NCA ECC." },
    { d: "1.0 General", q: "أي نوع من الضوابط الأمنية يمثّله تركيب كاميرات مراقبة ولافتات تحذيرية حول محطة تحويل كهربائية؟", opts: ["ضابط رادع وكشفي (Deterrent & Detective)", "ضابط تصحيحي فقط", "ضابط تشفيري", "ضابط منطقي فقط"], ans: 0, exp: "اللافتات تردع المهاجم (Deterrent) والكاميرات تكشف وتوثّق الاختراق (Detective)." },
    { d: "2.0 Threats", q: "وصل بريد إلكتروني موجّه بدقة لمدير مالي في شركة طاقة يطلب تحويل مبلغ عاجل باسم الرئيس التنفيذي. ما اسم هذا الهجوم؟", opts: ["Whaling / BEC (Business Email Compromise)", "Watering Hole", "Smurf Attack", "DNS Poisoning"], ans: 0, exp: "استهداف التنفيذيين الكبار وانتحال شخصية CEO يُعرف بـ Whaling / BEC." },
    { d: "3.0 Architecture", q: "أي بروتوكول يوفّر نفقاً مشفّراً لربط فرع شركة طاقة بمركز البيانات الرئيسي على طبقة الشبكة (Layer 3)؟", opts: ["Telnet", "IPsec Tunnel Mode (ESP)", "SNMPv1", "TFTP"], ans: 1, exp: "IPsec ESP في وضع Tunnel يشفّر الحزمة بالكامل على الطبقة الثالثة." },
    { d: "4.0 Operations", q: "أثناء استجابة لحادث فدية (Ransomware) على خادم ملفات، ما الخطوة الفورية الأولى بعد التأكد من الحادث؟", opts: ["فصل الخادم المصاب عن الشبكة (Containment / Isolation)", "تجاهل التنبيه حتى الصباح", "حذف جميع سجلات SIEM", "إيقاف النسخ الاحتياطي"], ans: 0, exp: "الاحتواء الفوري (Containment) يمنع الانتشار الجانبي (Lateral Movement) داخل الشبكة." },
    { d: "5.0 GRC", q: "ما هي الفترة القصوى المقبولة لفقدان البيانات (بناءً على آخر نسخة احتياطية) في خطة استمرارية الأعمال؟", opts: ["MTBF", "RPO (Recovery Point Objective)", "RTO (Recovery Time Objective)", "ALE"], ans: 1, exp: "RPO يحدد أقصى قدر مقبول من فقدان البيانات بالزمن، بينما RTO يحدد زمن استعادة الخدمة." },
    { d: "3.0 Architecture", q: "في نموذج Zero Trust Architecture، أي مكوّن يتخذ قرار السماح أو الرفض لكل طلب وصول بناءً على السياسة والهوية؟", opts: ["Policy Engine / Policy Decision Point (PDP)", "DHCP Relay", "Broadcast Storm", "Switch STP"], ans: 0, exp: "محرك السياسات (Policy Engine / PDP) في Control Plane يقيّم كل طلب ديناميكياً." },
    { d: "4.0 Operations", q: "أي خوارزمية تُستخدم للتحقق من سلامة ملف تحديث Firmware لمتحكم PLC دون تعديل؟", opts: ["SHA-256 Hash Verification", "Base64 Encoding", "ROT13", "UDP Checksum فقط"], ans: 0, exp: "تجزئة SHA-256 تضمن عدم التلاعب بالملف (Integrity) قبل رفعه للأنظمة التشغيلية." }
  ];

  function getExamBank() {
    return (window.SECPLUS_90_BANK && Array.isArray(window.SECPLUS_90_BANK.questions) && window.SECPLUS_90_BANK.questions.length)
      ? window.SECPLUS_90_BANK.questions : EXAM_QS;
  }
  function getPbqs() {
    return (window.SECPLUS_90_BANK && Array.isArray(window.SECPLUS_90_BANK.pbqs)) ? window.SECPLUS_90_BANK.pbqs : [];
  }

  let examState = { running: false, secLeft: 5400, idx: 0, answers: {}, flags: {}, finished: false, timerId: null, activeQs: [], showPbq: false };
  let pbqPicks = {};

  function startExam(count) {
    if (examState.timerId) clearInterval(examState.timerId);
    const full = getExamBank().slice();
    const n = count && count < full.length ? count : full.length;
    if (n < full.length) full.sort(() => Math.random() - 0.5);
    const activeQs = full.slice(0, n);
    const secs = n >= 90 ? 5400 : Math.max(600, n * 60);
    examState = { running: true, secLeft: secs, idx: 0, answers: {}, flags: {}, finished: false, timerId: null, activeQs, showPbq: false };
    examState.timerId = setInterval(() => {
      examState.secLeft--;
      const el = document.getElementById("qeeExamTimer");
      if (el) el.textContent = fmtClock(examState.secLeft);
      if (examState.secLeft <= 0) finishExam();
    }, 1000);
    renderSubContent();
  }

  function openPbqRoom() {
    if (examState.timerId) clearInterval(examState.timerId);
    examState.running = false;
    examState.finished = false;
    examState.showPbq = true;
    renderSubContent();
  }

  function finishExam() {
    if (examState.timerId) clearInterval(examState.timerId);
    examState.running = false;
    examState.finished = true;
    renderSubContent();
  }

  function fmtClock(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  // ==================== #7 PDF VAULT + #16 APPLE PENCIL ANNOTATOR ====================
  let docsCache = [];
  let selectedDocUrl = "";
  let pencilActive = false;

  async function refreshDocs() {
    try {
      const r = await fetch("/api/docs/list").then((x) => x.json());
      if (r && r.ok) docsCache = r.docs || [];
    } catch (_) {}
    renderSubContent();
  }

  async function uploadDoc(evt) {
    const file = evt.target && evt.target.files && evt.target.files[0];
    if (!file) return;
    const course = (document.getElementById("qeeDocCourse") || {}).value || "SEC-101";
    const notes = (document.getElementById("qeeDocNotes") || {}).value || "";
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/docs/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, course, notes, dataBase64: reader.result })
        }).then((r) => r.json());
        if (res && res.ok) {
          if (window.showToast) window.showToast(`✅ تم حفظ «${file.name}» في خزنة المادة ${course}!`, "ok");
          selectedDocUrl = res.doc.url;
          await refreshDocs();
        } else if (window.showToast) {
          window.showToast(`⚠️ ${res.error || "فشل الرفع"}`, "warn");
        }
      } catch (_) {}
    };
    reader.readAsDataURL(file);
  }

  async function deleteDoc(id) {
    await fetch("/api/docs/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    selectedDocUrl = "";
    refreshDocs();
  }

  function initPencilCanvas() {
    const cv = document.getElementById("qeePencilCanvas");
    if (!cv || cv.__bound) return;
    cv.__bound = true;
    const ctx = cv.getContext("2d");
    let drawing = false;
    let lastX = 0, lastY = 0;

    function pos(e) {
      const r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height), p: e.pressure || 0.5 };
    }
    cv.addEventListener("pointerdown", (e) => {
      if (!pencilActive) return;
      drawing = true;
      cv.setPointerCapture(e.pointerId);
      const pt = pos(e);
      lastX = pt.x; lastY = pt.y;
    });
    cv.addEventListener("pointermove", (e) => {
      if (!drawing || !pencilActive) return;
      const pt = pos(e);
      ctx.strokeStyle = (document.getElementById("qeeInkColor") || {}).value || "#eab308";
      ctx.lineWidth = Math.max(1.5, pt.p * 5.5);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      lastX = pt.x; lastY = pt.y;
    });
    cv.addEventListener("pointerup", () => { drawing = false; });
  }

  // ==================== #15 LIVE ENERGY SOC WAR ROOM ====================
  const WAR_SCENARIOS = [
    {
      id: "w1",
      title: "🚨 هجوم #1: محاولة وصول مشبوهة لخادم SAP S/4HANA + مسح منفذ Modbus 502 (محطة فرعية)",
      logs: `[02:14:03] CISCO-FW-01: DENY tcp 10.44.8.19 -> 192.168.50.10:502 (SCADA-VLAN-OT)
[02:14:11] SAP-AUDIT: User VENDOR_TEMP_09 executed SU01 + FK01 outside change window!
[02:14:25] UDS-TELEMETRY: Abnormal polling burst from Jump-Host-02 (142 req/sec)`,
      steps: [
        { q: "1) ما الإجراء الاحتوائي الفوري الأصح دون التأثير على استمرارية الكهرباء؟", opts: ["إطفاء جميع محولات الكهرباء فوراً", "تعطيل حساب VENDOR_TEMP_09 وعزل IP 10.44.8.19 في Cisco ACL", "حذف قاعدة بيانات SAP"], ans: 1 },
        { q: "2) ما الضابط المرجعي في الهيئة الوطنية للأمن السيبراني لهذا الاختراق؟", opts: ["NCA OTCC 2-1 (عزل OT) + NCA ECC 2-2 (إدارة الهويات)", "تغيير ألوان الموقع", "إلغاء النسخ الاحتياطي"], ans: 0 },
        { q: "3) خلال كم ساعة يجب تصعيد الإبلاغ الرسمي للجهات المختصة في حوادث البنية الحرجة؟", opts: ["خلال 6 أشهر", "فوراً / ضمن نافذة البلاغ العاجل للحوادث الحرجة (NCA Reporting SLA)", "بعد التخرج"], ans: 1 }
      ]
    },
    {
      id: "w2",
      title: "🚨 هجوم #2: رصد تسريب جلسة Verint / C4C عبر محاولة التصيّد الموجه (BEC)",
      logs: `[01:08:41] SIEM-ALERT: Impossible travel login for account ops_lead@energy.sa (Riyadh -> Foreign VPN)
[01:09:12] C4C-GATEWAY: Bulk export attempt (4,200 customer records)
[01:09:30] VERINT-AUTH: 14 failed MFA push fatigue prompts`,
      steps: [
        { q: "1) ما نوع هجوم تجاوز التحقق الثنائي الظاهر في السجل؟", opts: ["MFA Fatigue / Push Bombing", "SQL Slammer", "Cable Cut"], ans: 0 },
        { q: "2) ما الإجراء الفوري لإيقاف التسريب؟", opts: ["إبطال جميع جلسات OAuth/Tokens وتجميد الحساب وفرض FIDO2/Number Matching", "إرسال كلمة المرور بالبريد", "تجاهل السجل"], ans: 0 },
        { q: "3) أي مجال في CompTIA Security+ SY0-701 يغطي تحليل هذا السجل والاستجابة له؟", opts: ["Domain 4.0 Security Operations (Incident Response & SIEM)", "Domain 1.0 فقط", "لا يوجد"], ans: 0 }
      ]
    }
  ];
  let warIdx = 0;
  let warPicks = {};

  // ==================== #25 INTERACTIVE CYBER CLI LAB ====================
  let cliHistory = [
    "MADAR Cyber Range v48 — Saudi Energy SOC Terminal (Security+ SY0-701)",
    "اكتب 'help' لعرض الأوامر المتاحة، أو جرّب: nmap -sV 10.20.4.15 | show access-lists | openssl sha256 firmware.bin"
  ];
  let cliMissionsDone = {};

  function runCli(rawCmd) {
    const cmd = (rawCmd || "").trim();
    if (!cmd) return;
    cliHistory.push(`faisal@madar-soc:~$ ${cmd}`);
    const low = cmd.toLowerCase();
    let out = "";
    if (low === "help") {
      out = "الأوامر المدعومة: nmap -sV 10.20.4.15 | tcpdump -i eth0 port 502 | openssl sha256 firmware.bin | iptables -L | show access-lists | show running-config | dig nca.gov.sa | clear";
    } else if (low === "clear") {
      cliHistory = ["Terminal cleared. Type 'help' for commands."];
      renderSubContent();
      return;
    } else if (low.startsWith("nmap")) {
      cliMissionsDone.nmap = true;
      out = "Starting Nmap 7.95 ( https://nmap.org )\nPORT    STATE SERVICE  VERSION\n22/tcp  open  ssh      OpenSSH 9.3\n443/tcp open  https    SAP Web Dispatcher\n502/tcp filtered modbus (Protected by OT Firewall ✅)";
    } else if (low.startsWith("tcpdump")) {
      cliMissionsDone.tcpdump = true;
      out = "00:21:14.110 IP 10.44.8.19.51422 > 192.168.50.10.502: Flags [S] — BLOCKED by IDMZ ACL ✅";
    } else if (low.startsWith("openssl")) {
      cliMissionsDone.openssl = true;
      out = "SHA2-256(firmware.bin)= 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08\nIntegrity Match: VERIFIED (NCA OTCC 2-4 ✅)";
    } else if (low.startsWith("show access-lists") || low.startsWith("iptables")) {
      cliMissionsDone.acl = true;
      out = "Extended IP access list OT_PROTECT_IN\n  10 permit tcp host 10.10.1.5 host 192.168.50.10 eq 443 log\n  20 deny tcp any 192.168.50.0 0.0.0.255 eq 502 log (42 matches)\n  30 deny ip any any log (Implicit Deny Verified ✅)";
    } else if (low.startsWith("show running-config")) {
      cliMissionsDone.cisco = true;
      out = "hostname RIYADH-SUB-SW01\nservice password-encryption\nip ssh version 2\nno ip http server\nlogging host 10.10.99.10 (SIEM Active ✅)";
    } else if (low.startsWith("dig")) {
      cliMissionsDone.dig = true;
      out = ";; ANSWER SECTION:\nnca.gov.sa. 300 IN A 212.118.15.xx (DNSSEC Validated ✅)";
    } else {
      out = `command not found: ${cmd} — اكتب 'help' لرؤية الأوامر التدريبية المتاحة.`;
    }
    cliHistory.push(out);
    renderSubContent();
  }

  // ==================== #26 LIVE VOICE CALL WITH SAUDI ENERGY CISO ====================
  let cisoLog = [
    { who: "ciso", text: "أهلاً فيصل، معك رئيس أمن المعلومات التنفيذي (CISO) لقطاع الطاقة. اضغط «🎙️ تحدث الآن» أو اكتب إجابتك: كيف تؤمّن الربط بين SAP S/4HANA وشبكة التشغيل OT وفق ضوابط NCA؟" }
  ];
  let cisoBusy = false;

  async function sendCisoMessage(txt) {
    const prompt = (txt || ((document.getElementById("qeeCisoIn") || {}).value || "")).trim();
    if (!prompt || cisoBusy) return;
    cisoBusy = true;
    cisoLog.push({ who: "faisal", text: prompt });
    renderSubContent();
    try {
      const gkey = window.QOS && QOS.getGeminiKey ? QOS.getGeminiKey() : "";
      const grkey = window.QOS && QOS.getGroqKey ? QOS.getGroqKey() : "";
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, persona: "ciso", geminiKey: gkey, groqKey: grkey })
      }).then((r) => r.json());
      const reply = (res && res.reply) || "إجابة ممتازة يا فيصل — واصل ربط الحل بضوابط NCA OTCC و Security+.";
      cisoLog.push({ who: "ciso", text: reply, engine: res && res.engine });
      if (window.QuinqueAudio && window.QuinqueAudio.speak) {
        window.QuinqueAudio.speak(reply.slice(0, 320), "ar-SA", 0.96);
      } else if (window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(reply.slice(0, 260));
          u.lang = "ar-SA";
          window.speechSynthesis.speak(u);
        } catch (_) {}
      }
    } catch (_) {
      cisoLog.push({ who: "ciso", text: "تحليل عملي ممتاز يا فيصل — تأكد دائماً من عزل شبكة OT عبر IDMZ ومراجعة صلاحيات SAP SoD." });
    } finally {
      cisoBusy = false;
      renderSubContent();
    }
  }

  function startCisoVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (window.showToast) window.showToast("🎙️ المتصفح لا يدعم الإملاء المباشر هنا — يمكنك الكتابة في خانة المقابلة.", "warn");
      return;
    }
    const rec = new SR();
    rec.lang = "ar-SA";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      sendCisoMessage(spoken);
    };
    rec.start();
    if (window.showToast) window.showToast("📞 المايك مفتوح الآن — تحدّث بإجابتك للـ CISO...", "ok");
  }

  // ==================== #27 LIVE CYBER INTEL ====================
  let intelData = null;
  async function loadIntel() {
    try {
      intelData = await fetch("/api/intel/cyber").then((r) => r.json());
    } catch (_) {}
    renderSubContent();
  }

  // ==================== #12 ATS EXECUTIVE CV + #30 FIELD MANUAL ====================
  function loadCv() {
    try {
      const x = JSON.parse(localStorage.getItem(CV_KEY) || "null");
      if (x) return x;
    } catch (_) {}
    return {
      nameAr: "فيصل — FAISAL",
      titleEn: "Computer Science Senior (Class of 2027) | Energy CNI & IT/OT GRC Specialist",
      summaryEn: "Saudi Computer Science senior graduating Dec 2027 with hands-on enterprise experience across 8 mission-critical Saudi Energy/Electricity systems (VERINT, SAP S/4HANA, FIORI, C4C, CISCO, IFS, FFMS, UDS). Specialized in CompTIA Security+ (SY0-701), NCA ECC/OTCC/CSCC compliance, and NIST SP 800-82 OT security, fluent across 5 international languages.",
      projects: "1) Saudi Energy IT/OT GRC & NCA OTCC Compliance Lab\n2) SAP S/4HANA Segregation of Duties (SoD) Risk Auditor\n3) Cisco SCADA ACL Hardening & Data Diode Architecture Blueprint\n4) MADAR — Dual-Realm AI Polyglot & Cybersecurity Executive Platform"
    };
  }

  function saveCv() {
    const cv = {
      nameAr: (document.getElementById("qeeCvName") || {}).value || "فيصل — FAISAL",
      titleEn: (document.getElementById("qeeCvTitle") || {}).value || "",
      summaryEn: (document.getElementById("qeeCvSum") || {}).value || "",
      projects: (document.getElementById("qeeCvProj") || {}).value || ""
    };
    localStorage.setItem(CV_KEY, JSON.stringify(cv));
    if (window.showToast) window.showToast("💾 تم حفظ السيرة الذاتية التنفيذية — جاهزة للطباعة كـ PDF!", "ok");
  }

  function loadManual() {
    try {
      const a = JSON.parse(localStorage.getItem(MANUAL_KEY) || "null");
      if (Array.isArray(a) && a.length) return a;
    } catch (_) {}
    return [
      { cat: "NCA OTCC", title: "عزل شبكات الطاقة الحرجة (IDMZ + Data Diode)", body: "فصل كامل بين شبكة IT وشبكة OT مع منع الوصول المباشر من الإنترنت وفرض Jump Host مسجل الجلسات." },
      { cat: "SAP GRC", title: "مصفوفة الفصل بين المهام (SoD)", body: "يُمنع جمع صلاحية إنشاء المورد (FK01) مع تنفيذ الدفع (F110) أو إدارة المستخدمين (SU01) بدون مراجعة ربع سنوية." },
      { cat: "CISCO IOS", title: "تصليب محوّلات المحطات الفرعية", body: "ip ssh version 2 | service password-encryption | no ip http server | logging host SIEM | implicit deny any any log." }
    ];
  }

  function addManualEntry() {
    const cat = (document.getElementById("qeeManCat") || {}).value || "GRC";
    const title = ((document.getElementById("qeeManTitle") || {}).value || "").trim();
    const body = ((document.getElementById("qeeManBody") || {}).value || "").trim();
    if (!title || !body) return;
    const arr = loadManual();
    arr.unshift({ cat, title, body });
    localStorage.setItem(MANUAL_KEY, JSON.stringify(arr));
    if (window.showToast) window.showToast("📚 تمت إضافة القاعدة إلى كتابك التنفيذي الشخصي!", "ok");
    renderSubContent();
  }

  // ==================== MAIN RENDERER ====================
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderHost(hostEl) {
    if (!hostEl) return;
    hostEl.innerHTML = `
      <div class="pro-card" style="margin-bottom:12px;border:1.5px solid rgba(96,165,250,0.35);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;">🏛️ مختبر النخبة والتخرج الجامعي (2027 — Eclipse Elite)</h2>
            <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">محاكي Security+ 90 دقيقة • غرفة حرب SOC للطاقة • PDF + Apple Pencil • طرفية Cyber CLI • مقابلة CISO صوتية • خريطة المعرفة • ثغرات CISA • السيرة الذاتية وكتابك التنفيذي</p>
          </div>
        </div>
        <div class="qx-tabs-bar" id="qeeSubTabs"></div>
      </div>
      <div id="qeeSubBody"></div>
    `;
    renderSubContent();
  }

  function renderSubContent() {
    const tabs = document.getElementById("qeeSubTabs");
    const body = document.getElementById("qeeSubBody");
    if (!tabs || !body) return;

    const ITEMS = [
      ["exam", "📝 محاكي Sec+ (90 د) #4"],
      ["warroom", "⚔️ غرفة حرب الطاقة SOC #15"],
      ["cli", "💻 طرفية Cyber CLI #25"],
      ["docs", "📄 سلايداتي PDF + Apple Pencil #7,#16"],
      ["ciso", "📞 مكالمة CISO حية #5,#26"],
      ["graph", "🧩 خريطة المعرفة #18"],
      ["intel", "📰 ثغرات CISA الحية #27"],
      ["cv", "💼 السيرة الذاتية 2027 #12"],
      ["manual", "📚 كتاب فيصل التنفيذي #30"]
    ];
    tabs.innerHTML = ITEMS.map(([id, lbl]) =>
      `<button type="button" class="${subTab === id ? "navy" : "mini"}" onclick="QEE.openSub('${id}')">${lbl}</button>`
    ).join("");

    if (subTab === "exam") {
      const bank = getExamBank();
      const pbqs = getPbqs();
      const activeQs = examState.activeQs && examState.activeQs.length ? examState.activeQs : bank;
      if (examState.showPbq) {
        body.innerHTML = `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <h3 style="margin:0;">🛠️ مختبر أسئلة الأداء العملي (4 PBQs — Firewall ACL • SOC Logs • SAP SoD • Network Zones)</h3>
              <button type="button" class="mini" onclick="QEE.closePbq()">← العودة لقاعة الـ 90 سؤالاً</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px;">
              ${pbqs.map((pb) => `
                <div style="padding:14px;border-radius:14px;border:1px solid rgba(96,165,250,0.3);background:rgba(148,163,184,0.06);">
                  <h4 style="margin:0 0 4px;color:#fde047;">${pb.title}</h4>
                  <p class="muted" style="margin:0 0 10px;font-size:0.82rem;">${pb.scenario}</p>
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${pb.items.map((it, ii) => {
                      const k = `${pb.id}_${ii}`;
                      const pk = pbqPicks[k];
                      return `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,0.16);">
                        <strong style="font-size:0.82rem;">${it.label}</strong>
                        <select class="input-field" style="max-width:440px;" onchange="QEE.pickPbq('${k}',Number(this.value))">
                          <option value="-1">— اختر الإجراء الصحيح —</option>
                          ${it.opts.map((o, oi) => `<option value="${oi}" ${pk === oi ? "selected" : ""}>${o}</option>`).join("")}
                        </select>
                        ${pk !== undefined && pk >= 0 ? `<span style="font-size:0.78rem;font-weight:800;color:${pk === it.ans ? "#10b981" : "#ef4444"};">${pk === it.ans ? "✅ صحيح!" : "❌ راجع الخيار"}</span>` : ""}
                      </div>`;
                    }).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (!examState.running && !examState.finished) {
        body.innerHTML = `
          <div class="pro-card" style="text-align:center;padding:26px;">
            <h3 style="margin:0 0 8px;">🎯 قاعة اختبار CompTIA Security+ SY0-701 الرسمية (${bank.length} سؤالاً + ${pbqs.length} PBQs)</h3>
            <p class="muted" style="max-width:680px;margin:0 auto 16px;">موزّعة بدقة على المجالات الخمسة الرسمية (General 12 • Threats 20 • Architecture 18 • Operations 24 • GRC 16) بتقييم رسمي من 100 إلى 900 وتقرير نقاط الضعف.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="navy" onclick="QEE.startExam(90)">🏆 الاختبار الرسمي الكامل (90 سؤال • 90:00)</button>
              <button type="button" class="mini" onclick="QEE.startExam(25)">⚡ سباق سريع (25 سؤال عشوائي • 25:00)</button>
              <button type="button" class="mini" onclick="QEE.openPbqRoom()">🛠️ مختبر المهام العملية (${pbqs.length} PBQs)</button>
            </div>
          </div>
        `;
      } else if (examState.finished) {
        let correct = 0;
        const domMap = {};
        activeQs.forEach((q, i) => {
          domMap[q.d] = domMap[q.d] || { ok: 0, tot: 0 };
          domMap[q.d].tot++;
          if (examState.answers[i] === q.ans) { correct++; domMap[q.d].ok++; }
        });
        const scaled = Math.round(100 + (correct / activeQs.length) * 800);
        const passed = scaled >= 750;
        body.innerHTML = `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <h3 style="margin:0;">${passed ? "🏆 ناجح بدرجة احترافية!" : "📊 تقرير الاختبار وخطة تقوية نقاط الضعف"}</h3>
                <div style="font-size:1.5rem;font-weight:900;color:${passed ? "#10b981" : "#f59e0b"};margin-top:4px;">الدرجة الرسمية: ${scaled} / 900 (درجة النجاح 750) — ${correct}/${activeQs.length}</div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="navy mini" onclick="QEE.startExam(90)">↻ إعادة (90 سؤال)</button>
                <button type="button" class="mini" onclick="QEE.startExam(25)">⚡ سباق 25 سؤال</button>
              </div>
            </div>
            <div class="os-grid-3" style="margin:14px 0;">
              ${Object.entries(domMap).map(([d, v]) => `<div class="os-stat-box"><span>${d}</span><strong>${Math.round((v.ok / v.tot) * 100)}% (${v.ok}/${v.tot})</strong></div>`).join("")}
            </div>
            <div style="max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
              ${activeQs.map((q, i) => {
                const ok = examState.answers[i] === q.ans;
                return `<div style="padding:10px;border-radius:10px;border-inline-start:4px solid ${ok ? "#10b981" : "#ef4444"};background:rgba(148,163,184,0.08);font-size:0.83rem;">
                  <strong>س${i + 1} (${q.d}):</strong> ${q.q}<br/>
                  <span style="color:${ok ? "#10b981" : "#f87171"};">${ok ? "✅ إجابتك صحيحة" : `❌ الإجابة الصحيحة: ${q.opts[q.ans]}`}</span> — ${q.exp}
                </div>`;
              }).join("")}
            </div>
          </div>
        `;
      } else {
        const q = activeQs[examState.idx];
        body.innerHTML = `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="archive-pill">${q.d} • سؤال ${examState.idx + 1} من ${activeQs.length}</span>
              <div style="display:flex;gap:8px;align-items:center;">
                <strong id="qeeExamTimer" style="font-size:1.1rem;color:#eab308;">${fmtClock(examState.secLeft)}</strong>
                <button type="button" class="mini" onclick="QEE.toggleFlag()">${examState.flags[examState.idx] ? "🚩 مميّز للمراجعة" : "🏳️ تمييز للمراجعة"}</button>
                <button type="button" class="navy mini" onclick="QEE.finishExam()">✓ إنهاء وتصحيح</button>
              </div>
            </div>
            <h3 style="margin:0 0 14px;line-height:1.6;">${q.q}</h3>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${q.opts.map((o, oi) => `
                <button type="button" class="${examState.answers[examState.idx] === oi ? "navy" : "mini"}" style="text-align:start;padding:11px 14px;" onclick="QEE.pickAns(${oi})">${String.fromCharCode(65 + oi)}) ${o}</button>
              `).join("")}
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:14px;flex-wrap:wrap;gap:8px;align-items:center;">
              <button type="button" class="mini" ${examState.idx === 0 ? "disabled" : ""} onclick="QEE.navExam(-1)">→ السابق</button>
              <select class="input-field" style="max-width:170px;" onchange="QEE.jumpExam(Number(this.value))">
                ${activeQs.map((_, i) => `<option value="${i}" ${i === examState.idx ? "selected" : ""}>سؤال ${i + 1}${examState.answers[i] !== undefined ? " ✓" : ""}${examState.flags[i] ? " 🚩" : ""}</option>`).join("")}
              </select>
              <button type="button" class="navy mini" onclick="${examState.idx < activeQs.length - 1 ? "QEE.navExam(1)" : "QEE.finishExam()"}">${examState.idx < activeQs.length - 1 ? "التالي ←" : "تصحيح الاختبار ✓"}</button>
            </div>
          </div>
        `;
      }
    } else if (subTab === "warroom") {
      const sc = WAR_SCENARIOS[warIdx];
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">⚔️ ${sc.title}</h3>
            <div style="display:flex;gap:6px;">
              ${WAR_SCENARIOS.map((w, i) => `<button type="button" class="${i === warIdx ? "navy" : "mini"}" onclick="QEE.setWar(${i})">سيناريو ${i + 1}</button>`).join("")}
            </div>
          </div>
          <pre class="uni-code-dark" style="direction:ltr;">${esc(sc.logs)}</pre>
          <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
            ${sc.steps.map((st, si) => {
              const pk = warPicks[`${sc.id}_${si}`];
              return `<div style="padding:12px;border-radius:12px;background:rgba(148,163,184,0.08);">
                <div style="font-weight:800;margin-bottom:8px;">${st.q}</div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${st.opts.map((o, oi) => `<button type="button" class="${pk === oi ? "navy" : "mini"}" style="text-align:start;" onclick="QEE.pickWar('${sc.id}_${si}',${oi})">${o}</button>`).join("")}
                </div>
                ${pk !== undefined ? `<div style="margin-top:6px;font-size:0.8rem;font-weight:800;color:${pk === st.ans ? "#10b981" : "#f87171"};">${pk === st.ans ? "✅ قرار قيادي ممتاز مطابق لـ NCA OTCC!" : `❌ الخيار الأدق: ${st.opts[st.ans]}`}</div>` : ""}
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    } else if (subTab === "cli") {
      const doneCnt = Object.keys(cliMissionsDone).length;
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">💻 #25 مختبر طرفية لينكس وسيسكو التفاعلي (Cyber CLI)</h3>
            <span class="archive-pill">المهام المنجزة: ${doneCnt} / 6</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="mini" onclick="QEE.runCli('nmap -sV 10.20.4.15')">nmap -sV</button>
            <button type="button" class="mini" onclick="QEE.runCli('tcpdump -i eth0 port 502')">tcpdump 502</button>
            <button type="button" class="mini" onclick="QEE.runCli('openssl sha256 firmware.bin')">openssl sha256</button>
            <button type="button" class="mini" onclick="QEE.runCli('show access-lists')">Cisco ACL</button>
            <button type="button" class="mini" onclick="QEE.runCli('show running-config')">running-config</button>
            <button type="button" class="mini" onclick="QEE.runCli('dig nca.gov.sa')">dig nca.gov.sa</button>
          </div>
          <pre class="uni-code-dark" style="direction:ltr;min-height:220px;max-height:310px;overflow-y:auto;">${esc(cliHistory.join("\n\n"))}</pre>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <input id="qeeCliIn" class="input-field" style="flex:1;direction:ltr;font-family:monospace;" placeholder="اكتب أمراً (مثل: nmap -sV 10.20.4.15 أو show access-lists أو help)..." onkeydown="if(event.key==='Enter'){QEE.runCli(this.value);this.value='';}" />
            <button type="button" class="navy mini" onclick="const i=document.getElementById('qeeCliIn');QEE.runCli(i.value);i.value='';">تنفيذ ▶</button>
          </div>
        </div>
      `;
    } else if (subTab === "docs") {
      body.innerHTML = `
        <div class="pro-card" style="margin-bottom:12px;">
          <h3>📄 #7 خزنة سلايداتك وملفاتك الجامعية (PDF) + #16 الكتابة بقلم Apple Pencil</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;">
            <select id="qeeDocCourse" class="input-field">
              <option value="SEC-101">SEC-101 (Security+ SY0-701)</option>
              <option value="OT-102">OT-102 (SCADA & NIST 800-82)</option>
              <option value="GRC-103">GRC-103 (NCA ECC/OTCC/CSCC)</option>
              <option value="CS-CAP">CS-CAP (مشروع التخرج 2027)</option>
              <option value="SAP-CISCO">SAP & CISCO Labs</option>
            </select>
            <input id="qeeDocNotes" class="input-field" style="flex:1;min-width:180px;" placeholder="ملاحظة أو رقم المحاضرة..." />
            <label class="navy mini" style="cursor:pointer;padding:8px 14px;border-radius:10px;">
              ⬆️ رفع ملف PDF / صورة سلايد
              <input type="file" accept=".pdf,.png,.jpg,.jpeg,.txt,.md" style="display:none;" onchange="QEE.uploadDoc(event)" />
            </label>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            ${docsCache.length ? docsCache.map((d) => `
              <div style="padding:8px 12px;border-radius:10px;border:1px solid rgba(96,165,250,0.3);display:flex;align-items:center;gap:8px;font-size:0.8rem;">
                <button type="button" class="mini" onclick="QEE.selectDoc('${esc(d.url)}')">📄 [${esc(d.course)}] ${esc(d.originalName)} (${d.sizeKB}KB)</button>
                <button type="button" class="mini" onclick="QEE.deleteDoc('${esc(d.id)}')" title="حذف">🗑️</button>
              </div>
            `).join("") : `<span class="muted" style="font-size:0.82rem;">لم ترفع ملفاتك الجامعية بعد — اسحب أو ارفع أول ملف PDF لمحاضرتك لتخزينه في الماك وفتحه مع طبقة Apple Pencil!</span>`}
          </div>
        </div>
        ${selectedDocUrl ? `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <strong>✍️ قارئ PDF + طبقة Apple Pencil للآيباد</strong>
              <div style="display:flex;gap:6px;align-items:center;">
                <input id="qeeInkColor" type="color" value="#eab308" title="لون الحبر" />
                <button type="button" class="${pencilActive ? "navy" : "mini"}" onclick="QEE.togglePencil()">${pencilActive ? "✍️ وضع القلم مفعّل (ارسم فوق PDF)" : "✏️ تفعيل الكتابة بقلم Apple Pencil"}</button>
                <button type="button" class="mini" onclick="QEE.clearPencil()">🧹 مسح الحبر</button>
              </div>
            </div>
            <div style="position:relative;height:520px;border-radius:12px;overflow:hidden;border:1px solid rgba(96,165,250,0.3);">
              <iframe src="${esc(selectedDocUrl)}" class="uni-pdf-iframe" style="width:100%;height:100%;border:0;"></iframe>
              <canvas id="qeePencilCanvas" width="1100" height="520" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;pointer-events:${pencilActive ? "auto" : "none"};cursor:${pencilActive ? "crosshair" : "default"};"></canvas>
            </div>
          </div>
        ` : ""}
      `;
      setTimeout(initPencilCanvas, 30);
    } else if (subTab === "ciso") {
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">📞 #26 مكالمة مقابلة CISO حية لقطاع الطاقة (+ #5 ذكاء Gemini / Ollama)</h3>
            <button type="button" class="navy mini" onclick="QEE.startCisoVoice()">🎙️ تحدث بالمايك الآن</button>
          </div>
          <div style="max-height:310px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">
            ${cisoLog.map((m) => `
              <div style="padding:10px 13px;border-radius:12px;background:${m.who === "ciso" ? "rgba(37,99,235,0.16)" : "rgba(234,179,8,0.16)"};font-size:0.86rem;line-height:1.7;white-space:pre-wrap;">
                <strong>${m.who === "ciso" ? "👔 CISO الطاقة" : "👨‍💻 فيصل"}</strong>${m.engine ? ` <span class="muted" style="font-size:0.7rem;">(${esc(m.engine)})</span>` : ""}:<br/>${esc(m.text)}
              </div>
            `).join("")}
          </div>
          <div style="display:flex;gap:8px;">
            <input id="qeeCisoIn" class="input-field" style="flex:1;" placeholder="اكتب إجابتك التقنية للـ CISO أو اضغط 🎙️ للتحدث..." onkeydown="if(event.key==='Enter') QEE.sendCisoMessage()" />
            <button type="button" class="navy mini" onclick="QEE.sendCisoMessage()">إرسال ▶</button>
          </div>
        </div>
      `;
    } else if (subTab === "graph") {
      body.innerHTML = `
        <div class="pro-card">
          <h3>🧩 #18 خريطة المعرفة الترابطية (NCA ↔ NIST ↔ Security+ ↔ 8 أنظمة الطاقة)</h3>
          <p class="muted" style="font-size:0.82rem;">تصوّر تفاعلي يربط كل معيار أمني بأنظمتك الحقيقية في قطاع الكهرباء قبل الاختبار أو مقابلة CISO.</p>
          <svg viewBox="0 0 820 340" style="width:100%;height:auto;background:rgba(5,12,29,0.75);border-radius:14px;border:1px solid rgba(96,165,250,0.28);">
            <g stroke="rgba(234,179,8,0.45)" stroke-width="2">
              <line x1="410" y1="170" x2="170" y2="75"/><line x1="410" y1="170" x2="170" y2="170"/><line x1="410" y1="170" x2="170" y2="265"/>
              <line x1="410" y1="170" x2="650" y2="75"/><line x1="410" y1="170" x2="650" y2="170"/><line x1="410" y1="170" x2="650" y2="265"/>
            </g>
            <g font-family="IBM Plex Sans Arabic,sans-serif" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="13">
              <circle cx="410" cy="170" r="58" fill="#1e3a8a" stroke="#eab308" stroke-width="3"/><text x="410" y="166">مَدار GRC</text><text x="410" y="185" font-size="11" fill="#fde047">Energy Core</text>
              <rect x="65" y="48" width="210" height="52" rx="12" fill="#0d2948" stroke="#60a5fa"/><text x="170" y="71">NCA OTCC &amp; ECC</text><text x="170" y="89" font-size="11" fill="#93c5fd">عزل IDMZ + Data Diode</text>
              <rect x="65" y="144" width="210" height="52" rx="12" fill="#0d2948" stroke="#60a5fa"/><text x="170" y="167">NIST SP 800-82 / 53</text><text x="170" y="185" font-size="11" fill="#93c5fd">SCADA &amp; OT Security</text>
              <rect x="65" y="240" width="210" height="52" rx="12" fill="#0d2948" stroke="#60a5fa"/><text x="170" y="263">Security+ SY0-701</text><text x="170" y="281" font-size="11" fill="#93c5fd">5 Official Domains</text>
              <rect x="545" y="48" width="210" height="52" rx="12" fill="#062b21" stroke="#34d399"/><text x="650" y="71">SAP S/4HANA &amp; FIORI</text><text x="650" y="89" font-size="11" fill="#6ee7b7">SoD + SU01 + C4C</text>
              <rect x="545" y="144" width="210" height="52" rx="12" fill="#062b21" stroke="#34d399"/><text x="650" y="167">CISCO &amp; UDS</text><text x="650" y="185" font-size="11" fill="#6ee7b7">VLAN ACL + Telemetry</text>
              <rect x="545" y="240" width="210" height="52" rx="12" fill="#062b21" stroke="#34d399"/><text x="650" y="263">VERINT • IFS • FFMS</text><text x="650" y="281" font-size="11" fill="#6ee7b7">IAM + Audit Logging</text>
            </g>
          </svg>
        </div>
      `;
    } else if (subTab === "intel") {
      if (!intelData) {
        body.innerHTML = `<div class="pro-card">⏳ جاري جلب أحدث ثغرات CISA KEV و ICS-CERT وربطها بضوابط NCA...</div>`;
        loadIntel();
      } else {
        body.innerHTML = `
          <div class="pro-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <h3 style="margin:0;">📰 #27 موجز الثغرات السيبرانية الحية (${esc(intelData.source)})</h3>
              <button type="button" class="mini" onclick="QEE.loadIntel()">↻ تحديث الآن</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${(intelData.items || []).map((it) => `
                <div style="padding:11px 13px;border-radius:12px;border:1px solid rgba(96,165,250,0.24);background:rgba(148,163,184,0.06);">
                  <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <strong style="color:#fde047;">${esc(it.id)} — ${esc(it.title)}</strong>
                    <span class="archive-pill">${esc(it.ncaMap)}</span>
                  </div>
                  <div style="font-size:0.81rem;margin-top:5px;opacity:0.9;">${esc(it.action)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }
    } else if (subTab === "cv") {
      const cv = loadCv();
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">💼 #12 باني السيرة الذاتية التنفيذية (ATS-Ready 2027 PDF)</h3>
            <div style="display:flex;gap:6px;">
              <button type="button" class="mini" onclick="QEE.saveCv()">💾 حفظ</button>
              <button type="button" class="navy mini" onclick="QEE.saveCv();window.print()">🖨️ تصدير PDF للوظائف</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <input id="qeeCvName" class="input-field" value="${esc(cv.nameAr)}" />
            <input id="qeeCvTitle" class="input-field" style="direction:ltr;" value="${esc(cv.titleEn)}" />
            <textarea id="qeeCvSum" class="input-field" rows="3" style="direction:ltr;">${esc(cv.summaryEn)}</textarea>
            <textarea id="qeeCvProj" class="input-field" rows="4" style="direction:ltr;">${esc(cv.projects)}</textarea>
          </div>
        </div>
      `;
    } else if (subTab === "manual") {
      const entries = loadManual();
      body.innerHTML = `
        <div class="pro-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">📚 #30 دليل فيصل التنفيذي لأمن الطاقة والحوكمة 2027 (كتابك الشخصي PDF)</h3>
            <button type="button" class="navy mini" onclick="window.print()">🖨️ طباعة الكتاب كـ PDF</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            <select id="qeeManCat" class="input-field"><option>NCA OTCC</option><option>SAP GRC</option><option>CISCO IOS</option><option>Security+</option><option>UDS / SCADA</option></select>
            <input id="qeeManTitle" class="input-field" style="flex:1;min-width:160px;" placeholder="عنوان القاعدة أو الأمر الذهبي..." />
            <input id="qeeManBody" class="input-field" style="flex:2;min-width:220px;" placeholder="التفاصيل أو الأمر العملي..." />
            <button type="button" class="navy mini" onclick="QEE.addManualEntry()">+ إضافة للكتاب</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${entries.map((e) => `<div style="padding:11px 14px;border-radius:12px;border-inline-start:4px solid #eab308;background:rgba(148,163,184,0.08);">
              <span class="archive-pill">${esc(e.cat)}</span> <strong style="margin-inline-start:6px;">${esc(e.title)}</strong>
              <div style="font-size:0.83rem;margin-top:5px;line-height:1.65;">${esc(e.body)}</div>
            </div>`).join("")}
          </div>
        </div>
      `;
    }
  }

  window.QEE = {
    renderHost,
    openSub(id) {
      subTab = id;
      if (window.QU && typeof window.QU.setTab === "function") {
        // Ensure we're inside the University elite tab if invoked from Tonight's Mission
        if (!document.getElementById("qeeSubBody")) window.QU.setTab("elite");
      }
      if (id === "docs") refreshDocs();
      else if (id === "intel") loadIntel();
      else renderSubContent();
    },
    startExam,
    finishExam,
    openPbqRoom,
    closePbq() { examState.showPbq = false; renderSubContent(); },
    pickPbq(k, v) { pbqPicks[k] = v; renderSubContent(); },
    pickAns(oi) { examState.answers[examState.idx] = oi; renderSubContent(); },
    toggleFlag() { examState.flags[examState.idx] = !examState.flags[examState.idx]; renderSubContent(); },
    navExam(d) { const len = (examState.activeQs && examState.activeQs.length) || getExamBank().length; examState.idx = Math.max(0, Math.min(len - 1, examState.idx + d)); renderSubContent(); },
    jumpExam(i) { examState.idx = i; renderSubContent(); },
    setWar(i) { warIdx = i; renderSubContent(); },
    pickWar(k, v) { warPicks[k] = v; renderSubContent(); },
    runCli,
    uploadDoc,
    deleteDoc,
    selectDoc(u) { selectedDocUrl = u; renderSubContent(); },
    togglePencil() { pencilActive = !pencilActive; renderSubContent(); },
    clearPencil() { const c = document.getElementById("qeePencilCanvas"); if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height); },
    sendCisoMessage,
    startCisoVoice,
    loadIntel,
    saveCv,
    addManualEntry
  };
})();
