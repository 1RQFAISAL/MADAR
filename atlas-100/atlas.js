/* MADAR 100-World Interactive Language Atlas — Full Visual Mechanics, Weather & Local Audio Engine */
(function (global) {
  "use strict";

  const WORLDS = (global.MADAR_ATLAS_WORLDS || []).slice().sort((a, b) => a.id - b.id);
  const STORE_FAV = "madar_atlas100_favs";
  const STORE_DONE = "madar_atlas100_done";

  const LANG_META = {
    en: { code: "EN", nameAr: "الإنجليزية", tag: "B1+ → C1 (الأساسي)", flag: "🇬🇧", bg: "assets/bg_uk.jpg", count: 20 },
    de: { code: "DE", nameAr: "الألمانية", tag: "محفوظة · Goethe", flag: "🇩🇪", bg: "assets/bg_de.jpg", count: 16 },
    fr: { code: "FR", nameAr: "الفرنسية", tag: "محفوظة · DELF", flag: "🇫🇷", bg: "assets/bg_fr.jpg", count: 16 },
    it: { code: "IT", nameAr: "الإيطالية", tag: "محفوظة · CILS", flag: "🇮🇹", bg: "assets/bg_it.jpg", count: 16 },
    ru: { code: "RU", nameAr: "الروسية", tag: "محفوظة · TORFL", flag: "🇷🇺", bg: "assets/bg_ru.jpg", count: 16 },
    zh: { code: "ZH", nameAr: "الصينية", tag: "محفوظة · HSK", flag: "🇨🇳", bg: "assets/bg_zh.jpg", count: 16 }
  };

  const INTERESTS = ["الكل", "أدب وفكر", "مقاهي وطعام", "سفر ومدن", "دبلوماسية وأعمال", "موسيقى وفن", "مناخ وطبيعة", "حياة يومية", "قواعد ذكية"];

  const MECH_NAMES = {
    beam: "🔦 شعاع ضوئي دوّار",
    counter: "🥐 عدّاد كمية وتهذيب حيّ",
    builder: "🧩 لوحة تركيب وتجربة حية",
    clock: "🕰️ ساعة زمنية تفاعلية",
    tone: "〰️ موجة نبرة ونغمات صوتية",
    distance: "🧭 مقياس القرب والمسافة الاجتماعية",
    compass: "✳️ بوصلة اتجاهات ومعانٍ",
    meter: "🌡️ مقياس شدّة ومناخ حيّ",
    loom: "🧵 نول نسج التراكيب",
    radio: "📻 موالف ترددات لغوية"
  };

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

  // ==================== LOCAL AUDIO + WEB SPEECH ENGINE ====================
  const audio = {
    ctx: null, timer: null, noiseNodes: [],
    ensure() {
      if (!this.ctx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    },
    chime(stepIdx, total) {
      const ctx = this.ensure(); if (!ctx) return;
      const base = [261.63, 329.63, 392.0, 523.25];
      const freq = base[stepIdx % base.length] * (1 + (stepIdx / Math.max(1, total)) * 0.12);
      const now = ctx.currentTime;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "triangle"; osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.45);
    },
    stopAmb() {
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      this.noiseNodes.forEach((n) => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (_) {} });
      this.noiseNodes = [];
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
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(notes[i++ % notes.length], now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.038, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
        osc.connect(g); g.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 1.35);
      };
      tick();
      this.timer = setInterval(tick, 780);
    },
    speak(text, bcp, rate) {
      this.chime(state.curStep, 4);
      if (!global.speechSynthesis || !text) return;
      global.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = bcp || "en-GB";
      u.rate = rate || 0.9;
      // Pick matching local voice if installed; browser still handles fallback cleanly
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

  // ==================== CUSTOM MINI LANDMARK SVG FOR CARDS ====================
  function cardLandmarkSVG(kind, accent) {
    const map = {
      lighthouse: `<path d="M180 116 L192 38 L208 38 L220 116 Z" fill="rgba(255,255,255,0.22)"/><polygon points="200,44 300,12 300,76" fill="${accent}" opacity="0.28"/><circle cx="200" cy="44" r="6" fill="${accent}"/>`,
      spires: `<path d="M40 116 L55 48 L70 116 M110 116 L130 28 L150 116 M185 116 L205 56 L225 116" stroke="rgba(255,255,255,0.35)" stroke-width="2" fill="rgba(255,255,255,0.12)"/><circle cx="130" cy="24" r="4" fill="${accent}"/>`,
      bridge: `<path d="M0 95 Q75 45 150 95 Q225 45 300 95 L300 116 L0 116 Z" fill="rgba(255,255,255,0.16)"/><line x1="0" y1="68" x2="300" y2="68" stroke="${accent}" stroke-width="2" opacity="0.6"/>`,
      castle: `<path d="M70 116 V60 H90 V42 H110 V60 H135 V32 L150 18 L165 32 V60 H195 V46 H215 V116 Z" fill="rgba(255,255,255,0.18)" stroke="${accent}" stroke-width="1.2"/>`,
      bakery: `<circle cx="150" cy="70" r="36" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="5 5"/><path d="M112 82 Q150 42 188 82 Q150 96 112 82 Z" fill="${accent}" opacity="0.45"/>`,
      duomo: `<path d="M95 116 V76 Q150 18 205 76 V116 Z" fill="rgba(255,255,255,0.18)" stroke="${accent}" stroke-width="1.5"/><circle cx="150" cy="26" r="5" fill="${accent}"/>`,
      palace: `<rect x="45" y="58" width="210" height="58" fill="rgba(255,255,255,0.15)"/><path d="M115 58 Q150 22 185 58" fill="${accent}" opacity="0.45"/>`,
      pavilion: `<path d="M75 64 Q150 32 225 64 L210 72 H90 Z M95 72 V116 M205 72 V116" stroke="${accent}" stroke-width="2" fill="rgba(255,255,255,0.14)"/>`,
      train: `<rect x="40" y="58" width="220" height="36" rx="12" fill="rgba(255,255,255,0.18)" stroke="${accent}" stroke-width="1.5"/><line x1="0" y1="102" x2="300" y2="102" stroke="${accent}" stroke-width="2"/>`,
      cafe: `<path d="M115 56 H185 V88 Q185 104 150 104 Q115 104 115 88 Z" fill="rgba(255,255,255,0.2)" stroke="${accent}" stroke-width="1.5"/><path d="M135 42 Q140 30 135 20 M160 42 Q165 30 160 20" stroke="${accent}" stroke-width="2" fill="none"/>`,
      opera: `<path d="M40 116 Q150 10 260 116" fill="none" stroke="${accent}" stroke-width="2.5"/><path d="M75 116 Q150 40 225 116" fill="rgba(255,255,255,0.14)"/>`,
      mountain: `<polygon points="20,116 105,36 190,116" fill="rgba(255,255,255,0.14)"/><polygon points="115,116 205,24 295,116" fill="rgba(255,255,255,0.22)"/><circle cx="240" cy="34" r="10" fill="${accent}" opacity="0.65"/>`,
      bookshop: `<rect x="70" y="42" width="160" height="68" rx="6" fill="rgba(255,255,255,0.15)" stroke="${accent}" stroke-width="1.5"/><line x1="150" y1="42" x2="150" y2="110" stroke="${accent}" stroke-width="2"/>`,
      tea: `<ellipse cx="150" cy="84" rx="46" ry="20" fill="rgba(255,255,255,0.18)" stroke="${accent}" stroke-width="1.5"/><circle cx="150" cy="84" r="24" fill="none" stroke="${accent}" stroke-dasharray="4 4"/>`,
      ship: `<path d="M70 86 H230 L212 108 H88 Z" fill="rgba(255,255,255,0.2)"/><polygon points="150,24 150,82 208,82" fill="${accent}" opacity="0.45"/>`,
      metro: `<circle cx="150" cy="60" r="34" fill="none" stroke="${accent}" stroke-width="5"/><rect x="102" y="52" width="96" height="16" rx="4" fill="rgba(255,255,255,0.85)"/>`
    };
    return `<svg class="w-card-svg" viewBox="0 0 300 116" preserveAspectRatio="xMidYMid slice">${map[kind] || map.spires}</svg>`;
  }

  // ==================== 10 DISTINCT PHYSICAL INTERACTIVE INSTRUMENTS ====================
  function renderToyVisual(w, stepIdx) {
    const n = w.states.length;
    const pct = n > 1 ? stepIdx / (n - 1) : 0.5;
    const acc = w.palette[2];
    const lbl = w.states[stepIdx].label;

    if (w.mechanic === "beam") {
      const ang = -36 + pct * 72;
      return `
        <svg viewBox="0 0 520 200" style="width:100%;height:100%;background:linear-gradient(180deg,${w.palette[0]},${w.palette[1]});">
          <g transform="translate(115,92) rotate(${ang})">
            <polygon points="0,0 380,-62 380,62" fill="${acc}" opacity="${0.18 + pct * 0.38}"/>
          </g>
          <path d="M98 198 L108 92 L122 92 L132 198 Z" fill="#e2e8f0" opacity="0.88"/>
          <circle cx="115" cy="92" r="11" fill="${acc}"/>
          <path d="M0 172 Q130 154 260 172 T520 172 V200 H0 Z" fill="rgba(0,0,0,0.45)"/>
          <text x="490" y="34" text-anchor="end" fill="${acc}" font-size="14" font-weight="700">${lbl}</text>
        </svg>`;
    }
    if (w.mechanic === "counter") {
      const count = stepIdx + 1;
      const icons = w.lang === "fr" ? "🥐" : w.lang === "de" ? "🥨" : w.lang === "zh" ? "🍵" : w.lang === "ru" ? "🫖" : "☕";
      return `
        <div style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
          <div style="display:flex;gap:14px;font-size:44px;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.45));">
            ${Array.from({ length: count }, () => `<span>${icons}</span>`).join("")}
          </div>
          <div style="padding:5px 16px;border-radius:999px;background:rgba(0,0,0,0.4);border:1px solid ${acc};color:${acc};font-size:13px;font-weight:800;">${lbl}</div>
        </div>`;
    }
    if (w.mechanic === "builder") {
      const chips = w.states.map((s, i) => `
        <div onclick="ATLAS.setStep(${i})" style="padding:10px 14px;border-radius:14px;cursor:pointer;border:1.5px solid ${i === stepIdx ? acc : "rgba(255,255,255,0.2)"};background:${i === stepIdx ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.28)"};transform:${i === stepIdx ? "scale(1.07)" : "scale(0.96)"};transition:0.25s;font-size:13.5px;font-weight:700;color:#fff;">
          ${s.label}
        </div>`).join("");
      return `<div style="width:100%;height:100%;background:radial-gradient(circle,${w.palette[1]},${w.palette[0]});display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;padding:18px;">${chips}</div>`;
    }
    if (w.mechanic === "clock") {
      const handDeg = -60 + pct * 210;
      return `
        <svg viewBox="0 0 420 200" style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
          <circle cx="210" cy="100" r="72" fill="rgba(0,0,0,0.35)" stroke="${acc}" stroke-width="3"/>
          <circle cx="210" cy="100" r="58" fill="none" stroke="rgba(255,255,255,0.2)" stroke-dasharray="3 9"/>
          <g transform="translate(210,100) rotate(${handDeg})">
            <line x1="0" y1="8" x2="0" y2="-52" stroke="${acc}" stroke-width="4" stroke-linecap="round"/>
          </g>
          <circle cx="210" cy="100" r="6" fill="#fff"/>
          <text x="210" y="190" text-anchor="middle" fill="${acc}" font-size="13" font-weight="700">${lbl}</text>
        </svg>`;
    }
    if (w.mechanic === "tone") {
      const paths = [
        "M60 65 L460 65",
        "M60 140 Q240 120 460 52",
        "M60 85 Q240 165 460 68",
        "M60 48 Q260 95 460 152"
      ];
      return `
        <svg viewBox="0 0 520 200" style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
          <line x1="50" y1="100" x2="470" y2="100" stroke="rgba(255,255,255,0.14)" stroke-dasharray="6 6"/>
          <path d="${paths[stepIdx % paths.length]}" fill="none" stroke="${acc}" stroke-width="6" stroke-linecap="round"/>
          <text x="260" y="34" text-anchor="middle" fill="${acc}" font-size="14" font-weight="700">〰️ ${lbl}</text>
        </svg>`;
    }
    if (w.mechanic === "distance") {
      const gap = 145 - pct * 95;
      return `
        <svg viewBox="0 0 520 200" style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
          <line x1="${260 - gap}" y1="105" x2="${260 + gap}" y2="105" stroke="${acc}" stroke-width="3" stroke-dasharray="6 6"/>
          <circle cx="${260 - gap}" cy="105" r="24" fill="${acc}" opacity="0.9"/>
          <circle cx="${260 + gap}" cy="105" r="24" fill="rgba(255,255,255,0.85)"/>
          <text x="260" y="42" text-anchor="middle" fill="${acc}" font-size="14" font-weight="700">${lbl}</text>
        </svg>`;
    }
    if (w.mechanic === "compass") {
      const deg = stepIdx * (360 / n);
      return `
        <svg viewBox="0 0 420 200" style="width:100%;height:100%;background:radial-gradient(circle,${w.palette[1]},${w.palette[0]});">
          <circle cx="210" cy="100" r="70" fill="rgba(0,0,0,0.3)" stroke="${acc}" stroke-width="2.5"/>
          <g transform="translate(210,100) rotate(${deg})">
            <polygon points="0,-58 10,0 0,14 -10,0" fill="${acc}"/>
            <polygon points="0,58 8,0 -8,0" fill="rgba(255,255,255,0.45)"/>
          </g>
          <text x="210" y="190" text-anchor="middle" fill="${acc}" font-size="13" font-weight="700">${lbl}</text>
        </svg>`;
    }
    if (w.mechanic === "meter") {
      const barW = 90 + pct * 310;
      return `
        <svg viewBox="0 0 520 200" style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
          <rect x="60" y="88" width="400" height="28" rx="14" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.2)"/>
          <rect x="60" y="88" width="${barW}" height="28" rx="14" fill="${acc}"/>
          <text x="260" y="64" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">${lbl}</text>
        </svg>`;
    }
    if (w.mechanic === "radio") {
      const needleX = 75 + pct * 370;
      return `
        <svg viewBox="0 0 520 200" style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
          <rect x="55" y="62" width="410" height="76" rx="16" fill="rgba(0,0,0,0.42)" stroke="${acc}" stroke-width="2"/>
          ${Array.from({ length: 19 }, (_, k) => `<line x1="${75 + k * 20.5}" y1="84" x2="${75 + k * 20.5}" y2="${k % 3 === 0 ? 114 : 102}" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>`).join("")}
          <line x1="${needleX}" y1="66" x2="${needleX}" y2="134" stroke="${acc}" stroke-width="4"/>
          <circle cx="${needleX}" cy="100" r="7" fill="${acc}"/>
          <text x="260" y="42" text-anchor="middle" fill="${acc}" font-size="14" font-weight="700">📻 ${lbl}</text>
        </svg>`;
    }
    // loom
    return `
      <svg viewBox="0 0 520 200" style="width:100%;height:100%;background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
        ${[0,1,2].map((r) => `<path d="M30 ${55 + r * 42} Q260 ${30 + (r === stepIdx ? 55 : 0)} 490 ${55 + r * 42}" fill="none" stroke="${r === stepIdx ? acc : "rgba(255,255,255,0.22)"}" stroke-width="${r === stepIdx ? 5 : 2}"/>`).join("")}
        <text x="260" y="182" text-anchor="middle" fill="${acc}" font-size="14" font-weight="700">🧵 ${lbl}</text>
      </svg>`;
  }

  // ==================== RENDER ATLAS COVER STATS, PORTALS & GALLERY ====================
  function renderStats() {
    document.getElementById("atlasStats").innerHTML = `
      <span class="stat-chip">🌍 إجمالي العوالم: ${WORLDS.length} عالم فريد</span>
      <span class="stat-chip">🇬🇧 EN (C1): 20 · 🇩🇪 DE: 16 · 🇫🇷 FR: 16 · 🇮🇹 IT: 16 · 🇷🇺 RU: 16 · 🇨🇳 ZH: 16</span>
      <span class="stat-chip">❤️ المفضّلة: ${state.favs.size}</span>
      <span class="stat-chip">✓ المنجزة: ${state.done.size} / ${WORLDS.length}</span>
    `;
  }

  function renderPortals() {
    const host = document.getElementById("langPortals");
    host.innerHTML = Object.entries(LANG_META).map(([k, m]) => `
      <article class="lang-portal ${state.lang === k ? "active" : ""}" style="background-image:url('${m.bg}');" onclick="ATLAS.setLang('${k}')">
        <div class="lp-count">${m.flag} ${m.count} عالماً تفاعلياً</div>
        <div class="lp-name">${m.nameAr}</div>
        <div class="lp-tag">${m.tag}</div>
      </article>
    `).join("");
  }

  function renderInterests() {
    document.getElementById("interestPills").innerHTML =
      `<button class="f-pill ${state.lang === "all" ? "active" : ""}" onclick="ATLAS.setLang('all')">🌍 كل اللغات (100)</button>` +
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
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--muted);">لا توجد عوالم مطابقة لهذا البحث — جرّب مسح الفلتر أو البحث بمدينة أخرى.</div>`;
      return;
    }
    grid.innerHTML = list.map((w) => {
      const lm = LANG_META[w.lang];
      const isFav = state.favs.has(w.id);
      const isDone = state.done.has(w.id);
      return `
        <article class="w-card" onclick="ATLAS.openWorld(${w.id})">
          <div class="w-card-art" style="background:linear-gradient(135deg,${w.palette[0]},${w.palette[1]});">
            ${cardLandmarkSVG(w.landmark, w.palette[2])}
            <span class="w-num">#${w.id} · ${lm.flag} ${lm.code}</span>
            <div class="w-card-actions" onclick="event.stopPropagation()">
              <button class="w-icon-btn ${isFav ? "on" : ""}" title="مفضلة" onclick="ATLAS.toggleFav(${w.id})">${isFav ? "❤️" : "🤍"}</button>
              <button class="w-icon-btn ${isDone ? "done" : ""}" title="منجز" onclick="ATLAS.toggleDone(${w.id})">${isDone ? "✓" : "○"}</button>
            </div>
          </div>
          <div class="w-card-body">
            <div class="w-city" style="color:${w.palette[2]};">${w.city}</div>
            <h3 class="w-title">${w.titleAr}</h3>
            <div class="w-tags">
              <span class="w-tag">${w.interest}</span>
              <span class="w-tag">${MECH_NAMES[w.mechanic]}</span>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ==================== FULLSCREEN INTERACTIVE WORLD STAGE ====================
  function openWorld(id) {
    const w = WORLDS.find((x) => x.id === id);
    if (!w) return;
    state.curWorld = w;
    state.curStep = 0;
    const ov = document.getElementById("stageOverlay");
    ov.style.setProperty("--world-accent", w.palette[2]);
    document.getElementById("stageBgPhoto").style.backgroundImage = `url('${LANG_META[w.lang].bg}')`;
    document.getElementById("stageBgGrad").style.background = `linear-gradient(145deg, ${w.palette[0]}e8, ${w.palette[1]}d9)`;
    document.getElementById("stBadge").textContent = `#${w.id} / 100 · ${LANG_META[w.lang].flag} ${LANG_META[w.lang].nameAr}`;
    document.getElementById("stTitle").textContent = w.titleAr;
    document.getElementById("stCity").textContent = "📍 " + w.city;
    document.getElementById("stMechLabel").textContent = MECH_NAMES[w.mechanic];
    document.getElementById("stPrompt").textContent = w.prompt;
    document.getElementById("dkStory").textContent = w.story;
    document.getElementById("dkTradition").textContent = w.tradition;
    document.getElementById("dkVocab").innerHTML = w.vocab.map((v) => `
      <button class="vocab-chip" onclick="ATLAS.speakText('${esc(v[0])}','${w.bcp}')">
        <strong>${v[0]}</strong> <span style="opacity:0.7;font-size:11px;">(${v[2]})</span><br/>
        <span style="color:var(--world-accent);font-size:12px;">${v[1]} 🔊</span>
      </button>
    `).join("");
    document.getElementById("dkSocQ").textContent = w.socratic.q;
    document.getElementById("dkSocA").textContent = "✨ " + w.socratic.a;
    document.getElementById("dkSocA").style.display = "none";
    document.getElementById("dkSocBtn").style.display = "inline-block";

    ov.classList.add("open");
    document.body.style.overflow = "hidden";
    syncStageMeta();
    renderStageStep();
  }

  function syncStageMeta() {
    const w = state.curWorld; if (!w) return;
    const f = state.favs.has(w.id), d = state.done.has(w.id);
    const fb = document.getElementById("stFavBtn");
    fb.textContent = f ? "❤️ في المفضلة" : "🤍 حفظ في المفضلة";
    fb.classList.toggle("active", f);
    const db = document.getElementById("stDoneBtn");
    db.textContent = d ? "✓ مُنجز" : "☐ تحديد كمنجز";
    db.classList.toggle("active", d);
    const ab = document.getElementById("stAmbBtn");
    ab.textContent = state.ambOn ? "⏹ إيقاف موسيقى البلد" : "🎵 أجواء وموسيقى البلد";
    ab.classList.toggle("active", state.ambOn);
  }

  function renderStageStep() {
    const w = state.curWorld; if (!w) return;
    const st = w.states[state.curStep];
    document.getElementById("toyVisual").innerHTML = renderToyVisual(w, state.curStep);
    document.getElementById("toySliderHost").innerHTML = `
      <input class="range-slider" type="range" min="0" max="${w.states.length - 1}" step="1" value="${state.curStep}" oninput="ATLAS.setStep(parseInt(this.value,10))" />
    `;
    document.getElementById("toyControls").innerHTML = w.states.map((s, i) => `
      <button class="toy-btn ${i === state.curStep ? "active" : ""}" onclick="ATLAS.setStep(${i})">${s.label}</button>
    `).join("");
    document.getElementById("lpStateBadge").textContent = st.label;
    document.getElementById("lpForeign").textContent = st.phrase;
    document.getElementById("lpAr").textContent = st.ar;
    document.getElementById("lpNote").textContent = "💡 " + st.note;
  }

  function setStep(i) {
    if (!state.curWorld) return;
    state.curStep = Math.max(0, Math.min(state.curWorld.states.length - 1, i));
    audio.chime(state.curStep, state.curWorld.states.length);
    renderStageStep();
  }

  function closeWorld() {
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
    const next = WORLDS[(idx + delta + WORLDS.length) % WORLDS.length];
    openWorld(next.id);
  }

  // ==================== LIVING STAGE WEATHER CANVAS ====================
  const wc = document.getElementById("stageWeather"), wctx = wc.getContext("2d");
  let wParts = [];
  function resizeW() {
    wc.width = window.innerWidth; wc.height = window.innerHeight;
    wParts = Array.from({ length: 65 }, () => ({
      x: Math.random() * wc.width, y: Math.random() * wc.height,
      r: Math.random() * 2.6 + 0.8, vx: Math.random() * 0.6 - 0.3, vy: Math.random() * 1.3 + 0.4
    }));
  }
  window.addEventListener("resize", resizeW); resizeW();
  function animW() {
    wctx.clearRect(0, 0, wc.width, wc.height);
    if (state.curWorld) {
      const k = state.curWorld.weather;
      const acc = state.curWorld.palette[2];
      wParts.forEach((p) => {
        if (k === "rain") {
          p.y += p.vy * 6; p.x -= 0.7;
          if (p.y > wc.height) { p.y = -12; p.x = Math.random() * wc.width; }
          wctx.strokeStyle = "rgba(255,255,255,0.28)"; wctx.lineWidth = 1.2;
          wctx.beginPath(); wctx.moveTo(p.x, p.y); wctx.lineTo(p.x - 2, p.y + 14); wctx.stroke();
        } else if (k === "snow" || k === "stars" || k === "fog") {
          p.y += k === "snow" ? p.vy * 0.9 : 0.15; p.x += p.vx;
          if (p.y > wc.height) { p.y = -5; p.x = Math.random() * wc.width; }
          wctx.fillStyle = k === "fog" ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.58)";
          wctx.beginPath(); wctx.arc(p.x, p.y, k === "fog" ? p.r * 6 : p.r, 0, Math.PI * 2); wctx.fill();
        } else {
          p.y -= p.vy * 0.45; p.x += p.vx;
          if (p.y < -10) { p.y = wc.height + 10; p.x = Math.random() * wc.width; }
          wctx.fillStyle = acc; wctx.globalAlpha = 0.35;
          wctx.beginPath(); wctx.arc(p.x, p.y, p.r * 1.4, 0, Math.PI * 2); wctx.fill();
          wctx.globalAlpha = 1;
        }
      });
    }
    requestAnimationFrame(animW);
  }
  animW();

  document.addEventListener("keydown", (e) => {
    if (!state.curWorld) return;
    if (e.key === "Escape") closeWorld();
    else if (e.key === "ArrowLeft") stepWorld(1);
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
    toggleCurFav: () => { if (!state.curWorld) return; state.favs.has(state.curWorld.id) ? state.favs.delete(state.curWorld.id) : state.favs.add(state.curWorld.id); saveSets(); syncStageMeta(); },
    toggleCurDone: () => { if (!state.curWorld) return; state.done.has(state.curWorld.id) ? state.done.delete(state.curWorld.id) : state.done.add(state.curWorld.id); saveSets(); syncStageMeta(); },
    toggleStageAmb: () => { if (!state.curWorld) return; state.ambOn ? audio.stopAmb() : audio.startAmb(state.curWorld.lang); syncStageMeta(); },
    openWorld, closeWorld, stepWorld, setStep,
    speakCurrent: (rate) => { if (!state.curWorld) return; audio.speak(state.curWorld.states[state.curStep].phrase, state.curWorld.bcp, rate); },
    speakText: (t, bcp) => audio.speak(t, bcp, 0.9),
    revealSoc: () => { document.getElementById("dkSocA").style.display = "block"; document.getElementById("dkSocBtn").style.display = "none"; }
  };

  renderStats(); renderPortals(); renderInterests(); renderGrid();
})(window);
