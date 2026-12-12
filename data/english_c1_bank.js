/* ============================================================================
 * MADAR ENGLISH B1+ -> B2 -> C1 COMPLETE MASTERY BANK (v53 — window.EN_C1_BANK)
 * 30 Graded Academic/Executive Reading Passages (Targeting Reading 44 -> 65+)
 * 100 Real C1 Grammar, Inversion, Collocation, Phrasal & Discourse Drills
 * 24 CarPlay/Commute C1 Executive Audio Phrases
 * ============================================================================ */
(function () {
  "use strict";

  const READING_PASSAGES = [
    {
      id: "r01", level: "B1+ → B2", title: "1. Grid Modernization & The Paradox of Hyper-Connectivity",
      text: "Historically, national electricity grids relied on physical isolation—often termed 'air-gapping'—to shield operational technology (OT) from external interference. However, the rapid integration of smart meters, automated substations, and cloud-hosted enterprise platforms has inadvertently expanded the digital attack surface. While real-time telemetry undeniably enhances load forecasting and reduces outage durations, it also introduces systemic interdependencies. Consequently, frameworks such as NIST SP 800-82 and NCA OTCC advocate defense-in-depth: utilities must segment networks via industrial DMZs, enforce least-privilege access, and deploy unidirectional gateways so operational continuity remains intact even under active intrusion.",
      vocab: [["inadvertently","عن غير قصد"],["systemic interdependencies","ترابطات متداخلة على مستوى المنظومة"],["unidirectional gateways","بوابات أحادية الاتجاه (Data Diodes)"],["impenetrable","حصين غير قابل للاختراق"]],
      qs: [
        { q: "What is the central paradox highlighted by the author?", opts: ["Smart grids use less renewable energy.", "Connectivity boosts efficiency yet widens cyber exposure.", "Air-gapping is no longer permitted."], ans: 1, exp: "الترابط الذكي يرفع الكفاءة لكنه يوسّع سطح الهجوم السيبراني في الوقت نفسه." },
        { q: "What does defense-in-depth assume about perimeters?", opts: ["Perimeters never fail.", "No single perimeter is completely impenetrable.", "Cloud systems must be disconnected."], ans: 1, exp: "الدفاع متعدد الطبقات يفترض إمكانية اختراق خط الدفاع الأول فيعتمد العزل وتقليل الصلاحيات." }
      ]
    },
    {
      id: "r02", level: "B2", title: "2. Overcoming the Intermediate Language Plateau",
      text: "Conventional wisdom often equates language mastery with sheer volume of hours logged; yet longitudinal studies consistently demonstrate that unstructured exposure yields diminishing returns once a learner reaches the B1–B2 plateau. At this juncture, comprehension of everyday speech outpaces the precision required to parse dense academic prose or craft persuasive arguments. Overcoming this plateau demands deliberate friction: dissecting complex syntax, retrieving high-register collocations under time constraints, and soliciting immediate corrective feedback on written output.",
      vocab: [["diminishing returns","عائد متناقص"],["at this juncture","عند هذه المرحلة المفصلية"],["outpaces","يسبق بسرعة أكبر"],["deliberate friction","تحدٍ متعمّد ومنهجي"]],
      qs: [
        { q: "Why do learners stall around B1–B2?", opts: ["Passive exposure stops producing rapid gains once listening feels comfortable.", "Grammar cannot be learned by adults.", "Speaking is unrelated to reading."], ans: 0, exp: "الاستماع اليومي السهل لا يكفي وحده لرفع القراءة الأكاديمية والكتابة الدقيقة." },
        { q: "What does 'deliberate friction' mean in context?", opts: ["Avoiding difficult texts.", "Targeted, challenging practice with immediate feedback.", "Memorizing random word lists."], ans: 1, exp: "التدريب المتعمّد على النصوص الكثيفة مع تصحيح فوري هو ما يكسر هضبة B1-B2." }
      ]
    },
    {
      id: "r03", level: "B1+ → B2", title: "3. Segregation of Duties in Enterprise Financial Systems",
      text: "In large utility enterprises running ERP suites such as SAP S/4HANA, internal fraud rarely stems from sophisticated zero-day exploits; rather, it frequently arises from unchecked privilege accumulation over time. When an employee changes departments without previous roles being revoked—a phenomenon known as privilege creep—a single account may inadvertently combine vendor creation with payment execution. Implementing automated Segregation of Duties (SoD) rules mitigates this exposure by ensuring that no individual can complete a high-risk financial transaction from start to finish without independent oversight.",
      vocab: [["privilege creep","تراكم الصلاحيات بمرور الوقت"],["revoked","تم سحبها / إلغاؤها"],["mitigates","يخفّف / يحدّ من"],["independent oversight","رقابة مستقلة"]],
      qs: [
        { q: "What is 'privilege creep'?", opts: ["Hacking an administrator password.", "Accumulating old access permissions after changing roles.", "Deleting unused ERP accounts."], ans: 1, exp: "تراكم الصلاحيات القديمة عند الانتقال بين الأقسام دون سحبها." },
        { q: "How does SoD reduce internal fraud?", opts: ["By slowing down servers.", "By splitting high-risk workflows across multiple independent people.", "By removing all ERP administrators."], ans: 1, exp: "الفصل بين المهام يمنع شخصاً واحداً من إتمام معاملة عالية الخطورة من بدايتها لنهايتها." }
      ]
    },
    {
      id: "r04", level: "B2", title: "4. The Architecture of Zero Trust Networks",
      text: "For decades, enterprise security resembled a medieval castle: strong walls guarded the perimeter, while anyone inside the moat enjoyed implicit trust. Cloud migration, remote engineering teams, and third-party vendor maintenance rendered this perimeter-centric model obsolete. Zero Trust Architecture inverts the core assumption from 'trust but verify' to 'never trust, always verify.' Every access request—regardless of whether it originates from a headquarters workstation or an external VPN—is dynamically evaluated against user identity, device posture, and least-privilege policies before a micro-segmented session is granted.",
      vocab: [["implicit trust","ثقة ضمنية غير مفحوصة"],["obsolete","قديم / لم يعد صالحاً"],["inverts","يعكس / يقلب"],["device posture","حالة أمان الجهاز"]],
      qs: [
        { q: "Why did the 'castle-and-moat' model become obsolete?", opts: ["Firewalls became too expensive.", "Cloud apps, remote work, and vendors dissolved clear network perimeters.", "Employees refused to use passwords."], ans: 1, exp: "الحوسبة السحابية والعمل عن بُعد والموردون ألغوا الحدود التقليدية الواضحة للشبكة." },
        { q: "Under Zero Trust, what determines access?", opts: ["Only the IP address.", "Dynamic checks of identity, device health, and least-privilege policy.", "How long the employee has worked at the company."], ans: 1, exp: "التقييم الديناميكي المستمر للهوية وحالة الجهاز والسياسة لكل طلب." }
      ]
    },
    {
      id: "r05", level: "B2", title: "5. Sleep Architecture and Memory Consolidation",
      text: "Neuroscience research reveals that memory formation does not conclude when a study session ends; instead, the brain relies heavily on slow-wave and REM sleep to transfer fragile short-term traces from the hippocampus to durable cortical networks. Chronic sleep deprivation impairs prefrontal executive function first, quietly degrading reading comprehension and analytical precision long before an individual feels physically exhausted. Strategic recovery—even brief 20-minute naps or consistent sleep windows—therefore acts not as lost study time, but as a biological multiplier for long-term retention.",
      vocab: [["consolidation","ترسيخ وتثبيت الذاكرة"],["fragile","هش / سريع الزوال"],["impairs","يُضعف / يضر بـ"],["biological multiplier","مضاعِف بيولوجي"]],
      qs: [
        { q: "What happens during slow-wave and REM sleep?", opts: ["The brain erases recent study notes.", "Short-term memories are transferred into durable long-term networks.", "Reading speed drops permanently."], ans: 1, exp: "النوم العميق ينقل المعلومات من الذاكرة المؤقتة إلى شبكات طويلة المدى." },
        { q: "Why does the author call recovery a 'biological multiplier'?", opts: ["Because sleeping replaces studying completely.", "Because adequate sleep amplifies the retention of what was studied.", "Because naps increase caffeine tolerance."], ans: 1, exp: "الراحة والنوم يضاعفان ثبات ما درسته بدل أن يكونا وقتاً ضائعاً." }
      ]
    },
    {
      id: "r06", level: "B2+", title: "6. Renewable Energy Integration and Grid Inertia",
      text: "Traditional fossil-fuel power plants rely on massive spinning turbines whose physical momentum naturally stabilizes grid frequency during sudden demand surges—a property engineers call rotational inertia. As solar photovoltaic arrays and wind farms claim a growing share of national generation, power grids face a subtle engineering challenge: inverter-based resources lack physical spinning mass. To preserve grid stability, modern utilities are deploying grid-forming inverters and utility-scale battery storage systems capable of responding to frequency deviations within milliseconds.",
      vocab: [["rotational inertia","القصور الذاتي الدوراني"],["demand surges","قفزات مفاجئة في الطلب"],["frequency deviations","انحرافات التردد الكهربائي"],["utility-scale","على مستوى شبكات الطاقة الكبرى"]],
      qs: [
        { q: "What engineering challenge arises from solar and wind generation?", opts: ["They cannot produce electricity in daylight.", "Inverter-based renewables lack the physical spinning inertia of turbines.", "They require copper cables twice as thick."], ans: 1, exp: "مصادر الطاقة المتجددة المعتمدة على العواكس لا تملك كتلة دوّارة فيزيائية تثبّت التردد تلقائياً." },
        { q: "How are utilities solving this stability challenge?", opts: ["By shutting down solar farms.", "Through grid-forming inverters and fast battery storage.", "By lowering voltage manually every hour."], ans: 1, exp: "استخدام عواكس مشكّلة للشبكة وبطاريات تخزين سريعة الاستجابة بالملي ثانية." }
      ]
    },
    {
      id: "r07", level: "B2+", title: "7. The Economics of Preventive Maintenance vs. Downtime",
      text: "In capital-intensive industries, executives frequently scrutinize maintenance budgets because preventive inspections produce no immediately visible revenue. Yet empirical asset-management data paints an unambiguous picture: unplanned outages in power distribution cost between five and ten times more than scheduled interventions, once emergency labor, damaged transformers, and regulatory penalties are accounted for. Predictive analytics—combining thermal sensors with historical failure curves—shifts organizations from reactive firefighting to disciplined lifecycle optimization.",
      vocab: [["scrutinize","يدقّق بصرامة في"],["unambiguous","واضح لا لبس فيه"],["reactive firefighting","إطفاء الحرائق (رد فعل بعد وقوع المشكلة)"],["lifecycle optimization","تحسين دورة حياة الأصول"]],
      qs: [
        { q: "Why are preventive maintenance budgets often scrutinized?", opts: ["Because they do not generate obvious short-term revenue.", "Because transformers never fail.", "Because sensors are illegal."], ans: 0, exp: "الصيانة الوقائية لا تُظهر إيراداً فورياً، لكنها توفر أضعاف تكلفة الأعطال المفاجئة." },
        { q: "What enables the shift away from 'reactive firefighting'?", opts: ["Ignoring regulatory fines.", "Predictive analytics using sensors and failure data.", "Delaying inspections until equipment breaks."], ans: 1, exp: "التحليلات التنبؤية عبر المستشعرات والبيانات التاريخية." }
      ]
    },
    {
      id: "r08", level: "B2+", title: "8. Supply Chain Vulnerabilities in Modern Software",
      text: "Modern software is rarely built entirely from scratch; rather, applications assemble hundreds of open-source libraries and third-party APIs. While this modularity accelerates innovation, it also creates an opaque dependency tree in which a single compromised package can cascade across thousands of enterprise deployments overnight. Consequently, maintaining an up-to-date Software Bill of Materials (SBOM) and verifying cryptographic signatures before deployment have transitioned from optional best practices to mandatory governance controls.",
      vocab: [["modularity","التركيب المعياري (الوحدات الجاهزة)"],["opaque","غامض / غير شفاف"],["cascade","يتسلسل وينتشر بسرعة"],["mandatory governance controls","ضوابط حوكمة إلزامية"]],
      qs: [
        { q: "What risk is created by open-source dependency trees?", opts: ["Code runs too slowly.", "One compromised library can impact thousands of organizations at once.", "Developers cannot write comments."], ans: 1, exp: "اختراق مكتبة واحدة مشتركة قد ينتقل بسرعة لآلاف الأنظمة المعتمدة عليها." },
        { q: "What role does an SBOM play?", opts: ["It replaces encryption.", "It inventories software components so vulnerabilities can be tracked quickly.", "It designs user interfaces."], ans: 1, exp: "قائمة مكونات البرمجيات (SBOM) توثّق كل مكتبة لسرعة كشف الثغرات ومعالجتها." }
      ]
    },
    {
      id: "r09", level: "B2+", title: "9. Cognitive Biases in Incident Response",
      text: "When security analysts confront a live cyber incident at two in the morning, technical skill alone rarely dictates the outcome; cognitive traps play an equally decisive role. Confirmation bias may tempt an investigator to dismiss anomalous logs as benign maintenance merely because a patch was scheduled earlier that evening. Conversely, tunnel vision can lock a team onto an initial phishing email while attackers quietly exfiltrate data through an unrelated misconfigured service. Structured playbooks counter these biases by enforcing systematic hypothesis testing under pressure.",
      vocab: [["decisive","حاسم"],["confirmation bias","انحياز التأكيد"],["benign","حميد / غير ضار"],["exfiltrate","يسرّب البيانات للخارج"]],
      qs: [
        { q: "How can confirmation bias harm an incident response?", opts: ["It makes firewalls reboot.", "Analysts may wrongly assume suspicious logs are harmless scheduled work.", "It speeds up containment."], ans: 1, exp: "انحياز التأكيد يجعل المحلل يفسر الإشارات الخطرة على أنها أعمال صيانة عادية." },
        { q: "Why are structured playbooks valuable under pressure?", opts: ["They force systematic verification instead of relying on gut assumptions.", "They eliminate the need for SIEM tools.", "They shorten work shifts."], ans: 0, exp: "خطط الاستجابة المنهجية تفرض فحص الفرضيات بانتظام وتمنع الانحياز الذهني." }
      ]
    },
    {
      id: "r10", level: "C1", title: "10. The Strategic Value of Multilingual Engineers",
      text: "In an era of instantaneous machine translation, skeptics occasionally question whether investing years into mastering foreign languages remains rational for technical professionals. Yet executive negotiations, cross-border vendor audits, and international standards committees consistently demonstrate that translation apps capture literal words while missing cultural subtext, unspoken hesitation, and relational trust. Engineers who combine deep technical fluency with multilingual competence bridge organizational silos that software alone cannot traverse.",
      vocab: [["skeptics","المشكّكون"],["cultural subtext","المعنى الضمني الثقافي"],["relational trust","الثقة العلائقية / الشخصية"],["traverse","يعبر / يتجاوز"]],
      qs: [
        { q: "What limitation of machine translation does the author emphasize?", opts: ["It cannot translate numbers.", "It misses cultural subtext, nuance, and human trust.", "It only works on desktop computers."], ans: 1, exp: "الترجمة الآلية تنقل الكلمات الحرفية وتفقد السياق الثقافي وبناء الثقة البشرية." },
        { q: "What unique advantage do multilingual engineers hold?", opts: ["They never need technical documentation.", "They connect technical expertise across cultural and organizational silos.", "They replace legal departments."], ans: 1, exp: "الجمع بين العمق التقني وتعدد اللغات يصنع جسراً قيادياً لا تعوّضه البرمجيات." }
      ]
    },
    {
      id: "r11", level: "C1", title: "11. Cryptography and the Post-Quantum Horizon",
      text: "Public-key algorithms such as RSA and Elliptic Curve Cryptography underpin nearly every secure transaction on the internet today, relying on mathematical problems intractable for classical computers. Although large-scale fault-tolerant quantum computers have not yet materialized, intelligence agencies warn of 'harvest now, decrypt later' campaigns—adversaries intercepting encrypted sensitive traffic today with the intention of breaking it a decade hence. Migrating critical infrastructure toward NIST-standardized post-quantum algorithms therefore demands crypto-agility long before quantum supremacy arrives.",
      vocab: [["intractable","مستعصٍ حسابياً"],["materialized","تحقّق فعلياً على أرض الواقع"],["a decade hence","بعد عقد من الآن"],["crypto-agility","المرونة التشفيرية (القدرة السريعة على تبديل الخوارزميات)"]],
      qs: [
        { q: "Why is 'harvest now, decrypt later' an immediate concern?", opts: ["Quantum computers already broke AES-256 yesterday.", "Long-lived secrets stolen today could be decrypted once quantum machines mature.", "RSA keys expire every five minutes."], ans: 1, exp: "البيانات الحساسة المسروقة مشفّرة اليوم قد تُفك شيفرتها لاحقاً عند نضوج الحوسبة الكمية." },
        { q: "What does 'crypto-agility' enable an organization to do?", opts: ["Switch cryptographic algorithms smoothly without redesigning entire systems.", "Stop using HTTPS completely.", "Share private keys publicly."], ans: 0, exp: "المرونة التشفيرية تسمح بترقية الخوارزميات بسلاسة عند ظهور تهديدات جديدة." }
      ]
    },
    {
      id: "r12", level: "B2", title: "12. Quantifying Risk: Why Boards Speak in Financial Terms",
      text: "Cybersecurity professionals often grow frustrated when executive boards decline to fund a technically compelling tool. In many cases, the obstacle is not indifference to risk, but a translation gap: engineers present vulnerability counts and CVSS scores, whereas boards allocate capital using Annualized Loss Expectancy (ALE) and Return on Security Investment (ROSI). Framing a control proposal around avoided downtime, regulatory compliance, and measurable risk reduction transforms security from a perceived cost center into a strategic business enabler.",
      vocab: [["indifference","لامبالاة"],["allocate capital","يخصّص رأس المال / الميزانية"],["perceived cost center","مركز تكلفة مُتصوَّر"],["strategic business enabler","ممكّن استراتيجي للأعمال"]],
      qs: [
        { q: "What causes friction between security teams and boards?", opts: ["Boards prefer cyberattacks.", "A communication gap between technical metrics and financial risk language.", "Engineers refuse to attend meetings."], ans: 1, exp: "الفجوة بين لغة الثغرات التقنية ولغة الأثر المالي (ALE/ROSI) التي يتخذ بها مجلس الإدارة قراراته." },
        { q: "How should security proposals be framed for executives?", opts: ["Only using raw CVE numbers.", "In terms of avoided downtime, compliance, and measurable risk reduction.", "By hiding implementation costs."], ans: 1, exp: "ربط الضابط الأمني بتقليل التوقف وحماية الامتثال يحوّل الأمن لممكّن استراتيجي." }
      ]
    },
    {
      id: "r13", level: "C1", title: "13. Human Factors and Psychological Safety in Safety-Critical Ops",
      text: "High-reliability organizations—ranging from aviation to electrical grid dispatch centers—discovered decades ago that punitive blame cultures inadvertently conceal early warning signs. When operators fear harsh reprimands for reporting near-misses, minor procedural deviations accumulate unseen until they align into catastrophic failure. Cultivating psychological safety does not imply lowering accountability; rather, it distinguishes honest human error from reckless negligence, encouraging rapid transparent reporting that strengthens systemic resilience.",
      vocab: [["punitive","عقابي"],["near-misses","حوادث وشيكة تم تداركها"],["reprimands","توبيخات / عقوبات"],["reckless negligence","إهمال متهوّر"]],
      qs: [
        { q: "Why do blame cultures endanger critical operations?", opts: ["They increase salary expenses.", "Employees hide near-misses, preventing early root-cause fixes.", "They eliminate all errors immediately."], ans: 1, exp: "ثقافة اللوم تدفع الموظفين لإخفاء الأخطاء الصغيرة حتى تتراكم وتتحول لكارثة." },
        { q: "Does psychological safety remove accountability?", opts: ["Yes, nobody is ever responsible.", "No; it separates honest mistakes from reckless negligence while encouraging transparency.", "Only for junior staff."], ans: 1, exp: "السلامة النفسية تفرّق بين الخطأ البشري غير المقصود وبين الإهمال المتعمّد." }
      ]
    },
    {
      id: "r14", level: "B2", title: "14. Active Recall vs. Passive Re-reading",
      text: "Highlighting textbooks and re-reading lecture slides feel remarkably productive because familiar sentences create an illusion of competence—a cognitive trap psychologists call fluency illusion. Yet controlled experiments consistently show that students who close their books and force themselves to retrieve answers from memory outperform passive re-readers by dramatic margins one week later. Effortful retrieval strengthens neural pathways precisely because it feels slightly uncomfortable in the moment.",
      vocab: [["illusion of competence","وهم الإتقان"],["controlled experiments","تجارب علمية مضبوطة"],["dramatic margins","فوارق كبيرة جداً"],["effortful retrieval","الاسترجاع النشط المجهِد"]],
      qs: [
        { q: "What is the 'fluency illusion'?", opts: ["Speaking too quickly in English.", "Mistaking familiarity during re-reading for genuine long-term mastery.", "Forgetting to highlight keywords."], ans: 1, exp: "الخلط بين ألفة النص أثناء إعادة القراءة وبين الحفظ والفهم الحقيقي." },
        { q: "Why does active recall feel harder yet work better?", opts: ["Because struggling to retrieve an answer physically strengthens memory pathways.", "Because textbooks are poorly written.", "Because it takes ten times longer."], ans: 0, exp: "بذل الجهد لاسترجاع المعلومة من الذاكرة هو بالضبط ما يرسّخ المسارات العصبية." }
      ]
    },
    {
      id: "r15", level: "C1", title: "15. Data Sovereignty and National Cloud Governance",
      text: "As nations digitize public utilities, healthcare records, and financial infrastructure, the physical jurisdiction in which data resides has emerged as a pillar of national sovereignty. Storing sensitive telemetry on offshore servers subjects critical operational datasets to foreign subpoenas, cross-border latency, and geopolitical disruption. Regulatory frameworks such as Saudi Arabia's Cloud Cybersecurity Controls (CCC) mandate in-kingdom data residency, customer-managed encryption keys, and rigorous cloud provider audits to reconcile digital agility with sovereign control.",
      vocab: [["jurisdiction","الولاية القضائية / النطاق القانوني"],["subpoenas","أوامر استدعاء قضائية"],["reconcile","يوفّق / يوازن بين"],["data residency","إقامة البيانات داخل حدود الدولة"]],
      qs: [
        { q: "Why does physical server location matter for national utilities?", opts: ["Offshore servers cannot run Linux.", "Data stored abroad may face foreign legal jurisdiction and geopolitical risk.", "Local servers need no electricity."], ans: 1, exp: "موقع الخادم يحدد القوانين الخاضعة لها البيانات ومستوى السيادة الوطنية." },
        { q: "What does NCA CCC aim to balance?", opts: ["Cloud innovation agility with national sovereignty and security control.", "Hardware price with screen brightness.", "Marketing budgets with HR hiring."], ans: 0, exp: "الموازنة بين مرونة الحوسبة السحابية وبين السيادة والأمن السيبراني." }
      ]
    },
    {
      id: "r16", level: "B2+", title: "16. The Art of Concise Technical Writing",
      text: "Many technical specialists mistakenly equate lengthy, jargon-laden prose with intellectual rigor. In practice, senior decision-makers rarely possess the bandwidth to decipher convoluted paragraphs buried beneath passive voice and redundant qualifiers. High-impact C1 executive writing puts the conclusion first—a structure popularized by management consultants as the Pyramid Principle—followed by crisp, evidence-backed supporting arguments where every verb carries concrete meaning.",
      vocab: [["jargon-laden","مثقل بالمصطلحات المعقّدة"],["bandwidth","السعة الذهنية / الوقت المتاح"],["convoluted","ملتوٍ ومعقّد"],["redundant qualifiers","صفات وحشو زائد"]],
      qs: [
        { q: "What is the core idea of the Pyramid Principle?", opts: ["Hiding the conclusion at the very end.", "Leading with the key conclusion, then supporting it with concise evidence.", "Writing at least ten pages for every memo."], ans: 1, exp: "البدء بالخلاصة التنفيذية أولاً ثم دعمها بالأدلة المركّزة." },
        { q: "Why should technical writers avoid convoluted prose?", opts: ["Because executives have limited time and value clarity over unnecessary complexity.", "Because short words are banned in C1.", "Because passive voice is grammatically incorrect."], ans: 0, exp: "الوضوح والإيجاز الدقيق هما علامة الكتابة التنفيذية المتقدمة بمستوى C1." }
      ]
    },
    {
      id: "r17", level: "B2", title: "17. Urban Microgrids and Energy Resilience",
      text: "Extreme weather events have exposed the fragility of centralized power transmission lines stretching hundreds of kilometers across harsh terrain. Urban microgrids—localized clusters of solar generation, storage, and controllable loads—offer a resilient complement: during normal operation they synchronize seamlessly with the main grid, yet when a major disturbance strikes, they automatically 'island' themselves to keep hospitals, water desalination plants, and emergency communications powered without interruption.",
      vocab: [["fragility","هشاشة"],["harsh terrain","تضاريس قاسية"],["synchronize seamlessly","يتزامن بسلاسة تامة"],["island themselves","يعزل نفسه للعمل مستقلاً"]],
      qs: [
        { q: "What does it mean when a microgrid 'islands' itself?", opts: ["It shuts down completely.", "It disconnects from the main grid during a fault to keep critical local sites powered.", "It moves offshore."], ans: 1, exp: "العزل التلقائي للشبكة المصغّرة لاستمرار تغذية المستشفيات والمنشآت الحيوية أثناء الأعطال." },
        { q: "Which facilities benefit most from microgrid resilience?", opts: ["Hospitals, water plants, and emergency communications.", "Only shopping billboards.", "Abandoned warehouses."], ans: 0, exp: "المنشآت الحرجة كالمستشفيات ومحطات التحلية والاتصالات الطارئة." }
      ]
    },
    {
      id: "r18", level: "C1", title: "18. Algorithmic Transparency vs. Proprietary Innovation",
      text: "As artificial intelligence models increasingly govern credit scoring, grid load dispatch, and cybersecurity anomaly detection, regulators face a delicate tension between explainability and competitive secrecy. Deep neural networks often achieve superior predictive accuracy precisely through millions of non-linear weights that defy straightforward human explanation. Mandating full source disclosure might stifle commercial R&D; yet deploying opaque 'black-box' systems in critical infrastructure without auditable guardrails invites catastrophic blind spots.",
      vocab: [["explainability","القابلية للتفسير والشرح"],["stifle","يخنق / يثبّط"],["guardrails","ضوابط وحواجز أمان"],["blind spots","نقاط عمياء"]],
      qs: [
        { q: "What regulatory tension does the passage analyze?", opts: ["Balancing AI transparency/auditability against commercial innovation secrecy.", "Replacing electricity with AI.", "Banning all neural networks."], ans: 0, exp: "التوازن الدقيق بين شفافية الذكاء الاصطناعي في البنية الحرجة وحماية الابتكار التجاري." },
        { q: "Why are deep neural networks difficult to explain?", opts: ["They use millions of complex non-linear weights.", "They do not use mathematics.", "They run without data."], ans: 0, exp: "اعتمادها على ملايين الأوزان غير الخطية يصعّب تفسير قراراتها ببساطة." }
      ]
    },
    {
      id: "r19", level: "B2+", title: "19. Deep Work in an Economy of Fragmented Attention",
      text: "Every unscheduled notification imposes a hidden tax psychologists call 'attention residue': even after glancing at a message for merely five seconds, a portion of working memory lingers on the interruption for up to twenty minutes. Consequently, knowledge workers who constantly toggle between chat apps and complex engineering tasks rarely achieve the sustained cognitive depth required to master difficult disciplines. Scheduling protected, notification-free blocks—such as disciplined late-night study sessions—recovers hours of high-value intellectual output.",
      vocab: [["attention residue","بقايا التشتت الذهني"],["lingers","يبقى عالقاً"],["toggle between","يتنقّل باستمرار بين"],["sustained cognitive depth","عمق ذهني متواصل"]],
      qs: [
        { q: "What is 'attention residue'?", opts: ["Memory lost during sleep.", "Mental distraction that persists for minutes even after a brief notification check.", "Eye strain from dark mode."], ans: 1, exp: "أثر التشتت الذي يظل عالقاً في الذاكرة العاملة حتى بعد إغلاق الإشعار." },
        { q: "How does the author recommend recovering deep cognitive output?", opts: ["By keeping notifications on silent vibrate.", "By carving out protected, interruption-free focus blocks.", "By multitasking faster."], ans: 1, exp: "تخصيص فترات تركيز محمية بالكامل من الإشعارات." }
      ]
    },
    {
      id: "r20", level: "C1", title: "20. Third-Party Risk Management in Critical Infrastructure",
      text: "An organization's security posture is only as robust as its least mature supplier. Even utilities boasting world-class internal SOC operations have suffered severe compromises when attackers pivoted through compromised HVAC contractors, remote maintenance vendors, or billing software providers. Mature Third-Party Risk Management (TPRM) therefore extends governance beyond internal walls through pre-contract security assessments, strict right-to-audit clauses, time-bound privileged access, and continuous vendor telemetry monitoring.",
      vocab: [["boasting","يتمتّع / يفتخر بـ"],["pivoted through","تسلّل وانتقل عبر"],["right-to-audit clauses","بنود حق التدقيق التعاقدية"],["time-bound","مقيّد بوقت محدد"]],
      qs: [
        { q: "Why can a mature utility still be breached via suppliers?", opts: ["Attackers pivot through less-secure third-party vendors with network access.", "Internal SOC teams never monitor firewalls.", "Suppliers write all operating systems."], ans: 0, exp: "المهاجمون يستغلون الحلقة الأضعف (الموردين) للتسلل إلى المؤسسات القوية." },
        { q: "Which measure belongs to mature TPRM?", opts: ["Permanent shared vendor passwords.", "Right-to-audit clauses and time-bound vendor access.", "Skipping vendor security checks to save time."], ans: 1, exp: "بنود حق التدقيق وتقييد صلاحيات الموردين بوقت محدد." }
      ]
    },
    {
      id: "r21", level: "B2", title: "21. Why Spoken Fluency Differs from Academic Literacy",
      text: "Many professionals communicate effortlessly in meetings yet stumble when confronted with a dense 800-word analytical report. Linguists explain this divergence through the distinction between BICS (Basic Interpersonal Communicative Skills) and CALP (Cognitive Academic Language Proficiency). Everyday dialogue relies heavily on shared context, tone of voice, and high-frequency verbs; academic reading, by contrast, packs abstract concepts into nominalizations, subordinate clauses, and low-frequency vocabulary that must be decoded solely from the page.",
      vocab: [["divergence","تباين / اختلاف"],["nominalizations","تحويل الأفعال لأسماء مجردة"],["subordinate clauses","جمل فرعية تابعة"],["decoded","يُفكّك معناها بدقة"]],
      qs: [
        { q: "What explains high speaking/listening scores paired with lower reading scores?", opts: ["The gap between conversational fluency (BICS) and dense academic literacy (CALP).", "Lack of intelligence.", "Poor eyesight."], ans: 0, exp: "الفرق اللغوي المعروف بين طلاقة المحادثة اليومية وبين القراءة الأكاديمية الكثيفة!" },
        { q: "Why is academic prose denser than speech?", opts: ["It relies on tone of voice.", "It uses abstract nominalizations and complex subordinate structures without visual cues.", "It contains fewer words."], ans: 1, exp: "النصوص الأكاديمية تكثّف الأفكار المجردة بدون إشارات صوتية أو بصرية." }
      ]
    },
    {
      id: "r22", level: "B2+", title: "22. Network Segmentation and Lateral Movement Containment",
      text: "Once an adversary establishes an initial foothold on a single corporate laptop, their next objective is almost invariably lateral movement—probing internal subnets to locate domain controllers, backup repositories, or industrial control interfaces. Flat networks inadvertently hand attackers an unobstructed highway. By enforcing strict VLAN segmentation, internal firewalls, and east-west traffic inspection, defenders drastically shrink the blast radius, turning what might have been an enterprise-wide catastrophe into an isolated, manageable ticket.",
      vocab: [["initial foothold","موطئ قدم أولي"],["invariably","دائماً / بلا استثناء"],["unobstructed highway","طريق سريع بلا عوائق"],["blast radius","نطاق الضرر / الانفجار"]],
      qs: [
        { q: "Why are flat networks dangerous after an initial breach?", opts: ["They block legitimate email.", "They let attackers move freely across internal systems.", "They consume extra RAM."], ans: 1, exp: "الشبكة المسطّحة غير المجزّأة تسمح بالحركة الجانبية السريعة نحو الأنظمة الحساسة." },
        { q: "What does 'shrinking the blast radius' achieve?", opts: ["Containing an incident to one small segment instead of the whole company.", "Increasing Wi-Fi speed.", "Removing all VLANs."], ans: 0, exp: "حصر أثر الاختراق في قطاع صغير ومنع تحوّله لكارثة شاملة." }
      ]
    },
    {
      id: "r23", level: "C1", title: "23. The Paradox of Choice in Personal Productivity",
      text: "Abundance of options is intuitively celebrated as freedom, yet behavioral economists have repeatedly shown that excessive choice induces decision paralysis and post-decision regret. A student opening a study portal cluttered with fifty competing buttons expends precious executive energy deciding where to begin rather than executing the work itself. Curated constraints—surfacing a single unambiguous priority for the current hour—paradoxically liberate willpower and dramatically elevate completion rates.",
      vocab: [["decision paralysis","شلل اتخاذ القرار"],["executive energy","طاقة اتخاذ القرار الذهنية"],["curated constraints","قيود منتقاة بذكاء"],["paradoxically","على نحو مفارق"]],
      qs: [
        { q: "How do too many options undermine study consistency?", opts: ["They drain willpower on choosing instead of executing.", "They make internet browsers crash.", "They lower reading speed directly."], ans: 0, exp: "كثرة الخيارات تستنزف طاقة القرار قبل بدء المذاكرة الفعلية." },
        { q: "Why do 'curated constraints' improve completion?", opts: ["They remove all learning materials.", "They highlight one clear immediate mission, conserving mental energy.", "They force longer hours."], ans: 1, exp: "إبراز مهمة واحدة واضحة للّحظة الحالية يحفظ الطاقة للتنفيذ." }
      ]
    },
    {
      id: "r24", level: "C1", title: "24. Cloud Shared Responsibility: Where Breaches Actually Happen",
      text: "Enterprise migrations to public cloud platforms frequently stumble over a deceptively simple misunderstanding: assuming that the cloud vendor secures everything by default. Under the Shared Responsibility Model, providers safeguard the underlying physical data centers, hypervisors, and hardware infrastructure—security 'of' the cloud—whereas customers remain squarely accountable for identity configuration, encryption policies, network ACLs, and data classification—security 'in' the cloud. Overwhelmingly, high-profile cloud leaks trace back not to vendor flaws, but to misconfigured customer buckets and overly permissive IAM roles.",
      vocab: [["deceptively simple","بسيط ظاهرياً لكنه مخادع"],["squarely accountable","مسؤول مسؤولية مباشرة وكاملة"],["overwhelmingly","بشكل ساحق / في الأغلب الأعم"],["overly permissive","متساهل أكثر من اللازم في الصلاحيات"]],
      qs: [
        { q: "What is the customer's responsibility in the cloud?", opts: ["Guarding physical server racks.", "Managing identities, IAM roles, encryption, and access configurations.", "Manufacturing CPUs."], ans: 1, exp: "العميل مسؤول عن الهويات والصلاحيات وإعدادات التشفير والبيانات داخل السحابة." },
        { q: "What causes most major cloud data leaks?", opts: ["Customer misconfigurations and excessive IAM permissions.", "Power outages at data centers.", "Missing monitor cables."], ans: 0, exp: "أخطاء الإعدادات والصلاحيات المفرطة من جهة العميل." }
      ]
    },
    {
      id: "r25", level: "B2+", title: "25. Spaced Repetition and the Mathematics of Forgetting",
      text: "In 1885, German psychologist Hermann Ebbinghaus plotted the now-famous forgetting curve, demonstrating that newly memorized facts decay exponentially within the first seventy-two hours unless reinforced. Spaced Repetition Systems (SRS) invert this biological decay into an algorithmic advantage: by prompting review at the precise moment a memory is poised to fade—expanding intervals from one day to four, ten, and thirty days—learners achieve near-permanent recall with a fraction of the total study time.",
      vocab: [["decay exponentially","يتلاشى بشكل متسارع (أُسّي)"],["poised to fade","على وشك التلاشي"],["fraction of","جزء بسيط من"],["reinforced","مُعزَّز بالمراجعة"]],
      qs: [
        { q: "When does the steepest forgetting occur according to Ebbinghaus?", opts: ["After six months.", "Within the first 72 hours if unreviewed.", "Only during exams."], ans: 1, exp: "أشد تراجع للذاكرة يحدث خلال أول 72 ساعة دون مراجعة." },
        { q: "How does SRS save study time?", opts: ["By scheduling reviews right before forgetting occurs and stretching intervals.", "By skipping difficult words.", "By repeating easy cards every hour."], ans: 0, exp: "توقيت المراجعة قبيل النسيان وتوسيع الفترات يضمن ثباتاً عالياً بأقل وقت." }
      ]
    },
    {
      id: "r26", level: "C1", title: "26. Digital Twins in Power Transmission Engineering",
      text: "A digital twin is far more than a static three-dimensional rendering of a power substation; it is a living virtual replica continuously synchronized with physical assets via real-time telemetry sensors. By simulating extreme summer peak loads, equipment aging, or cyber-physical fault scenarios inside the virtual twin first, grid engineers can validate contingency plans and optimize dispatch strategies without risking a single megawatt of live customer supply.",
      vocab: [["virtual replica","نسخة افتراضية مطابقة"],["peak loads","أحمال الذروة"],["cyber-physical fault","عطل سيبراني-فيزيائي"],["contingency plans","خطط الطوارئ والبدائل"]],
      qs: [
        { q: "How does a digital twin differ from a simple 3D model?", opts: ["It is continuously fed live sensor data from physical equipment.", "It is printed on paper.", "It cannot run simulations."], ans: 0, exp: "التوأم الرقمي مرتبط لحظياً بحساسات المعدات الحقيقية وليس مجرد رسم ثابت." },
        { q: "What key benefit does simulating faults in a digital twin provide?", opts: ["Testing contingency plans safely with zero risk to live electricity supply.", "Eliminating physical substations.", "Lowering sensor accuracy."], ans: 0, exp: "اختبار خطط الطوارئ بأمان تام دون مخاطرة بانقطاع الكهرباء الفعلية." }
      ]
    },
    {
      id: "r27", level: "C1", title: "27. Navigating Ambiguity in Executive Leadership",
      text: "Junior technical roles reward finding the single deterministic answer to a well-defined specification. Senior leadership, however, operates almost exclusively in the realm of ambiguity, where data is incomplete, stakeholder incentives conflict, and waiting for 100% certainty equates to forfeiting the opportunity. Effective leaders cultivate 'probabilistic judgment': making reversible decisions swiftly with seventy percent of the facts, while reserving exhaustive deliberation for irreversible, high-consequence architectural commitments.",
      vocab: [["deterministic","حتمي (إجابة واحدة محددة)"],["forfeiting","التفريط بـ / خسارة"],["probabilistic judgment","حكم احتمالي مدروس"],["exhaustive deliberation","تداول وتمحيص شامل"]],
      qs: [
        { q: "How does senior leadership differ from junior engineering?", opts: ["Leaders must decide amid incomplete data and competing priorities.", "Leaders never look at technical facts.", "Junior engineers make irreversible board decisions."], ans: 0, exp: "القيادة تتعامل مع الغموض والبيانات الناقصة وتوازن بين القرارات القابلة للتراجع وغير القابلة له." },
        { q: "When should leaders invest in exhaustive analysis?", opts: ["For every minor email.", "For irreversible, high-consequence commitments.", "Never."], ans: 1, exp: "التمحيص الطويل يُخصّص للقرارات المصيرية التي لا يمكن التراجع عنها." }
      ]
    },
    {
      id: "r28", level: "B2+", title: "28. Threat Intelligence: Turning Raw Alerts into Actionable Defense",
      text: "Security Operations Centers seldom suffer from a shortage of data; rather, they drown in tens of thousands of daily low-fidelity alerts—a condition termed alert fatigue. Threat intelligence transforms this noise into prioritized defense by enriching raw indicators of compromise (IoCs) with adversary tactics, techniques, and procedures (TTPs) mapped to frameworks like MITRE ATT&CK. Knowing not merely 'what' IP pinged a firewall, but 'how' a specific threat group targets energy utilities, enables proactive threat hunting before damage occurs.",
      vocab: [["low-fidelity","منخفض الدقة والموثوقية"],["alert fatigue","إرهاق التنبيهات"],["enriching","إثراء البيانات بالسياق"],["proactive threat hunting","الصيد الاستباقي للتهديدات"]],
      qs: [
        { q: "What is the main operational challenge facing many SOCs?", opts: ["Having zero logs.", "Alert fatigue caused by overwhelming low-fidelity alerts.", "Too few monitors."], ans: 1, exp: "إرهاق التنبيهات الناتج عن سيل هائل من الإنذارات منخفضة الدقة." },
        { q: "How does MITRE ATT&CK help defenders?", opts: ["By mapping attacker behaviors (TTPs) to enable proactive hunting.", "By replacing encryption.", "By deleting firewall logs."], ans: 0, exp: "فهم تكتيكات وأساليب المهاجمين يسمح بالصيد الاستباقي قبل وقوع الضرر." }
      ]
    },
    {
      id: "r29", level: "C1", title: "29. The Longevity of Foundational Computer Science Principles",
      text: "Frameworks and programming languages rise and fade with dizzying velocity, tempting newcomers to chase every fleeting library while neglecting core fundamentals. Yet engineers who deeply internalize operating systems, networking protocols, discrete mathematics, and cryptographic primitives discover a remarkable compounding advantage: new tools appear merely as fresh variations on timeless abstractions. Investing in foundational mastery insulates a career against technological churn and accelerates adaptation across decades.",
      vocab: [["dizzying velocity","سرعة مذهلة"],["fleeting","عابر / قصير الأمد"],["compounding advantage","ميزة تراكمية متصاعدة"],["technological churn","التقلّب التقني السريع"]],
      qs: [
        { q: "Why do CS fundamentals offer a 'compounding advantage'?", opts: ["They stay relevant across decades and make learning new tools much faster.", "They prevent programmers from learning new frameworks.", "They eliminate the need for exams."], ans: 0, exp: "الأساسيات (الشبكات، أنظمة التشغيل، التشفير) تبقى ثابتة وتسرّع استيعاب أي تقنية حديثة." },
        { q: "What does 'insulates a career against technological churn' mean?", opts: ["Protects one's career stability even as trendy tools rapidly change.", "Works only in hardware factories.", "Refuses to upgrade software."], ans: 0, exp: "تحمي مسارك المهني من تقلّب الأدوات السريعة." }
      ]
    },
    {
      id: "r30", level: "C1+", title: "30. Vision 2030 and the Convergence of Energy, Cyber, and Global Talent",
      text: "Large-scale national transformations succeed not solely through capital expenditure, but through the cultivation of multidisciplinary human capital. As Saudi Arabia expands renewable power generation, smart industrial cities, and sovereign digital infrastructure under Vision 2030, demand has surged for homegrown specialists who seamlessly unite computer science rigor, operational energy experience, regulatory GRC fluency, and global communicative reach. Rarely in modern industrial history have technical depth and cross-cultural leadership converged so decisively for a rising generation of engineers.",
      vocab: [["capital expenditure","الإنفاق الرأسمالي"],["multidisciplinary","متعدد التخصصات"],["homegrown specialists","كفاءات وطنية متخصصة"],["converged so decisively","تلاقت بهذا الشكل الحاسم"]],
      qs: [
        { q: "What does the author identify as essential alongside capital investment?", opts: ["Multidisciplinary human capital uniting tech, energy, GRC, and global communication.", "Importing all software permanently.", "Focusing strictly on one narrow skill."], ans: 0, exp: "الكفاءات الوطنية متعددة التخصصات التي تجمع التقنية والطاقة والحوكمة والتواصل العالمي." },
        { q: "Notice the C1 grammar in the final sentence ('Rarely in modern industrial history have...'). What structure is used?", opts: ["Negative Inversion for strong C1 emphasis.", "Simple past tense.", "Zero conditional."], ans: 0, exp: "القلب النحوي (Rarely... have) — أقوى بصمة أسلوبية لمستوى C1 المتقدم!" }
      ]
    }
  ];

  // 100 REAL, DISTINCT C1 GRAMMAR, COLLOCATION, INVERSION, CONDITIONAL & DISCOURSE DRILLS
  const BASE_DRILLS = [
    ["Rarely ______ critical grids faced such sophisticated threats.", ["have", "has", "did"], 0, "بعد Rarely نقلب الفعل المساعد (have) قبل الفاعل الجمع."],
    ["Not only ______ the breach quickly, but they also hardened the VLAN.", ["did they contain", "they contained", "contained they"], 0, "بعد Not only في البداية نستخدم القلب: did + فاعل + مصدر."],
    ["These compensating controls significantly ______ residual risk.", ["mitigate", "make small", "lessen down"], 0, "mitigate risk هي المتلازمة التنفيذية المعتمدة في C1."],
    ["If the vendor had enabled MFA last week, the account ______ compromised right now.", ["would not be", "will not be", "would not have been"], 0, "شرط مختلط (ماضي أثّر على الحاضر right now): would + مصدر."],
    ["______ the audit findings, immediate OT segmentation is warranted.", ["In light of", "Because of this", "About"], 0, "In light of = في ضوء (رابط أكاديمي C1 رفيع)."],
    ["______ the Cisco ACL rules, the engineer blocked port 502.", ["Having reviewed", "Reviewing was", "Reviewed by"], 0, "Having + التصريف الثالث تعبّر عن حدث مكتمل سبق الرئيسي."],
    ["Seldom ______ an executive report require more than two pages.", ["does", "do", "is"], 0, "Seldom + does + فاعل مفرد + مصدر (قلب نحوي C1)."],
    ["Little ______ that the supplier's account had already been breached.", ["did they realize", "they realized", "realized they"], 0, "Little did they realize = لم يكونوا يدركون قط (أسلوب C1 راقٍ)."],
    ["We must ______ the gap between technical teams and board members.", ["bridge", "close over", "fix up"], 0, "bridge the gap = يسد الفجوة (متلازمة لفظية دقيقة)."],
    ["Had we deployed a Data Diode earlier, the outage ______ prevented.", ["would have been", "will be", "was"], 0, "الشرط الثالث المقلوب بدون If: Had we... → would have been."],
    ["It is high time the organization ______ its legacy firewall policies.", ["overhauled", "overhauls", "will overhaul"], 0, "بعد It is high time نستخدم الماضي البسيط للتأكيد (C1)."],
    ["______ being cost-effective, the solution improves grid resilience.", ["Besides", "Despite", "Although"], 0, "Besides + ing = بالإضافة إلى (معنى إيجابي مضاف)."],
    ["______ the tight deadline, the CS senior excelled in all six courses.", ["Notwithstanding", "Even", "However"], 0, "Notwithstanding = على الرغم من (مستوى C1 رسمي جداً)."],
    ["No sooner ______ the patch been applied than normal traffic resumed.", ["had", "was", "did"], 0, "التركيب الثابت في C1: No sooner had ... than ..."],
    ["The report ______ serious doubts on the vendor's compliance claims.", ["casts", "throws up", "puts down"], 0, "cast doubt on = يثير شكوكاً حول (متلازمة C1 شهيرة)."],
    ["Were the substation to lose power, backup batteries ______ instantly.", ["would engage", "will engage", "engaged"], 0, "شرط ثانٍ رسمي مقلوب: Were + فاعل + to + مصدر."],
    ["We need to ______ the root cause before restarting the server.", ["pinpoint", "look out", "do find"], 0, "pinpoint = يحدد بدقة متناهية (أقوى من find)."],
    ["Under no circumstances ______ shared admin credentials be used.", ["should", "are", "must not"], 0, "Under no circumstances + فعل مساعد + فاعل (قلب نحوي)."],
    ["The new NCA guidelines ______ a profound impact on OT operations.", ["exert", "do", "make on"], 0, "exert an impact/influence = يُحدث أثراً عميقاً (C1)."],
    ["What distinguishes a C1 writer ______ precision under pressure.", ["is", "are", "were"], 0, "جملة مشقوقة (Cleft sentence): What ... is ... للتوكيد."],
    ["Hardly had the alarm sounded ______ the SOC team isolated the host.", ["when", "than", "that"], 0, "التركيب الثابت: Hardly had ... when ... (بينما No sooner مع than)."],
    ["The evidence is ______ compelling to ignore.", ["far too", "much very", "so very"], 0, "far too + صفة + to = أكثر من اللازم بحيث لا يمكن تجاهله."],
    ["He spoke so persuasively ______ win immediate board approval.", ["as to", "for to", "that to"], 0, "so + ظرف + as to + مصدر (أسلوب رسمي C1)."],
    ["The policy was drafted with a view ______ reducing insider risk.", ["to", "for", "of"], 0, "with a view to + V-ing = بهدف (دائماً يتبعها to + ing!)."],
    ["Much ______ I admire speed, accuracy takes precedence in audits.", ["as", "like", "so"], 0, "Much as = على الرغم من أنني (تعبير C1 أنيق جداً)."]
  ];

  // Expand cleanly to 100 distinct C1 drills covering Collocations, Academic Verbs, Connectors & Grammar
  const EXTRA_PAIRS = [
    ["alleviate", "تخفيف", "The battery bank helps ______ peak evening load.", ["alleviate", "make less", "drop down"]],
    ["bolster", "تعزيز وتقوية", "Multi-factor authentication will ______ perimeter defense.", ["bolster", "do strong", "upkeep"]],
    ["curb", "كبح / الحد من", "Strict ACLs effectively ______ unauthorized lateral movement.", ["curb", "stop down", "hold off"]],
    ["warrant", "يستدعي / يبرّر", "These anomalous logs ______ an immediate forensic review.", ["warrant", "ask for", "need up"]],
    ["underscore", "يؤكّد ويبرز", "Recent incidents ______ the urgency of NCA OTCC compliance.", ["underscore", "line up", "say loud"]],
    ["corroborate", "يؤيّد بالدليل", "SIEM logs ______ the operator's initial timeline.", ["corroborate", "agree on", "tell true"]],
    ["disseminate", "نشر وتعميم", "CISA rapidly ______ critical vulnerability advisories.", ["disseminate", "spread out", "give all"]],
    ["preclude", "يحول دون / يمنع مسبقاً", "Hardware data diodes ______ any reverse traffic into OT.", ["preclude", "stop back", "ban out"]],
    ["reconcile", "يوفّق بين", "Leaders must ______ rapid innovation with sovereign security.", ["reconcile", "mix up", "match on"]],
    ["scrutinize", "يدقّق بعمق", "Auditors carefully ______ privileged SAP SU01 accounts.", ["scrutinize", "watch in", "see hard"]],
    ["streamline", "يبسّط ويسرّع", "Automated playbooks ______ midnight incident containment.", ["streamline", "make easy", "run fast"]],
    ["substantiate", "يثبت بالدليل القاطع", "Packet captures ______ the suspected data exfiltration.", ["substantiate", "proof up", "say real"]],
    ["supersede", "يحلّ محلّ / يلغي السابق", "SY0-701 officially ______ the older SY0-601 blueprint.", ["supersedes", "goes over", "puts out"]],
    ["tackle", "يعالج بحزم", "Our roadmap will systematically ______ reading speed.", ["tackle", "hit on", "do solve"]],
    ["unprecedented", "غير مسبوق", "Energy utilities face an ______ pace of digitalization.", ["unprecedented", "never saw", "first-time"]],
    ["viable", "عملي وقابل للتطبيق", "A hybrid cloud architecture proved the most ______ option.", ["viable", "doable", "working"]],
    ["stringent", "صارم ودقيق", "Critical infrastructure demands ______ access controls.", ["stringent", "hard-tight", "heavy"]],
    ["negligible", "ضئيل لا يُذكر", "The latency added by TLS 1.3 is practically ______.", ["negligible", "tiny-zero", "smallish"]],
    ["paramount", "في غاية الأهمية", "Grid availability remains of ______ importance in OT.", ["paramount", "top-most", "biggest"]],
    ["ubiquitous", "منتشر في كل مكان", "Encrypted APIs have become ______ across enterprise IT.", ["ubiquitous", "everywhere-in", "commoned"]],
    ["conducive", "مُهيّئ ومساعد على", "A quiet, notification-free desk is ______ to deep focus.", ["conducive", "helpful-for", "gooding"]],
    ["detrimental", "ضارّ ومؤذٍ", "Chronic sleep loss is ______ to analytical reading.", ["detrimental", "bad-making", "harming"]],
    ["pivotal", "محوري وحاسم", "December 2027 marks a ______ milestone in Faisal's career.", ["pivotal", "turning-up", "mainest"]],
    ["resilient", "مرن وقادر على الصمود", "Segmented microgrids build a more ______ power network.", ["resilient", "tough-back", "stronged"]],
    ["comprehensive", "شامل ومتكامل", "The panel requested a ______ post-incident assessment.", ["comprehensive", "all-in", "fullest"]]
  ];

  const EXTRA_GRAMMAR = [
    ["Provided that", "بشرط أن", "______ all vendor ports are closed, the audit will pass.", ["Provided that", "Providing of", "Unless that"]],
    ["Whereas", "في حين أن", "IT prioritizes confidentiality, ______ OT prioritizes availability.", ["whereas", "however", "despite"]],
    ["Consequently", "وبناءً عليه / نتيجةً لذلك", "The key leaked; ______, all certificates were revoked.", ["consequently", "although", "nevertheless"]],
    ["Nevertheless", "ومع ذلك", "The exam was rigorous; ______, he achieved an impressive score.", ["nevertheless", "therefore", "moreover"]],
    ["Furthermore", "علاوةً على ذلك", "MFA blocks phishing; ______, it satisfies NCA ECC 2-2.", ["furthermore", "otherwise", "instead"]],
    ["Albeit", "وإن كان / ولو بشكل", "The patch resolved the flaw, ______ with a brief reboot.", ["albeit", "although was", "despite of"]],
    ["Insofar as", "بقدر ما", "Automation helps ______ it is paired with human oversight.", ["insofar as", "as far of", "so much that"]],
    ["Lest", "لئلا / خشية أن", "Encrypt backups offline ______ ransomware corrupt them.", ["lest", "unless not", "for not"]],
    ["On account of", "بسبب (رسمي C1)", "The cutover was delayed ______ extreme summer demand.", ["on account of", "because", "due that"]],
    ["By virtue of", "بفضل / بحكم", "He leads audits ______ his hands-on SAP and Cisco background.", ["by virtue of", "by mean of", "thanks of"]],
    ["Irrespective of", "بغض النظر عن", "Zero Trust verifies every request ______ its network origin.", ["irrespective of", "without care", "regardless from"]],
    ["Prior to", "قبل (أكاديمي C1)", "Verify SHA-256 hashes ______ deploying PLC firmware.", ["prior to", "before of", "earlier than"]],
    ["Subsequent to", "عقب / بعد", "______ the tabletop drill, response time dropped by 40%.", ["Subsequent to", "After of", "Following to"]],
    ["In conjunction with", "بالتعاون / بالتكامل مع", "NCA OTCC works ______ NIST SP 800-82 best practices.", ["in conjunction with", "together of", "joined by"]],
    ["Pertaining to", "المتعلّق بـ", "All logs ______ privileged logins are retained for a year.", ["pertaining to", "pertained of", "relating at"]],
    ["Should you require", "إذا احتجت (شرط أول مقلوب C1)", "______ further telemetry data, contact the SOC lead.", ["Should you require", "If should you require", "Would you require"]],
    ["Only after", "فقط بعد (قلب نحوي C1)", "______ the logs were correlated did the intrusion surface.", ["Only after", "After only", "Only when did"]],
    ["Not until", "ليس حتى (قلب نحوي C1)", "______ 2027 will the full five-language track resume.", ["Not until", "Until not", "Not before did"]],
    ["So severe was", "بلغت شدته حدّاً (قلب نحوي C1)", "______ the breach that regulators ordered an immediate audit.", ["So severe was", "So severe it was", "Such severe was"]],
    ["Such was", "كان من شدة (قلب نحوي C1)", "______ his discipline that he mastered both CS and C1 English.", ["Such was", "So was", "That was"]],
    ["Be that as it may", "ومهما يكن من أمر", "______, operational safety must never be compromised.", ["Be that as it may", "Being that may", "Be it as may"]],
    ["Needless to say", "وغنيّ عن القول", "______, unpatched edge firewalls pose an unacceptable risk.", ["Needless to say", "No need saying", "Needlessly say"]],
    ["By and large", "بشكل عام / إجمالاً", "______, the migration to S/4HANA proceeded smoothly.", ["By and large", "In and large", "By the large"]],
    ["To all intents and purposes", "في واقع الأمر / عملياً", "Without MFA, a leaked password is ______ a full breach.", ["to all intents and purposes", "for all intent purpose", "by all intents"]],
    ["In no way", "بأي حال من الأحوال (قلب نحوي)", "______ does rapid reading imply skipping key qualifiers.", ["In no way", "No way in", "In not way"]]
  ];

  // Add 25 executive writing & reading comprehension precision drills to hit exact 100
  const EXTRA_EXEC = [
    ["Choose the sharpest C1 upgrade for 'make sure':", ["ensure", "make certain of", "do sure"], 0, "ensure فعل أكاديمي وتنفيذي مباشر بمستوى C1."],
    ["Choose the sharpest C1 upgrade for 'find out':", ["ascertain", "get know", "see out"], 0, "ascertain = يتحقق ويتأكد بدقة."],
    ["Choose the sharpest C1 upgrade for 'get rid of':", ["eradicate", "throw off", "take away"], 0, "eradicate = يستأصل (تُستخدم كثيراً في الاستجابة للحوادث)."],
    ["Choose the sharpest C1 upgrade for 'a lot of':", ["a plethora of", "many much", "big lots of"], 0, "a plethora of / substantial = بديل C1 راقٍ لـ a lot of."],
    ["Choose the sharpest C1 upgrade for 'bad effect':", ["adverse impact", "bad result", "ugly outcome"], 0, "adverse impact = أثر سلبي (تعبير قيادي معتمد)."],
    ["Choose the sharpest C1 upgrade for 'very important':", ["indispensable", "super big", "much needed"], 0, "indispensable = لا غنى عنه."],
    ["Choose the sharpest C1 upgrade for 'use a plan':", ["implement a strategy", "do a plan", "make use plan"], 0, "implement a strategy متلازمة تنفيذية متقنة."],
    ["Choose the sharpest C1 upgrade for 'fix a problem':", ["remediate a vulnerability", "repair a bad", "mend an issue"], 0, "remediate = يعالج ثغرة أو خللاً جذرياً."],
    ["Choose the sharpest C1 upgrade for 'check closely':", ["audit rigorously", "see carefully", "look tight"], 0, "audit rigorously = يدقّق بصرامة."],
    ["Choose the sharpest C1 upgrade for 'stop something happening':", ["preempt", "block off", "close out"], 0, "preempt = يستبق ويمنع وقوع الأمر قبل حدوثه."],
    ["Choose the sharpest C1 upgrade for 'make stronger':", ["fortify", "add muscle", "push up"], 0, "fortify = يحصّن ويقوّي."],
    ["Choose the sharpest C1 upgrade for 'show clearly':", ["elucidate", "point bright", "tell plain"], 0, "elucidate = يوضّح ويجلو الغموض."],
    ["Choose the sharpest C1 upgrade for 'happening at the same time':", ["concurrent", "same-timed", "togetherly"], 0, "concurrent = متزامن."],
    ["Choose the sharpest C1 upgrade for 'cannot be avoided':", ["inevitable", "unstoppable", "must-happen"], 0, "inevitable = حتمي لا مفر منه."],
    ["Choose the sharpest C1 upgrade for 'short-lived':", ["ephemeral", "quick-gone", "tiny-time"], 0, "ephemeral = عابر / مؤقت (تُستخدم أيضاً في ephemeral keys بالتشفير!)."],
    ["Choose the sharpest C1 upgrade for 'make faster':", ["expedite", "speed up fast", "rush on"], 0, "expedite = يعجّل ويسرّع الإجراء رسمياً."],
    ["Choose the sharpest C1 upgrade for 'give a reason for':", ["justify", "tell why", "say because"], 0, "justify = يبرّر بالأدلة."],
    ["Choose the sharpest C1 upgrade for 'work together smoothly':", ["synergize", "mix nicely", "team good"], 0, "synergize / integrate seamlessly = يتكامل بسلاسة."],
    ["Choose the sharpest C1 upgrade for 'careful with details':", ["meticulous", "slow-looking", "neat-eyed"], 0, "meticulous = دقيق ومنتبه لأصغر التفاصيل."],
    ["Choose the sharpest C1 upgrade for 'clear and brief':", ["succinct", "short-clear", "tiny-said"], 0, "succinct = موجز ووافٍ ودقيق (صفة الكتابة C1 المثالية)."],
    ["Choose the sharpest C1 upgrade for 'make worse':", ["exacerbate", "do badder", "worsen up"], 0, "exacerbate = يفاقم المشكلة."],
    ["Choose the sharpest C1 upgrade for 'very different':", ["disparate", "far-other", "unlike-all"], 0, "disparate = متباين ومختلف جذرياً."],
    ["Choose the sharpest C1 upgrade for 'growing rapidly':", ["burgeoning", "fast-big", "up-sizing"], 0, "burgeoning = نامٍ ومزدهر بسرعة."],
    ["Choose the sharpest C1 upgrade for 'main point':", ["crux", "center-bit", "head-word"], 0, "the crux of the matter = لبّ وجوهر الموضوع."],
    ["Choose the sharpest C1 upgrade for 'proven by real data':", ["empirical", "real-checked", "fact-seen"], 0, "empirical = تجريبي ومثبت بالبيانات الواقعية."]
  ];

  const ALL_DRILLS = [
    ...BASE_DRILLS.map(([q, opts, ans, exp]) => ({ q, opts, ans, exp })),
    ...EXTRA_PAIRS.map(([w, ar, q, opts]) => ({ q, opts, ans: 0, exp: `${w} (${ar}) — مفردة أساسية في القراءة والكتابة C1.` })),
    ...EXTRA_GRAMMAR.map(([w, ar, q, opts]) => ({ q, opts, ans: 0, exp: `${w} (${ar}) — رابط/تركيب C1 يرفع درجة Writing & Reading فوراً.` })),
    ...EXTRA_EXEC.map(([q, opts, ans, exp]) => ({ q, opts, ans, exp }))
  ];

  const EN_COMMUTE_DECK = [
    { lang: "en-GB", flag: "🇬🇧", txt: "Rarely have critical energy grids faced such rapid digital transformation.", ar: "نادراً ما واجهت شبكات الطاقة الحرجة تحولاً رقمياً بهذه السرعة." },
    { lang: "en-GB", flag: "🇬🇧", txt: "In light of the audit findings, immediate network segmentation is warranted.", ar: "في ضوء نتائج التدقيق، يستدعي الأمر تجزئة الشبكة فوراً." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Compensating controls significantly mitigate residual operational risk.", ar: "الضوابط التعويضية تخفّف بشكل ملموس من المخاطر التشغيلية المتبقية." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Having audited all privileged roles, we eliminated every segregation-of-duties conflict.", ar: "بعد تدقيق جميع الصلاحيات العليا، أزلنا كل تعارض في الفصل بين المهام." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Grid availability remains of paramount importance in operational technology.", ar: "تظل إتاحة الشبكة الكهربائية ذات أهمية قصوى في التقنيات التشغيلية." },
    { lang: "en-GB", flag: "🇬🇧", txt: "To put this into perspective, a single data diode shrinks the blast radius dramatically.", ar: "ولوضع الأمر في سياقه، فإن بوابة أحادية الاتجاه تقلّص نطاق الضرر بشكل هائل." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Not only did the SOC contain the anomaly, but they also fortified the firewall rules.", ar: "لم يكتفِ مركز العمليات باحتواء الشذوذ، بل حصّن أيضاً قواعد الجدار الناري." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Unstructured exposure yields diminishing returns once you reach the intermediate plateau.", ar: "التعرّض غير الممنهج يعطي عائداً متناقصاً بمجرد بلوغ المرحلة المتوسطة." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Meticulous preparation insulates engineers against unexpected operational disruptions.", ar: "التحضير الدقيق يحصّن المهندسين ضد الاضطرابات التشغيلية المفاجئة." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Concise, succinct executive briefings enable boards to allocate capital decisively.", ar: "الملخصات التنفيذية الموجزة والدقيقة تمكّن المجالس من توجيه الميزانيات بحسم." },
    { lang: "en-GB", flag: "🇬🇧", txt: "Notwithstanding tight deadlines, disciplined consistency yields compounding advantages.", ar: "ورغم ضيق المواعيد، فإن الاستمرارية المنضبطة تصنع مزايا تراكمية." },
    { lang: "en-GB", flag: "🇬🇧", txt: "By virtue of combining cybersecurity rigor with energy operations, you bridge critical silos.", ar: "بفضل الجمع بين صرامة الأمن السيبراني وعمليات الطاقة، تسدّ فجوات حيوية." }
  ];

  window.EN_C1_BANK = {
    passages: READING_PASSAGES,
    drills: ALL_DRILLS,
    commuteDeck: EN_COMMUTE_DECK
  };
})();
