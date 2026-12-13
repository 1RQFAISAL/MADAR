/* MADAR 2.0 — Calm Academic OS Interactive Engine */
(function (global) {
  "use strict";

  const D = global.MADAR_V2_DATA;
  const STORE_SRS = "madar_v2_cornell_srs";
  const STORE_STAMPS = "madar_v2_passport_stamps";

  const state = {
    view: "today",
    lang: "en",
    langTab: "secrets", // secrets | prism | domain | c1lens | shadowing
    prismIdx: 0,
    novelIdx: 0,
    pageIdx: 0,
    handwriting: true,
    lecIdx: 0,
    slideIdx: 0,
    realm: "sun",
    manualRealm: false,
    hold5: true,
    drawerOpen: false,
    drawerTab: "socratic", // socratic | scenario | etym
    activeScenario: "sc-en-oxford",
    socraticStep: 0,
    socraticLog: [{ role: "ai", text: D.SOCRATIC[0].q }],
    c1Text: "I think AI makes a very big change in energy security, and it can fix a lot of bad problems. Good segmentation is very important to show real safety.",
    lastSpokenText: D.LANGS.en.greeting,
    lastSpokenLang: "en-GB",
    stamps: new Set(JSON.parse(localStorage.getItem(STORE_STAMPS) || '["en"]')),
    srs: JSON.parse(localStorage.getItem(STORE_SRS) || "null") || [
      { id: "seed-1", q: "ما معنى «mitigate» في تقارير C1 والأمن السيبراني؟", a: "يُخفف المخاطر ويحتوي أثرها (من اللاتينية mitis = لطيف/هادئ).", tag: "🇬🇧 C1", level: 1 },
      { id: "seed-2", q: "لماذا يرفض الإيطاليون الكاتشب على البيتزا؟", a: "احتراماً لنقاء المكون الواحد (طماطم San Marzano + ريحان + زيت زيتون فقط).", tag: "🇮🇹 ثقافة", level: 1 },
      { id: "seed-3", q: "ما وظيفة المستوى 3.5 (IDMZ) في نموذج Purdue؟", a: "منطقة عزل صناعي تفصل شبكة IT عن أجهزة PLC/OT وتمنع أي اتصال مباشر.", tag: "⚡ الجامعة OT", level: 1 }
    ],
    shadowRecUrl: null,
    mediaRecorder: null,
    recChunks: [],
    isRecording: false
  };

  function saveSRS() {
    localStorage.setItem(STORE_SRS, JSON.stringify(state.srs));
    updateSRSBadge();
  }
  function saveStamps() {
    localStorage.setItem(STORE_STAMPS, JSON.stringify([...state.stamps]));
  }
  function updateSRSBadge() {
    const b = document.getElementById("srsCountBadge");
    if (b) b.textContent = String(state.srs.length);
  }

  function addToSRS(q, a, tag) {
    if (state.srs.some((x) => x.q === q)) {
      toast("موجودة مسبقاً في دفتري (Cornell SRS)");
      return;
    }
    state.srs.unshift({ id: "srs-" + Date.now(), q, a, tag: tag || "📌 مَدار", level: 0 });
    saveSRS();
    toast("📌 تم الحفظ في بطاقات المراجعة الذكية (Cornell SRS)");
  }

  function toast(msg) {
    let t = document.getElementById("mv2Toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "mv2Toast";
      Object.assign(t.style, {
        position: "fixed", top: "20px", left: "50%", transform: "translateX(-50%)",
        zIndex: "400", padding: "10px 18px", borderRadius: "999px",
        background: "var(--accent)", color: "#fff", fontSize: "13px", fontWeight: "700",
        boxShadow: "0 14px 34px rgba(0,0,0,0.25)", transition: "opacity 0.3s ease"
      });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._tid);
    t._tid = setTimeout(() => { t.style.opacity = "0"; }, 2300);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-lang", state.lang);
    document.documentElement.setAttribute("data-realm", state.realm);
    const rb = document.getElementById("realmBtn");
    if (rb) rb.textContent = state.realm === "eclipse" ? "☀️ نهار اللغات" : "🌙 كسوف داكن";
    const ctx = document.getElementById("headerContext");
    const L = D.LANGS[state.lang];
    if (ctx) {
      ctx.textContent = state.view === "university"
        ? "مدار الجامعة (الكسوف) · علوم الحاسب وأمن الطاقة OT"
        : `${L.flag} ${L.nameAr} · ${L.themeName}`;
    }
  }

  function go(view) {
    state.view = view;
    closeWordPop();
    // Auto Sun / Eclipse Rhythm unless manually overridden
    if (!state.manualRealm) {
      state.realm = view === "university" ? "eclipse" : "sun";
    }
    document.querySelectorAll(".rail-btn[data-view]").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    applyTheme();
    renderView();
  }

  function setLang(code) {
    state.lang = code;
    if (!state.manualRealm && state.view !== "university") state.realm = "sun";
    applyTheme();
    renderView();
  }

  function toggleRealm() {
    state.manualRealm = true;
    state.realm = state.realm === "eclipse" ? "sun" : "eclipse";
    applyTheme();
  }

  function toggleMotion() {
    const on = document.body.classList.toggle("zero-motion");
    const b = document.getElementById("motionBtn");
    if (b) {
      b.textContent = on ? "✨ تفعيل الحركة" : "🧘 سكون";
      b.classList.toggle("active", on);
    }
  }

  // ==================== MAIN VIEW RENDERER ====================
  function renderView() {
    const host = document.getElementById("viewHost");
    host.classList.remove("view-enter");
    void host.offsetWidth;
    host.classList.add("view-enter");

    if (state.view === "today") renderToday(host);
    else if (state.view === "languages") renderLanguages(host);
    else if (state.view === "novels") renderNovels(host);
    else if (state.view === "university") renderUniversity(host);
    else renderSRS(host);
  }

  // 1) VIEW: TODAY (Orbit Timeline + Single Hold Bar + Polyglot Passport + Evening 60s Wrap — NO 5-min sprint!)
  function renderToday(host) {
    const stampedCount = state.stamps.size;
    host.innerHTML = `
      <section class="card" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;">
          <div>
            <div class="section-kicker">☀️ مدار يومك · فيصل راكان (C1 + علوم الحاسب)</div>
            <h2 class="section-title">صفاء كامل للتركيز — 80% لمذاكرتك و20% للأدوات</h2>
            <p class="section-sub">قفل صلاة الفجر محمي تلقائياً كل يوم، ومسارك الأساسي الآن هو <strong>الإنجليزية C1 (الهدف IELTS 7.5+)</strong> مع حفظ كامل للغات الخمس ومدار الجامعة.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="pill-btn primary" onclick="MV2.go('languages')">🌍 ادخل اللغات الست</button>
            <button class="pill-btn" onclick="MV2.go('novels')">📖 افتح الرواية</button>
            <button class="pill-btn" onclick="MV2.go('university')">⚡ مدار الجامعة</button>
          </div>
        </div>

        <div class="orbit-track">
          <div class="orbit-step fajr">
            <div class="orbit-time">05:00 — 05:30 ص</div>
            <div class="orbit-name">🕌 قفل صلاة الفجر</div>
            <div class="orbit-desc">محمي دائماً — صفر محاضرات أو تنبيهات في هذا الوقت.</div>
          </div>
          <div class="orbit-step">
            <div class="orbit-time">صباحاً · مدار الجامعة</div>
            <div class="orbit-name">⚡ علوم الحاسب و OT</div>
            <div class="orbit-desc">اختبارات الجامعة تنتهي 29-12-2026 · وضع الكسوف الهندسي.</div>
          </div>
          <div class="orbit-step now">
            <div class="orbit-time">التركيز الأساسي الآن</div>
            <div class="orbit-name">🇬🇧 سباق English C1</div>
            <div class="orbit-desc">التقدّم 68% · قراءة، كتابة C1، وظل صوتي بريطاني.</div>
          </div>
          <div class="orbit-step">
            <div class="orbit-time">مساءً · هدوء قبل النوم</div>
            <div class="orbit-name">📖 رواية + سرّ ثقافي</div>
            <div class="orbit-desc">صفحة من «الحرب والسلام» + بطاقة من خبايا أهل اللغة.</div>
          </div>
        </div>

        <div class="hold-strip">
          <div style="font-size:13px;">
            <strong>${state.hold5 ? "⏸️ اللغات الخمس (DE · FR · IT · RU · ZH) في الهولد المؤقت" : "▶️ جميع اللغات الست نشطة الآن"}</strong>
            <span style="color:var(--muted);margin-right:8px;">— كل دروسها وخباياها جاهزة بضغطة زر.</span>
          </div>
          <button class="pill-btn ${state.hold5 ? "" : "primary"}" onclick="MV2.toggleHold5()">
            ${state.hold5 ? "فك الهولد للخمس" : "تفعيل الهولد للتركيز على EN"}
          </button>
        </div>
      </section>

      <!-- POLYGLOT PASSPORT -->
      <section class="card" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="section-kicker">🪪 POLYGLOT PASSPORT · جواز سفر اللغات الست</div>
            <h2 class="section-title">أختامك الحضارية (${stampedCount} / 6 دول)</h2>
            <p class="section-sub">اضغط على أي صفحة دولة لطباعة ختمها والدخول مباشرة إلى ثيمها وخباياها الثقافية.</p>
          </div>
        </div>
        <div class="passport-grid">
          ${Object.entries(D.LANGS).map(([k, l]) => {
            const stamped = state.stamps.has(k);
            return `
              <div class="passport-page ${stamped ? "stamped" : ""}" onclick="MV2.stampAndOpen('${k}')">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-size:26px;">${l.flag}</span>
                  <span style="font-size:11.5px;color:var(--muted);font-weight:700;">${l.level} · ${l.progress}%</span>
                </div>
                <div style="font-size:16px;font-weight:800;margin-top:6px;">${l.nameAr}</div>
                <div style="font-size:12px;color:var(--muted);">${l.passportMotto}</div>
                <div class="stamp-seal">${stamped ? "✓ " + l.passportStamp : "اضغط للختم والاستكشاف"}</div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <!-- EVENING 60-SECOND WRAP -->
      <section class="card" style="background:linear-gradient(135deg, var(--surface-solid), var(--surface-soft));">
        <div class="section-kicker">🌙 ملخّص الختام الهادئ (60 ثانية)</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:10px;">
          <div><div style="font-size:24px;font-weight:800;color:var(--accent);">${state.srs.length} بطاقة</div><div style="font-size:12.5px;color:var(--muted);">محفوظة في دفتر المراجعة الذكية Cornell SRS</div></div>
          <div><div style="font-size:24px;font-weight:800;color:var(--accent-2);">${stampedCount} / 6 أختام</div><div style="font-size:12.5px;color:var(--muted);">مطبوعة في جواز سفرك اللغوي</div></div>
          <div><div style="font-size:24px;font-weight:800;color:var(--accent);">68% → C1</div><div style="font-size:12.5px;color:var(--muted);">«قطرات الماء المتواصلة تثقب الصخر الصلب»</div></div>
        </div>
      </section>
    `;
  }

  // 2) VIEW: LANGUAGES (Smooth 6-Lang Morph + Secrets 3D Flip + Prism + Domain Bridge + C1 Lens + Shadowing)
  function renderLanguages(host) {
    const L = D.LANGS[state.lang];
    host.innerHTML = `
      <div class="lang-bar">
        ${Object.entries(D.LANGS).map(([k, l]) => `
          <button class="lang-chip ${state.lang === k ? "active" : ""}" onclick="MV2.setLang('${k}')">
            <span>${l.flag}</span><span>${l.nameAr}</span>
            <span style="font-size:10.5px;opacity:0.78;">${l.code}</span>
          </button>
        `).join("")}
      </div>

      <section class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
          <div>
            <div class="section-kicker">${L.flag} ${L.native} · ${L.themeName}</div>
            <h2 class="section-title" style="direction:ltr;text-align:right;font-size:20px;">"${L.greeting}"</h2>
            <p class="section-sub">${L.greetingAr} · جو اللغة: <strong>${L.climateLabel}</strong></p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="pill-btn primary" onclick="MV2.speak('${esc(L.greeting)}','${L.speechLang}','${L.flag} تحية ${L.nameAr}')">🔊 استمع للتحية</button>
            <button class="pill-btn gold" onclick="MV2.openScenario('${L.secrets[0].scenarioId}')">🎭 جرّب موقفاً واقعياً</button>
          </div>
        </div>

        <div class="subtabs">
          <button class="subtab ${state.langTab === "secrets" ? "active" : ""}" onclick="MV2.setLangTab('secrets')">✨ خبايا وثقافة أهل اللغة</button>
          <button class="subtab ${state.langTab === "prism" ? "active" : ""}" onclick="MV2.setLangTab('prism')">💎 موشور اللغات الست</button>
          <button class="subtab ${state.langTab === "domain" ? "active" : ""}" onclick="MV2.setLangTab('domain')">⚡ جسر التخصص (حاسب وطاقة)</button>
          <button class="subtab ${state.langTab === "c1lens" ? "active" : ""}" onclick="MV2.setLangTab('c1lens')">✍️ عدسة الترقية لـ C1</button>
          <button class="subtab ${state.langTab === "shadowing" ? "active" : ""}" onclick="MV2.setLangTab('shadowing')">🎙️ استوديو الظل الصوتي</button>
        </div>

        <div id="langSubHost"></div>
      </section>
    `;

    const sub = document.getElementById("langSubHost");
    if (state.langTab === "secrets") renderSecrets(sub, L);
    else if (state.langTab === "prism") renderPrism(sub);
    else if (state.langTab === "domain") renderDomain(sub, L);
    else if (state.langTab === "c1lens") renderC1Lens(sub);
    else renderShadowing(sub, L);
  }

  function renderSecrets(sub, L) {
    sub.innerHTML = `
      <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">✨ اضغط على أي بطاقة لقلبها (` + "3D" + `) واكتشاف السرّ الثقافي، العبارة الحقيقية، النطق، وتجربة الموقف مع المعلّم AI.</p>
      <div class="secrets-grid">
        ${L.secrets.map((s) => `
          <div class="flip-card" onclick="this.classList.toggle('flipped')">
            <div class="flip-inner">
              <div class="flip-face flip-front">
                <div>
                  <div style="font-size:36px;margin-bottom:10px;">${s.icon}</div>
                  <div class="section-kicker">${L.flag} سرّ ثقافي · ${L.nameAr}</div>
                  <h3 style="font-size:18px;font-weight:800;margin:6px 0 8px;line-height:1.45;">${s.title}</h3>
                  <p style="font-size:13.5px;color:var(--muted);line-height:1.65;">${s.teaser}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--accent);font-weight:700;">
                  <span>اضغط لقلب البطاقة واكتشاف السر ↻</span>
                  <span>${L.code}</span>
                </div>
              </div>
              <div class="flip-face flip-back" onclick="event.stopPropagation()">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <strong style="font-size:14px;color:var(--accent);">${s.icon} ${s.title}</strong>
                    <button class="pill-btn" style="padding:3px 9px;font-size:11px;" onclick="this.closest('.flip-card').classList.remove('flipped')">↻</button>
                  </div>
                  <p style="font-size:12.8px;line-height:1.68;color:var(--ink);">${s.story}</p>
                  <div class="secret-phrase">
                    <div style="font-weight:700;direction:ltr;text-align:left;">"${s.phrase}"</div>
                    <div style="font-size:12px;color:var(--muted);margin-top:3px;">${s.phraseAr}</div>
                  </div>
                  <div style="font-size:11.8px;color:var(--accent-2);margin-bottom:10px;">💡 ${s.tip}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="pill-btn primary" style="padding:5px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(s.phrase)}','${L.speechLang}','${L.flag} عبارة ثقافية')">🔊 نطق</button>
                  <button class="pill-btn gold" style="padding:5px 10px;font-size:11.5px;" onclick="MV2.openScenario('${s.scenarioId}')">🎭 جرّب الموقف</button>
                  <button class="pill-btn" style="padding:5px 10px;font-size:11.5px;" onclick="MV2.addToSRS('${esc(s.title)}','${esc(s.phrase + " — " + s.phraseAr)}','${L.flag} ثقافة')">📌 حفظ SRS</button>
                </div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderPrism(sub) {
    const p = D.PRISM[state.prismIdx];
    sub.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <h3 style="font-size:18px;font-weight:800;">💎 ${p.title}</h3>
          <div style="font-size:14px;color:var(--accent);font-weight:600;margin-top:4px;">«${p.ar}»</div>
        </div>
        <div style="display:flex;gap:6px;">
          ${D.PRISM.map((x, i) => `<button class="pill-btn ${i === state.prismIdx ? "primary" : ""}" onclick="MV2.setPrism(${i})">مقارنة ${i + 1}</button>`).join("")}
        </div>
      </div>
      <div class="prism-grid">
        ${p.items.map((it) => `
          <div class="prism-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${it.flag} ${it.code}</strong>
              <button class="pill-btn" style="padding:4px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(it.text)}','${it.lang}','${it.flag} ${it.code}')">🔊 استمع</button>
            </div>
            <div style="font-size:15px;font-weight:700;direction:ltr;text-align:left;line-height:1.55;">${it.text}</div>
            <div style="font-size:12px;color:var(--muted);line-height:1.5;">✨ ${it.note}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderDomain(sub, L) {
    sub.innerHTML = `
      <p style="font-size:13.5px;color:var(--muted);margin-bottom:14px;">⚡ جسر التخصص: مفردات <strong>علوم الحاسب وأمن الطاقة والبنية التحتية الحساسة</strong> بلسان <strong>${L.nameAr}</strong>.</p>
      <div class="prism-grid">
        ${L.domainBridge.map((d) => `
          <div class="prism-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:16px;color:var(--accent);direction:ltr;">${d.term}</strong>
              <button class="pill-btn" style="padding:4px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(d.term + ". " + d.ex)}','${L.speechLang}','⚡ ${d.term}')">🔊 نطق</button>
            </div>
            <div style="font-size:15px;font-weight:700;">${d.ar}</div>
            <div style="font-size:12px;color:var(--muted);">${d.note}</div>
            <div style="font-size:12.5px;direction:ltr;text-align:left;padding:8px 10px;border-radius:10px;background:var(--surface-soft);margin-top:4px;">"${d.ex}"</div>
            <button class="pill-btn" style="align-self:flex-start;margin-top:4px;font-size:11.5px;" onclick="MV2.addToSRS('${esc(d.term)}','${esc(d.ar + " — " + d.ex)}','⚡ ${L.code} تخصص')">📌 احفظ في دفتري</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderC1Lens(sub) {
    sub.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div>
          <h3 style="font-size:17px;font-weight:800;">✍️ عدسة الترقية الفورية لـ C1 (Live C1 Writing Lens)</h3>
          <p style="font-size:12.5px;color:var(--muted);">اكتب أي فقرة إنجليزية — اضغط على أي كلمة مظلّلة بالأحمر لترقيتها فوراً لمستوى C1 الأكاديمي مع فهم السبب.</p>
        </div>
        <span class="pill-btn gold" id="c1ScorePill">جاري التحليل...</span>
      </div>
      <textarea class="c1-editor" id="c1Textarea" oninput="MV2.updateC1Lens(this.value)">${state.c1Text}</textarea>
      <div class="c1-lens-output" id="c1LensOut"></div>
      <div id="c1WhyBox" style="margin-top:10px;font-size:13px;color:var(--accent);font-weight:600;"></div>
    `;
    updateC1Lens(state.c1Text);
  }

  function updateC1Lens(txt) {
    state.c1Text = txt;
    let html = escHtml(txt);
    let weakCount = 0;
    D.C1_UPGRADES.forEach((rule, idx) => {
      const re = new RegExp("\\b" + rule.weak.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi");
      if (re.test(html)) {
        weakCount++;
        html = html.replace(re, (m) => `<span class="weak-tok" onclick="MV2.upgradeWeak(${idx})" title="اضغط للترقية إلى: ${rule.c1}">${m} ↗</span>`);
      }
    });
    const out = document.getElementById("c1LensOut");
    if (out) out.innerHTML = html || "<span style='color:var(--muted)'>اكتب جملة إنجليزية أعلاه...</span>";
    const pill = document.getElementById("c1ScorePill");
    if (pill) {
      const score = Math.max(52, 96 - weakCount * 7);
      pill.textContent = weakCount === 0 ? "🏆 مستوى C1 نقي (96/100)" : `المستوى الحالي: ${score}/100 (${weakCount} فرص للترقية)`;
    }
  }

  function upgradeWeak(idx) {
    const rule = D.C1_UPGRADES[idx];
    const firstChoice = rule.c1.split("/")[0].trim();
    const re = new RegExp("\\b" + rule.weak.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
    state.c1Text = state.c1Text.replace(re, firstChoice);
    const ta = document.getElementById("c1Textarea");
    if (ta) ta.value = state.c1Text;
    updateC1Lens(state.c1Text);
    const why = document.getElementById("c1WhyBox");
    if (why) why.textContent = `✨ تمّت الترقية: (${rule.weak}) ← (${firstChoice}) — ${rule.why}`;
  }

  function renderShadowing(sub, L) {
    const sample = L.secrets[0].phrase;
    sub.innerHTML = `
      <h3 style="font-size:17px;font-weight:800;margin-bottom:6px;">🎙️ استوديو الظل الصوتي (${L.flag} ${L.nameAr})</h3>
      <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">الخطوة 1: استمع للجملة بسرعة بطيئة ثم طبيعية · الخطوة 2: سجّل صوتك فور التوقف وقارن إيقاعك!</p>
      <div class="card" style="background:var(--surface-solid);margin-bottom:14px;">
        <div style="font-size:19px;font-weight:700;direction:ltr;text-align:left;margin-bottom:6px;">"${sample}"</div>
        <div style="font-size:13.5px;color:var(--muted);margin-bottom:14px;">${L.secrets[0].phraseAr}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="pill-btn primary" onclick="MV2.shadowPlay('${esc(sample)}','${L.speechLang}',0.72)">🐢 1) استمع 0.72×</button>
          <button class="pill-btn" onclick="MV2.shadowPlay('${esc(sample)}','${L.speechLang}',1.0)">⚡ 2) استمع 1.0×</button>
          <button class="pill-btn gold" id="recShadowBtn" onclick="MV2.toggleShadowRecord()">${state.isRecording ? "⏹ أوقف التسجيل" : "🎙️ 3) سجّل صوتك وقارن"}</button>
          <span id="shadowStatus" style="font-size:12.5px;color:var(--accent);font-weight:600;"></span>
        </div>
        ${state.shadowRecUrl ? `<div style="margin-top:14px;"><div style="font-size:12px;color:var(--muted);margin-bottom:4px;">تسجيلك الأخير (استمع وقارن النبرة):</div><audio controls src="${state.shadowRecUrl}" style="width:100%;height:38px;"></audio></div>` : ""}
      </div>
    `;
  }

  function shadowPlay(text, lang, rate) {
    D.audio.rate = rate;
    const st = document.getElementById("shadowStatus");
    if (st) st.textContent = "🔊 استمع بتركيز للنبرة...";
    D.audio.speak(text, lang, (on) => {
      if (!on && st) st.textContent = "⏳ دورك الآن! انطق الجملة بصوت مسموع (3 ثوانٍ)...";
    });
  }

  async function toggleShadowRecord() {
    const st = document.getElementById("shadowStatus");
    if (state.isRecording && state.mediaRecorder) {
      state.mediaRecorder.stop();
      state.isRecording = false;
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.recChunks = [];
      state.mediaRecorder = new MediaRecorder(stream);
      state.mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) state.recChunks.push(e.data); };
      state.mediaRecorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(state.recChunks, { type: "audio/webm" });
        state.shadowRecUrl = URL.createObjectURL(blob);
        renderView();
      };
      state.mediaRecorder.start();
      state.isRecording = true;
      const btn = document.getElementById("recShadowBtn");
      if (btn) btn.textContent = "⏹ أوقف التسجيل";
      if (st) st.textContent = "🔴 جاري تسجيل صوتك الآن...";
    } catch (_) {
      if (st) st.textContent = "⚠️ امنح المتصفح إذن الميكروفون لتسجيل صوتك والمقارنة.";
    }
  }

  // 3) VIEW: NOVELS (Quiet Two-Page Reading Sanctuary + Inline Spring Etymology Popover!)
  function renderNovels(host) {
    const nv = D.NOVELS[state.novelIdx];
    const p = nv.pages[state.pageIdx % nv.pages.length];
    const isEn = nv.lang === "en";
    const origHtml = p.orig.split(/(\s+)/).map((tok) => {
      const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
      if (!clean) return tok;
      const hi = p.highlights.includes(clean);
      return `<span class="read-word ${hi ? "hi" : ""}" onclick="MV2.openWordPop(event,'${clean}','${nv.speechLang}')">${tok}</span>`;
    }).join("");

    host.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
        <div>
          <div class="section-kicker">${nv.badge} · وضع القراءة الهادئ</div>
          <h2 class="section-title">${nv.titleAr}</h2>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          ${D.NOVELS.map((n, i) => `<button class="pill-btn ${i === state.novelIdx ? "primary" : ""}" onclick="MV2.selectNovel(${i})">${n.badge}</button>`).join("")}
          ${isEn ? `<button class="pill-btn" onclick="MV2.toggleHandwriting()">${state.handwriting ? "خط مطبعي" : "خط Caveat"}</button>` : ""}
          <button class="pill-btn primary" onclick="MV2.speak('${esc(p.orig)}','${nv.speechLang}','📖 ${nv.titleAr}')">🔊 قراءة الصفحة</button>
        </div>
      </div>

      <article class="book-spread">
        <div class="book-orig ${isEn && state.handwriting ? "" : "serif"}">${origHtml}</div>
        <div class="book-ar">${p.ar}</div>
      </article>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
        <span style="font-size:12.5px;color:var(--muted);">🌱 اضغط على أي كلمة (خاصة المظلّلة مثل <strong>estates · perpetrated · algorithm · resilience</strong>) لفتح ترجمتها + أصلها التاريخي عبر اللغات الست جنب الكلمة مباشرة!</span>
        <div style="display:flex;gap:8px;">
          <button class="pill-btn" onclick="MV2.stepNovelPage(-1)">الصفحة السابقة</button>
          <span class="pill-btn">${(state.pageIdx % nv.pages.length) + 1} / ${nv.pages.length}</span>
          <button class="pill-btn" onclick="MV2.stepNovelPage(1)">الصفحة التالية</button>
        </div>
      </div>
    `;
  }

  // 4) VIEW: UNIVERSITY & LECTURES (Automatic Eclipse Dark Mode + Clickable Dual Subtitles!)
  function renderUniversity(host) {
    const lec = D.LECTURES[state.lecIdx];
    const sl = lec.slides[state.slideIdx % lec.slides.length];
    const subEnHtml = sl.subEn.split(/(\s+)/).map((tok) => {
      const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
      return clean ? `<span class="read-word hi" onclick="MV2.openWordPop(event,'${clean}','en-GB')">${tok}</span>` : tok;
    }).join("");

    host.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
        <div>
          <div class="section-kicker">${lec.track}</div>
          <h2 class="section-title">${lec.titleAr}</h2>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button class="pill-btn ${state.lecIdx === 0 ? "primary" : ""}" onclick="MV2.selectLec(0)">⚡ أمن الطاقة OT/NCA</button>
          <button class="pill-btn ${state.lecIdx === 1 ? "primary" : ""}" onclick="MV2.selectLec(1)">🇬🇧 محاضرة English C1</button>
        </div>
      </div>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:12px;color:var(--accent-2);font-weight:700;">
          <span>${sl.tag}</span>
          <span>${lec.speaker}</span>
        </div>
        <h3 style="font-size:23px;font-weight:800;margin-bottom:4px;">${sl.headingAr}</h3>
        <div style="font-family:Inter,sans-serif;font-size:14.5px;color:var(--muted);direction:ltr;text-align:right;margin-bottom:18px;">${sl.headingEn}</div>

        <div style="display:grid;gap:12px;">
          ${sl.points.map((pt) => `
            <div style="padding:14px 16px;border-radius:14px;background:var(--surface-solid);border:1px solid var(--border);border-right:3px solid var(--accent);">
              <div style="font-size:14.5px;font-weight:700;line-height:1.6;">${pt.ar}</div>
              <div style="font-family:Inter,sans-serif;font-size:12.5px;color:var(--muted);margin-top:4px;direction:ltr;text-align:left;">${pt.en}</div>
            </div>
          `).join("")}
        </div>

        <div class="lec-sub-bar">
          <div style="font-size:11.5px;color:var(--accent-2);font-weight:700;margin-bottom:6px;">💬 الترجمة التفاعلية للمحاضر (اضغط أي كلمة إنجليزية لترجمتها وأصلها):</div>
          <div style="font-family:Inter,sans-serif;font-size:15.5px;direction:ltr;text-align:left;margin-bottom:6px;">${subEnHtml}</div>
          <div style="font-size:14px;color:var(--accent);font-weight:600;">${sl.subAr}</div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;gap:8px;">
            <button class="pill-btn primary" onclick="MV2.speak('${esc(sl.subEn)}','en-GB','🎓 شرح المحاضر')">🔊 استمع لشرح السلايد</button>
            <button class="pill-btn" onclick="MV2.addToSRS('${esc(sl.headingAr)}','${esc(sl.subAr)}','⚡ محاضرة')">📌 احفظ السلايد في دفتري</button>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="pill-btn" onclick="MV2.stepSlide(-1)">السابق</button>
            <span class="pill-btn">${(state.slideIdx % lec.slides.length) + 1} / ${lec.slides.length}</span>
            <button class="pill-btn" onclick="MV2.stepSlide(1)">التالي</button>
          </div>
        </div>
      </section>
    `;
  }

  // 5) VIEW: CORNELL SRS NOTEBOOK
  function renderSRS(host) {
    host.innerHTML = `
      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:18px;">
          <div>
            <div class="section-kicker">📌 CORNELL NOTES & SPACED REPETITION</div>
            <h2 class="section-title">دفتري والمراجعة الذكية (${state.srs.length} بطاقة)</h2>
            <p class="section-sub">كل كلمة أو سرّ ثقافي أو سلايد تحفظه ينزل هنا تلقائياً بصيغة سؤال وإجابة للاختبار الذاتي.</p>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;">
          ${state.srs.map((item, i) => `
            <div class="card" style="background:var(--surface-solid);padding:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="pill-btn" style="padding:3px 9px;font-size:11px;">${item.tag}</span>
                <button class="pill-btn" style="padding:3px 9px;font-size:11px;" onclick="MV2.deleteSRS(${i})">حذف</button>
              </div>
              <div style="font-size:15px;font-weight:800;line-height:1.5;margin-bottom:10px;">${item.q}</div>
              <details>
                <summary style="cursor:pointer;font-size:12.5px;color:var(--accent);font-weight:700;">👁️ اكشف الإجابة والشرح</summary>
                <p style="margin-top:8px;font-size:13.5px;line-height:1.65;color:var(--muted);">${item.a}</p>
              </details>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  // ==================== FLOATING SPRING WORD + ETYMOLOGY POPOVER ====================
  function openWordPop(ev, word, speechLang) {
    ev.stopPropagation();
    const r = D.lookupWord(word);
    const pop = document.getElementById("wordPop");
    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong style="font-family:Inter,sans-serif;font-size:20px;color:var(--accent);">${r.word}</strong>
        <button class="pill-btn" style="padding:3px 8px;font-size:11px;" onclick="MV2.closeWordPop()">✕</button>
      </div>
      <div style="font-size:11.5px;color:var(--muted);margin-bottom:6px;">${r.cefr} · ${r.ipa}</div>
      <div style="font-size:16px;font-weight:800;margin-bottom:8px;">${r.ar}</div>
      <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);font-size:12.5px;line-height:1.6;margin-bottom:8px;">
        <strong style="color:var(--accent-2);">🌱 أصل الكلمة وجذرها:</strong><br/>${r.origin}
        <div style="margin-top:6px;font-size:11.5px;color:var(--muted);direction:ltr;text-align:left;">${r.cognates}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="pill-btn primary" style="padding:5px 11px;font-size:12px;" onclick="MV2.speak('${esc(r.word)}','${speechLang || "en-GB"}','🔊 ${r.word}')">🔊 نطق</button>
        <button class="pill-btn" style="padding:5px 11px;font-size:12px;" onclick="MV2.addToSRS('ما معنى وأصل كلمة ${esc(r.word)}؟','${esc(r.ar + " — " + r.origin)}','🌱 أصل كلمة')">📌 حفظ في دفتري</button>
      </div>
    `;
    const x = Math.min(window.innerWidth - 360, Math.max(12, ev.clientX - 160));
    const y = Math.min(window.innerHeight - 280, Math.max(12, ev.clientY + 14));
    pop.style.left = x + "px";
    pop.style.top = y + "px";
    pop.classList.add("show");
    speak(r.word, speechLang || "en-GB", "🔊 " + r.word);
  }
  function closeWordPop() {
    const p = document.getElementById("wordPop");
    if (p) p.classList.remove("show");
  }
  document.addEventListener("click", (e) => {
    const pop = document.getElementById("wordPop");
    if (pop && pop.classList.contains("show") && !pop.contains(e.target)) closeWordPop();
  });

  // ==================== SPLIT-SCREEN SLIDING AI DRAWER ====================
  function toggleDrawer(force) {
    state.drawerOpen = typeof force === "boolean" ? force : !state.drawerOpen;
    document.body.classList.toggle("drawer-open", state.drawerOpen);
    if (state.drawerOpen) renderDrawer();
  }
  function setDrawerTab(t) {
    state.drawerTab = t;
    document.querySelectorAll("[data-dtab]").forEach((b) => b.classList.toggle("active", b.dataset.dtab === t));
    renderDrawer();
  }
  function openScenario(id) {
    state.activeScenario = id;
    state.drawerTab = "scenario";
    toggleDrawer(true);
    setDrawerTab("scenario");
  }

  function renderDrawer() {
    const body = document.getElementById("drawerBody");
    const foot = document.getElementById("drawerFoot");

    if (state.drawerTab === "socratic") {
      const cur = D.SOCRATIC[state.socraticStep % D.SOCRATIC.length];
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill-btn gold" style="font-size:11px;">مستوى ${cur.level}/5 · ${cur.tag}</span>
          <button class="pill-btn" style="font-size:11px;padding:4px 9px;" onclick="MV2.socraticHint()">💡 تلميح</button>
        </div>
        ${state.socraticLog.map((m) => `<div class="chat-bubble ${m.role}">${m.text}</div>`).join("")}
      `;
      foot.innerHTML = `
        <input class="clean-input" id="socInput" placeholder="اكتب استنتاجك السقراطي..." onkeydown="if(event.key==='Enter')MV2.sendSocratic()" />
        <button class="pill-btn primary" onclick="MV2.sendSocratic()">إرسال</button>
      `;
      body.scrollTop = body.scrollHeight;
    } else if (state.drawerTab === "scenario") {
      const sc = D.SCENARIOS[state.activeScenario] || D.SCENARIOS["sc-en-oxford"];
      body.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${Object.entries(D.SCENARIOS).map(([k, v]) => `<button class="pill-btn ${k === state.activeScenario ? "primary" : ""}" style="font-size:11px;padding:4px 9px;" onclick="MV2.openScenario('${k}')">${v.title.split(":")[1] || k}</button>`).join("")}
        </div>
        <div class="chat-bubble ai"><strong>${sc.title}</strong>\n\n${sc.intro}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${sc.options.map((opt, idx) => `<button class="pill-btn" style="text-align:right;justify-content:flex-start;padding:11px 14px;border-radius:14px;white-space:normal;" onclick="MV2.answerScenario(${idx})">${opt.text}</button>`).join("")}
        </div>
        <div id="scenarioFb"></div>
      `;
      foot.innerHTML = `<span style="font-size:12px;color:var(--muted);">اختر ردّك لترى التقييم الثقافي واللغوي الفوري.</span>`;
    } else {
      body.innerHTML = `
        <input class="clean-input" id="etymIn" placeholder="ابحث عن كلمة وأصلها: algorithm, coffee, diplomacy, resilience..." oninput="MV2.renderEtym(this.value)" />
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["algorithm","coffee","diplomacy","resilience","vocation","mitigate","perpetrated"].map((w) => `<button class="pill-btn" style="font-size:11px;padding:4px 9px;" onclick="document.getElementById('etymIn').value='${w}';MV2.renderEtym('${w}')">${w}</button>`).join("")}
        </div>
        <div id="etymOut"></div>
      `;
      foot.innerHTML = `<span style="font-size:12px;color:var(--muted);">🌱 جذر واحد يفتح لك 4 إلى 6 لغات معاً!</span>`;
      renderEtym("algorithm");
    }
  }

  function socraticHint() {
    const cur = D.SOCRATIC[state.socraticStep % D.SOCRATIC.length];
    state.socraticLog.push({ role: "ai", text: "💡 تلميح: " + cur.hint });
    renderDrawer();
  }
  function sendSocratic() {
    const inp = document.getElementById("socInput");
    const v = inp ? inp.value.trim() : "";
    if (!v) return;
    const cur = D.SOCRATIC[state.socraticStep % D.SOCRATIC.length];
    state.socraticLog.push({ role: "user", text: v });
    state.socraticLog.push({ role: "ai", text: cur.eval });
    state.socraticStep = (state.socraticStep + 1) % D.SOCRATIC.length;
    state.socraticLog.push({ role: "ai", text: "السؤال التالي:\n" + D.SOCRATIC[state.socraticStep].q });
    renderDrawer();
  }
  function answerScenario(idx) {
    const sc = D.SCENARIOS[state.activeScenario];
    const opt = sc.options[idx];
    const fb = document.getElementById("scenarioFb");
    if (fb) {
      fb.innerHTML = `<div class="chat-bubble ai" style="border-color:${opt.ok ? "#10b981" : "#e11d48"};">${opt.ok ? "✅ " : "⚠️ "}${opt.fb}</div>`;
    }
  }
  function renderEtym(w) {
    const r = D.lookupWord(w || "algorithm");
    const out = document.getElementById("etymOut");
    if (!out) return;
    out.innerHTML = `
      <div class="chat-bubble ai">
        <strong style="font-size:18px;color:var(--accent);">${r.word}</strong> <span style="font-size:12px;color:var(--muted);">${r.ipa} · ${r.cefr}</span>
        <div style="font-size:15.5px;font-weight:700;margin:6px 0;">${r.ar}</div>
        <div style="font-size:13px;margin-bottom:8px;">🌱 ${r.origin}</div>
        <div style="font-size:12px;color:var(--accent-2);direction:ltr;text-align:left;margin-bottom:10px;">${r.cognates}</div>
        <div style="display:flex;gap:6px;">
          <button class="pill-btn primary" style="padding:4px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(r.word)}','en-GB','🔊 ${r.word}')">🔊 نطق</button>
          <button class="pill-btn" style="padding:4px 10px;font-size:11.5px;" onclick="MV2.addToSRS('أصل ومعنى ${esc(r.word)}','${esc(r.ar + " — " + r.origin)}','🌱 أصل كلمة')">📌 حفظ SRS</button>
        </div>
      </div>
    `;
  }

  // ==================== COMMAND SPOTLIGHT (⌘K) ====================
  const COMMANDS = [
    { label: "☀️ الانتقال لصفحة اليوم وجواز السفر", keys: "اليوم جواز سفر today passport", run: () => go("today") },
    { label: "🇬🇧 الإنجليزية C1 + عدسة الكتابة", keys: "انجليزي english c1 writing", run: () => { state.lang = "en"; go("languages"); } },
    { label: "🇩🇪 الألمانية — ثيم باوهاوس وخبايا ألمانيا", keys: "المانيا الماني deutsch german", run: () => { state.lang = "de"; go("languages"); } },
    { label: "🇫🇷 الفرنسية — صالون باريس والكرواسون", keys: "فرنسا فرنسي french croissant", run: () => { state.lang = "fr"; go("languages"); } },
    { label: "🇮🇹 الإيطالية — توسكانا والبيتزا والكابتشينو", keys: "ايطاليا ايطالي italian pizza", run: () => { state.lang = "it"; go("languages"); } },
    { label: "🇷🇺 الروسية — بطرسبرغ والأدب والابتسامة", keys: "روسيا روسي russian literature", run: () => { state.lang = "ru"; go("languages"); } },
    { label: "🇨🇳 الصينية — الحبر واليشم وحفظ ماء الوجه", keys: "صين صيني chinese mianzi", run: () => { state.lang = "zh"; go("languages"); } },
    { label: "📖 مكتبة الروايات الكلاسيكية", keys: "رواية روايات war peace book", run: () => go("novels") },
    { label: "⚡ مدار الجامعة — أمن الطاقة OT و NCA", keys: "جامعة university ot cyber purdue", run: () => go("university") },
    { label: "🧠 فتح المعلّم السقراطي AI", keys: "سقراطي معلم ai tutor", run: () => { state.drawerTab = "socratic"; toggleDrawer(true); } },
    { label: "🌱 فتح خريطة أصل الكلمات (algorithm / coffee)", keys: "اصل كلمة etymology algorithm coffee", run: () => { state.drawerTab = "etym"; toggleDrawer(true); } },
    { label: "🌧️ تشغيل صوت مطر المذاكرة الهادئ", keys: "مطر صوت rain ambient", run: () => setAmbient("rain") },
    { label: "🧘 تبديل وضع السكون التام (إيقاف الأنميشن)", keys: "سكون motion focus", run: () => toggleMotion() }
  ];

  function openSpotlight() {
    document.getElementById("spotlightOverlay").classList.add("open");
    const inp = document.getElementById("spotInput");
    inp.value = ""; inp.focus();
    renderSpotlight("");
  }
  function closeSpotlight() {
    document.getElementById("spotlightOverlay").classList.remove("open");
  }
  function renderSpotlight(q) {
    const low = String(q || "").trim().toLowerCase();
    const list = document.getElementById("spotList");
    const matched = COMMANDS.filter((c) => !low || c.label.toLowerCase().includes(low) || c.keys.includes(low));
    let extra = "";
    if (low && /^[a-z]+$/.test(low)) {
      const r = D.lookupWord(low);
      extra = `<div class="spot-item" onclick="MV2.closeSpotlight();MV2.setDrawerTab('etym');MV2.toggleDrawer(true);setTimeout(()=>MV2.renderEtym('${esc(low)}'),60)"><span>🌱 ترجمة وأصل كلمة <strong>${r.word}</strong>: ${r.ar}</span><span class="kbd">Enter</span></div>`;
    }
    list.innerHTML = extra + matched.map((c) => `<div class="spot-item" onclick="MV2.runSpotCmd(${COMMANDS.indexOf(c)})"><span>${c.label}</span><span class="kbd">↵</span></div>`).join("");
  }
  function runSpotCmd(i) { closeSpotlight(); COMMANDS[i].run(); }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSpotlight();
    } else if (e.key === "Escape") {
      closeSpotlight(); closeWordPop();
    }
  });

  // ==================== QUIET CORNER AUDIO CAPSULE & LIVE WAVEFORM ====================
  function speak(text, lang, label) {
    state.lastSpokenText = text;
    state.lastSpokenLang = lang || "en-GB";
    const lbl = document.getElementById("capLabel");
    const btn = document.getElementById("capPlayBtn");
    if (lbl && label) lbl.textContent = label;
    D.audio.speak(text, state.lastSpokenLang, (on) => {
      if (btn) btn.textContent = on ? "⏹" : "▶";
    });
  }
  function toggleCapsuleAudio() {
    if (D.audio.speaking) {
      D.audio.stopSpeak();
      document.getElementById("capPlayBtn").textContent = "▶";
    } else {
      speak(state.lastSpokenText, state.lastSpokenLang, "🎧 جاري التشغيل...");
    }
  }
  function toggleCapsuleExpand() {
    document.getElementById("audioCapsule").classList.toggle("expanded");
  }
  function setSpeed(v) { D.audio.rate = parseFloat(v) || 0.9; toast("⚡ سرعة الصوت: " + v + "×"); }
  function setAmbient(k) { D.audio.playAmbient(k); toast(k === "off" ? "🔇 تم إيقاف صوت الخلفية" : "🎧 تم تفعيل جو المذاكرة الهادئ"); }

  // Mini Waveform inside Audio Capsule
  const wC = document.getElementById("capWave"), wCtx = wC.getContext("2d");
  let wt = 0;
  function animWave() {
    wCtx.clearRect(0, 0, wC.width, wC.height);
    const active = D.audio.speaking || D.audio.ambient !== "off";
    wt += active ? 0.14 : 0.03;
    const bars = 9;
    wCtx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#143d2e";
    for (let i = 0; i < bars; i++) {
      const h = active ? 4 + Math.abs(Math.sin(wt + i * 0.6)) * 14 : 4;
      wCtx.fillRect(i * 6, (wC.height - h) / 2, 3.5, h);
    }
    requestAnimationFrame(animWave);
  }
  animWave();

  // ==================== SUBTLE LIVING CLIMATE CANVAS (Per-Language Atmosphere) ====================
  const aC = document.getElementById("ambientCanvas"), aCtx = aC.getContext("2d");
  let parts = [];
  function resizeAmb() {
    aC.width = window.innerWidth; aC.height = window.innerHeight;
    parts = Array.from({ length: 44 }, () => ({
      x: Math.random() * aC.width, y: Math.random() * aC.height,
      r: Math.random() * 2.4 + 0.8, vx: Math.random() * 0.4 - 0.2, vy: Math.random() * 0.8 + 0.35
    }));
  }
  window.addEventListener("resize", resizeAmb); resizeAmb();
  function animAmb() {
    aCtx.clearRect(0, 0, aC.width, aC.height);
    if (!document.body.classList.contains("zero-motion")) {
      const kind = state.realm === "eclipse" ? "stars" : D.LANGS[state.lang].climateKind;
      parts.forEach((p) => {
        if (kind === "rain") {
          p.y += p.vy * 5.2; p.x -= 0.4;
          if (p.y > aC.height) { p.y = -12; p.x = Math.random() * aC.width; }
          aCtx.strokeStyle = "rgba(20, 61, 46, 0.13)"; aCtx.lineWidth = 1;
          aCtx.beginPath(); aCtx.moveTo(p.x, p.y); aCtx.lineTo(p.x - 1, p.y + 12); aCtx.stroke();
        } else if (kind === "snow" || kind === "stars") {
          p.y += kind === "snow" ? p.vy * 0.8 : 0.08;
          if (p.y > aC.height) { p.y = -4; p.x = Math.random() * aC.width; }
          aCtx.fillStyle = kind === "stars" ? "rgba(56, 189, 248, 0.24)" : "rgba(30, 48, 72, 0.18)";
          aCtx.beginPath(); aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); aCtx.fill();
        } else {
          p.y += p.vy * 0.45; p.x += p.vx + 0.2;
          if (p.y > aC.height) { p.y = -6; p.x = Math.random() * aC.width; }
          if (p.x > aC.width) p.x = 0;
          aCtx.fillStyle = kind === "leaves" ? "rgba(184, 59, 42, 0.16)" : "rgba(181, 137, 56, 0.14)";
          aCtx.beginPath(); aCtx.ellipse(p.x, p.y, p.r * 1.8, p.r * 0.9, 0.5, 0, Math.PI * 2); aCtx.fill();
        }
      });
    }
    requestAnimationFrame(animAmb);
  }
  animAmb();

  // Helpers
  function esc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, " "); }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // Public API
  global.MV2 = {
    go, setLang, toggleRealm, toggleMotion,
    toggleHold5: () => { state.hold5 = !state.hold5; renderView(); },
    stampAndOpen: (k) => { state.stamps.add(k); saveStamps(); state.lang = k; state.langTab = "secrets"; go("languages"); toast(`🪪 تم ختم جواز السفر: ${D.LANGS[k].passportStamp}`); },
    setLangTab: (t) => { state.langTab = t; renderView(); },
    setPrism: (i) => { state.prismIdx = i; renderView(); },
    updateC1Lens, upgradeWeak, shadowPlay, toggleShadowRecord,
    selectNovel: (i) => { state.novelIdx = i; state.pageIdx = 0; renderView(); },
    stepNovelPage: (d) => { const n = D.NOVELS[state.novelIdx].pages.length; state.pageIdx = (state.pageIdx + d + n) % n; renderView(); },
    toggleHandwriting: () => { state.handwriting = !state.handwriting; renderView(); },
    selectLec: (i) => { state.lecIdx = i; state.slideIdx = 0; renderView(); },
    stepSlide: (d) => { const n = D.LECTURES[state.lecIdx].slides.length; state.slideIdx = (state.slideIdx + d + n) % n; renderView(); },
    deleteSRS: (i) => { state.srs.splice(i, 1); saveSRS(); renderView(); },
    addToSRS, openWordPop, closeWordPop,
    toggleDrawer, setDrawerTab, openScenario, socraticHint, sendSocratic, answerScenario, renderEtym,
    openSpotlight, closeSpotlight, renderSpotlight, runSpotCmd,
    speak, toggleCapsuleAudio, toggleCapsuleExpand, setSpeed, setAmbient
  };

  // Init
  updateSRSBadge();
  applyTheme();
  renderView();
})(window);
