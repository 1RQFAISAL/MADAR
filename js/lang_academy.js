/* MADAR (مَدار) — Global 5-Languages Academy (window.QLA, v35)
 * Turns Languages (☀️ Sun Realm) into a FULL prestigious Academy just like the University:
 * - 15 Credit Hours (5 Accredited Tracks: Goethe DE, HSK ZH, TORFL RU, DELF FR, CILS IT)
 * - Strict Real-Time Schedule & Auto-Absence (25% DN Guard, ZERO clash with 12:15 AM University!)
 * - 5 Specialist International Professors + Office Hours Petition Desk
 * - Real Listening/Grammar Midterm & Final Exams + GPA (5.0/4.0) + CEFR A1→B2 Tracker
 * - Official Printable Certificates & Master Polyglot Diploma (PDF)
 */
(function () {
  "use strict";

  const KEY = "madar_lang_academy_v35";
  let bridge = null;
  let activeTab = "schedule"; // schedule | professors | courses | exams | drip | certificates
  let activeCode = "GER-101";
  let activeExamQ = 0;

  const SHIFTS = {
    afterUni: { labelAr: "بعد كلاسات الجامعة وقبل الفجر (03:45 ص – 04:55 ص • 🕌 05:00–05:30 ص صلاة الفجر)", c1: [3, 45, 4, 18], c2: [4, 22, 4, 55] },
    afterFajr: { labelAr: "بعد صلاة الفجر مباشرة (05:35 ص – 06:50 ص)", c1: [5, 35, 6, 10], c2: [6, 15, 6, 50] },
    afternoon: { labelAr: "الفترة العصرية (05:00 م – 06:50 م)", c1: [17, 0, 17, 50], c2: [18, 0, 18, 50] },
    evening: { labelAr: "الفترة المسائية المبكرة (08:00 م – 09:50 م)", c1: [20, 0, 20, 50], c2: [21, 0, 21, 50] }
  };

  const COURSES = [
    {
      code: "GER-101", lang: "de", langCode: "de-DE", flag: "🇩🇪", credits: 3, dayOffset: 0, slot: 1,
      titleAr: "اللغة الألمانية الأكاديمية (مسار Goethe-Zertifikat)", titleEn: "Academic German (Goethe-Zertifikat Track)",
      certName: "Goethe-Zertifikat A1 → B1 Track", institution: "معهد غوته برلين • DW Nicos Weg",
      prof: "فراو كلارا هوفمان (Frau Klara Hoffmann)", profBio: "أستاذة الألمانية لغير الناطقين بها (DaF) وممتحنة معتمدة لاختبارات Goethe.",
      officialUrl: "https://learngerman.dw.com/en/nicos-weg/c-36519789",
      sampleSpeech: "Guten Tag! Pünktlichkeit und Struktur machen das Lernen leicht.",
      sampleAr: "طاب يومك! الالتزام والترتيب يجعلان تعلّم الألمانية سهلاً وممتعاً.",
      chapters: [
        { id: "g1", wk: "W1–W3", title: "النطق الذهبي، أدوات التعريف (der/die/das)، وبناء جملة Verb-Second", zobda: ["الفعل دائماً في الموقع الثاني في الجملة الخبرية (Heute lerne ich).", "احفظ كل اسم دائماً مع أداته (die Sonne, der Mond, das Haus)."] },
        { id: "g2", wk: "W4–W6", title: "الحالات الإعرابية (Nominativ/Akkusativ) والمحادثة اليومية والميدتيرم", zobda: ["فقط المذكر يتغير في Akkusativ: der → den و ein → einen!", "استخدم صيغة Sie الرسمية في بيئة العمل مع Siemens/شركاء ألمانيا."] },
        { id: "g3", wk: "W7–W12", title: "الكلمات المركبة الطويلة، الزمن الماضي (Perfekt)، ومحاكاة اختبار Goethe", zobda: ["فكّك الكلمة الطويلة من اليمين لليسار: Energiesicherheit = أمن الطاقة!", "معظم الأفعال تستخدم haben في الماضي، وأفعال الحركة تستخدم sein."] }
      ],
      exam: [
        { q: "ما الجملة الصحيحة وفق قاعدة Verb-Second الألمانية؟", speak: "Heute lerne ich Deutsch", opts: ["Heute ich lerne Deutsch", "Heute lerne ich Deutsch", "Lerne heute ich Deutsch", "Deutsch heute ich lerne"], ans: 1, exp: "عند البدء بظرف زمان (Heute) يأتي الفعل (lerne) ثانياً قبل الفاعل (ich)!" },
        { q: "ماذا تعني الكلمة الألمانية المركبة Krankenhaus؟", speak: "Krankenhaus", opts: ["مدرسة", "مستشفى (بيت المرضى)", "محطة قطار", "مكتبة"], ans: 1, exp: "Kranken (مرضى) + Haus (بيت) = مستشفى!" }
      ]
    },
    {
      code: "CHN-102", lang: "zh", langCode: "zh-CN", flag: "🇨🇳", credits: 3, dayOffset: 0, slot: 2,
      titleAr: "اللغة الصينية الماندرين (مسار HSK الدولي)", titleEn: "Mandarin Chinese (HSK International Track)",
      certName: "HSK Level 1 → Level 3 Track", institution: "جامعة بكين للغات (BLCU) • Hanban",
      prof: "د. لي وي (Prof. Li Wei)", profBio: "خبير الصوتيات الصينية والنغمات الأربع وتدريس رموز الهانزي بالجذور البصرية.",
      officialUrl: "https://www.hsk.academy/",
      sampleSpeech: "你好！学习中文就像画画一样有趣。",
      sampleAr: "مرحباً! تعلّم اللغة الصينية ممتع تماماً مثل رسم اللوحات الفنية.",
      chapters: [
        { id: "c1", wk: "W1–W3", title: "نظام البينيين (Pinyin) والنغمات الأربع (mā má mǎ mà) و 50 جذراً بصرياً", zobda: ["تغيّر النغمة يغيّر المعنى بالكامل (mā أم ⇄ mǎ حصان)!", "اربط كل رمز بقصة جذوره: 休 (يرتاح) = إنسان 亻 + شجرة 木."] },
        { id: "c2", wk: "W4–W6", title: "الترتيب المنطقي للجملة الصينية (فاعل + زمان + مكان + فعل) والميدتيرم", zobda: ["لا تصريف للأفعال في الصينية! الزمن يُعرف بظرف الزمان أو أداة 了.", "الأسئلة بنعم/لا تُبنى ببساطة بإضافة 吗 (ma) في نهاية الجملة!"] },
        { id: "c3", wk: "W7–W12", title: "مفردات HSK 1–2 الكاملة، الأرقام والعمل، ومحاكاة اختبار HSK الرسمي", zobda: ["الأرقام الصينية عبقرية: 98 = 九十八 (9-10-8).", "استخدم 您 (nín) للاحترام في الاجتماعات بدلاً من 你 (nǐ)."] }
      ],
      exam: [
        { q: "ما معنى الرمز الصيني 休 (xiū) المكوّن من (إنسان 亻 + شجرة 木)؟", speak: "休息", opts: ["يعمل", "يرتاح / يستريح", "يسافر", "يقرأ"], ans: 1, exp: "إنسان يستند إلى شجرة = يرتاح (xiū)!" },
        { q: "كيف تحوّل الجملة الصينية إلى سؤال (هل...؟)؟", speak: "你好吗", opts: ["تقلب الفعل والفاعل", "تضيف الأداة 吗 (ma) في نهاية الجملة", "تغيّر النغمة الأولى للرابعة", "تحذف الفاعل"], ans: 1, exp: "إضافة 吗 (ma) في آخر الجملة الخبرية يحولها فوراً إلى سؤال!" }
      ]
    },
    {
      code: "RUS-103", lang: "ru", langCode: "ru-RU", flag: "🇷🇺", credits: 3, dayOffset: 1, slot: 1,
      titleAr: "اللغة الروسية الأكاديمية (مسار TORFL / ТРКИ)", titleEn: "Academic Russian (TORFL / ТРКИ Track)",
      certName: "TORFL (ТРКИ) A1 → B1 Track", institution: "جامعة موسكو الحكومية (MSU) • معهد بوشكين",
      prof: "د. إيلينا فولكوفا (Prof. Elena Volkova)", profBio: "أستاذة الأبجدية السيريلية والحالات الإعرابية الروسية الست والأدب الروسي.",
      officialUrl: "https://pushkininstitute.ru/",
      sampleSpeech: "Здравствуйте! Русский язык очень красивый и логичный.",
      sampleAr: "مرحباً بكم! اللغة الروسية جميلة جداً ومنطقية بمجرد فهم مفاتيحها.",
      chapters: [
        { id: "r1", wk: "W1–W3", title: "الأبجدية السيريلية (المطبوع والمتصل Cursive) وقاعدة Akanie في النطق", zobda: ["حرف o غير المشدد يُنطق مثل a (молоко = مَلاكو)!", "انتبه للخط اليدوي: الحرف т يُكتب كـ m والحرف и يُكتب كـ u."] },
        { id: "r2", wk: "W4–W6", title: "جنس الأسماء الثلاثة وأهم 3 حالات إعرابية (المفعول والمجرور والملكية)", zobda: ["نهاية الكلمة تحدد جنسها بسهولة: ساكن=مذكر، а/я=مؤنث، о/е=محايد.", "لا يوجد فعل (يكون) في الحاضر بالروسية: Я инженер = أنا مهندس!"] },
        { id: "r3", wk: "W7–W12", title: "الحالات الست الكاملة، الأفعال التامة والناقصة، ومحاكاة اختبار TORFL", zobda: ["الروسية تميّز بين فعل مستمر (Imperfective) وفعل مكتمل النتيجة (Perfective).", "احذر من الأصدقاء المزيفين: магазин تعني «متجر» لا مجلة!"] }
      ],
      exam: [
        { q: "كيف يُنطق حرف (о) غير المشدد في كلمة Хорошо الروسية؟", speak: "Хорошо", opts: ["يُنطق واواً مضمومة دائماً", "يُنطق مثل (a) خفيفة — قاعدة Akanie", "يُحذف تماماً", "يُنطق مثل (u)"], ans: 1, exp: "قاعدة Akanie تجعل النطق الروسي طبيعياً وأصيلاً (خَراشو)!" },
        { q: "ماذا تعني الكلمة الروسية магазин؟", speak: "магазин", opts: ["مجلة", "متجر / محل", "مطار", "مكتب"], ans: 1, exp: "صديق مزيف شهير: магазин = متجر، أما مجلة فهي журнал!" }
      ]
    },
    {
      code: "FRA-104", lang: "fr", langCode: "fr-FR", flag: "🇫🇷", credits: 3, dayOffset: 1, slot: 2,
      titleAr: "اللغة الفرنسية الأكاديمية (مسار DELF السوربون)", titleEn: "Academic French (DELF / Sorbonne Track)",
      certName: "DELF A1 → B1 Track", institution: "جامعة السوربون • RFI Savoirs",
      prof: "د. جان لوك مورو (Prof. Jean-Luc Moreau)", profBio: "أستاذ الصوتيات الفرنسية وربط الحروف (Liaison) وممتحن رسمي لشهادات DELF/DALF.",
      officialUrl: "https://francaisfacile.rfi.fr/en/",
      sampleSpeech: "Bonjour ! Chaque jour est une nouvelle étape vers l'élégance en français.",
      sampleAr: "صباح الخير! كل يوم هو خطوة جديدة نحو الأناقة والطلاقة بالفرنسية.",
      chapters: [
        { id: "f1", wk: "W1–W3", title: "الحروف الصامتة، الحروف الأنفية (an/on/in)، وفن الوصل (Liaison)", zobda: ["الحرف الأخير غالباً صامت إلا إذا تبعه حرف علة (Les amis = لي-زامي).", "معزولة تماماً عن الإيطالية بيوم كامل لحماية نقاء نطقك!"] },
        { id: "f2", wk: "W4–W6", title: "الأرقام الفرنسية، صيغة Vous/Tu، والحوارات الحياتية والميدتيرم", zobda: ["الرقم 97 = quatre-vingt-dix-sept (4×20 + 17)!", "أدوات التجزئة (du, de la, des) أساسية عند طلب الطعام والقهوة."] },
        { id: "f3", wk: "W7–W12", title: "الماضي المركب (Passé Composé)، ثقافة باريس، ومحاكاة DELF A1/A2", zobda: ["أفعال الحركة الـ 14 (DR MRS VANDERTRAMP) تأخذ être في الماضي.", "كلمة actuellement تعني «حالياً» لا فعلياً!"] }
      ],
      exam: [
        { q: "ما قيمة الرقم الفرنسي quatre-vingt-dix-sept؟", speak: "quatre-vingt-dix-sept", opts: ["77", "87", "97", "94"], ans: 2, exp: "4 × 20 (80) + 17 = 97!" },
        { q: "ماذا تعني الكلمة الفرنسية actuellement؟", speak: "actuellement", opts: ["فعلياً", "حالياً / في الوقت الراهن", "قديم جداً", "بسرعة"], ans: 1, exp: "actuellement = حالياً (صديق مزيف شهير مع actually الإنجليزية)!" }
      ]
    },
    {
      code: "ITA-105", lang: "it", langCode: "it-IT", flag: "🇮🇹", credits: 3, dayOffset: 2, slot: 1,
      titleAr: "اللغة الإيطالية الأكاديمية (مسار CILS سيينا)", titleEn: "Academic Italian (CILS Siena Track)",
      certName: "CILS A1 → B1 Track", institution: "جامعة سيينا للأجانب • Rai Scuola",
      prof: "د. صوفيا كونتيني (Prof. Sofia Contini)", profBio: "أستاذة الإيطالية المعاصرة وإيقاع الحروف المزدوجة وممتحنة شهادة CILS.",
      officialUrl: "https://www.raiscuola.rai.it/italianoperstranieri",
      sampleSpeech: "Buongiorno! La lingua italiana è musica pura quando la parli con il cuore.",
      sampleAr: "صباح الخير! اللغة الإيطالية موسيقى خالصة عندما تنطقها بثقة وإيقاع.",
      chapters: [
        { id: "i1", wk: "W1–W3", title: "القراءة الصوتية 100%، نطق c/g، وإيقاع الحروف المزدوجة (pala vs palla)", zobda: ["الإيطالية تُقرأ كما تُكتب بدقة موسيقية مذهلة!", "تشديد الحرف المزدوج ضروري جداً: anno (سنة) ⇄ ano!"] },
        { id: "i2", wk: "W4–W6", title: "المحادثة في إيطاليا، المطبخ والثقافة، ودرع الفصل عن الفرنسية (FR↔IT)", zobda: ["غالباً يُحذف الضمير الشخصي لأن نهاية الفعل واضحة (Parlo = أنا أتكلم).", "انتبه للصديق المزيف: camera = غرفة، و burro = زبدة!"] },
        { id: "i3", wk: "W7–W12", title: "الماضي القريب (Passato Prossimo)، صيغة الاحترام Lei، ومحاكاة CILS", zobda: ["صيغة الاحترام الرسمية في إيطاليا تستخدم ضمير المؤنث الغائب Lei!", "تُدرّس يوم الثلاثاء — معزولة بيوم كامل عن حصة الفرنسية يوم الإثنين!"] }
      ],
      exam: [
        { q: "ما معنى كلمة camera باللغة الإيطالية؟", speak: "camera", opts: ["آلة تصوير", "غرفة", "سيارة", "نافذة"], ans: 1, exp: "camera تعني «غرفة» (مثل غرفة فندق camera d'albergo)!" },
        { q: "ما الفرق بين pala و palla بالإيطالية؟", speak: "pala, palla", opts: ["لا يوجد فرق", "pala مجرفة و palla كرة — التشديد يغيّر المعنى!", "الاثنتان تعنيان كرة", "فرق بين المذكر والمؤنث"], ans: 1, exp: "إطالة نطق الحرف المزدوج (ll) أساسية في النطق الإيطالي الصحيح!" }
      ]
    }
  ];

  function defaultState() {
    return {
      studentName: "فيصل — FAISAL (دفعة 2027)",
      shiftId: "afterUni",
      termId: 1,
      currentWeek: 1,
      termStartSunday: "2027-01-03",
      records: {}, // { "t1_w1_GER-101": { status: "present"|"late"|"excused", at: ISO, reason?: "" } }
      overrides: {}, // { "t1_w1_GER-101": { newDate?: "", hm?: [h1,m1,h2,m2], note: "" } }
      chaptersDone: {},
      grades: {
        "GER-101": { att: 10, quiz: 18, mid: 27, fin: 36 },
        "CHN-102": { att: 10, quiz: 17, mid: 26, fin: 35 },
        "RUS-103": { att: 10, quiz: 17, mid: 25, fin: 35 },
        "FRA-104": { att: 10, quiz: 18, mid: 27, fin: 36 },
        "ITA-105": { att: 10, quiz: 19, mid: 28, fin: 37 }
      },
      examScore: {},
      petitions: [],
      profChat: {}
    };
  }

  let st = (() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || "null") || {};
      const merged = Object.assign(defaultState(), parsed);
      // Auto-migrate existing users to the new after-university schedule & Faisal's name
      if (!merged.migratedV39) {
        merged.shiftId = "afterUni";
        if (!parsed.studentName || parsed.studentName.includes("طالب مَدار")) merged.studentName = "فيصل — FAISAL (دفعة 2027)";
        merged.migratedV39 = true;
      }
      return merged;
    }
    catch (e) { return defaultState(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]); }
  function toast(msg, kind = "info") { if (bridge && bridge.showToast) bridge.showToast(msg, kind); }
  function getCourse(code) { return COURSES.find((c) => c.code === code) || COURSES[0]; }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function fmtHM(h, m) { return `${pad2(h % 12 || 12)}:${pad2(m)} ${h >= 12 ? "م" : "ص"}`; }
  function fmtRange(a) { return `${fmtHM(a[0], a[1])} – ${fmtHM(a[2], a[3])}`; }

  function speak(langCode, text) {
    try {
      if (window.QuinqueAudio && window.QuinqueAudio.speak) { window.QuinqueAudio.speak(text, langCode, { rate: 0.95 }); return; }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text); u.lang = langCode; u.rate = 0.95;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  const TERM_STARTS = { 1: "2027-01-03", 2: "2027-04-18", 3: "2027-08-29" };
  const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function fmtDateAr(dt) { return `${dt.getDate()} ${MONTHS_AR[dt.getMonth()]} ${dt.getFullYear()}`; }

  function getWeekSessions(weekNum) {
    const sh = SHIFTS[st.shiftId] || SHIFTS.afterUni;
    const baseStr = TERM_STARTS[st.termId] || "2027-01-03";
    const p = baseStr.split("-").map(Number);
    const daysAr = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس"];
    const base = COURSES.map((c) => {
      const hm = c.slot === 1 ? sh.c1 : sh.c2;
      const key = `t${st.termId}_w${weekNum}_${c.code}`;
      const ov = (st.overrides || {})[key];
      const useHm = (ov && ov.hm) ? ov.hm : hm;
      let start = new Date(p[0], (p[1] || 1) - 1, (p[2] || 3) + (weekNum - 1) * 7 + c.dayOffset, useHm[0], useHm[1], 0, 0);
      let end = new Date(start.getTime()); end.setHours(useHm[2], useHm[3], 0, 0);
      if (ov && ov.newDate) {
        const dp = ov.newDate.split("-").map(Number);
        start = new Date(dp[0], (dp[1] || 1) - 1, dp[2] || 1, useHm[0], useHm[1], 0, 0);
        end = new Date(dp[0], (dp[1] || 1) - 1, dp[2] || 1, useHm[2], useHm[3], 0, 0);
      }
      return { key, code: c.code, course: c, dayAr: daysAr[c.dayOffset], dateAr: fmtDateAr(start), hm: useHm, start, end, note: ov ? ov.note : "" };
    });
    return base;
  }

  function evalSession(sess) {
    const rec = st.records[sess.key];
    if (rec && rec.status === "present") return { state: "present", lbl: "✅ حاضر بالوقت", cls: "open", canIn: false };
    if (rec && rec.status === "late") return { state: "late", lbl: "🟡 متأخر", cls: "wait", canIn: false };
    if (rec && rec.status === "excused") return { state: "excused", lbl: "📄 عذر بإذن الأستاذ", cls: "open", canIn: false };
    const now = Date.now(), stMs = sess.start.getTime();
    if (now < stMs) {
      const days = Math.floor((stMs - now) / 86400000);
      const hrs = Math.floor(((stMs - now) % 86400000) / 3600000);
      return { state: "locked", lbl: days > 0 ? `🔒 خلال ${days}ي ${hrs}س` : `🔒 خلال ${hrs}س`, cls: "wait", canIn: false };
    }
    if (now <= stMs + 15 * 60000) return { state: "open_ok", lbl: "🟢 التحضير مفتوح الآن!", cls: "open", canIn: true, kind: "present" };
    if (now <= stMs + 30 * 60000) return { state: "open_late", lbl: "🟡 تحضير متأخر!", cls: "wait", canIn: true, kind: "late" };
    return { state: "absent", lbl: "🔴 غائب تلقائياً!", cls: "wait", canIn: false };
  }

  function computeGpa() {
    let sum5 = 0, sum4 = 0, cnt = 0;
    COURSES.forEach((c) => {
      const g = st.grades[c.code] || { att: 10, quiz: 15, mid: 25, fin: 35 };
      const tot = Math.min(100, Number(g.att || 0) + Number(g.quiz || 0) + Number(g.mid || 0) + Number(g.fin || 0));
      let g5 = 2.0, g4 = 1.0;
      if (tot >= 95) { g5 = 5.0; g4 = 4.0; }
      else if (tot >= 90) { g5 = 4.75; g4 = 3.75; }
      else if (tot >= 85) { g5 = 4.5; g4 = 3.5; }
      else if (tot >= 80) { g5 = 4.0; g4 = 3.0; }
      else if (tot >= 75) { g5 = 3.5; g4 = 2.5; }
      else if (tot >= 70) { g5 = 3.0; g4 = 2.0; }
      sum5 += g5; sum4 += g4; cnt++;
    });
    return { g5: (sum5 / cnt).toFixed(2), g4: (sum4 / cnt).toFixed(2) };
  }

  function getCefrForTerm(t) { return t === 1 ? "A1 (تأسيس معتمد)" : t === 2 ? "A2 (محادثة عملية)" : "B1 (مستقل وطليق)"; }

  // ===================== MAIN RENDER =====================
  function renderLangAcademyView(host) {
    const target = host || document.getElementById("langAcademyHost");
    if (!target) return;
    const gpa = computeGpa();
    const tabs = [
      { id: "schedule", ico: "📅", lbl: "الجدول الصارم (15 ساعة • صفر تعارض)" },
      { id: "professors", ico: "👩‍🏫", lbl: "الأساتذة الـ 5 والساعات المكتبية" },
      { id: "courses", ico: "📚", lbl: "المناهج الدولية (Goethe/HSK/DELF/CILS/TORFL)" },
      { id: "exams", ico: "📝", lbl: "الاختبارات الصوتية والمعدل GPA" },
      { id: "drip", ico: "🗓️", lbl: "التفعيل بالأسبوع والترم (100 أداة)" },
      { id: "certificates", ico: "🏆", lbl: "الشهادات الرسمية والدبلوم (PDF)" }
    ];

    target.innerHTML = `
      <div class="lounge-hero" style="margin-bottom:14px;">
        <div>
          <div class="lounge-kicker">☀️ أكاديمية مَدار الدولية للغات الخمس — نظام جامعي متكامل ومعزول 100% في عالم الشمس</div>
          <h2 class="lounge-h2">دبلوم اللغات الخمس المعتمد: 15 ساعة (5 لغات × 3 ساعات) — الأترَام الثلاثة 2027</h2>
          <p class="lounge-sub">جدول محاضرات صارم يبدأ بعد الجامعة مباشرة وينتهي قبل الفجر (03:45 ص – 04:55 ص • 🕌 05:00–05:30 ص صلاة الفجر بدون محاضرات!) • عزل تام بين الفرنسية والإيطالية • 5 أساتذة دوليين • وشهادات رسمية باسم فيصل (FAISAL)!</p>
        </div>
        <div class="uni-kpi-strip">
          <div class="uni-kpi"><span>الساعات</span><strong>15h</strong></div>
          <div class="uni-kpi"><span>الترم الحالي</span><strong>T${st.termId} • W${st.currentWeek}</strong></div>
          <div class="uni-kpi"><span>المستوى المستهدف</span><strong>${st.termId === 1 ? "A1" : st.termId === 2 ? "A2" : "B1"}</strong></div>
          <div class="uni-kpi"><span>المعدل (5/4)</span><strong>${gpa.g5} / ${gpa.g4}</strong></div>
        </div>
      </div>

      <!-- Term & Week Selector -->
      <div class="pro-card" style="margin-bottom:12px;padding:10px 14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[[1, "❄️ الترم 1: شتاء 2027 (A1)"], [2, "☀️ الترم 2: صيف 2027 (A2)"], [3, "🏆 الترم 3: خريف 2027 (B1 + الشهادات)"]].map(([id, lbl]) => `
              <button type="button" class="mini ${st.termId === id ? "navy" : ""}" onclick="QLA.setTerm(${id})">${lbl}</button>
            `).join("")}
          </div>
          <a href="/api/calendar/madar_languages_2027.ics" download="madar_languages_2027.ics" style="text-decoration:none;">
            <button type="button" class="mini navy">🔔 إضافة جدول اللغات وإشعاراته للآيفون (.ics)</button>
          </a>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${Array.from({ length: 12 }, (_, i) => i + 1).map((w) => `
            <button type="button" class="mini ${st.currentWeek === w ? "navy" : ""}" onclick="QLA.setWeek(${w})">${w === 6 ? "W6 ميدتيرم" : w === 12 ? "W12 فاينل" : "W" + w}</button>
          `).join("")}
        </div>
      </div>

      <!-- Sub-Navigation -->
      <div class="qx-tabs-bar">
        ${tabs.map((tb) => `<button type="button" class="mini ${activeTab === tb.id ? "navy" : ""}" onclick="QLA.setTab('${tb.id}')">${tb.ico} ${tb.lbl}</button>`).join("")}
      </div>

      <div id="qlaSubHost"></div>
    `;

    const sub = document.getElementById("qlaSubHost");
    if (activeTab === "schedule") renderScheduleTab(sub);
    else if (activeTab === "professors") renderProfessorsTab(sub);
    else if (activeTab === "courses") renderCoursesTab(sub);
    else if (activeTab === "exams") renderExamsTab(sub);
    else if (activeTab === "drip") renderDripTab(sub);
    else renderCertificatesTab(sub);
  }

  // 1) STRICT SCHEDULE & ATTENDANCE TAB
  function renderScheduleTab(host) {
    const sessions = getWeekSessions(st.currentWeek);
    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>⏰ التوقيت المعتمد لأكاديمية اللغات (مباشرة بعد كلاسات الجامعة 12:15 ص – 03:30 ص):</strong>
            <div class="subtitle">تنتهي الجامعة 03:30 ص ← استراحة 15 دقيقة ← تبدأ اللغات 03:45 ص! (الأحد: 🇩🇪 + 🇨🇳 • الإثنين: 🇷🇺 + 🇫🇷 • الثلاثاء: 🇮🇹 معزولة بيوم كامل عن الفرنسية!).</div>
          </div>
          <select class="input-field" onchange="QLA.setShift(this.value)">
            ${Object.keys(SHIFTS).map((k) => `<option value="${k}" ${st.shiftId === k ? "selected" : ""}>${SHIFTS[k].labelAr}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="drip-cards-grid qla-6grid">
        ${sessions.map((s) => {
          const ev = evalSession(s);
          return `
            <div class="drip-card ${ev.state === "present" ? "is-open" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="bt-badge level">${s.course.flag} ${s.code} (3h)</span>
                <span class="drip-pill ${ev.cls}">${ev.lbl}</span>
              </div>
              <strong style="display:block;margin:8px 0 4px;font-size:0.94rem;">${esc(s.course.titleAr)}</strong>
              <div style="font-size:0.79rem;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <span>📅 ${s.dayAr} ${esc(s.dateAr)}</span>
                <span style="white-space:nowrap;">⏰ ${fmtRange(s.hm)}</span>
              </div>
              <div style="font-size:0.77rem;margin:6px 0 10px;">👩‍🏫 ${esc(s.course.prof)} ${s.note ? `<br/><span style="color:#0f766e;font-weight:800;">📝 ${esc(s.note)}</span>` : ""}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;">
                ${ev.canIn ? `<button type="button" class="navy mini" onclick="QLA.checkIn('${s.key}','${ev.kind}')">✅ تحضير فوري</button>` : ""}
                <button type="button" class="mini" onclick="QLA.openProf('${s.code}')">👩‍🏫 دخول قاعة الأستاذ</button>
                <button type="button" class="mini" onclick="QLA.speak('${s.course.langCode}','${s.course.sampleSpeech.replace(/'/g, "\\'")}')">🔊 تهيئة سمعية</button>
              </div>
            </div>
          `;
        }).join("")}
        <!-- 6th Symmetrical Card: Wed/Thu Review & Polyglot Conversation Lab -->
        <div class="drip-card is-open">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="bt-badge level">🗣️ REV-106 • مراجعة ونطق</span>
            <span class="drip-pill open">✅ الأربعاء والخميس</span>
          </div>
          <strong style="display:block;margin:8px 0 4px;font-size:0.94rem;">جلسة المراجعة السمعية والمحادثة الخماسية</strong>
          <div style="font-size:0.79rem;color:var(--muted);">📅 الأربعاء: 🇩🇪 + 🇨🇳 + 🇷🇺 • الخميس: 🇫🇷 + 🇮🇹 (بفاصل 60 دقيقة!)</div>
          <div style="font-size:0.77rem;margin:6px 0 10px;">🧠 تثبيت بطاقات SRS + الاستماع للروايات والأغاني وتجهيز الميدتيرم.</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;">
            <button type="button" class="navy mini" onclick="switchView('srs')">🧠 ابدأ مراجعة SRS</button>
            <button type="button" class="mini" onclick="switchView('lang100')">✨ مختبرات الـ 100 أداة</button>
          </div>
        </div>
      </div>
    `;
  }

  // 2) 5 INTERNATIONAL PROFESSORS + OFFICE HOURS PETITION DESK
  function renderProfessorsTab(host) {
    const c = getCourse(activeCode);
    const msgs = st.profChat[c.code] || [
      { who: "prof", txt: `أهلاً بك في قاعتي! أنا ${c.prof}. اضغط «🔊 استماع للدرس» أو اسألني أي سؤال، أو قدّم طلباً في الساعات المكتبية لتعديل موعد حصتك.` }
    ];
    host.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${COURSES.map((co) => `<button type="button" class="mini ${co.code === c.code ? "navy" : ""}" onclick="QLA.openProf('${co.code}')">${co.flag} ${co.code} • ${co.prof.split("(")[0]}</button>`).join("")}
      </div>

      <div class="madar-widgets-grid">
        <!-- Lecture & Interactive Q&A -->
        <div class="pro-card">
          <span class="bt-badge level">${c.flag} ${c.code} • ${esc(c.institution)}</span>
          <h3 style="margin:6px 0 4px;">👩‍🏫 ${esc(c.prof)}</h3>
          <p class="subtitle" style="margin:0 0 10px;">${esc(c.profBio)}</p>
          <div class="prov-item" style="margin-bottom:10px;">
            <strong class="ltr-text">${esc(c.sampleSpeech)}</strong>
            <div style="font-size:0.78rem;color:var(--muted);margin:4px 0 6px;">${esc(c.sampleAr)}</div>
            <button type="button" class="navy mini" onclick="QLA.speak('${c.langCode}','${c.sampleSpeech.replace(/'/g, "\\'")}')">🔊 استماع للشرح بصوت أصلي</button>
          </div>
          <div style="max-height:170px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
            ${msgs.map((m) => `<div class="prov-item" style="background:${m.who === "prof" ? "rgba(15,76,58,0.12)" : "rgba(59,130,246,0.12)"};font-size:0.8rem;"><strong>${m.who === "prof" ? c.flag + " الأستاذ:" : "🧑‍🎓 أنت:"}</strong> ${esc(m.txt)}</div>`).join("")}
          </div>
          <div style="display:flex;gap:6px;">
            <input id="qlaChatIn" class="input-field" style="flex:1;" placeholder="اسأل الأستاذ عن قاعدة أو نطق أو اختبار..." />
            <button type="button" class="navy mini" onclick="QLA.askProf('${c.code}')">إرسال</button>
          </div>
        </div>

        <!-- Strict Office Hours Petition Desk -->
        <div class="pro-card" style="border-color:rgba(234,179,8,0.45);">
          <h3 style="margin-top:0;">🏛️ الساعات المكتبية (تعديل موعد / إذن غياب / تأجيل)</h3>
          <p class="subtitle">بصفتك طالباً ملتزماً، يمكنك تقديم طلب رسمي للأستاذ في حالات العمل أو الظروف الطارئة ليعدّل جدول الأسبوع تلقائياً:</p>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
            <select id="qlaPetKind" class="input-field">
              <option value="reschedule">⏰ تغيير وقت حصة ${c.code} هذا الأسبوع (إلى 08:30 م)</option>
              <option value="excuse">📄 طلب إذن غياب بعذر رسمي عن حصة ${c.code} (بدون غياب!)</option>
              <option value="postpone">📅 تأجيل حصة ${c.code} إلى يوم الجمعة كحصة تعويضية</option>
            </select>
            <textarea id="qlaPetReason" class="input-field" style="min-height:74px;" placeholder="اذكر ظرفك بوضوح (مثل: وردية عمل إضافية في شركة الطاقة أو اختبار جامعي)..."></textarea>
            <button type="button" class="navy mini" onclick="QLA.submitPetition('${c.code}')">📨 تقديم الطلب للأستاذ للمراجعة الفورية</button>
          </div>
          ${st.petitions.length ? `<div style="margin-top:10px;"><strong>سجل قرارات الساعات المكتبية:</strong>${st.petitions.slice(0, 4).map((p) => `<div class="prov-item" style="margin-top:5px;font-size:0.76rem;">✅ <strong>${p.code}:</strong> ${esc(p.decision)}</div>`).join("")}</div>` : ""}
        </div>
      </div>
    `;
  }

  // 3) ACCREDITED COURSES & OFFICIAL SYLLABI
  function renderCoursesTab(host) {
    const c = getCourse(activeCode);
    host.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${COURSES.map((co) => `<button type="button" class="mini ${co.code === c.code ? "navy" : ""}" onclick="QLA.selectCourse('${co.code}')">${co.flag} ${co.code} (${co.credits}h)</button>`).join("")}
      </div>
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <span class="bt-badge level">${c.flag} ${esc(c.certName)} • ${esc(c.institution)}</span>
            <h3 style="margin:6px 0 4px;">${c.code}: ${esc(c.titleAr)}</h3>
          </div>
          <a href="${esc(c.officialUrl)}" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="navy mini">🌐 افتح المرجع الدولي الرسمي ↗</button></a>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${c.chapters.map((ch) => {
          const done = Boolean(st.chaptersDone[ch.id]);
          return `
            <div class="pro-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>📖 ${ch.wk}: ${esc(ch.title)}</strong>
                <button type="button" class="mini ${done ? "navy" : ""}" onclick="QLA.toggleCh('${ch.id}')">${done ? "✅ مكتمل" : "⬜ إتمام الوحدة"}</button>
              </div>
              <ul style="margin:8px 0 0;padding-inline-start:18px;font-size:0.82rem;line-height:1.65;">
                ${ch.zobda.map((z) => `<li>${esc(z)}</li>`).join("")}
              </ul>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // 4) REAL AUDIO EXAMS & GPA GRADEBOOK
  function renderExamsTab(host) {
    const c = getCourse(activeCode);
    const q = c.exam[activeExamQ % c.exam.length];
    const gpa = computeGpa();
    host.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${COURSES.map((co) => `<button type="button" class="mini ${co.code === c.code ? "navy" : ""}" onclick="QLA.selectCourse('${co.code}')">${co.flag} اختبار ${co.code}</button>`).join("")}
      </div>

      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
          <strong>🎧 اختبار الاستماع والقواعد الرسمي — ${c.flag} ${c.code} (${esc(c.certName)})</strong>
          <span class="bt-badge level">نقاطك: ${st.examScore[c.code] || 0}</span>
        </div>
        <p style="font-weight:900;margin:10px 0;">${esc(q.q)}</p>
        <button type="button" class="mini" style="margin-bottom:8px;" onclick="QLA.speak('${c.langCode}','${q.speak.replace(/'/g, "\\'")}')">🔊 استمع للجملة بصوت ناطق أصلي</button>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${q.opts.map((o, i) => `<button type="button" class="mini" style="text-align:start;" onclick="QLA.answerExam('${c.code}',${i},${q.ans},'${esc(q.exp).replace(/'/g, "\\'")}')">${i + 1}) ${esc(o)}</button>`).join("")}
        </div>
        <div id="qlaExamFb" style="margin-top:8px;font-size:0.82rem;font-weight:800;"></div>
        <button type="button" class="navy mini" style="margin-top:8px;" onclick="QLA.nextExamQ()">السؤال التالي ←</button>
      </div>

      <!-- 5-Language GPA Gradebook -->
      <div class="pro-card">
        <h3 style="margin-top:0;">📊 السجل الأكاديمي والمعدل الفصلي لأكاديمية اللغات (GPA: ${gpa.g5}/5.0 • ${gpa.g4}/4.0)</h3>
        <div class="drip-cards-grid">
          ${COURSES.map((co) => {
            const g = st.grades[co.code] || { att: 10, quiz: 17, mid: 26, fin: 35 };
            const tot = Math.min(100, Number(g.att) + Number(g.quiz) + Number(g.mid) + Number(g.fin));
            return `
              <div class="drip-card is-open">
                <strong>${co.flag} ${co.code} — ${tot}/100 (${tot >= 95 ? "A+" : tot >= 90 ? "A" : tot >= 85 ? "B+" : "B"})</strong>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:8px;font-size:0.72rem;">
                  <label>حضور/10<input type="number" max="10" min="0" class="input-field" style="width:100%;" value="${g.att}" onchange="QLA.setGrade('${co.code}','att',this.value)" /></label>
                  <label>نطق/20<input type="number" max="20" min="0" class="input-field" style="width:100%;" value="${g.quiz}" onchange="QLA.setGrade('${co.code}','quiz',this.value)" /></label>
                  <label>ميد/30<input type="number" max="30" min="0" class="input-field" style="width:100%;" value="${g.mid}" onchange="QLA.setGrade('${co.code}','mid',this.value)" /></label>
                  <label>فاينل/40<input type="number" max="40" min="0" class="input-field" style="width:100%;" value="${g.fin}" onchange="QLA.setGrade('${co.code}','fin',this.value)" /></label>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // 5) LINK TO 100 PROGRESSIVE LANGUAGE TOOLS
  function renderDripTab(host) {
    host.innerHTML = `
      <div class="pro-card" style="text-align:center;padding:24px;">
        <h3 style="margin-top:0;">🗓️ الـ 100 أداة لغوية التفاعلية (#L101–#L200) مربوطة بمراحلك الخمس!</h3>
        <p class="subtitle">كل مرحلة تفتح تلقائياً 20 أداة جديدة مع تقدمك من A1 ← A2 ← B1 بدون أي زحمة.</p>
        <button type="button" class="navy mini" onclick="switchView('lang100')">✨ افتح مختبرات مَدار اللغوية المتدرجة (100 أداة) ←</button>
      </div>
    `;
  }

  // 6) OFFICIAL PRINTABLE CERTIFICATES & MASTER POLYGLOT DIPLOMA (PDF)
  function renderCertificatesTab(host) {
    const gpa = computeGpa();
    host.innerHTML = `
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <label style="font-weight:800;font-size:0.84rem;">الاسم المطبوع على الشهادات الرسمية:
            <input class="input-field" style="min-width:250px;margin-inline-start:8px;" value="${esc(st.studentName)}" onchange="QLA.setStudentName(this.value)" />
          </label>
          <button type="button" class="navy mini" onclick="window.print()">🖨️ طباعة / حفظ الشهادات كملف PDF</button>
        </div>
      </div>

      <!-- Master 5-Language Polyglot Diploma -->
      <div class="pro-card" style="margin-bottom:14px;border:2.5px solid #ca8a04;background:linear-gradient(145deg,#faf6ee,#f2eadb);color:#14213d;text-align:center;padding:24px;">
        <img src="assets/madar_logo_sun.png?v=48" alt="MADAR Official Seal" style="width:74px;height:74px;border-radius:18px;box-shadow:0 8px 22px rgba(20,33,61,0.22);margin-bottom:8px;" />
        <div style="font-size:0.78rem;letter-spacing:2px;font-weight:900;color:#0f4c3a;">MADAR GLOBAL LANGUAGES ACADEMY • أكاديمية مَدار الدولية للغات</div>
        <h2 style="margin:8px 0 4px;font-size:1.45rem;color:#14213d;">🏆 دبلوم مَدار الدولي في اللغات الخمس (15 ساعة معتمدة)</h2>
        <div style="font-size:0.85rem;color:#475569;margin-bottom:10px;">Master Polyglot Diploma — German (Goethe) • Mandarin (HSK) • Russian (TORFL) • French (DELF) • Italian (CILS)</div>
        <div style="font-size:1.25rem;font-weight:900;color:#0f4c3a;margin:10px 0;">${esc(st.studentName)}</div>
        <div style="font-size:0.84rem;line-height:1.7;">
          أتمّ بنجاح متطلبات <strong>الترم ${st.termId} • المستوى ${getCefrForTerm(st.termId)}</strong> بمعدل تراكمي <strong>${gpa.g5} / 5.00</strong> (<strong>${gpa.g4} / 4.00</strong>) وفق معايير الإطار الأوروبي المرجعي المشترك <strong>CEFR</strong>.
        </div>
        <div style="display:flex;justify-content:space-around;flex-wrap:wrap;gap:10px;margin-top:14px;padding-top:10px;border-top:1px solid rgba(20,33,61,0.18);font-size:0.76rem;font-weight:800;">
          <span>الرقم التسلسلي: MADAR-POLY-2027-T${st.termId}</span>
          <span>التوقيع: عمادة أكاديمية مَدار للغات</span>
          <span>تاريخ الإصدار: ${new Date().toISOString().slice(0, 10)}</span>
        </div>
      </div>

      <!-- 5 Individual Official Track Certificates -->
      <div class="drip-cards-grid">
        ${COURSES.map((co) => {
          const g = st.grades[co.code] || { att: 10, quiz: 17, mid: 26, fin: 35 };
          const tot = Math.min(100, Number(g.att) + Number(g.quiz) + Number(g.mid) + Number(g.fin));
          return `
            <div class="pro-card" style="border:1.5px solid rgba(202,138,4,0.65);text-align:center;">
              <div style="font-size:1.6rem;">${co.flag}</div>
              <div style="font-size:0.72rem;font-weight:900;color:#ca8a04;">شهادة إتمام مسار رسمي • ${co.code}</div>
              <strong style="display:block;margin:4px 0;font-size:0.95rem;">${esc(co.certName)}</strong>
              <div style="font-size:0.82rem;font-weight:800;margin:4px 0;">${esc(st.studentName)}</div>
              <div style="font-size:0.76rem;color:var(--muted);">الدرجة النهائية: <strong>${tot}/100</strong> • المستوى: <strong>${getCefrForTerm(st.termId)}</strong></div>
              <div style="font-size:0.7rem;color:#0f766e;margin-top:6px;">👩‍🏫 توقيع: ${esc(co.prof.split("(")[0])} • ID: MDR-${co.code}-27</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  window.QLA = {
    init(b) { bridge = b; },
    COURSES,
    renderLangAcademyView,
    speak,
    setTab(t) { activeTab = t; renderLangAcademyView(); },
    setTerm(id) { st.termId = id; save(); renderLangAcademyView(); },
    setWeek(w) { st.currentWeek = w; save(); renderLangAcademyView(); },
    setShift(id) { st.shiftId = id; save(); toast("⏰ تم تحديث توقيت أكاديمية اللغات!", "ok"); renderLangAcademyView(); },
    selectCourse(code) { activeCode = code; activeExamQ = 0; renderLangAcademyView(); },
    openProf(code) { activeCode = code; activeTab = "professors"; renderLangAcademyView(); },
    checkIn(key, kind) {
      st.records[key] = { status: kind, at: new Date().toISOString() };
      save();
      toast(kind === "present" ? "✅ تم تسجيل حضورك في المحاضرة بالوقت!" : "🟡 تم تسجيل حضورك متأخراً.", "ok");
      renderLangAcademyView();
    },
    toggleCh(id) { st.chaptersDone[id] = !st.chaptersDone[id]; save(); renderLangAcademyView(); },
    askProf(code) {
      const inp = document.getElementById("qlaChatIn");
      const q = ((inp && inp.value) || "").trim();
      if (!q) return;
      const c = getCourse(code);
      st.profChat[code] = st.profChat[code] || [];
      st.profChat[code].push({ who: "me", txt: q });
      const ans = `سؤال ممتاز! في مسار ${c.certName} أنصحك دائماً بالربط بين الاستماع اليومي وقاعدة الوحدة (${c.chapters[0].zobda[0]}) — وجرّب نطق الجملة النموذجية 3 مرات بصوت مسموع!`;
      st.profChat[code].push({ who: "prof", txt: ans });
      save(); renderLangAcademyView();
    },
    submitPetition(code) {
      const kind = (document.getElementById("qlaPetKind") || {}).value;
      const reason = ((document.getElementById("qlaPetReason") || {}).value || "").trim();
      if (reason.length < 6) return toast("⚠️ اكتب سبب طلبك بوضوح (على الأقل 6 أحرف) ليوافق الأستاذ!", "warn");
      const key = `t${st.termId}_w${st.currentWeek}_${code}`;
      let dec = "";
      if (kind === "excuse") {
        st.records[key] = { status: "excused", at: new Date().toISOString(), reason };
        dec = `موافقة على عذر رسمي بدون احتساب غياب للأسبوع ${st.currentWeek} (${reason})`;
      } else if (kind === "reschedule") {
        st.overrides[key] = { hm: [20, 30, 21, 20], note: "تم التعديل لـ 08:30 م بإذن الأستاذ" };
        dec = `تم تعديل وقت ${code} للأسبوع ${st.currentWeek} إلى 08:30 م – 09:20 م!`;
      } else {
        st.overrides[key] = { hm: [17, 0, 17, 50], note: "مؤجلة ليوم الجمعة تعويضاً بإذن الأستاذ" };
        dec = `تم تأجيل ${code} إلى حصة تعويضية يوم الجمعة!`;
      }
      st.petitions.unshift({ code, decision: dec, at: new Date().toISOString() });
      save();
      toast(`✅ ${dec}`, "ok");
      renderLangAcademyView();
    },
    answerExam(code, pick, ans, exp) {
      const fb = document.getElementById("qlaExamFb");
      if (pick === ans) {
        st.examScore[code] = (st.examScore[code] || 0) + 10; save();
        if (fb) fb.innerHTML = `<span style="color:#10b981;">✅ إجابة صحيحة (+10 نقاط)! ${exp}</span>`;
      } else if (fb) {
        fb.innerHTML = `<span style="color:#f87171;">❌ ليست الصحيحة — التوضيح: ${exp}</span>`;
      }
    },
    nextExamQ() { activeExamQ++; renderLangAcademyView(); },
    setGrade(code, field, val) {
      st.grades[code] = st.grades[code] || { att: 10, quiz: 17, mid: 26, fin: 35 };
      st.grades[code][field] = Number(val) || 0;
      save(); renderLangAcademyView();
    },
    setStudentName(v) { st.studentName = v.trim() || "طالب مَدار"; save(); renderLangAcademyView(); }
  };
})();
