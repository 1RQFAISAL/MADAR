/* MADAR — Shared Content & Live Audio Engine for the 5 Independent Interactive Worlds
   Contains ONLY domain data, multi-language dictionary, lectures, public-domain literature,
   Socratic dialogue engine, and Web Audio procedural climate soundscapes.
   ZERO UI templates — every World builds its own 100% bespoke visual & interactive universe. */
(function (global) {
  "use strict";

  const NOVEL = {
    titleEn: "War and Peace",
    titleAr: "الحرب والسلام — ليو تولستوي",
    chapterEn: "Book I · Chapter I — An Evening in Petersburg",
    chapterAr: "الكتاب الأول · الفصل الأول — أمسية في بطرسبرغ",
    level: "C1 Advanced",
    pages: [
      {
        num: 1,
        en: "Well, Prince, so Genoa and Lucca are now just family estates of the Buonapartes. But I warn you, if you do not tell me that this means war, if you still try to defend the infamies and horrors perpetrated by that conqueror, I will have nothing more to do with you and you are no longer my friend.",
        ar: "«حسناً يا أمير، إذن صارت جنوة ولوكا الآن مجرد إقطاعات عائلية لآل بونابرت. لكني أحذّرك: إن لم تقل لي إن هذا يعني الحرب، وإن ظللت تحاول تبرير الفظائع والأهوال التي يرتكبها ذلك الغازي، فلن يكون بيني وبينك أي شأن بعد اليوم ولن تعود صديقي.»",
        c1Words: ["estates", "infamies", "perpetrated", "conqueror"]
      },
      {
        num: 2,
        en: "It was in July, 1805, and the speaker was the well-known Anna Pavlovna Scherer, maid of honor and favorite of the Empress. With these words she greeted Prince Vasili Kuragin, a man of high rank and importance, who was the first to arrive at her reception.",
        ar: "«كان ذلك في يوليو عام 1805، وكانت المتحدثة هي آنا بافلوفنا شيرير المعروفة، وصيفة الشرف والمقربة من الإمبراطورة. بهذه الكلمات استقبلت الأمير فاسيلي كوراغين، الرجل رفيع المنصب والأهمية، الذي كان أول الواصلين إلى حفل استقبالها.»",
        c1Words: ["reception", "importance", "rank", "greeted"]
      },
      {
        num: 3,
        en: "Prince Vasili always spoke languidly, like an actor repeating a stale part. Anna Pavlovna, on the contrary, despite her forty years, overflowed with animation and impulsiveness. To be an enthusiast had become her social vocation.",
        ar: "«كان الأمير فاسيلي يتحدث دائماً بفتور، كممثل يكرّر دوراً مكرراً مملّاً. أما آنا بافلوفنا، فعلى النقيض، رغم أعوامها الأربعين، كانت تفيض حيوية واندفاعاً؛ فقد صار الحماس رسالتها الاجتماعية الأولى.»",
        c1Words: ["languidly", "stale", "impulsiveness", "vocation"]
      },
      {
        num: 4,
        en: "If you have nothing better to do, Count, and if the prospect of spending an evening with a poor invalid is not too terrible, I shall be very charmed to see you tonight between seven and ten — Annette Scherer.",
        ar: "«إن لم يكن لديك ما هو أفضل لتفعله يا كونت، وإن لم تكن فكرة قضاء أمسية مع عليلة مسكينة مرعبة أكثر من اللازم، فسيسعدني كثيراً أن أراك الليلة بين السابعة والعاشرة — أنيت شيرير.»",
        c1Words: ["prospect", "invalid", "charmed", "terrible"]
      }
    ]
  };

  const DICT = {
    estates: { ar: "إقطاعات / أملاك عقارية", cefr: "C1", ipa: "/ɪˈsteɪts/", ex: "Vast hereditary estates across Europe." },
    infamies: { ar: "فظائع / أعمال شائنة", cefr: "C2", ipa: "/ˈɪn.fə.miz/", ex: "Historic infamies remembered for centuries." },
    perpetrated: { ar: "ارتكبَ (فعلاً شائناً)", cefr: "C1", ipa: "/ˈpɜː.pə.treɪ.tɪd/", ex: "Crimes perpetrated under the cover of diplomacy." },
    conqueror: { ar: "غازٍ / فاتح", cefr: "B2", ipa: "/ˈkɒŋ.kər.ər/", ex: "The conqueror reshaped the map of the continent." },
    reception: { ar: "حفل استقبال رسمي", cefr: "B2", ipa: "/rɪˈsep.ʃən/", ex: "An evening reception at the ambassador's residence." },
    importance: { ar: "أهمية / مكانة رفيعة", cefr: "B1", ipa: "/ɪmˈpɔː.təns/", ex: "A strategist of paramount importance." },
    rank: { ar: "رتبة / منزلة اجتماعية", cefr: "B2", ipa: "/ræŋk/", ex: "Officers of senior diplomatic rank." },
    greeted: { ar: "استقبلَ / رحّبَ بـ", cefr: "B1", ipa: "/ˈɡriː.tɪd/", ex: "She greeted the guests with composure." },
    languidly: { ar: "بفتور وتراخٍ أرستقراطي", cefr: "C2", ipa: "/ˈlæŋ.ɡwɪd.li/", ex: "He spoke languidly, hiding sharp calculation." },
    stale: { ar: "مستهلك / مكرّر باهت", cefr: "C1", ipa: "/steɪl/", ex: "Repeating a stale argument in parliament." },
    impulsiveness: { ar: "اندفاع / تلقائية حادة", cefr: "C1", ipa: "/ɪmˈpʌl.sɪv.nəs/", ex: "Her impulsiveness electrified the quiet salon." },
    vocation: { ar: "رسالة / شغف مهني", cefr: "C1", ipa: "/vəʊˈkeɪ.ʃən/", ex: "Engineering became his lifelong vocation." },
    prospect: { ar: "احتمال / أفق مستقبلي", cefr: "C1", ipa: "/ˈprɒs.pekt/", ex: "The prospect of mastering five languages." },
    invalid: { ar: "مريض / عليل", cefr: "C1", ipa: "/ˈɪn.və.lɪd/", ex: "She jested about being a frail invalid." },
    charmed: { ar: "مفتون / مسرور للغاية", cefr: "B2", ipa: "/tʃɑːmd/", ex: "I would be charmed to join the seminar." },
    terrible: { ar: "مريع / شاق للغاية", cefr: "B1", ipa: "/ˈter.ə.bəl/", ex: "A terrible storm swept the northern sea." },
    resilience: { ar: "مرونة صمود الأنظمة", cefr: "C1", ipa: "/rɪˈzɪl.jəns/", ex: "Grid resilience protects national energy infrastructure." },
    mitigation: { ar: "تخفيف المخاطر واحتواؤها", cefr: "C1", ipa: "/ˌmɪt.ɪˈɡeɪ.ʃən/", ex: "Zero-trust segmentation accelerates threat mitigation." },
    segmentation: { ar: "تقسيم وعزل الشبكات", cefr: "C1", ipa: "/ˌseɡ.menˈteɪ.ʃən/", ex: "OT/IT network segmentation isolates critical turbines." },
    diplomacy: { ar: "دبلوماسية / فن التفاوض", cefr: "C1", ipa: "/dɪˈpləʊ.mə.si/", ex: "Quiet diplomacy averted an escalation." },
    "good morning": { ar: "صباح الخير", cefr: "A1", ipa: "/ɡʊd ˈmɔː.nɪŋ/", ex: "Good morning, ready for today's C1 sprint." },
    "critical infrastructure": { ar: "البنية التحتية الحساسة", cefr: "C1", ipa: "/ˈkrɪt.ɪ.kəl ˈɪn.frə.strʌk.tʃər/", ex: "Protecting critical energy infrastructure under NCA OTCC." }
  };

  const LECTURES = [
    {
      id: "lec-1",
      track: "English C1 Mastery",
      speaker: "Dr. Eleanor Vance · Oxford Applied Linguistics",
      duration: "14:20",
      titleEn: "C1 Precision: Replacing Weak Verbs with Academic Authority",
      titleAr: "إتقان C1: استبدال الأفعال البسيطة بأسلوب أكاديمي رفيع",
      slides: [
        {
          tag: "SLIDE 01 · DIAGNOSTIC",
          headingEn: "Why B2 Speakers Plateau Before C1",
          headingAr: "لماذا يتوقف متعلم B2 قبل الوصول إلى C1؟",
          bullets: [
            { en: "B2 relies on safe verbs: make, do, get, show, say.", ar: "مستوى B2 يعتمد على أفعال عامة مكررة مثل make و get و show." },
            { en: "C1 chooses exact collocations: perpetuate, substantiate, mitigate, articulate.", ar: "مستوى C1 يختار المتلازمات الدقيقة مثل substantiate و mitigate." },
            { en: "IELTS Band 7.5+ rewards precision over rare obscure words.", ar: "الدرجة 7.5+ تكافئ الدقة السياقية لا الكلمات الغريبة المتكلّفة." }
          ],
          subtitleEn: "Notice how changing 'make the risk smaller' to 'mitigate operational risk' instantly signals C1 command.",
          subtitleAr: "لاحظ كيف أن تحويل «تقليل الخطر» بعبارة بسيطة إلى «mitigate operational risk» ينقلك فوراً لمستوى C1."
        },
        {
          tag: "SLIDE 02 · ARCHITECTURE",
          headingEn: "The 3-Layer Academic Argument Frame",
          headingAr: "هيكل الحجة الأكاديمية ثلاثي الطبقات",
          bullets: [
            { en: "1. Concession: 'While short-term costs remain substantial...'", ar: "1. الاستدراك الذكي: الاعتراف بالرأي المقابل أولاً بموضوعية." },
            { en: "2. Pivot: '...long-term systemic resilience far outweighs them.'", ar: "2. التحوّل الحاسم: تقديم الدليل الأقوى بربط منطقي محكم." },
            { en: "3. Evidence: Anchor every claim with a concrete metric or mechanism.", ar: "3. البرهان الملموس: ربط كل فكرة بآلية واضحة أو مؤشر قابل للقياس." }
          ],
          subtitleEn: "Every Band 8 essay opens its counter-paragraph with a controlled concession clause.",
          subtitleAr: "كل مقال بدرجة 8 في الآيلتس يفتتح فقرة الرأي المقابل بجملة استدراك متوازنة."
        },
        {
          tag: "SLIDE 03 · LIVE DRILL",
          headingEn: "Transform This Sentence to C1 Now",
          headingAr: "حوّل هذه الجملة إلى C1 الآن",
          bullets: [
            { en: "B1/B2: 'Many people think AI will change jobs a lot soon.'", ar: "الجملة البسيطة: يعتقد كثير من الناس أن الذكاء الاصطناعي سيغير الوظائف كثيراً قريباً." },
            { en: "C1 Target: 'There is widespread consensus that AI will fundamentally restructure labor markets.'", ar: "الهدف C1: يوجد إجماع واسع على أن الذكاء الاصطناعي سيعيد هيكلة أسواق العمل جذرياً." },
            { en: "Key C1 upgrades: widespread consensus · fundamentally restructure.", ar: "الترقيات الذهبية: widespread consensus و fundamentally restructure." }
          ],
          subtitleEn: "Speak the C1 version aloud twice at 0.85x clarity, then once at natural 1.0x cadence.",
          subtitleAr: "انطق النسخة C1 بصوت مسموع مرتين بسرعة واضحة 0.85x ثم مرة بالإيقاع الطبيعي."
        }
      ]
    },
    {
      id: "lec-2",
      track: "مدار الجامعة · Energy Cybersecurity (OT/ICS)",
      speaker: "م. فيصل — مختبر أمن البنية التحتية الحساسة (CNI)",
      duration: "18:45",
      titleEn: "Purdue Model & Zero-Trust Segmentation for Power Grids",
      titleAr: "نموذج بوردو وعزل شبكات أنظمة التحكم الصناعي في قطاع الطاقة",
      slides: [
        {
          tag: "SLIDE 01 · PURDUE MODEL",
          headingEn: "Separating Enterprise IT from Substation OT",
          headingAr: "فصل شبكة تقنية المعلومات عن شبكة محطات التشغيل OT",
          bullets: [
            { en: "Level 0–2: Physical sensors, PLCs, RTUs, and local HMI panels.", ar: "المستويات 0–2: الحساسات الفيزيائية و PLCs وواجهات التشغيل الميدانية." },
            { en: "Level 3.5 (IDMZ): Mandatory industrial demilitarized zone — zero direct IT-to-PLC routes.", ar: "المستوى 3.5 (IDMZ): منطقة العزل الصناعي — يُمنع أي اتصال مباشر من IT إلى PLC." },
            { en: "NCA OTCC-1:2022 mandates strict unidirectional gateways for telemetry.", ar: "ضوابط NCA OTCC تلزم ببوابات أحادية الاتجاه لنقل بيانات القياس الحساسة." }
          ],
          subtitleEn: "A single dual-homed engineering workstation bridging Level 4 to Level 1 collapses the entire defense-in-depth boundary.",
          subtitleAr: "محطة هندسية واحدة متصلة بالشبكتين معاً كفيلة بهدم كامل دفاعات العزل الصناعي."
        },
        {
          tag: "SLIDE 02 · DETECTION",
          headingEn: "Anomaly Detection on Modbus TCP & IEC 61850",
          headingAr: "رصد الشذوذ في بروتوكولات Modbus TCP و IEC 61850",
          bullets: [
            { en: "Passive TAP mirroring ensures zero latency on protection relays.", ar: "النسخ السلبي للشبكة يضمن صفر تأخير على مرحّلات الحماية الكهربائية." },
            { en: "Baseline normal polling cycles; alert immediately on unauthorized Write Coil commands.", ar: "تحديد نمط الاستعلام الطبيعي والتنبيه الفوري عند أي أمر كتابة غير مصرّح به." },
            { en: "Correlate OT alerts with SOC SIEM for unified incident response.", ar: "ربط تنبيهات OT مع مركز العمليات الأمنية SIEM للاستجابة الموحدة." }
          ],
          subtitleEn: "In critical energy infrastructure, availability and physical safety always come first before active blocking.",
          subtitleAr: "في البنية التحتية الحساسة للطاقة، الاستمرارية والسلامة الفيزيائية مقدّمتان دائماً على الحجب العشوائي."
        }
      ]
    }
  ];

  const LANGUAGES = [
    { code: "EN", nameAr: "الإنجليزية", native: "English · C1 Focus", flag: "🇬🇧", progress: 68, status: "التركيز الرئيسي", phrase: "Precision shapes clarity." },
    { code: "DE", nameAr: "الألمانية", native: "Deutsch · Goethe", flag: "🇩🇪", progress: 24, status: "محفوظ (هولد)", phrase: "Ordnung schafft Klarheit." },
    { code: "FR", nameAr: "الفرنسية", native: "Français · DELF", flag: "🇫🇷", progress: 18, status: "محفوظ (هولد)", phrase: "La clarté est la politesse." },
    { code: "IT", nameAr: "الإيطالية", native: "Italiano · CILS", flag: "🇮🇹", progress: 15, status: "محفوظ (هولد)", phrase: "La bellezza ispira la mente." },
    { code: "RU", nameAr: "الروسية", native: "Русский · TORFL", flag: "🇷🇺", progress: 12, status: "محفوظ (هولد)", phrase: "Знание — это сила." },
    { code: "ZH", nameAr: "الصينية", native: "中文 · HSK", flag: "🇨🇳", progress: 10, status: "محفوظ (هولد)", phrase: "学而不思则罔。" }
  ];

  const SOCRATIC_SCRIPT = [
    {
      level: 1,
      skill: "C1 Argumentation · التشخيص السقراطي",
      aiQuestion: "أهلاً فيصل! لن ألقِّنك القاعدة بل سنكتشفها معاً. في جملة:\n«AI makes big changes in security»\nما الكلمة الأضعف هنا برأيك، ولماذا يكتشف مصحح IELTS فوراً أنها مستوى B1 وليست C1؟",
      hint: "تلميح: انظر إلى الفعل (makes) والصفة (big) — هل هما دقيقان علمياً أم عامّان يصلحان لأي موضوع؟",
      modelAnswer: "أحسنت التفكير! كلمة «makes» و«big» عامّتان جداً. في C1 نستخدم «fundamentally reshapes» أو «precipitates profound shifts»."
    },
    {
      level: 2,
      skill: "OT Cybersecurity · عزل الشبكات (Purdue)",
      aiQuestion: "سؤال هندسي سقراطي سريع: لو طلب منك مهندس صيانة ربط جهاز PLC في محطة كهرباء مباشرة بالإنترنت للتحديث عن بُعد، ما أول خطر فيزيائي وسيبراني سيقع — وما البديل الآمن وفق نموذج Purdue؟",
      hint: "تلميح: فكّر في المستوى 3.5 (IDMZ) وجهاز Jump Host المعزول مع تحقق ثنائي.",
      modelAnswer: "تحليل ممتاز! الربط المباشر يكسر العزل بين Level 1 و Level 4 ويعرّض المحطة لأوامر تشغيل خبيثة. الحل: بوابة IDMZ + Jump Host مراقب + صلاحيات مؤقتة."
    },
    {
      level: 3,
      skill: "C1 Reading Inference · استنتاج النصوص",
      aiQuestion: "في افتتاحية «الحرب والسلام»، لماذا وصفت آنا بافلوفنا جنوة ولوكا بأنهما «مجرد إقطاعات عائلية لآل بونابرت»؟ هل هي تنقل خبراً جغرافياً أم تمارس أسلوباً بلاغياً محدداً؟",
      hint: "تلميح: لاحظ نبرة السخرية السياسية (irony / hyperbole) لاستفزاز الأمير فاسيلي.",
      modelAnswer: "بالضبط! هي تستخدم السخرية اللاذعة (biting irony) لتصوير توسع نابليون كطمع عائلي خاص، وهذه المهارة (قراءة النبرة الضمنية) هي قلب اختبار القراءة C1."
    }
  ];

  // Live Real Audio & Ambient Procedural Engine (Zero external audio files needed — works 100% offline!)
  class LiveAudioEngine {
    constructor() {
      this.ctx = null;
      this.ambientNodes = [];
      this.ambientType = "off";
      this.rate = 0.9;
      this.speaking = false;
    }

    ensureCtx() {
      if (!this.ctx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    }

    stopAmbient() {
      this.ambientNodes.forEach((n) => {
        try { n.stop && n.stop(); } catch (_) {}
        try { n.disconnect && n.disconnect(); } catch (_) {}
      });
      this.ambientNodes = [];
      this.ambientType = "off";
    }

    playAmbient(kind) {
      this.stopAmbient();
      if (!kind || kind === "off") return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      this.ambientType = kind;

      const bufferSize = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.025 * white) / 1.025;
        data[i] = kind === "rain" ? white * 0.25 + lastOut * 1.4 : lastOut * 2.2;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      if (kind === "rain") {
        filter.type = "bandpass";
        filter.frequency.value = 1100;
        filter.Q.value = 0.6;
        gain.gain.value = 0.14;
      } else if (kind === "fire") {
        filter.type = "lowpass";
        filter.frequency.value = 340;
        gain.gain.value = 0.22;
      } else if (kind === "cosmos") {
        filter.type = "lowpass";
        filter.frequency.value = 220;
        gain.gain.value = 0.16;
        // Add warm harmonic drone
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const og = ctx.createGain();
        osc1.type = "sine"; osc1.frequency.value = 110;
        osc2.type = "triangle"; osc2.frequency.value = 164.81;
        og.gain.value = 0.035;
        osc1.connect(og); osc2.connect(og); og.connect(ctx.destination);
        osc1.start(); osc2.start();
        this.ambientNodes.push(osc1, osc2, og);
      } else if (kind === "wind" || kind === "bamboo") {
        filter.type = "bandpass";
        filter.frequency.value = 520;
        filter.Q.value = 1.8;
        gain.gain.value = 0.13;
      } else {
        filter.type = "lowpass";
        filter.frequency.value = 480;
        gain.gain.value = 0.12;
      }

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
      this.ambientNodes.push(noise, filter, gain);
    }

    speak(text, lang, onState) {
      if (!global.speechSynthesis) return;
      global.speechSynthesis.cancel();
      if (!text) {
        this.speaking = false;
        onState && onState(false);
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "en-GB";
      u.rate = this.rate || 0.9;
      u.onstart = () => { this.speaking = true; onState && onState(true); };
      u.onend = () => { this.speaking = false; onState && onState(false); };
      u.onerror = () => { this.speaking = false; onState && onState(false); };
      global.speechSynthesis.speak(u);
    }

    stopSpeech() {
      if (global.speechSynthesis) global.speechSynthesis.cancel();
      this.speaking = false;
    }
  }

  function lookupWord(raw) {
    const clean = String(raw || "").trim().toLowerCase().replace(/[^a-z\s'-]/g, "");
    if (!clean) return null;
    if (DICT[clean]) return Object.assign({ word: clean }, DICT[clean]);
    // Partial match
    const keys = Object.keys(DICT);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].indexOf(clean) !== -1 || clean.indexOf(keys[i]) !== -1) {
        return Object.assign({ word: keys[i] }, DICT[keys[i]]);
      }
    }
    return {
      word: raw,
      ar: "ترجمة فورية سياقية (C1): مصطلح أكاديمي/أدبي جاهز للحفظ في بنك مفردات مَدار",
      cefr: "C1",
      ipa: "/" + clean.slice(0, 12) + "/",
      ex: "Click 'نطق' to hear natural pronunciation or save to SRS."
    };
  }

  function evaluateSocraticReply(userText, stepIndex) {
    const item = SOCRATIC_SCRIPT[stepIndex % SOCRATIC_SCRIPT.length];
    const t = String(userText || "").trim();
    if (t.length < 4) {
      return "اكتب ولو فكرة قصيرة من كلمتين — المهم أن تفكر وتستنتج بنفسك قبل أن أعطيك الإجابة!";
    }
    return item.modelAnswer + "\n\nالآن ننتقل للسؤال التالي لنرفع مستواك درجة إضافية.";
  }

  global.MADAR_WORLDS_DATA = {
    NOVEL,
    DICT,
    LECTURES,
    LANGUAGES,
    SOCRATIC_SCRIPT,
    audio: new LiveAudioEngine(),
    lookupWord,
    evaluateSocraticReply
  };
})(window);
