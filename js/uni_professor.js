/* Quinque Global University — Real Interactive Professor Tutor & Strict Office Hours Authority (window.QPROF, v32) */
(function () {
  "use strict";

  const KEY = "quinque_uni_professor_v32";
  let bridge = null;
  let subMode = "teach"; // teach | quiz | office
  let activeCourse = "GRC-303";
  let activeChapIdx = 0;
  let quizIdx = 0;
  let quizPicked = null;
  let chatBusy = false;

  const PROFESSORS = {
    "SEC-301": { name: "د. طارق المنصور", en: "Dr. Tariq Al-Mansour", title: "أستاذ الأمن السيبراني التطبيقي (CompTIA SY0-701 & Berkeley CS161)", officeHrs: "الأحد والأربعاء 11:30 م – 12:15 ص", avatar: "👨‍🏫" },
    "GRC-302": { name: "د. فهد الحربي", en: "Dr. Fahad Al-Harbi", title: "أستاذ الحوكمة وإدارة المخاطر (NIST CSF 2.0 & SP 800-53r5)", officeHrs: "الأحد والأربعاء 11:30 م – 12:15 ص", avatar: "🧑‍🏫" },
    "GRC-303": { name: "د. نورة القحطاني", en: "Dr. Noura Al-Qahtani", title: "أستاذة الامتثال وقطاع الطاقة (NCA ECC/CSCC/OTCC • HCIS • NIST 800-82r3)", officeHrs: "الإثنين والأربعاء 11:30 م – 12:15 ص", avatar: "👩‍🏫" },
    "NET-304": { name: "د. لوكاس ماير", en: "Dr. Lukas Meier", title: "أستاذ أمن الشبكات (ETH Zürich • Cisco ISE/IE)", officeHrs: "الإثنين والخميس 11:30 م – 12:15 ص", avatar: "👨‍💻" },
    "CRY-305": { name: "د. آرثر كامبريدج", en: "Dr. Arthur Cambridge", title: "أستاذ هندسة الأمن والتشفير (Cambridge SEv3 & Stanford Crypto)", officeHrs: "الثلاثاء والخميس 11:30 م – 12:15 ص", avatar: "🎩" },
    "SYS-306": { name: "د. سلمان العتيبي", en: "Dr. Salman Al-Otaibi", title: "أستاذ أمن الأنظمة ونظم التشغيل (MIT 6.858 & OSTEP)", officeHrs: "الثلاثاء والخميس 11:30 م – 12:15 ص", avatar: "🧑‍🔬" }
  };

  // Real Socratic Exam-Grade Questions Per Course
  const SOCRATIC_BANK = {
    "SEC-301": [
      { q: "تعرّض خادم الفوترة لهجوم فدية (Ransomware). ما الإجراء الصحيح في مرحلة Containment وفق PICERL و RFC 3227؟", opts: ["إطفاء الكهرباء عن الخادم فوراً", "عزل الشبكة (Network Isolation) مع إبقاء الجهاز يعمل لحفظ الذاكرة العشوائية RAM", "مسح السجلات ثم إعادة التشغيل"], ans: 1, exp: "ممتاز! إطفاء الكهرباء يدمّر الذاكرة المتطايرة RAM (أعلى أولوية في Order of Volatility) وقد يمسح مفاتيح فك التشفير. العزل الشبكي يوقف الانتشار ويحفظ الأدلة!" },
      { q: "أصل قيمته 400,000 ريال، نسبة تعرضه للخطر EF = 25%، ويتكرر الحادث ARO = 3 مرات سنوياً. احسب ALE!", opts: ["100,000 ريال", "300,000 ريال", "1,200,000 ريال"], ans: 1, exp: "أحسنت! SLE = 400,000 × 0.25 = 100,000 ريال ← ALE = SLE × ARO = 100,000 × 3 = 300,000 ريال/سنة." }
    ],
    "GRC-302": [
      { q: "في إطار NIST CSF 2.0، ما الوظيفة السادسة الجديدة التي أُضيفت في قلب الإطار وتربط التقنية بمجلس الإدارة وسلسلة التوريد؟", opts: ["DETECT (DE)", "GOVERN (GV)", "RECOVER (RC)"], ans: 1, exp: "صحيح 100%! وظيفة GOVERN (GV) هي التحديث الجوهري في NIST CSF 2.0 وتشمل السياق المؤسسي وشهية المخاطر و GV.SC لسلسلة التوريد." },
      { q: "من الذي يتحمّل المسؤولية القانونية النهائية عن قبول الخطر المتبقي (Residual Risk) وتوقيع الاعتماد ATO في NIST RMF؟", opts: ["مهندس الشبكات", "المسؤول المخوّل / الإدارة العليا (Authorizing Official — AO)", "المتدرّب في SOC"], ans: 1, exp: "دقيق جداً! محلل GRC يقيّم الخطر ويقدّم التوصية، لكن صاحب القرار وتوقيع القبول الرسمي هو الإدارة التنفيذية (AO)." }
    ],
    "GRC-303": [
      { q: "في قطاع الطاقة والكهرباء (محطات SCADA/PLC)، ما الترتيب الصحيح للأولويات الأمنية وفق NCA OTCC و NIST SP 800-82r3؟", opts: ["السرية ← السلامة البيانية ← التوافر (CIA)", "السلامة البشرية ← التوافر ← السلامة البيانية ← السرية (S-AIC)", "السرية فقط"], ans: 1, exp: "إجابة نجم في قطاع الطاقة! في بيئة OT السلامة البشرية واستمرارية الكهرباء (Safety & Availability) تأتيان قبل السرية!" },
      { q: "موظف في شركة الكهرباء يملك في SAP/Fiori صلاحية إنشاء مورد جديد + اعتماد دفع الفاتورة، وفي Verint يحفظ تسجيلات العملاء للأبد. ما أبرز مخالفتين هنا؟", opts: ["لا توجد مخالفة", "انتهاك فصل المهام (SAP SoD / CSCC) + مخالفة مدة الاحتفاظ في SDAIA PDPL", "مخالفة DNS فقط"], ans: 1, exp: "رائع! هذا بالضبط سؤال مقابلة مدراء GRC في قطاع الطاقة: فصل المهام SAP SoD وسياسة الاحتفاظ والحذف الآلي في Verint وفق PDPL!" }
    ],
    "NET-304": [
      { q: "في محطة تحويل كهربائية، لماذا يُمنع توصيل شبكة المكاتب (IT Level 4) مباشرة بسويتشات PLC (Level 1)؟ وما الحل الهندسي؟", opts: ["بسبب بطء الإنترنت فقط", "لمنع انتقال الهجمات للتحكم الصناعي — والحل عزل صارم عبر Purdue Level 3.5 IT/OT DMZ و Cisco ISE/IE", "لا مشكلة طالما يوجد مضاد فيروسات"], ans: 1, exp: "ممتاز! منطقة DMZ المستوى 3.5 (مع Data Diode أو Jump Host + MFA) هي خط الدفاع الأول في شبكات الكهرباء." }
    ],
    "CRY-305": [
      { q: "لماذا يحذّر البروفيسور Ross Anderson و Dan Boneh من إعادة استخدام نفس الـ Nonce/IV مع نفس المفتاح في AES-256-GCM؟", opts: ["لأنه يبطئ المعالج قليلاً", "لأنه يدمّر السرية والموثوقية تماماً ويمكن المهاجم من استرجاع مفتاح التوثيق وتزوير الرسائل!", "لا يضر أبداً"], ans: 1, exp: "إجابة A+! إعادة استخدام Nonce في أوضاع العداد (CTR/GCM) كارثة تشفيرية كاملة." }
    ],
    "SYS-306": [
      { q: "في مقرر MIT 6.858، ما العلاج الجذري المضمون لثغرة SQL Injection في نظام الفوترة؟", opts: ["تغيير منفذ الخادم", "استخدام Parameterized Queries / Prepared Statements لفصل الكود عن مدخلات المستخدم", "إخفاء رسائل الخطأ فقط"], ans: 1, exp: "أحسنت! الـ Prepared Statements تضمن أن مدخل المستخدم يُعامل كبيانات خام فقط ولا يُنفذ أبداً كأمر SQL." }
    ]
  };

  function defaultState() {
    return {
      chat: [
        { role: "prof", prof: "د. نورة القحطاني", text: "أهلاً بك يا بطل في قاعة المذاكرة والساعات المكتبية! بدايتنا الرسمية يوم 1/1/2027 وكلاساتنا بعد 12 بالليل (12:15 ص – 03:30 ص). اختر أي فصل أشرحه لك بالتفصيل، أو اطلب مني اختبارك، أو ادخل «الساعات المكتبية» إذا كان عندك ظرف حقيقي لتغيير وقت كلاس أو استئذان أو تأجيل." }
      ],
      decisions: [] // { id, date, course, week, type, detail, status, prof }
    };
  }

  let prState = (() => {
    try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
    catch (e) { return defaultState(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prState)); } catch (e) {} }

  function uData() { return window.QUINQUE_UNI_DATA || { COURSES: [] }; }
  function getCourse(code) { return (uData().COURSES || []).find((c) => c.code === code) || (uData().COURSES || [])[0]; }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function isAr() { return Boolean(bridge && bridge.getState && bridge.getState().uiLang === "ar"); }
  function T(ar, en) { return isAr() ? ar : en; }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function rerender() { if (window.QU && window.QU.renderUniversityView) window.QU.renderUniversityView(); }

  // ===================== SMART PROFESSOR KNOWLEDGE ENGINE (+ OPTIONAL LIVE GEMINI) =====================
  function offlineProfessorAnswer(qRaw, courseCode) {
    const q = String(qRaw || "").toLowerCase();
    const prof = PROFESSORS[courseCode] || PROFESSORS["GRC-303"];
    const kb = [
      { keys: ["purdue", "dmz", "3.5", "otcc", "scada", "plc", "محطة", "كهرباء", "طاقة", "hcis"], ans: "في قطاع الطاقة والكهرباء: أولوية OT هي S-AIC (السلامة ← التوافر ← السلامة البيانية ← السرية). نطبق عزل Purdue Model عبر منطقة Level 3.5 IT/OT DMZ لمنع أي اتصال مباشر من المكاتب إلى الـ PLC، ونستخدم مراقبة سلبية (Passive Monitoring عبر Claroty/Nozomi) وترقيعاً في نوافذ الصيانة المجدولة في IFS وفق NCA OTCC-1:2022 و NIST SP 800-82r3 و HCIS!" },
      { keys: ["sap", "sod", "fiori", "c4c", "verint", "cisco", "ifs", "ffms", "uds"], ans: "في منظومة أنظمتك الثمانية: 1) SAP/FIORI ركّز على فصل المهام SoD وحسابات Firefighter و MFA. 2) SAP C4C و VERINT تخضع بصرامة لـ NCA CCC (توطين البيانات) و SDAIA PDPL (حذف آلي ومنع تصدير جماعي وتشفير AES-256). 3) CISCO ISE يفرض 802.1X NAC. 4) IFS و UDS و FFMS تشكل جسر العمليات الحرجة وتحتاج MDM و mTLS وحسابات فردية!" },
      { keys: ["sle", "ale", "aro", "rpo", "rto", "معادلة", "مخاطر", "risk"], ans: "احفظ هذه المعادلات للامتحان كاسمك: SLE = قيمة الأصل × EF (نسبة التعرض)، و ALE = SLE × ARO (التكرار السنوي). أما التعافي: RPO هو أقصى بيانات يُسمح بفقدانها (تكرار النسخ الاحتياطي)، و RTO هو أقصى زمن مقبول لعودة الخدمة!" },
      { keys: ["pdpl", "72", "gdpr", "خصوصية", "تسرب"], ans: "بموجب نظام حماية البيانات الشخصية السعودي (PDPL) و GDPR: عند تسرب بيانات مشتركين، لديك مهلة 72 ساعة كحد أقصى للإبلاغ الرسمي (سدايا في السعودية)، وتصل الغرامة في PDPL إلى 5 ملايين ريال. لذا وثّق الحادثة فوراً بالتوازي مع عزل الفريق التقني." },
      { keys: ["tls", "aes", "gcm", "rsa", "ecc", "pki", "تشفير", "شهادة"], ans: "قاعدة التشفير الذهبية في Security+ وكامبريدج: استخدم AES-256-GCM (ولا تستخدم ECB أبداً ولا تكرر الـ Nonce!). التشفير بالمفتاح العام للمستقبل يعطي سرية، والتوقيع بالمفتاح الخاص للمرسل يعطي مصادقة وسلامة وعدم إنكار. و TLS 1.3 يجبر Perfect Forward Secrecy (ECDHE)." },
      { keys: ["rmf", "800-53", "csf", "poam", "soa", "iso", "ecc", "cscc"], ans: "لربط الأطر بذكاء (Test Once, Comply Many): ابدأ بـ NIST CSF 2.0 (6 وظائف: Govern → Identify → Protect → Detect → Respond → Recover)، وفصّل الضوابط بـ NIST SP 800-53r5، وطابقها مع NCA ECC-2:2024 (4 مكونات) و CSCC للأنظمة الحرجة و ISO 27001:2022 (93 ضابطاً في Annex A + وثيقة SoA)." },
      { keys: ["تأجيل", "غياب", "عذر", "تغيير", "وقت", "ظرف"], ans: "بخصوص تغيير وقت كلاس أو طلب إذن غياب أو تأجيل محاضرة: انتقل مباشرة إلى قسم «🚪 الساعات المكتبية الرسمية» بالأعلى وقدّم الطلب الرسمي مع توضيح ظرفك، وسأراجعه بناءً على سجلك الحضوري وأصدر لك قراراً فورياً ينعكس مباشرة في جدولك الصارم!" }
    ];
    for (const item of kb) {
      if (item.keys.some((k) => q.includes(k))) {
        return `${prof.avatar} ${prof.name}:\n${item.ans}\n\n❓ سؤال متابعة سريع لك للتأكد من فهمك: كيف تربط هذه النقطة بعملك في شركة الطاقة والكهرباء؟`;
      }
    }
    const c = getCourse(courseCode);
    const ch = (c.chapters || [])[activeChapIdx] || (c.chapters || [])[0];
    return `${prof.avatar} ${prof.name} (${c.code}):\nسؤال ممتاز! في سياق مادتنا (${c.titleAr}) وتحديداً «${ch ? ch.titleAr : ""}»:\n• تذكّر القاعدة الأساسية: ${(ch && ch.zobda && ch.zobda[0]) || "اربط دائماً بين الضابط التقني وإطار الحوكمة (NCA / NIST / ISO)."}\n• جرّب الضغط على «📖 اشرح لي الفصل بالتفصيل» أو أضف مفتاح Gemini API في تبويب الإحصائيات لتحصل على حوار حي مفتوح بلا حدود!`;
  }

  async function askProfessorLive(question) {
    const prof = PROFESSORS[activeCourse] || PROFESSORS["GRC-303"];
    const c = getCourse(activeCourse);
    prState.chat.push({ role: "student", text: question });
    save();
    rerender();

    // If user configured optional Gemini API key in Analytics/Profile, use LIVE Gemini AI Professor!
    const apiKey = bridge && bridge.getState && bridge.getState().profile && bridge.getState().profile.geminiApiKey;
    if (apiKey && apiKey.trim().length > 10) {
      chatBusy = true;
      rerender();
      try {
        const prompt = `You are ${prof.name} (${prof.title}), a strict, supportive university professor teaching ${c.code} (${c.titleEn}) to a Saudi Computer Science senior (graduating Dec 2027) working in the Saudi Energy/Electricity sector (systems: SAP, FIORI, C4C, VERINT, CISCO, IFS, FFMS, UDS; frameworks: CompTIA SY0-701, NCA ECC-2:2024, CSCC, OTCC-1:2022, HCIS, PDPL, NIST SP 800-82r3). Answer clearly in Arabic with technical English terms, give 1 practical Energy example, and end with 1 short Socratic check question. Student question: ${question}`;
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey.trim())}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const j = await res.json();
        const reply = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts && j.candidates[0].content.parts[0] && j.candidates[0].content.parts[0].text;
        chatBusy = false;
        prState.chat.push({ role: "prof", prof: `${prof.name} (Live AI)`, text: reply || offlineProfessorAnswer(question, activeCourse) });
        save();
        rerender();
        return;
      } catch (e) {
        chatBusy = false;
      }
    }
    prState.chat.push({ role: "prof", prof: prof.name, text: offlineProfessorAnswer(question, activeCourse) });
    save();
    rerender();
  }

  // ===================== MAIN RENDER =====================
  function renderProfessorTab(host) {
    const courses = uData().COURSES || [];
    const c = getCourse(activeCourse);
    const prof = PROFESSORS[c.code] || PROFESSORS["GRC-303"];
    const chapters = c.chapters || [];
    const ch = chapters[activeChapIdx] || chapters[0];

    host.innerHTML = `
      <!-- Select Course Professor -->
      <div class="uni-course-pills">
        ${courses.map((co) => {
          const p = PROFESSORS[co.code] || {};
          return `<button type="button" class="mini ${co.code === c.code ? "navy" : ""}" onclick="QPROF.selectCourse('${co.code}')">${p.avatar || "👨‍🏫"} ${co.code}: ${esc(p.name || co.code)}</button>`;
        }).join("")}
      </div>

      <!-- Professor Profile Header -->
      <div class="pro-card" style="margin-bottom:14px;border-inline-start:5px solid #eab308;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="font-size:2.4rem;line-height:1;">${prof.avatar}</div>
            <div>
              <span class="bt-badge level">${c.code} • ${T("دكتور المادة المعتمد", "Official Course Professor")}</span>
              <h3 style="margin:5px 0 2px;">${esc(prof.name)} — <small style="color:var(--muted);">${esc(prof.en)}</small></h3>
              <div style="font-size:0.8rem;color:var(--muted);">${esc(prof.title)} • 🚪 ${T("الساعات المكتبية:", "Office Hours:")} ${esc(prof.officeHrs)}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mini ${subMode === "teach" ? "navy" : ""}" onclick="QPROF.setSub('teach')">📖 ${T("الشرح والمذاكرة الحية", "Live Lecture & Q&A")}</button>
            <button type="button" class="mini ${subMode === "quiz" ? "navy" : ""}" onclick="QPROF.setSub('quiz')">❓ ${T("اختبرني يا دكتور", "Socratic Cold-Call")}</button>
            <button type="button" class="mini ${subMode === "office" ? "navy" : ""}" onclick="QPROF.setSub('office')">🚪 ${T("الساعات المكتبية (استئذان / تغيير وقت / تأجيل)", "Office Hours (Reschedule / Excuse)")}</button>
          </div>
        </div>
      </div>

      <div id="qprofBody"></div>
    `;

    const body = document.getElementById("qprofBody");
    if (subMode === "teach") renderTeachRoom(body, c, prof, ch);
    else if (subMode === "quiz") renderQuizRoom(body, c, prof);
    else renderOfficeHoursDesk(body, c, prof);
  }

  function renderTeachRoom(host, c, prof, ch) {
    const chapters = c.chapters || [];
    host.innerHTML = `
      <div class="pro-grid-2">
        <!-- Left: Live Chapter Lecture Breakdown + Voice Explanation -->
        <div class="pro-card">
          <h3 style="margin:0 0 8px;">📖 ${T("اختر الفصل ليشرحه لك الدكتور الآن:", "Pick Any Chapter for Live Professor Walkthrough:")}</h3>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
            ${chapters.map((x, idx) => `<button type="button" class="mini ${idx === activeChapIdx ? "navy" : ""}" onclick="QPROF.selectChapter(${idx})">${esc(x.num)}</button>`).join("")}
          </div>
          ${ch ? `
            <div class="uni-why-box">
              <strong>${prof.avatar} ${esc(prof.name)} ${T("يشرح لك:", "explains:")} «${esc(ch.titleAr)}»</strong>
              <div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">📄 ${esc(ch.pages)}</div>
            </div>
            <div class="uni-zobda-box" style="margin-top:10px;">
              <div class="uni-zobda-head">🎓 ${T("خطوات الشرح المركّز للمحاضرة:", "Step-by-Step Professor Lecture Notes:")}</div>
              <ol class="uni-zobda-ul">
                ${(ch.zobda || []).map((z) => `<li>${esc(z)}</li>`).join("")}
              </ol>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
              <button type="button" class="navy mini" onclick="QPROF.lectureAloud()">🔊 ${T("اسمع شرح الدكتور صوتياً", "Hear Professor Lecture")}</button>
              <button type="button" class="mini" onclick="QPROF.explainInChat()">💬 ${T("اطلب مثالاً من شركة الطاقة على هذا الفصل", "Ask for Energy Sector Example")}</button>
              <button type="button" class="mini" onclick="QPROF.setSub('quiz')">❓ ${T("اختبر فهمي الآن!", "Quiz Me Now!")}</button>
            </div>
          ` : ""}
        </div>

        <!-- Right: Interactive Ask-The-Professor Chat -->
        <div class="pro-card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3 style="margin:0;">💬 ${T("اسأل الدكتور مباشرة (مذاكرة تفاعلية)", "Direct Professor Q&A Chat")}</h3>
            <button type="button" class="mini" onclick="QPROF.clearChat()">↻ ${T("جلسة جديدة", "Clear")}</button>
          </div>
          <div class="qprof-chat-log">
            ${(prState.chat || []).map((m) => `
              <div class="qprof-msg ${m.role === "student" ? "is-me" : "is-prof"}">
                <div style="font-size:0.72rem;font-weight:800;opacity:0.8;margin-bottom:3px;">${m.role === "student" ? "🎓 أنت (الطالب)" : esc(m.prof || prof.name)}</div>
                <div style="white-space:pre-wrap;line-height:1.6;">${esc(m.text)}</div>
              </div>
            `).join("")}
            ${chatBusy ? `<div class="subtitle">⏳ ${esc(prof.name)} يكتب الشرح...</div>` : ""}
          </div>
          <div style="display:flex;gap:6px;">
            <input id="qprofAskIn" class="input-field" style="flex:1;" placeholder="${T("اسأل عن Purdue، OTCC، SAP SoD، SLE/ALE، TLS 1.3، أو أي فقرة...", "Ask about Purdue, OTCC, SAP SoD, SLE/ALE, TLS 1.3...")}" onkeydown="if(event.key==='Enter') QPROF.sendQuestion()" />
            <button type="button" class="navy mini" onclick="QPROF.sendQuestion()">${T("إرسال", "Ask")}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderQuizRoom(host, c, prof) {
    const list = SOCRATIC_BANK[c.code] || SOCRATIC_BANK["GRC-303"];
    const q = list[quizIdx % list.length];
    host.innerHTML = `
      <div class="pro-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <h3 style="margin:0;">❓ ${esc(prof.name)} ${T("يسألك سؤالاً شفهياً من صلب الاختبار:", "Cold-Calls You with an Exam Question:")}</h3>
          <span class="bt-badge level">${T("سؤال", "Q")} ${(quizIdx % list.length) + 1} / ${list.length}</span>
        </div>
        <div class="uni-why-box" style="margin:12px 0;font-size:0.98rem;font-weight:800;">«${esc(q.q)}»</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${q.opts.map((o, idx) => `
            <button type="button" class="mini ${quizPicked === idx ? "navy" : ""}" style="text-align:start;padding:11px 14px;" onclick="QPROF.answerQuiz(${idx})">${idx + 1}) ${esc(o)}</button>
          `).join("")}
        </div>
        ${quizPicked !== null ? `
          <div class="uni-zobda-box" style="margin-top:12px;border-color:${quizPicked === q.ans ? "#15803d" : "#dc2626"};">
            <strong>${quizPicked === q.ans ? "✅ تقييم الدكتور: إجابة صحيحة ممتازة!" : "❌ تقييم الدكتور: إجابة غير دقيقة — راجع التصحيح:"}</strong>
            <div style="margin-top:6px;">${esc(q.exp)}</div>
          </div>
        ` : ""}
        <div style="margin-top:12px;">
          <button type="button" class="navy mini" onclick="QPROF.nextQuiz()">${T("السؤال التالي من الدكتور ›", "Next Question ›")}</button>
        </div>
      </div>
    `;
  }

  function renderOfficeHoursDesk(host, c, prof) {
    const st = (window.QSS && window.QSS.computeCourseStrictStats) ? window.QSS.computeCourseStrictStats(c.code) : { effectiveAbsences: 0, absPct: 0, standing: "✅ منتظم" };
    const usedForCourse = (prState.decisions || []).filter((d) => d.course === c.code && d.status === "APPROVED").length;

    host.innerHTML = `
      <div class="pro-grid-2">
        <!-- Request Form to Professor -->
        <div class="pro-card">
          <h3 style="margin:0 0 6px;">🚪 ${T("مكتب الدكتور — طلب رسمي (تغيير وقت / استئذان غياب / تأجيل كلاس)", "Official Office Hours Petition Desk")}</h3>
          <p class="subtitle">${T(`حالتك الحالية في ${c.code}: ${st.standing} (${st.effectiveAbsences} غياب) • الاستثناءات الممنوحة سابقاً في هذه المادة: ${usedForCourse}/3 (الدكتور صارم ولا يقبل الأعذار الواهية!)`, `Standing in ${c.code}: ${st.standing} • Prior permits used: ${usedForCourse}/3`)}</p>

          <div style="display:grid;gap:10px;margin-top:12px;">
            <label style="font-size:0.8rem;font-weight:800;">${T("نوع الطلب الرسمي:", "Petition Type:")}
              <select id="ohType" class="filter-select" style="width:100%;margin-top:4px;">
                <option value="reschedule">🕒 تغيير وقت محاضرة معيّنة لظرف (تعديل الساعة لنفس اليوم)</option>
                <option value="excuse">📄 طلب إذن غياب رسمي بعذر (لا يُحسب ضمن حد الحرمان 25%)</option>
                <option value="postpone">📆 تأجيل محاضرة كاملة ليوم تعويضي آخر</option>
              </select>
            </label>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label style="font-size:0.8rem;font-weight:800;">${T("الأسبوع الدراسي:", "Week:")}
                <select id="ohWeek" class="filter-select" style="width:100%;margin-top:4px;">
                  ${Array.from({ length: 14 }, (_, i) => `<option value="${i + 1}">الأسبوع ${i + 1} ${i + 1 === 7 ? "(ميدتيرم)" : i + 1 === 14 ? "(فاينل)" : ""}</option>`).join("")}
                </select>
              </label>
              <label style="font-size:0.8rem;font-weight:800;">${T("الوقت البديل (عند تغيير الوقت/التأجيل):", "New Time:")}
                <select id="ohTime" class="filter-select" style="width:100%;margin-top:4px;">
                  <option value="0,30,2,0">12:30 ص – 02:00 ص</option>
                  <option value="1,30,3,0">01:30 ص – 03:00 ص</option>
                  <option value="2,30,4,0">02:30 ص – 04:00 ص</option>
                  <option value="22,0,23,30">10:00 م – 11:30 م</option>
                  <option value="18,0,19,30">06:00 م – 07:30 م</option>
                </select>
              </label>
            </div>

            <label style="font-size:0.8rem;font-weight:800;">${T("التاريخ التعويضي الجديد (فقط في حال التأجيل ليوم آخر):", "Makeup Date (for Postponement):")}
              <input id="ohDate" type="date" class="input-field" style="width:100%;margin-top:4px;" value="2027-01-08" />
            </label>

            <label style="font-size:0.8rem;font-weight:800;">${T("اشرح ظرفك للدكتور بوضوح وصدق:", "Explain Your Circumstance Clearly to the Professor:")}
              <textarea id="ohReason" class="input-field" style="width:100%;min-height:78px;margin-top:4px;" placeholder="${T("مثلاً: عندي مناوبة طارئة في شركة الطاقة / ظرف صحي / التزام عائلي طارئ وأرغب بنقل الكلاس إلى الساعة 01:30 ص...", "e.g. Emergency shift at Energy company / medical appointment...")}"></textarea>
            </label>

            <button type="button" class="navy" onclick="QPROF.submitOfficePetition()">📩 ${T(`تقديم الطلب إلى ${prof.name}`, `Submit Petition to ${prof.en}`)}</button>
          </div>
        </div>

        <!-- Official Professor Decisions Log -->
        <div class="pro-card">
          <h3 style="margin:0 0 8px;">📜 ${T("سجل قرارات الساعات المكتبية الموقّعة من الدكاترة", "Official Signed Professor Decisions Log")}</h3>
          ${(prState.decisions || []).length ? `
            <div style="display:flex;flex-direction:column;gap:8px;max-height:420px;overflow-y:auto;">
              ${prState.decisions.map((d) => `
                <div class="prov-item" style="border-inline-start:4px solid ${d.status === "APPROVED" ? "#15803d" : "#dc2626"};">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>${esc(d.id)} • ${esc(d.course)} (W${d.week})</strong>
                    <span class="bt-badge" style="background:${d.status === "APPROVED" ? "#dcfce7;color:#166534" : "#fee2e2;color:#991b1b"};">${d.status === "APPROVED" ? "✅ موافق عليه ومطبّق بالجدول" : "❌ مرفوض"}</span>
                  </div>
                  <div style="font-size:0.8rem;margin-top:5px;">${esc(d.prof)}: «${esc(d.reply)}»</div>
                  <div style="font-size:0.72rem;color:var(--muted);margin-top:4px;">السبب المسجّل: ${esc(d.reason)} • ${esc(d.date)}</div>
                </div>
              `).join("")}
            </div>
          ` : `<p class="subtitle">${T("لا توجد طلبات مسجلة بعد. عند قبول أي طلب سيُطبّق فوراً على جدولك الصارم في تبويب «📅 الجدول والحضور»!", "No petitions yet. Approved requests immediately update your strict schedule!")}</p>`}
        </div>
      </div>
    `;
  }

  const QPROF = {
    init(b) { bridge = b; },
    renderProfessorTab,
    selectCourse(code) { activeCourse = code; activeChapIdx = 0; quizIdx = 0; quizPicked = null; rerender(); },
    selectChapter(idx) { activeChapIdx = idx; rerender(); },
    setSub(m) { subMode = m; rerender(); },
    lectureAloud() {
      const c = getCourse(activeCourse);
      const ch = (c.chapters || [])[activeChapIdx];
      if (!ch) return;
      const txt = `${ch.titleAr}. ${(ch.zobda || []).join(" ")}`;
      if (window.QuinqueAudio && window.QuinqueAudio.speak) {
        window.QuinqueAudio.speak(txt, "ar-SA", 0.96);
        toast("🔊 بدأ الدكتور بشرح الفصل بصوت الاستوديو (Gradium Phonon 40M)!", "ok");
        return;
      }
      if (window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(txt);
          u.lang = "ar-SA";
          u.rate = 0.96;
          window.speechSynthesis.speak(u);
          toast("🔊 بدأ الدكتور بشرح الفصل صوتياً!", "ok");
        } catch (e) {}
      }
    },
    explainInChat() {
      const c = getCourse(activeCourse);
      const ch = (c.chapters || [])[activeChapIdx];
      if (!ch) return;
      askProfessorLive(`دكتور، أعطني مثالاً عملياً من شركة الطاقة والكهرباء (SAP/VERINT/CISCO/IFS/FFMS/UDS أو OTCC) على فصل: ${ch.titleAr}`);
    },
    sendQuestion() {
      const el = document.getElementById("qprofAskIn");
      const val = el ? el.value.trim() : "";
      if (!val) return;
      el.value = "";
      askProfessorLive(val);
    },
    clearChat() { prState.chat = defaultState().chat; save(); rerender(); },
    answerQuiz(idx) { quizPicked = idx; rerender(); },
    nextQuiz() { quizIdx++; quizPicked = null; rerender(); },
    submitOfficePetition() {
      const c = getCourse(activeCourse);
      const prof = PROFESSORS[c.code] || PROFESSORS["GRC-303"];
      const type = (document.getElementById("ohType") || {}).value || "reschedule";
      const week = Number((document.getElementById("ohWeek") || {}).value || 1);
      const hm = String((document.getElementById("ohTime") || {}).value || "1,30,3,0").split(",").map(Number);
      const newDate = (document.getElementById("ohDate") || {}).value || "";
      const reason = String((document.getElementById("ohReason") || {}).value || "").trim();
      const permitId = `OH-2027-${Math.floor(1000 + Math.random() * 8999)}`;
      const usedForCourse = (prState.decisions || []).filter((d) => d.course === c.code && d.status === "APPROVED").length;

      // STRICT REALISTIC PROFESSOR EVALUATION!
      if (reason.length < 10) {
        prState.decisions.unshift({ id: permitId, date: new Date().toISOString().slice(0, 10), course: c.code, week, type, reason: reason || "(بدون سبب واضح)", status: "REJECTED", prof: prof.name, reply: "الطلب مرفوض: أحتاج منك شرح الظرف بوضوح وجدية (لا أقبل الأعذار المختصرة أو التهاون في الانضباط!)." });
        save();
        toast("❌ رفض الدكتور الطلب لعدم توضيح الظرف بشكل مقنع!", "warn");
        rerender();
        return;
      }
      if (usedForCourse >= 3 && !/طارئ|مرض|مستشفى|مناوبة|emergency|medical/i.test(reason)) {
        prState.decisions.unshift({ id: permitId, date: new Date().toISOString().slice(0, 10), course: c.code, week, type, reason, status: "REJECTED", prof: prof.name, reply: "الطلب مرفوض: استنفدت الحد الأقصى للاستثناءات (3 استثناءات) في هذه المادة. التزم بالموعد الأصلي لتتجنب الحرمان DN!" });
        save();
        toast("⛔ استنفدت حد الاستثناءات لدى الدكتور!", "warn");
        rerender();
        return;
      }

      // APPROVED! Apply directly into live Strict Attendance Engine (window.QSS)!
      const sessionKey = `w${week}_${c.code}`;
      const replyMap = {
        reschedule: `تمت الموافقة الرسمية (${permitId}): تم تعديل وقت محاضرة ${c.code} في الأسبوع ${week} إلى الوقت الجديد بناءً على ظرفك. التزم بالموعد المعدّل بدون تأخير!`,
        excuse: `تم قبول عذرك رسمياً (${permitId}): تم اعتماد غيابك بعذر في ${c.code} للأسبوع ${week} ولن يُحسب ضد حد الحرمان 25%، لكن عليك تعويض «الزبدة» قبل المراجعة!`,
        postpone: `تمت الموافقة على التأجيل (${permitId}): تم ترحيل محاضرة ${c.code} (الأسبوع ${week}) إلى التاريخ التعويضي ${newDate}.`
      };
      if (window.QSS && window.QSS.applyProfessorOverride) {
        window.QSS.applyProfessorOverride(sessionKey, {
          type,
          hm,
          newDate: type === "postpone" ? newDate : "",
          reason,
          permitId,
          profName: prof.name
        });
      }
      prState.decisions.unshift({ id: permitId, date: new Date().toISOString().slice(0, 10), course: c.code, week, type, reason, status: "APPROVED", prof: prof.name, reply: replyMap[type] });
      save();
      toast(`✅ وافق ${prof.name} وتم تحديث جدولك الصارم فوراً (${permitId})!`, "ok");
      rerender();
    }
  };

  window.QPROF = QPROF;
})();
