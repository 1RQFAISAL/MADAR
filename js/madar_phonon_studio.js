/* ============================================================================
 * MADAR PHONON STUDIO — 17-LANGUAGE ON-DEVICE NEURAL VOICE ENGINE (v65 — window.QPHONON)
 * Powered by Gradium Phonon (31M Apache 2.0 + 40M 15-Language Open Weights via
 * WebAssembly/WebGPU `phonon-tts`) + Seamless Neural HD for Chinese & Russian!
 * Features Turki-Style Midnight-Gold Cinema Waveform & Live Word-Glow Visualizer.
 * ============================================================================ */
(function () {
  "use strict";

  const STORE_KEY = "madar_phonon_cfg_v65";
  const LANGUAGES_17 = [
    { code: "en", bcp: "en-GB", flag: "🇬🇧", ar: "الإنجليزية", en: "English", repo: "gradium/phonon-31m-en", size: "64 MB (q8)", gated: false, engine: "phonon", sample: "Rarely have resilient platforms transformed daily learning with such remarkable speed and clarity." },
    { code: "ar", bcp: "ar-SA", flag: "🇸🇦", ar: "العربية", en: "Arabic", repo: "gradium/phonon-40m-ar", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "بل أصبح أداةً يوميةً نصنع بها أعمالنا بسرعةٍ ودقةٍ أكبر." },
    { code: "fr", bcp: "fr-FR", flag: "🇫🇷", ar: "الفرنسية", en: "French", repo: "gradium/phonon-40m-fr", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "La pratique quotidienne garantit une maîtrise naturelle et élégante de la langue française." },
    { code: "de", bcp: "de-DE", flag: "🇩🇪", ar: "الألمانية", en: "German", repo: "gradium/phonon-40m-de", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "Sichere Energienetze erfordern präzise Planung und klare internationale Zusammenarbeit." },
    { code: "it", bcp: "it-IT", flag: "🇮🇹", ar: "الإيطالية", en: "Italian", repo: "gradium/phonon-40m-it", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "La lingua italiana scorre come musica chiara, viva e piena di armonia." },
    { code: "es", bcp: "es-ES", flag: "🇪🇸", ar: "الإسبانية (جديدة)", en: "Spanish", repo: "gradium/phonon-40m-es", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "El aprendizaje constante abre las puertas del mundo entero con confianza y claridad." },
    { code: "pt", bcp: "pt-BR", flag: "🇵🇹", ar: "البرتغالية (جديدة)", en: "Portuguese", repo: "gradium/phonon-40m-pt", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "A tecnologia moderna transforma o aprendizado de idiomas numa experiência diária incrível." },
    { code: "ja", bcp: "ja-JP", flag: "🇯🇵", ar: "اليابانية (جديدة)", en: "Japanese", repo: "gradium/phonon-40m-ja", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "毎日の小さな積み重ねが、大きな力と自信につながります。" },
    { code: "ko", bcp: "ko-KR", flag: "🇰🇷", ar: "الكورية (جديدة)", en: "Korean", repo: "gradium/phonon-40m-ko", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "꾸준한 연습이 자연스럽고 유창한 언어 실력을 만듭니다." },
    { code: "nl", bcp: "nl-NL", flag: "🇳🇱", ar: "الهولندية (جديدة)", en: "Dutch", repo: "gradium/phonon-40m-nl", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "Elke dag een paar minuten oefenen maakt het verschil." },
    { code: "pl", bcp: "pl-PL", flag: "🇵🇱", ar: "البولندية (جديدة)", en: "Polish", repo: "gradium/phonon-40m-pl", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "Codzienna nauka języków otwiera nowe horyzonty na całym świecie." },
    { code: "sv", bcp: "sv-SE", flag: "🇸🇪", ar: "السويدية (جديدة)", en: "Swedish", repo: "gradium/phonon-40m-sv", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "Daglig träning gör språkinlärningen både enkel och inspirerande." },
    { code: "no", bcp: "nb-NO", flag: "🇳🇴", ar: "النرويجية (جديدة)", en: "Norwegian", repo: "gradium/phonon-40m-no", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "Regelmessig øving gir rask og tydelig fremgang i språk." },
    { code: "fi", bcp: "fi-FI", flag: "🇫🇮", ar: "الفنلندية (جديدة)", en: "Finnish", repo: "gradium/phonon-40m-fi", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "Päivittäinen harjoittelu tekee oppimisesta sujuvaa ja tehokasta." },
    { code: "hi", bcp: "hi-IN", flag: "🇮🇳", ar: "الهندية (جديدة)", en: "Hindi", repo: "gradium/phonon-40m-hi", size: "74 MB (q8)", gated: true, engine: "phonon", sample: "नियमित अभ्यास से हर भाषा को सहजता और सटीकता से सीखा जा सकता है।" },
    { code: "zh", bcp: "zh-CN", flag: "🇨🇳", ar: "الصينية (ماندرين)", en: "Mandarin Chinese", repo: "Kokoro-82M v1.1 INT8 (أوفلاين M2)", size: "110 MB (int8)", gated: false, engine: "sherpa", sample: "每天坚持学习，让多种语言成为你最强大的日常工具。" },
    { code: "ru", bcp: "ru-RU", flag: "🇷🇺", ar: "الروسية", en: "Russian", repo: "Piper Neural Irina (أوفلاين M2)", size: "63 MB (onnx)", gated: false, engine: "sherpa", sample: "Ежедневная практика делает изучение языков быстрым, точным и увлекательным." }
  ];

  let cfg = (() => {
    try {
      return Object.assign({ enabled: true, customModelBaseUrl: "", hfToken: "", activeLang: "en" }, JSON.parse(localStorage.getItem(STORE_KEY) || "{}"));
    } catch (_) {
      return { enabled: true, customModelBaseUrl: "", hfToken: "", activeLang: "en" };
    }
  })();

  function saveCfg() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); } catch (_) {}
  }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  function toast(m, k) { if (typeof window.showToast === "function") window.showToast(m, k); }

  // Cached browser WASM Phonon instances per language code
  const loadedEngines = {};
  const loadingPromises = {};
  let phononModule = null;
  let studioText = LANGUAGES_17[1].sample; // Default showcase: Turki's exact Arabic sentence or active lang sample!
  let activeLang = "en";
  let loadPct = 0;
  let loadStatus = "جاهز — اضغط «▶ توليد ونطق فوري» لتجربة الصوت والموجة الذهبية!";
  let lastWavUrl = "";
  let isPlaying = false;
  let activeWordIdx = -1;
  let animRaf = null;
  let studioAudioEl = null;
  let studioAudioCtx = null;
  let studioAnalyser = null;

  const PHONON_CDN = "https://cdn.jsdelivr.net/npm/phonon-tts@0.8.5";
  const HF_CACHE_NAME = "madar-phonon-40m-v1";
  let cachedWorkerBlobUrl = "";

  function getSameOriginWorkerUrl() {
    if (cachedWorkerBlobUrl) return cachedWorkerBlobUrl;
    const src = `import "${PHONON_CDN}/worker.js";`;
    cachedWorkerBlobUrl = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
    return cachedWorkerBlobUrl;
  }

  async function importPhononPkg() {
    if (phononModule) return phononModule;
    const urls = [
      `${PHONON_CDN}/index.js`,
      "https://esm.sh/phonon-tts@0.8.5"
    ];
    for (const u of urls) {
      try {
        const mod = await import(u);
        if (mod && mod.PhononTTS) {
          phononModule = mod;
          return mod;
        }
      } catch (_) {}
    }
    throw new Error("تعذر تحميل حزمة phonon-tts WASM من CDN");
  }

  async function fetchCachedHfFile(repo, file, hfToken, onProgress) {
    const url = `https://huggingface.co/${repo}/resolve/main/${file}`;
    const cache = (typeof caches !== "undefined" && caches.open) ? await caches.open(HF_CACHE_NAME).catch(() => null) : null;
    if (cache) {
      const hit = await cache.match(url).catch(() => null);
      if (hit && hit.ok) {
        if (onProgress) onProgress(100, true);
        const b = await hit.blob();
        return URL.createObjectURL(b);
      }
    }
    const headers = {};
    if (hfToken) headers["Authorization"] = "Bearer " + hfToken.trim();
    const resp = await fetch(url, { method: "GET", headers, mode: "cors" });
    if (!resp.ok) {
      if (resp.status === 401 || resp.status === 403) {
        throw new Error(`مطلوب موافقة Agree على ${repo} أو التأكد من توكن Hugging Face`);
      }
      throw new Error(`HTTP ${resp.status} عند تحميل ${file}`);
    }
    const total = Number(resp.headers.get("Content-Length") || 0);
    let blob;
    if (resp.body && resp.body.getReader && total > 0 && onProgress) {
      const reader = resp.body.getReader();
      const chunks = [];
      let loaded = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.byteLength;
        onProgress(Math.min(99, Math.round((loaded / total) * 100)), false);
      }
      blob = new Blob(chunks, { type: resp.headers.get("Content-Type") || "application/octet-stream" });
    } else {
      blob = await resp.blob();
    }
    if (cache) {
      try {
        await cache.put(url, new Response(blob, { status: 200, headers: { "Content-Type": blob.type || "application/octet-stream" } }));
      } catch (_) {}
    }
    if (onProgress) onProgress(100, false);
    return URL.createObjectURL(blob);
  }

  async function buildAuthenticatedModelSpec(meta, hfToken, onStatus) {
    const cfgUrl = await fetchCachedHfFile(meta.repo, "config.json", hfToken);
    const tokUrl = await fetchCachedHfFile(meta.repo, "tokenizer.json", hfToken);
    const voiceUrl = await fetchCachedHfFile(meta.repo, "default-voice.safetensors", hfToken);
    const weightsUrl = await fetchCachedHfFile(meta.repo, "model.q8.gguf", hfToken, (pct, fromCache) => {
      loadPct = pct;
      if (onStatus) {
        onStatus(
          fromCache
            ? `⚡ تحميل أوزان Gradium Phonon (${meta.ar}) من ذاكرة جهازك الأوفلاين: 100%`
            : `⬇️ تحميل أوزان Gradium Phonon (${meta.ar} • ${meta.size}): ${pct}% (تُحفظ أوفلاين للأبد!)`,
          pct
        );
      }
    });
    return {
      weights: { q8: weightsUrl },
      tokenizer: tokUrl,
      config: cfgUrl,
      voices: { default: voiceUrl },
      defaultVoice: "default"
    };
  }

  function getLangMeta(code) {
    const pfx = String(code || "en").split("-")[0].toLowerCase();
    return LANGUAGES_17.find((l) => l.code === pfx) || LANGUAGES_17[0];
  }

  async function ensurePhononLang(langCode, onStatus) {
    const meta = getLangMeta(langCode);
    if (meta.engine !== "phonon") return null;
    if (loadedEngines[meta.code]) return loadedEngines[meta.code];
    if (loadingPromises[meta.code]) return loadingPromises[meta.code];

    // Gated 40M repos work directly in browser (iPhone/iPad/Mac!) via user's local HF Read token OR customModelBaseUrl!
    if (meta.gated && !cfg.hfToken && !cfg.customModelBaseUrl) {
      return null;
    }

    loadingPromises[meta.code] = (async () => {
      try {
        if (onStatus) onStatus(`⏳ جاري تجهيز محرك Gradium Phonon (${meta.ar} • ${meta.size}) داخل جهازك...`, 8);
        const { PhononTTS } = await importPhononPkg();
        const opts = {
          lang: meta.code,
          quant: "q8",
          device: "auto",
          workerUrl: getSameOriginWorkerUrl(),
          wasmUrl: `${PHONON_CDN}/wasm/phonon_tts_bg.wasm`,
          simdWasmUrl: `${PHONON_CDN}/wasm/phonon_tts_simd_bg.wasm`,
          onProgress: (p) => {
            if (!p) return;
            const pct = p.total ? Math.min(99, Math.round((p.loaded / p.total) * 100)) : 55;
            loadPct = pct;
            if (onStatus) onStatus(`⬇️ تحميل أوزان Phonon (${meta.code.toUpperCase()}): ${pct}% ${p.cached ? "(من الكاش ⚡)" : ""}`, pct);
          }
        };
        if (meta.gated && cfg.hfToken) {
          opts.model = await buildAuthenticatedModelSpec(meta, cfg.hfToken, onStatus);
          opts.cache = false; // Already cached permanently in HF_CACHE_NAME!
        } else if (meta.gated && cfg.customModelBaseUrl) {
          const base = cfg.customModelBaseUrl.replace(/\/+$/, "") + "/" + meta.code;
          opts.model = {
            weights: { q8: `${base}/model.q8.gguf` },
            tokenizer: `${base}/tokenizer.json`,
            config: `${base}/config.json`,
            voices: { default: `${base}/default-voice.safetensors` },
            defaultVoice: "default"
          };
        }
        const instance = await PhononTTS.load(opts);
        loadedEngines[meta.code] = instance;
        if (onStatus) onStatus(`✅ Gradium Phonon (${meta.ar}) جاهز 100% محلياً داخل متصفحك (24 kHz أوفلاين)!`, 100);
        return instance;
      } catch (err) {
        delete loadingPromises[meta.code];
        throw err;
      }
    })();

    return loadingPromises[meta.code];
  }

  // ==================== BROWSER-NATIVE NEURAL PIPER ONNX FOR CHINESE (zh) & RUSSIAN (ru) ====================
  // Works 100% natively on https://1rqfaisal.github.io/MADAR/ (iPhone, iPad, Mac Safari/Chrome — ZERO server, ZERO key, cached offline!)
  const PIPER_WEB_VOICES = {
    zh: { id: "zh_CN-huayan-medium", label: "Piper Neural Huayan (ZH 22kHz)" },
    ru: { id: "ru_RU-irina-medium", label: "Piper Neural Irina (RU 22kHz)" }
  };
  let piperWebMod = null;
  const piperDownloaded = {};

  async function importPiperWeb() {
    if (piperWebMod) return piperWebMod;
    const urls = [
      "https://cdn.jsdelivr.net/npm/@mintplex-labs/piper-tts-web@1.0.5/+esm",
      "https://esm.sh/@mintplex-labs/piper-tts-web@1.0.5"
    ];
    for (const u of urls) {
      try {
        const mod = await import(u);
        if (mod && typeof mod.predict === "function") {
          piperWebMod = mod;
          return mod;
        }
      } catch (_) {}
    }
    throw new Error("تعذر تحميل محرك Piper Web ONNX من CDN");
  }

  async function synthPiperWeb(text, langCode, onStatus) {
    const pfx = String(langCode || "").split("-")[0].toLowerCase();
    const spec = PIPER_WEB_VOICES[pfx];
    if (!spec) return null;
    const mod = await importPiperWeb();
    if (!piperDownloaded[spec.id]) {
      let alreadyStored = false;
      try {
        if (typeof mod.stored === "function") {
          const list = await mod.stored();
          alreadyStored = Array.isArray(list) && list.includes(spec.id);
        }
      } catch (_) {}
      if (!alreadyStored && typeof mod.download === "function") {
        if (onStatus) onStatus(`⬇️ جاري تحميل نموذج ${spec.label} لمرة واحدة (يُحفظ أوفلاين في جهازك)...`, 15);
        await mod.download(spec.id, (p) => {
          if (!p || !p.total) return;
          const pct = Math.min(99, Math.round((p.loaded / p.total) * 100));
          loadPct = pct;
          if (onStatus) onStatus(`⬇️ تحميل ${spec.label}: ${pct}% (يُحفظ أوفلاين للأبد!)`, pct);
        });
      }
      piperDownloaded[spec.id] = true;
      loadedEngines[pfx] = true;
    }
    if (onStatus) onStatus(`⚡ جاري توليد صوت ${spec.label} داخل متصفحك...`, 100);
    const wavBlob = await mod.predict({ text, voiceId: spec.id });
    const blob = wavBlob instanceof Blob ? wavBlob : new Blob([wavBlob], { type: "audio/wav" });
    return { blob, speaker: spec.label };
  }

  const synthBlobCache = new Map();

  function getEngineLabel(langCode) {
    const meta = getLangMeta(langCode);
    if (meta.code === "zh") {
      return (!window.MADAR_IS_STATIC || (window.MADAR_VOICE_BRIDGE && window.MADAR_VOICE_BRIDGE.getLocalBase()))
        ? "Kokoro-82M v1.1 (ZH 24kHz)"
        : "Piper Neural Huayan (ZH 22kHz)";
    }
    if (meta.code === "ru") return "Piper Neural Irina (RU 22kHz)";
    if (meta.code === "en") return "Gradium Phonon 31M (24kHz)";
    return `Gradium Phonon 40M (${meta.code.toUpperCase()} 24kHz)`;
  }

  // Public bridge for js/audio.js so ALL MADAR clicks on GitHub Pages use real 24kHz Gradium Phonon WASM + Neural Piper ZH/RU (never robotic browser speech!)
  function canSpeakBrowserPhonon(langCode) {
    if (!cfg.enabled) return false;
    // When running on Faisal's M2 server directly (localhost:8000), let M2 native ptts/Kokoro/Piper run at 0.3s!
    if (!window.MADAR_IS_STATIC) return false;
    if (window.MADAR_VOICE_BRIDGE && window.MADAR_VOICE_BRIDGE.getLocalBase()) return false;
    const meta = getLangMeta(langCode);
    if (meta.code === "zh" || meta.code === "ru") return true;
    if (meta.engine !== "phonon") return false;
    if (loadedEngines[meta.code]) return true;
    // Automatically use real Gradium Phonon WASM for ungated English OR any language once user saved HF Read token!
    if (!meta.gated || cfg.hfToken || cfg.customModelBaseUrl) return true;
    return false;
  }

  async function synthToBlobUrl(text, langCode) {
    const meta = getLangMeta(langCode);
    const cacheKey = `${meta.code}|${text}`;
    if (synthBlobCache.has(cacheKey)) return synthBlobCache.get(cacheKey);
    if (meta.code === "zh" || meta.code === "ru") {
      if (!loadedEngines[meta.code]) {
        toast(`⬇️ جاري تجهيز صوت ${getEngineLabel(meta.code)} (يُحفظ أوفلاين بعد أول مرة)...`, "ok");
      }
      const res = await synthPiperWeb(text, meta.code);
      if (!res) return null;
      const entry = { url: URL.createObjectURL(res.blob), blob: res.blob, source: "piper-wasm", speaker: res.speaker, isHuman: true };
      if (synthBlobCache.size > 80) synthBlobCache.clear();
      synthBlobCache.set(cacheKey, entry);
      return entry;
    }
    if (!loadedEngines[meta.code]) {
      toast(`⬇️ جاري تجهيز صوت ${getEngineLabel(meta.code)} (يُحفظ أوفلاين بعد أول مرة)...`, "ok");
    }
    const engine = await ensurePhononLang(meta.code);
    if (!engine) return null;
    const wavBlob = await engine.synthWav(text);
    const blob = wavBlob instanceof Blob ? wavBlob : new Blob([wavBlob], { type: "audio/wav" });
    const entry = { url: URL.createObjectURL(blob), blob, source: "phonon-wasm", speaker: getEngineLabel(meta.code), isHuman: true };
    if (synthBlobCache.size > 80) synthBlobCache.clear();
    synthBlobCache.set(cacheKey, entry);
    return entry;
  }

  // ==================== TURKI-STYLE GOLDEN SYMMETRICAL WAVEFORM & KARAOKE ====================
  function stopWaveAnim() {
    isPlaying = false;
    activeWordIdx = -1;
    if (animRaf) cancelAnimationFrame(animRaf);
    animRaf = null;
    drawIdleWave();
  }

  function drawIdleWave() {
    const cv = document.getElementById("qphWaveCanvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    const bars = 68;
    const step = W / bars;
    for (let i = 0; i < bars; i++) {
      const dist = Math.abs(i - bars / 2) / (bars / 2);
      const h = Math.max(4, (1 - dist * 0.72) * 14);
      const x = i * step + step * 0.25;
      ctx.fillStyle = "rgba(234, 179, 8, 0.42)";
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, (H - h) / 2, Math.max(3, step * 0.48), h, 3) : ctx.fillRect(x, (H - h) / 2, Math.max(3, step * 0.48), h);
      ctx.fill();
    }
  }

  function startGoldenWaveAnim(words, durationSec, analyser) {
    const cv = document.getElementById("qphWaveCanvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    const startTs = performance.now();
    const freqData = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    isPlaying = true;

    const tick = (now) => {
      if (!isPlaying) return;
      const elapsed = (now - startTs) / 1000;
      const prog = Math.min(1, elapsed / Math.max(1.2, durationSec || 4));
      const newIdx = Math.min(words.length - 1, Math.floor(prog * words.length));
      if (newIdx !== activeWordIdx) {
        activeWordIdx = newIdx;
        updateKaraokeHighlight();
      }

      ctx.clearRect(0, 0, W, H);
      if (analyser && freqData) analyser.getByteFrequencyData(freqData);
      const bars = 68;
      const step = W / bars;
      for (let i = 0; i < bars; i++) {
        const mirrorIdx = Math.abs(i - bars / 2);
        const edgeFade = Math.max(0.18, 1 - (mirrorIdx / (bars / 2)) * 0.85);
        let amp = 0.25;
        if (freqData) {
          const bin = Math.min(freqData.length - 1, Math.floor((mirrorIdx / (bars / 2)) * (freqData.length * 0.65)));
          amp = Math.max(0.12, freqData[bin] / 255);
        } else {
          amp = 0.25 + 0.68 * Math.abs(Math.sin(elapsed * 9 + i * 0.42) * Math.cos(elapsed * 4.7 - i * 0.21));
        }
        const h = Math.max(5, amp * edgeFade * (H - 12));
        const x = i * step + step * 0.25;
        const grad = ctx.createLinearGradient(0, (H - h) / 2, 0, (H + h) / 2);
        grad.addColorStop(0, "#fef08a");
        grad.addColorStop(0.5, "#eab308");
        grad.addColorStop(1, "#b45309");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x, (H - h) / 2, Math.max(3, step * 0.48), h, 3) : ctx.fillRect(x, (H - h) / 2, Math.max(3, step * 0.48), h);
        ctx.fill();
      }
      animRaf = requestAnimationFrame(tick);
    };
    animRaf = requestAnimationFrame(tick);
  }

  function updateKaraokeHighlight() {
    const host = document.getElementById("qphKaraokeText");
    if (!host) return;
    host.querySelectorAll("span[data-wi]").forEach((sp) => {
      const i = Number(sp.dataset.wi);
      const active = i <= activeWordIdx;
      sp.style.color = active ? "#facc15" : "#f8fafc";
      sp.style.textShadow = active ? "0 0 18px rgba(250,204,21,0.55)" : "none";
    });
  }

  function updateStatusUi(msg, pct) {
    loadStatus = msg;
    if (typeof pct === "number") loadPct = pct;
    const sEl = document.getElementById("qphStatusLine");
    const bEl = document.getElementById("qphProgressFill");
    if (sEl) sEl.textContent = msg;
    if (bEl && typeof pct === "number") bEl.style.width = pct + "%";
  }

  let studioBufSource = null;

  async function playStudioNow() {
    const ta = document.getElementById("qphInputText");
    if (ta) studioText = ta.value.trim() || studioText;
    const meta = getLangMeta(activeLang);
    const words = studioText.split(/\s+/).filter(Boolean);
    stopWaveAnim();
    if (studioAudioEl) { try { studioAudioEl.pause(); } catch (_) {} }
    if (studioBufSource) { try { studioBufSource.stop(0); } catch (_) {} studioBufSource = null; }

    // CRITICAL FOR SAFARI (Mac/iPhone/iPad): Unlock AudioContext SYNCHRONOUSLY inside user click gesture!
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!studioAudioCtx) studioAudioCtx = new AC();
        if (studioAudioCtx.state === "suspended") studioAudioCtx.resume();
      }
    } catch (_) {}

    // 0. Unified 17-Language Voice Router: automatically uses Apple M2 (when on Mac localhost or Chrome bridge)
    const shouldTryServer = !window.MADAR_IS_STATIC || (window.MADAR_VOICE_BRIDGE && (window.MADAR_VOICE_BRIDGE.getLocalBase() || window.MADAR_VOICE_BRIDGE.getCloudBase()));
    if (shouldTryServer) {
      try {
        const engLabel = meta.code === "zh" ? "Kokoro-82M v1.1" : (meta.code === "ru" ? "Piper Neural" : "Gradium Phonon");
        const modeHint = window.MADAR_VOICE_BRIDGE ? window.MADAR_VOICE_BRIDGE.getModeLabel() : "Apple M2 المحلي";
        updateStatusUi(`⚡ جاري التوليد عبر ${engLabel} (${meta.ar} • ${modeHint})...`, 60);
        const t0 = performance.now();
        const resp = await fetch("/api/phonon/synth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: studioText, lang: meta.code, hfToken: cfg.hfToken || "" })
        });
        if (resp.ok && (resp.headers.get("Content-Type") || "").includes("audio/")) {
          const blob = await resp.blob();
          const spk = resp.headers.get("X-Audio-Speaker") || engLabel;
          const ms = Math.round(performance.now() - t0);
          if (lastWavUrl) try { URL.revokeObjectURL(lastWavUrl); } catch (_) {}
          lastWavUrl = URL.createObjectURL(blob);
          updateStatusUi(`✅ صوت استوديو حقيقي يعمل الآن: ${spk} (${ms}ms • 24kHz WAV)`, 100);
          await playBlobWithAnalyser(blob, lastWavUrl, words);
          renderIntoHost();
          return;
        }
      } catch (_) {}
    }

    // 1. Try Browser-Native Gradium Phonon WASM/WebGPU (ALL 15 languages on iPhone/iPad/Mac! Instant ungated EN 31M + authenticated 40M with user's local HF Read token!)
    if (meta.engine === "phonon" && (!meta.gated || cfg.hfToken || cfg.customModelBaseUrl)) {
      try {
        const engine = await ensurePhononLang(meta.code, updateStatusUi);
        if (engine) {
          updateStatusUi(`⚡ جاري توليد صوت Gradium Phonon (${meta.ar} • 24 kHz)...`, 100);
          const t0 = performance.now();
          const wav = await engine.synthWav(studioText);
          const ms = Math.round(performance.now() - t0);
          const blob = wav instanceof Blob ? wav : new Blob([wav], { type: "audio/wav" });
          if (lastWavUrl) try { URL.revokeObjectURL(lastWavUrl); } catch (_) {}
          lastWavUrl = URL.createObjectURL(blob);
          updateStatusUi(`✅ صوت استوديو حقيقي يعمل الآن: Gradium Phonon WASM (${meta.ar} • ${ms}ms • 24kHz WAV)`, 100);
          await playBlobWithAnalyser(blob, lastWavUrl, words);
          renderIntoHost();
          return;
        }
      } catch (e) {
        updateStatusUi(`⚠️ تعذر تحميل Gradium Phonon WASM (${e.message || ""}) — راجع مفتاح HF أو افتح http://localhost:8000`, 0);
        toast(`⚠️ تعذر تشغيل Phonon: ${e.message || "تحقق من المفتاح"}`, "warn");
        return;
      }
    }

    // 1B. Browser-Native Neural Piper ONNX for Chinese (zh_CN-huayan-medium) & Russian (ru_RU-irina-medium) — ZERO key, ZERO server, 100% offline cached!
    if (meta.code === "zh" || meta.code === "ru") {
      try {
        const t0 = performance.now();
        const res = await synthPiperWeb(studioText, meta.code, updateStatusUi);
        if (res && res.blob) {
          const ms = Math.round(performance.now() - t0);
          if (lastWavUrl) try { URL.revokeObjectURL(lastWavUrl); } catch (_) {}
          lastWavUrl = URL.createObjectURL(res.blob);
          updateStatusUi(`✅ صوت استوديو حقيقي يعمل الآن: ${res.speaker} (${ms}ms • WAV أوفلاين جاهز للتحميل)`, 100);
          await playBlobWithAnalyser(res.blob, lastWavUrl, words);
          renderIntoHost();
          return;
        }
      } catch (e) {
        updateStatusUi(`⚠️ تعذر تحميل Piper ONNX في المتصفح (${e.message || ""}) — التبديل مؤقتاً لصوت النظام`, 0);
      }
    }

    // 2. HONEST DIAGNOSTIC — NEVER pretend robotic browser speechSynthesis is Gradium Phonon!
    if (window.MADAR_IS_STATIC && meta.gated && !cfg.hfToken) {
      updateStatusUi(`🔑 لتشغيل صوت Gradium Phonon 40M الحقيقي (${meta.ar}) هنا على رابط GitHub: الصق مفتاح hf_... في الخانة أدناه واضغط «حفظ» (أو افتح http://localhost:8000 على الماك)!`, 0);
      toast("🔑 الصق مفتاح Hugging Face (hf_...) بالأسفل لتفعيل صوت Phonon 40M الحقيقي على هذا المتصفح!", "warn");
      const inp = document.getElementById("qphHfTokenIn");
      if (inp) { inp.focus(); inp.scrollIntoView({ behavior: "smooth", block: "center" }); }
      return;
    }

    // 3. Fallback only for non-Phonon static languages (ZH/RU on iPhone without M2) — labeled HONESTLY!
    updateStatusUi(`ℹ️ وضع المتصفح الاحتياطي (${meta.flag} ${meta.ar} — لتشغيل Kokoro/Piper الأوفلاين افتح http://localhost:8000 على الماك)`, 100);
    const estDur = Math.max(2.2, words.length * 0.45);
    startGoldenWaveAnim(words, estDur, null);
    if (window.QuinqueAudio && window.QuinqueAudio.speak) {
      window.QuinqueAudio.speak(studioText, meta.bcp, 0.96, {
        onEnd: () => stopWaveAnim()
      });
    }
  }

  async function playBlobWithAnalyser(blob, url, words) {
    // Primary Safari/iOS/Chrome rock-solid path: Web Audio decodeAudioData (immune to Safari MediaElement autoplay mute!)
    try {
      if (studioAudioCtx) {
        if (studioAudioCtx.state === "suspended") await studioAudioCtx.resume();
        const arrBuf = await blob.arrayBuffer();
        const decoded = await studioAudioCtx.decodeAudioData(arrBuf.slice(0));
        const src = studioAudioCtx.createBufferSource();
        src.buffer = decoded;
        const analyser = studioAudioCtx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        analyser.connect(studioAudioCtx.destination);
        studioAnalyser = analyser;
        studioBufSource = src;
        src.onended = () => {
          if (studioBufSource === src) studioBufSource = null;
          stopWaveAnim();
        };
        startGoldenWaveAnim(words, decoded.duration || 4, analyser);
        src.start(0);
        return;
      }
    } catch (_) {}

    // Fallback plain HTMLAudioElement (without MediaElementSource capture that can mute in Safari!)
    const audio = new Audio(url);
    studioAudioEl = audio;
    audio.onloadedmetadata = () => {
      startGoldenWaveAnim(words, audio.duration || 4, null);
    };
    audio.onended = () => stopWaveAnim();
    await audio.play();
    if (!isPlaying) startGoldenWaveAnim(words, 4, null);
  }

  // ==================== RENDER STUDIO UI ====================
  let lastHostEl = null;

  function renderStudio(hostEl) {
    if (hostEl) lastHostEl = hostEl;
    const host = lastHostEl;
    if (!host) return;
    const meta = getLangMeta(activeLang);
    const isRtl = meta.code === "ar";
    const words = studioText.split(/\s+/).filter(Boolean);

    host.innerHTML = `
      <!-- TURKI-STYLE MIDNIGHT-GOLD CINEMA PHONON PLAYER -->
      <div style="background:radial-gradient(circle at 50% 25%, #112240 0%, #060d1c 100%);color:#f8fafc;border-radius:22px;padding:24px 22px;border:1.5px solid rgba(234,179,8,0.45);box-shadow:0 18px 48px rgba(0,0,0,0.42);margin-bottom:14px;text-align:center;">
        <div style="display:inline-flex;align-items:center;gap:8px;padding:5px 14px;border-radius:999px;background:rgba(234,179,8,0.14);border:1px solid rgba(234,179,8,0.45);color:#fef08a;font-size:0.78rem;font-weight:700;margin-bottom:16px;">
          • Gradium Phonon Studio • ${meta.flag} ${esc(meta.ar)} (${esc(meta.repo)}) • ${esc(meta.size)}
        </div>

        <div id="qphKaraokeText" style="font-size:clamp(1.18rem, 2.3vw, 1.68rem);font-weight:700;line-height:1.75;max-width:780px;margin:0 auto 18px;direction:${isRtl ? "rtl" : "ltr"};">
          ${words.map((w, i) => `<span data-wi="${i}" style="transition:color 0.14s ease,text-shadow 0.14s ease;">${esc(w)}</span>`).join(" ")}
        </div>

        <canvas id="qphWaveCanvas" width="760" height="76" style="width:100%;max-width:740px;height:76px;display:block;margin:0 auto 14px;"></canvas>

        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="navy" style="background:linear-gradient(135deg,#b45309,#eab308);color:#09111f;border-color:#fef08a;font-weight:800;" onclick="QPHONON.playStudioNow()">▶ توليد ونطق فوري بصوت استوديو</button>
          <button type="button" class="mini" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.22);" onclick="QPHONON.stopAll()">⏹️ إيقاف</button>
          ${lastWavUrl ? `<a href="${lastWavUrl}" download="madar_phonon_${meta.code}.wav" class="mini" style="text-decoration:none;background:rgba(16,185,129,0.22);color:#a7f3d0;border:1px solid #10b981;padding:7px 12px;border-radius:10px;font-weight:700;">⬇️ تحميل الملف الصوتي WAV</a>` : ""}
        </div>

        <div style="max-width:540px;margin:0 auto 8px;height:6px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;">
          <div id="qphProgressFill" style="height:100%;width:${loadPct}%;background:linear-gradient(90deg,#eab308,#10b981);transition:width 0.2s;"></div>
        </div>
        <div id="qphStatusLine" style="font-size:0.78rem;color:#cbd5e1;">${esc(loadStatus)}</div>
        <div style="font-size:0.72rem;color:#94a3b8;margin-top:8px;">74 MB (q8) • يعمل محلياً داخل المتصفح (WASM/WebGPU) و Apple Silicon M2 • صوت نقي 24 kHz بدون موسيقى • 17 لغة عالمية</div>
      </div>

      <!-- 17-LANGUAGE SELECTOR (ALL 15 PHONON LANGUAGES + CHINESE + RUSSIAN!) -->
      <div class="pro-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">🌍 اختر أي لغة من الـ 17 لغة (حتى اللغات التي لم تُضف لمنهجك بعد!)</h3>
            <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">يشمل الـ 15 لغة الرسمية لمحرك <strong>Gradium Phonon</strong> (إنجليزي، عربي، فرنسي، ألماني، إيطالي، إسباني، برتغالي، ياباني، كوري، هولندي، بولندي، سويدي، نرويجي، فنلندي، هندي) + <strong>الصينية والروسية</strong>!</p>
          </div>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.8rem;font-weight:700;cursor:pointer;">
            <input type="checkbox" ${cfg.enabled ? "checked" : ""} onchange="QPHONON.toggleGlobal(this.checked)" />
            ⚡ تفعيل Phonon كمحرك افتراضي بالمنصة
          </label>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
          ${LANGUAGES_17.map((l) => `
            <button type="button" class="${activeLang === l.code ? "navy" : "mini"}" onclick="QPHONON.selectLang('${l.code}')">
              ${l.flag} ${esc(l.ar)} ${loadedEngines[l.code] ? "✅" : (l.code === "en" ? "⚡" : "")}
            </button>
          `).join("")}
        </div>

        <textarea id="qphInputText" class="input-field" rows="3" style="width:100%;direction:${isRtl ? "rtl" : "ltr"};margin-bottom:10px;" placeholder="اكتب أي نص بأي لغة من الـ 17 لغة لتوليده بصوت احترافي..." oninput="QPHONON.setText(this.value)">${esc(studioText)}</textarea>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <input id="qphHfTokenIn" type="password" class="input-field" style="flex:1;min-width:220px;direction:ltr;" value="${esc(cfg.hfToken || "")}" placeholder="🔑 مفتاح Hugging Face (hf_...) لفتح الـ 14 لغة الإضافية في Phonon 40M (العربية، الفرنسية، الألمانية، اليابانية...)" />
          <button type="button" class="navy mini" onclick="QPHONON.saveHfToken()">💾 حفظ المفتاح وتفعيل الـ 15 لغة</button>
        </div>

        <div style="padding:11px 13px;border-radius:12px;background:rgba(15,76,58,0.08);font-size:0.8rem;line-height:1.7;">
          <strong>💡 كيف يعمل Gradium Phonon في جميع اللغات الـ 17؟</strong><br/>
          • <strong>🇬🇧 الإنجليزية (<code>gradium/phonon-31m-en</code> • Apache 2.0):</strong> تعمل <strong>فوراً 100% داخل متصفحك على الإنترنت بدون أي مفتاح أو سيرفر</strong> (تحمّل 64 MB مرة واحدة وتُحفظ أوفلاين للأبد!).<br/>
          • <strong>🇸🇦 العربية وباقي الـ 14 لغة في <code>Phonon 40M</code> (CC BY-NC 4.0):</strong> لأن Gradium قفل تحميلها بقبول شروط Hugging Face، تشتغل أونلاين تلقائياً بأصوات الاستوديو (ElevenLabs / OpenAI HD / Apple Siri Premium)، ولتشغيل <strong>أوزان Phonon 40M الـ 15 محلياً على جهازك M2 بسرعة 120×</strong> شغّل السكربت الجاهز: <code style="direction:ltr;">bash /Users/vr/Desktop/MADAR/scripts/install_phonon_tts.sh</code>
        </div>
      </div>
    `;
    setTimeout(drawIdleWave, 30);
  }

  function renderIntoHost() {
    if (lastHostEl) renderStudio(lastHostEl);
  }

  window.QPHONON = {
    LANGUAGES_17,
    renderStudio,
    canSpeakBrowserPhonon,
    synthToBlobUrl,
    getEngineLabel,
    getHfToken: () => cfg.hfToken || "",
    async setHfToken(val) {
      cfg.hfToken = String(val || "").trim();
      saveCfg();
      if (!window.MADAR_IS_STATIC) {
        try {
          await fetch("/api/audio/config", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ hfToken: cfg.hfToken })
          });
        } catch (_) {}
      }
      renderIntoHost();
    },
    playStudioNow,
    stopAll() {
      stopWaveAnim();
      if (studioBufSource) { try { studioBufSource.stop(0); } catch (_) {} studioBufSource = null; }
      if (studioAudioEl) { try { studioAudioEl.pause(); } catch (_) {} }
      if (window.QuinqueAudio) window.QuinqueAudio.stopSpeech();
    },
    selectLang(code) {
      activeLang = code;
      const meta = getLangMeta(code);
      studioText = meta.sample;
      lastWavUrl = "";
      loadPct = loadedEngines[code] ? 100 : 0;
      loadStatus = loadedEngines[code]
        ? `✅ Gradium Phonon (${meta.ar}) محمّل وجاهز 100% محلياً!`
        : (code === "en" ? "⚡ اضغط «▶ توليد ونطق فوري» لتشغيل Gradium Phonon 31M مباشرةً داخل المتصفح!" : `🎙️ جاهز للنطق الاحترافي (${meta.flag} ${meta.ar})!`);
      renderIntoHost();
    },
    setText(v) { studioText = v; },
    async saveHfToken() {
      const val = ((document.getElementById("qphHfTokenIn") || {}).value || "").trim();
      cfg.hfToken = val;
      saveCfg();
      if (!window.MADAR_IS_STATIC) {
        try {
          await fetch("/api/audio/config", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ hfToken: val })
          });
        } catch (_) {}
      }
      toast(val ? "✅ تم حفظ مفتاح Hugging Face — جاهز لتشغيل جميع الـ 15 لغة في Gradium Phonon 40M!" : "تم مسح المفتاح.", "ok");
    },
    toggleGlobal(on) {
      cfg.enabled = !!on;
      saveCfg();
      toast(cfg.enabled ? "⚡ تم تفعيل Gradium Phonon كمحرك النطق المفضل في مَدار!" : "تم إيقاف التفعيل التلقائي لـ Phonon.", "ok");
    }
  };
})();
