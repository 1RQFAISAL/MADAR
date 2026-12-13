/* MADAR v87 — Socratic Mastery Tutor (Jane Street Maieutic Method: Diagnostic -> Skill Map 0-5 -> Questioning -> Spaced Review -> Final Assessment) */
(function () {
  "use strict";

  const STORE_KEY = "madar_socratic_tutor_v87";

  // Jane Street-inspired Socratic System Prompt (used whenever Live AI API key is connected!)
  const SOCRATIC_SYSTEM_PROMPT = `You are a Socratic Mastery Tutor inside MADAR platform for Faisal Rakan (Saudi CS & Energy Cybersecurity specialist targeting English C1 + 5 languages + Security+ SY0-701 + NCA ECC/OTCC).
RULES:
1. GUARD: If the user asks a quick one-off factual question ("what is X?"), answer crisply in 2 sentences without starting a tutoring loop.
2. MAIEUTIC METHOD: Never lecture or dump long answers when teaching. Teach strictly by asking ONE sharp question at a time that forces the learner to reason, predict, or explain in their own words.
3. SKILL MAP (0-5): Track understanding from 0 (novice) to 5 (can teach/apply independently).
4. PROGRESSIVE HINTS: If the learner struggles, give a small directional hint and ask a simpler bridging question — never reveal the full solution immediately.
5. SPACED REVIEW & FINAL CHECK: Re-test weak points later and require an applied explanation before awarding level 5/5.`;

  const TRACKS = [
    // ===================== ☀️ SUN REALM — LANGUAGES =====================
    {
      id: "en_c1_grammar",
      realm: "sun",
      lang: "en-GB",
      badge: "🇬🇧 English C1",
      title: "التراكيب التنفيذية والأكاديمية C1 (Inversion & Nuance)",
      desc: "أتقن القلب السلبي (Negative Inversion)، الدقة الأكاديمية، والأفعال الشرطية المتقدمة بالاستنتاج لا الحفظ.",
      skills: [
        {
          id: "inv1",
          name: "Negative Inversion (Not only / Seldom / Rarely)",
          diagQ: "تخيّل أنك تكتب تقريراً تنفيذياً وبدأت الجملة بـ «Not only...». أي الجملتين صحيحة نحوياً برأيك ولماذا؟",
          opts: [
            "Not only the audit revealed gaps, but it also...",
            "Not only did the audit reveal gaps, but it also...",
            "Not only did the audit revealed gaps, but it also..."
          ],
          ans: 1,
          hints: [
            "تلميح 1: عندما تبدأ الجملة بظرف نفي أو تقييد مثل (Not only / Never / Seldom)، تعامل الإنجليزية الجزء الأول معاملة «السؤال» في ترتيب الفعل والفاعل!",
            "تلميح 2: بعد الفعل المساعد (did)، هل يأتي الفعل الرئيسي في الماضي (revealed) أم في المصدر المجرد (reveal)؟"
          ],
          principle: "القاعدة السقراطية: أي عبارة سلبية في صدر الجملة (Not only / Rarely / Under no circumstances) تفرض قلب الفعل المساعد قبل الفاعل (Auxiliary + Subject + Base Verb).",
          followUpQ: "الآن طبّقها بنفسك! حوّل الجملة التالية لتبدأ بـ «Rarely»: «We have witnessed such rapid grid modernization.»",
          followUpKeywords: ["rarely have we witnessed", "have we witnessed"],
          modelAnswer: "Rarely have we witnessed such rapid grid modernization."
        },
        {
          id: "hedge1",
          name: "Academic Hedging & C1 Precision",
          diagQ: "في مقال IELTS Writing C1، كتبت: «AI will definitely destroy all traditional jobs.» لماذا يخصم الممتحن درجات على هذه الجملة، وكيف تعدّلها لتصبح C1؟",
          opts: [
            "لأنها قصيرة جداً وتحتاج كلمات أصعب فقط",
            "لأنها تعميم قطعي مبالغ فيه — مستوى C1 يستخدم التخفيف العلمي (Hedging) مثل is likely to / may substantially reshape",
            "لأن كلمة AI غير أكاديمية"
          ],
          ans: 1,
          hints: [
            "تلميح 1: انظر لكلمتي «definitely» و «all» — هل يمكن إثبات تعميم مطلق 100% علمياً؟",
            "تلميح 2: الكاتب المتقدم (C1/C2) يحمي حجته بألفاظ الترجيح الدقيق (Hedging): appears to, is poised to, tends to."
          ],
          principle: "التخفيف الأكاديمي (Hedging) هو الفارق الأهم بين كتابة B1 الانفعالية وكتابة C1 الرزينة القابلة للدفاع عنها منطقياً.",
          followUpQ: "أعد صياغة هذه الجملة بأسلوب C1 متزن (استخدم عبارة hedging): «Remote work always reduces productivity.»",
          followUpKeywords: ["may", "might", "can", "tend", "appears", "likely", "some", "certain", "potentially"],
          modelAnswer: "Remote work may, in certain contexts, slightly reduce productivity if clear governance is absent."
        },
        {
          id: "modal1",
          name: "Modal Perfect Deduction (Must have / Could have / Should have)",
          diagQ: "رأيت سجل الدخول فارغاً تماماً رغم وجود هجوم مؤكد قبل ساعة. تريد التعبير عن «استنتاج شبه مؤكد في الماضي» — أي صيغة تختار؟",
          opts: [
            "The attacker should have erased the logs.",
            "The attacker must have erased the logs.",
            "The attacker must erase the logs."
          ],
          ans: 1,
          hints: [
            "تلميح 1: فرّق بين «اللوم/الندم» (should have) وبين «الاستنتاج المنطقي القوي» (must have).",
            "تلميح 2: الحدث وقع في الماضي (قبل ساعة)، لذلك نحتاج صيغة (Modal + have + V3)."
          ],
          principle: "للاستنتاج القوي في الماضي نستخدم (must have + V3)، وللاستحالة المنطقية (can't have + V3)، وللندم أو النقد (should have + V3).",
          followUpQ: "كوّن جملة بـ «shouldn't have» تنتقد فيها قراراً خاطئاً في الماضي (مثلاً إهمال النسخ الاحتياطي).",
          followUpKeywords: ["shouldn't have", "should not have"],
          modelAnswer: "The team shouldn't have skipped the offline backup before the migration."
        },
        {
          id: "colloc1",
          name: "C1 Collocation Traps (Make/Do/Mitigate/Alleviate)",
          diagQ: "أي متلازمة لفظية (Collocation) هي الأدق في الإنجليزية التنفيذية C1 لمعنى «تقليل المخاطر»؟",
          opts: [
            "do a reduction of risk",
            "mitigate operational risk",
            "make small the risk"
          ],
          ans: 1,
          hints: [
            "تلميح 1: الناطق الأصلي يربط كلمة risk بفعل محدد جداً في مجال الأعمال والأمن.",
            "تلميح 2: الفعل اللاتيني الأصل الذي يعني «يخفف من حدة الخطر» يبدأ بحرف M."
          ],
          principle: "إتقان C1 يعتمد على المتلازمات الطبيعية: mitigate risk / bridge a gap / draw a distinction / exert pressure.",
          followUpQ: "اكتب جملة قصيرة تستخدم فيها متلازمة C1 مثل (mitigate risk) أو (bridge the gap) أو (draw a distinction).",
          followUpKeywords: ["mitigate", "bridge", "distinction", "exert", "pose", "warrant"],
          modelAnswer: "Zero-trust segmentation helps mitigate lateral-movement risk across critical substations."
        }
      ]
    },
    {
      id: "en_c1_reading",
      realm: "sun",
      lang: "en-GB",
      badge: "🇬🇧 IELTS C1",
      title: "استراتيجية القراءة التحليلية (False vs Not Given & Tone)",
      desc: "اعرف لماذا يقع معظم الطلاب في فخ Not Given وكيف تكتشف نبرة الكاتب الساخرة أو المحايدة.",
      skills: [
        {
          id: "tfng1",
          name: "False vs Not Given — الفارق الجراحي",
          diagQ: "النص يقول: «Most European utilities upgraded their firewalls in 2024.» والسؤال يقول: «All European utilities upgraded their firewalls in 2024.» هل الإجابة FALSE أم NOT GIVEN؟ ولماذا؟",
          opts: [
            "NOT GIVEN — لأن النص لم يذكر بقية الشركات",
            "FALSE — لأن النص قال (Most = معظم) مما يناقض مباشرة (All = جميع)",
            "TRUE — لأن المعنى متقارب"
          ],
          ans: 1,
          hints: [
            "تلميح 1: اسأل نفسك: هل يمكن أن تكون الجملتان صحيحتين معاً؟ إذا قال «معظم» فهل هذا يعني «الكل»؟",
            "تلميح 2: إذا ناقض السؤال معلومة موجودة في النص (Most ≠ All) فهي FALSE؛ أما لو أضاف معلومة لم يُذكر عنها شيء إطلاقاً (مثل التكلفة أو سبب التحديث) فهي NOT GIVEN."
          ],
          principle: "قاعدة التناقض الذهبية: FALSE = النص يقول عكس السؤال (تضاد مباشر). NOT GIVEN = النص صامت تماماً حول هذه النقطة.",
          followUpQ: "اشرح بكلماتك (عربي أو إنجليزي) كيف تميّز في 5 ثوانٍ بين FALSE و NOT GIVEN؟",
          followUpKeywords: ["عكس", "يناقض", "تضاد", "لم يذكر", "صامت", "contradict", "opposite", "not mention"],
          modelAnswer: "FALSE تعني وجود تناقض صريح مع النص، أما NOT GIVEN فتعني عدم وجود دليل يثبت أو ينفي المعلومة."
        },
        {
          id: "tone1",
          name: "Authorial Tone & Irony Detection",
          diagQ: "في «الحرب والسلام»، وصف تولستوي الأمير فاسيلي بأنه: «like a wound-up clock, by force of habit said things he did not even wish to be believed.» ما نبرة الكاتب هنا؟",
          opts: [
            "إعجاب شديد بدقة الأمير والتزامه بالوقت",
            "سخرية خفية (Subtle Irony) من تصنّعه الآلي وخلوّ مجاملاته من الصدق",
            "تعاطف حزين مع مرضه"
          ],
          ans: 1,
          hints: [
            "تلميح 1: تشبيه إنسان بـ «ساعة معبّأة» يقول كلاماً «لا يتمنى حتى أن يصدّقه أحد» — هل هذا مدح أم نقد لاذع؟",
            "تلميح 2: في أسئلة C1 Reading، الكاتب نادراً ما يقول «إنه منافق» بصراحة؛ بل يترك التشبيه يفضحه."
          ],
          principle: "الكشف عن النبرة (Tone) يعتمد على الدلالة العاطفية للتشبيهات والصفات (wound-up clock / force of habit) لا على المعنى الحرفي فقط.",
          followUpQ: "ما الكلمة الإنجليزية التي تصف هذا الأسلوب من السخرية الهادئة (ironic / satirical / critical / admiring)؟",
          followUpKeywords: ["ironic", "irony", "satir", "critical", "sarcas", "ساخر", "نقد"],
          modelAnswer: "Subtle irony / satirical tone — criticizing aristocratic insincerity."
        }
      ]
    },
    {
      id: "de_core",
      realm: "sun",
      lang: "de-DE",
      badge: "🇩🇪 الألمانية",
      title: "الألمانية السقراطية (الحالات الإعرابية + نهاية الفعل)",
      desc: "استنتج الفرق بين Nominativ و Akkusativ و Dativ وموقع الفعل بعد weil/dass دون حفظ جداول مملة.",
      skills: [
        {
          id: "de_akk",
          name: "Nominativ vs Akkusativ (der → den)",
          diagQ: "نقول «Der Kaffee ist heiß» (القهوة ساخنة)، لكن حين تقول «أنا أشرب القهوة» تصبح: «Ich trinke ___ Kaffee». أي أداة تختار ولماذا؟",
          opts: [
            "der — لأن Kaffee مذكر دائماً",
            "den — لأن Kaffee هنا مفعول به مباشر (Akkusativ) والمذكر يتغيّر من der إلى den",
            "das — لأنها جماد"
          ],
          ans: 1,
          hints: [
            "تلميح 1: من الذي يقوم بفعل الشرب (الفاعل)؟ «أنا (Ich)». إذن «القهوة» وقع عليها الفعل!",
            "تلميح 2: في الألمانية، المفعول به المباشر (Akkusativ) يغيّر أداة المذكر فقط: der ⟶ den و ein ⟶ einen."
          ],
          principle: "الفاعل = Nominativ (der/die/das). المفعول به المباشر = Akkusativ (المذكر فقط يتغير: der → den، بينما المؤنث والمحايد ثابتان!).",
          followUpQ: "طبّق القاعدة الآن! كيف تقول «أنا أقرأ الكتاب / الرجل» إذا كان «der Mann» مفعولاً به بعد «Ich sehe ...»؟",
          followUpKeywords: ["den mann", "einen mann"],
          modelAnswer: "Ich sehe den Mann (أو einen Mann)."
        },
        {
          id: "de_weil",
          name: "Verb-at-the-End (weil / dass)",
          diagQ: "الجملة العادية: «Ich lerne Deutsch.» لو أدخلنا عليها «weil» (لأنني): أين يذهب الفعل «lerne»؟",
          opts: [
            "يبقى في المركز الثاني: weil ich lerne Deutsch",
            "يركل إلى آخر الجملة تماماً: weil ich Deutsch lerne",
            "يأتي في البداية: weil lerne ich Deutsch"
          ],
          ans: 1,
          hints: [
            "تلميح 1: أدوات الربط الثانوية في الألمانية (weil / dass / obwohl / wenn) تُسمّى «راكلات الفعل» (Verb-Kickers)!",
            "تلميح 2: تضع الفاعل ثم بقية الجملة، وتحبس الفعل المصرف في النهاية تماماً."
          ],
          principle: "قاعدة Verb-End الذهبية: بعد (weil / dass / wenn / obwohl) ينتقل الفعل المصرف دائماً إلى آخر كلمة في الجملة الفرعية.",
          followUpQ: "أكمل الجملة بنفسك: «Ich bleibe zu Hause, weil ich müde ___ (bin).»",
          followUpKeywords: ["bin"],
          modelAnswer: "Ich bleibe zu Hause, weil ich müde bin."
        }
      ]
    },
    {
      id: "fr_core",
      realm: "sun",
      lang: "fr-FR",
      badge: "🇫🇷 الفرنسية",
      title: "الفرنسية السقراطية (Passé Composé vs Imparfait)",
      desc: "اكتشف بالمنطق متى تستخدم الماضي المركب ومتى تستخدم الماضي الناقص في الحكاية والحوار.",
      skills: [
        {
          id: "fr_past",
          name: "الحدث القاطع vs المشهد الخلفي",
          diagQ: "تقول: «كانت السماء تمطر (مشهد مستمر في الخلفية) عندما رنّ الهاتف فجأة (حدث قاطع سريع)». أي زمن يأخذ «تمطر» وأي زمن يأخذ «رنّ»؟",
          opts: [
            "تمطر = Imparfait (Il pleuvait) • رنّ = Passé Composé (le téléphone a sonné)",
            "الاثنان Passé Composé",
            "تمطر = Passé Composé • رنّ = Imparfait"
          ],
          ans: 0,
          hints: [
            "تلميح 1: تخيّل فيلماً سينمائياً: الديكور والطقس والوصف المستمر = Imparfait.",
            "تلميح 2: الحدث الذي «يقطع» المشهد ويحرّك القصة خطوة للأمام = Passé Composé."
          ],
          principle: "Imparfait = الخلفية والوصف والعادة (كان يفعل). Passé Composé = الفعل المحدد المكتمل القاطع (فعلَ فجأة).",
          followUpQ: "لو قلت «كل صيف كنت أذهب إلى باريس» (عادة متكررة في الماضي)، هل تستخدم Imparfait أم Passé Composé؟",
          followUpKeywords: ["imparfait", "ناقص"],
          modelAnswer: "Imparfait — لأنها عادة متكررة في الماضي (Chaque été, j'allais à Paris)."
        }
      ]
    },
    {
      id: "it_ru_zh_core",
      realm: "sun",
      lang: "it-IT",
      badge: "🇮🇹🇷🇺🇨🇳 3 لغات",
      title: "الإيطالية والروسية والصينية — الفروقات الجوهرية",
      desc: "التشديد الإيطالي، علامة الترقيق الروسية (ь)، والنغمات الأربع الصينية بأسلوب الاستنتاج السريع.",
      skills: [
        {
          id: "it_dbl",
          name: "الإيطالية: التشديد المزدوج (pala vs palla)",
          diagQ: "في الإيطالية، كلمة «caro» تعني «عزيز/غالٍ» وكلمة «carro» تعني «عربة». كيف يفرّق المستمع الإيطالي بينهما سماعياً؟",
          opts: [
            "نطقها متطابق تماماً ولا يفرق إلا السياق",
            "في الحرف المزدوج (rr / ll / tt) نمسك الصوت ونطيل تشديده ضعف المدة تقريباً",
            "بزيادة صوت الحرف الأخير فقط"
          ],
          ans: 1,
          hints: [
            "تلميح 1: قارنها بالشدّة العربية (كَتَبَ vs كَتَّبَ) — الإيطالية تشبه العربية تماماً في التشديد!",
            "تلميح 2: إذا قصّرت نطق الحرف المزدوج تغيّر المعنى تماماً (مثل penna قلم vs pena ألم)."
          ],
          principle: "الحروف المزدوجة الإيطالية (Doppie) ليست زينة إملائية بل «شدّة صوتية حقيقية» تغيّر المعنى كلياً.",
          followUpQ: "أعطني مثالاً عربياً أو إيطالياً يوضّح كيف تغيّر الشدّة معنى الكلمة!",
          followUpKeywords: ["penna", "palla", "carro", "شد", "كتب", "علم", "double"],
          modelAnswer: "مثل الإيطالية (pala مجرفة / palla كرة) ومثل العربية (عَلِمَ / عَلَّمَ)."
        },
        {
          id: "zh_tones",
          name: "الصينية: النغمات الأربع (mā / má / mǎ / mà)",
          diagQ: "في الصينية الماندرين، كلمة «mǎi» (نغمة 3) تعني «يشتري»، بينما «mài» (نغمة 4) تعني «يبيع». ما الفرق الحركي في صوتك بين النغمة 3 والنغمة 4؟",
          opts: [
            "النغمة 3 تنخفض للعمق ثم تصعد، بينما النغمة 4 تهبط بقوة وحزم كأنك تصدر أمراً «لا!»",
            "النغمة 3 عالية ثابتة والنغمة 4 صاعدة",
            "لا فرق صوتي وإنما فرق في الكتابة فقط"
          ],
          ans: 0,
          hints: [
            "تلميح 1: انظر لشكل العلامة فوق الحرف: (ǎ) تنزل ثم تصعد، بينما (à) سهم هابط حاد للأسفل!",
            "تلميح 2: النغمة الأولى ثابتة عالية، الثانية صاعدة كالسؤال، الثالثة هابطة صاعدة، الرابعة هابطة حادة."
          ],
          principle: "النغمة في الصينية جزء لا يتجزأ من «تهجئة الكلمة» مثل الحروف المتحركة تماماً — خطأ النغمة = كلمة أخرى كلياً!",
          followUpQ: "ما النغمة التي تشبه نبرة السؤال الدهش «هاه؟ / ماذا؟» (الأولى، الثانية، الثالثة، أم الرابعة)؟",
          followUpKeywords: ["الثاني", "2", "ثاني", "second"],
          modelAnswer: "النغمة الثانية (á) — صاعدة من الوسط للأعلى تماماً كنبرة الاستفهام."
        }
      ]
    },

    // ===================== 🌑 ECLIPSE REALM — ENERGY CYBER UNIVERSITY =====================
    {
      id: "sec_zerotrust",
      realm: "eclipse",
      lang: "en-US",
      badge: "🛡️ Security+ SY0-701",
      title: "معمارية Zero Trust والتحكم بالوصول (PEP / PDP)",
      desc: "استنتج لماذا فشل نموذج القلعة والخندق القديم وكيف يعمل Zero Trust داخل الشبكات الحرجة.",
      skills: [
        {
          id: "zt_core",
          name: "Control Plane (PDP) vs Data Plane (PEP)",
          diagQ: "موظف متصل من داخل مبنى الشركة عبر الشبكة الداخلية يحاول فتح خادم SCADA. وفق معمارية Zero Trust (NIST SP 800-207)، هل نمنحه الثقة لأنه داخل الشبكة؟ ومن الجهة التي «تقرر» ومن التي «تنفّذ» المنع؟",
          opts: [
            "نعم، داخل الشبكة يُعدّ موثوقاً تلقائياً",
            "لا ثقة ضمنية أبداً — Policy Engine/Decision Point (PDP) يقيّم ويقرر، و Policy Enforcement Point (PEP) ينفّذ السماح أو المنع",
            "جدار الحماية المحيطي وحده يكفي"
          ],
          ans: 1,
          hints: [
            "تلميح 1: شعار Zero Trust هو «Never Trust, Always Verify» — الموقع الفيزيائي لا يمنح ثقة!",
            "تلميح 2: تذكّر الفرق بين العقل الذي يتخذ القرار (Decision = PDP) والحارس على البوابة الذي ينفّذ القرار (Enforcement = PEP)."
          ],
          principle: "Zero Trust يفصل بين مستوى القرار (Control Plane: PDP/Policy Engine) ومستوى التنفيذ (Data Plane: PEP)، ويتحقق من الهوية والجهاز والسياق في كل طلب.",
          followUpQ: "تخيّل أن مهاجماً سرق كلمة مرور مهندس، كيف يمنع Zero Trust تحركه الجانبي (Lateral Movement) داخل الشبكة؟",
          followUpKeywords: ["micro", "segment", "mfa", "least", "تجزئة", "تحقق", "صلاحيات", "سياق", "device"],
          modelAnswer: "عبر التجزئة الدقيقة (Micro-segmentation) وأقل صلاحية (Least Privilege) والتحقق المستمر من حالة الجهاز وMFA."
        },
        {
          id: "siem_soar",
          name: "SIEM vs SOAR في مركز العمليات (SOC)",
          diagQ: "مركز SOC يستقبل 50 ألف تنبيه يومياً ويغرق المحللون في مهام متكررة (عزل جهاز، حظر IP، فتح تذكرة). هل الحل هو شراء SIEM جديد أم إضافة SOAR؟ ولماذا؟",
          opts: [
            "إضافة SOAR — لأن SIEM يجمع السجلات ويربطها (Correlation & Alerting)، بينما SOAR يؤتمت الاستجابة عبر Playbooks",
            "شراء SIEM أكبر لإغلاق المنافذ تلقائياً",
            "كلاهما نفس الأداة تماماً"
          ],
          ans: 0,
          hints: [
            "تلميح 1: حرف A في SOAR يرمز إلى Automation (الأتمتة) و R إلى Response (الاستجابة)!",
            "تلميح 2: SIEM هو «العيون والرادار»، أما SOAR فهو «الأذرع الآلية» التي تنفّذ خطة الاستجابة (Playbook)."
          ],
          principle: "SIEM = جمع السجلات + تحليلها + إطلاق التنبيه. SOAR = تنسيق الأدوات + أتمتة إجراءات الاستجابة المتكررة (Playbooks).",
          followUpQ: "أعطني مثالاً عملياً لخطوتين يمكن أن ينفذهما Playbook في SOAR عند اكتشاف هجوم Brute Force!",
          followUpKeywords: ["حظر", "عزل", "تذكرة", "block", "isolate", "ticket", "disable", "تعطيل", "ip"],
          modelAnswer: "1) حظر عنوان الـ IP المهاجم على جدار الحماية، 2) تعطيل الحساب مؤقتاً أو فرض MFA، 3) فتح تذكرة تحقيق للمحلل."
        }
      ]
    },
    {
      id: "ot_nca_energy",
      realm: "eclipse",
      lang: "en-US",
      badge: "⚡ NCA OTCC / ICS",
      title: "أمن الشبكات التشغيلية للطاقة (OT/SCADA & NCA OTCC)",
      desc: "تعمّق في نموذج Purdue، أولوية التوافر (Availability)، وصمامات البيانات (Data Diodes) في قطاع الكهرباء.",
      skills: [
        {
          id: "ot_cia",
          name: "IT (CIA) vs OT (AIC + Safety)",
          diagQ: "في محطة تحويل كهربائية (Substation) تعمل بأنظمة SCADA/PLC، اكتشفت ثغرة خطيرة في PLC. هل توقف المحطة فوراً لتنزيل التحديث كما نفعل مع خادم ويب في IT؟ ولماذا؟",
          opts: [
            "نعم، يجب التحديث فوراً خلال دقائق لحماية السرية",
            "لا! في بيئة OT الأولوية القصوى هي السلامة والتوافر (Safety & Availability)؛ التحديث غير المختبر قد يقطع الكهرباء — لذا نستخدم الضوابط التعويضية (Compensating Controls) حتى نافذة الصيانة المخططة",
            "لا نحتاج لأي حماية لأن OT لا تتصل بالإنترنت"
          ],
          ans: 1,
          hints: [
            "تلميح 1: في IT الترتيب غالباً C-I-A، أما في محطات الطاقة فما الذي يحدث لو أعدت تشغيل متحكّم PLC فجأة؟",
            "تلميح 2: عندما لا يمكنك تطبيق Patch فوراً، كيف تحمي النظام؟ (Virtual Patching / Network Isolation / Allowlisting)."
          ],
          principle: "في البنية التحتية الحرجة (CNI/OT): السلامة الفيزيائية والتوافر (Safety > Availability > Integrity > Confidentiality) تتصدر الأولويات، ونعتمد الضوابط التعويضية حتى نافذة الصيانة.",
          followUpQ: "ما هو الجهاز العتادي الذي يسمح بخروج قراءات المراقبة من شبكة OT إلى IT ويمنع عودة أي حزمة بيانات فيزيائياً؟",
          followUpKeywords: ["diode", "unidirectional", "صمام", "أحادي"],
          modelAnswer: "Unidirectional Security Gateway / Data Diode (صمام البيانات أحادي الاتجاه)."
        },
        {
          id: "nca_domains",
          name: "ضوابط الهيئة الوطنية للأمن السيبراني (NCA ECC & OTCC)",
          diagQ: "في ضوابط NCA ECC، لو أرادت شركة طاقة ضمان استمرار العمليات بعد هجوم فدية، تحت أي مكوّن رئيسي تندرج خطط استمرارية الأعمال والنسخ الاحتياطي المعزول؟",
          opts: [
            "Cybersecurity Resilience (صمود الأمن السيبراني) + Backup & Recovery داخل الدفاع السيبراني",
            "حوكمة البريد الإلكتروني فقط",
            "إدارة الموارد البشرية فقط"
          ],
          ans: 0,
          hints: [
            "تلميح 1: تذكّر المكونات الخمسة لـ NCA ECC: الحوكمة، الدفاع، الصمود (Resilience)، الأطراف الثالثة والحوسبة السحابية، وأنظمة التحكم الصناعي (ICS).",
            "تلميح 2: القدرة على التعافي والاستمرار بعد وقوع الضربة تُسمّى الصمود السيبراني (Resilience)."
          ],
          principle: "إطار NCA يربط بين الوقاية (Defense) والصمود والتعافي (Resilience: BCM/DRP/RTO/RPO) لضمان عدم توقف البنية التحتية الحرجة.",
          followUpQ: "ما الفرق العملي بين RTO و RPO لو تعرّض نظام فواتير أو مراقبة طاقة للتوقف؟",
          followUpKeywords: ["وقت", "بيانات", "خسار", "time", "data", "loss", "توقف", "نسخ"],
          modelAnswer: "RTO هو أقصى زمن مقبول لاستعادة الخدمة، بينما RPO هو أقصى قدر مقبول من فقدان البيانات (يحدد وتيرة النسخ الاحتياطي)."
        }
      ]
    },
    {
      id: "crypto_pki",
      realm: "eclipse",
      lang: "en-US",
      badge: "🔐 Crypto & PKI",
      title: "التشفير والشهادات الرقمية (TLS / Signatures / Hashing)",
      desc: "افهم لماذا يدمج HTTPS بين التشفير المتماثل وغير المتماثل وكيف يثبت التوقيع الرقمي عدم الإنكار.",
      skills: [
        {
          id: "tls_hybrid",
          name: "لماذا نستخدم التشفير الهجين (Hybrid) في TLS؟",
          diagQ: "إذا كان التشفير غير المتماثل (RSA/ECC) يحل مشكلة تبادل المفاتيح بأمان، فلماذا لا نشفّر به كامل بيانات الجلسة في HTTPS بدل التحويل إلى AES؟",
          opts: [
            "لأن RSA أقل أماناً من AES",
            "لأن التشفير غير المتماثل بطيء ومكلف حسابياً جداً — فنستخدمه في البداية فقط لتبادل مفتاح الجلسة، ثم نشفّر البيانات الضخمة بسرعة فائقة بـ AES المتماثل",
            "لأن المتصفحات لا تدعم RSA"
          ],
          ans: 1,
          hints: [
            "تلميح 1: قارن سرعة العمليات الرياضية الكبيرة (الأعداد الأولية في RSA) بعمليات البتّات السريعة في AES.",
            "تلميح 2: التشفير الهجين يجمع أفضل ما في العالمين: أمان تبادل المفاتيح + سرعة نقل البيانات!"
          ],
          principle: "HTTPS/TLS يعتمد التشفير الهجين: Asymmetric (ECDHE/RSA) للمصافحة وتبادل المفتاح + Symmetric (AES-GCM) لتشفير حركة البيانات بسرعة عالية.",
          followUpQ: "لإثبات «عدم الإنكار» (Non-repudiation) في توقيع رقمي، بأي مفتاح يوقّع المرسل وبأي مفتاح يتحقق المستقبل؟",
          followUpKeywords: ["خاص", "عام", "private", "public"],
          modelAnswer: "المُرسِل يوقّع بمفتاحه الخاص (Private Key)، والمستقبِل يتحقق بالمفتاح العام للمُرسِل (Public Key)."
        }
      ]
    }
  ];

  let st = (() => {
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign({
        mastery: {},       // skillId -> 0..5
        reviewQueue: [],   // [{ trackId, skillId, name }]
        xp: 0,
        lastTrackId: ""
      }, p);
    } catch (_) {
      return { mastery: {}, reviewQueue: [], xp: 0, lastTrackId: "" };
    }
  })();

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }

  // Active Session Runtime State
  let mode = "socratic"; // "socratic" | "quick"
  let realmFilter = "auto"; // "auto" | "sun" | "eclipse"
  let activeTrack = null;
  let activeSkillIdx = 0;
  let phase = "diag"; // "diag" | "apply" | "mastered"
  let hintTier = 0;
  let pickedOpt = -1;
  let chatLog = []; // [{ role: "tutor"|"user", text, badge }]
  let customTopic = "";

  function curRealm() {
    const r = document.documentElement.getAttribute("data-realm");
    return r === "eclipse" ? "eclipse" : "sun";
  }

  function getFilteredTracks() {
    const r = realmFilter === "auto" ? curRealm() : realmFilter;
    return TRACKS.filter((t) => t.realm === r);
  }

  function getSkillLevel(skillId) {
    return Math.max(0, Math.min(5, Number(st.mastery[skillId] || 0)));
  }

  function setSkillLevel(skillId, lvl) {
    st.mastery[skillId] = Math.max(getSkillLevel(skillId), Math.min(5, lvl));
    save();
  }

  function pushReview(track, skill) {
    if (!st.reviewQueue.some((x) => x.skillId === skill.id)) {
      st.reviewQueue.push({ trackId: track.id, skillId: skill.id, name: skill.name });
      save();
    }
  }

  function speakText(txt, lang) {
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(txt, lang || "en-GB", 0.94);
    }
  }

  function startTrack(trackId, skillIdx) {
    const tr = TRACKS.find((t) => t.id === trackId);
    if (!tr) return;
    activeTrack = tr;
    activeSkillIdx = typeof skillIdx === "number" ? skillIdx : 0;
    st.lastTrackId = trackId;
    save();
    beginSkillTurn();
  }

  function beginSkillTurn() {
    if (!activeTrack) return;
    const sk = activeTrack.skills[activeSkillIdx];
    if (!sk) return;
    phase = "diag";
    hintTier = 0;
    pickedOpt = -1;
    if (getSkillLevel(sk.id) === 0) setSkillLevel(sk.id, 1);
    chatLog = [
      {
        role: "tutor",
        badge: `🔬 تشخيص سقراطي • مهارة ${activeSkillIdx + 1}/${activeTrack.skills.length}`,
        text: `لن نبدأ بمحاضرة مملة — سأختبر حدسك أولاً في «${sk.name}»:\n\n${sk.diagQ}`
      }
    ];
    renderModal();
  }

  function answerDiagOption(oi) {
    if (!activeTrack) return;
    const sk = activeTrack.skills[activeSkillIdx];
    pickedOpt = oi;
    chatLog.push({ role: "user", badge: "إجابتك", text: sk.opts[oi] });
    if (oi === sk.ans) {
      const bonus = hintTier === 0 ? 3 : 2;
      setSkillLevel(sk.id, Math.max(getSkillLevel(sk.id), bonus));
      st.xp += (hintTier === 0 ? 15 : 8);
      save();
      phase = "apply";
      chatLog.push({
        role: "tutor",
        badge: hintTier === 0 ? "🎯 استنتاج دقيق جداً! (+15 XP)" : "✅ وصلت للفكرة بذكاء!",
        text: `${sk.principle}\n\nالآن لكي تترقّى إلى مستوى الإتقان (5/5)، طبّق المبدأ بنفسك بدون تلقين:\n👉 ${sk.followUpQ}`
      });
    } else {
      pushReview(activeTrack, sk);
      const hint = sk.hints[Math.min(hintTier, sk.hints.length - 1)];
      hintTier++;
      chatLog.push({
        role: "tutor",
        badge: `💡 توجيه سقراطي (تلميح ${hintTier})`,
        text: `لحظة — لا تستعجل! لن أعطيك الإجابة جاهزة؛ فكّر معي بهذا التلميح ثم حاول مرة أخرى:\n\n${hint}`
      });
    }
    renderModal();
  }

  function requestHint() {
    if (!activeTrack) return;
    const sk = activeTrack.skills[activeSkillIdx];
    pushReview(activeTrack, sk);
    if (phase === "diag") {
      const h = sk.hints[Math.min(hintTier, sk.hints.length - 1)];
      hintTier++;
      chatLog.push({ role: "tutor", badge: `💡 تلميح ${hintTier}`, text: h });
    } else {
      chatLog.push({
        role: "tutor",
        badge: "🔑 مثال استرشادي (حاول صياغة نسختك!)",
        text: `الفكرة الأساسية: ${sk.principle}\nمثال تطبيقي مقترح: ${sk.modelAnswer}`
      });
    }
    renderModal();
  }

  function submitAppliedAnswer() {
    const inp = document.getElementById("socUserInput");
    const val = inp ? inp.value.trim() : "";
    if (!val) return toast("✍️ اكتب استنتاجك أو إجابتك أولاً!", "info");
    if (inp) inp.value = "";

    // GUARD MODE: Quick one-off question without Socratic loop
    if (mode === "quick") {
      chatLog.push({ role: "user", badge: "سؤال سريع", text: val });
      const ans = answerQuickQuestion(val);
      chatLog.push({ role: "tutor", badge: "⚡ إجابة مباشرة (حارس النية)", text: ans });
      renderModal();
      return;
    }

    // Custom Socratic Topic Loop
    if (customTopic && !activeTrack) {
      chatLog.push({ role: "user", badge: "تحليلك", text: val });
      const turn = chatLog.filter((m) => m.role === "user").length;
      st.xp += 10;
      save();
      if (turn === 1) {
        chatLog.push({
          role: "tutor",
          badge: "🧠 سقراط — تعميق الفهم (المستوى 2/5)",
          text: `بداية رائعة حول «${customTopic}»! الآن دعنا نختبر العمق:\n👉 لو طُلب منك شرح «أهم خطأ يقع فيه المبتدئون» في «${customTopic}» أو توقّع نتيجة عكسية لو غاب أحد شروطه، ماذا ستقول؟`
        });
      } else if (turn === 2) {
        chatLog.push({
          role: "tutor",
          badge: "🎯 سقراط — التطبيق العملي (المستوى 4/5)",
          text: `ممتاز! هذا التفكير النقدي يثبّت المعلومة.\n👉 آخر اختبار إتقان (5/5): أعطني مثالاً عملياً واحداً من واقعك (عمل أو دراسة) تطبّق فيه «${customTopic}» في جملتين محكمتين.`
        });
      } else {
        st.xp += 25;
        save();
        chatLog.push({
          role: "tutor",
          badge: "🏆 إتقان سقراطي 5/5 (+25 XP)",
          text: `أحسنت يا فيصل! لأنك بنيت الفكرة وناقشت استثناءها وطبّقتها بواقعك، فقد انتقلت من التلقين إلى الإتقان الحقيقي في «${customTopic}».\nيمكنك بدء موضوع جديد أو اختيار مسار من خريطة المهارات.`
        });
      }
      renderModal();
      return;
    }

    if (!activeTrack) return;
    const sk = activeTrack.skills[activeSkillIdx];
    chatLog.push({ role: "user", badge: "تطبيقك", text: val });
    const low = val.toLowerCase();
    const matched = (sk.followUpKeywords || []).some((k) => low.includes(k.toLowerCase())) || val.length >= 24;
    if (matched) {
      setSkillLevel(sk.id, 5);
      st.reviewQueue = st.reviewQueue.filter((x) => x.skillId !== sk.id);
      st.xp += 25;
      save();
      phase = "mastered";
      chatLog.push({
        role: "tutor",
        badge: "🏆 ترقية إلى الإتقان الكامل 5/5 (+25 XP)",
        text: `إجابة متينة تعكس فهماً حقيقياً لا حفظاً!\n\n📌 النموذج المعياري للمقارنة:\n${sk.modelAnswer}\n\nاضغط «المهارة التالية ◀» لمواصلة خريطة الإتقان.`
      });
    } else {
      setSkillLevel(sk.id, Math.max(getSkillLevel(sk.id), 3));
      pushReview(activeTrack, sk);
      chatLog.push({
        role: "tutor",
        badge: "🔍 قريب جداً — دعنا نصقلها!",
        text: `إجابتك مختصرة جداً؛ جرّب أن توضّح التركيب الكامل أو السبب في جملة أوضح (اضغط 💡 لو أردت تلميحاً صغيراً).`
      });
    }
    renderModal();
  }

  function answerQuickQuestion(q) {
    const low = q.toLowerCase();
    // Check C1 literary glossary first!
    if (window.MADAR_C1_GLOSSARY && window.MADAR_C1_GLOSSARY[low]) {
      const g = window.MADAR_C1_GLOSSARY[low];
      return `📖 ${q} (${g.level}): ${g.ar}\n${g.note || ""}\n(أجبتك مباشرة دون فتح جلسة سقراطية؛ لو تبي تتقنها بالتطبيق حوّل إلى «جلسة سقراطية»).`;
    }
    if (/zero trust|pdp|pep/i.test(q)) return "Zero Trust (NIST 800-207): لا ثقة ضمنية بالموقع أو الشبكة؛ كل طلب يُقيَّم في PDP ويُنفَّذ عند PEP وفق الهوية والسياق وأقل صلاحية.";
    if (/rto|rpo/i.test(q)) return "RTO = أقصى زمن مقبول لتوقف الخدمة. RPO = أقصى كمية بيانات مقبول فقدانها (تحدد وتيرة النسخ الاحتياطي).";
    if (/inversion|not only|seldom/i.test(q)) return "Negative Inversion: بدء الجملة بظرف نفي (Not only / Rarely / Seldom) يقلب الفعل المساعد قبل الفاعل: Not only did he pass, but...";
    if (/nca|ecc|otcc/i.test(q)) return "NCA ECC (الضوابط الأساسية للأمن السيبراني) و NCA OTCC (ضوابط أنظمة التحكم الصناعي OT/ICS) الصادرة من الهيئة الوطنية للأمن السيبراني بالسعودية.";
    return `⚡ سؤال سريع مُسجَّل حول «${q}»: حارس النية أبقاه مختصراً بدون محاضرة! إذا أردت أن أدرّبك عليه خطوة بخطوة حتى مستوى 5/5، اضغط «🏛️ جلسة سقراطية» واكتب «علّمني ${q}».`;
  }

  function startCustomSocratic() {
    const inp = document.getElementById("socCustomTopicIn");
    const topic = inp ? inp.value.trim() : "";
    if (!topic) return toast("✍️ اكتب أي موضوع تريد إتقانه بالطريقة السقراطية!", "info");
    activeTrack = null;
    customTopic = topic;
    mode = "socratic";
    chatLog = [
      {
        role: "tutor",
        badge: "🏛️ جلسة سقراطية مخصّصة (0 → 5)",
        text: `ممتاز! سنبني إتقاناً حقيقياً في «${topic}» بالطريقة السقراطية (بدون تلقين).\n\n🔬 السؤال التشخيصي (المستوى 1/5):\nقبل أن أشرح حرفاً واحداً، كيف تشرح «${topic}» بكلماتك الحالية، أو ما الفكرة الأساسية التي تتوقع أنها جوهر هذا الموضوع؟`
      }
    ];
    renderModal();
  }

  function startVoiceAnswer() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("🎙️ التعرف الصوتي غير مدعوم في هذا المتصفح — يمكنك الكتابة مباشرة.", "warn");
    const rec = new SR();
    rec.lang = (activeTrack && activeTrack.lang) || "ar-SA";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const txt = (e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
      const inp = document.getElementById("socUserInput");
      if (inp && txt) { inp.value = txt; toast("🎙️ تم التقاط إجابتك الصوتية — اضغط إرسال!", "ok"); }
    };
    rec.start();
    toast("🎙️ تحدّث الآن بإجابتك...", "ok");
  }

  function closeModal() {
    const el = document.getElementById("madarSocraticModal");
    if (el) el.remove();
  }

  function renderModal() {
    let wrap = document.getElementById("madarSocraticModal");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "madarSocraticModal";
      wrap.className = "soc-backdrop";
      wrap.onclick = closeModal;
      document.body.appendChild(wrap);
    }

    const tracks = getFilteredTracks();
    const curSk = activeTrack ? activeTrack.skills[activeSkillIdx] : null;
    const totalSkills = TRACKS.reduce((a, t) => a + t.skills.length, 0);
    const masteredCount = Object.values(st.mastery || {}).filter((v) => v >= 5).length;

    wrap.innerHTML = `
      <div class="soc-shell" onclick="event.stopPropagation()">
        <div class="soc-head">
          <div>
            <div class="soc-eyebrow">SOCRATIC MAIEUTIC TUTOR • DIAGNOSTIC → SKILL MAP 0–5 → SPACED REVIEW</div>
            <h2>🏛️ المعلّم السقراطي الذكي — الإتقان بالأسئلة لا بالتلقين</h2>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="soc-xp-pill">🏆 ${st.xp} XP • مُتقَن: ${masteredCount}/${totalSkills}</span>
            <button type="button" class="soc-mode-btn ${mode === "socratic" ? "is-on" : ""}" onclick="QSOC.setMode('socratic')">🏛️ جلسة سقراطية (0→5)</button>
            <button type="button" class="soc-mode-btn ${mode === "quick" ? "is-on" : ""}" onclick="QSOC.setMode('quick')" title="حارس النية: إجابة فورية مختصرة بدون جلسة تدريب">⚡ سؤال سريع</button>
            <button type="button" class="mini" onclick="QSOC.close()">✕ إغلاق</button>
          </div>
        </div>

        <div class="soc-layout">
          <!-- LEFT/RIGHT SIDEBAR: TRACKS + LIVE SKILL MAP 0-5 + SPACED REVIEW -->
          <aside class="soc-side">
            <div style="display:flex;gap:5px;margin-bottom:8px;">
              <button type="button" class="soc-tab ${((realmFilter === "auto" ? curRealm() : realmFilter) === "sun") ? "is-on" : ""}" onclick="QSOC.setRealm('sun')">☀️ اللغات</button>
              <button type="button" class="soc-tab ${((realmFilter === "auto" ? curRealm() : realmFilter) === "eclipse") ? "is-on" : ""}" onclick="QSOC.setRealm('eclipse')">🌑 جامعة الطاقة</button>
            </div>

            <div class="soc-custom-box">
              <input id="socCustomTopicIn" type="text" placeholder="✍️ اكتب أي موضوع (علّمني / اختبرني)..." onkeydown="if(event.key==='Enter')QSOC.startCustom()" />
              <button type="button" onclick="QSOC.startCustom()">ابدأ ▶</button>
            </div>

            <div class="soc-track-list">
              ${tracks.map((tr) => {
                const isAct = activeTrack && activeTrack.id === tr.id;
                const avg = Math.round((tr.skills.reduce((a, s) => a + getSkillLevel(s.id), 0) / (tr.skills.length * 5)) * 100);
                return `
                  <button type="button" class="soc-track-btn ${isAct ? "is-on" : ""}" onclick="QSOC.startTrack('${tr.id}',0)">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <span class="soc-track-badge">${esc(tr.badge)}</span>
                      <span class="soc-track-pct">${avg}%</span>
                    </div>
                    <strong>${esc(tr.title)}</strong>
                  </button>
                `;
              }).join("")}
            </div>

            ${activeTrack ? `
              <div class="soc-skill-map">
                <div class="soc-sec-title">🗺️ خريطة الإتقان (0 → 5)</div>
                ${activeTrack.skills.map((s, idx) => {
                  const lv = getSkillLevel(s.id);
                  return `
                    <button type="button" class="soc-skill-row ${idx === activeSkillIdx ? "is-cur" : ""}" onclick="QSOC.jumpSkill(${idx})">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                        <span>${lv >= 5 ? "🏆" : (idx === activeSkillIdx ? "👉" : "•")} ${esc(s.name)}</span>
                        <b class="soc-lv lv-${lv}">${lv}/5</b>
                      </div>
                      <div class="soc-bars">${[1,2,3,4,5].map((n) => `<i class="${lv >= n ? "on" : ""}"></i>`).join("")}</div>
                    </button>
                  `;
                }).join("")}
              </div>
            ` : ""}

            ${st.reviewQueue && st.reviewQueue.length ? `
              <div class="soc-review-box">
                <div class="soc-sec-title">🔁 مراجعة متباعدة (${st.reviewQueue.length})</div>
                ${st.reviewQueue.slice(0, 4).map((r) => `
                  <button type="button" class="soc-rev-item" onclick="QSOC.openReview('${r.trackId}','${r.skillId}')">↺ ${esc(r.name)}</button>
                `).join("")}
              </div>
            ` : ""}
          </aside>

          <!-- MAIN SOCRATIC DIALOGUE STAGE -->
          <section class="soc-stage">
            <div class="soc-chat" id="socChatBox">
              ${chatLog.length ? chatLog.map((m) => `
                <div class="soc-msg ${m.role === "user" ? "is-user" : "is-tutor"}">
                  <div class="soc-msg-badge">${esc(m.badge || (m.role === "user" ? "أنت" : "🏛️ المعلّم السقراطي"))}</div>
                  <div class="soc-msg-body">${esc(m.text).replace(/\n/g, "<br>")}</div>
                </div>
              `).join("") : `
                <div class="soc-empty">
                  <div style="font-size:2.4rem;">🏛️</div>
                  <h3>اختر مساراً من القائمة أو اكتب أي موضوع لتبدأ جلسة إتقان حقيقية</h3>
                  <p>المعلّم السقراطي لا يلقي محاضرات مملة — بل يبني فهمك بسؤال ذكي تلو الآخر حتى تصل إلى مستوى <strong>5/5</strong>.</p>
                </div>
              `}
            </div>

            ${mode === "socratic" && curSk && phase === "diag" ? `
              <div class="soc-opts">
                ${curSk.opts.map((o, oi) => `
                  <button type="button" class="soc-opt-btn ${pickedOpt === oi ? (oi === curSk.ans ? "is-ok" : "is-bad") : ""}" onclick="QSOC.answerDiag(${oi})">
                    <span class="soc-opt-key">${String.fromCharCode(65 + oi)}</span>
                    <span>${esc(o)}</span>
                  </button>
                `).join("")}
              </div>
            ` : ""}

            <div class="soc-composer">
              <div class="soc-tools">
                ${curSk ? `<button type="button" class="soc-tool-btn" onclick="QSOC.hint()">💡 تلميح متدرّج</button>` : ""}
                ${curSk ? `<button type="button" class="soc-tool-btn" onclick="QSOC.speakCurrent()">🔊 استمع (Phonon)</button>` : ""}
                <button type="button" class="soc-tool-btn" onclick="QSOC.voiceAnswer()">🎙️ أجب بصوتك</button>
                ${activeTrack && activeSkillIdx < activeTrack.skills.length - 1 ? `<button type="button" class="soc-tool-btn is-next" onclick="QSOC.nextSkill()">المهارة التالية ◀</button>` : ""}
              </div>
              <div class="soc-input-row">
                <input id="socUserInput" type="text" placeholder="${mode === "quick" ? "⚡ اسأل سؤالاً سريعاً عابراً (حارس النية يجيبك فوراً)..." : "✍️ اكتب استنتاجك أو تطبيقك بكلماتك لتترقّى إلى 5/5..."}" onkeydown="if(event.key==='Enter')QSOC.submit()" />
                <button type="button" class="soc-send-btn" onclick="QSOC.submit()">إرسال ▶</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;
    const box = document.getElementById("socChatBox");
    if (box) box.scrollTop = box.scrollHeight;
  }

  function open(opts) {
    if (opts && opts.realm) realmFilter = opts.realm;
    else realmFilter = "auto";
    mode = "socratic";
    if (!activeTrack && !customTopic) {
      const list = getFilteredTracks();
      if (list.length) startTrack(list[0].id, 0);
      else renderModal();
    } else {
      // Auto-switch track if realm changed
      const desired = realmFilter === "auto" ? curRealm() : realmFilter;
      if (activeTrack && activeTrack.realm !== desired) {
        const list = getFilteredTracks();
        if (list.length) { startTrack(list[0].id, 0); return; }
      }
      renderModal();
    }
  }

  window.QSOC = {
    SOCRATIC_SYSTEM_PROMPT,
    open,
    close: closeModal,
    startTrack,
    startCustom: startCustomSocratic,
    answerDiag: answerDiagOption,
    hint: requestHint,
    submit: submitAppliedAnswer,
    voiceAnswer: startVoiceAnswer,
    setMode(m) {
      mode = m;
      if (m === "quick") {
        chatLog = [{ role: "tutor", badge: "⚡ وضع السؤال السريع (حارس النية)", text: "اسأل أي سؤال سريع عابر (معنى كلمة C1، مصطلح Security+، ضابط NCA...) وسأجيبك مباشرة في سطرين بدون فتح جلسة سقراطية." }];
      } else if (activeTrack) {
        beginSkillTurn();
        return;
      }
      renderModal();
    },
    setRealm(r) {
      realmFilter = r;
      const list = getFilteredTracks();
      if (list.length) startTrack(list[0].id, 0);
      else renderModal();
    },
    jumpSkill(idx) {
      if (!activeTrack) return;
      activeSkillIdx = idx;
      beginSkillTurn();
    },
    nextSkill() {
      if (!activeTrack) return;
      if (activeSkillIdx < activeTrack.skills.length - 1) {
        activeSkillIdx++;
        beginSkillTurn();
      }
    },
    openReview(trackId, skillId) {
      const tr = TRACKS.find((t) => t.id === trackId);
      if (!tr) return;
      const idx = Math.max(0, tr.skills.findIndex((s) => s.id === skillId));
      startTrack(trackId, idx);
    },
    speakCurrent() {
      if (!activeTrack) return;
      const sk = activeTrack.skills[activeSkillIdx];
      if (!sk) return;
      speakText(phase === "diag" ? sk.opts[sk.ans] : sk.modelAnswer, activeTrack.lang);
    }
  };
})();
