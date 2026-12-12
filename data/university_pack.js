/* Quinque Global University — Real World-Best Sec+ & GRC Academic Track (v27)
 * 18 Credit Hours / Term (6 Courses × 3 Credit Hours)
 * Schedule: Sun (2), Mon (2), Tue (2), Wed (Review 3), Thu (Review 3)
 * All textbooks, lectures, frameworks & past exam archives are 100% REAL official open sources.
 */
window.QUINQUE_UNI_DATA = {
  META: {
    termCredits: 18,
    courseCredits: 3,
    totalWeeks: 14,
    midtermWeek: 7,
    finalWeek: 14,
    maxAbsencePct: 25,
    recommendedDegree: {
      arTitle: "الدبلوم العالي الاحترافي التطبيقي (36 ساعة / فصلان) ← مع جسر إكمال البكالوريوس (72 ساعة / 4 فصول)",
      enTitle: "Applied Higher Diploma (36 Credits / 2 Terms) → Seamless B.Sc. Honors Bridge (72 Credits / 4 Terms)",
      whyAr: "بما أنك تهدف للتوظيف السريع براتب عالٍ في Sec+ & GRC داخل شركتك (وإذا كنت أصلاً في السنة الثالثة علوم حاسب): الخيار الأذكى عالمياً ليس إعادة بكالوريوس من الصفر (4 سنوات)، بل مسار الدبلوم العالي المكثف (فصلان = 36 ساعة = 12 مادة عالمية ثقيلة) يجهزك خلال 6–7 أشهر لشهادة CompTIA Security+ SY0-701 وملف مشاريع GRC حقيقي (NIST CSF 2.0 + ISO 27001 + NCA ECC-2:2024)، مع خيار مواصلة الفصلين 3 و4 لمستوى بكالوريوس/ماجستير تخصصي كامل.",
      whyEn: "For rapid high-salary entry into Sec+ & GRC at your company (especially alongside a CS background), an intensive 2-Term Applied Higher Diploma (36 credits, 12 flagship courses) gets you job-ready and SY0-701 + GRC audit-ready in ~7 months, with an optional Terms 3–4 Honors Bridge."
    }
  },

  WEEKLY_SCHEDULE: [
    { dayId: "sun", ar: "الأحد", en: "Sunday", type: "class", typeAr: "يوم محاضرات (مادتان)", typeEn: "Lecture Day (2 Courses)", courses: ["SEC-301", "GRC-302"], noteAr: "محاضرة 1 (90 د) + محاضرة 2 (90 د) + تسجيل الحضور وقراءة الفصل", noteEn: "Class 1 (90m) + Class 2 (90m) + Attendance & Chapter Reading" },
    { dayId: "mon", ar: "الإثنين", en: "Monday", type: "class", typeAr: "يوم محاضرات (مادتان)", typeEn: "Lecture Day (2 Courses)", courses: ["GRC-303", "NET-304"], noteAr: "محاضرة 3 (90 د) + محاضرة 4 (90 د) + تطبيق ضوابط وشبكات", noteEn: "Class 3 (90m) + Class 4 (90m) + Compliance & Network Labs" },
    { dayId: "tue", ar: "الثلاثاء", en: "Tuesday", type: "class", typeAr: "يوم محاضرات (مادتان)", typeEn: "Lecture Day (2 Courses)", courses: ["CRY-305", "SYS-306"], noteAr: "محاضرة 5 (90 د) + محاضرة 6 (90 د) + التشفير وأمن الأنظمة", noteEn: "Class 5 (90m) + Class 6 (90m) + Cryptography & OS Security" },
    { dayId: "wed", ar: "الأربعاء", en: "Wednesday", type: "review", typeAr: "مراجعة مكثفة (3 مواد)", typeEn: "Deep Review (3 Courses)", courses: ["SEC-301", "GRC-302", "GRC-303"], noteAr: "مراجعة «الزبدة» لثلاث مواد + حل أسئلة سابقة + تحديث سجل المخاطر", noteEn: "Review 3 courses: Key Takeaways + Past Exam Questions + GRC Lab" },
    { dayId: "thu", ar: "الخميس", en: "Thursday", type: "review", typeAr: "مراجعة مكثفة (3 مواد)", typeEn: "Deep Review (3 Courses)", courses: ["NET-304", "CRY-305", "SYS-306"], noteAr: "مراجعة «الزبدة» لثلاث مواد + حل مسائل MIT/Cambridge/Berkeley السابقة", noteEn: "Review 3 courses: Key Takeaways + MIT/Cambridge/Berkeley Past Exams" }
  ],

  COURSES: [
    {
      code: "SEC-301",
      credits: 3,
      classDay: "sun",
      reviewDay: "wed",
      classDayAr: "الأحد (الحصة 1)",
      reviewDayAr: "الأربعاء",
      countryFlag: "🇺🇸",
      countryAr: "الولايات المتحدة الأمريكية",
      countryEn: "United States",
      institution: "CompTIA + UC Berkeley (CS 161)",
      whyBestAr: "الولايات المتحدة هي المرجع العالمي الأول في شهادات الأمن السيبراني التطبيقية (CompTIA Security+ SY0-701) ومناهج أمن الحاسب الجامعية مثل UC Berkeley CS 161 التي تدمج التأسيس الأكاديمي الصارم بالواقع التشغيلي.",
      whyBestEn: "The US sets the global gold standard for practical cybersecurity certification (CompTIA SY0-701) and rigorous university security curricula (UC Berkeley CS 161).",
      titleAr: "مقدمة الأمن السيبراني التطبيقي وشهادة Security+ (SY0-701)",
      titleEn: "Applied Cybersecurity & CompTIA Security+ (SY0-701)",
      book: {
        title: "UC Berkeley CS 161: Computer Security (Full Open Textbook) + CompTIA SY0-701 Official Blueprint",
        author: "Prof. Peyrin Kao, Prof. Raluca Ada Popa, Prof. Nicholas Weaver (UC Berkeley) & CompTIA",
        pages: "~450+ pages (Web Textbook) + Official 5-Domain SY0-701 Objectives",
        webUrl: "https://textbook.cs161.org/",
        directPdf: "",
        lectureUrl: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/",
        lectureLabelAr: "كورس Professor Messer الرسمي المجاني لـ SY0-701 (121 درساً كاملاً)",
        lectureLabelEn: "Professor Messer Official Free SY0-701 Course (121 Full Videos)"
      },
      exams: [
        { labelAr: "أرشيف ميدتيرم وفاينل UC Berkeley CS 161 الحقيقي (مع الحلول الرسمية)", labelEn: "UC Berkeley CS 161 Real Past Midterms & Finals + Solutions", url: "https://fa24.cs161.org/resources/", kind: "Past Midterms & Finals" },
        { labelAr: "أسئلة الاختبارات السابقة المدمجة في كتاب CS 161", labelEn: "CS 161 Textbook Embedded Past Exam Questions", url: "https://textbook.cs161.org/", kind: "Chapter Past Exams" },
        { labelAr: "خريطة أهداف اختبار CompTIA Security+ SY0-701 الرسمية", labelEn: "CompTIA Security+ SY0-701 Official Objectives", url: "https://www.comptia.org/certifications/security", kind: "Official Cert Blueprint" }
      ],
      chapters: [
        {
          id: "sec1", num: "Ch 1", pages: "Domain 1.0 (12%) • CS161 Ch 1",
          titleAr: "مبادئ الأمن السيبراني، مثلث CIA، وأنواع الضوابط والهندسة الصفرية (Zero Trust)",
          titleEn: "Security Principles, CIA Triad, Controls & Zero Trust Architecture",
          url: "https://textbook.cs161.org/principles/principles.html",
          zobda: [
            "مثلث CIA هو أساس كل قرار أمني: السرية (Confidentiality بالتشفير والصلاحيات)، السلامة (Integrity بالتجزئة Hash والتوقيع الرقمي)، التوافر (Availability بالتكرار Redundancy والنسخ الاحتياطي) + عدم الإنكار (Non-repudiation).",
            "في اختبار SY0-701 يجب التفريق بدقة بين فئات الضوابط (Technical / Managerial / Operational / Physical) ووظائفها (Preventive / Detective / Corrective / Deterrent / Compensating / Directive).",
            "مبدأ الثقة الصفرية (Zero Trust): لا ثقة تلقائية داخل الشبكة؛ ينقسم إلى Control Plane (محرك السياسات Policy Engine + Policy Administrator) و Data Plane (نقطة التنفيذ Policy Enforcement Point — PEP).",
            "مبدأ الصلاحيات الأقل (Least Privilege) وفصل المهام (Separation of Duties) والدفاع بالعمق (Defense in Depth) أسئلة متكررة في كل ميدتيرم واختبار Security+."
          ]
        },
        {
          id: "sec2", num: "Ch 2", pages: "Domain 2.0 (22%) • Threats & Actors",
          titleAr: "الجهات المهددة، الهندسة الاجتماعية، الثغرات، والبرمجيات الخبيثة",
          titleEn: "Threat Actors, Social Engineering, Vulnerabilities & Malware",
          url: "https://textbook.cs161.org/memory-safety/x86.html",
          zobda: [
            "تصنيف المهاجمين في SY0-701: الدول (Nation-State: أعلى موارد واستمرارية APT)، الجريمة المنظمة (دافع مالي/فدية)، الناشطون (Hacktivists)، التهديد الداخلي (Insider Threat)، وهواة السكربتات (Script Kiddies).",
            "الهندسة الاجتماعية (Social Engineering): Phishing (بريد عام)، Spear Phishing (مستهدف)، Whaling (كبار التنفيذيين)، Vishing (صوتي)، Smishing (رسائل)، Watering Hole (تسميم موقع يزوره الضحايا)، Typosquatting.",
            "أخطر الثغرات التطبيقية والذاكرة: Buffer Overflow، Race Conditions (TOCTOU)، SQL Injection، XSS، Zero-Day، وسلسلة التوريد (Supply Chain Vulnerabilities).",
            "القاعدة الذهبية للامتحان: كيف تميّز مؤشرات الاختراق (IoC) مثل Beaconing أو Impossible Travel أو Account Lockout المفاجئ."
          ]
        },
        {
          id: "sec3", num: "Ch 3", pages: "Domain 3.0 (18%) • Security Architecture",
          titleAr: "معمارية الأمن السحابي والشبكي، التقسيم (Segmentation)، والتعافي (RPO/RTO)",
          titleEn: "Cloud & Network Architecture, Segmentation & Resilience (RPO/RTO)",
          url: "https://textbook.cs161.org/network/intro.html",
          zobda: [
            "نموذج المسؤولية المشتركة في السحابة (Shared Responsibility): في IaaS أنت مسؤول عن نظام التشغيل والتطبيق؛ في PaaS المزود يدير النظام وأنت تدير التطبيق والبيانات؛ في SaaS أنت مسؤول دائماً عن البيانات والصلاحيات (IAM)!",
            "استراتيجيات التعافي من الكوارث: Hot Site (جاهز فوراً، أغلى تكلفة)، Warm Site (أجهزة بدون بيانات محدثة)، Cold Site (مبنى فارغ فقط، أرخص).",
            "فرق جوهري في الامتحانات: RPO (أقصى كمية بيانات مسموح بفقدانها — يحدد تكرار النسخ الاحتياطي) مقابل RTO (أقصى زمن مقبول لاستعادة الخدمة) و MTTR / MTBF.",
            "تأمين البيانات في حالاتها الثلاث: At Rest (تشفير القرص AES-256)، In Transit (TLS 1.3 / IPsec)، In Use (Enclaves / Confidential Computing) + تقنيات DLP."
          ]
        },
        {
          id: "sec4", num: "Ch 4", pages: "Domain 4.0 (28% — الأعلى وزناً!)",
          titleAr: "عمليات الأمن (Security Operations)، الهوية (IAM)، SIEM، وإدارة الثغرات",
          titleEn: "Security Operations, IAM, SIEM/SOAR & Vulnerability Management",
          url: "https://textbook.cs161.org/web/intro.html",
          zobda: [
            "المجال الرابع يمثل 28% من اختبار Security+ SY0-701 — الأهم للنجاح!",
            "بروتوكولات الهوية الموحدة (Federation & SSO): SAML (مبني على XML للشركات)، OAuth 2.0 (تفويض Authorization)، OpenID Connect / OIDC (مصادقة Authentication فوق OAuth)، LDAP/LDAPS، RADIUS و TACACS+.",
            "دورة إدارة الثغرات: المسح (Credentialed أدق من Non-credentialed)، الترتيب حسب الخطورة (CVSS + استغلال فعلي CISA KEV + أهمية الأصل)، المعالجة (Patch / Mitigate / Compensating Control)، ثم التحقق.",
            "الفرق بين SIEM (تجميع وتحليل السجلات والربط Correlation) و SOAR (أتمتة الاستجابة عبر Playbooks) و EDR/XDR."
          ]
        },
        {
          id: "sec5", num: "Ch 5", pages: "Domain 4.8 • Incident Response",
          titleAr: "الاستجابة للحوادث (NIST 800-61) والتحقيق الجنائي الرقمي المبدئي",
          titleEn: "Incident Response Lifecycle & Digital Forensics Order of Volatility",
          url: "https://textbook.cs161.org/web/sql.html",
          zobda: [
            "مراحل الاستجابة للحوادث الست في الاختبار (PICERL): 1) Preparation الإعداد، 2) Identification الاكتشاف، 3) Containment الاحتواء (عزل الجهاز فوراً دون إطفائه!)، 4) Eradication الاستئصال، 5) Recovery الاستعادة، 6) Lessons Learned الدروس المستفادة.",
            "قاعدة حفظ الأدلة (Order of Volatility — RFC 3227): اجمع الأسرع تطايراً أولاً: السجلات CPU/Cache ← الذاكرة العشوائية RAM والاتصالات النشطة ← القرص الصلب ← السجلات البعيدة ← النسخ الأرشيفية.",
            "سلسلة الحيازة (Chain of Custody) والتجزئة (SHA-256 Hash) ضرورية لقبول الدليل قانونياً، وتوثيق كل شخص لمس الدليل والوقت."
          ]
        },
        {
          id: "sec6", num: "Ch 6", pages: "Domain 5.0 (20%) • Security Program & GRC Bridge",
          titleAr: "إدارة برنامج الأمن، الحوكمة، المخاطر، العقود (SLA/NDA/MOU) والتدقيق",
          titleEn: "Security Program Management, Risk, Agreements & Audits",
          url: "https://textbook.cs161.org/crypto/tls.html",
          zobda: [
            "يمثل المجال الخامس 20% من SY0-701 وهو الجسر المباشر نحو عالم GRC!",
            "معادلات المخاطر الكمية (تأتي في الامتحان!): SLE = Asset Value × EF | ALE = SLE × ARO (احفظها كاسمك!).",
            "خيارات معالجة المخاطر الأربعة: تجنب (Avoid)، نقل (Transfer مثل التأمين السيبراني)، تخفيف (Mitigate بضوابط)، قبول (Accept للخطر المتبقي Residual Risk).",
            "الاتفاقيات القانونية: SLA (مستوى الخدمة والتوافر)، NDA (السرية)، MSA (الاتفاقية الرئيسية)، BPA (شراكة الأعمال)، ISA (اتفاقية ربط الأنظمة)، MOU (مذكرة تفاهم غير ملزمة غالباً)."
          ]
        }
      ]
    },

    {
      code: "GRC-302",
      credits: 3,
      classDay: "sun",
      reviewDay: "wed",
      classDayAr: "الأحد (الحصة 2)",
      reviewDayAr: "الأربعاء",
      countryFlag: "🇺🇸",
      countryAr: "الولايات المتحدة (المعهد الوطني NIST)",
      countryEn: "United States (NIST)",
      institution: "NIST (CSF 2.0 + SP 800-53r5 + SP 800-37r2 RMF)",
      whyBestAr: "معهد NIST الأمريكي ينتج أقوى وأشمل أطر الحوكمة وإدارة المخاطر في العالم، وتعتمد عليها البنوك العالمية وشركات Fortune 500 والهيئات التنظيمية، وهي حجر الأساس لوظائف GRC عالية الرواتب.",
      whyBestEn: "NIST publishes the world's most rigorous, open, and universally adopted cybersecurity governance and risk frameworks (CSF 2.0, SP 800-53r5, RMF).",
      titleAr: "الحوكمة وإدارة المخاطر والامتثال (NIST CSF 2.0 & SP 800-53 Rev. 5)",
      titleEn: "Cyber Governance, Risk Management & Controls (NIST CSF 2.0 & 800-53r5)",
      book: {
        title: "NIST SP 800-53 Rev. 5 (492 Pages) + NIST CSF 2.0 (CSWP 29) + NIST SP 800-37r2 (RMF)",
        author: "Joint Task Force — National Institute of Standards and Technology (NIST)",
        pages: "492 + 55 + 183 = 730+ Official Government Pages (Free Full PDFs!)",
        webUrl: "https://csrc.nist.gov/publications/detail/sp/800-53/rev-5/final",
        directPdf: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
        secondaryPdfs: [
          { labelAr: "📄 كتاب NIST CSF 2.0 الكامل (PDF رسمي)", labelEn: "NIST CSF 2.0 Official Full PDF", url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf" },
          { labelAr: "📄 كتاب NIST SP 800-37r2 (RMF — 183 صفحة PDF)", labelEn: "NIST SP 800-37r2 RMF Full PDF", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf" }
        ],
        lectureUrl: "https://csrc.nist.gov/projects/cybersecurity-framework",
        lectureLabelAr: "بوابة شروحات وأدلة NIST CSF 2.0 الرسمية (Quick-Start Guides)",
        lectureLabelEn: "Official NIST CSF 2.0 Portal & Quick-Start Guides"
      },
      exams: [
        { labelAr: "دليل تدقيق وتقييم الضوابط الرسمي NIST SP 800-53A", labelEn: "NIST SP 800-53A Official Assessment Procedures", url: "https://csrc.nist.gov/publications/detail/sp/800-53a/rev-5/final", kind: "Official Audit Standard" },
        { labelAr: "أمثلة ملفات التوافق (CSF 2.0 Organizational Profiles)", labelEn: "NIST CSF 2.0 Official Implementation Examples", url: "https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final", kind: "Real GRC Scenarios" }
      ],
      chapters: [
        {
          id: "grc1", num: "Unit 1", pages: "NIST CSF 2.0 • Pages 1–32",
          titleAr: "إطار NIST CSF 2.0 الكامل: الوظيفة الجديدة (Govern) والوظائف الخمس الأخرى",
          titleEn: "NIST CSF 2.0 Core: Govern, Identify, Protect, Detect, Respond, Recover",
          url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
          isPdf: true,
          zobda: [
            "أكبر تحديث في CSF 2.0 (2024): إضافة الوظيفة السادسة «الحوكمة — GOVERN (GV)» في قلب الإطار لتشمل السياق المؤسسي، استراتيجية المخاطر، الأدوار، السياسات، وسلسلة التوريد (GV.SC)!",
            "الوظائف الست الكاملة: GV (Govern) ← ID (Identify) ← PR (Protect) ← DE (Detect) ← RS (Respond) ← RC (Recover).",
            "المستويات الأربعة للنضج (Implementation Tiers 1–4): Tier 1 Partial (جزئي عشوائي)، Tier 2 Risk Informed، Tier 3 Repeatable (مؤسسي متكرر)، Tier 4 Adaptive (متكيف استباقي).",
            "في مقابلات عمل GRC يسألونك: «كيف تبني Current Profile مقابل Target Profile؟» الإجابة: قياس الوضع الحالي مقابل المستهدف ثم ترتيب الفجوات (Gap Analysis) حسب الأولوية والخطر!"
          ]
        },
        {
          id: "grc2", num: "Unit 2", pages: "NIST SP 800-53r5 • Ch 1–2 (pp. 1–35)",
          titleAr: "معمارية كتالوج الضوابط NIST SP 800-53 Rev. 5 (20 عائلة ضوابط متكاملة)",
          titleEn: "NIST SP 800-53r5 Architecture & 20 Control Families",
          url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
          isPdf: true,
          zobda: [
            "يضم SP 800-53 Rev. 5 عشرين (20) عائلة ضوابط تجمع الأمن السيبراني والخصوصية معاً لأول مرة (أُضيفت عائلتا PT لمعالجة PII و SR لسلسلة التوريد).",
            "أشهر العائلات في عمل الشركات يومياً: AC (Access Control)، AU (Audit & Accountability)، CM (Configuration Management)، IA (Identification & Authentication)، IR (Incident Response)، RA (Risk Assessment)، SC (System & Comms Protection).",
            "مفهوم Control Baselines (منخفض Low / متوسط Moderate / مرتفع High) وتخصيص الضوابط (Tailoring) حسب تصنيف بيانات الشركة."
          ]
        },
        {
          id: "grc3", num: "Unit 3", pages: "NIST SP 800-53r5 • AC, IA, AU, CM Families",
          titleAr: "دراسة معمّقة لأهم عائلات الضوابط التقنية والإدارية (AC, AU, CM, IR, RA)",
          titleEn: "Deep Dive: Access Control, Audit, Configuration & Risk Controls",
          url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
          isPdf: true,
          zobda: [
            "ضابط AC-2 (إدارة الحسابات) و AC-6 (الحد الأدنى من الصلاحيات): أكثر ضابطين يفشل فيهما المدققون داخل الشركات بسبب الحسابات اليتيمة (Orphan Accounts) للموظفين المستقيلين!",
            "ضابط AU-2 / AU-6 (السجلات ومراجعتها): لا يكفي تفعيل الـ Logs؛ يجب إثبات مراجعتها وحمايتها من التعديل (AU-9) والاحتفاظ بها للمدة النظامية.",
            "ضابط CM-2 / CM-3 (إعداد الأساس Baseline والتحكم بالتغيير Change Control): أي تعديل إنتاجي بدون تذكرة موافقة وتقييم أثر أمني يُعد مخالفة تدقيق (Audit Finding)!"
          ]
        },
        {
          id: "grc4", num: "Unit 4", pages: "NIST SP 800-37r2 • Pages 1–95",
          titleAr: "إطار إدارة المخاطر NIST RMF بسبع خطوات عملية (Prepare → Monitor)",
          titleEn: "NIST Risk Management Framework (RMF) 7-Step Lifecycle",
          url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf",
          isPdf: true,
          zobda: [
            "خطوات RMF السبع بالترتيب (سؤال أساسي في الميدتيرم والمقابلات!): 0) Prepare الإعداد ← 1) Categorize تصنيف النظام (FIPS 199: Low/Mod/High) ← 2) Select اختيار الضوابط ← 3) Implement التنفيذ ← 4) Assess التقييم ← 5) Authorize الاعتماد الرسمي (ATO) ← 6) Monitor المراقبة المستمرة.",
            "مفهوم POA&M (Plan of Action and Milestones): خطة معالجة رسمية للثغرات التي لم تُغلق بعد، تتضمن المسؤول وتاريخ الإغلاق والضوابط التعويضية.",
            "مسؤولية المخاطر النهائية لا تقع على مهندس الأمن؛ بل على Authorizing Official (AO) / الإدارة التنفيذية التي توقع قبول الخطر المتبقي."
          ]
        },
        {
          id: "grc5", num: "Unit 5", pages: "NIST SP 800-30r1 • Risk Assessment",
          titleAr: "منهجية تقييم المخاطر الاحترافية وبناء سجل المخاطر (Risk Register)",
          titleEn: "Conducting Risk Assessments & Enterprise Risk Register",
          url: "https://csrc.nist.gov/publications/detail/sp/800-30/rev-1/final",
          zobda: [
            "معادلة الخطر الواقعية: الخطر (Risk) = الاحتمالية (Likelihood: مصدر التهديد × الثغرة) × الأثر (Impact: مالي + تشغيلي + سمعة + تنظيمي).",
            "الفرق بين الخطر الكامن (Inherent Risk قبل الضوابط) والخطر المتبقي (Residual Risk بعد الضوابط) والشهية للمخاطر (Risk Appetite).",
            "أفضل ممارسة في الشركات: سجل مخاطر حيّ يربط كل خطر بـ Asset + Threat + Vulnerability + Control + Owner + Target Date + Residual Score."
          ]
        },
        {
          id: "grc6", num: "Unit 6", pages: "Policy Writing & Third-Party Risk (GV.SC)",
          titleAr: "كتابة السياسات والمعايير والإجراءات (Policies, Standards, Procedures) ومخاطر الموردين",
          titleEn: "Policy Hierarchy & Cyber Supply Chain Risk Management (C-SCRM)",
          url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
          isPdf: true,
          zobda: [
            "هرم وثائق الحوكمة (احفظ الفرق!): Policy (سياسة عليا إلزامية من الإدارة) ← Standard (معيار تقني محدد مثل AES-256) ← Baseline (حد أدنى لإعداد السيرفر) ← Procedure (خطوات تنفيذية تفصيلية) ← Guideline (إرشاد اختياري).",
            "إدارة مخاطر الأطراف الثالثة (TPRM): طلب تقرير SOC 2 Type II أو شهادة ISO 27001 من المورد قبل توقيع العقد، وتضمين شرط الإبلاغ عن الحوادث خلال 24–72 ساعة."
          ]
        }
      ]
    },

    {
      code: "GRC-303",
      credits: 3,
      classDay: "mon",
      reviewDay: "wed",
      classDayAr: "الإثنين (الحصة 1)",
      reviewDayAr: "الأربعاء",
      countryFlag: "🇩🇪🇸🇦",
      countryAr: "ألمانيا/الاتحاد الأوروبي + المملكة العربية السعودية (NCA)",
      countryEn: "Germany/EU (BSI & GDPR) + Saudi Arabia (NCA ECC & PDPL)",
      institution: "German BSI + Saudi NCA (ECC-2:2024 / CSCC / OTCC-1:2022) + HCIS + NIST SP 800-82r3",
      whyBestAr: "ألمانيا والاتحاد الأوروبي هما الأقوى في الامتثال والخصوصية (BSI + GDPR)، والمملكة العربية السعودية (المرتبة الأولى عالمياً في مؤشر ITU) ثلاثيتها للقطاع الحساس (الطاقة والكهرباء): NCA ECC + CSCC + OTCC مع HCIS وكتاب NIST SP 800-82r3 هي المفتاح الذهبي لأعلى رواتب IT/OT GRC في الشرق الأوسط!",
      whyBestEn: "Germany/EU lead in compliance & privacy (BSI + GDPR), while Saudi NCA's Energy Triad (ECC + CSCC + OTCC) + HCIS + NIST SP 800-82r3 unlock the highest-paying IT/OT GRC careers in KSA.",
      titleAr: "الامتثال الدولي وقطاع الطاقة والكهرباء: ISO 27001 / BSI / GDPR / NCA (ECC + CSCC + OTCC) / HCIS",
      titleEn: "Global & Energy Compliance: ISO 27001, BSI, GDPR, Saudi NCA (ECC/CSCC/OTCC), HCIS & NIST 800-82r3",
      book: {
        title: "NIST SP 800-82 Rev. 3 (OT Security — Full PDF!) + BSI IT-Grundschutz (+1,000p) + Saudi NCA ECC/CSCC/OTCC",
        author: "NIST (OT Security) • German BSI • Saudi NCA & HCIS • European Union",
        pages: "300+ Pages (NIST SP 800-82r3 Full PDF!) + 1,000+p (BSI) + NCA ECC/CSCC/OTCC",
        webUrl: "https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/IT-Grundschutz-Kompendium/it-grundschutz-kompendium_node.html",
        directPdf: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf",
        secondaryPdfs: [
          { labelAr: "🇸🇦 موسوعة ضوابط NCA الكاملة داخل المنصة (ECC-2:2024 + OTCC + CSCC + CCC)", labelEn: "In-App Saudi NCA Full Controls Encyclopedia (ECC/OTCC/CSCC/CCC)", url: "#nca-encyclopedia" },
          { labelAr: "🇺🇸 دورات CISA المجانية لأمن المحطات والتحكم الصناعي (ICS/OT)", labelEn: "Free US CISA Official ICS/OT Training Portal", url: "https://www.cisa.gov/resources-tools/programs/ics-training-available-through-cisa", externalOnly: true }
        ],
        lectureUrl: "#nca-encyclopedia",
        lectureLabelAr: "افتح موسوعة ضوابط NCA الكاملة داخل المنصة (ECC / OTCC / CSCC / CCC)",
        lectureLabelEn: "Open Full In-App Saudi NCA Controls Encyclopedia (ECC / OTCC / CSCC / CCC)"
      },
      exams: [
        { labelAr: "نصوص لائحة GDPR الأوروبية الكاملة (99 مادة رسمية)", labelEn: "Official EU GDPR Full Text (Regulation 2016/679)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", kind: "Official Law" },
        { labelAr: "معايير BSI 200-1 / 200-2 / 200-3 لمنهجية ISMS والتدقيق", labelEn: "BSI Standards 200-1, 200-2, 200-3 ISMS Methodology", url: "https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html", kind: "ISMS Audit Standard" },
        { labelAr: "أداة فحص الامتثال والمخاطر التفاعلية داخل المنصة (تبويب مختبر GRC)", labelEn: "Built-In NCA ECC & NIST Gap Audit Lab (GRC Tab)", url: "#grc-lab", kind: "Hands-On Audit" }
      ],
      chapters: [
        {
          id: "cmp1", num: "Unit 1", pages: "ISO/IEC 27001:2022 • Clauses 4–10 & Annex A",
          titleAr: "بناء نظام إدارة أمن المعلومات (ISMS) وفق ISO/IEC 27001:2022",
          titleEn: "ISO/IEC 27001:2022 ISMS Clauses 4–10 & 93 Annex A Controls",
          url: "https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html",
          zobda: [
            "في ISO 27001:2022 البنود الإلزامية للحصول على الشهادة هي Clauses 4 إلى 10 (السياق، القيادة، التخطيط، الدعم، التشغيل، تقييم الأداء، التحسين — دورة PDCA).",
            "ملحق Annex A تم تحديثه من 114 ضابطاً إلى 93 ضابطاً موزعة على 4 محاور فقط: 1) تنظيمية (37)، 2) أفراد (8)، 3) مادية (14)، 4) تقنية (34).",
            "أهم وثيقة يطلبها المدقق الخارجي في اليوم الأول: بيان التطبيق (SoA — Statement of Applicability) يوضح أي ضابط مُطبّق ولماذا استُبعد غيره!"
          ]
        },
        {
          id: "cmp2", num: "Unit 2", pages: "Saudi NCA ECC-2:2024 • Domains 1–4",
          titleAr: "الضوابط الأساسية للأمن السيبراني السعودية (NCA ECC-2:2024) — 4 مكونات رئيسية",
          titleEn: "Saudi NCA Essential Cybersecurity Controls (ECC-2:2024)",
          url: "#nca-encyclopedia",
          zobda: [
            "تُعد ضوابط ECC-2:2024 المحدثة المرجع الإلزامي للجهات الحكومية والشركات التابعة لها والقطاع الخاص المشغّل للبنى التحتية الحساسة (CNI) في السعودية.",
            "تتكون ECC-2:2024 من 4 مكونات رئيسية (بعد دمج ضوابط التحكم الصناعي والعمل عن بعد): 1) حوكمة الأمن السيبراني، 2) تعزيز الأمن السيبراني (Defence)، 3) صمود الأمن السيبراني (Resilience)، 4) الأمن السيبراني المتعلق بالأطراف الخارجية والحوسبة السحابية.",
            "في مقابلات الشركات السعودية: معرفتك بكيفية ربط ضوابط ECC بـ ISO 27001 (Control Mapping) وبناء خطة إغلاق الفجوات + جمع الأدلة (Evidence Collection) تضاعف فرص قبولك!"
          ]
        },
        {
          id: "cmp3", num: "Unit 3", pages: "BSI IT-Grundschutz • 1,000+ Pages",
          titleAr: "المنهج الألماني الصارم: BSI IT-Grundschutz Compendium & Standards 200-1/2/3",
          titleEn: "German BSI IT-Grundschutz Methodology (Basic, Standard, Core Protection)",
          url: "https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/IT-Grundschutz-Kompendium/it-grundschutz-kompendium_node.html",
          zobda: [
            "يتميز المنهج الألماني BSI بأنه يقدم كتالوجاً هندسياً مفصلاً (+1000 صفحة من الـ Modules) يخبرك بالضبط كيف تحمي كل خادم وتطبيق ومبنى بدل الكلام العام!",
            "يوفر 3 مسارات عملية للشركات: الحماية الأساسية السريعة (Basic Protection)، الحماية القياسية الشاملة (Standard — مؤهلة لشهادة ISO 27001 على أساس IT-Grundschutz)، والحماية الجوهرية للأصول الأهم (Core Protection)."
          ]
        },
        {
          id: "cmp4", num: "Unit 4", pages: "EU GDPR (2016/679) & Saudi PDPL",
          titleAr: "حماية البيانات الشخصية: اللائحة الأوروبية GDPR ونظام حماية البيانات السعودي PDPL",
          titleEn: "Data Privacy Law: EU GDPR & Saudi Personal Data Protection Law (PDPL)",
          url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
          zobda: [
            "الأسس القانونية لمعالجة البيانات (GDPR Art. 6 & PDPL): الموافقة الصريحة، تنفيذ عقد، التزام نظامي، مصلحة حيوية، أو مصلحة مشروعة — بدون أساس نظامي المعالجة مخالفة!",
            "المهلة الإلزامية للإبلاغ عن تسرب البيانات (Data Breach Notification): 72 ساعة لجهة الرقابة في GDPR و PDPL (سدايا) مع تقييم الأثر (DPIA).",
            "أدوار الخصوصية: Data Controller (جهة التحكم — تقرر الغرض)، Data Processor (جهة المعالجة — مثل مزود السحابة)، و DPO (مسؤول حماية البيانات المستقل).",
            "غرامات GDPR تصل إلى 20 مليون يورو أو 4% من الإيرادات العالمية، وفي PDPL السعودي تصل لـ 5 ملايين ريال — وهذا سبب ارتفاع رواتب مختصي GRC والخصوصية!"
          ]
        },
        {
          id: "cmp5", num: "Unit 5", pages: "NCA CCC + SAMA CSF + PCI-DSS",
          titleAr: "الامتثال القطاعي: ضوابط السحابة (NCA CCC)، البنك المركزي (SAMA CSF)، وبطاقات الدفع (PCI-DSS v4)",
          titleEn: "Sector Compliance: NCA Cloud (CCC), SAMA CSF & PCI-DSS v4.0",
          url: "#nca-encyclopedia",
          zobda: [
            "إذا كانت شركتك في القطاع المالي/البنكي بالسعودية فإطار البنك المركزي SAMA CSF (بمستويات النضج 0–5 والهدف الأدنى المستوى 3) أساسي جداً.",
            "ضوابط الحوسبة السحابية NCA CCC تشترط توطين البيانات الحساسة داخل المملكة وإدارة مفاتيح التشفير وتقييم مزود الخدمة السحابية (CSP).",
            "القاعدة الذهبية في GRC متعدد الأطر: «Test Once, Comply Many» — طبّق الضابط مرة واحدة واربط دليله بـ ISO 27001 و NIST و NCA ECC في مصفوفة موحدة!"
          ]
        },
        {
          id: "cmp6", num: "Unit 6 ⚡", pages: "Saudi Energy Core • NCA OTCC-1:2022 + CSCC + HCIS",
          titleAr: "ثلاثية قطاع الطاقة والكهرباء: NCA OTCC-1:2022 و NCA CSCC وتوجيهات HCIS ونموذج Purdue",
          titleEn: "Energy & Electricity Triad: NCA OTCC-1:2022, CSCC-1:2019, HCIS & Purdue Model",
          url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf",
          isPdf: true,
          zobda: [
            "في قطاع الطاقة والكهرباء تنقلب الأولوية من CIA إلى S-AIC: السلامة البشرية (Safety) ← التوافر المستمر للكهرباء (Availability) ← سلامة الإشارات (Integrity) ← السرية (Confidentiality)!",
            "نموذج Purdue (المستويات 0–5): المستويات 0–3 هي بيئة OT (حساسات، PLC/RTU، محطات SCADA) والمستويات 4–5 هي بيئة IT المكتبية — ويجب عزلهما إلزامياً عبر IT/OT DMZ (المستوى 3.5) وجدران نارية صناعية أو Data Diodes!",
            "الفرق الإلزامي في NCA: الأنظمة الإدارية والفوترة الحرجة تخضع لـ CSCC، أما محطات التوليد والنقل والتوزيع والـ SCADA فتخضع لـ OTCC-1:2022 + توجيهات الهيئة العليا للأمن الصناعي (HCIS)!",
            "قاعدة ذهبية في تدقيق OT: ممنوع تشغيل Active Vulnerability Scan أو ترقيع عشوائي على PLC/SCADA أثناء التشغيل؛ استبدله بـ Passive Monitoring + Compensating Controls حتى نافذة الصيانة المجدولة (Maintenance Window)."
          ]
        },
        {
          id: "cmp7", num: "Unit 7 ⚡", pages: "NIST SP 800-82 Rev. 3 (Full PDF) + IEC 62443 + NERC CIP",
          titleAr: "المعايير العالمية لشبكات الكهرباء: NIST SP 800-82r3 و ISA/IEC 62443 و NERC CIP ومخاطر الموردين (OEM)",
          titleEn: "Global Power Grid Standards: NIST SP 800-82r3, ISA/IEC 62443 & OEM Remote Access",
          url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf",
          isPdf: true,
          zobda: [
            "كتاب NIST SP 800-82 Rev. 3 هو الدليل العالمي المرجعي لأمن التقنيات التشغيلية (OT)، ويحتوي في Appendix F على تخصيص ضوابط NIST 800-53r5 لبيئات الطاقة والمحطات!",
            "معيار ISA/IEC 62443 يقسم المحطة إلى مناطق (Zones) وقنوات اتصال (Conduits) بمستويات أمان SL-1 إلى SL-4.",
            "أخطر ثغرة في شركات الكهرباء عالمياً: الوصول عن بُعد لموردي المعدات الصناعية (Siemens / GE / ABB / Schneider) — الحل الإلزامي في OTCC و 800-82r3: منع VPN المباشر وفرض Jump Host داخل DMZ 3.5 + MFA + تسجيل فيديو كامل للجلسة (Session Recording) وموافقة مؤقتة JIT!"
          ]
        }
      ]
    },

    {
      code: "NET-304",
      credits: 3,
      classDay: "mon",
      reviewDay: "thu",
      classDayAr: "الإثنين (الحصة 2)",
      reviewDayAr: "الخميس",
      countryFlag: "🇨🇭",
      countryAr: "سويسرا (ETH Zürich) + أمريكا (Systems Approach)",
      countryEn: "Switzerland (ETH Zürich) + USA (Peterson & Davie)",
      institution: "ETH Zürich (252-0064-00L — Prof. Adrian Perrig) + Peterson & Davie",
      whyBestAr: "معهد ETH Zürich السويسري المصنف الأول في أوروبا القارية في هندسة الشبكات وأمن الإنترنت (مجموعة البروفيسور Adrian Perrig مطوّري بنية SCION)، مع أشهر كتاب شبكات جامعي مفتوح كامل (800+ صفحة).",
      whyBestEn: "ETH Zürich ranks #1 in Continental Europe for network security engineering (Prof. Adrian Perrig's NetSec Group), paired with the complete open 800-page Systems Approach textbook.",
      titleAr: "شبكات الحاسب ومعمارية أمن الشبكات (ETH Zürich / Systems Approach)",
      titleEn: "Computer Networks & Network Security Architecture",
      book: {
        title: "Computer Networks: A Systems Approach (Complete Open Edition — 800+ Pages)",
        author: "Larry Peterson (Princeton) & Bruce Davie + ETH Zürich NetSec Notes",
        pages: "800+ Pages (Complete Interactive Open Book)",
        webUrl: "https://book.systemsapproach.org/",
        directPdf: "",
        lectureUrl: "https://netsec.ethz.ch/",
        lectureLabelAr: "بوابة مجموعة أمن الشبكات في معهد ETH Zürich السويسري",
        lectureLabelEn: "ETH Zürich Network Security Group & Course Resources"
      },
      exams: [
        { labelAr: "تمارين ومسائل كتاب Computer Networks: A Systems Approach الكاملة", labelEn: "Systems Approach Official Chapter Exercises & Labs", url: "https://book.systemsapproach.org/", kind: "Official Problem Sets" },
        { labelAr: "أسئلة أمن الشبكات السابقة (TCP/TLS/DNS/BGP) — UC Berkeley CS 161", labelEn: "Network Security Past Exam Questions (CS 161 Archive)", url: "https://textbook.cs161.org/network/intro.html", kind: "Real Past Exams" }
      ],
      chapters: [
        {
          id: "net1", num: "Ch 1–2", pages: "Systems Approach Ch 1–2",
          titleAr: "معمارية الطبقات (OSI & TCP/IP)، التغليف، وأمن الطبقة الثانية (ARP/VLAN/802.1X)",
          titleEn: "Network Architecture, Encapsulation & Layer-2 Security",
          url: "https://book.systemsapproach.org/foundation.html",
          zobda: [
            "فهم تدفق الحزمة عبر الطبقات الـ 7 (OSI) والـ 4 (TCP/IP) يفسّر فوراً أين يعمل كل جهاز أمني: Switch/802.1X/DAI (طبقة 2)، Router/IPsec/ACL (طبقة 3)، Firewall Stateful (طبقة 3–4)، WAF/TLS/Proxy (طبقة 7).",
            "هجمات الطبقة الثانية الكلاسيكية في Sec+ والامتحانات: ARP Spoofing (الحل: Dynamic ARP Inspection)، MAC Flooding (الحل: Port Security)، VLAN Hopping (الحل: تعطيل DTP وتغيير Native VLAN)."
          ]
        },
        {
          id: "net2", num: "Ch 3–4", pages: "Systems Approach Ch 3–4",
          titleAr: "التوجيه (IP, CIDR, OSPF, BGP) وهجمات اختطاف المسارات (BGP Hijacking & RPKI)",
          titleEn: "Internetworking, Subnetting, Routing & BGP Security",
          url: "https://book.systemsapproach.org/internetworking.html",
          zobda: [
            "التقسيم الشبكي (CIDR / Subnetting): أتقن حساب القناع (/24 = 254 مضيف، /26 = 62، /30 = 2 للروابط النقطية) لأنه أساس كتابة قواعد الجدران النارية (Firewall ACLs).",
            "بروتوكول BGP يدير توجيه الإنترنت عالمياً لكنه بُني على الثقة! اختطاف BGP يُعالج اليوم عبر RPKI (توقيع مسارات IP رقمياً) وبنية SCION من ETH Zürich."
          ]
        },
        {
          id: "net3", num: "Ch 5", pages: "Systems Approach Ch 5",
          titleAr: "طبقة النقل (TCP 3-Way Handshake, UDP, QUIC) وهجمات حجب الخدمة (SYN Flood / DDoS)",
          titleEn: "End-to-End Protocols (TCP/UDP/QUIC) & DoS/DDoS Defense",
          url: "https://book.systemsapproach.org/e2e.html",
          zobda: [
            "مصافحة TCP الثلاثية (SYN → SYN-ACK → ACK): استغلالها بـ SYN Flood يملأ ذاكرة الاتصالات نصف المفتوحة، والدفاع القياسي هو SYN Cookies.",
            "هجمات التضخيم (Amplification DDoS) تستغل بروتوكولات UDP بدون مصافحة (مثل DNS و NTP و Memcached) مع انتحال عنوان الضحية (IP Spoofing) — الحل الأساسي في الشبكات: Ingress Filtering (BCP 38)."
          ]
        },
        {
          id: "net4", num: "Ch 8", pages: "Systems Approach Ch 8 • Network Security",
          titleAr: "بروتوكولات أمن الشبكات: TLS 1.3، IPsec (AH/ESP)، SSH، و DNSSEC",
          titleEn: "Network Security Protocols: TLS 1.3, IPsec, SSH & DNSSEC",
          url: "https://book.systemsapproach.org/security.html",
          zobda: [
            "بروتوكول TLS 1.3 أسرع وأأمن من TLS 1.2: أزال خوارزميات RSA Key Exchange الضعيفة وأجبر استخدام Perfect Forward Secrecy (ECDHE) وأنهى المصافحة في جولة واحدة (1-RTT)!",
            "بروتوكول IPsec للـ VPN: نمط Tunnel (يشفر كامل الحزمة مع الترويسة الأصلية للربط بين المواقع Site-to-Site) مقابل Transport (يشفر الحمولة فقط) — وبروتوكول ESP يوفر السرية والسلامة معاً بينما AH يوفر السلامة فقط.",
            "أمن DNS: هجوم Kaminsky (تسميم الكاش) يُمنع بـ DNSSEC (توقيع السجلات رقمياً) وخصوصية الاستعلام تُحمى بـ DoH / DoT."
          ]
        },
        {
          id: "net5", num: "Ch 9", pages: "Enterprise Defense Architecture",
          titleAr: "بنية الشبكة الدفاعية للشركات: DMZ، NGFW، IDS/IPS، NAC و Micro-segmentation",
          titleEn: "Enterprise Defense: DMZ, NGFW, IDS/IPS, NAC & Zero-Trust Segmentation",
          url: "https://book.systemsapproach.org/applications.html",
          zobda: [
            "المنطقة منزوعة السلاح (DMZ / Screened Subnet): تعزل الخوادم المواجهة للإنترنت (Web/Mail) عن الشبكة الداخلية الحساسة.",
            "الفرق في الامتحان بين IDS (مراقبة سلبية Out-of-Band عبر TAP/SPAN وترسل تنبيهاً فقط) و IPS (موضوع على الخط Inline ويمنع الهجوم فوراً).",
            "تحكم الوصول للشبكة (802.1X NAC): يربط الجهاز (Supplicant) بالسويتش (Authenticator) وخادم التحقق (RADIUS Authentication Server) قبل منحه عنوان IP في الشبكة."
          ]
        }
      ]
    },

    {
      code: "CRY-305",
      credits: 3,
      classDay: "tue",
      reviewDay: "thu",
      classDayAr: "الثلاثاء (الحصة 1)",
      reviewDayAr: "الخميس",
      countryFlag: "🇬🇧",
      countryAr: "المملكة المتحدة (جامعة كامبريدج) + ستانفورد",
      countryEn: "United Kingdom (Univ. of Cambridge) + Stanford",
      institution: "University of Cambridge (Prof. Ross Anderson) + Stanford (Dan Boneh)",
      whyBestAr: "جامعة كامبريدج البريطانية موطن أعظم كتاب هندسة أمن سيبراني في التاريخ (Security Engineering — ~1,200 صفحة للبروفيسور Ross Anderson، مفتوح مجاناً بالكامل!) بجانب كتاب التشفير المرجعي لجامعة ستانفورد (900+ صفحة لـ Dan Boneh).",
      whyBestEn: "Cambridge University hosts Ross Anderson's legendary ~1,200-page Security Engineering (3rd Ed., free official PDF) alongside Stanford's 900-page Applied Cryptography by Dan Boneh.",
      titleAr: "هندسة الأمن السيبراني والتشفير التطبيقي (جامعة كامبريدج + ستانفورد)",
      titleEn: "Security Engineering & Applied Cryptography (Cambridge + Stanford)",
      book: {
        title: "Security Engineering (3rd Ed., ~1,200 Pages — Ross Anderson, Cambridge) + Applied Cryptography (Boneh & Shoup, 900+ Pages)",
        author: "Prof. Ross Anderson (University of Cambridge) • Prof. Dan Boneh & Victor Shoup (Stanford)",
        pages: "~1,200 Pages (Cambridge Full PDF!) + 900+ Pages (Stanford Full Book)",
        webUrl: "https://www.cl.cam.ac.uk/~rja14/book.html",
        directPdf: "https://www.cl.cam.ac.uk/archive/rja14/Papers/SEv3.pdf",
        secondaryPdfs: [
          { labelAr: "📘 كتاب التشفير التطبيقي الكامل (Dan Boneh — Stanford 900+ صفحة)", labelEn: "Boneh & Shoup Applied Cryptography (Stanford Portal)", url: "https://toc.cryptobook.us/", externalOnly: true }
        ],
        lectureUrl: "https://www.cl.cam.ac.uk/~rja14/book.html",
        lectureLabelAr: "الصفحة الرسمية للكتاب الـ 29 فصلاً في مختبر حاسب جامعة كامبريدج",
        lectureLabelEn: "University of Cambridge Official 29-Chapter Book Portal"
      },
      exams: [
        { labelAr: "أرشيف اختبارات جامعة كامبريدج الحقيقية (Security Tripos Past Papers)", labelEn: "University of Cambridge Computer Lab Real Past Exam Papers", url: "https://www.cl.cam.ac.uk/teaching/exams/pastpapers/", kind: "Real Cambridge Finals" },
        { labelAr: "أسئلة التشفير السابقة (AES/RSA/MAC/PKI) — UC Berkeley CS 161", labelEn: "Cryptography Past Exam Questions (CS 161)", url: "https://textbook.cs161.org/crypto/intro.html", kind: "Real Past Exams" }
      ],
      chapters: [
        {
          id: "cry1", num: "SEv3 Ch 1–2", pages: "Cambridge SEv3 • pp. 1–75",
          titleAr: "ما هي هندسة الأمن؟ النماذج الأمنية، علم النفس الأمني، وبروتوكولات المصادقة",
          titleEn: "What Is Security Engineering? Usability, Psychology & Protocols",
          url: "https://www.cl.cam.ac.uk/archive/rja14/Papers/SEv3.pdf",
          isPdf: true,
          zobda: [
            "قاعدة Ross Anderson الذهبية: «الأمن السيبراني يفشل غالباً بسبب ضعف الحوافز الاقتصادية وسوء التصميم البشري (Usability) أكثر مما يفشل بسبب كسر معادلات التشفير!»",
            "نموذج الحماية الصحيح يبدأ بسؤالين قبل كتابة أي سطر كود: 1) ما هي السياسة الأمنية (Security Policy)؟ 2) من هو الخصم وما قدراته (Threat Model)؟",
            "المصادقة متعددة العوامل (MFA): يجب أن تجمع عاملين مختلفين على الأقل (شيء تعرفه + شيء تملكه مثل FIDO2/Passkey + شيء أنت عليه بيومترياً) — و FIDO2/WebAuthn مقاوم للتصيد (Phishing-Resistant)!"
          ]
        },
        {
          id: "cry2", num: "SEv3 Ch 5", pages: "Cambridge SEv3 Ch 5 + Boneh Ch 2–9",
          titleAr: "التشفير المتماثل (AES-GCM)، أوضاع التشغيل (ECB vs CBC vs GCM)، و MAC",
          titleEn: "Symmetric Cryptography, Block Cipher Modes & Authenticated Encryption",
          url: "https://toc.cryptobook.us/",
          zobda: [
            "لا تستخدم وضع ECB أبداً لأنه يُظهر الأنماط المتكررة في البيانات! الوضع الذهبي الحديث في الصناعة هو AES-256-GCM (تشفير موثّق AEAD يوفر السرية + السلامة معاً).",
            "تحذير قاتل في الامتحانات والتطبيق: إعادة استخدام نفس الـ Nonce/IV مع نفس المفتاح في AES-GCM أو ChaCha20-Poly1305 تدمر السرية والموثوقية تماماً!",
            "ترتيب التشفير والتوثيق الصحيح: Encrypt-then-MAC (تشفير النص ثم حساب HMAC على النص المشفر) يمنع هجمات Padding Oracle."
          ]
        },
        {
          id: "cry3", num: "SEv3 Ch 5.7", pages: "Boneh Ch 10–13 • Public Key & Signatures",
          titleAr: "التشفير غير المتماثل (RSA, ECC, Diffie-Hellman)، التجزئة (SHA-256) والتوقيع الرقمي",
          titleEn: "Asymmetric Crypto (RSA/ECC/DH), Hashes & Digital Signatures",
          url: "https://toc.cryptobook.us/",
          zobda: [
            "الفرق الذهبي في Sec+: تشفير بالمفتاح العام للمستقبل = سرية (Confidentiality)؛ توقيع بالمفتاح الخاص للمرسل = مصادقة وسلامة وعدم إنكار (Authentication + Integrity + Non-repudiation)!",
            "تشفير المنحنيات الإهليلجية (ECC — مثل Curve25519 / ECDSA): مفتاح 256-bit في ECC يعادل أمان مفتاح 3072-bit في RSA بسرعة أعلى واستهلاك طاقة أقل.",
            "تخزين كلمات المرور لا يُستخدم فيه SHA-256 المجرد أبداً؛ يجب استخدام خوارزميات بطيئة ومقاومة للذاكرة مع Salt فريد: Argon2id أو bcrypt أو scrypt."
          ]
        },
        {
          id: "cry4", num: "SEv3 Ch 6–7", pages: "PKI, Certificates, HSM & Access Control",
          titleAr: "البنية التحتية للمفاتيح العامة (PKI / X.509 / OCSP)، أجهزة HSM، والتحكم بالوصول",
          titleEn: "PKI, Certificate Authorities, CRL/OCSP, HSM & Access Control Models",
          url: "https://www.cl.cam.ac.uk/archive/rja14/Papers/SEv3.pdf",
          isPdf: true,
          zobda: [
            "سلسلة الثقة في PKI: Root CA (محفوظ Offline داخل HSM) ← Intermediate CA ← Leaf Certificate (شهادة الموقع X.509).",
            "التحقق من إلغاء الشهادات: CRL (قائمة شهادات ملغاة دورية) مقابل OCSP (استعلام لحظي) و OCSP Stapling (الأسرع والأكثر خصوصية).",
            "نماذج التحكم بالوصول (أكاديمية و Sec+): DAC (مالك الملف يقرر)، MAC (مستويات سرية حكومية — Bell-LaPadula للسرية: No Read Up, No Write Down / Biba للسلامة: No Read Down, No Write Up)، RBAC (بالأدوار)، و ABAC (بالسمات)."
          ]
        },
        {
          id: "cry5", num: "SEv3 Ch 8 & 24", pages: "Cambridge SEv3 • Economics & Banking Security",
          titleAr: "اقتصاديات الأمن السيبراني، أنظمة البنوك والمدفوعات، وإدارة الضمان (Assurance)",
          titleEn: "Economics of Information Security, Banking Systems & Assurance",
          url: "https://www.cl.cam.ac.uk/archive/rja14/Papers/SEv3.pdf",
          isPdf: true,
          zobda: [
            "فصل Ross Anderson الشهير في اقتصاديات الأمن: لماذا تتعرض أنظمة ضخمة للاختراق؟ بسبب «عدم تناسق الحوافز» حين يدفع طرف آخر تكلفة الاختراق (Moral Hazard)!",
            "لماذا هذا الفصل كنز لموظفي GRC؟ لأنه يعلمك كيف تقنع مجلس الإدارة (Board of Directors) بميزانية الأمن بلغة المال والمخاطر (ROI / ROSI) لا بلغة التقنية المعقدة!"
          ]
        }
      ]
    },

    {
      code: "SYS-306",
      credits: 3,
      classDay: "tue",
      reviewDay: "thu",
      classDayAr: "الثلاثاء (الحصة 2)",
      reviewDayAr: "الخميس",
      countryFlag: "🇺🇸",
      countryAr: "الولايات المتحدة (معهد MIT + UW-Madison)",
      countryEn: "United States (MIT 6.858 + OSTEP)",
      institution: "MIT CSAIL (6.858 Computer Systems Security) + UW-Madison (OSTEP)",
      whyBestAr: "مقرر MIT 6.858 هو أشهر وأقوى مادة جامعية في العالم لأمن الأنظمة ونظم التشغيل مع محاضرات وأوراق بحثية واختبارات MIT السابقة المفتوحة رسمياً، مع كتاب OSTEP الكامل (~700 صفحة) المفتوح رسمياً لفهم النواة والذاكرة.",
      whyBestEn: "MIT 6.858 is the world's gold-standard systems security course with public lectures, labs, and past quizzes, paired with the complete ~700-page open textbook OSTEP.",
      titleAr: "أمن أنظمة الحاسب ونظم التشغيل والدفاع على مستوى النواة (MIT 6.858 + OSTEP)",
      titleEn: "Computer Systems & OS Security (MIT 6.858 + OSTEP)",
      book: {
        title: "Operating Systems: Three Easy Pieces — OSTEP (~700 Pages, Full Open PDFs) + MIT 6.858 Lectures",
        author: "Prof. Nickolai Zeldovich (MIT CSAIL) • Prof. Remzi & Andrea Arpaci-Dusseau (UW-Madison)",
        pages: "~700 Pages (OSTEP Chapter PDFs) + 22 MIT 6.858 Lectures & Research Papers",
        webUrl: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
        directPdf: "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf",
        secondaryPdfs: [
          { labelAr: "📄 OSTEP: العزل وآليات المعالج (cpu-mechanisms.pdf)", labelEn: "OSTEP: Limited Direct Execution PDF", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf" },
          { labelAr: "📄 OSTEP: الذاكرة الافتراضية والصفحات (vm-paging.pdf)", labelEn: "OSTEP: Paging & Memory Isolation PDF", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf" }
        ],
        lectureUrl: "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/",
        lectureLabelAr: "محاضرات وفيديوهات وأوراق MIT 6.858 الكاملة على MIT OpenCourseWare",
        lectureLabelEn: "MIT OCW 6.858 Complete Lectures, Notes & Videos"
      },
      exams: [
        { labelAr: "أرشيف اختبارات MIT 6.858 الحقيقية وحلولها (MIT OCW Exams)", labelEn: "MIT 6.858 Real Past Quizzes, Exams & Solutions (MIT OCW)", url: "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/pages/exams/", kind: "Real MIT Exams" },
        { labelAr: "موقع MIT CSAIL 6.858 الحديث والمختبرات (ZOOKWS / Labs)", labelEn: "MIT CSAIL 6.858 Course Archive & Labs", url: "https://css.csail.mit.edu/6.858/2022/", kind: "Official MIT Labs" }
      ],
      chapters: [
        {
          id: "sys1", num: "MIT Lec 1–2", pages: "OSTEP Virtualization + MIT Threat Models",
          titleAr: "العزل في أنظمة التشغيل (User/Kernel Mode)، واستغلال الذاكرة (Buffer Overflow & ROP)",
          titleEn: "OS Isolation, Stack Buffer Overflows & Return-Oriented Programming",
          url: "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf",
          isPdf: true,
          zobda: [
            "نظام التشغيل يحمي النواة عبر وضعين للمعالج: User Mode (مقيّد) و Kernel Mode (صلاحيات كاملة)، والانتقال يتم فقط عبر System Calls (Trap).",
            "دفاعات الذاكرة الحديثة الأربع (تأتي في MIT 6.858 و Sec+): 1) Stack Canaries (كشف تجاوز المكدس)، 2) DEP/NX (منع تنفيذ الكود في المكدس)، 3) ASLR (تغيير عناوين الذاكرة عشوائياً)، 4) لغات آمنة للذاكرة مثل Rust/Go."
          ]
        },
        {
          id: "sys2", num: "MIT Lec 3–5", pages: "Privilege Separation, Sandboxing & Containers",
          titleAr: "فصل الصلاحيات (Privilege Separation)، العزل (Sandboxing / seccomp)، وأمن الحاويات",
          titleEn: "Privilege Separation (OKWS/OpenSSH), Sandboxing & Container Isolation",
          url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf",
          isPdf: true,
          zobda: [
            "فكرة MIT 6.858 الجوهرية (OKWS & OpenSSH): قسّم التطبيق إلى عمليات صغيرة بصلاحيات محدودة جداً؛ فلو اخترق المهاجم عملية تحليل الشبكة لا يستطيع قراءة مفاتيح أو ملفات النظام!",
            "الحاويات (Docker/Linux Containers) تستخدم Namespaces و cgroups لكنها تشترك في نفس نواة Linux — لذا لا تعد عزلاً كاملاً مثل الآلات الافتراضية (Hypervisor VMs) إلا بتقوية seccomp/AppArmor وتجنب تشغيل Root."
          ]
        },
        {
          id: "sys3", num: "MIT Lec 9–12", pages: "Web Security Model (SOP, XSS, CSRF, SQLi)",
          titleAr: "النموذج الأمني للويب: Same-Origin Policy و XSS و CSRF و SQL Injection",
          titleEn: "Web Security: Same-Origin Policy, XSS, CSRF & SQL Injection",
          url: "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/",
          zobda: [
            "الـ Origin يتكون من 3 عناصر بالضبط: (Protocol + Domain + Port) — اختلاف أي واحد يعني Origin مختلف!",
            "الحل الجذري لـ SQL Injection: استخدام Parameterized Queries / Prepared Statements (فصل الكود عن البيانات تماماً).",
            "الحل الجذري لـ XSS: الترميز السياقي (Output Encoding) + ترويسة Content-Security-Policy (CSP) + كوكيز HttpOnly.",
            "الحل الجذري لـ CSRF: رموز Anti-CSRF Tokens + خاصية الكوكيز SameSite=Lax/Strict."
          ]
        },
        {
          id: "sys4", num: "MIT Lec 15–19", pages: "OSTEP Persistence & Hardware Security (TPM/TEE)",
          titleAr: "أمن التخزين وسلامة البيانات (Checksums)، الإقلاع الآمن (Secure Boot / TPM) و TEE",
          titleEn: "Storage Integrity, Secure Boot, TPM 2.0 & Hardware Enclaves",
          url: "https://pages.cs.wisc.edu/~remzi/OSTEP/file-integrity.pdf",
          isPdf: true,
          zobda: [
            "سلسلة الثقة عند تشغيل الجهاز (Measured / Secure Boot): شريحة TPM 2.0 تتحقق من توقيع UEFI Firmware ← Bootloader ← نواة النظام لمنع Rootkits و Bootkits.",
            "تشفير القرص الكامل (BitLocker / FileVault) يربط مفتاح فك التشفير بسجلات PCR داخل TPM؛ فإذا عبث أحد بالقرص أو نظام الإقلاع يرفض TPM تحرير المفتاح!"
          ]
        }
      ]
    }
  ],

  // Official CompTIA Security+ SY0-701 5-Domain Blueprint (Exact Official Weights!)
  SY0_701_DOMAINS: [
    {
      id: "d1", code: "1.0", weight: 12, ar: "مفاهيم الأمن العامة", en: "General Security Concepts",
      objectives: [
        { id: "1.1", text: "1.1 Compare and contrast various types of security controls (Technical, Managerial, Operational, Physical)" },
        { id: "1.2", text: "1.2 Summarize fundamental security concepts (CIA Triad, AAA, Zero Trust, Gap Analysis, Deception)" },
        { id: "1.3", text: "1.3 Explain the importance of change management processes and technical implications" },
        { id: "1.4", text: "1.4 Explain the importance of using appropriate cryptographic solutions (PKI, AES, ECC, Hashing, TPM)" }
      ]
    },
    {
      id: "d2", code: "2.0", weight: 22, ar: "التهديدات والثغرات والتخفيف", en: "Threats, Vulnerabilities, and Mitigations",
      objectives: [
        { id: "2.1", text: "2.1 Compare and contrast common threat actors and motivations (Nation-state, Insider, Organized Crime)" },
        { id: "2.2", text: "2.2 Explain common threat vectors and attack surfaces (Social Engineering, Phishing, Supply Chain)" },
        { id: "2.3", text: "2.3 Explain various types of vulnerabilities (Memory Injection, Race Conditions, Zero-Day, Cloud)" },
        { id: "2.4", text: "2.4 Analyze indicators of malicious activity (Ransomware, Cryptojacking, DNS/ARP Poisoning, SQLi, XSS)" },
        { id: "2.5", text: "2.5 Explain the purpose of mitigation techniques (Segmentation, Hardening, Patching, Least Privilege)" }
      ]
    },
    {
      id: "d3", code: "3.0", weight: 18, ar: "معمارية الأمن", en: "Security Architecture",
      objectives: [
        { id: "3.1", text: "3.1 Compare and contrast security implications of different architecture models (Cloud, IaC, Serverless, OT/ICS)" },
        { id: "3.2", text: "3.2 Apply security principles to secure enterprise infrastructure (Firewalls, VPN, Proxy, Jump Server, NAC)" },
        { id: "3.3", text: "3.3 Compare and contrast concepts and strategies to protect data (Classifications, At Rest/Transit/Use, DLP)" },
        { id: "3.4", text: "3.4 Explain the importance of resilience and recovery (High Availability, Hot/Warm/Cold Sites, RPO/RTO, Backups)" }
      ]
    },
    {
      id: "d4", code: "4.0", weight: 28, ar: "عمليات الأمن (الأعلى وزناً)", en: "Security Operations",
      objectives: [
        { id: "4.1", text: "4.1 Apply common security techniques to computing resources (Baselines, MDM, Wireless WPA3, Hardening)" },
        { id: "4.2", text: "4.2 Explain the security implications of proper hardware, software, and data asset management" },
        { id: "4.3", text: "4.3 Explain various activities associated with vulnerability management (CVSS, CVE, Scanning, Remediation)" },
        { id: "4.4", text: "4.4 Explain security alerting and monitoring concepts and tools (SIEM, SOAR, NetFlow, SNMP, DLP, EDR)" },
        { id: "4.5", text: "4.5 Modify enterprise capabilities to enhance security (Firewall rules, IDS/IPS, DNS filtering, Email SPF/DKIM/DMARC)" },
        { id: "4.6", text: "4.6 Implement and maintain identity and access management (SSO, SAML, OAuth, OIDC, MFA, PAM)" },
        { id: "4.7", text: "4.7 Explain the importance of automation and orchestration related to secure operations" },
        { id: "4.8", text: "4.8 Explain appropriate incident response activities (PICERL, Tabletop, Forensics, Chain of Custody)" }
      ]
    },
    {
      id: "d5", code: "5.0", weight: 20, ar: "إدارة برنامج الأمن والحوكمة (GRC)", en: "Security Program Management & Oversight",
      objectives: [
        { id: "5.1", text: "5.1 Summarize elements of effective security governance (Policies, Standards, Procedures, Boards, Roles)" },
        { id: "5.2", text: "5.2 Explain elements of the risk management process (Risk Register, SLE/ALE, Appetite, Residual Risk, BIA)" },
        { id: "5.3", text: "5.3 Explain processes associated with third-party risk assessment and management (Vendor Due Diligence, SLA/NDA/MSA)" },
        { id: "5.4", text: "5.4 Summarize elements of effective security compliance (GDPR, NCA ECC, HIPAA, PCI-DSS, Consequences)" },
        { id: "5.5", text: "5.5 Explain types and purposes of audits and assessments (Internal/External Audit, Attestation, PenTest)" },
        { id: "5.6", text: "5.6 Implement security awareness practices (Phishing simulations, Reporting, Insider threat awareness)" }
      ]
    }
  ],

  // Real Enterprise GRC Audit Controls Template (NCA ECC-2:2024 ↔ NIST CSF 2.0 ↔ ISO 27001:2022)
  GRC_AUDIT_CONTROLS: [
    { id: "A1", nca: "ECC 1-1 / 1-2", nist: "GV.OC / GV.RM", iso: "Clause 5.1 & A.5.1", titleAr: "اعتماد استراتيجية وسياسات الأمن السيبراني من الإدارة العليا ومراجعتها سنوياً", titleEn: "Board-approved Cybersecurity Strategy & Policies reviewed annually", evidenceAr: "محضر اعتماد مجلس الإدارة + سجل مراجعة السياسات" },
    { id: "A2", nca: "ECC 1-5", nist: "GV.RM-01 / ID.RA", iso: "Clause 6.1.2", titleAr: "منهجية رسمية لإدارة المخاطر السيبرانية وسجل مخاطر محدّث", titleEn: "Formal Risk Management Methodology & Active Enterprise Risk Register", evidenceAr: "وثيقة منهجية المخاطر + Risk Register معتمد" },
    { id: "A3", nca: "ECC 2-1", nist: "ID.AM-01 / 02", iso: "A.5.9", titleAr: "جرد شامل ومحدّث لجميع الأصول التقنية والبيانات وتصنيفها", titleEn: "Complete IT Asset Inventory & Data Classification Register", evidenceAr: "قائمة CMDB / Asset Register مع مالك لكل أصل" },
    { id: "A4", nca: "ECC 2-2", nist: "PR.AA-01 / 03", iso: "A.5.15 & A.8.5", titleAr: "إدارة الهوية والصلاحيات (Least Privilege + MFA للحسابات المميزة والوصول عن بعد)", titleEn: "IAM, Least Privilege & MFA for Privileged & Remote Access", evidenceAr: "تقرير مراجعة صلاحيات ربع سنوي + إعدادات MFA/PAM" },
    { id: "A5", nca: "ECC 2-10", nist: "ID.RA-01", iso: "A.8.8", titleAr: "إدارة الثغرات الدورية ومعالجة الثغرات الحرجة ضمن SLA محدد", titleEn: "Periodic Vulnerability Scanning & Critical Patching within SLA", evidenceAr: "تقارير فحص الثغرات (Nessus/Qualys) + تذاكر الإغلاق" },
    { id: "A6", nca: "ECC 2-12", nist: "DE.CM-01 / 09", iso: "A.8.15 & A.8.16", titleAr: "تجميع السجلات الأمنية مركزياً (SIEM) وحمايتها والاحتفاظ بها سنة على الأقل", titleEn: "Centralized Log Collection (SIEM), Integrity Protection & 12-Month Retention", evidenceAr: "سياسة الاحتفاظ بالسجلات + لوحة تنبيهات SOC/SIEM" },
    { id: "A7", nca: "ECC 3-1", nist: "RC.RP-01 / PR.IR", iso: "A.5.29 & A.8.13", titleAr: "خطة استمرارية الأعمال والتعافي من الكوارث واختبار النسخ الاحتياطي المعزول", titleEn: "BCP/DRP Plan & Periodic Offline Backup Restoration Tests", evidenceAr: "تقرير اختبار استعادة ناجح + قيم RPO/RTO موثقة" },
    { id: "A8", nca: "ECC 4-1 / 4-2", nist: "GV.SC-01 / 06", iso: "A.5.19 & A.5.23", titleAr: "تقييم أمني للأطراف الخارجية والمزودين السحابيين قبل التعاقد (NCA CCC)", titleEn: "Third-Party Vendor Risk Assessment & Cloud Compliance (NCA CCC)", evidenceAr: "تقارير SOC 2 / ISO 27001 للموردين + بنود الأمن بالعقود" },
    { id: "A9", nca: "OTCC 2-4 / HCIS", nist: "SP 800-82r3 • SC-7", iso: "IEC 62443-3-2", titleAr: "⚡ عزل شبكة المحطات (OT/SCADA) عن شبكة المكاتب (IT) عبر Purdue Level 3.5 DMZ", titleEn: "⚡ Strict IT/OT Network Segmentation via Purdue Level 3.5 DMZ / Data Diode", evidenceAr: "مخطط شبكة محدث (Purdue Architecture) + قواعد الجدار الناري الصناعي" },
    { id: "A10", nca: "OTCC 2-11 / CSCC", nist: "SP 800-82r3 • AC-17", iso: "IEC 62443-2-4", titleAr: "⚡ ضبط وصول موردي المحطات (OEM Remote Access) عبر Jump Host + MFA + تسجيل الجلسة", titleEn: "⚡ OEM Vendor OT Remote Access via DMZ Jump Host + JIT MFA + Session Recording", evidenceAr: "سجلات PAM/Jump Server + تذاكر موافقة مؤقتة لصيانة المورد" },
    { id: "A11", nca: "OTCC 2-9 / CSCC", nist: "SP 800-82r3 • RA-5", iso: "IEC 62443-2-1", titleAr: "⚡ مراقبة ثغرات OT سلبياً (Passive Monitoring) وترقيعها في نوافذ الصيانة المجدولة فقط", titleEn: "⚡ Passive OT Asset/Vuln Monitoring & Scheduled Maintenance-Window Patching", evidenceAr: "تقرير مراقبة سلبي (Nozomi/Claroty) + سجل ضوابط تعويضية POA&M" }
  ],

  // ===================== V28: CLASS OF DEC 2027 COUNTDOWN + ALL 10 ENERGY POWER-UPS (#U1-#U10) =====================
  POWERUPS_DATA: {
    GRADUATION_DATE: "2027-12-31",
    COUNTDOWN_2027: [
      {
        id: "q1", tag: "Q1 • يناير – مارس 2027", arTitle: "الربع الأول: التأسيس الجامعي (الترم 1 — 18 ساعة) + أساسيات OT/Energy",
        enTitle: "Q1 (Jan–Mar 2027): Term 1 (18 Credits) + Energy OT/GRC Foundations",
        tasks: [
          { id: "m1", text: "الانتظام 100% على جدول الأحد–الثلاثاء (6 مواد) والأربعاء–الخميس (مراجعة)" },
          { id: "m2", text: "إنهاء قراءة ضوابط NCA ECC-2:2024 + NCA CSCC + NCA OTCC-1:2022 وكتاب NIST SP 800-82r3" },
          { id: "m3", text: "اجتياز شهادة ISC2 CC المجانية + دورات CISA المجانية لأمن المحطات (ICS/OT)" },
          { id: "m4", text: "تجاوز أسبوع الميدتيرم (الأسبوع 7) بنماذج UC Berkeley CS 161 و MIT 6.858 الحقيقية" }
        ]
      },
      {
        id: "q2", tag: "Q2 • أبريل – يونيو 2027", arTitle: "الربع الثاني: حسم CompTIA Security+ (SY0-701) + خطوة الـ 15 دقيقة بالشركة",
        enTitle: "Q2 (Apr–Jun 2027): Pass Security+ (SY0-701) + 15-Min Energy CISO/GRC Coffee Chat",
        tasks: [
          { id: "m5", text: "الوصول لنتيجة 85%+ في محاكي Security+ SY0-701 و PBQs ثم حجز الاختبار الرسمي (مع التحقق من خصم الطلاب/دعم هدف)" },
          { id: "m6", text: "اجتياز شهادة CompTIA Security+ (SY0-701) رسمياً وإضافتها للسيرة الذاتية" },
          { id: "m7", text: "إرسال رسالة الـ 15 دقيقة لمدير GRC/الأمن السيبراني بشركة الطاقة والكهرباء وعقد الجلسة التعريفية" },
          { id: "m8", text: "تقديم بورتفوليو IT/OT GRC (Gap Assessment + Risk Register + POA&M) والتطوع كـ Security Champion" }
        ]
      },
      {
        id: "q3", tag: "Q3 • يوليو – سبتمبر 2027", arTitle: "الربع الثالث: مشروع التخرج الأسطوري (GRC Engineer) + الترم 2 (18 ساعة)",
        enTitle: "Q3 (Jul–Sep 2027): CS Graduation Capstone (Compliance-as-Code IT/OT GRC Engine) + Term 2",
        tasks: [
          { id: "m9", text: "اعتماد مشروع تخرج علوم الحاسب: «منصة أتمتة حوكمة ومخاطر IT/OT (NCA ECC + OTCC + NIST 800-82r3)» بـ Python/Web" },
          { id: "m10", text: "تجهيز معمل OT آمن على جهازك (OpenPLC + Wireshark) لتحليل بروتوكول Modbus TCP عملياً" },
          { id: "m11", text: "إتمام مواد الترم الثاني (السحابة NCA CCC، عمليات SOC، مخاطر موردي المحطات OEM TPRM، والتدقيق)" },
          { id: "m12", text: "المشاركة التطوعية في جمع أدلة أو متابعة ملاحظات تدقيق داخلية مع فريق الأمن بشركتك" }
        ]
      },
      {
        id: "q4", tag: "Q4 • أكتوبر – ديسمبر 2027 🎓", arTitle: "الربع الرابع: التخرج (نهاية 2027) + الشهادة الثانية + الانتقال/تعديل المسمى والراتب",
        enTitle: "Q4 (Oct–Dec 2027): CS Graduation + ISO 27001/CISA Prep + Internal Rotation & Transfer",
        tasks: [
          { id: "m13", text: "مناقشة مشروع التخرج (IT/OT GRC Automation Platform) وعرض نسخه الحية على مدير GRC بشركتك" },
          { id: "m14", text: "الاستعداد لشهادة ISO/IEC 27001 Lead Implementer أو ISACA CISA (بتمويل الشركة أو دعم هدف)" },
          { id: "m15", text: "تقديم طلب الندب الداخلي 3 أشهر (Internal Rotation / Secondment) أو الترشح للشاغر الداخلي" },
          { id: "m16", text: "🎓 التخرج في نهاية 2027 بملف نادر (CS + Security+ + IT/OT GRC + GRC Engineering) والتفاوض على سلم رواتب الأمن السيبراني!" }
        ]
      }
    ],

    // #U1 SY0-701 & Energy IT/OT PBQs
    PBQS: [
      {
        id: "pbq1", badge: "SY0-701 Domain 4.5 • Firewall ACL",
        titleAr: "PBQ #1: إيقاف هجوم Brute-Force خارجي على خادم الفوترة (SSH Port 22)",
        log: "[SIEM ALERT] 185.220.101.4 → 10.0.2.15:22 (SSH) — 412 FAILED LOGINS in 12s\n[POLICY] Allow HTTPS (443) to Web Server 10.0.1.10; BLOCK all external SSH (22).",
        fields: [
          { id: "a", label: "Action", opts: ["DENY", "ALLOW"], ans: "DENY" },
          { id: "s", label: "Source", opts: ["ANY External", "10.0.1.10 (Web)"], ans: "ANY External" },
          { id: "p", label: "Port", opts: ["22 (SSH)", "443 (HTTPS)", "53 (DNS)"], ans: "22 (SSH)" }
        ],
        explain: "✅ صحيح 100%! القاعدة DENY من ANY External إلى المنفذ 22 (SSH) توقف الهجوم فوراً مع الإبقاء على منفذ HTTPS (443) متاحاً للعملاء."
      },
      {
        id: "pbq2", badge: "Energy OTCC & Purdue Model Level 3.5",
        titleAr: "PBQ #2 ⚡: منع اتصال مباشر من شبكة المكاتب (IT) إلى PLC المحطة (Modbus 502)",
        log: "[OT IDS — Claroty] 172.16.40.88 (Corporate IT Laptop) → 192.168.100.12:502 (Substation PLC Modbus TCP)\n[NCA OTCC 2-4] Zero direct IT→Level-1 PLC traffic; only Historian sync via Level 3.5 DMZ.",
        fields: [
          { id: "a", label: "Industrial FW Action", opts: ["DENY & ALERT", "ALLOW"], ans: "DENY & ALERT" },
          { id: "s", label: "Allowed Path", opts: ["Level 3.5 IT/OT DMZ Jump/Historian", "Direct Corporate VPN to PLC"], ans: "Level 3.5 IT/OT DMZ Jump/Historian" },
          { id: "p", label: "Blocked OT Port", opts: ["502 (Modbus TCP)", "80 (HTTP)"], ans: "502 (Modbus TCP)" }
        ],
        explain: "✅ إجابة مهندس OT/GRC محترف! منع المنفذ 502 (Modbus) المباشر من شبكة المكاتب وفرض المرور عبر DMZ المستوى 3.5 هو جوهر NCA OTCC و NIST SP 800-82r3!"
      },
      {
        id: "pbq3", badge: "SY0-701 Domain 2.4 • SIEM Attack Analysis",
        titleAr: "PBQ #3: تشخيص الهجوم واختيار العلاج الجذري من سجل خادم تطبيق العملاء",
        log: "[WAF LOG] GET /billing?acct=1042' OR '1'='1'-- HTTP/1.1 200 OK (Returned 48,200 customer records!)",
        fields: [
          { id: "a", label: "Attack Type", opts: ["SQL Injection (SQLi)", "Cross-Site Scripting (XSS)", "ARP Spoofing"], ans: "SQL Injection (SQLi)" },
          { id: "s", label: "Root-Cause Fix", opts: ["Parameterized Queries / Prepared Statements", "Disable TLS 1.3", "Restart Database"], ans: "Parameterized Queries / Prepared Statements" },
          { id: "p", label: "Regulatory Clock", opts: ["72h SDAIA PDPL Breach Notification", "Wait 30 Days"], ans: "72h SDAIA PDPL Breach Notification" }
        ],
        explain: "✅ ممتاز! النمط ' OR '1'='1'-- هو SQL Injection كلاسيكي، وعلاجه الجذري Parameterized Queries، وبما أنه سرّب 48,200 سجل عميل فتفعل مهلة الـ 72 ساعة في نظام PDPL فوراً!"
      }
    ],

    // #U2 Cambridge/MIT/Energy Viva Office Hours
    VIVAS: [
      { id: "v1", prof: "🇬🇧 Prof. Ross Anderson (Cambridge • CRY-305)", q: "لماذا تفشل معظم الأنظمة الأمنية في الشركات الكبرى رغم استخدامها تشفير AES-256 القوي؟", rubric: "✅ إجابة A+: التشفير يحل جزءاً صغيراً فقط؛ الفشل الحقيقي يأتي من سوء إدارة المفاتيح، تعقيد النظام على الموظفين (Poor Usability) مما يدفعهم لتجاوز الضوابط، وعدم توافق الحوافز الاقتصادية (Moral Hazard / Incentive Misalignment)." },
      { id: "v2", prof: "⚡ مدقق NCA OTCC / HCIS (قطاع الطاقة • GRC-303)", q: "لماذا لا يجوز تطبيق نفس سياسة فحص الثغرات والترقيع الشهري لـ IT على أجهزة PLC/SCADA في محطة كهرباء؟", rubric: "✅ إجابة A+: لأن أولوية OT هي S-AIC (السلامة ثم التوافر) لا CIA! الفحص النشط (Active Scan) قد يسقط PLC قديماً ويقطع الكهرباء! الحل: Passive Monitoring + عزل Level 3.5 DMZ + ضوابط تعويضية POA&M حتى نافذة الصيانة المجدولة (Maintenance Window)." },
      { id: "v3", prof: "🇺🇸 رئيس لجنة NIST CSF 2.0 (GRC-302)", q: "لماذا أضافت NIST وظيفة GOVERN كوظيفة سادسة مركزية في CSF 2.0؟", rubric: "✅ إجابة A+: لأن الضوابط التقنية تنهار بدون حوكمة عليا: تحديد السياق المؤسسي، شهية المخاطر (Risk Appetite)، تفويض مجلس الإدارة، الأدوار والمسؤوليات، وحوكمة سلسلة التوريد (GV.SC)." },
      { id: "v4", prof: "🇺🇸 بروفيسور MIT 6.858 (SYS-306)", q: "لو طبّقنا ASLR و Stack Canaries و NX على خادم الويب، هل نضمن حمايته من اختراقات الويب؟", rubric: "✅ إجابة A+: لا! هذه الدفاعات تحمي ضد استغلال الذاكرة (Memory Corruption / Buffer Overflow) فقط، لكنها لا تمنع ثغرات التطبيقات والمنطق مثل SQLi و XSS و CSRF و IDOR." },
      { id: "v5", prof: "🇨🇭 بروفيسور ETH Zürich (NET-304)", q: "ما الفرق الجوهري بين IDS و IPS وأيهما تختار داخل شبكة محطة كهرباء حساسة (OT)؟", rubric: "✅ إجابة A+: IDS يعمل بشكل سلبي (Passive Out-of-Band عبر SPAN/TAP) ويرسل تنبيهات فقط، أما IPS فيوضع على الخط (Inline) ويقطع الاتصال. في شبكة OT الحساسة يُفضّل IDS السلبي حتى لا يقطع خطأً كاذباً (False Positive) إشارة تحكم حرجة في المحطة!" }
    ],

    // #U3 Uni SRS Cards (Wed/Thu Review)
    SRS_DECK: [
      { id: "s1", course: "GRC-303 ⚡", front: "ما ترتيب أولوية الأمن في قطاع الطاقة/OT مقارنة بـ IT؟", back: "IT = CIA (سرية ← سلامة ← توافر) | OT = S-AIC (السلامة Safety ← التوافر Availability ← السلامة البيانية Integrity ← السرية Confidentiality)." },
      { id: "s2", course: "GRC-303 ⚡", front: "ما هو المستوى 3.5 في نموذج Purdue وما وظيفته؟", back: "هو منطقة IT/OT DMZ العازلة بين شبكة المكاتب (Levels 4–5) وشبكة المحطات والتحكم (Levels 0–3)؛ تمنع أي اتصال مباشر من IT إلى الـ PLC." },
      { id: "s3", course: "SEC-301", front: "احسب ALE لأصل قيمته 500,000 ريال، نسبة تعرضه EF=20%، ويتكرر ARO=2/سنة!", back: "SLE = 500,000 × 0.20 = 100,000 ريال | ALE = 100,000 × 2 = 200,000 ريال/سنة." },
      { id: "s4", course: "SEC-301", front: "ما الفرق الدقيق بين RPO و RTO؟", back: "RPO = أقصى كمية بيانات مسموح بفقدانها (تكرار النسخ الاحتياطي) | RTO = أقصى زمن مقبول لاستعادة الخدمة بعد التوقف." },
      { id: "s5", course: "GRC-303", front: "ما هي المكونات الأربعة لضوابط NCA ECC-2:2024؟", back: "1) حوكمة الأمن السيبراني، 2) تعزيز الأمن السيبراني (Defence)، 3) صمود الأمن السيبراني (Resilience)، 4) الأطراف الخارجية والحوسبة السحابية." },
      { id: "s6", course: "GRC-303 ⚡", front: "ما الفرق بين NCA CSCC و NCA OTCC؟", back: "CSCC للأنظمة التقنية الحساسة (Critical IT مثل الفوترة والـ ERP) | OTCC للتقنيات التشغيلية وأنظمة التحكم الصناعي (SCADA/PLC/المحطات)." },
      { id: "s7", course: "GRC-302", front: "اذكر خطوات إطار إدارة المخاطر NIST RMF (SP 800-37r2) السبع بالترتيب!", back: "0) Prepare → 1) Categorize → 2) Select → 3) Implement → 4) Assess → 5) Authorize (ATO) → 6) Monitor." },
      { id: "s8", course: "GRC-303", front: "ما المهلة الإلزامية للإبلاغ عن تسرب البيانات الشخصية في PDPL السعودي و GDPR؟", back: "72 ساعة كحد أقصى للجهة الرقابية (سدايا في PDPL)، وتصل غرامة PDPL حتى 5 ملايين ريال!" },
      { id: "s9", course: "CRY-305", front: "ما الفرق بين التشفير بالمفتاح العام والتوقيع بالمفتاح الخاص؟", back: "التشفير بالمفتاح العام للمستقبل = السرية (Confidentiality) | التوقيع بالمفتاح الخاص للمرسل = المصادقة والسلامة وعدم الإنكار (Integrity + Non-repudiation)." },
      { id: "s10", course: "SEC-301", front: "ما ترتيب جمع الأدلة الرقمية (Order of Volatility — RFC 3227)؟", back: "CPU Registers/Cache ← الذاكرة العشوائية RAM والاتصالات النشطة ← القرص الصلب ← السجلات البعيدة ← النسخ الأرشيفية." }
    ],

    // #U4 Graded Weekly Labs (Auto-sync /20 to Official GPA Gradebook!)
    GRADED_LABS: [
      { code: "SEC-301", titleAr: "مختبر SEC-301: تحليل حادثة استجابة (PICERL) + قواعد Firewall ACL", items: ["كتابة قاعدة Firewall ACL صحيحة تمنع المنفذ المستغل وتبقي الخدمة الحرجة (+5)", "تطبيق خطوات PICERL الست بالترتيب مع عزل الشبكة دون إطفاء الخادم (+5)", "توثيق سلسلة الحيازة (Chain of Custody) وبصمة SHA-256 للأدلة (+5)", "حساب SLE و ALE واختيار استراتيجية المعالجة المناسبة (+5)"] },
      { code: "GRC-302", titleAr: "مختبر GRC-302: بناء سجل مخاطر مؤسسي (NIST CSF 2.0 + SP 800-53r5)", items: ["جرد 5 أصول حرجة وتحديد مالك كل أصل وتصنيف بياناته (+5)", "حساب الخطر الكامن (L×I) والخطر المتبقي بعد الضوابط (+5)", "ربط كل خطر بعائلة ضوابط NIST SP 800-53r5 الدقيقة (AC/AU/SC/SR) (+5)", "إعداد خطة POA&M بمالك وتاريخ إغلاق وضابط تعويضي (+5)"] },
      { code: "GRC-303", titleAr: "مختبر GRC-303 ⚡: تدقيق IT/OT لقطاع الطاقة (NCA ECC + OTCC + 800-82r3)", items: ["رسم مخطط عزل Purdue Model شامل Level 3.5 IT/OT DMZ (+5)", "إجراء Gap Assessment على 8 ضوابط من ECC-2:2024 و OTCC-1:2022 (+5)", "تصميم ضابط وصول آمن لموردي المحطات (OEM Jump Host + MFA + Session Recording) (+5)", "كتابة إجراء إبلاغ تسرب بيانات عملاء خلال 72 ساعة وفق PDPL (+5)"] },
      { code: "NET-304", titleAr: "مختبر NET-304: تحليل حزم Wireshark (TLS 1.3 + Modbus TCP)", items: ["التقاط وتحليل مصافحة TCP الثلاثية ومصافحة TLS 1.3 (+5)", "تقسيم شبكة فرعية CIDR (/24, /26, /30) لعزل شبكة الإدارة والـ DMZ (+5)", "تحليل حزمة بروتوكول صناعي (Modbus TCP Port 502) وفهم خطورة غياب التشفير فيه (+5)", "تصميم تموضع IDS السلبي (TAP/SPAN) مقابل IPS في الشبكة (+5)"] },
      { code: "CRY-305", titleAr: "مختبر CRY-305: هندسة PKI ومراجعة أخطاء التشفير (Cambridge SEv3)", items: ["شرح سلسلة الثقة X.509 (Root CA Offline HSM → Intermediate → Leaf) (+5)", "مقارنة AES-256-GCM مع ECB/CBC وتوضيح كارثة تكرار الـ Nonce (+5)", "تصميم سياسة تخزين كلمات مرور بـ Argon2id + Salt + FIDO2 MFA (+5)", "كتابة مذكرة اقتصادية (ROSI) لإقناع الإدارة بميزانية الأمن (+5)"] },
      { code: "SYS-306", titleAr: "مختبر SYS-306: أمن الأنظمة والويب وعزل العمليات (MIT 6.858)", items: ["توضيح دفاعات الذاكرة الأربع (Canaries, NX/DEP, ASLR, Rust) (+5)", "تطبيق مبدأ Privilege Separation وعزل الحاويات (Non-root + seccomp) (+5)", "إغلاق ثغرات OWASP الثلاث (SQLi بـ Prepared Statements، XSS بـ CSP، CSRF بـ SameSite) (+5)", "توثيق سلسلة الإقلاع الآمن (Secure Boot + TPM 2.0 + تشفير القرص) (+5)"] }
    ],

    // #U5 5 Energy/Electricity Enterprise GRC Templates
    TEMPLATES_5: {
      soa: { nameAr: "بيان التطبيق (ISO 27001 + NCA ECC/OTCC SoA)", build: (org) => `# Statement of Applicability (SoA) — ${org}\n**Sector:** Energy & Electricity (Critical National Infrastructure)\n**Aligned Frameworks:** ISO/IEC 27001:2022 • NCA ECC-2:2024 • NCA OTCC-1:2022 • HCIS\n\n| Control ID | Domain | Applicable? | Justification & Implementation Evidence |\n|---|---|---|---|\n| A.5.1 / ECC 1-1 | Cybersecurity Policies | YES | Board-approved IT & OT Security Policies reviewed annually |\n| A.8.5 / ECC 2-2 | Secure Authentication (MFA) | YES | Phishing-resistant MFA enforced on VPN, Privileged & OT Jump Hosts |\n| A.8.15 / ECC 2-12 | Centralized Logging (SIEM) | YES | 12-month tamper-proof retention for IT & OT security events |\n| IEC 62443 / OTCC 2-4 | IT/OT DMZ Segmentation | YES | Strict Purdue Level 3.5 DMZ separating Corporate IT from Substation SCADA |\n| A.5.19 / OTCC 2-11 | OEM & Vendor Remote Access | YES | Time-bound JIT access via DMZ Jump Host with full session recording |` },
      poam: { nameAr: "خطة إغلاق الفجوات (Energy IT/OT POA&M)", build: (org) => `# Plan of Action & Milestones (POA&M) — ${org}\n**Prepared By:** IT/OT GRC Team | **Date:** ${new Date().toISOString().slice(0, 10)}\n\n### Finding #01 — High Severity (NCA OTCC 2-9 / NIST SP 800-82r3)\n- **System:** Substation SCADA HMI (Purdue Level 2)\n- **Gap:** Pending OS security patches outside active operational window.\n- **Compensating Controls:** Strict Level 3.5 DMZ firewall allowlisting + Passive OT IDS monitoring + USB physical port locks (HCIS).\n- **Remediation Plan:** Apply vendor-validated patches during next Q2 Scheduled Maintenance Window.\n- **Owner:** OT Operations Lead & GRC Analyst | **Target Closure:** 45 Days.\n\n### Finding #02 — High Severity (NCA ECC 2-2 / ISO A.5.18)\n- **System:** Corporate Active Directory / Billing ERP (CSCC)\n- **Gap:** 2 departed employee accounts remained active >14 days.\n- **Remediation Plan:** Automate HR-to-IAM deprovisioning workflow + enforce quarterly privileged access reviews.\n- **Owner:** IAM Lead | **Target Closure:** 30 Days.` },
      policy: { nameAr: "سياسة أمن معلومات IT/OT المعتمدة", build: (org) => `# Enterprise IT & OT Cybersecurity Policy — ${org}\n**Classification:** Internal | **Approval:** Executive Cybersecurity Committee\n\n## 1. Purpose & Priority Principle\nProtect ${org}'s digital and critical energy infrastructure while enforcing:\n- **IT Systems (CSCC/ECC):** Confidentiality → Integrity → Availability (CIA).\n- **OT/SCADA Systems (OTCC/HCIS):** Safety → Availability → Integrity → Confidentiality (S-AIC).\n\n## 2. Mandatory Regulatory Alignment\nAll departments, contractors, and OEM vendors MUST comply with:\n1. NCA Essential Cybersecurity Controls (ECC-2:2024)\n2. NCA Critical Systems Controls (CSCC-1:2019)\n3. NCA Operational Technology Controls (OTCC-1:2022)\n4. HCIS Security Directives & SDAIA Personal Data Protection Law (PDPL).\n\n## 3. Non-Negotiable Technical Mandates\n- Zero direct connectivity from Corporate IT to OT Levels 0–2 (Purdue Level 3.5 DMZ required).\n- Mandatory MFA on all remote, cloud, and privileged IT/OT sessions.\n- Any suspected personal data breach MUST trigger the 72-hour PDPL Incident Response workflow.` },
      tprm: { nameAr: "استبيان تقييم الموردين الصناعيين والسحابيين (OEM / TPRM)", build: (org) => `# Third-Party & OEM Vendor Cybersecurity Assessment (TPRM) — ${org}\n**Applicable to:** Cloud Providers (NCA CCC) & Industrial OEM Vendors (Siemens/GE/ABB/Contractors — NCA OTCC)\n\n1. **Certifications:** Do you hold valid ISO/IEC 27001:2022, SOC 2 Type II, or IEC 62443-2-4 certification?\n2. **Data Residency (NCA CCC / PDPL):** Are all ${org} customer/grid datasets hosted strictly within the Kingdom of Saudi Arabia?\n3. **OT Remote Maintenance:** Do you agree to access substations ONLY through ${org}'s Level 3.5 DMZ Jump Host with MFA, pre-approved tickets, and full video session recording?\n4. **Patch Validation:** Do you provide signed, vendor-tested firmware/patch advisories before deployment on SCADA/PLC equipment?\n5. **Incident SLA:** Do you contractually commit to notifying ${org} within 24 hours of any security incident affecting our systems or data?` },
      board: { nameAr: "تقرير المخاطر لمجلس الإدارة (Board Executive Brief)", build: (org) => `# Quarterly Cybersecurity & GRC Board Brief — ${org}\n\n## 1. Executive Compliance Posture\n- **NCA ECC-2:2024 Readiness:** 86% (↑ +9% QoQ)\n- **NCA OTCC-1:2022 (Substations/SCADA):** 78% (Target: 92% by Q4)\n- **SDAIA PDPL Readiness:** 84% (72-hour breach tabletop tested)\n\n## 2. Top 3 Enterprise Risks (Translated to Business Impact)\n1. **OEM Remote Access into Substations:** High operational disruption risk — Mitigated via DMZ Jump Host & PAM (Investment: SAR 220k vs potential outage loss > SAR 12M).\n2. **Legacy OT Patching Window Gaps:** Managed via Passive Monitoring + POA&M until scheduled Q3 maintenance.\n3. **Phishing Targeting Finance/Billing Staff:** Reduced click rate from 14% to 3.5% via FIDO2 MFA & simulations.\n\n## 3. Decision Requested from the Board\nApprove FY2027 IT/OT GRC Automation & Passive OT Monitoring budget to eliminate manual audit overhead by 60%.` }
    },

    // #U6 7-Framework Cross-Mapper (Energy/Electricity Edition!)
    FRAMEWORK_MAP: {
      mfa: { labelAr: "🔐 الهوية والصلاحيات و MFA", rows: [["🇸🇦 NCA ECC-2:2024","ECC 2-2 (إدارة الهويات والصلاحيات + MFA)"],["⚡ NCA OTCC / CSCC","OTCC 2-2 / CSCC 2-2 (حسابات مشغلي المحطات والأنظمة الحرجة)"],["🏭 HCIS","SEC-04 Access Control & Remote Auth"],["🇺🇸 NIST CSF 2.0","PR.AA-01, PR.AA-03, PR.AA-05"],["🇺🇸 NIST 800-53 / 800-82","IA-2(1), AC-2, AC-6 (OT Tailored)"],["🌍 ISO 27001 / IEC 62443","ISO A.5.15, A.8.5 / IEC 62443-3-3 SR 1.1"],["🎯 CompTIA SY0-701","Domain 4.6 (IAM, SSO, MFA, PAM)"]] },
      dmz: { labelAr: "⚡ عزل شبكات IT/OT (Purdue)", rows: [["🇸🇦 NCA ECC-2:2024","ECC 2-5 (أمن الشبكات وتقسيمها)"],["⚡ NCA OTCC / CSCC","OTCC 2-4 (عزل بيئة OT عن IT عبر DMZ 3.5 / Data Diode)"],["🏭 HCIS","SEC-02 Network Segregation & Perimeter"],["🇺🇸 NIST CSF 2.0","PR.IR-01 (Resilient Network Architecture)"],["🇺🇸 NIST 800-53 / 800-82","SC-7 (Boundary Protection + SP 800-82r3 §5.2)"],["🌍 ISO 27001 / IEC 62443","ISO A.8.22 / IEC 62443-3-2 Zones & Conduits"],["🎯 CompTIA SY0-701","Domain 3.1 & 3.2 (Segmentation, OT/ICS, DMZ)"]] },
      siem: { labelAr: "📊 السجلات والمراقبة (SIEM/OT)", rows: [["🇸🇦 NCA ECC-2:2024","ECC 2-12 (سجلات الأحداث ومراقبة الأمن 12 شهراً)"],["⚡ NCA OTCC / CSCC","OTCC 2-10 (مراقبة حركة OT سلبياً دون التأثير على المحطة)"],["🏭 HCIS","SEC-07 Audit Logging & SOC Monitoring"],["🇺🇸 NIST CSF 2.0","DE.CM-01, DE.CM-09, DE.AE-02"],["🇺🇸 NIST 800-53 / 800-82","AU-2, AU-6, AU-9, SI-4 (OT Passive IDS)"],["🌍 ISO 27001 / IEC 62443","ISO A.8.15, A.8.16 / IEC 62443-3-3 SR 6.1"],["🎯 CompTIA SY0-701","Domain 4.4 (SIEM, SOAR, NetFlow, Alerts)"]] },
      tprm: { labelAr: "🤝 الموردون الصناعيون (OEM/Cloud)", rows: [["🇸🇦 NCA ECC-2:2024","ECC 4-1 (الأطراف الخارجية) & ECC 4-2 (السحابة CCC)"],["⚡ NCA OTCC / CSCC","OTCC 2-11 (وصول موردي OEM عن بُعد عبر Jump Host + تسجيل)"],["🏭 HCIS","SEC-08 Contractor & Vendor Security Controls"],["🇺🇸 NIST CSF 2.0","GV.SC-01 → GV.SC-10 (Supply Chain Governance)"],["🇺🇸 NIST 800-53 / 800-82","SA-9, SR-1, AC-17 (Vendor Remote Access)"],["🌍 ISO 27001 / IEC 62443","ISO A.5.19–5.23 / IEC 62443-2-4 (Service Providers)"],["🎯 CompTIA SY0-701","Domain 5.3 (Third-Party Risk, SLA, NDA, MSA)"]] },
      vuln: { labelAr: "🛡️ الثغرات والترقيع (IT vs OT)", rows: [["🇸🇦 NCA ECC-2:2024","ECC 2-10 (إدارة الثغرات والترقيع الدوري)"],["⚡ NCA OTCC / CSCC","OTCC 2-9 (فحص سلبي + ترقيع في نوافذ الصيانة + POA&M)"],["🏭 HCIS","SEC-06 Vulnerability & Patch Management"],["🇺🇸 NIST CSF 2.0","ID.RA-01 (Vulnerability Identification)"],["🇺🇸 NIST 800-53 / 800-82","RA-5, SI-2 (Appendix F OT Overlay)"],["🌍 ISO 27001 / IEC 62443","ISO A.8.8 / IEC 62443-2-3 (Patch Management)"],["🎯 CompTIA SY0-701","Domain 4.3 (CVSS, Credentialed vs Passive Scan)"]] },
      bcp: { labelAr: "💾 التعافي والنسخ (BCP/DR)", rows: [["🇸🇦 NCA ECC-2:2024","ECC 2-9 (النسخ الاحتياطي) & ECC 3-1 (الصمود)"],["⚡ NCA OTCC / CSCC","OTCC 3-1 (استعادة إعدادات PLC/SCADA الذهبية المعزولة)"],["🏭 HCIS","SEC-09 Business Continuity & Plant Recovery"],["🇺🇸 NIST CSF 2.0","RC.RP-01 → RC.RP-06"],["🇺🇸 NIST 800-53 / 800-82","CP-9 (Backups), CP-10 (System Recovery)"],["🌍 ISO 27001 / IEC 62443","ISO A.5.29, A.8.13 / IEC 62443-3-3 SR 7.3"],["🎯 CompTIA SY0-701","Domain 3.4 (RPO/RTO, Hot/Warm/Cold Sites)"]] }
    },

    // #U7 Live External Audit Defense Simulator
    AUDIT_DEFENSE: [
      {
        id: "ad1", titleAr: "موقف تدقيق #1 (NCA ECC 2-2): حسابات موظفين مستقيلين ما زالت نشطة!",
        auditor: "🕵️ المدقق الخارجي: «وجدت حسابين لمديري أنظمة غادروا الشركة قبل 40 يوماً وما زالت حساباتهم فعّالة في Active Directory! سأسجلها مخالفة جسيمة (Major Finding). ما ردك؟»",
        opts: [
          { k: "bad", txt: "أقول له: لم يدخلوا للحساب أبداً فلا داعي لتسجيل ملاحظة!", verdict: "🔴 حكم المدقق: مخالفة جسيمة (Major Non-Conformity)! غياب سجل الدخول لا يلغي فشل ضابط Offboarding (ECC 2-2 / ISO A.5.18)." },
          { k: "mid", txt: "أطلب من IT حذف الحسابين فوراً وأرجو المدقق إغلاق الملاحظة.", verdict: "⚠️ حكم المدقق: الحذف الفوري خطوة جيدة، لكن بدون مراجعة سجلات الدخول وإصلاح عملية الربط بين HR و AD ستبقى Minor Finding." },
          { k: "ok", txt: "أعطّل الحسابين فوراً + أقدّم دليل مراجعة SIEM لآخر 40 يوماً + أفتح خطة POA&M لربط HR مع AD تلقائياً ومراجعة ربع سنوية.", verdict: "✅ حكم المدقق: احترافية عالية! تم احتواء الخطر وإثبات عدم الاستغلال ومعالجة الجذر السببي (Root Cause) بخطة POA&M موثقة!" }
        ]
      },
      {
        id: "ad2", titleAr: "موقف تدقيق #2 ⚡ (NCA OTCC 2-9): ثغرات غير مرقّعة على SCADA بالمحطة!",
        auditor: "🕵️ مدقق الأمن السيبراني: «لماذا يوجد نظام HMI في محطة التوليد لم يُرقّع منذ 5 أشهر؟ أليست هذه مخالفة لـ ECC 2-10؟»",
        opts: [
          { k: "bad", txt: "سأشغل Nessus Active Scan وأحدثه الليلة فوراً!", verdict: "🔴 كارثة تشغيلية! الفحص النشط والترقيع غير المعتمد من المصنّع (OEM) قد يطفئ المحطة! راسب في OTCC و NIST 800-82r3!" },
          { k: "ok", txt: "أعرض عليه أن النظام OT يخضع لـ OTCC و NIST 800-82r3: موثّق في سجل المخاطر و POA&M، محمي بضوابط تعويضية (DMZ 3.5 + Passive IDS + قفل USB)، ومجدول للترقيع في نافذة الصيانة القادمة بعد اعتماد المصنّع.", verdict: "✅ حكم المدقق: إجابة خبير IT/OT GRC من الطراز الأول! هذا بالضبط ما يقبله مدقق NCA OTCC والهيئة العليا للأمن الصناعي HCIS!" },
          { k: "mid", txt: "أقول له أن قسم المحطات يرفض التحديث وليس بيدي شيء.", verdict: "⚠️ حكم المدقق: هذا يثبت غياب الحوكمة وتوثيق الاستثناءات (Risk Exception Sign-off) — تُسجّل مخالفة حوكمة!" }
        ]
      },
      {
        id: "ad3", titleAr: "موقف تدقيق #3 ⚡ (NCA OTCC 2-11): وصول مهندس صيانة شركة موردة عن بُعد!",
        auditor: "🕵️ المدقق: «كيف تضمنون أن مهندس شركة الصيانة الخارجية (OEM) لا يستطيع الدخول على شبكة التحكم بالمحطة وقتما يشاء؟»",
        opts: [
          { k: "bad", txt: "أعطيناه حساب VPN دائم بكلمة مرور قوية وهو شركة عالمية موثوقة.", verdict: "🔴 حكم المدقق: مخالفة حرجة لـ NCA OTCC 2-11! الحسابات الدائمة للموردين أكبر سبب لاختراقات شبكات الكهرباء عالمياً!" },
          { k: "ok", txt: "نفرض دخولاً مؤقتاً بتذكرة موافقة (JIT) حصراً عبر Jump Host داخل Level 3.5 DMZ مع MFA وتسجيل فيديو كامل للجلسة وإلغاء الصلاحية تلقائياً فور انتهاء الصيانة.", verdict: "✅ حكم المدقق: امتثال كامل 100% لمعايير NCA OTCC-1:2022 و IEC 62443 و HCIS!" }
        ]
      }
    ],

    // #U8 Saudi Energy CISO & GRC Manager Interview Questions
    CISO_INTERVIEWS: [
      { q: "1. «مدير تشغيل/تقنية رفض إغلاق ثغرة حرجة بحجة أنها ستعطل الخدمة، كيف تتصرف كمحلل GRC؟»", a: "✅ دوري تمكين القرار المبني على المخاطر لا الصدام: 1) أترجم الخطر بلغة الأثر المالي والتشغيلي (ALE/Outage)، 2) أصمّم ضابطاً تعويضياً مؤقتاً (عزل شبكة/WAF/مراقبة)، 3) إذا استمر التأجيل أرفع نموذج قبول خطر رسمي (Risk Exception) بتوقيع الإدارة العليا وتاريخ انتهاء محدد." },
      { q: "2. ⚡ «ما الفرق بين حماية أنظمة IT وحماية أنظمة OT في شركة الكهرباء والطاقة؟»", a: "✅ في IT الأولوية CIA (السرية أولاً) والترقيع شهري سريع؛ أما في OT (المحطات و SCADA) فالأولوية S-AIC (السلامة ثم التوافر المستمر للكهرباء)، نستخدم Purdue Level 3.5 DMZ وفحصاً سلبياً (Passive) وترقيعاً معتمداً في نوافذ الصيانة وفق NCA OTCC و NIST SP 800-82r3." },
      { q: "3. «ما الفرق بين الامتثال (Compliance) والأمن الحقيقي (Security)؟»", a: "✅ الامتثال هو الحد الأدنى التنظيمي (مثل اجتياز تدقيق NCA ECC أو ISO 27001 في نقطة زمنية)، أما الأمن فهو إدارة مستمرة للمخاطر الحقيقية. دوري في GRC ربط الضابط التنظيمي بالخطر الفعلي وتقليل احتمالية الاختراق، لا مجرد جمع أوراق!" },
      { q: "4. ⚡ «أنت خريج علوم حاسب وجديد على GRC، لماذا نختارك بدل مرشح من خارج الشركة؟»", a: "✅ لأنني أجمع 4 ميزات نادرة: 1) أعرف بيئة شركتنا وإداراتها من الداخل، 2) أملك أساساً تقنياً معتمداً (CS + CompTIA Security+ SY0-701)، 3) أستطيع أتمتة تقارير الامتثال بالبرمجة (GRC Engineer بدل Excel اليدوي)، 4) بنيت بيدي نموذج تدقيق NCA ECC/OTCC ومشروع تخرجي في نفس المجال!" },
      { q: "5. «كيف توفق بين 4 أطر مختلفة (NCA ECC + OTCC + ISO 27001 + HCIS) بدون إرهاق الإدارات بطلب نفس الدليل 4 مرات؟»", a: "✅ بتطبيق منهجية «Test Once, Comply Many»: أبني مصفوفة ضوابط موحدة (Unified Control Framework — UCF) أربط فيها الضابط الواحد بجميع الأطر الأربعة، فأطلب الدليل من الإدارة مرة واحدة وأسقطه آلياً على كل الأطر!" },
      { q: "6. «حدث تسرب لبيانات فواتير ومشتركين — ما دورك خلال أول 72 ساعة كـ GRC؟»", a: "✅ بالتوازي مع عزل الفريق التقني للحادثة (PICERL): أفعّل سجل الحوادث، أقيّم نطاق البيانات الشخصية المتأثرة (PII)، أنسّق مع الشؤون القانونية ومسؤول حماية البيانات (DPO) للإبلاغ الرسمي خلال 72 ساعة لـ سدايا (PDPL) و NCA، وأوثّق الدروس المستفادة وتحديث سجل المخاطر." }
    ],

    // #U9 Energy & Electricity Crisis Tabletop Drills
    TABLETOP_DRILLS: [
      {
        id: "tt1", titleAr: "🚨 سيناريو #1: فدية (Ransomware) تضرب خادم الفوترة وتسرب بيانات 200 ألف مشترك!",
        brief: "الساعة 09:15 ص: رصد SOC تشفيراً سريعاً على خادم الفوترة (نظام حساس CSCC) وظهور رسالة فدية تزعم سرقة جدول أرقام الهويات والفواتير!",
        choices: [
          { k: "bad", txt: "1) فصل الكهرباء عن السيرفر فوراً + 2) دفع الفدية سراً دون إبلاغ الجهات التنظيمية.", res: "🔴 خسارة مزدوجة! فصل الكهرباء دمّر أدلة RAM ومفاتيح فك التشفير، وإخفاء التسرب يخالف PDPL (غرامة حتى 5 ملايين ريال) و NCA!" },
          { k: "ok", txt: "1) عزل الشبكة (Network Isolation) مع إبقاء الجهاز يعمل لحفظ RAM + 2) التحقق من عزل شبكة OT/المحطات (DMZ 3.5) + 3) تفعيل ساعة الـ 72 لإبلاغ سدايا (PDPL) و NCA + 4) الاستعادة من النسخة المعزولة (Offline Backup).", res: "✅ قيادة مثالية 100%! جمعت بين قرار Security+ الصحيح (Containment + Order of Volatility) وقرار GRC النظامي (PDPL 72h + حماية OT)!" }
        ]
      },
      {
        id: "tt2", titleAr: "⚡ سيناريو #2: اكتشاف اتصال مشبوه من جهاز مهندس صيانة مورد داخل محطة تحويل!",
        brief: "الساعة 02:30 م: نظام المراقبة السلبي (Passive OT IDS) رصد جهاز لابتوب لمورد خارجي يرسل أوامر Modbus غير معتادة إلى PLC في محطة تحويل!",
        choices: [
          { k: "bad", txt: "تشغيل فحص ثغرات شامل (Active Scan) على كامل المحطة لمعرفة الأجهزة المصابة.", res: "🔴 خطأ جسيم في بيئة OT! الفحص النشط قد يُسقط الـ PLC ويسبب انقطاع كهرباء واسع!" },
          { k: "ok", txt: "1) فصل منفذ اللابتوب/جلسة الـ Jump Host فوراً بالتنسيق مع مشغل غرفة التحكم (أولوية Safety & Availability) + 2) حفظ حزم الشبكة (PCAP) وأدلة الحادثة + 3) تفعيل بند SLA/الحوادث في عقد المورد وإبلاغ NCA/HCIS.", res: "✅ قرار بطولي وفق NCA OTCC-1:2022 و NIST SP 800-82r3! حميت استمرارية الكهرباء وأوقفت التهديد وحفظت حق الشركة التعاقدي!" }
        ]
      }
    ],

    // #U10 90-Day Energy/Electricity Internal Transfer Playbook + Scripts
    TRANSFER_SCRIPTS: [
      {
        id: "sc1", titleAr: "1) رسالة طلب جلسة الـ 15 دقيقة مع مدير GRC / الأمن السيبراني (عربي)",
        body: "السلام عليكم أستاذ [الاسم]،\nأنا [اسمك] من إدارة [إدارتك الحالية]، وخريج علوم حاسب قريباً (نهاية 2027). أعمل حالياً بشكل منهجي على بناء تخصصي في الأمن السيبراني والحوكمة لقطاع الطاقة (أستعد لشهادة CompTIA Security+ SY0-701 وأدرس ضوابط NCA ECC-2:2024 و CSCC و OTCC-1:2022 و NIST SP 800-82r3).\nيسعدني جداً لو تكرمت بـ 15 دقيقة من وقتك أتعرف فيها على أهم أولويات وأطر فريقكم حالياً في الشركة، حتى أوجّه دراستي ومشروع تخرجي التطبيقي لما يخدم الشركة مستقبلاً.\nشاكر ومقدّر وقتك."
      },
      {
        id: "sc2", titleAr: "2) رسالة المتابعة بعد الجلسة مع بورتفوليو IT/OT GRC (عربي)",
        body: "السلام عليكم أستاذ [الاسم]،\nشكراً جزيلاً على وقتك الثمين وتوجيهاتك في لقائنا الماضي.\nبناءً على حديثنا حول أهمية [NCA OTCC / ECC / ISO 27001]، قمت ببناء نموذج تطبيقي تدريبي (بيانات افتراضية) يشمل: تقييم فجوات (Gap Assessment) + سجل مخاطر IT/OT + خطة POA&M، كما بدأت بتصميم مشروع تخرجي في أتمتة الامتثال (Compliance-as-Code).\nأرفق لك نسخة مختصرة وأتشرف جداً بأي ملاحظة من خبرتك، وإذا كان هناك أي مجال أتطوع فيه بساعتين أسبوعياً كـ (Security Champion) من إدارتي لدعم الفريق في جمع الأدلة أو التوعية يسعدني ذلك جداً."
      },
      {
        id: "sc3", titleAr: "3) رسالة طلب الندب/التجربة الداخلية 3 أشهر (Internal Rotation / Secondment)",
        body: "السلام عليكم أستاذ [الاسم]،\nأبشرك بحمد الله اجتزت شهادة CompTIA Security+ (SY0-701) رسمياً، وأنهيت مشروعي التطبيقي في أتمتة حوكمة ومخاطر IT/OT لقطاع الطاقة.\nأتطلع بشغف للاستفادة من هذه المهارات في خدمة إدارتكم؛ فهل يمكن دراسة إتاحة فرصة «ندب داخلي / تجربة عملية لمدة 3 أشهر» (Internal Rotation) مع فريق GRC بالتنسيق مع إدارتي الحالية والموارد البشرية، أو الترشح لأول شاغر قادم في الفريق؟\nأرفق سيرتي الذاتية المحدثة وملف أعمالي التطبيقية، وتقبل خالص الشكر."
      },
      {
        id: "sc4", titleAr: "4) 15-Min Coffee Chat Email (English Executive Version)",
        body: "Dear [Manager Name],\n\nI am [Your Name] from [Current Department], completing my B.Sc. in Computer Science (Class of 2027). I am actively building my specialization in Energy-sector IT/OT Cybersecurity & GRC (CompTIA Security+ SY0-701, NCA ECC-2:2024, CSCC, OTCC-1:2022, and NIST SP 800-82r3).\n\nI would greatly appreciate 15 minutes of your time to learn about your team's current compliance priorities so I can align my CS graduation capstone (an automated IT/OT GRC compliance engine) and study roadmap to add real value to our organization.\n\nBest regards,\n[Your Name]"
      }
    ]
  },

  // Multi-Semester Degree Roadmap (Term 2 + Honors Bridge Terms 3-4)
  DEGREE_ROADMAP: [
    {
      term: 1, credits: 18, status: "active",
      titleAr: "الفصل الأول (النشط — 18 ساعة): التأسيس العالمي لـ Sec+ و GRC وهندسة الأمن",
      titleEn: "Semester 1 (Active — 18 Credits): Global Sec+, GRC & Security Engineering Core",
      items: [
        "SEC-301 (3h — 🇺🇸 CompTIA SY0-701 + UC Berkeley CS 161)",
        "GRC-302 (3h — 🇺🇸 NIST CSF 2.0 + SP 800-53r5 + RMF)",
        "GRC-303 (3h — 🇩🇪🇪🇺🇸🇦 BSI + ISO 27001 + GDPR + Saudi NCA ECC-2:2024)",
        "NET-304 (3h — 🇨🇭 ETH Zürich + Peterson & Davie Networks)",
        "CRY-305 (3h — 🇬🇧 Cambridge Ross Anderson SEv3 + Stanford Boneh)",
        "SYS-306 (3h — 🇺🇸 MIT 6.858 Systems Security + OSTEP)"
      ]
    },
    {
      term: 2, credits: 18, status: "next",
      titleAr: "الفصل الثاني (التخرج في الدبلوم العالي — 18 ساعة): التخصص المهني العالي والاستعداد الوظيفي",
      titleEn: "Semester 2 (Higher Diploma Graduation — 18 Credits): Job-Ready Specialization",
      items: [
        "CLD-311 (3h — 🇺🇸🇸🇦 Cloud Security & Cloud GRC: CSA CCM v4 + NCA CCC + AWS/Azure Well-Architected)",
        "SOC-312 (3h — 🇺🇸 SOC Operations, Threat Hunting & Incident Response: NIST SP 800-61r2 + MITRE ATT&CK)",
        "TPRM-313 (3h — 🇺🇸🇬🇧 Third-Party, Supply Chain & Vendor Risk: NIST SP 800-161 + SOC 2 Type II Audits)",
        "APP-314 (3h — 🇪🇺🇺🇸 Web & AppSec Engineering: OWASP WSTG v4.2 + PortSwigger Web Security Academy)",
        "AUD-315 (3h — 🇬🇧🇩🇪 IT Auditing & Assurance: ISACA CISA Core Domains + Evidence Sampling)",
        "CAP-316 (3h — 🇸🇦🌍 مشروع التخرج: تدقيق GRC حقيقي لشركة كاملة + اختبار محاكاة CompTIA SY0-701)"
      ]
    },
    {
      term: 3, credits: 18, status: "honors",
      titleAr: "الفصل الثالث والرابع (مسار البكالوريوس التطبيقي / مرتبة الشرف الاختياري — 36 ساعة إضافية)",
      titleEn: "Semesters 3 & 4 (Optional Applied B.Sc. Honors Bridge — +36 Credits)",
      items: [
        "GRC-401: قياس المخاطر الكمّي (FAIR Model) وإدارة أمن مجالس الإدارة (CISO Track)",
        "AI-402: حوكمة وأمن الذكاء الاصطناعي (NIST AI RMF + EU AI Act + SDAIA AI Ethics)",
        "OT-403: أمن الأنظمة الصناعية والبنى الحساسة (NIST SP 800-82 + NCA OTCC)",
        "FOR-404: التحقيق الجنائي الرقمي المتقدم وتحليل البرمجيات الخبيثة (NIST SP 800-86)",
        "ARC-405: معمارية الثقة الصفرية المؤسسية (NIST SP 800-207 Zero Trust)",
        "RES-406: بحث التخرج التطبيقي والتحضير لشهادات CGRC / CISM / ISO 27001 Lead Auditor"
      ]
    }
  ]
};
