/* Quinque Global University — Energy/Electricity Enterprise Software Stack (v29)
 * Tailored specifically for: VERINT, SAP, CISCO, IFS, FFMS, FIORI, C4C + Energy Cyber/GRC Tools
 */
window.QUINQUE_ENERGY_TOOLS = {
  YOUR_7_SYSTEMS: [
    {
      id: "sap",
      icon: "🏛️",
      name: "SAP (S/4HANA / ECC / IS-U)",
      roleAr: "القلب المالي والتشغيلي لشركة الطاقة (الفوترة IS-U، المالية، المشتريات، الموارد البشرية)",
      roleEn: "Core Enterprise ERP & Utilities Billing (IS-U, Finance, Procurement, HR)",
      classification: "NCA CSCC-1:2019 (Critical IT) + ECC-2:2024",
      risks: [
        "انتهاك فصل المهام (SAP SoD — Segregation of Duties): موظف يملك صلاحية إنشاء مورد + اعتماد صرف الفاتورة معاً!",
        "حسابات الصلاحية المطلقة (SAP_ALL / Firefighter EAM) بدون تذكرة موافقة أو مراجعة سجل الجلسة.",
        "نقل التغييرات البرمجية للإنتاج (SAP Transport / STMS) بدون موافقة Change Management.",
        "ثغرات واجهات الربط (RFC / SAP Gateway) مع الأنظمة الخارجية مثل C4C و IFS."
      ],
      controls: "NCA CSCC 2-2 • NCA ECC 2-2 & 2-12 • ISO 27001 A.5.3 (SoD) & A.8.32 • SY0-701 Domain 1.2 & 4.6",
      evidence: "تقرير مصفوفة فصل المهام (SAP GRC SoD) + سجلات استخدام Firefighter EAM + تذاكر نقل التعديلات STMS + مراجعة ربع سنوية للصلاحيات.",
      interviewLine: "«في تدقيق SAP بشركات الطاقة أركز على 3 نقاط حرجة: مصفوفة فصل المهام SoD في المشتريات والفوترة، ضبط حسابات الطوارئ Firefighter عبر موافقة مؤقتة ومراجعة السجل، وربط HR Offboarding بإلغاء حساب SAP تلقائياً!»"
    },
    {
      id: "fiori",
      icon: "📱",
      name: "SAP FIORI",
      roleAr: "واجهة الويب والجوال الحديثة لاعتماد المعاملات والموافقات ولوحات SAP",
      roleEn: "Modern Web & Mobile Launchpad UI for SAP Approvals & Workflows",
      classification: "NCA CSCC + ECC (Web/API Layer) + OWASP",
      risks: [
        "منح كتالوجات ومجموعات (Fiori Catalogs/Spaces) أوسع من حاجة الموظف مما يكشف تطبيقات مالية حساسة.",
        "الدخول من خارج الشبكة أو الجوال بدون SSO/SAML 2.0 + MFA مقاوم للتصيد.",
        "ثغرات الويب والواجهات (OData API Exposure، CSRF، Clickjacking، جلسات غير منتهية Session Timeout).",
        "عدم حماية بوابة SAP Web Dispatcher بجدار تطبيقات WAF و TLS 1.3."
      ],
      controls: "NCA ECC 2-2 & 2-7 (Web Security) • NIST SP 800-53 AC-6 & SC-8 • OWASP ASVS • SY0-701 Domain 2.4 & 4.6",
      evidence: "إعدادات SSO/MFA على بوابة Fiori + تقرير فحص ثغرات تطبيقات الويب (WAF/DAST) + مراجعة أدوار Fiori Roles (Least Privilege).",
      interviewLine: "«SAP Fiori يرفع الإنتاجية لكنه ينقل SAP لطبقة الويب و OData APIs؛ لذلك أتحقق كـ GRC من تطبيق WAF و TLS 1.3 و SAML+MFA ومراجعة صلاحيات الـ Fiori Tiles بدقة!»"
    },
    {
      id: "c4c",
      icon: "☁️",
      name: "SAP C4C (Cloud for Customer)",
      roleAr: "منصة CRM السحابية لخدمة ملايين المشتركين (الشكاوى، الحسابات، بيانات الهوية)",
      roleEn: "Cloud CRM Managing Millions of Subscribers' PII, Cases & Service Accounts",
      classification: "NCA CCC (Cloud) + SDAIA PDPL (PII) + ECC 4-2",
      risks: [
        "مخالفة توطين البيانات السحابية (Data Residency داخل المملكة وفق NCA CCC و PDPL)!",
        "تصدير جماعي (Bulk Export) لبيانات ملايين المشتركين (الهوية الوطنية، الجوال، العنوان) بدون DLP أو تنبيه SIEM.",
        "مفاتيح/شهادات تكامل API (OAuth/mTLS) منتهية أو مكشوفة في الربط بين C4C و SAP IS-U.",
        "صلاحيات موظفي مراكز الاتصال على عرض بيانات عملاء خارج نطاق تذكرة الخدمة المفتوحة."
      ],
      controls: "NCA CCC-2:2024 • SDAIA PDPL (72h Breach & Minimization) • NCA ECC 4-2 • ISO 27001 A.5.23 • SY0-701 Domain 3.1 & 3.3",
      evidence: "شهادة استضافة البيانات داخل السعودية (NCA CCC) + سياسة منع التصدير الجماعي (DLP) + تقييم المخاطر السحابية + سجل تدقيق وصول الوكلاء لبيانات PII.",
      interviewLine: "«لأن SAP C4C نظام سحابي يحمل بيانات ملايين المشتركين، أُخضعه لثلاثية صارمة: ضوابط السحابة NCA CCC (توطين البيانات)، ونظام PDPL (إخفاء البيانات ومنع التصدير الجماعي)، وتأمين ربطه مع SAP IS-U بـ mTLS/OAuth!»"
    },
    {
      id: "verint",
      icon: "🎙️",
      name: "VERINT (Contact Center & Call Recording)",
      roleAr: "نظام تسجيل المكالمات والشاشات وإدارة الجودة في مركز اتصال خدمة المشتركين",
      roleEn: "Enterprise Voice/Screen Call Recording & Workforce Engagement",
      classification: "SDAIA PDPL (High PII) + NCA ECC + PCI-DSS",
      risks: [
        "تسجيل بيانات حساسة صوتياً (رقم الهوية، بيانات الفواتير، أو بطاقات الدفع) بدون إيقاف مؤقت (Pause/Resume) أو إخفاء!",
        "تخزين تسجيلات المكالمات بدون تشفير AES-256 (At Rest) أو الاحتفاظ بها للأبد بالمخالفة لسياسة الاحتفاظ في PDPL.",
        "وصول غير مقيد لمشرفين أو موظفين للاستماع وتحميل مكالمات العملاء دون تسجيل تدقيقي (Audit Trail).",
        "عدم ربط خوادم Verint بـ SIEM لكشف التحميل الجماعي غير المصرح للمكالمات."
      ],
      controls: "SDAIA PDPL (Retention & Access) • NCA ECC 2-8 (Cryptography) & 2-12 (SIEM) • PCI-DSS Req 3 • SY0-701 Domain 3.3",
      evidence: "إثبات تشفير أرشيف التسجيلات + سياسة الحذف الآلي بعد مدة الاحتفاظ النظامية + سجل تدقيق من استمع/حمّل التسجيلات + تفعيل إيقاف التسجيل عند الدفع.",
      interviewLine: "«Verint قنبلة خصوصية إذا لم يُحكم! أتحقق كـ GRC من تشفير التسجيلات بـ AES-256، وتطبيق مدة الحذف التلقائي وفق PDPL، وتدقيق كل عملية استماع أو تحميل، وتفعيل Pause/Resume عند ذكر بيانات الدفع!»"
    },
    {
      id: "cisco",
      icon: "🌐",
      name: "CISCO (Network, Firewalls, ISE NAC, Telephony & IE)",
      roleAr: "العمود الفقري للشبكات، الجدران النارية، التحكم بالدخول (ISE)، الهواتف، وسويتشات المحطات (Cisco IE)",
      roleEn: "Enterprise & Industrial Networking, Firepower NGFW, Cisco ISE (802.1X NAC) & UCCX",
      classification: "NCA ECC 2-5 + NCA OTCC 2-4 + HCIS",
      risks: [
        "غياب تفعيل Cisco ISE (802.1X NAC) مما يسمح لأي جهاز غريب بالاتصال بمنفذ شبكة داخل المقر أو المحطة!",
        "بقاء بروتوكولات غير مشفرة (Telnet / HTTP / SNMPv2c) أو كلمات مرور محلية بدل TACACS+ / RADIUS مع MFA.",
        "قواعد جدار ناري (ACL) مفتوحة بـ ANY-ANY أو عبور مباشر من شبكة المكاتب إلى سويتشات Cisco IE الصناعية بدون DMZ 3.5!",
        "تأخر ترقيع ثغرات نظام Cisco IOS / IOS-XE / ASA الحرجة (CISA KEV)."
      ],
      controls: "NCA ECC 2-5 & 2-10 • NCA OTCC 2-4 (IT/OT Segmentation) • HCIS SEC-02 • NIST SP 800-82r3 • SY0-701 Domain 3.2 & 4.5",
      evidence: "تقارير Cisco ISE للتحقق من تفعيل 802.1X + مراجعة قواعد الجدار الناري نصف سنوياً + إثبات إرسال Syslog إلى SIEM + سجل ترقيع ثغرات IOS-XE.",
      interviewLine: "«في بيئة Cisco بقطاع الكهرباء أراجع 4 ركائز: تفعيل 802.1X عبر Cisco ISE لمنع الأجهزة الدخيلة، فرض TACACS+ مع MFA لإدارة الأجهزة، مراجعة قواعد العزل مع سويتشات Cisco IE عند DMZ 3.5، ومتابعة ثغرات IOS-XE الحرجة!»"
    },
    {
      id: "ifs",
      icon: "🏭",
      name: "IFS (Enterprise Asset Management — EAM)",
      roleAr: "إدارة أصول شبكة الكهرباء والمحطات والمحولات وأوامر الصيانة المجدولة والمقاولين",
      roleEn: "Enterprise Asset Management (Substations, Transformers, Grid Maintenance & Contractors)",
      classification: "NCA CSCC + OTCC Bridge + HCIS (CNI Assets)",
      risks: [
        "تسرب خرائط ومواقع وجداول صيانة أصول البنية التحتية الحساسة (محطات التوليد والتحويل — تصنيف سري/مقيد CNI)!",
        "حسابات مقاولي الصيانة الخارجيين ما زالت فعالة في IFS بعد انتهاء العقد أو أمر العمل.",
        "عدم ربط نافذة الصيانة المجدولة في IFS بسياسة ترقيع أنظمة OT/SCADA (ضابط OTCC 2-9).",
        "تعديل بيانات أصول حرجة أو قطع غيار أو اعتماد أوامر عمل بدون فصل مهام (SoD) وسجل تدقيق."
      ],
      controls: "NCA CSCC + OTCC 2-1 & 2-9 • HCIS (CNI Asset Protection) • NIST SP 800-82r3 • ISO 27001 A.5.9",
      evidence: "سياسة تصنيف بيانات أصول الشبكة في IFS + مراجعة دورية لحسابات المقاولين + ربط تذاكر صيانة IFS بجدول ترقيع OTCC + سجل تدقيق التعديلات.",
      interviewLine: "«IFS هو الجسر الذهبي بين IT و OT في شركة الكهرباء! فهو يحفظ بيانات المحطات وأوامر الصيانة — لذا أضبط تصنيف بياناته وفق HCIS/CSCC، وأقيّد صلاحيات المقاولين بمدة العقد، وأربط نوافذ صيانته بخطة ترقيع OTCC!»"
    },
    {
      id: "ffms",
      icon: "🚐",
      name: "FFMS (Field Force Management System)",
      roleAr: "نظام جدولة وتوجيه الفنيين الميدانيين بالأجهزة اللوحية/الجوالة للمحطات والعدادات والأعطال",
      roleEn: "Mobile Field Technician Dispatch, Smart Meter & Outage Operations",
      classification: "NCA ECC 2-4 (Mobile/Endpoint) + PDPL + OTCC Field",
      risks: [
        "ضياع أو سرقة جهاز لوحي (Tablet) لفني ميداني بدون تشفير كامل وإدارة MDM/UEM ومسح عن بُعد (Remote Wipe)!",
        "تخزين مؤقت غير مشفر (Local Caching) لبيانات المشتركين (PDPL) أو مخططات المحطات على جهاز الفني.",
        "اتصال تطبيق FFMS عبر شبكات الجوال 4G/5G بدون TLS 1.3 + Certificate Pinning أو VPN آمن.",
        "استخدام حساب مشترك بين فنيي الورديات (Shared Accounts) مما يدمر المساءلة (Non-repudiation)!"
      ],
      controls: "NCA ECC 2-4 & 2-2 • SDAIA PDPL • NCA OTCC (Field Devices) • SY0-701 Domain 4.1 & 4.6",
      evidence: "سياسة MDM/UEM (إجبار التشفير + القفل + المسح عن بُعد) + اختبار اختراق تطبيق الجوال (OWASP MASVS) + إثبات منع الحسابات المشتركة بين الفنيين.",
      interviewLine: "«تطبيق FFMS يعمل في الميدان خارج أسوار الشركة، لذا أطبّق عليه ضوابط الأجهزة المحمولة (MDM + Remote Wipe + تشفير كامل)، ومنع تخزين بيانات المشتركين محلياً وفق PDPL، وحساب فردي لكل فني مع MFA!»"
    },
    {
      id: "uds",
      icon: "📡",
      name: "UDS (Unified Dispatch & Operational Data System)",
      roleAr: "النظام الموحّد للربط والتوجيه التشغيلي للأعطال والبيانات بين مركز التحكم و C4C و FFMS و IFS",
      roleEn: "Unified Utility Dispatch, Outage & Operational Data Services Hub",
      classification: "NCA CSCC-1:2019 + OTCC Bridge + HCIS (High Availability)",
      risks: [
        "تعطل توافر نظام UDS أو التلاعب ببيانات الأعطال والأولويات (Integrity / Availability) يبطئ استجابة فرق الطوارئ لانقطاعات الكهرباء!",
        "واجهات التكامل (APIs / Message Queues) بين UDS و C4C / FFMS / IFS / SCADA بدون مصادقة متبادلة (mTLS) أو Rate Limiting.",
        "صلاحيات مشغّلين واسعة لإغلاق البلاغات أو تعديل بيانات المحطات بدون فصل مهام أو سجل تدقيق غير قابل للتعديل (Audit Trail).",
        "تسرب بيانات مواقع الأعطال والمحطات الحرجة (CNI) أو أرقام المشتركين المبلّغين (SDAIA PDPL)."
      ],
      controls: "NCA CSCC 2-2 & 3-1 • NCA OTCC (IT/OT Data Exchange) • HCIS • SDAIA PDPL • NIST SP 800-53 SC-8 & AU-9 • SY0-701 Domain 3.4",
      evidence: "إثبات مبدأ التوافر العالي (HA / RPO-RTO) لنظام UDS + شهادات mTLS/OAuth لواجهات التكامل + سجل تدقيق تعديلات البلاغات + تصنيف بيانات الأعطال الحساسة.",
      interviewLine: "«نظام UDS هو العصب التشغيلي الذي يربط البلاغ (C4C/Verint) بالميدان (FFMS) والأصول (IFS)؛ لذا أضعه تحت ضوابط الأنظمة الحساسة NCA CSCC مع فرض التوافر العالي (HA) وتأمين واجهات API بـ mTLS وتسجيل كل تعديل في SIEM!»"
    }
  ],

  SECURITY_TOOLS_6: [
    { id: "t_grc", catAr: "منصات الـ GRC والخصوصية", tools: "RSA Archer • ServiceNow GRC/IRM • OneTrust • Power BI", freePath: "ServiceNow PDI (مجاني رسمياً) + CISO Assistant (مفتوح المصدر مع NCA ECC!)", url: "https://developer.servicenow.com/", maps: "NCA ECC 1-5 • PDPL • ISO 27001" },
    { id: "t_ot", catAr: "مراقبة أمن المحطات (OT/SCADA)", tools: "Nozomi Networks • Claroty CTD • Dragos • Tenable OT", freePath: "Wireshark (Modbus/DNP3/IEC-104) + محاكي OpenPLC + دورات CISA ICS المجانية", url: "https://www.cisa.gov/resources-tools/programs/ics-training-available-through-cisa", maps: "NCA OTCC 2-9 / 2-10 • HCIS • NIST 800-82r3" },
    { id: "t_siem", catAr: "مراقبة السجلات (SIEM / SOC)", tools: "Splunk Enterprise Security • Microsoft Sentinel • IBM QRadar", freePath: "Splunk Free (لغة SPL) + Microsoft Sentinel KQL + Wazuh المفتوح المصدر", url: "https://www.splunk.com/en_us/training/free-courses/overview.html", maps: "NCA ECC 2-12 • SY0-701 Domain 4.4" },
    { id: "t_pam", catAr: "الصلاحيات المميزة والهوية (PAM/IAM)", tools: "CyberArk PAM • Microsoft Entra ID • SailPoint IdentityIQ", freePath: "تدريب معمارية CyberArk Jump Host / Session Recording + مراجعة صلاحيات SAP/AD", url: "https://learn.microsoft.com/en-us/entra/", maps: "NCA ECC 2-2 • OTCC 2-11 (OEM Access)" },
    { id: "t_vuln", catAr: "إدارة الثغرات والجدران النارية", tools: "Tenable Nessus / Tenable.sc • Qualys VMDR • Palo Alto • FortiGate", freePath: "Nessus Essentials (مجانية لـ 16 جهاز بمعملك الخاص) + تقييم CVSS & POA&M", url: "https://www.tenable.com/products/nessus/nessus-essentials", maps: "NCA ECC 2-10 • OTCC 2-4" },
    { id: "t_scada", catAr: "أنظمة المحطات والبيانات التشغيلية (SCADA / Historian)", tools: "AVEVA PI Historian • Siemens (Spectrum/WinCC) • GE Vernova • ABB SCADA", freePath: "فهم دور AVEVA PI Historian في DMZ 3.5 (سحب قراءات المحطة نحو IT بأمان دون تعريض الـ PLC) + معمل OpenPLC/Modbus", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf", maps: "NCA OTCC 2-4 • HCIS • IEC 62443" },
    { id: "t_auto", catAr: "أتمتة GRC والبرمجة (سلاح خريج CS!)", tools: "Python • Power BI • CISO Assistant • GitHub Actions (Compliance-as-Code)", freePath: "مشروع تخرجك 2027: أتمتة تقييم NCA ECC/OTCC وسجل المخاطر بـ Python + Dashboard!", url: "https://github.com/intuitem/ciso-assistant-community", maps: "GRC Engineer — أندر فئة وأعلى راتب!" }
  ],

  // Live Simulator 1: SAP SoD + FIORI + C4C + IFS Access Review Audit
  ACCESS_AUDIT_ROWS: [
    { id: "r1", sys: "SAP + FIORI", user: "م. خالد (مشتريات)", perms: "ME21N (Create PO) + FK01 (Create Vendor) + F110 (Approve Payment) via Fiori", violation: true, why: "🔴 مخالفة فصل مهام جسيمة (SAP SoD — ISO A.5.3 / NCA CSCC)! لا يجوز لنفس الشخص إنشاء مورد واعتماد الدفع له!" },
    { id: "r2", sys: "SAP C4C", user: "سارة (مركز الاتصال)", perms: "Bulk Export 150,000 Customer Records (National ID + Mobile) to CSV", violation: true, why: "🔴 مخالفة خطيرة لـ SDAIA PDPL و NCA CCC! موظف مركز الاتصال يطّلع على تذكرة واحدة فقط ويُمنع التصدير الجماعي بـ DLP!" },
    { id: "r3", sys: "IFS (EAM)", user: "مقاول خارجي (عقد منتهي منذ 25 يوماً)", perms: "Read/Download Substation Transformer Blueprints & Maintenance Schedule", violation: true, why: "🔴 مخالفة NCA OTCC / HCIS / ECC 2-2! حساب مقاول منتهي العقد يطّلع على مخططات أصول بنية تحتية حساسة!" },
    { id: "r4", sys: "FFMS + CISCO ISE", user: "فني ميداني #412", perms: "MDM-Enrolled Tablet + Individual MFA Account + Assigned Work Order Only", violation: false, why: "✅ سليم 100%! صلاحيات بالحد الأدنى (Least Privilege) + جهاز مُدار بـ MDM + حساب فردي مع MFA!" },
    { id: "r5", sys: "UDS (Dispatch API)", user: "Service Account: svc_uds_sync", perms: "Static API Key (Never Rotated 3 Years) + Plain HTTP Webhook to External Report Server", violation: true, why: "🔴 مخالفة NCA CSCC & ECC 2-8! مفتاح خدمة دائم لم يُدوّر منذ 3 سنوات واتصال غير مشفر لبيانات أعطال ومشتركين — الحل: mTLS + تدوير المفاتيح في Vault (CyberArk)!" }
  ],

  // Live Simulator 2: Splunk SPL / Sentinel KQL Threat Detection on VERINT / CISCO / FFMS
  SIEM_SCENARIOS: [
    {
      id: "sq1",
      titleAr: "🎙️ تنبيه VERINT: تحميل جماعي لتسجيلات مكالمات العملاء الساعة 03:12 فجراً!",
      context: "رصد SIEM سحب 420 ملف تسجيل صوتي من خادم Verint خلال 4 دقائق عبر حساب مشرف!",
      queries: [
        { k: "ok", code: 'index=verint action="export_audio" | stats count by user, src_ip | where count > 20', result: "✅ تم الكشف بنجاح! [ALERT] user=sup_904 src_ip=10.14.8.22 exported=420_calls → الإجراء: تجميد الحساب + مراجعة DLP + تفعيل تقييم PDPL (ساعة الـ 72)!" },
        { k: "bad", code: 'index=dns query="google.com" | head 5', result: "❌ استعلام غير مرتبط! ابحث داخل index=verint عن action=export_audio وحدد عتبة التحميل الجماعي." }
      ]
    },
    {
      id: "sq2",
      titleAr: "🌐 تنبيه CISCO ISE: جهاز لابتوب مجهول وُصل بمنفذ شبكة داخل محطة تحويل!",
      context: "سويتش Cisco IE داخل محطة التحويل أرسل سجل فشل مصادقة 802.1X لجهاز غير مسجل!",
      queries: [
        { k: "ok", code: 'index=cisco_ise event="802.1X_AUTH_FAIL" | table _time, switch_ip, port, mac_addr', result: "✅ تم الكشف بنجاح! [CISCO ISE BLOCKED] switch=192.168.50.4 port=Gi1/0/8 mac=AA:BB:CC:11:22:33 → المنفذ معزول تلقائياً وإبلاغ أمن المحطة (HCIS / NCA OTCC 2-4)!" },
        { k: "bad", code: 'index=sap status="200" | stats count', result: "❌ هذا سجل SAP! المطلوب البحث في index=cisco_ise عن فشل 802.1X." }
      ]
    },
    {
      id: "sq3",
      titleAr: "🚐 تنبيه FFMS: تسجيل دخول جهاز فني ميداني مفقود من موقعين متباعدين (Impossible Travel)!",
      context: "حساب فني على تطبيق FFMS سجل دخولاً من الرياض ثم بعد 8 دقائق من IP خارج المملكة!",
      queries: [
        { k: "ok", code: 'SigninLogs | where AppDisplayName == "FFMS-Mobile" | summarize locs=dcount(Location) by UserPrincipalName | where locs > 1', result: "✅ تم الكشف عبر KQL! [CRITICAL] User=tech_219 Locations=[Riyadh, External] → الإجراء الفوري: سحب الجلسات (Revoke Tokens) + أمر Remote Wipe عبر MDM!" },
        { k: "bad", code: 'Heartbeat | take 10', result: "❌ استعلام Heartbeat لا يكشف Impossible Travel! استخدم SigninLogs على تطبيق FFMS-Mobile." }
      ]
    },
    {
      id: "sq4",
      titleAr: "⚡ تنبيه Claroty / Nozomi OT Passive: أمر كتابة Modbus 502 غير مصرح نحو PLC المحطة!",
      context: "رصد جهاز Nozomi/Claroty السلبي حزمة Modbus Write Single Coil (FC=05) قادمة من خادم AVEVA PI Historian نحو PLC خارج نافذة الصيانة في IFS!",
      queries: [
        { k: "ok", code: 'ot_sensor=claroty proto="modbus" func_code IN (5,6,15,16) src_zone="DMZ_3.5" | table _time, src_ip, dst_plc, func_code', result: "✅ كشف OT دقيق 100%! [OTCC 2-10 ALERT] AVEVA PI Historian مسموح له بالقراءة فقط (Read-Only / Data Diode) لا الكتابة على الـ PLC! يتم عزل الجلسة بالتنسيق مع مشغل المحطة وتفعيل حادثة OTCC/HCIS!" },
        { k: "bad", code: 'nmap -sS -p- 192.168.100.0/24', result: "🔴 كارثة! ممنوع تماماً تشغيل Nmap Active Scan على شبكة PLC/SCADA — استخدم استعلام Claroty/Nozomi السلبي!" }
      ]
    }
  ]
};
