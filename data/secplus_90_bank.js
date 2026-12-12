/* ============================================================================
 * MADAR COMPTIA SECURITY+ SY0-701 OFFICIAL 90-QUESTION + 4 PBQ BANK (v53)
 * Accurate Official Domain Weighting:
 *   Domain 1.0 General Security Concepts         (12 Qs)
 *   Domain 2.0 Threats, Vulnerabilities & Mitig. (20 Qs)
 *   Domain 3.0 Security Architecture             (18 Qs)
 *   Domain 4.0 Security Operations               (24 Qs)
 *   Domain 5.0 Security Program Management & GRC (16 Qs)
 *   + 4 Interactive PBQ Scenarios (Firewall ACL, Log Triage, SAP SoD, Network Zones)
 * ============================================================================ */
(function () {
  "use strict";

  const Q90 = [
    // ==================== DOMAIN 1.0: GENERAL SECURITY CONCEPTS (12 Qs) ====================
    { d: "1.0 General", q: "في بيئة محطات الكهرباء (OT / SCADA)، ما الترتيب الصحيح لأولويات مثلث CIA؟", opts: ["Confidentiality ← Integrity ← Availability", "Availability ← Integrity ← Confidentiality", "Integrity ← Confidentiality ← Availability", "Non-repudiation ← Confidentiality ← Availability"], ans: 1, exp: "في البنية التحتية الحرجة (OT)، استمرارية الخدمة (Availability) وسلامة القراءات (Integrity) تتقدم على السرية." },
    { d: "1.0 General", q: "تركيب كاميرات مراقبة ولافتات تحذير حول محطة تحويل كهربائية يُصنّف كضوابط:", opts: ["رادعة وكشفية (Deterrent & Detective)", "تصحيحية فقط", "تشفيرية فقط", "إدارية فقط"], ans: 0, exp: "اللافتات رادعة (Deterrent) والكاميرات كشفية (Detective)." },
    { d: "1.0 General", q: "أي آلية تضمن عدم قدرة المُرسِل لاحقاً على إنكار توقيعه على معاملة مالية في SAP؟", opts: ["Non-repudiation (عبر التوقيع الرقمي بالمفتاح الخاص)", "Hashing فقط بدون مفتاح", "RAID-5", "NAT"], ans: 0, exp: "التوقيع الرقمي باستخدام المفتاح الخاص للمرسل يحقق عدم الإنكار (Non-repudiation)." },
    { d: "1.0 General", q: "ما دور Hardware Security Module (HSM) في بيئة الطاقة؟", opts: ["توليد وتخزين مفاتيح التشفير بأمان فيزيائي مقاوم للعبث (FIPS 140-3)", "زيادة سرعة Wi-Fi", "ضغط ملفات PDF", "بديل عن DNS"], ans: 0, exp: "الـ HSM عتاد مخصص لتوليد وحماية مفاتيح PKI والشهادات الرقمية." },
    { d: "1.0 General", q: "ما الفرق الجوهري بين التشفير المتماثل (AES-256) وغير المتماثل (RSA/ECC)؟", opts: ["المتماثل يستخدم مفتاحاً واحداً وسريع للبيانات الضخمة، وغير المتماثل يستخدم مفتاحين (عام/خاص)", "المتماثل أبطأ دائماً", "غير المتماثل لا يدعم التوقيع الرقمي", "كلاهما بدون مفاتيح"], ans: 0, exp: "AES-256 متماثل وسريع لتشفير البيانات؛ RSA/ECC غير متماثل لتبادل المفاتيح والتوقيع." },
    { d: "1.0 General", q: "عند فقدان ضابط أساسي (مثل تعذر تحديث جهاز OT قديم)، فإن عزل الجهاز بجدار ناري مخصص يُسمّى:", opts: ["Compensating Control (ضابط تعويضي)", "Deterrent Control", "Physical Control", "Governance Charter"], ans: 0, exp: "الضابط التعويضي يغطي المخاطر عندما يستحيل تطبيق الضابط الأصلي." },
    { d: "1.0 General", q: "في نموذج Zero Trust، أي مكوّن يتخذ قرار السماح أو المنع بناءً على الهوية وحالة الجهاز؟", opts: ["Policy Engine / Policy Decision Point (PDP)", "Switch STP", "DHCP Server", "ARP Cache"], ans: 0, exp: "محرك السياسات في Control Plane يقيّم كل طلب ديناميكياً." },
    { d: "1.0 General", q: "ما وظيفة شريحة TPM 2.0 المدمجة في اللوحة الأم لأجهزة المهندسين؟", opts: ["تخزين مفاتيح تشفير القرص (BitLocker/FileVault) والتحقق من Measured Boot", "تبريد المعالج", "تسريع كرت الشاشة", "ربط البلوتوث"], ans: 0, exp: "TPM شريحة أمان عتادية تحفظ المفاتيح وتضمن سلامة الإقلاع." },
    { d: "1.0 General", q: "بروتوكول OCSP Stapling يُستخدم في البنية التحتية للمفاتيح العامة (PKI) لـ:", opts: ["تحقق الخادم وإرفاق حالة صلاحية الشهادة للعميل بسرعة وخصوصية", "إنشاء كلمات مرور عشوائية", "فصل الشبكات اللاسلكية", "نسخ قواعد البيانات"], ans: 0, exp: "OCSP Stapling يسرّع التحقق من عدم إلغاء الشهادة دون تسريب تصفح العميل." },
    { d: "1.0 General", q: "تطبيق استعادة خادم من نسخة احتياطية نظيفة بعد هجوم فدية يُصنّف كضابط:", opts: ["Corrective Control (ضابط تصحيحي)", "Preventive Control", "Deterrent Control", "Directive Control"], ans: 0, exp: "الضابط التصحيحي يعيد النظام للعمل الطبيعي بعد وقوع الحادث." },
    { d: "1.0 General", q: "ما ميزة استخدام Salt عشوائي قبل تجزئة (Hashing) كلمات المرور؟", opts: ["إفشال هجمات جداول قوس قزح (Rainbow Tables) وضمان اختلاف الهاش لكلمات المرور المتشابهة", "تسهيل فك التشفير العكسي", "تقليل طول كلمة المرور", "إلغاء الحاجة للـ MFA"], ans: 0, exp: "الـ Salt يمنع تطابق الهاش لنفس كلمة المرور ويُبطل Rainbow Tables." },
    { d: "1.0 General", q: "مصطلح Gap Analysis في إدارة التغيير والأمن يعني:", opts: ["مقارنة الوضع الأمني الحالي بالمعيار المستهدف (مثل NCA ECC) لتحديد الفجوات", "فحص المسافة الفيزيائية بين الخوادم", "قياس سرعة الإنترنت", "حذف الحسابات القديمة فقط"], ans: 0, exp: "تحليل الفجوات يحدد ما ينقص المنظمة للامتثال الكامل للمعيار المطلوب." },

    // ==================== DOMAIN 2.0: THREATS, VULNERABILITIES & MITIGATIONS (20 Qs) ====================
    { d: "2.0 Threats", q: "تنفيذ أوامر نظام التشغيل عبر حقل إدخال غير مفحوص في واجهة ويب يُسمى:", opts: ["Command Injection", "ARP Poisoning", "Evil Twin", "Bluesnarfing"], ans: 0, exp: "Command Injection يحدث عند تمرير مدخلات المستخدم مباشرة لمفسّر الأوامر." },
    { d: "2.0 Threats", q: "بريد إلكتروني موجّه بدقة لرئيس مالي ينتحل شخصية الرئيس التنفيذي لطلب تحويل عاجل:", opts: ["Whaling / BEC", "Smurf Attack", "Watering Hole", "DNS Amplification"], ans: 0, exp: "استهداف التنفيذيين الكبار وانتحال الهوية يُسمى Whaling / Business Email Compromise." },
    { d: "2.0 Threats", q: "المهاجم يخترق موقعاً إخبارياً يزوره مهندسو قطاع الطاقة باستمرار لزرع برمجية خبيثة:", opts: ["Watering Hole Attack", "Typosquatting", "Vishing", "Tailgating"], ans: 0, exp: "هجوم حفرة الماء يستهدف المواقع المفضلة لفئة مستهدفة." },
    { d: "2.0 Threats", q: "إرسال 20 إشعار مصادقة ثنائية متتالي للموظف الساعة 2 فجراً حتى يضغط موافق من الإرهاق:", opts: ["MFA Fatigue / Push Bombing", "Pass-the-Hash", "Replay Attack", "Downgrade Attack"], ans: 0, exp: "إغراق إشعارات MFA يُعالج عبر Number Matching أو FIDO2." },
    { d: "2.0 Threats", q: "استغلال ثغرة لم يُصدر لها المورّد تحديثاً بعد ولم تُعرف علناً يُسمى:", opts: ["Zero-Day Vulnerability", "Legacy EOL", "Default Credential", "Race Condition"], ans: 0, exp: "ثغرة اليوم الصفر لا يملك المورّد تصحيحاً لها لحظة اكتشافها." },
    { d: "2.0 Threats", q: "هجوم يُجبر متصفح مستخدم مسجّل الدخول على تنفيذ تحويل بنكي دون علمه عبر رابط خبيث:", opts: ["CSRF (Cross-Site Request Forgery)", "SQL Injection", "Buffer Overflow", "DHCP Starvation"], ans: 0, exp: "CSRF يستغل جلسة المستخدم الموثّقة لتنفيذ طلب غير مقصود ويُمنع بـ Anti-CSRF Tokens." },
    { d: "2.0 Threats", q: "حقن كود JavaScript خبيث يُحفظ في قاعدة بيانات منتدى ويُنفَّذ في متصفح كل زائر:", opts: ["Stored (Persistent) XSS", "Reflected XSS", "Directory Traversal", "LDAP Injection"], ans: 0, exp: "Stored XSS يُخزّن على الخادم ويصيب كل من يعرض الصفحة." },
    { d: "2.0 Threats", q: "استخدام نفس كلمة المرور المسربة من موقع خارجي لمحاولة الدخول لحسابات العمل:", opts: ["Credential Stuffing", "Brute Force", "Birthday Attack", "MAC Flooding"], ans: 0, exp: "حشو بيانات الاعتماد يجرب أزواج بريد/كلمة مرور مسربة من اختراقات أخرى." },
    { d: "2.0 Threats", q: "تجربة كلمة مرور شائعة واحدة (مثل Riyadh2026!) على 5000 حساب لتجنب قفل الحسابات:", opts: ["Password Spraying", "Dictionary Attack على حساب واحد", "Rainbow Table", "Session Hijacking"], ans: 0, exp: "رش كلمات المرور يتفادى سياسة Account Lockout بتجربة كلمة واحدة على حسابات كثيرة." },
    { d: "2.0 Threats", q: "تهديد تقوده دولة بموارد ضخمة وتمويل مستمر لاستهداف البنية التحتية للطاقة:", opts: ["Nation-State / APT (Advanced Persistent Threat)", "Script Kiddie", "Hacktivist", "Shadow IT"], ans: 0, exp: "الجهات المدعومة من دول تتميز بالتخفي طويل الأمد واستهداف البنية الحرجة." },
    { d: "2.0 Threats", q: "بث حزم ARP مزيفة لتوجيه حركة مرور الشبكة المحلية عبر جهاز المهاجم:", opts: ["ARP Poisoning / On-Path (MITM)", "SYN Flood", "BGP Hijacking", "VLAN Hopping"], ans: 0, exp: "تسميم ARP يربط عنوان MAC المهاجم بعنوان IP البوابة للتنصت." },
    { d: "2.0 Threats", q: "إغراق خادم الويب بطلبات TCP SYN دون إكمال المصافحة الثلاثية (ACK):", opts: ["SYN Flood (DoS/DDoS)", "ICMP Redirect", "DNS Tunneling", "Smishing"], ans: 0, exp: "SYN Flood يستهلك جدول الاتصالات نصف المفتوحة ويُعالج بـ SYN Cookies." },
    { d: "2.0 Threats", q: "محاولة الوصول لملف /etc/passwd عبر إدخال ../../../../etc/passwd في رابط الموقع:", opts: ["Directory / Path Traversal", "XML Injection", "Integer Overflow", "Clickjacking"], ans: 0, exp: "اجتياز المسار يستغل عدم تطهير مسارات الملفات." },
    { d: "2.0 Threats", q: "استبدال مكتبة برمجية رسمية بحزمة خبيثة داخل تحديث رسمي لمورّد موثوق (مثل SolarWinds):", opts: ["Supply Chain Attack", "Bluejacking", "Typo-squatting", "Dumpster Diving"], ans: 0, exp: "هجوم سلسلة الإمداد يستغل الثقة في تحديثات المورّد." },
    { d: "2.0 Threats", q: "إنشاء نقطة Wi-Fi وهمية بنفس اسم شبكة الشركة (SSID) لسرقة بيانات الموظفين:", opts: ["Evil Twin", "Jamming", "War Chalking", "Near-Field Replay"], ans: 0, exp: "التوأم الشرير ينتحل SSID الشرعي لاصطياد الأجهزة." },
    { d: "2.0 Threats", q: "برمجية خبيثة تبقى خاملة وتُفعّل فقط عند تاريخ محدد أو عند فصل موظف من النظام:", opts: ["Logic Bomb", "Worm", "Adware", "Spyware"], ans: 0, exp: "القنبلة المنطقية ترتبط بشرط زمني أو حدث محدد لتفعيل الضرر." },
    { d: "2.0 Threats", q: "استخدام المهاجم أدوات نظام التشغيل الأصلية (مثل PowerShell و WMI) دون تنزيل ملفات خبيثة:", opts: ["Living off the Land / Fileless Malware", "Boot Sector Virus", "Macro Virus", "Ransomware Encryptor"], ans: 0, exp: "الهجوم بلا ملفات يستغل الأدوات المدمجة لتجاوز مضادات الفيروسات التقليدية." },
    { d: "2.0 Threats", q: "ما الإجراء البرمجي الأقوى لمنع ثغرة SQL Injection بشكل جذري؟", opts: ["Parameterized Queries / Prepared Statements", "إخفاء رسائل الخطأ فقط", "تغيير منفذ قاعدة البيانات", "تشغيل الموقع على HTTP"], ans: 0, exp: "الاستعلامات المعلمية تفصل تماماً بين كود SQL وبين بيانات المستخدم." },
    { d: "2.0 Threats", q: "تجاوز سعة الذاكرة المخصصة لمتغير مما يسمح بحقن وتنفيذ كود عشوائي في الذاكرة:", opts: ["Buffer Overflow", "Race Condition", "Cross-Site Scripting", "Privilege Creep"], ans: 0, exp: "فيض الذاكرة المؤقتة يُخفّف عبر ASLR و DEP وفحص الحدود." },
    { d: "2.0 Threats", q: "إرسال رسائل نصية SMS مزيفة تنتحل شركة الكهرباء لسرقة بيانات الحساب:", opts: ["Smishing", "Vishing", "Pretexting", "Shoulder Surfing"], ans: 0, exp: "التصيّد عبر الرسائل النصية يُسمى Smishing." },

    // ==================== DOMAIN 3.0: SECURITY ARCHITECTURE (18 Qs) ====================
    { d: "3.0 Architecture", q: "ما الضابط الهندسي الأمثل لإرسال قراءات UDS من شبكة OT إلى IT دون إمكانية عودة أي حزمة للـ OT؟", opts: ["Hardware Data Diode (Unidirectional Gateway)", "Split-Tunnel VPN", "Unmanaged Hub", "Public NAT"], ans: 0, exp: "الـ Data Diode يضمن فيزيائياً تدفق البيانات باتجاه واحد فقط." },
    { d: "3.0 Architecture", q: "بروتوكول يوفّر نفقاً مشفّراً كاملاً على الطبقة الثالثة (Layer 3) لربط فرع بمركز البيانات:", opts: ["IPsec Tunnel Mode (ESP)", "Telnet", "SNMPv1", "TFTP"], ans: 0, exp: "IPsec ESP في وضع Tunnel يشفّر الحزمة بأكملها على طبقة الشبكة." },
    { d: "3.0 Architecture", q: "تجزئة الشبكة إلى مناطق معزولة (DMZ / IDMZ / OT / Corp) تهدف أساساً إلى:", opts: ["تقليل نطاق الضرر ومنع الحركة الجانبية (Lateral Movement)", "إلغاء الحاجة لكلمات المرور", "زيادة حجم الحزم", "مشاركة الطابعات للإنترنت"], ans: 0, exp: "التجزئة تحصر الاختراق وتمنع انتقاله بين القطاعات." },
    { d: "3.0 Architecture", q: "ما وظيفة WAF (Web Application Firewall) مقارنة بجدار ناري تقليدي؟", opts: ["فحص طبقة التطبيقات (HTTP/S) لمنع SQLi و XSS وهجمات API", "توجيه حزم BGP", "توزيع عناوين IP", "تشفير الأقراص الصلبة"], ans: 0, exp: "WAF يعمل على الطبقة السابعة لحماية تطبيقات الويب والـ APIs." },
    { d: "3.0 Architecture", q: "في نموذج المسؤولية المشتركة للسحابة (IaaS)، من المسؤول عن تحديث نظام تشغيل الخادم الافتراضي وإعداد الجدار الناري؟", opts: ["العميل (Customer)", "مزوّد السحابة وحده", "شركة الكهرباء", "مزوّد الإنترنت"], ans: 0, exp: "في IaaS، المزوّد يحمي العتاد والـ Hypervisor، والعميل مسؤول عن نظام التشغيل والتطبيقات والهويات." },
    { d: "3.0 Architecture", q: "خادم وسيط محصّن مسجّل الجلسات يُستخدم كمدخل وحيد لإدارة خوادم الإنتاج أو OT:", opts: ["Jump Server / Bastion Host", "Honeypot", "Print Spooler", "Open Relay"], ans: 0, exp: "Jump Host يحصر ويسجّل كل جلسات الإدارة الحساسة." },
    { d: "3.0 Architecture", q: "ميزة Infrastructure as Code (IaC) من منظور أمني هي:", opts: ["إعادة بناء بيئات متطابقة ومحصّنة بسرعة دون أخطاء إعداد بشرية عشوائية", "إلغاء التشفير", "فتح جميع المنافذ تلقائياً", "الاستغناء عن النسخ الاحتياطي"], ans: 0, exp: "IaC يضمن التطابق وقابلية التدقيق وتفادي الانحراف في الإعدادات." },
    { d: "3.0 Architecture", q: "ما الفرق بين Active-Active و Active-Passive في التوافر العالي (High Availability)؟", opts: ["في Active-Active تعمل العقدتان معاً بتوزيع حمل، وفي Active-Passive تبقى إحداهما احتياطية لحين العطل", "لا يوجد فرق", "Active-Passive أسرع دائماً", "Active-Active يعمل بدون كهرباء"], ans: 0, exp: "Active-Active يوزع الحمل ويوفر تحملاً فورياً للأعطال." },
    { d: "3.0 Architecture", q: "أفضل نوع موقع احتياطي للتعافي من الكوارث يحقق أقل RTO (دقائق معدودة) بتكلفة أعلى:", opts: ["Hot Site", "Cold Site", "Warm Site", "Offsite Tape فقط"], ans: 0, exp: "Hot Site مجهّز بالكامل ومزامن لحظياً لاستعادة الخدمة فوراً." },
    { d: "3.0 Architecture", q: "نظام كشف ومراقبة استخدام التطبيقات السحابية غير المصرح بها (Shadow IT) وتطبيق DLP سحابياً:", opts: ["CASB (Cloud Access Security Broker)", "RADIUS", "NTP", "Syslog"], ans: 0, exp: "CASB يوفّر رؤية وسياسات أمان للتطبيقات السحابية." },
    { d: "3.0 Architecture", q: "ما وظيفة Reverse Proxy أمام خوادم التطبيقات الداخلية؟", opts: ["إخفاء عناوين الخوادم الداخلية، إنهاء TLS، وتوزيع الحمل", "تخزين كلمات مرور الموظفين كنص واضح", "منع DNS", "استبدال Switch"], ans: 0, exp: "الوكيل العكسي يحمي الخوادم الخلفية ويوازن الأحمال." },
    { d: "3.0 Architecture", q: "بيئة وهمية معزولة تبدو كمحطة SCADA حقيقية لاستدراج المهاجمين ودراسة تكتيكاتهم:", opts: ["Honeypot / Honeynet", "Production DMZ", "VLAN 1", "Load Balancer"], ans: 0, exp: "مصائد العسل (Honeypots) تكشف الهجمات المبكرة وتجمع معلومات التهديد." },
    { d: "3.0 Architecture", q: "في RAID 1 (Mirroring)، ما الفائدة الأمنية الأساسية؟", opts: ["التوافر (Availability) عبر استمرار العمل عند تعطل أحد القرصين", "السرية (التشفير التلقائي)", "منع الفيروسات", "ضغط البيانات"], ans: 0, exp: "RAID يوفّر استمرارية عند تعطل العتاد، لكنه ليس بديلاً عن النسخ الاحتياطي." },
    { d: "3.0 Architecture", q: "بروتوكول المصادقة على منافذ الشبكة (802.1X) يمنع الأجهزة الغريبة من الاتصال بالمحوّل عبر:", opts: ["طلب مصادقة عبر RADIUS قبل فتح المنفذ (NAC)", "تغيير لون الكابل", "إيقاف DHCP", "حظر TCP 443"], ans: 0, exp: "802.1X يفرض التحقق من هوية الجهاز أو المستخدم قبل منحه وصولاً للشبكة." },
    { d: "3.0 Architecture", q: "جهاز أمان يتوقف عن تمرير جميع الحزم عند تعطّله لحماية السرية يُعرف بوضعية:", opts: ["Fail-Closed (Fail-Secure)", "Fail-Open", "Split-Horizon", "Promiscuous Mode"], ans: 0, exp: "Fail-Closed يمنع مرور حركة غير مفحوصة عند العطل؛ أما أبواب الطوارئ فتكون Fail-Open لسلامة الأرواح." },
    { d: "3.0 Architecture", q: "دمج ميزات SD-WAN مع أمن السحابة (SWG + CASB + ZTNA + FWaaS) في خدمة واحدة يُسمّى:", opts: ["SASE (Secure Access Service Edge)", "SAN", "BGP", "MPLS"], ans: 0, exp: "SASE يوحّد الشبكات والأمن عند الحافة السحابية." },
    { d: "3.0 Architecture", q: "قاعدة النسخ الاحتياطي الذهبية 3-2-1 تعني:", opts: ["3 نسخ من البيانات، على وسيطين مختلفين، ونسخة واحدة خارج الموقع (ومعزولة/Immutable)", "3 كلمات مرور يومياً", "2 جدار ناري و 1 راوتر", "حذف النسخ بعد 3 أيام"], ans: 0, exp: "3-2-1 (ومع النسخة المعزولة 3-2-1-1) أفضل حماية ضد هجمات الفدية." },
    { d: "3.0 Architecture", q: "ما الفرق بين IDS و IPS في بنية الشبكة؟", opts: ["IPS يوضع على الخط (Inline) ويمنع الهجوم تلقائياً، بينما IDS يراقب نسخة من الحركة وينبّه فقط", "IDS يمنع الهجوم دائماً", "IPS لا يقرأ الحزم", "لا فرق بينهما"], ans: 0, exp: "IPS نشط يمنع التهديد لحظياً؛ IDS كشفي يطلق التنبيهات." },

    // ==================== DOMAIN 4.0: SECURITY OPERATIONS (24 Qs) ====================
    { d: "4.0 Operations", q: "الأمر الذي يفحص المنافذ المفتوحة ويكشف إصدارات الخدمات العاملة على مضيف:", opts: ["nmap -sV 10.20.4.15", "nslookup -type=mx", "chmod 777 /etc/shadow", "arp -d"], ans: 0, exp: "nmap -sV يفحص الخدمات وإصداراتها بدقة." },
    { d: "4.0 Operations", q: "أول خطوة فورية بعد التأكد من إصابة خادم ملفات ببرمجية فدية نشطة:", opts: ["الاحتواء والعزل عن الشبكة (Containment / Isolation)", "حذف السجلات", "إعادة التشغيل المتكرر", "دفع الفدية فوراً"], ans: 0, exp: "العزل الفوري يوقف التشفير والانتشار الجانبي." },
    { d: "4.0 Operations", q: "للتحقق من سلامة ملف تحديث Firmware لمتحكم صناعي PLC قبل رفعه نستخدم:", opts: ["مقارنة بصمة SHA-256 الرسمية", "ضغط الملف بـ ZIP", "تغيير امتداده", "نسخه عبر USB عادي"], ans: 0, exp: "SHA-256 يؤكد عدم العبث بالملف (Integrity)." },
    { d: "4.0 Operations", q: "ما الترتيب الصحيح لمراحل الاستجابة للحوادث حسب NIST SP 800-61؟", opts: ["Preparation ← Detection & Analysis ← Containment/Eradication/Recovery ← Post-Incident Activity", "Recovery ← Detection ← Preparation", "Eradication ← Preparation ← Lessons Learned", "Detection ← Containment ← Preparation"], ans: 0, exp: "التحضير، ثم الكشف والتحليل، ثم الاحتواء والاستئصال والاستعادة، ثم الدروس المستفادة." },
    { d: "4.0 Operations", q: "ما وظيفة منصة SOAR بجانب SIEM داخل مركز عمليات الأمن (SOC)؟", opts: ["أتمتة وتنسيق إجراءات الاستجابة (Playbooks) لتسريع احتواء الحوادث", "تخزين النسخ الاحتياطية فقط", "استبدال جدار الحماية الفيزيائي", "تصميم قواعد بيانات SQL"], ans: 0, exp: "SOAR يؤتمت الاستجابة المتكررة ويربط أدوات SOC ببعضها." },
    { d: "4.0 Operations", q: "عند جمع الأدلة الرقمية (Digital Forensics)، ما الترتيب الصحيح حسب مبدأ التطاير (Order of Volatility)؟", opts: ["ذاكرة CPU/RAM أولاً ← ثم الشبكة والعمليات ← ثم القرص الصلب ← ثم الأرشيف", "القرص الصلب ثم RAM", "إطفاء الكهرباء أولاً ثم فحص RAM", "فحص الطابعة أولاً"], ans: 0, exp: "البيانات الأكثر تطايراً (RAM) تُجمع أولاً قبل فقدانها." },
    { d: "4.0 Operations", q: "توثيق من استلم الدليل الرقمي ومتى وأين حُفظ لضمان قبوله قانونياً يُسمّى:", opts: ["Chain of Custody (سلسلة الحيازة)", "SLA", "MOU", "RACI Matrix"], ans: 0, exp: "سلسلة الحيازة تثبت عدم العبث بالدليل الرقمي." },
    { d: "4.0 Operations", q: "أفضل بروتوكول مشفّر وآمن لإدارة محوّلات Cisco بدلاً من Telnet:", opts: ["SSHv2 (Port 22)", "FTP (Port 21)", "HTTP (Port 80)", "SNMPv2c"], ans: 0, exp: "SSHv2 يشفّر كامل جلسة الإدارة ويمنع التنصت على كلمات المرور." },
    { d: "4.0 Operations", q: "الأداة المستخدمة لالتقاط وتحليل الحزم الشبكية على مستوى سطر الأوامر في Linux:", opts: ["tcpdump", "cron", "fdisk", "tar"], ans: 0, exp: "tcpdump (و Wireshark بواجهة رسومية) لتحليل الحزم الشبكية." },
    { d: "4.0 Operations", q: "في إدارة الهويات، البروتوكول القائم على XML لتسجيل الدخول الموحد (SSO) للمؤسسات:", opts: ["SAML 2.0", "SMTP", "ICMP", "NTP"], ans: 0, exp: "SAML 2.0 معيار SSO المؤسسي (و OIDC مع OAuth 2.0 للتطبيقات الحديثة)." },
    { d: "4.0 Operations", q: "ما دور PAM (Privileged Access Management) لحسابات الطوارئ في SAP و Windows AD؟", opts: ["منح صلاحيات عليا مؤقتة (Just-in-Time) وتدوير كلمات المرور وتسجيل الجلسات", "مشاركة كلمة مرور Administrator في الإيميل", "إيقاف سجلات الدخول", "تعطيل التشفير"], ans: 0, exp: "PAM يحمي الحسابات الأخطر عبر خزنة وتقييد زمني وتسجيل كامل." },
    { d: "4.0 Operations", q: "تنبيه في SIEM يشير لاختراق غير موجود فعلياً (إنذار كاذب) يُسمّى:", opts: ["False Positive", "False Negative", "True Positive", "True Negative"], ans: 0, exp: "False Positive = إنذار كاذب؛ الأخطر منه False Negative = هجوم حقيقي لم يُكتشف!" },
    { d: "4.0 Operations", q: "التصحيح البرمجي الذي يقيّم خطورة الثغرة من 0 إلى 10 بناءً على سهولة الاستغلال والأثر:", opts: ["CVSS (Common Vulnerability Scoring System)", "CVE Name فقط", "DMARC", "BGP"], ans: 0, exp: "CVSS يعطي درجة رقمية لترتيب أولويات معالجة الثغرات." },
    { d: "4.0 Operations", q: "لماذا نحتاج لتوحيد الوقت عبر بروتوكول NTP على جميع الخوادم والجدران النارية؟", opts: ["لدقة ربط السجلات الزمنية (Log Correlation) في SIEM والتحقيق الجنائي", "لتسريع تنزيل الملفات", "لتغيير لغة النظام", "لمنع هجمات XSS"], ans: 0, exp: "تزامن التوقيت شرط أساسي لربط الأحداث الأمنية بدقة." },
    { d: "4.0 Operations", q: "أي سجل DNS يمنع انتحال نطاق بريد الشركة ويحدد سياسة الرفض (p=reject)؟", opts: ["DMARC (مع SPF و DKIM)", "MX فقط", "PTR فقط", "CNAME"], ans: 0, exp: "DMARC يربط SPF و DKIM ويحدد إجراء الرفض أو الحجر للرسائل المنتحلة." },
    { d: "4.0 Operations", q: "فحص أمني يمنح فيه المختبِر وصولاً كاملاً للتصميم والأكواد والخرائط مسبقاً:", opts: ["Known Environment (White Box) Test", "Unknown Environment (Black Box)", "Passive Recon فقط", "Tabletop"], ans: 0, exp: "الاختبار المعروف (White Box) أعمق وأسرع في كشف الثغرات المعقدة." },
    { d: "4.0 Operations", q: "ما ميزة EDR (Endpoint Detection and Response) مقارنة بمضاد الفيروسات التقليدي؟", opts: ["مراقبة السلوك اللحظي للعمليات وقدرة عزل الجهاز عن بُعد واكتشاف الهجمات بدون ملفات", "يعتمد على التواقيع القديمة فقط", "لا يعمل مع الشبكة", "يفحص البريد فقط"], ans: 0, exp: "EDR يكتشف السلوكيات المشبوهة ويسمح بالاستجابة الفورية على الأجهزة." },
    { d: "4.0 Operations", q: "المبدأ الذي يمنح الموظف فقط أقل الصلاحيات اللازمة لأداء عمله اليومي:", opts: ["Principle of Least Privilege", "Implicit Trust", "Open Access", "Security by Obscurity"], ans: 0, exp: "أقل الصلاحيات يقلّص الضرر عند اختراق أي حساب." },
    { d: "4.0 Operations", q: "عند تطبيق قاعدة ACL على جدار ناري أو راوتر Cisco، ماذا يحدث لحزمة لا تطابق أي قاعدة؟", opts: ["تُرفض تلقائياً بسبب قاعدة Implicit Deny المخفية في النهاية", "تُسمح تلقائياً", "تُرسل بالبريد", "تُضاعف سرعتها"], ans: 0, exp: "في نهاية كل ACL توجد قاعدة منع ضمني لكل ما لم يُسمح به صراحةً." },
    { d: "4.0 Operations", q: "في إدارة الأجهزة المحمولة (MDM)، مسح بيانات العمل فقط دون صور الموظف الشخصية يُسمى:", opts: ["Selective Wipe (Containerization)", "Full Factory Wipe", "Disk Formatting", "Degaussing"], ans: 0, exp: "المسح الانتقائي يحمي بيانات الشركة على أجهزة BYOD." },
    { d: "4.0 Operations", q: "ما الفائدة الأمنية لتعطيل البروتوكولات والمنافذ غير المستخدمة على الخادم؟", opts: ["تقليل سطح الهجوم (Attack Surface Reduction / Hardening)", "زيادة استهلاك الذاكرة", "تسهيل المسح الشبكي للمهاجم", "إلغاء الحاجة للتحديثات"], ans: 0, exp: "تصليب الأنظمة يغلق الأبواب غير الضرورية أمام المهاجمين." },
    { d: "4.0 Operations", q: "تطبيق التحديثات في بيئة اختبار معزولة قبل نشرها في بيئة الإنتاج الحرجة يُسمى:", opts: ["Change Management & Staging Validation", "Shadow IT", "Ad-hoc Patching", "Wildcard Rollout"], ans: 0, exp: "اختبار التحديثات في Staging يمنع تعطل أنظمة الطاقة الحية." },
    { d: "4.0 Operations", q: "أي نظام يمنع تسريب الملفات الحساسة (مثل بيانات المشتركين) عبر البريد أو USB؟", opts: ["DLP (Data Loss Prevention)", "DHCP", "DNSSEC", "SNMP"], ans: 0, exp: "DLP يفحص المحتوى ويمنع خروج البيانات المصنّفة سرية." },
    { d: "4.0 Operations", q: "طريقة التخلص الآمن من قرص صلب مغناطيسي تالف يحتوي بيانات سرية لقطاع الطاقة:", opts: ["التدمير الفيزيائي (Shredding/Crushing) أو Degaussing المعتمد", "حذف الملفات لسلة المهملات", "Quick Format", "بيعه مستعملاً"], ans: 0, exp: "التدمير الفيزيائي المعتمد يضمن استحالة استرجاع البيانات الحساسة." },

    // ==================== DOMAIN 5.0: SECURITY PROGRAM MANAGEMENT & GRC (16 Qs) ====================
    { d: "5.0 GRC", q: "في SAP S/4HANA، اجتماع صلاحية إنشاء مورد (FK01) مع تنفيذ الدفع (F110) في حساب واحد ينتهك:", opts: ["Segregation of Duties (SoD)", "Defense in Depth", "RAID", "Perfect Forward Secrecy"], ans: 0, exp: "الفصل بين المهام يمنع الاحتيال الداخلي ومطلوب في NCA ECC." },
    { d: "5.0 GRC", q: "الفترة القصوى المقبولة لفقدان البيانات (تحدد وتيرة النسخ الاحتياطي) هي:", opts: ["RPO (Recovery Point Objective)", "RTO", "MTBF", "SLE"], ans: 0, exp: "RPO = أقصى فقدان مقبول للبيانات زمنياً؛ RTO = أقصى زمن لاستعادة الخدمة." },
    { d: "5.0 GRC", q: "الزمن الأقصى المسموح به لتوقف النظام قبل عودته للعمل هو:", opts: ["RTO (Recovery Time Objective)", "RPO", "ALE", "ARO"], ans: 0, exp: "RTO يحدد هدف زمن الاستعادة." },
    { d: "5.0 GRC", q: "قيمة الأصل 500,000 ريال، معامل التعرض EF = 40%، والتكرار السنوي ARO = 0.5. ما قيمة الخسارة السنوية المتوقعة ALE؟", opts: ["100,000 ريال (SLE = 200,000 × 0.5)", "250,000 ريال", "500,000 ريال", "50,000 ريال"], ans: 0, exp: "SLE = AV × EF = 200,000؛ ثم ALE = SLE × ARO = 200,000 × 0.5 = 100,000 ريال." },
    { d: "5.0 GRC", q: "شراء بوليصة تأمين سيبراني لتغطية الخسائر المالية المحتملة يُعدّ استراتيجية:", opts: ["Risk Transference (نقل المخاطر)", "Risk Avoidance", "Risk Acceptance", "Risk Ignoring"], ans: 0, exp: "التأمين أو التعاقد الخارجي ينقل الأثر المالي للمخاطر لطرف ثالث." },
    { d: "5.0 GRC", q: "المخاطر المتبقية بعد تطبيق جميع الضوابط الأمنية الممكنة تُعرف بـ:", opts: ["Residual Risk (المخاطر المتبقية)", "Inherent Risk", "Control Risk", "Zero Risk"], ans: 0, exp: "المخاطر المتبقية هي ما يبقى بعد الضوابط ويجب أن تكون ضمن شهية المخاطر (Risk Appetite)." },
    { d: "5.0 GRC", q: "الوثيقة التي تحدد مستوى الخدمة المضمون (مثل توافر 99.95% وزمن استجابة 15 دقيقة) مع المورّد:", opts: ["SLA (Service Level Agreement)", "NDA", "BPA", "AUP"], ans: 0, exp: "اتفاقية مستوى الخدمة SLA تقيس التزام المورّد بأرقام واضحة." },
    { d: "5.0 GRC", q: "الوثيقة القانونية التي تمنع المورّد أو المتدرب من إفشاء أسرار أنظمة الطاقة للغير:", opts: ["NDA (Non-Disclosure Agreement)", "BIA", "RPO", "BCP"], ans: 0, exp: "اتفاقية عدم الإفصاح تحمي السرية التعاقدية." },
    { d: "5.0 GRC", q: "أي تحليل يحدد العمليات الحرجة للمنظمة وترتيب أولوية استعادتها وأثر توقفها المالي؟", opts: ["BIA (Business Impact Analysis)", "Penetration Test", "Vulnerability Scan", "Packet Sniffing"], ans: 0, exp: "تحليل أثر الأعمال BIA هو أساس خطة استمرارية الأعمال BCP." },
    { d: "5.0 GRC", q: "ما دور ضوابط NCA OTCC في المملكة العربية السعودية؟", opts: ["الضوابط الإلزامية لحماية أنظمة التقنيات التشغيلية (SCADA/ICS) في البنية الحرجة كالكهرباء والطاقة", "تنظيم أسعار الأجهزة", "تطوير ألعاب الفيديو", "تسويق المتاجر"], ans: 0, exp: "NCA OTCC تحكم أمن التقنيات التشغيلية في الجهات الوطنية الحرجة." },
    { d: "5.0 GRC", q: "المقارنة بين السياسة (Policy) والمعيار (Standard) والإجراء (Procedure):", opts: ["السياسة توجيه إداري عالٍ، والمعيار متطلب إلزامي محدد، والإجراء خطوات تنفيذية تفصيلية", "كلها نفس المعنى", "الإجراء اختياري دائماً", "السياسة خطوات برمجية"], ans: 0, exp: "التدرج الهرمي للحوكمة: Policy ← Standard ← Procedure (و Guidelines استرشادية)." },
    { d: "5.0 GRC", q: "تمرين نقاشي على الطاولة يراجع فيه قادة الأمن والطاقة خطوات الاستجابة لحادث دون تعطيل الأنظمة:", opts: ["Tabletop Exercise", "Live Red Team Exploitation", "Fuzzing", "Brute Force"], ans: 0, exp: "تمرين الطاولة يكشف فجوات خطة الاستجابة بأمان وتكلفة منخفضة." },
    { d: "5.0 GRC", q: "المراجعة السنوية الإلزامية لتقارير امتثال المورّدين السحابيين (مثل SOC 2 Type II) تندرج تحت:", opts: ["Third-Party Risk Management (TPRM) & Vendor Due Diligence", "Physical Access", "Wireless Hardening", "Hashing"], ans: 0, exp: "تقرير SOC 2 Type II يثبت فعالية ضوابط المورّد على مدار فترة زمنية." },
    { d: "5.0 GRC", q: "في حماية البيانات الشخصية (مثل نظام PDPL السعودي)، الجهة التي تحدد أغراض ووسائل معالجة البيانات هي:", opts: ["Data Controller (جهة التحكم)", "Data Subject", "Network Switch", "Firewall Admin"], ans: 0, exp: "جهة التحكم مسؤولة قانونياً عن الغرض والامتثال؛ والـ Processor يعالج نيابةً عنها." },
    { d: "5.0 GRC", q: "إرسال حملات تصيّد وهمية تدريبية للموظفين وقياس نسبة النقر لتقوية الوعي الأمني يُعدّ:", opts: ["Security Awareness & Phishing Simulation Program", "Illegal Hacking", "DDoS Testing", "Data Exfiltration"], ans: 0, exp: "محاكاة التصيّد تحوّل العنصر البشري من نقطة ضعف إلى خط دفاع." },
    { d: "5.0 GRC", q: "عندما تقرر الإدارة إيقاف خدمة غير ضرورية عالية المخاطر نهائياً بدلاً من محاولة تأمينها، تسمى هذه الاستراتيجية:", opts: ["Risk Avoidance (تجنّب المخاطر)", "Risk Mitigation", "Risk Transference", "Risk Acceptance"], ans: 0, exp: "تجنّب المخاطر يعني إلغاء النشاط المسبب للخطر بالكامل." }
  ];

  // ==================== 4 INTERACTIVE PBQ SCENARIOS ====================
  const PBQS = [
    {
      id: "pbq1",
      title: "PBQ 1: إعداد جدار ناري لقطاع الطاقة (Cisco OT Firewall ACL)",
      scenario: "مطلوب السماح فقط لخادم التحليلات (10.10.1.5) بالاتصال عبر HTTPS (443) بخادم IDMZ، ومنع منفذ Modbus (502) من شبكة IT بالكامل، وحظر أي حركة أخرى.",
      items: [
        { label: "القاعدة 10 (الأعلى أولوية):", opts: ["permit tcp host 10.10.1.5 host 192.168.50.10 eq 443", "permit ip any any", "deny tcp any any eq 443"], ans: 0 },
        { label: "القاعدة 20 (حماية SCADA):", opts: ["permit tcp any 192.168.50.0 0.0.0.255 eq 502", "deny tcp any 192.168.50.0 0.0.0.255 eq 502 log", "permit udp any any"], ans: 1 },
        { label: "القاعدة 30 (الإغلاق النهائي):", opts: ["deny ip any any log", "permit tcp any any", "permit icmp any any"], ans: 0 }
      ]
    },
    {
      id: "pbq2",
      title: "PBQ 2: مطابقة السجلات الحية مع نوع الهجوم والإجراء (SOC Log Triage)",
      scenario: "حلّل 3 سجلات وردت لـ SIEM الساعة 02:00 ص وحدد التصنيف الدقيق لكل منها:",
      items: [
        { label: "GET /login?user=admin' OR '1'='1'--", opts: ["SQL Injection → Parameterized Queries + WAF", "ARP Spoofing → DAI", "Smishing → Awareness"], ans: 0 },
        { label: "18 failed MFA push requests in 2 mins for cfo@energy.sa", opts: ["Buffer Overflow → ASLR", "MFA Fatigue → Revoke sessions & enable Number Matching/FIDO2", "DNS Poisoning → DNSSEC"], ans: 1 },
        { label: "Out-of-hours outbound transfer of 4.8 GB to unknown IP on port 443", opts: ["Data Exfiltration → Isolate host, block destination IP, trigger IR", "Normal NTP Sync", "RAID Rebuild"], ans: 0 }
      ]
    },
    {
      id: "pbq3",
      title: "PBQ 3: مدقق تعارض الصلاحيات (SAP S/4HANA SoD Audit)",
      scenario: "اختر الإجراء التصحيحي الصحيح لكل حالة تعارض في صلاحيات أنظمة الطاقة:",
      items: [
        { label: "الموظف (A) يملك FK01 (إنشاء مورد) + F110 (تنفيذ دفع):", opts: ["سحب إحدى الصلاحيتين فوراً وتطبيق فصل المهام SoD", "منحه SU01 أيضاً", "تجاهل الأمر"], ans: 0 },
        { label: "مقاول خارجي انتهى مشروعه قبل شهر وحسابه ما زال نشطاً:", opts: ["إبقاء الحساب للعام القادم", "إلغاء الحساب فوراً وتفعيل مراجعة دورية (Offboarding SLA)", "مشاركة الحساب مع زميله"], ans: 1 },
        { label: "مطور يطلب صلاحية Admin دائمة على خادم الإنتاج:", opts: ["تطبيق PAM (Just-in-Time) بصلاحية مؤقتة مسجلة الجلسة", "إعطاؤه كلمة مرور Root الدائمة", "تعطيل السجلات"], ans: 0 }
      ]
    },
    {
      id: "pbq4",
      title: "PBQ 4: توزيع الأنظمة على مناطق الشبكة المعزولة (Network Zones)",
      scenario: "ضع كل نظام في المنطقة المعمارية الآمنة الصحيحة وفق NCA OTCC & NIST 800-82:",
      items: [
        { label: "موقع الشركة العام للعملاء (Public Web Portal):", opts: ["Public DMZ", "OT Level 1 PLC Network", "Air-Gapped Vault"], ans: 0 },
        { label: "خادم تجميع بيانات UDS الوسيط بين IT و OT:", opts: ["Industrial DMZ (IDMZ) + Data Diode", "Guest Wi-Fi", "Public Internet"], ans: 0 },
        { label: "متحكمات محطة التحويل الكهربائية (PLCs / RTUs):", opts: ["Isolated OT Control Network (Zero direct internet)", "Public DMZ", "BYOD Subnet"], ans: 0 }
      ]
    }
  ];

  window.SECPLUS_90_BANK = {
    questions: Q90,
    pbqs: PBQS
  };
})();
