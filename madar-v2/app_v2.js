/* MADAR 2.0 — Atmospheric Country Glass OS + 100% Isolated Sun (Languages) & Eclipse (University)
   Powered by FULL real MADAR libraries (500 Songs, 500 Novels, 500 Oxford C1 Words, 100 C1 Drills,
   30 C1 Passages, 10 Pre-cached Classics + Paintings, Comics, ALL University Courses & Full NCA Controls). */
(function (global) {
  "use strict";

  const D = global.MADAR_V2_DATA;
  const STORE_SRS_SUN = "madar_v2_srs_sun_only";
  const STORE_SRS_ECLIPSE = "madar_v2_srs_eclipse_only";
  const STORE_STAMPS = "madar_v2_passport_stamps";

  const state = {
    realm: "sun", // "sun" (100% Languages) | "eclipse" (100% University & Cyber)
    sunView: "languages", // Start right inside the breathtaking living Country World! ("today"|"languages"|"songs"|"novels"|"srs")
    uniView: "courses",   // "courses"|"nca"|"schedule"|"srs"
    lang: "en",
    langTab: "secrets",   // secrets | songs | bank | prism | c1lens | shadowing
    prismIdx: 0,
    oxDeckIdx: 0,
    drillIdx: 0,
    songQuery: "",
    selectedSongId: null,
    novelQuery: "",
    activeNovel: null,
    pageIdx: 0,
    handwriting: true,
    ncaFwIdx: 0,
    ncaQuery: "",
    hold5: true,
    drawerOpen: false,
    drawerTab: "socratic",
    activeScenario: "sc-en-oxford",
    socraticSunStep: 0,
    socraticUniStep: 0,
    socraticSunLog: [{ role: "ai", text: D.SOCRATIC_SUN[0].q }],
    socraticUniLog: [{ role: "ai", text: D.SOCRATIC_ECLIPSE[0].q }],
    c1Text: "I think reading literature makes a very big change in language mastery, and it helps a lot to show good ideas clearly. Daily immersion is very important.",
    lastSpokenText: D.LANGS.en.greeting,
    lastSpokenLang: "en-GB",
    stamps: new Set(JSON.parse(localStorage.getItem(STORE_STAMPS) || '["en"]')),
    srsSun: JSON.parse(localStorage.getItem(STORE_SRS_SUN) || "null") || [
      { id: "sun-1", q: "ما سرّ الأدب البريطاني المُبطّن (Understatement)؟", a: "تغليف النقد بعبارات هادئة مثل «With respect, I see it somewhat differently» — علامة إتقان C1.", tag: "🇬🇧 C1" },
      { id: "sun-2", q: "لماذا يرفض الإيطاليون الكاتشب على البيتزا؟", a: "احتراماً لنقاء المكون الواحد (طماطم San Marzano + ريحان + زيت زيتون فقط).", tag: "🇮🇹 ثقافة" },
      { id: "sun-3", q: "ما أصل كلمة «coffee»؟", a: "عربي أصيل 100% (قهوة ← kahve ← caffè ← coffee / Kaffee / café / кофе / 咖啡).", tag: "🌱 أصل كلمة" }
    ],
    srsEclipse: JSON.parse(localStorage.getItem(STORE_SRS_ECLIPSE) || "null") || [
      { id: "uni-1", q: "ما وظيفة المستوى 3.5 (IDMZ) في نموذج Purdue؟", a: "منطقة عزل صناعي تفصل شبكة IT عن أجهزة PLC/OT وتمنع أي اتصال مباشر.", tag: "⚡ OTCC" },
      { id: "uni-2", q: "ما متطلب ضابط NCA ECC 1-2 لاستقلالية الأمن السيبراني؟", a: "إنشاء إدارة مستقلة للأمن السيبراني يرأسها مختص سعودي متفرغ ترتبط مباشرة برئيس الجهة بعيداً عن IT.", tag: "🛡️ NCA ECC" }
    ],
    shadowRecUrl: null,
    mediaRecorder: null,
    recChunks: [],
    isRecording: false
  };

  function curSRS() { return state.realm === "eclipse" ? state.srsEclipse : state.srsSun; }
  function saveSRS() {
    localStorage.setItem(STORE_SRS_SUN, JSON.stringify(state.srsSun));
    localStorage.setItem(STORE_SRS_ECLIPSE, JSON.stringify(state.srsEclipse));
    renderRail();
  }
  function saveStamps() { localStorage.setItem(STORE_STAMPS, JSON.stringify([...state.stamps])); }

  function addToSRS(q, a, tag) {
    const arr = curSRS();
    if (arr.some((x) => x.q === q)) { toast("موجودة مسبقاً في دفتري"); return; }
    arr.unshift({ id: "srs-" + Date.now(), q, a, tag: tag || "📌 مَدار" });
    saveSRS();
    toast(state.realm === "eclipse" ? "📌 حُفظت في دفتري الجامعي (الكسوف)" : "📌 حُفظت في دفتري اللغوي (الشمس)");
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
        boxShadow: "0 14px 34px rgba(0,0,0,0.3)", transition: "opacity 0.3s ease"
      });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._tid);
    t._tid = setTimeout(() => { t.style.opacity = "0"; }, 2300);
  }

  // ==================== REALM & FULL-BLEED COUNTRY BACKDROP ====================
  function applyVisualWorld() {
    const isUni = state.realm === "eclipse";
    document.documentElement.setAttribute("data-realm", state.realm);
    document.documentElement.setAttribute("data-lang", state.lang);

    const L = D.LANGS[state.lang];
    const bgEl = document.getElementById("worldBackdrop");
    if (bgEl) {
      bgEl.style.backgroundImage = isUni ? "url('assets/bg_eclipse.jpg')" : `url('${L.bg}')`;
    }
    const logo = document.getElementById("railLogoImg");
    if (logo) logo.src = isUni ? "../assets/madar_logo_eclipse.png" : "../assets/madar_logo_sun.png";

    const wm = document.getElementById("brandWordmark");
    if (wm) wm.textContent = isUni ? "مَدار · الجامعة" : "مَدار · اللغات";

    const ctx = document.getElementById("headerContext");
    if (ctx) {
      ctx.textContent = isUni
        ? "🌙 عالم الكسوف المعزول · علوم الحاسب والأمن السيبراني و NCA"
        : `${L.flag} ${L.placeAr} · ${L.climateLabel}`;
    }

    const rBtn = document.getElementById("realmSwitchBtn");
    if (rBtn) rBtn.textContent = isUni ? "☀️ العودة لعالم اللغات (الشمس)" : "🌙 عالم الجامعة (الكسوف)";

    const mBtn = document.getElementById("musicQuickBtn");
    if (mBtn) {
      mBtn.style.display = isUni ? "none" : "inline-flex";
      const playing = D.audio.musicLang === state.lang;
      mBtn.textContent = playing ? "⏹ إيقاف موسيقى البلد" : `🎵 ${L.musicLabel.split("+")[0].trim()}`;
      mBtn.classList.toggle("primary", playing);
    }
    const cmBtn = document.getElementById("capMusicBtn");
    if (cmBtn) {
      const playing = D.audio.musicLang === state.lang;
      cmBtn.textContent = playing ? "⏹ إيقاف موسيقى البلد" : `🎵 موسيقى ${L.nameAr}`;
    }
  }

  function renderRail() {
    const nav = document.getElementById("railNav");
    if (!nav) return;
    if (state.realm === "sun") {
      const items = [
        { id: "today", ic: "☀️", lb: "اليوم" },
        { id: "languages", ic: "🌍", lb: "اللغات" },
        { id: "songs", ic: "🎵", lb: "الأغاني" },
        { id: "novels", ic: "📖", lb: "الروايات" },
        { id: "srs", ic: "📌", lb: "دفتري", badge: state.srsSun.length }
      ];
      nav.innerHTML = items.map((it) => `
        <button class="rail-btn ${state.sunView === it.id ? "active" : ""}" onclick="MV2.goSun('${it.id}')">
          <span class="ic">${it.ic}</span><span>${it.lb}</span>
          ${it.badge !== undefined ? `<span class="rail-badge">${it.badge}</span>` : ""}
        </button>
      `).join("");
    } else {
      const items = [
        { id: "courses", ic: "🎓", lb: "المقررات" },
        { id: "nca", ic: "🛡️", lb: "NCA" },
        { id: "schedule", ic: "📅", lb: "الجدول" },
        { id: "srs", ic: "📌", lb: "دفتري", badge: state.srsEclipse.length }
      ];
      nav.innerHTML = items.map((it) => `
        <button class="rail-btn ${state.uniView === it.id ? "active" : ""}" onclick="MV2.goUni('${it.id}')">
          <span class="ic">${it.ic}</span><span>${it.lb}</span>
          ${it.badge !== undefined ? `<span class="rail-badge">${it.badge}</span>` : ""}
        </button>
      `).join("");
    }
  }

  function switchRealm(forceRealm) {
    state.realm = forceRealm || (state.realm === "sun" ? "eclipse" : "sun");
    closeWordPop();
    D.audio.stopMusic();
    applyVisualWorld();
    renderRail();
    renderView();
    if (state.drawerOpen) renderDrawer();
    toast(state.realm === "eclipse" ? "🌙 دخلت عالم الجامعة المعزول (الكسوف)" : "☀️ عدت إلى عالم اللغات الست (الشمس)");
  }

  function goSun(v) {
    state.realm = "sun";
    state.sunView = v;
    closeWordPop();
    applyVisualWorld();
    renderRail();
    renderView();
  }
  function goUni(v) {
    state.realm = "eclipse";
    state.uniView = v;
    closeWordPop();
    applyVisualWorld();
    renderRail();
    renderView();
  }
  function goHome() {
    if (state.realm === "eclipse") goUni("courses");
    else goSun("today");
  }

  function setLang(code) {
    const wasMusic = Boolean(D.audio.musicLang);
    state.lang = code;
    if (wasMusic) D.audio.playCountryMusic(code);
    applyVisualWorld();
    renderView();
  }

  function toggleCountryMusic() {
    if (state.realm === "eclipse") return;
    const playing = D.audio.playCountryMusic(state.lang);
    const L = D.LANGS[state.lang];
    applyVisualWorld();
    document.getElementById("capLabel").textContent = playing ? `${L.flag} ${L.musicLabel}` : "🎧 استوديو الصوت والموسيقى";
    toast(playing ? `🎵 تم تشغيل: ${L.musicLabel}` : "⏹ تم إيقاف موسيقى البلد");
  }

  function toggleMotion() {
    const on = document.body.classList.toggle("zero-motion");
    const b = document.getElementById("motionBtn");
    if (b) { b.textContent = on ? "✨ تفعيل الحركة" : "🧘 سكون"; b.classList.toggle("primary", on); }
  }

  // Subtle Mouse Parallax on Country Backdrop
  window.addEventListener("mousemove", (e) => {
    if (document.body.classList.contains("zero-motion")) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -10;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    const bg = document.getElementById("worldBackdrop");
    if (bg) bg.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
  });

  // ==================== MASTER VIEW ROUTER ====================
  function renderView() {
    const host = document.getElementById("viewHost");
    host.classList.remove("view-enter");
    void host.offsetWidth;
    host.classList.add("view-enter");

    if (state.realm === "sun") {
      if (state.sunView === "today") renderSunToday(host);
      else if (state.sunView === "languages") renderSunLanguages(host);
      else if (state.sunView === "songs") renderSongsLibrary(host, null);
      else if (state.sunView === "novels") renderNovelsLibrary(host);
      else renderSRS(host);
    } else {
      if (state.uniView === "courses") renderUniCourses(host);
      else if (state.uniView === "nca") renderUniNCA(host);
      else if (state.uniView === "schedule") renderUniSchedule(host);
      else renderSRS(host);
    }
  }

  // ==================== ☀️ SUN REALM (100% PURE LANGUAGES — ZERO UNIVERSITY MIXING!) ====================
  function renderSunToday(host) {
    const L = D.LANGS[state.lang];
    const totalSongs = (global.CULTURAL_LIBRARY ? global.CULTURAL_LIBRARY.songs.length : 0) + D.EN_SONGS.length;
    const totalNovels = (global.CULTURAL_LIBRARY ? global.CULTURAL_LIBRARY.novels.length : 0) + (global.MADAR_CLASSICS_5LANGS ? global.MADAR_CLASSICS_5LANGS.length : 0);
    const totalOx = global.EN_C1_REAL ? global.EN_C1_REAL.oxford500.reduce((a, d) => a + d.items.length, 0) : 500;
    const totalDrills = global.EN_C1_BANK ? global.EN_C1_BANK.drills.length : 100;

    host.innerHTML = `
      <section class="scenic-hero" style="background-image:url('${L.bg}');">
        <div class="hero-place">${L.flag} ${L.placeAr} · ${L.climateLabel}</div>
        <div class="hero-meta-row">
          <div>
            <h2 style="font-family:Amiri,serif;font-size:34px;line-height:1.15;margin-bottom:4px;">ملاذ اللغات الست الحية</h2>
            <p style="font-size:14px;color:rgba(255,255,255,0.88);max-width:600px;">
              معزول 100% للغات وثقافاتها وأغانيها ورواياتها — موصول بمكتبتك الكاملة: <strong>${totalOx} كلمة Oxford C1</strong> · <strong>${totalDrills} تمرين قواعد</strong> · <strong>${totalSongs} أغنية</strong> · <strong>${totalNovels} رواية</strong>.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="pill-btn primary" onclick="MV2.toggleCountryMusic()">🎵 ${L.musicLabel.split("+")[0].trim()}</button>
            <button class="pill-btn" onclick="MV2.goSun('languages')">🌍 ادخل اللغات الست</button>
          </div>
        </div>
      </section>

      <section class="card" style="margin-bottom:18px;">
        <div class="section-kicker">☀️ مدارك اللغوي اليومي (معزول تماماً عن الجامعة)</div>
        <div class="orbit-track">
          <div class="orbit-step fajr">
            <div class="orbit-time">05:00 — 05:30 ص</div>
            <div class="orbit-name">🕌 قفل صلاة الفجر</div>
            <div class="orbit-desc">محمي دائماً — صفر دروس أو تنبيهات في هذا الوقت.</div>
          </div>
          <div class="orbit-step">
            <div class="orbit-time">التركيز الأساسي</div>
            <div class="orbit-name">🇬🇧 سباق English C1</div>
            <div class="orbit-desc">500 كلمة Oxford + 30 قطعة قراءة + 100 تمرين قواعد + كتابة C1.</div>
          </div>
          <div class="orbit-step">
            <div class="orbit-time">الانغماس المسائي</div>
            <div class="orbit-name">🎵 أغاني وروايات وخبايا</div>
            <div class="orbit-desc">أغنية مترجمة + صفحة رواية + سرّ ثقافي من دولة تختارها.</div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px;padding:12px 16px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border-ink);">
          <div style="font-size:13px;"><strong>${state.hold5 ? "⏸️ اللغات الخمس (DE · FR · IT · RU · ZH) في الهولد المؤقت" : "▶️ جميع اللغات الست نشطة الآن"}</strong> — محفوظة بالكامل ويمكنك استكشافها بأي لحظة.</div>
          <button class="pill-btn" onclick="MV2.toggleHold5()">${state.hold5 ? "فك الهولد" : "تفعيل الهولد"}</button>
        </div>
      </section>

      <section class="card">
        <div class="section-kicker">🪪 جواز سفر اللغات الست (${state.stamps.size} / 6 أختام)</div>
        <h2 class="section-title">اختر أي دولة لتدخل عالمها وصورتها وموسيقاها وخباياها</h2>
        <div class="passport-grid">
          ${Object.entries(D.LANGS).map(([k, item]) => {
            const stamped = state.stamps.has(k);
            return `
              <div class="passport-page ${stamped ? "stamped" : ""}" onclick="MV2.stampAndOpen('${k}')">
                <div class="passport-thumb" style="background-image:url('${item.bg}');"></div>
                <div class="passport-body">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${item.flag} ${item.nameAr}</strong>
                    <span style="font-size:11px;color:var(--muted);">${item.level} · ${item.progress}%</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${item.placeAr}</div>
                  <div class="stamp-seal">${stamped ? "✓ " + item.passportStamp : "اضغط للدخول والختم"}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderSunLanguages(host) {
    const L = D.LANGS[state.lang];
    host.innerHTML = `
      <div class="lang-bar">
        ${Object.entries(D.LANGS).map(([k, l]) => `
          <button class="lang-chip ${state.lang === k ? "active" : ""}" onclick="MV2.setLang('${k}')">
            <span>${l.flag}</span><span>${l.nameAr}</span>
          </button>
        `).join("")}
      </div>

      <!-- CRYSTAL-CLEAR UNBLURRED COUNTRY SCENIC HERO -->
      <section class="scenic-hero" style="background-image:url('${L.bg}');">
        <div class="hero-place">${L.flag} ${L.placeAr} · ${L.climateLabel}</div>
        <div class="hero-meta-row">
          <div>
            <div style="font-size:12px;color:#f6e3ba;font-weight:700;">${L.native} · ${L.themeName}</div>
            <h2 style="font-size:24px;font-weight:800;direction:ltr;text-align:right;margin:4px 0;">"${L.greeting}"</h2>
            <p style="font-size:13.5px;color:rgba(255,255,255,0.86);">${L.greetingAr}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="pill-btn primary" onclick="MV2.toggleCountryMusic()">${D.audio.musicLang === state.lang ? "⏹ إيقاف موسيقى البلد" : "🎵 شغّل " + L.musicLabel}</button>
            <button class="pill-btn" onclick="MV2.speak('${esc(L.greeting)}','${L.speechLang}','${L.flag} ${L.nameAr}')">🔊 نطق التحية</button>
            <button class="pill-btn gold" onclick="MV2.openScenario('${L.secrets[0].scenarioId}')">🎭 موقف واقعي</button>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="subtabs">
          <button class="subtab ${state.langTab === "secrets" ? "active" : ""}" onclick="MV2.setLangTab('secrets')">✨ خبايا وثقافة ${L.nameAr}</button>
          <button class="subtab ${state.langTab === "songs" ? "active" : ""}" onclick="MV2.setLangTab('songs')">🎵 أغاني وموسيقى ${L.nameAr}</button>
          <button class="subtab ${state.langTab === "bank" ? "active" : ""}" onclick="MV2.setLangTab('bank')">${state.lang === "en" ? "📚 بنك Oxford 500 + 100 قواعد" : "💬 القصص المصورة والنصوص التراثية"}</button>
          <button class="subtab ${state.langTab === "prism" ? "active" : ""}" onclick="MV2.setLangTab('prism')">💎 موشور اللغات الست</button>
          <button class="subtab ${state.langTab === "c1lens" ? "active" : ""}" onclick="MV2.setLangTab('c1lens')">✍️ عدسة الكتابة C1</button>
          <button class="subtab ${state.langTab === "shadowing" ? "active" : ""}" onclick="MV2.setLangTab('shadowing')">🎙️ الظل الصوتي</button>
        </div>
        <div id="langSubHost"></div>
      </section>
    `;

    const sub = document.getElementById("langSubHost");
    if (state.langTab === "secrets") renderSecrets(sub, L);
    else if (state.langTab === "songs") renderSongsLibrary(sub, state.lang);
    else if (state.langTab === "bank") renderRealLanguageBank(sub, L);
    else if (state.langTab === "prism") renderPrism(sub);
    else if (state.langTab === "c1lens") renderC1Lens(sub);
    else renderShadowing(sub, L);
  }

  function renderSecrets(sub, L) {
    sub.innerHTML = `
      <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">✨ اضغط على أي بطاقة لقلبها (3D) واكتشاف السرّ الثقافي، العبارة الأصلية، النطق، وتجربة الموقف مع المعلّم AI.</p>
      <div class="secrets-grid">
        ${L.secrets.map((s) => `
          <div class="flip-card" onclick="this.classList.toggle('flipped')">
            <div class="flip-inner">
              <div class="flip-face">
                <div>
                  <div style="font-size:36px;margin-bottom:8px;">${s.icon}</div>
                  <div class="section-kicker">${L.flag} سرّ ثقافي · ${L.nameAr}</div>
                  <h3 style="font-size:18px;font-weight:800;margin:6px 0 8px;line-height:1.45;">${s.title}</h3>
                  <p style="font-size:13.5px;color:var(--muted);line-height:1.65;">${s.teaser}</p>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--accent);font-weight:800;">
                  <span>اضغط لقلب البطاقة واكتشاف السر ↻</span><span>${L.code}</span>
                </div>
              </div>
              <div class="flip-face flip-back" onclick="event.stopPropagation()">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <strong style="font-size:14px;color:var(--accent);">${s.icon} ${s.title}</strong>
                    <button class="pill-btn" style="padding:3px 9px;font-size:11px;" onclick="this.closest('.flip-card').classList.remove('flipped')">↻</button>
                  </div>
                  <p style="font-size:12.8px;line-height:1.68;">${s.story}</p>
                  <div class="secret-phrase">
                    <div style="font-weight:700;direction:ltr;text-align:left;">"${s.phrase}"</div>
                    <div style="font-size:12px;color:var(--muted);margin-top:3px;">${s.phraseAr}</div>
                  </div>
                  <div style="font-size:11.8px;color:var(--accent-2);margin-bottom:10px;">💡 ${s.tip}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="pill-btn primary" style="padding:5px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(s.phrase)}','${L.speechLang}','${L.flag} عبارة ثقافية')">🔊 نطق</button>
                  <button class="pill-btn gold" style="padding:5px 10px;font-size:11.5px;" onclick="MV2.openScenario('${s.scenarioId}')">🎭 جرّب الموقف</button>
                  <button class="pill-btn" style="padding:5px 10px;font-size:11.5px;" onclick="MV2.addToSRS('${esc(s.title)}','${esc(s.phrase + " — " + s.phraseAr)}','${L.flag} ثقافة')">📌 دفتري</button>
                </div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // REAL 500-SONG LIBRARY + COUNTRY ACOUSTIC SYNTHESIZER
  function getAllSongs(langFilter) {
    const lib = (global.CULTURAL_LIBRARY && Array.isArray(global.CULTURAL_LIBRARY.songs)) ? global.CULTURAL_LIBRARY.songs : [];
    const all = D.EN_SONGS.concat(lib);
    return langFilter ? all.filter((s) => s.lang === langFilter) : all;
  }

  function renderSongsLibrary(host, langFilter) {
    const activeFilter = langFilter || (state.sunView === "songs" ? state.lang : null);
    const allSongs = getAllSongs(activeFilter);
    const q = state.songQuery.trim().toLowerCase();
    const filtered = allSongs.filter((s) => !q || (s.title + " " + s.artist).toLowerCase().includes(q));
    const shown = filtered.slice(0, 24);
    const L = D.LANGS[activeFilter || state.lang];
    const sel = filtered.find((s) => s.id === state.selectedSongId) || shown[0];

    const wrap = state.sunView === "songs" ? `<div class="lang-bar">${Object.entries(D.LANGS).map(([k, l]) => `<button class="lang-chip ${state.lang === k ? "active" : ""}" onclick="MV2.setLang('${k}')">${l.flag} ${l.nameAr}</button>`).join("")}</div><section class="card">` : `<div>`;
    const wrapEnd = state.sunView === "songs" ? `</section>` : `</div>`;

    host.innerHTML = wrap + `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <div class="section-kicker">🎵 مكتبة الأغاني والموسيقى الكاملة (${allSongs.length} أغنية لـ ${L.nameAr})</div>
          <h3 style="font-size:18px;font-weight:800;">استمع لموسيقى ${L.nameAr} وتعلّم من كلمات الأغاني المترجمة</h3>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="pill-btn primary" onclick="MV2.toggleCountryMusic()">${D.audio.musicLang === L.code.toLowerCase() ? "⏹ إيقاف اللحن" : "🎵 شغّل " + L.musicLabel}</button>
          <input class="clean-input" style="width:210px;" value="${escHtml(state.songQuery)}" placeholder="🔍 ابحث باسم الأغنية أو الفنان..." oninput="MV2.setSongQuery(this.value)" />
        </div>
      </div>

      ${sel ? `
        <div class="inner-card" style="margin-bottom:16px;border-color:var(--accent);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <strong style="font-size:17px;color:var(--accent);">${L.flag} ${sel.title}</strong>
              <span style="font-size:12.5px;color:var(--muted);margin-right:8px;">— ${sel.artist} (${sel.year || ""})</span>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="pill-btn primary" onclick="MV2.speak('${esc((sel.lines||[]).map(x=>x[0]).join(". "))}','${L.speechLang}','🎵 ${esc(sel.title)}')">🔊 نطق كلمات الأغنية</button>
              <a class="pill-btn gold" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(sel.title + " " + sel.artist)}">▶ استمع للأغنية الأصلية</a>
            </div>
          </div>
          <div style="display:grid;gap:8px;">
            ${(sel.lines || []).slice(0, 6).map((ln) => `
              <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                  <div style="font-weight:700;direction:ltr;text-align:left;font-size:14.5px;">${ln[0]}</div>
                  <div style="font-size:13px;color:var(--muted);margin-top:2px;">${ln[2] || ln[1] || ""}</div>
                </div>
                <button class="pill-btn" style="padding:4px 10px;font-size:11px;" onclick="MV2.speak('${esc(ln[0])}','${L.speechLang}','🎵 سطر أغنية')">🔊</button>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      <div class="grid-auto">
        ${shown.map((s) => `
          <div class="inner-card" style="cursor:pointer;${sel && sel.id === s.id ? "border-color:var(--accent);" : ""}" onclick="MV2.selectSong('${esc(s.id)}')">
            <div style="font-weight:800;font-size:14.5px;">🎵 ${s.title}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:3px;">${s.artist} · ${s.year || ""} · ${s.mood || "music"}</div>
          </div>
        `).join("")}
      </div>
      ${filtered.length > 24 ? `<div style="margin-top:12px;font-size:12px;color:var(--muted);text-align:center;">يُعرض أول 24 من أصل ${filtered.length} أغنية — استخدم مربع البحث للوصول لأي أغنية فوراً.</div>` : ""}
    ` + wrapEnd;
  }

  // REAL FULL LANGUAGE BANK (English: 500 Oxford C1 + 100 Grammar Drills + 30 Passages | Other 5: Real Comics & Historical Era Prose!)
  function renderRealLanguageBank(sub, L) {
    if (state.lang === "en" && global.EN_C1_REAL && global.EN_C1_BANK) {
      const decks = global.EN_C1_REAL.oxford500 || [];
      const deck = decks[state.oxDeckIdx % decks.length];
      const drills = global.EN_C1_BANK.drills || [];
      const dr = drills[state.drillIdx % drills.length];
      sub.innerHTML = `
        <div class="inner-card" style="margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="font-size:16px;color:var(--accent);">⚡ تمرين قواعد C1 حقيقي (${state.drillIdx + 1} / ${drills.length})</strong>
            <button class="pill-btn" onclick="MV2.nextDrill()">التمرين التالي ←</button>
          </div>
          <div style="font-family:Inter,sans-serif;font-size:16px;font-weight:700;direction:ltr;text-align:left;margin-bottom:10px;">${dr.q}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${dr.opts.map((o, i) => `<button class="pill-btn" onclick="MV2.checkDrill(${i})">${o}</button>`).join("")}
          </div>
          <div id="drillFb" style="margin-top:10px;font-size:13px;font-weight:700;"></div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <strong style="font-size:16px;">📦 بنك 500 كلمة Oxford C1 الحقيقي (${deck.name})</strong>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${decks.map((dk, i) => `<button class="pill-btn ${i === state.oxDeckIdx ? "primary" : ""}" style="padding:4px 9px;font-size:11px;" onclick="MV2.setOxDeck(${i})">حزمة ${i + 1}</button>`).join("")}
          </div>
        </div>
        <div class="grid-auto">
          ${deck.items.slice(0, 18).map((it) => `
            <div class="inner-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <strong style="font-family:Inter,sans-serif;font-size:15px;color:var(--accent);">${it.w}</strong>
                <div style="font-size:13px;color:var(--muted);">${it.ar}</div>
              </div>
              <div style="display:flex;gap:5px;">
                <button class="pill-btn" style="padding:4px 9px;font-size:11px;" onclick="MV2.speak('${esc(it.w)}','en-GB','🇬🇧 ${esc(it.w)}')">🔊</button>
                <button class="pill-btn" style="padding:4px 9px;font-size:11px;" onclick="MV2.addToSRS('ما معنى كلمة C1: ${esc(it.w)}؟','${esc(it.ar)}','🇬🇧 Oxford 500')">📌</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      const lib = global.CULTURAL_LIBRARY || {};
      const comic = (lib.comics || []).find((c) => c.lang === state.lang);
      const era = lib.eraProse ? lib.eraProse[state.lang] : null;
      sub.innerHTML = `
        ${comic ? `
          <div class="inner-card" style="margin-bottom:16px;">
            <div class="section-kicker">💬 حوار مصوّر يومي · ${L.flag} ${L.nameAr}</div>
            <h3 style="font-size:17px;font-weight:800;margin-bottom:12px;">${comic.title}</h3>
            <div class="grid-auto">
              ${comic.panels.map((p) => `
                <div style="padding:12px 14px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border-ink);">
                  <div style="font-size:11.5px;color:var(--accent-2);font-weight:800;">${p.who}</div>
                  <div style="font-size:15px;font-weight:700;direction:ltr;text-align:left;margin:4px 0;">"${p.text}"</div>
                  <div style="font-size:13px;color:var(--muted);">${p.ar}</div>
                  <button class="pill-btn" style="margin-top:8px;padding:3px 9px;font-size:11px;" onclick="MV2.speak('${esc(p.text)}','${L.speechLang}','${L.flag} حوار')">🔊 نطق</button>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
        ${era ? `
          <div class="inner-card">
            <div class="section-kicker">📜 نص أدبي تاريخي أصيل · ${era.eraName}</div>
            <div style="display:grid;gap:12px;margin-top:10px;">
              ${era.orig.map((para, i) => `
                <div style="padding:12px 14px;border-radius:14px;background:var(--surface-soft);">
                  <div style="direction:ltr;text-align:left;font-size:15px;line-height:1.75;margin-bottom:6px;">${para}</div>
                  <div style="font-family:Amiri,serif;font-size:19px;color:var(--accent);line-height:1.85;">${era.ar[i] || ""}</div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `;
    }
  }

  function renderPrism(sub) {
    const p = D.PRISM[state.prismIdx];
    sub.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <h3 style="font-size:18px;font-weight:800;">💎 ${p.title}</h3>
          <div style="font-size:14px;color:var(--accent);font-weight:700;margin-top:3px;">«${p.ar}»</div>
        </div>
        <div style="display:flex;gap:6px;">
          ${D.PRISM.map((_, i) => `<button class="pill-btn ${i === state.prismIdx ? "primary" : ""}" onclick="MV2.setPrism(${i})">مقارنة ${i + 1}</button>`).join("")}
        </div>
      </div>
      <div class="grid-auto">
        ${p.items.map((it) => `
          <div class="inner-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>${it.flag} ${it.code}</strong>
              <button class="pill-btn" style="padding:4px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(it.text)}','${it.lang}','${it.flag} ${it.code}')">🔊 استمع</button>
            </div>
            <div style="font-size:15px;font-weight:700;direction:ltr;text-align:left;line-height:1.55;">${it.text}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:5px;">✨ ${it.note}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderC1Lens(sub) {
    sub.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div>
          <h3 style="font-size:17px;font-weight:800;">✍️ عدسة الترقية الفورية لـ C1</h3>
          <p style="font-size:12.5px;color:var(--muted);">اكتب أي فقرة إنجليزية — اضغط على الكلمات المظلّلة بالأحمر لترقيتها فوراً لمستوى C1 مع فهم السبب.</p>
        </div>
        <span class="pill-btn gold" id="c1ScorePill">جاري التحليل...</span>
      </div>
      <textarea class="c1-editor" id="c1Textarea" oninput="MV2.updateC1Lens(this.value)">${state.c1Text}</textarea>
      <div class="c1-lens-output" id="c1LensOut"></div>
      <div id="c1WhyBox" style="margin-top:10px;font-size:13px;color:var(--accent);font-weight:700;"></div>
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
        html = html.replace(re, (m) => `<span class="weak-tok" onclick="MV2.upgradeWeak(${idx})" title="ترقية إلى: ${rule.c1}">${m} ↗</span>`);
      }
    });
    const out = document.getElementById("c1LensOut");
    if (out) out.innerHTML = html;
    const pill = document.getElementById("c1ScorePill");
    if (pill) {
      const score = Math.max(54, 96 - weakCount * 7);
      pill.textContent = weakCount === 0 ? "🏆 مستوى C1 نقي (96/100)" : `المستوى: ${score}/100 (${weakCount} فرص ترقية)`;
    }
  }
  function upgradeWeak(idx) {
    const rule = D.C1_UPGRADES[idx];
    const first = rule.c1.split("/")[0].trim();
    state.c1Text = state.c1Text.replace(new RegExp("\\b" + rule.weak.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i"), first);
    const ta = document.getElementById("c1Textarea");
    if (ta) ta.value = state.c1Text;
    updateC1Lens(state.c1Text);
    const why = document.getElementById("c1WhyBox");
    if (why) why.textContent = `✨ تمّت الترقية: (${rule.weak}) ← (${first}) — ${rule.why}`;
  }

  function renderShadowing(sub, L) {
    const sample = L.secrets[0].phrase;
    sub.innerHTML = `
      <div class="inner-card">
        <h3 style="font-size:17px;font-weight:800;margin-bottom:6px;">🎙️ استوديو الظل الصوتي (${L.flag} ${L.nameAr})</h3>
        <div style="font-size:19px;font-weight:700;direction:ltr;text-align:left;margin:10px 0 4px;">"${sample}"</div>
        <div style="font-size:13.5px;color:var(--muted);margin-bottom:14px;">${L.secrets[0].phraseAr}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="pill-btn primary" onclick="MV2.shadowPlay('${esc(sample)}','${L.speechLang}',0.72)">🐢 1) استمع 0.72×</button>
          <button class="pill-btn" onclick="MV2.shadowPlay('${esc(sample)}','${L.speechLang}',1.0)">⚡ 2) استمع 1.0×</button>
          <button class="pill-btn gold" id="recShadowBtn" onclick="MV2.toggleShadowRecord()">${state.isRecording ? "⏹ أوقف التسجيل" : "🎙️ 3) سجّل صوتك وقارن"}</button>
          <span id="shadowStatus" style="font-size:12.5px;color:var(--accent);font-weight:700;"></span>
        </div>
        ${state.shadowRecUrl ? `<div style="margin-top:12px;"><audio controls src="${state.shadowRecUrl}" style="width:100%;height:38px;"></audio></div>` : ""}
      </div>
    `;
  }
  function shadowPlay(text, lang, rate) {
    D.audio.rate = rate;
    const st = document.getElementById("shadowStatus");
    if (st) st.textContent = "🔊 استمع للنبرة...";
    D.audio.speak(text, lang, (on) => { if (!on && st) st.textContent = "⏳ دورك الآن! انطق الجملة وسجّل صوتك."; });
  }
  async function toggleShadowRecord() {
    const st = document.getElementById("shadowStatus");
    if (state.isRecording && state.mediaRecorder) { state.mediaRecorder.stop(); state.isRecording = false; return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.recChunks = []; state.mediaRecorder = new MediaRecorder(stream);
      state.mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) state.recChunks.push(e.data); };
      state.mediaRecorder.onstop = () => { stream.getTracks().forEach((t) => t.stop()); state.shadowRecUrl = URL.createObjectURL(new Blob(state.recChunks, { type: "audio/webm" })); renderView(); };
      state.mediaRecorder.start(); state.isRecording = true;
      if (st) st.textContent = "🔴 جاري تسجيل صوتك...";
      const b = document.getElementById("recShadowBtn"); if (b) b.textContent = "⏹ أوقف التسجيل";
    } catch (_) { if (st) st.textContent = "⚠️ امنح المتصفح إذن الميكروفون للتسجيل."; }
  }

  // REAL NOVELS LIBRARY (War & Peace + ALL 10 Pre-cached Classics with Real Bookplates + 500 Novels Catalog!)
  function renderNovelsLibrary(host) {
    if (state.activeNovel) {
      const nv = state.activeNovel;
      const p = nv.pages[state.pageIdx % nv.pages.length];
      const isEn = nv.lang === "en";
      const origHtml = p.orig.split(/(\s+)/).map((tok) => {
        const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
        return clean ? `<span class="read-word ${p.highlights && p.highlights.includes(clean) ? "hi" : ""}" onclick="MV2.openWordPop(event,'${clean}','${nv.speechLang}')">${tok}</span>` : tok;
      }).join("");
      host.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <button class="pill-btn" onclick="MV2.closeNovel()">↩ العودة لكل الروايات</button>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            ${isEn ? `<button class="pill-btn" onclick="MV2.toggleHandwriting()">${state.handwriting ? "خط مطبعي" : "خط Caveat"}</button>` : ""}
            <button class="pill-btn primary" onclick="MV2.speak('${esc(p.orig)}','${nv.speechLang}','📖 ${esc(nv.titleAr)}')">🔊 قراءة الصفحة</button>
          </div>
        </div>
        <article class="book-spread">
          <div class="book-orig ${isEn && state.handwriting ? "" : "serif"}">${origHtml}</div>
          <div class="book-ar">${p.ar}</div>
        </article>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;flex-wrap:wrap;gap:8px;">
          <span style="font-size:12.5px;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,0.7);">🌱 اضغط أي كلمة لفتح ترجمتها وأصلها التاريخي عبر اللغات الست!</span>
          <div style="display:flex;gap:6px;">
            <button class="pill-btn" onclick="MV2.stepNovelPage(-1)">السابق</button>
            <span class="pill-btn">${(state.pageIdx % nv.pages.length) + 1} / ${nv.pages.length}</span>
            <button class="pill-btn" onclick="MV2.stepNovelPage(1)">التالي</button>
          </div>
        </div>
      `;
      return;
    }

    const classics5 = global.MADAR_CLASSICS_5LANGS || [];
    const total500 = global.CULTURAL_LIBRARY && global.CULTURAL_LIBRARY.novels ? global.CULTURAL_LIBRARY.novels.length : 0;

    host.innerHTML = `
      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <div class="section-kicker">📖 مكتبة الروايات الكلاسيكية العالمية (مصوّرة + ${total500} رواية مفهرسة)</div>
            <h2 class="section-title">اختر رواية لتفتحها بوضع القراءة الهادئ</h2>
          </div>
        </div>
        <div class="grid-auto">
          <div class="novel-card" onclick="MV2.openFallbackNovel()">
            <div class="novel-cover" style="background-image:url('assets/bg_ru.jpg');"></div>
            <div style="padding:14px 16px;">
              <span class="section-kicker">🇬🇧 English · C1 Classic</span>
              <h3 style="font-size:16px;font-weight:800;margin:4px 0;">الحرب والسلام — War and Peace</h3>
              <p style="font-size:12.5px;color:var(--muted);">ليو تولستوي · جاهزة للقراءة الفورية بـ Caveat + Amiri مع خريطة أصل الكلمات.</p>
            </div>
          </div>
          ${classics5.map((c) => `
            <div class="novel-card" onclick="MV2.openClassic5('${esc(c.id)}')">
              <div class="novel-cover" style="background-image:url('../${c.cover || "assets/classics/" + c.id + ".jpg"}'), url('${D.LANGS[c.lang] ? D.LANGS[c.lang].bg : "assets/bg_uk.jpg"}');"></div>
              <div style="padding:14px 16px;">
                <span class="section-kicker">${D.LANGS[c.lang] ? D.LANGS[c.lang].flag : "📖"} ${c.diffBadge || c.cefr}</span>
                <h3 style="font-size:16px;font-weight:800;margin:4px 0;">${c.titleAr}</h3>
                <p style="font-size:12px;color:var(--muted);">${c.authorAr} (${c.year}) — ${c.whyAr ? c.whyAr.slice(0, 75) + "..." : ""}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  async function openClassic5(id) {
    const meta = (global.MADAR_CLASSICS_5LANGS || []).find((c) => c.id === id);
    if (!meta) return;
    try {
      const res = await fetch(`../data/classics/${id}.json`);
      const json = await res.json();
      const ch = (json.chapters && json.chapters[0]) || null;
      const paras = (ch && ch.paragraphs) || [];
      state.activeNovel = {
        id: meta.id, lang: meta.lang, speechLang: meta.bcp || "en-GB",
        titleAr: meta.titleAr,
        pages: paras.length ? paras.slice(0, 12).map((pr) => ({
          orig: pr.en || pr.orig || pr.text || "",
          ar: pr.ar || "الترجمة العربية مدمجة في النسخة الكاملة.",
          highlights: []
        })) : [{ orig: meta.title, ar: meta.whyAr || meta.titleAr, highlights: [] }]
      };
      state.pageIdx = 0;
      renderView();
    } catch (_) {
      toast("جاري فتح ملخص الرواية...");
      state.activeNovel = {
        id: meta.id, lang: meta.lang, speechLang: meta.bcp || "en-GB",
        titleAr: meta.titleAr,
        pages: [{ orig: meta.title + " — " + meta.author, ar: meta.whyAr || meta.titleAr, highlights: [] }]
      };
      state.pageIdx = 0; renderView();
    }
  }

  // ==================== 🌙 ECLIPSE REALM (100% ISOLATED UNIVERSITY & CYBERSECURITY!) ====================
  function renderUniCourses(host) {
    const uni = global.QUINQUE_UNI_DATA;
    const courses = (uni && uni.COURSES) ? uni.COURSES : [];
    host.innerHTML = `
      <section class="scenic-hero" style="background-image:url('assets/bg_eclipse.jpg');">
        <div class="hero-place">🌙 عالم الكسوف المعزول 100% · مدار الجامعة وعلوم الحاسب وأمن الطاقة</div>
        <div class="hero-meta-row">
          <div>
            <h2 style="font-family:Amiri,serif;font-size:34px;margin-bottom:4px;">مدار الجامعة · Security+ & Energy CNI</h2>
            <p style="font-size:13.5px;color:rgba(241,245,249,0.85);">معزول تماماً عن عالم اللغات — يحتوي على جميع مقرراتك الـ ${courses.length} وكتبك الرسمية وضوابط NCA السعودية الكاملة.</p>
          </div>
          <button class="pill-btn primary" onclick="MV2.goUni('nca')">🛡️ افتح موسوعة NCA الكاملة</button>
        </div>
      </section>

      <section class="card">
        <div class="section-kicker">🎓 المقررات الجامعية الرسمية الكاملة (${courses.length} مقررات)</div>
        <div class="grid-auto" style="margin-top:12px;">
          ${courses.map((c) => `
            <div class="inner-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:var(--accent);font-size:14px;">${c.code} · ${c.countryFlag || "🎓"}</strong>
                <span style="font-size:11px;color:var(--accent-2);font-weight:700;">${c.classDayAr || ""}</span>
              </div>
              <div style="font-size:16px;font-weight:800;margin-bottom:4px;">${c.titleAr || c.nameAr || c.code}</div>
              <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">${c.institution || ""}</div>
              <div style="font-size:12.5px;color:var(--ink);line-height:1.55;">${c.descAr || c.focusAr || ""}</div>
              <button class="pill-btn" style="margin-top:10px;font-size:11.5px;" onclick="MV2.addToSRS('مقرر ${esc(c.code)}: ${esc(c.titleAr || c.code)}','${esc(c.institution || "")}','⚡ ${esc(c.code)}')">📌 احفظ في دفتري الجامعي</button>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderUniNCA(host) {
    const fws = (global.NCA_FULL && global.NCA_FULL.frameworks) ? global.NCA_FULL.frameworks : [];
    const fw = fws[state.ncaFwIdx % (fws.length || 1)];
    const q = state.ncaQuery.trim().toLowerCase();
    const ctrls = fw ? fw.controls.filter((c) => !q || (c.code + " " + c.ar + " " + c.en + " " + c.sub).toLowerCase().includes(q)) : [];
    host.innerHTML = `
      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <div class="section-kicker">🛡️ موسوعة ضوابط الهيئة الوطنية للأمن السيبراني (NCA) — كاملة داخل المنصة</div>
            <h2 class="section-title">${fw ? fw.titleAr : "ضوابط NCA"}</h2>
          </div>
          <input class="clean-input" style="width:230px;" value="${escHtml(state.ncaQuery)}" placeholder="🔍 ابحث برقم الضابط أو الموضوع..." oninput="MV2.setNcaQuery(this.value)" />
        </div>
        <div class="subtabs">
          ${fws.map((f, i) => `<button class="subtab ${i === state.ncaFwIdx ? "active" : ""}" onclick="MV2.setNcaFw(${i})">${f.badge} (${f.controls.length})</button>`).join("")}
        </div>
        <div style="display:grid;gap:12px;">
          ${ctrls.map((c) => `
            <div class="inner-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
                <strong style="color:var(--accent);font-size:14.5px;">${c.code} — ${c.sub}</strong>
                <button class="pill-btn" style="padding:3px 9px;font-size:11px;" onclick="MV2.addToSRS('ضابط ${esc(c.code)}: ${esc(c.sub)}','${esc(c.ar)}','🛡️ ${fw.id}')">📌 دفتري الجامعي</button>
              </div>
              <div style="font-size:13.5px;line-height:1.65;margin-bottom:6px;">${c.ar}</div>
              <div style="font-size:12px;color:var(--muted);direction:ltr;text-align:left;margin-bottom:6px;">${c.en}</div>
              <div style="font-size:12px;color:var(--accent-2);">⚡ تطبيق قطاع الطاقة: ${c.energy}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderUniSchedule(host) {
    const sched = (global.QUINQUE_UNI_DATA && global.QUINQUE_UNI_DATA.WEEKLY_SCHEDULE) ? global.QUINQUE_UNI_DATA.WEEKLY_SCHEDULE : [];
    host.innerHTML = `
      <section class="card">
        <div class="section-kicker">📅 الجدول الأسبوعي الرسمي لمدار الجامعة (الكسوف)</div>
        <h2 class="section-title">توزيع المحاضرات والمراجعة — محمي من التعارض مع الفجر 05:00–05:30</h2>
        <div class="grid-auto" style="margin-top:14px;">
          ${sched.map((d) => `
            <div class="inner-card">
              <div style="font-size:11.5px;color:var(--accent-2);font-weight:800;">${d.typeAr || ""}</div>
              <div style="font-size:18px;font-weight:800;margin:4px 0;">${d.ar}</div>
              <div style="font-size:13px;color:var(--muted);line-height:1.6;">${d.noteAr || ""}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  // ISOLATED CORNELL SRS NOTEBOOK (Sun ONLY shows Language cards; Eclipse ONLY shows University cards!)
  function renderSRS(host) {
    const arr = curSRS();
    const isUni = state.realm === "eclipse";
    host.innerHTML = `
      <section class="card">
        <div class="section-kicker">${isUni ? "🌙 دفتري الجامعي المعزول (Cornell SRS)" : "☀️ دفتري اللغوي المعزول (Cornell SRS)"}</div>
        <h2 class="section-title">بطاقات المراجعة الذكية (${arr.length} بطاقة)</h2>
        <p class="section-sub" style="margin-bottom:16px;">${isUni ? "مخصّص 100% لمقررات الجامعة وضوابط NCA — صفر تداخل مع اللغات." : "مخصّص 100% لمفردات C1 وخبايا اللغات والروايات — صفر تداخل مع الجامعة."}</p>
        <div class="grid-auto">
          ${arr.map((item, i) => `
            <div class="inner-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="pill-btn" style="padding:3px 9px;font-size:11px;">${item.tag}</span>
                <button class="pill-btn" style="padding:3px 9px;font-size:11px;" onclick="MV2.deleteSRS(${i})">حذف</button>
              </div>
              <div style="font-size:15px;font-weight:800;line-height:1.5;margin-bottom:8px;">${item.q}</div>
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

  // ==================== WORD ETYMOLOGY POPOVER ====================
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
        <strong style="color:var(--accent-2);">🌱 أصل الكلمة:</strong><br/>${r.origin}
        <div style="margin-top:6px;font-size:11.5px;color:var(--muted);direction:ltr;text-align:left;">${r.cognates}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="pill-btn primary" style="padding:5px 11px;font-size:12px;" onclick="MV2.speak('${esc(r.word)}','${speechLang || "en-GB"}','🔊 ${esc(r.word)}')">🔊 نطق</button>
        <button class="pill-btn" style="padding:5px 11px;font-size:12px;" onclick="MV2.addToSRS('ما معنى وأصل كلمة ${esc(r.word)}؟','${esc(r.ar + " — " + r.origin)}','🌱 أصل كلمة')">📌 دفتري</button>
      </div>
    `;
    pop.style.left = Math.min(window.innerWidth - 360, Math.max(12, ev.clientX - 160)) + "px";
    pop.style.top = Math.min(window.innerHeight - 280, Math.max(12, ev.clientY + 14)) + "px";
    pop.classList.add("show");
    speak(r.word, speechLang || "en-GB", "🔊 " + r.word);
  }
  function closeWordPop() { const p = document.getElementById("wordPop"); if (p) p.classList.remove("show"); }
  document.addEventListener("click", (e) => { const p = document.getElementById("wordPop"); if (p && p.classList.contains("show") && !p.contains(e.target)) closeWordPop(); });

  // ==================== ISOLATED SPLIT-SCREEN AI DRAWER ====================
  function toggleDrawer(force) {
    state.drawerOpen = typeof force === "boolean" ? force : !state.drawerOpen;
    document.body.classList.toggle("drawer-open", state.drawerOpen);
    if (state.drawerOpen) renderDrawer();
  }
  function setDrawerTab(t) { state.drawerTab = t; renderDrawer(); }
  function openScenario(id) { state.realm = "sun"; state.activeScenario = id; state.drawerTab = "scenario"; toggleDrawer(true); }

  function renderDrawer() {
    const isUni = state.realm === "eclipse";
    document.getElementById("drawerHeadTitle").textContent = isUni ? "🌙 المعلّم السقراطي الجامعي (الكسوف)" : "☀️ المعلّم السقراطي اللغوي والمواقف";
    const tabsEl = document.getElementById("drawerTabs");
    tabsEl.innerHTML = isUni
      ? `<button class="subtab active">🏛️ سقراطي الجامعة و NCA</button>`
      : `
        <button class="subtab ${state.drawerTab === "socratic" ? "active" : ""}" onclick="MV2.setDrawerTab('socratic')">🏛️ سقراطي</button>
        <button class="subtab ${state.drawerTab === "scenario" ? "active" : ""}" onclick="MV2.setDrawerTab('scenario')">🎭 مواقف</button>
        <button class="subtab ${state.drawerTab === "etym" ? "active" : ""}" onclick="MV2.setDrawerTab('etym')">🌱 أصل الكلمات</button>
      `;

    const body = document.getElementById("drawerBody");
    const foot = document.getElementById("drawerFoot");

    if (isUni || state.drawerTab === "socratic") {
      const bank = isUni ? D.SOCRATIC_ECLIPSE : D.SOCRATIC_SUN;
      const step = isUni ? state.socraticUniStep : state.socraticSunStep;
      const log = isUni ? state.socraticUniLog : state.socraticSunLog;
      const cur = bank[step % bank.length];
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill-btn gold" style="font-size:11px;">مستوى ${cur.level}/5 · ${cur.tag}</span>
          <button class="pill-btn" style="font-size:11px;padding:4px 9px;" onclick="MV2.socraticHint()">💡 تلميح</button>
        </div>
        ${log.map((m) => `<div class="chat-bubble ${m.role}">${m.text}</div>`).join("")}
      `;
      foot.innerHTML = `<input class="clean-input" id="socInput" placeholder="اكتب استنتاجك..." onkeydown="if(event.key==='Enter')MV2.sendSocratic()" /><button class="pill-btn primary" onclick="MV2.sendSocratic()">إرسال</button>`;
      body.scrollTop = body.scrollHeight;
    } else if (state.drawerTab === "scenario") {
      const sc = D.SCENARIOS[state.activeScenario] || D.SCENARIOS["sc-en-oxford"];
      body.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${Object.entries(D.SCENARIOS).map(([k, v]) => `<button class="pill-btn ${k === state.activeScenario ? "primary" : ""}" style="font-size:11px;padding:4px 9px;" onclick="MV2.openScenario('${k}')">${v.title.split(":")[0]}</button>`).join("")}
        </div>
        <div class="chat-bubble ai"><strong>${sc.title}</strong>\n\n${sc.intro}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${sc.options.map((opt, idx) => `<button class="pill-btn" style="text-align:right;justify-content:flex-start;padding:11px 14px;border-radius:14px;white-space:normal;" onclick="MV2.answerScenario(${idx})">${opt.text}</button>`).join("")}
        </div>
        <div id="scenarioFb"></div>
      `;
      foot.innerHTML = `<span style="font-size:12px;color:var(--muted);">اختر ردّك لترى التقييم الثقافي الفوري.</span>`;
    } else {
      body.innerHTML = `
        <input class="clean-input" id="etymIn" placeholder="ابحث عن أصل كلمة: coffee, admiral, diplomacy, vocation..." oninput="MV2.renderEtym(this.value)" />
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["coffee","admiral","diplomacy","resilience","vocation","perpetrated"].map((w) => `<button class="pill-btn" style="font-size:11px;padding:4px 9px;" onclick="document.getElementById('etymIn').value='${w}';MV2.renderEtym('${w}')">${w}</button>`).join("")}
        </div>
        <div id="etymOut"></div>
      `;
      foot.innerHTML = `<span style="font-size:12px;color:var(--muted);">🌱 جذر واحد يفتح لك عدة لغات!</span>`;
      renderEtym("coffee");
    }
  }

  function socraticHint() {
    const isUni = state.realm === "eclipse";
    const bank = isUni ? D.SOCRATIC_ECLIPSE : D.SOCRATIC_SUN;
    const step = isUni ? state.socraticUniStep : state.socraticSunStep;
    const log = isUni ? state.socraticUniLog : state.socraticSunLog;
    log.push({ role: "ai", text: "💡 تلميح: " + bank[step % bank.length].hint });
    renderDrawer();
  }
  function sendSocratic() {
    const inp = document.getElementById("socInput");
    const v = inp ? inp.value.trim() : ""; if (!v) return;
    const isUni = state.realm === "eclipse";
    const bank = isUni ? D.SOCRATIC_ECLIPSE : D.SOCRATIC_SUN;
    const log = isUni ? state.socraticUniLog : state.socraticSunLog;
    const curStep = isUni ? state.socraticUniStep : state.socraticSunStep;
    log.push({ role: "user", text: v });
    log.push({ role: "ai", text: bank[curStep % bank.length].eval });
    const nextStep = (curStep + 1) % bank.length;
    if (isUni) state.socraticUniStep = nextStep; else state.socraticSunStep = nextStep;
    log.push({ role: "ai", text: "السؤال التالي:\n" + bank[nextStep].q });
    renderDrawer();
  }
  function answerScenario(idx) {
    const opt = D.SCENARIOS[state.activeScenario].options[idx];
    const fb = document.getElementById("scenarioFb");
    if (fb) fb.innerHTML = `<div class="chat-bubble ai" style="border-color:${opt.ok ? "#10b981" : "#e11d48"};">${opt.ok ? "✅ " : "⚠️ "}${opt.fb}</div>`;
  }
  function renderEtym(w) {
    const r = D.lookupWord(w || "coffee");
    const out = document.getElementById("etymOut"); if (!out) return;
    out.innerHTML = `
      <div class="chat-bubble ai">
        <strong style="font-size:18px;color:var(--accent);">${r.word}</strong> <span style="font-size:12px;color:var(--muted);">${r.ipa} · ${r.cefr}</span>
        <div style="font-size:15.5px;font-weight:700;margin:6px 0;">${r.ar}</div>
        <div style="font-size:13px;margin-bottom:8px;">🌱 ${r.origin}</div>
        <div style="font-size:12px;color:var(--accent-2);direction:ltr;text-align:left;margin-bottom:10px;">${r.cognates}</div>
        <button class="pill-btn primary" style="padding:4px 10px;font-size:11.5px;" onclick="MV2.speak('${esc(r.word)}','en-GB','🔊 ${esc(r.word)}')">🔊 نطق</button>
      </div>
    `;
  }

  // ==================== SPOTLIGHT (⌘K) ====================
  const COMMANDS = [
    { label: "🇬🇧 بريطانيا (أوكسفورد) + بنك Oxford 500", keys: "انجليزي oxford uk english", run: () => { state.lang = "en"; goSun("languages"); } },
    { label: "🇩🇪 ألمانيا (بافاريا) + موسيقى وأغاني", keys: "المانيا deutsch german", run: () => { state.lang = "de"; goSun("languages"); } },
    { label: "🇫🇷 فرنسا (باريس والسين) + موسيقى وأغاني", keys: "فرنسا french paris", run: () => { state.lang = "fr"; goSun("languages"); } },
    { label: "🇮🇹 إيطاليا (فلورنسا) + موسيقى وأغاني", keys: "ايطاليا italian italy", run: () => { state.lang = "it"; goSun("languages"); } },
    { label: "🇷🇺 روسيا (بطرسبرغ) + موسيقى وأغاني", keys: "روسيا russian russia", run: () => { state.lang = "ru"; goSun("languages"); } },
    { label: "🇨🇳 الصين (قويلين) + موسيقى Guzheng", keys: "صين chinese china", run: () => { state.lang = "zh"; goSun("languages"); } },
    { label: "🎵 فتح مكتبة الـ 500 أغنية كاملة", keys: "اغاني موسيقى songs music", run: () => goSun("songs") },
    { label: "📖 فتح مكتبة الروايات الكلاسيكية المصوّرة", keys: "روايات novels classics", run: () => goSun("novels") },
    { label: "🌙 الدخول لعالم الجامعة المعزول (الكسوف و NCA)", keys: "جامعة كسوف university nca ot", run: () => switchRealm("eclipse") }
  ];
  function openSpotlight() { document.getElementById("spotlightOverlay").classList.add("open"); const i = document.getElementById("spotInput"); i.value = ""; i.focus(); renderSpotlight(""); }
  function closeSpotlight() { document.getElementById("spotlightOverlay").classList.remove("open"); }
  function renderSpotlight(q) {
    const low = String(q || "").trim().toLowerCase();
    const list = document.getElementById("spotList");
    const matched = COMMANDS.filter((c) => !low || c.label.toLowerCase().includes(low) || c.keys.includes(low));
    list.innerHTML = matched.map((c) => `<div class="spot-item" onclick="MV2.runSpot(${COMMANDS.indexOf(c)})"><span>${c.label}</span><span class="kbd">↵</span></div>`).join("");
  }
  function runSpot(i) { closeSpotlight(); COMMANDS[i].run(); }
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSpotlight(); }
    else if (e.key === "Escape") { closeSpotlight(); closeWordPop(); }
  });

  // ==================== AUDIO CAPSULE & LIVING WEATHER CANVAS ====================
  function speak(text, lang, label) {
    state.lastSpokenText = text; state.lastSpokenLang = lang || "en-GB";
    if (label) document.getElementById("capLabel").textContent = label;
    D.audio.speak(text, state.lastSpokenLang, (on) => { document.getElementById("capPlayBtn").textContent = on ? "⏹" : "▶"; });
  }
  function toggleCapsuleAudio() {
    if (D.audio.speaking) { D.audio.stopSpeak(); document.getElementById("capPlayBtn").textContent = "▶"; }
    else speak(state.lastSpokenText, state.lastSpokenLang, "🎧 جاري التشغيل...");
  }
  function toggleCapsuleExpand() { document.getElementById("audioCapsule").classList.toggle("expanded"); }
  function setSpeed(v) { D.audio.rate = parseFloat(v) || 0.9; toast("⚡ السرعة: " + v + "×"); }
  function setAmbient(k) { D.audio.playAmbient(k); toast("🎧 تم تفعيل جو المذاكرة"); }
  function stopAllAudio() { D.audio.stopAll(); applyVisualWorld(); document.getElementById("capPlayBtn").textContent = "▶"; document.getElementById("capLabel").textContent = "🎧 استوديو الصوت والموسيقى"; }

  const wC = document.getElementById("capWave"), wCtx = wC.getContext("2d");
  let wt = 0;
  function animWave() {
    wCtx.clearRect(0, 0, wC.width, wC.height);
    const active = D.audio.speaking || Boolean(D.audio.musicLang) || D.audio.ambient !== "off";
    wt += active ? 0.16 : 0.03;
    wCtx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#143d2e";
    for (let i = 0; i < 8; i++) {
      const h = active ? 4 + Math.abs(Math.sin(wt + i * 0.65)) * 14 : 4;
      wCtx.fillRect(i * 6.5, (wC.height - h) / 2, 3.5, h);
    }
    requestAnimationFrame(animWave);
  }
  animWave();

  // Living Country Weather Canvas (Rain / Snow / Mist / Sun / Leaves / Eclipse Stars)
  const aC = document.getElementById("ambientCanvas"), aCtx = aC.getContext("2d");
  let parts = [];
  function resizeAmb() {
    aC.width = window.innerWidth; aC.height = window.innerHeight;
    parts = Array.from({ length: 72 }, () => ({
      x: Math.random() * aC.width, y: Math.random() * aC.height,
      r: Math.random() * 2.5 + 0.9, vx: Math.random() * 0.5 - 0.25, vy: Math.random() * 1.1 + 0.45
    }));
  }
  window.addEventListener("resize", resizeAmb); resizeAmb();
  function animAmb() {
    aCtx.clearRect(0, 0, aC.width, aC.height);
    if (!document.body.classList.contains("zero-motion")) {
      const kind = state.realm === "eclipse" ? "stars" : D.LANGS[state.lang].climateKind;
      parts.forEach((p) => {
        if (kind === "rain") {
          p.y += p.vy * 6.5; p.x -= 0.7;
          if (p.y > aC.height) { p.y = -14; p.x = Math.random() * aC.width; }
          aCtx.strokeStyle = "rgba(255, 255, 255, 0.34)"; aCtx.lineWidth = 1.2;
          aCtx.beginPath(); aCtx.moveTo(p.x, p.y); aCtx.lineTo(p.x - 1.5, p.y + 14); aCtx.stroke();
        } else if (kind === "snow" || kind === "stars") {
          p.y += kind === "snow" ? p.vy * 1.1 : 0.1;
          if (p.y > aC.height) { p.y = -4; p.x = Math.random() * aC.width; }
          aCtx.fillStyle = kind === "stars" ? "rgba(56, 189, 248, 0.42)" : "rgba(255, 255, 255, 0.75)";
          aCtx.beginPath(); aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); aCtx.fill();
        } else {
          p.y += p.vy * 0.55; p.x += p.vx + 0.3;
          if (p.y > aC.height) { p.y = -6; p.x = Math.random() * aC.width; }
          if (p.x > aC.width) p.x = 0;
          aCtx.fillStyle = kind === "leaves" ? "rgba(255, 244, 214, 0.55)" : "rgba(255, 232, 178, 0.45)";
          aCtx.beginPath(); aCtx.ellipse(p.x, p.y, p.r * 1.8, p.r * 0.85, 0.5, 0, Math.PI * 2); aCtx.fill();
        }
      });
    }
    requestAnimationFrame(animAmb);
  }
  animAmb();

  function esc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, " "); }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  global.MV2 = {
    goSun, goUni, goHome, switchRealm, setLang, toggleCountryMusic, toggleMotion,
    toggleHold5: () => { state.hold5 = !state.hold5; renderView(); },
    stampAndOpen: (k) => { state.stamps.add(k); saveStamps(); state.lang = k; state.langTab = "secrets"; goSun("languages"); toast(`🪪 تم ختم: ${D.LANGS[k].passportStamp}`); },
    setLangTab: (t) => { state.langTab = t; renderView(); },
    setPrism: (i) => { state.prismIdx = i; renderView(); },
    setOxDeck: (i) => { state.oxDeckIdx = i; renderView(); },
    nextDrill: () => { state.drillIdx++; renderView(); },
    checkDrill: (ansIdx) => {
      const dr = global.EN_C1_BANK.drills[state.drillIdx % global.EN_C1_BANK.drills.length];
      const fb = document.getElementById("drillFb");
      if (fb) {
        fb.style.color = ansIdx === dr.ans ? "#10b981" : "#e11d48";
        fb.textContent = (ansIdx === dr.ans ? "✅ إجابة صحيحة! " : "❌ حاول مرة أخرى — ") + dr.exp;
      }
    },
    setSongQuery: (q) => { state.songQuery = q; renderView(); },
    selectSong: (id) => { state.selectedSongId = id; renderView(); },
    openFallbackNovel: () => { state.activeNovel = D.NOVELS_FALLBACK[0]; state.pageIdx = 0; renderView(); },
    openClassic5,
    closeNovel: () => { state.activeNovel = null; renderView(); },
    stepNovelPage: (d) => { const n = state.activeNovel.pages.length; state.pageIdx = (state.pageIdx + d + n) % n; renderView(); },
    toggleHandwriting: () => { state.handwriting = !state.handwriting; renderView(); },
    setNcaFw: (i) => { state.ncaFwIdx = i; renderView(); },
    setNcaQuery: (q) => { state.ncaQuery = q; renderView(); },
    updateC1Lens, upgradeWeak, shadowPlay, toggleShadowRecord,
    deleteSRS: (i) => { curSRS().splice(i, 1); saveSRS(); renderView(); },
    addToSRS, openWordPop, closeWordPop,
    toggleDrawer, setDrawerTab, openScenario, socraticHint, sendSocratic, answerScenario, renderEtym,
    openSpotlight, closeSpotlight, renderSpotlight, runSpot,
    speak, toggleCapsuleAudio, toggleCapsuleExpand, setSpeed, setAmbient, stopAllAudio
  };

  applyVisualWorld();
  renderRail();
  renderView();
})(window);
