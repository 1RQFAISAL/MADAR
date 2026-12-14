/* MADAR 100-World Atlas — Museum-Grade Full-Bleed Painterly Editorial Stage & Reactive Scene Engine */
(function (global) {
  "use strict";

  const WORLDS = (global.MADAR_ATLAS_WORLDS || []).slice().sort((a, b) => a.id - b.id);
  const STORE_FAV = "madar_atlas100_favs";
  const STORE_DONE = "madar_atlas100_done";

  const LANG_META = {
    en: { code: "EN", nameAr: "الإنجليزية", tag: "B1+ → C1 (الأساسي)", flag: "🇬🇧", bg: "assets/bg_uk.jpg", count: 20, coord: "NORTH ATLANTIC / 57° N", kicker: "BRITISH ISLES · C1 MASTERY" },
    de: { code: "DE", nameAr: "الألمانية", tag: "محفوظة · Goethe", flag: "🇩🇪", bg: "assets/bg_de.jpg", count: 16, coord: "BAVARIAN ALPS / 47° N", kicker: "DEUTSCHLAND · PRÄZISION" },
    fr: { code: "FR", nameAr: "الفرنسية", tag: "محفوظة · DELF", flag: "🇫🇷", bg: "assets/bg_fr.jpg", count: 16, coord: "SEINE · PARIS / 48° N", kicker: "FRANCE · SAVOIR-VIVRE" },
    it: { code: "IT", nameAr: "الإيطالية", tag: "محفوظة · CILS", flag: "🇮🇹", bg: "assets/bg_it.jpg", count: 16, coord: "TYRRHENIAN BAY / 40° N", kicker: "ITALIA · ARMONIA" },
    ru: { code: "RU", nameAr: "الروسية", tag: "محفوظة · TORFL", flag: "🇷🇺", bg: "assets/bg_ru.jpg", count: 16, coord: "NEVA · ST. PETERSBURG / 59° N", kicker: "РОССИЯ · ЛИТЕРАТУРА" },
    zh: { code: "ZH", nameAr: "الصينية", tag: "محفوظة · HSK", flag: "🇨🇳", bg: "assets/bg_zh.jpg", count: 16, coord: "LI RIVER · GUILIN / 25° N", kicker: "中文 · 诗意与智慧" }
  };

  const INTERESTS = ["الكل", "أدب وفكر", "مقاهي وطعام", "سفر ومدن", "دبلوماسية وأعمال", "موسيقى وفن", "مناخ وطبيعة", "حياة يومية", "قواعد ذكية"];

  const state = {
    lang: "all",
    interest: "الكل",
    query: "",
    onlyFav: false,
    onlyDone: false,
    curWorld: null,
    curStep: 0,
    favs: new Set(JSON.parse(localStorage.getItem(STORE_FAV) || "[]")),
    done: new Set(JSON.parse(localStorage.getItem(STORE_DONE) || "[]")),
    ambOn: false
  };

  // ==================== LOCAL ACOUSTIC AUDIO + WEB SPEECH ENGINE ====================
  const audio = {
    ctx: null, timer: null,
    ensure() {
      if (!this.ctx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    },
    chime(stepIdx) {
      const ctx = this.ensure(); if (!ctx) return;
      const notes = [261.63, 329.63, 392.0, 493.88];
      const freq = notes[stepIdx % notes.length];
      const now = ctx.currentTime;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.036, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.48);
    },
    stopAmb() {
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      state.ambOn = false;
    },
    startAmb(lang) {
      this.stopAmb();
      const ctx = this.ensure(); if (!ctx) return;
      state.ambOn = true;
      const scales = {
        en: [196, 246.9, 293.7, 329.6],
        de: [261.6, 329.6, 392, 523.2],
        fr: [293.7, 349.2, 440, 392],
        it: [329.6, 392, 493.9, 523.2],
        ru: [220, 261.6, 329.6, 349.2],
        zh: [293.7, 329.6, 392, 440, 523.2]
      };
      const notes = scales[lang] || scales.en;
      let i = 0;
      const tick = () => {
        if (!state.ambOn || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle"; osc.frequency.setValueAtTime(notes[i++ % notes.length], now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.03, now + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
        osc.connect(g); g.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 1.45);
      };
      tick();
      this.timer = setInterval(tick, 860);
    },
    speak(text, bcp, rate) {
      this.chime(state.curStep);
      if (!global.speechSynthesis || !text) return;
      global.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = bcp || "en-GB"; u.rate = rate || 0.9;
      const voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
      const prefix = String(bcp || "en").slice(0, 2).toLowerCase();
      const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (match) u.voice = match;
      global.speechSynthesis.speak(u);
    }
  };

  function saveSets() {
    localStorage.setItem(STORE_FAV, JSON.stringify([...state.favs]));
    localStorage.setItem(STORE_DONE, JSON.stringify([...state.done]));
    renderStats();
  }

  // ==================== FULL-BLEED PAINTERLY EDITORIAL SCENE GENERATOR (Image 1 Quality!) ====================
  // Zero birds (respecting user preference). Rich faceted cliffs, sunset horizons, water shimmer, sweeping beams, moving trains, warm lanterns!
  function buildFullSceneSVG(w, pct, uid) {
    const p0 = w.palette[0], p1 = w.palette[1], acc = w.palette[2];
    const warmMid = w.lang === "it" ? "#e58c5a" : w.lang === "fr" ? "#df856b" : w.lang === "ru" ? "#c96f73" : w.lang === "zh" ? "#8bb89c" : w.lang === "de" ? "#6d98a6" : "#d97d68";
    const sunY = 470 - pct * 55;
    const beamAngle = -14 + pct * 22;
    const beamOp = (0.16 + pct * 0.34).toFixed(2);
    const gid = "g" + uid;

    // Horizon water reflection shimmer lines
    let waterLines = "";
    for (let i = 0; i < 16; i++) {
      const y = 505 + i * 20;
      const wLen = 90 + ((i * 47 + w.id * 19) % 190);
      const x = 410 + ((i * 63 + w.id * 29) % 240);
      waterLines += `<line x1="${x}" y1="${y}" x2="${x + wLen}" y2="${y}" stroke="${acc}" stroke-width="${i < 5 ? 2.4 : 1.4}" opacity="${(0.32 - i * 0.015).toFixed(2)}" stroke-linecap="round"/>`;
    }

    // Specific architectural painterly foreground on the LEFT 55% (so right 45% breathes cleanly!)
    let sceneFg = "";
    if (w.landmark === "lighthouse") {
      sceneFg = `
        <!-- Sweeping Luminous Lighthouse Beam -->
        <g transform="translate(316,225) rotate(${beamAngle})">
          <polygon points="0,0 1080,-155 1080,145" fill="url(#${gid}beam)" opacity="${beamOp}"/>
        </g>
        <!-- Faceted Angular Scottish Cliff (Exact Image 1 Editorial Style!) -->
        <polygon points="0,255 120,335 280,352 405,450 475,585 570,820 0,820" fill="#172b3a"/>
        <polygon points="0,255 120,335 280,352 335,435 190,415 0,340" fill="#3a5248"/>
        <polygon points="120,335 280,352 405,450 325,525 190,415" fill="#233b42"/>
        <polygon points="0,340 190,415 325,525 460,820 0,820" fill="#0d1b2a"/>
        <polygon points="325,525 405,450 475,585 570,820 420,820" fill="#132638"/>
        <polygon points="0,470 155,540 245,820 0,820" fill="#08121f"/>
        <!-- Keeper's Cottage -->
        <polygon points="185,375 235,338 288,375" fill="#703538"/>
        <rect x="194" y="375" width="84" height="58" fill="#592e33"/>
        <rect x="218" y="392" width="18" height="22" fill="${acc}" opacity="0.9"/>
        <rect x="246" y="392" width="16" height="22" fill="${acc}" opacity="0.65"/>
        <!-- Red & White Striped Lighthouse Tower -->
        <polygon points="292,438 302,248 330,248 340,438" fill="#efe6d5"/>
        <polygon points="298,325 300,285 332,285 334,325" fill="#b83b3b"/>
        <polygon points="294,405 296,365 336,365 338,405" fill="#b83b3b"/>
        <!-- Lantern Room -->
        <rect x="296" y="238" width="40" height="10" fill="#182736"/>
        <rect x="303" y="210" width="26" height="28" fill="${acc}"/>
        <polygon points="297,210 316,188 335,210" fill="#2b3a4a"/>
        <circle cx="316" cy="224" r="32" fill="${acc}" opacity="0.32"/>
      `;
    } else if (w.landmark === "train") {
      const tx = 140 + pct * 220;
      sceneFg = `
        <!-- Bavarian Snowy Peaks -->
        <polygon points="0,485 160,210 340,485" fill="#253b52"/>
        <polygon points="160,210 218,308 175,295 140,320 112,292" fill="#eef4fa" opacity="0.9"/>
        <polygon points="220,485 430,175 640,485" fill="#1c3147"/>
        <polygon points="430,175 498,285 450,268 410,300 375,270" fill="#f5f8fc" opacity="0.92"/>
        <!-- Arched Stone Viaduct Bridge -->
        <path d="M0,475 H760 V515 H0 Z" fill="#c7bba8"/>
        <path d="M40,515 V690 H90 V565 Q135,525 180,565 V690 H230 V565 Q275,525 320,565 V690 H370 V565 Q415,525 460,565 V690 H510 V565 Q555,525 600,565 V690 H650 V515 Z" fill="#a89a86"/>
        <!-- Moving Crimson Alpine Train -->
        <g transform="translate(${tx}, 438)">
          <rect x="0" y="0" width="96" height="34" rx="7" fill="#c93b3b"/>
          <rect x="104" y="0" width="92" height="34" rx="7" fill="#c93b3b"/>
          <rect x="10" y="7" width="18" height="13" rx="2" fill="${acc}"/>
          <rect x="36" y="7" width="18" height="13" rx="2" fill="${acc}"/>
          <rect x="62" y="7" width="18" height="13" rx="2" fill="${acc}"/>
          <rect x="114" y="7" width="18" height="13" rx="2" fill="${acc}"/>
          <rect x="140" y="7" width="18" height="13" rx="2" fill="${acc}"/>
          <rect x="166" y="7" width="18" height="13" rx="2" fill="${acc}"/>
        </g>
        <!-- Faceted Pine Foreground -->
        <polygon points="0,560 220,645 360,820 0,820" fill="#0f231e"/>
        <polygon points="60,640 105,480 150,640" fill="#17382e"/>
        <polygon points="145,670 185,525 225,670" fill="#1d4538"/>
      `;
    } else if (w.landmark === "bakery" || w.landmark === "cafe") {
      const items = Math.round(1 + pct * 2);
      sceneFg = `
        <!-- Distant Parisian Eiffel Silhouette & Haussmann Rooftops -->
        <path d="M510,490 L534,300 L542,300 L566,490 M522,430 H554 M528,370 H548" stroke="${acc}" stroke-width="3" fill="none" opacity="0.55"/>
        <rect x="0" y="395" width="440" height="105" fill="#2c2430" opacity="0.72"/>
        <!-- Warm Balcony & Bistro Table -->
        <rect x="0" y="540" width="660" height="280" fill="#181218" opacity="0.88"/>
        <ellipse cx="290" cy="605" rx="195" ry="52" fill="#3a2c29" stroke="${acc}" stroke-width="2.5"/>
        <!-- Fresh Golden Croissants Multiplying with Slider! -->
        ${Array.from({ length: items }, (_, k) => `
          <g transform="translate(${175 + k * 78}, 562)">
            <path d="M0,26 Q32,-6 64,26 Q32,42 0,26 Z" fill="#e5a64b" stroke="#b87624" stroke-width="2"/>
            <path d="M18,16 Q32,8 46,16" stroke="#f7d48b" stroke-width="2.5" fill="none"/>
          </g>
        `).join("")}
        <!-- Steaming Ceramic Espresso / Café Cup -->
        <path d="M395,556 H452 V594 Q452,612 423,612 Q395,612 395,594 Z" fill="#f5ede0"/>
        <path d="M412,542 Q418,524 412,506 M432,542 Q438,520 432,498" stroke="${acc}" stroke-width="2.5" fill="none" opacity="${(0.45 + pct * 0.45).toFixed(2)}"/>
      `;
    } else if (w.landmark === "duomo") {
      sceneFg = `
        <!-- Tuscan Cypress Hills -->
        <polygon points="0,495 190,395 430,495" fill="#3d4d32"/>
        <polygon points="240,495 470,415 690,495" fill="#2d3b27"/>
        <!-- Florence Duomo Terracotta Dome & Campanile -->
        <rect x="145" y="340" width="52" height="165" fill="#e8dcc8"/>
        <rect x="155" y="355" width="32" height="14" fill="#3b4c3d"/>
        <path d="M210,495 V365 Q325,215 440,365 V495 Z" fill="#c75c3a"/>
        <path d="M210,365 Q325,215 440,365" fill="none" stroke="#f4e6d0" stroke-width="3"/>
        <rect x="307" y="218" width="36" height="44" fill="#f5ebd9"/>
        <circle cx="325" cy="208" r="10" fill="${acc}"/>
        <!-- Ponte Vecchio Stone Arches -->
        <path d="M0,505 H680 V548 H0 Z" fill="#d9c6a5"/>
        <path d="M35,548 Q125,495 215,548 M245,548 Q335,495 425,548 M455,548 Q545,495 635,548" stroke="#8c583a" stroke-width="10" fill="none"/>
        <!-- Cypress Trees Foreground -->
        <ellipse cx="75" cy="540" rx="22" ry="125" fill="#1a3022"/>
        <ellipse cx="122" cy="585" rx="18" ry="100" fill="#23402d"/>
      `;
    } else if (w.landmark === "palace" || w.landmark === "opera") {
      sceneFg = `
        <!-- St. Petersburg Golden Cathedral Dome & Winter Palace -->
        <rect x="65" y="385" width="510" height="120" fill="#2a3b4f"/>
        <rect x="180" y="315" width="210" height="75" fill="#344a63"/>
        <path d="M215,315 Q285,185 355,315 Z" fill="${acc}"/>
        <circle cx="285" cy="195" r="9" fill="#fff5d6"/>
        ${Array.from({ length: 11 }, (_, k) => `<rect x="${92 + k * 42}" y="412" width="16" height="36" rx="8" fill="${acc}" opacity="${(0.35 + pct * 0.55).toFixed(2)}"/>`).join("")}
        <!-- Neva River Embankment & Glowing Wrought-Iron Streetlamp -->
        <rect x="0" y="595" width="620" height="225" fill="#0d1826" opacity="0.9"/>
        <rect x="132" y="255" width="12" height="390" fill="#141e2b"/>
        <circle cx="138" cy="242" r="24" fill="${acc}" opacity="${(0.45 + pct * 0.5).toFixed(2)}"/>
        <circle cx="138" cy="242" r="68" fill="${acc}" opacity="${(0.12 + pct * 0.22).toFixed(2)}"/>
      `;
    } else if (w.landmark === "pavilion" || w.landmark === "tea") {
      const boatX = 180 + pct * 220;
      sceneFg = `
        <!-- Layered Misty Guilin Karst Peaks -->
        <path d="M-20,510 Q75,185 170,510 Z" fill="#2c5246" opacity="0.72"/>
        <path d="M120,510 Q240,120 355,510 Z" fill="#1e3d34" opacity="0.88"/>
        <path d="M290,510 Q425,195 545,510 Z" fill="#284d42" opacity="0.76"/>
        <!-- Classical Chinese Wooden Pavilion -->
        <path d="M115,435 Q210,382 305,435 L285,448 H135 Z" fill="#182b25" stroke="${acc}" stroke-width="2.5"/>
        <rect x="152" y="448" width="12" height="62" fill="#3a2820"/>
        <rect x="256" y="448" width="12" height="62" fill="#3a2820"/>
        <circle cx="210" cy="468" r="14" fill="${acc}" opacity="${(0.55 + pct * 0.4).toFixed(2)}"/>
        <!-- Gliding Wooden Raft on Mirror Lake -->
        <g transform="translate(${boatX}, 610)">
          <path d="M0,16 H128 L112,28 H14 Z" fill="#3b2b20"/>
          <circle cx="72" cy="-2" r="10" fill="${acc}" opacity="0.85"/>
        </g>
        <!-- Bamboo Silhouette Left Edge -->
        <line x1="48" y1="0" x2="62" y2="820" stroke="#0d1f19" stroke-width="11"/>
        <line x1="88" y1="0" x2="78" y2="820" stroke="#153027" stroke-width="7"/>
      `;
    } else {
      // Oxford Spires / Bridges / Bookshops / Castles / Metro (Faceted Editorial Architecture)
      sceneFg = `
        <g transform="translate(260,210) rotate(${beamAngle * 0.6})">
          <polygon points="0,0 920,-130 920,130" fill="url(#${gid}beam)" opacity="${(0.1 + pct * 0.22).toFixed(2)}"/>
        </g>
        <polygon points="0,485 110,340 230,485" fill="#1a2c3b"/>
        <polygon points="160,485 265,190 370,485" fill="#1d3242"/>
        <polygon points="315,485 450,275 585,485" fill="#152635"/>
        <circle cx="265" cy="186" r="10" fill="${acc}"/>
        ${Array.from({ length: 6 }, (_, k) => `<rect x="${210 + k * 28}" y="355" width="14" height="32" rx="7" fill="${acc}" opacity="${(0.35 + pct * 0.55).toFixed(2)}"/>`).join("")}
        <polygon points="0,485 680,485 520,820 0,820" fill="#0b1724" opacity="0.88"/>
      `;
    }

    return `
      <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${gid}sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p0}"/>
            <stop offset="52%" stop-color="${p1}"/>
            <stop offset="82%" stop-color="${warmMid}"/>
            <stop offset="100%" stop-color="${p0}"/>
          </linearGradient>
          <linearGradient id="${gid}beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${acc}" stop-opacity="0.95"/>
            <stop offset="65%" stop-color="${acc}" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="${acc}" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${gid}water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p1}"/>
            <stop offset="100%" stop-color="${p0}"/>
          </linearGradient>
        </defs>
        <!-- Layered Painterly Sky -->
        <rect width="1440" height="820" fill="url(#${gid}sky)"/>
        <!-- Soft Cloud Strata -->
        <path d="M0,185 Q180,155 360,182 T740,165 L740,210 Q420,215 0,218 Z" fill="rgba(255,255,255,0.12)"/>
        <!-- Glowing Horizon Sun / Moon Disc -->
        <circle cx="520" cy="${sunY}" r="74" fill="${acc}" opacity="${(0.45 + pct * 0.35).toFixed(2)}"/>
        <circle cx="520" cy="${sunY}" r="128" fill="${acc}" opacity="0.14"/>
        <!-- Distant Layered Horizon Hills -->
        <polygon points="220,492 405,405 565,455 720,390 920,492" fill="${p1}" opacity="0.82"/>
        <!-- Shimmering Horizon Water -->
        <rect x="0" y="490" width="1440" height="330" fill="url(#${gid}water)"/>
        ${waterLines}
        <!-- Bespoke Architectural Landmark Foreground -->
        ${sceneFg}
      </svg>`;
  }

  // ==================== AUTOMATIC GOLDEN ITALIC DIFF HIGHLIGHTER (The fog *might lift* by dawn.) ====================
  function formatEditorialSentence(w, stepIdx) {
    const cur = w.states[stepIdx].phrase;
    if (w.lang === "zh") {
      // Highlight the first 2-4 Chinese characters or parenthetical pinyin
      return cur.replace(/([\u4e00-\u9fff]{2,4})/, "<em>$1</em>");
    }
    const others = w.states.filter((_, i) => i !== stepIdx).map((s) => s.phrase.toLowerCase());
    const words = cur.split(" ");
    // Highlight up to 2-3 distinctive words that change across states (or top vocab word!)
    const vocabWords = w.vocab.map((v) => v[0].toLowerCase());
    let highlighted = 0;
    return words.map((tok, idx) => {
      const clean = tok.toLowerCase().replace(/[^a-zа-яёäöüßéèêàùç'-]/gi, "");
      const inVocab = vocabWords.some((vw) => clean && vw.includes(clean) && clean.length >= 3);
      const uniqueHere = clean.length >= 3 && others.every((o) => !o.includes(clean));
      if ((inVocab || (uniqueHere && idx > 0)) && highlighted < 3) {
        highlighted++;
        return `<em>${tok}</em>`;
      }
      return tok;
    }).join(" ");
  }

  // ==================== GALLERY RENDERING ====================
  function renderStats() {
    document.getElementById("atlasStats").innerHTML = `
      <span>🌍 ${WORLDS.length} عالماً تفاعلياً (20 EN + 5×16)</span>
      <span>♡ المفضّلة: ${state.favs.size}</span>
      <span>✓ المنجزة: ${state.done.size} / ${WORLDS.length}</span>
    `;
  }

  function renderPortals() {
    document.getElementById("langPortals").innerHTML = Object.entries(LANG_META).map(([k, m]) => `
      <article class="lang-portal ${state.lang === k ? "active" : ""}" style="background-image:url('${m.bg}');" onclick="ATLAS.setLang('${k}')">
        <div class="lp-count">${m.flag} ${m.count} عالماً</div>
        <div class="lp-name">${m.nameAr}</div>
        <div class="lp-tag">${m.tag}</div>
      </article>
    `).join("");
  }

  function renderInterests() {
    document.getElementById("interestPills").innerHTML =
      `<button class="f-pill ${state.lang === "all" ? "active" : ""}" onclick="ATLAS.setLang('all')">الكل (100)</button>` +
      INTERESTS.map((it) => `<button class="f-pill ${state.interest === it ? "active" : ""}" onclick="ATLAS.setInterest('${it}')">${it}</button>`).join("");
  }

  function getFiltered() {
    const q = state.query.trim().toLowerCase().replace(/^#/, "");
    return WORLDS.filter((w) => {
      if (state.lang !== "all" && w.lang !== state.lang) return false;
      if (state.interest !== "الكل" && w.interest !== state.interest) return false;
      if (state.onlyFav && !state.favs.has(w.id)) return false;
      if (state.onlyDone && !state.done.has(w.id)) return false;
      if (!q) return true;
      if (String(w.id) === q) return true;
      const hay = (w.city + " " + w.titleAr + " " + w.interest + " " + w.story + " " + w.states.map((s) => s.phrase + " " + s.ar).join(" ") + " " + w.vocab.map((v) => v[0] + " " + v[1]).join(" ")).toLowerCase();
      return hay.includes(q);
    });
  }

  function renderGrid() {
    const list = getFiltered();
    const grid = document.getElementById("worldsGrid");
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:56px;color:var(--ink-soft);">لا توجد عوالم مطابقة لهذا البحث — جرّب كلمة أو مدينة أخرى.</div>`;
      return;
    }
    grid.innerHTML = list.map((w) => {
      const lm = LANG_META[w.lang];
      const isFav = state.favs.has(w.id), isDone = state.done.has(w.id);
      return `
        <article class="w-card" onclick="ATLAS.openWorld(${w.id})">
          <div class="w-card-art">
            ${buildFullSceneSVG(w, 0.5, "c" + w.id)}
            <div class="w-card-top">
              <span class="w-num">#${w.id} · ${lm.flag} ${lm.code}</span>
              <div class="w-mini-btns" onclick="event.stopPropagation()">
                <button class="w-mini-btn ${isFav ? "fav" : ""}" onclick="ATLAS.toggleFav(${w.id})">${isFav ? "♥" : "♡"}</button>
                <button class="w-mini-btn ${isDone ? "done" : ""}" onclick="ATLAS.toggleDone(${w.id})">${isDone ? "✓" : "○"}</button>
              </div>
            </div>
          </div>
          <div class="w-card-body">
            <div class="w-city">${w.city}</div>
            <h3 class="w-title">${w.titleAr}</h3>
            <div class="w-foot">
              <span>${w.interest}</span>
              <span style="color:#8c6326;font-weight:700;">ادخل المشهد ←</span>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ==================== FULLSCREEN ZERO-BOX EDITORIAL STAGE ====================
  function openWorld(id) {
    const w = WORLDS.find((x) => x.id === id); if (!w) return;
    state.curWorld = w;
    state.curStep = 0;
    closeDrawer();

    const ov = document.getElementById("stageOverlay");
    ov.style.setProperty("--stage-bg", w.palette[0]);
    ov.style.setProperty("--stage-accent", w.palette[2]);

    const lm = LANG_META[w.lang];
    document.getElementById("stCoord").textContent = `✦ ${lm.coord} · #${w.id}`;
    document.getElementById("stKicker").textContent = `${lm.kicker} · ${w.city.split("·")[0].trim()}`;
    document.getElementById("stHeadline").textContent = w.titleAr.split("—")[0].trim();
    document.getElementById("stPrompt").textContent = w.prompt;

    const range = document.getElementById("stRange");
    range.max = String(w.states.length - 1);
    range.value = "0";

    ov.classList.add("open");
    document.body.style.overflow = "hidden";
    syncMeta();
    renderStageStep();
  }

  function renderStageStep() {
    const w = state.curWorld; if (!w) return;
    const n = w.states.length;
    const pct = n > 1 ? state.curStep / (n - 1) : 0.5;
    const st = w.states[state.curStep];

    // Live Reactive Full-Bleed Painterly Scene!
    document.getElementById("stageArtLayer").innerHTML = buildFullSceneSVG(w, pct, "st" + w.id + "_" + state.curStep);

    // Editorial Serif Sentence with Golden Italic Morph!
    document.getElementById("stSentence").innerHTML = formatEditorialSentence(w, state.curStep);
    document.getElementById("stArTrans").textContent = st.ar;
    document.getElementById("stNote").textContent = "✦ " + st.note;

    // Hairline Slider + Interactive Ticks
    document.getElementById("stRange").value = String(state.curStep);
    document.getElementById("stTicks").innerHTML = w.states.map((s, i) => `
      <button class="hairline-tick ${i === state.curStep ? "active" : ""}" onclick="ATLAS.setStep(${i})">${s.label}</button>
    `).join("");
  }

  function setStep(i) {
    if (!state.curWorld) return;
    state.curStep = Math.max(0, Math.min(state.curWorld.states.length - 1, i));
    audio.chime(state.curStep);
    renderStageStep();
  }

  function syncMeta() {
    const w = state.curWorld; if (!w) return;
    const f = state.favs.has(w.id), d = state.done.has(w.id);
    const fb = document.getElementById("stFavBtn");
    fb.textContent = f ? "♥ مفضّل" : "♡"; fb.classList.toggle("active", f);
    const db = document.getElementById("stDoneBtn");
    db.textContent = d ? "✓ منجز" : "○"; db.classList.toggle("active", d);
    const ab = document.getElementById("stAmbBtn");
    ab.textContent = state.ambOn ? "⏹ إيقاف الأجواء" : "🎵 أجواء البلد"; ab.classList.toggle("active", state.ambOn);
  }

  function openDrawer(mode) {
    const w = state.curWorld; if (!w) return;
    const box = document.getElementById("drawerContent");
    const title = document.getElementById("drawerTitle");
    if (mode === "vocab") {
      title.textContent = "文A المفردات المترجمة · " + w.city;
      box.innerHTML = `
        <p style="font-size:13px;color:rgba(240,244,248,0.72);margin-bottom:14px;">اضغط على أي مفردة للاستماع لنطقها المباشر:</p>
        ${w.vocab.map((v) => `
          <div class="ed-vocab-item" onclick="ATLAS.speakText('${esc(v[0])}','${w.bcp}')">
            <div>
              <strong style="font-size:17px;color:#fff;direction:ltr;display:inline-block;">${v[0]}</strong>
              <div style="font-size:13.5px;color:var(--stage-accent,#f2c97d);margin-top:2px;">${v[1]}</div>
            </div>
            <span style="font-size:11.5px;color:rgba(255,255,255,0.65);">${v[2]} 🔊</span>
          </div>
        `).join("")}
      `;
    } else {
      title.textContent = "📖 دفتر المكان · " + w.city;
      box.innerHTML = `
        <div class="ed-drawer-section">
          <div class="ed-drawer-label">📖 حكاية المكان</div>
          <p style="font-size:14px;line-height:1.8;color:rgba(245,248,252,0.9);">${w.story}</p>
        </div>
        <div class="ed-drawer-section" style="padding-top:16px;border-top:1px solid rgba(255,255,255,0.12);">
          <div class="ed-drawer-label">⚖️ تقليد محلي أم ذوق شخصي؟</div>
          <p style="font-size:14px;line-height:1.8;color:rgba(255,245,220,0.92);">${w.tradition}</p>
        </div>
        <div class="ed-drawer-section" style="padding-top:16px;border-top:1px solid rgba(255,255,255,0.12);">
          <div class="ed-drawer-label">🧠 سؤال المعلّم السقراطي</div>
          <p style="font-size:14px;line-height:1.75;margin-bottom:12px;">${w.socratic.q}</p>
          <button class="gold-cta" style="padding:8px 18px;font-size:13px;" onclick="this.style.display='none';document.getElementById('drSocAns').style.display='block';">اكشف الإجابة</button>
          <p id="drSocAns" style="display:none;font-size:13.5px;line-height:1.75;color:var(--stage-accent,#f2c97d);">✦ ${w.socratic.a}</p>
        </div>
      `;
    }
    document.getElementById("edDrawer").classList.add("open");
  }
  function closeDrawer() { document.getElementById("edDrawer").classList.remove("open"); }

  function closeWorld() {
    closeDrawer();
    document.getElementById("stageOverlay").classList.remove("open");
    document.body.style.overflow = "";
    audio.stopAmb();
    if (global.speechSynthesis) global.speechSynthesis.cancel();
    state.curWorld = null;
    renderGrid();
  }

  function stepWorld(delta) {
    if (!state.curWorld) return;
    const idx = WORLDS.findIndex((w) => w.id === state.curWorld.id);
    openWorld(WORLDS[(idx + delta + WORLDS.length) % WORLDS.length].id);
  }

  // ==================== SUBTLE LIVING ATMOSPHERE CANVAS ====================
  const wc = document.getElementById("stageWeather"), wctx = wc.getContext("2d");
  let wParts = [];
  function resizeW() {
    wc.width = window.innerWidth; wc.height = window.innerHeight;
    wParts = Array.from({ length: 58 }, () => ({
      x: Math.random() * wc.width, y: Math.random() * wc.height,
      r: Math.random() * 2.2 + 0.7, vx: Math.random() * 0.45 - 0.22, vy: Math.random() * 1.1 + 0.35
    }));
  }
  window.addEventListener("resize", resizeW); resizeW();
  function animW() {
    wctx.clearRect(0, 0, wc.width, wc.height);
    if (state.curWorld) {
      const k = state.curWorld.weather, acc = state.curWorld.palette[2];
      wParts.forEach((p) => {
        if (k === "rain") {
          p.y += p.vy * 6.2; p.x -= 0.7;
          if (p.y > wc.height) { p.y = -12; p.x = Math.random() * wc.width; }
          wctx.strokeStyle = "rgba(255,255,255,0.22)"; wctx.lineWidth = 1.1;
          wctx.beginPath(); wctx.moveTo(p.x, p.y); wctx.lineTo(p.x - 1.5, p.y + 13); wctx.stroke();
        } else if (k === "snow" || k === "stars" || k === "fog") {
          p.y += k === "snow" ? p.vy * 0.85 : 0.14; p.x += p.vx;
          if (p.y > wc.height) { p.y = -5; p.x = Math.random() * wc.width; }
          wctx.fillStyle = k === "fog" ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.52)";
          wctx.beginPath(); wctx.arc(p.x, p.y, k === "fog" ? p.r * 9 : p.r, 0, Math.PI * 2); wctx.fill();
        } else {
          p.y -= p.vy * 0.35; p.x += p.vx;
          if (p.y < -10) { p.y = wc.height + 10; p.x = Math.random() * wc.width; }
          wctx.fillStyle = acc; wctx.globalAlpha = 0.25;
          wctx.beginPath(); wctx.arc(p.x, p.y, p.r * 1.2, 0, Math.PI * 2); wctx.fill();
          wctx.globalAlpha = 1;
        }
      });
    }
    requestAnimationFrame(animW);
  }
  animW();

  document.addEventListener("keydown", (e) => {
    if (!state.curWorld) return;
    if (e.key === "Escape") {
      if (document.getElementById("edDrawer").classList.contains("open")) closeDrawer();
      else closeWorld();
    } else if (e.key === "ArrowLeft") stepWorld(1);
    else if (e.key === "ArrowRight") stepWorld(-1);
  });

  function esc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"); }

  global.ATLAS = {
    setLang: (l) => { state.lang = state.lang === l ? "all" : l; renderPortals(); renderInterests(); renderGrid(); },
    setInterest: (it) => { state.interest = it; renderInterests(); renderGrid(); },
    setQuery: (q) => { state.query = q; renderGrid(); },
    toggleFavFilter: () => { state.onlyFav = !state.onlyFav; document.getElementById("favFilterBtn").classList.toggle("active", state.onlyFav); renderGrid(); },
    toggleDoneFilter: () => { state.onlyDone = !state.onlyDone; document.getElementById("doneFilterBtn").classList.toggle("active", state.onlyDone); renderGrid(); },
    openRandom: () => { const list = getFiltered(); if (list.length) openWorld(list[Math.floor(Math.random() * list.length)].id); },
    toggleFav: (id) => { state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id); saveSets(); renderGrid(); },
    toggleDone: (id) => { state.done.has(id) ? state.done.delete(id) : state.done.add(id); saveSets(); renderGrid(); },
    toggleCurFav: () => { if (!state.curWorld) return; state.favs.has(state.curWorld.id) ? state.favs.delete(state.curWorld.id) : state.favs.add(state.curWorld.id); saveSets(); syncMeta(); },
    toggleCurDone: () => { if (!state.curWorld) return; state.done.has(state.curWorld.id) ? state.done.delete(state.curWorld.id) : state.done.add(state.curWorld.id); saveSets(); syncMeta(); },
    toggleStageAmb: () => { if (!state.curWorld) return; state.ambOn ? audio.stopAmb() : audio.startAmb(state.curWorld.lang); syncMeta(); },
    openWorld, closeWorld, stepWorld, setStep, openDrawer, closeDrawer,
    speakCurrent: (rate) => { if (!state.curWorld) return; audio.speak(state.curWorld.states[state.curStep].phrase, state.curWorld.bcp, rate); },
    speakText: (t, bcp) => audio.speak(t, bcp, 0.9)
  };

  renderStats(); renderPortals(); renderInterests(); renderGrid();
})(window);
