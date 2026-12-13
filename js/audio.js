/* Quinque Linguae — Real-Human-First Audio Engine (Local Human + Lingua Libre + Tatoeba + Optional Neural Backup) */
(function () {
  "use strict";

  let cachedVoices = [];
  const warnedLangs = new Set();
  let activeRecognition = null;
  const sharedAudioEl = typeof Audio !== "undefined" ? new Audio() : null;
  let activeAudioEl = null;
  let ramAudioCtx = null;
  let activeBufferSource = null;
  const ramBuffers = new Map(); // key -> { buffer, source, speaker, isHuman }
  const inflightPreloads = new Set();
  let playQueue = [];
  let queueRunning = false;
  let queueToken = 0;
  let sourceListener = null;
  const audioBlobCache = new Map(); // key -> { url, source, speaker, isHuman }

  function ensureRamAudioCtx() {
    if (!ramAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ramAudioCtx = new AC();
    }
    if (ramAudioCtx && ramAudioCtx.state === "suspended") {
      try { ramAudioCtx.resume(); } catch (e) {}
    }
    return ramAudioCtx;
  }

  function ramKey(cleaned, langCode) {
    const pfx = (langCode || "de").split("-")[0].toLowerCase();
    const g = voiceConfig.neuralGender[pfx] === "male" ? "male" : "female";
    return `${langCode}|${g}|${voiceConfig.preferHuman ? 1 : 0}|${voiceConfig.humanOnly ? 1 : 0}|${cleaned}`;
  }

  let neuralServer = {
    available: false,
    checked: false,
    voices: null,
    humanSources: [],
    customCount: 0
  };

  const PRO_VOICE_KEY = "madar_pro_voice_v64";
  const savedProVoice = (() => {
    try { return JSON.parse(localStorage.getItem(PRO_VOICE_KEY) || "{}"); } catch (_) { return {}; }
  })();

  let voiceConfig = {
    preferredVoices: {},
    neuralGender: { en: "male", de: "female", zh: "female", ru: "female", fr: "female", it: "female" },
    preferHuman: true,
    humanOnly: false,
    openaiApiKey: savedProVoice.openaiApiKey || "",
    openaiVoice: savedProVoice.openaiVoice || "nova",
    elevenLabsKey: savedProVoice.elevenLabsKey || "",
    elevenLabsVoiceId: savedProVoice.elevenLabsVoiceId || "pNInz6obpgDQGcFmaJgB" // Adam (Studio Executive Multilingual v2)
  };

  const NOVELTY_BLOCKLIST = [
    "eddy", "flo", "grandma", "grandpa", "reed", "rocko", "sandy", "shelley",
    "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos",
    "good news", "jester", "organ", "superstar", "trinoids", "whisper",
    "wobble", "zarvox", "espeak", "eloquence"
  ];

  const PREFERRED_HUMAN_NAMES = {
    en: ["zoe", "jamie", "serena", "daniel", "ava", "samantha", "stephanie", "karen", "arthur", "martha", "google uk", "google us"],
    ar: ["majed", "laila", "maged", "tarik", "hamed", "zariyah"],
    de: ["anna", "petra", "markus", "viktor", "helena", "katja", "conrad", "amala"],
    zh: ["tingting", "ting-ting", "xiaoxiao", "yunxi", "meijia", "sinji", "lili"],
    ru: ["milena", "svetlana", "dmitry", "yuri", "katya", "dariya"],
    fr: ["thomas", "denise", "henri", "amélie", "amelie", "audrey", "aurélie", "marie"],
    it: ["alice", "elsa", "diego", "federica", "luca", "paola", "isabella"]
  };

  function refreshVoices() {
    if ("speechSynthesis" in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  async function detectNeuralServer() {
    if (typeof location === "undefined" || !location.protocol.startsWith("http")) {
      neuralServer.checked = true;
      neuralServer.available = false;
      return false;
    }
    try {
      const res = await fetch("/api/tts/status", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok) {
          neuralServer.available = true;
          neuralServer.voices = json.voices || null;
          neuralServer.humanSources = json.humanSources || [];
          neuralServer.customCount = json.customCount || 0;
          neuralServer.checked = true;
          return true;
        }
      }
    } catch (e) {}
    neuralServer.available = false;
    neuralServer.checked = true;
    return false;
  }

  detectNeuralServer();

  const playStateListeners = new Set();
  let lastSpokenJob = null;

  function onSourceChange(fn) {
    sourceListener = typeof fn === "function" ? fn : null;
  }

  function onPlayStateChange(fn) {
    if (typeof fn === "function") playStateListeners.add(fn);
  }

  function emitPlayState(playing, meta) {
    playStateListeners.forEach((fn) => {
      try { fn(Boolean(playing), meta || {}); } catch (_) {}
    });
  }

  function emitSource(info) {
    if (sourceListener) {
      try { sourceListener(info); } catch (e) {}
    }
  }

  function clearAudioCache() {
    for (const entry of audioBlobCache.values()) {
      try { URL.revokeObjectURL(entry.url); } catch (e) {}
    }
    audioBlobCache.clear();
    ramBuffers.clear();
    inflightPreloads.clear();
  }

  function setConfig(cfg) {
    if (!cfg || typeof cfg !== "object") return;
    if (cfg.preferredVoices && typeof cfg.preferredVoices === "object") {
      voiceConfig.preferredVoices = Object.assign({}, cfg.preferredVoices);
    }
    if (cfg.neuralGender && typeof cfg.neuralGender === "object") {
      voiceConfig.neuralGender = Object.assign({}, voiceConfig.neuralGender, cfg.neuralGender);
    }
    if (typeof cfg.preferHuman === "boolean") voiceConfig.preferHuman = cfg.preferHuman;
    if (typeof cfg.humanOnly === "boolean") voiceConfig.humanOnly = cfg.humanOnly;
    if (typeof cfg.openaiApiKey === "string") voiceConfig.openaiApiKey = cfg.openaiApiKey.trim();
    if (typeof cfg.openaiVoice === "string" && cfg.openaiVoice) voiceConfig.openaiVoice = cfg.openaiVoice;
  }

  function cleanTextForSpeech(text, explicitSpeak) {
    if (explicitSpeak) return explicitSpeak;
    return String(text || "")
      .replace(/\.{2,}|…/g, "")
      .replace(/\s*\/\s*/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function scoreVoice(voice, langCode) {
    const vLang = (voice.lang || "").toLowerCase().replace("_", "-");
    const target = langCode.toLowerCase();
    const prefix = target.split("-")[0];
    const name = (voice.name || "").toLowerCase();
    if (vLang !== target && !vLang.startsWith(prefix + "-") && vLang !== prefix) return -9999;

    let score = vLang === target ? 30 : 10;
    for (const bad of NOVELTY_BLOCKLIST) if (name.includes(bad)) score -= 1000;
    if (name.includes("compact")) score -= 60;
    if (name.includes("natural") || name.includes("neural") || name.includes("online")) score += 140;
    if (name.includes("premium") || name.includes("siri")) score += 130;
    if (name.includes("enhanced")) score += 115;
    if (name.includes("google")) score += 95;
    if (name.includes("microsoft")) score += 50;
    const humanList = PREFERRED_HUMAN_NAMES[prefix] || [];
    if (humanList.some((h) => name.includes(h))) score += 45;
    if (voice.localService === false) score += 20;
    return score;
  }

  function getVoicesForLang(langCode) {
    if (!cachedVoices.length) refreshVoices();
    const prefix = langCode.split("-")[0].toLowerCase();
    return cachedVoices
      .filter((v) => {
        const vl = (v.lang || "").toLowerCase().replace("_", "-");
        return vl === langCode.toLowerCase() || vl.startsWith(prefix + "-") || vl === prefix;
      })
      .map((v) => ({ voice: v, score: scoreVoice(v, langCode) }))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.voice);
  }

  function findBestVoice(langCode) {
    if (!cachedVoices.length) refreshVoices();
    if (!cachedVoices.length) return null;
    const prefix = langCode.split("-")[0].toLowerCase();
    const prefUri = voiceConfig.preferredVoices[prefix];
    if (prefUri) {
      const match = cachedVoices.find((v) => v.voiceURI === prefUri || v.name === prefUri);
      if (match) return match;
    }
    const ranked = getVoicesForLang(langCode);
    return ranked.length ? ranked[0] : null;
  }

  function getNeuralServerInfo() {
    return Object.assign({}, neuralServer);
  }

  function getSelectedVoiceInfo(langCode) {
    const prefix = (langCode || "de").split("-")[0].toLowerCase();
    if (window.QPHONON && window.QPHONON.canSpeakBrowserPhonon && window.QPHONON.canSpeakBrowserPhonon(langCode)) {
      const lbl = window.QPHONON.getEngineLabel ? window.QPHONON.getEngineLabel(langCode) : "Gradium Phonon 24kHz";
      return { name: lbl, quality: "human" };
    }
    if (neuralServer.available) {
      if (window.QPHONON && window.QPHONON.getEngineLabel) {
        return { name: window.QPHONON.getEngineLabel(langCode), quality: "human" };
      }
      if (voiceConfig.humanOnly) {
        return { name: "Real Human Only (Local/Tatoeba/LinguaLibre)", quality: "human" };
      }
      if (voiceConfig.preferHuman) {
        return { name: "Real Human First + Neural Backup", quality: "human" };
      }
    }
    if (voiceConfig.openaiApiKey) {
      return { name: `OpenAI Studio (${voiceConfig.openaiVoice})`, quality: "studio" };
    }
    if (neuralServer.available && neuralServer.voices && neuralServer.voices[prefix]) {
      const g = voiceConfig.neuralGender[prefix] === "male" ? "male" : "female";
      const label = g === "male" ? neuralServer.voices[prefix].label_m : neuralServer.voices[prefix].label_f;
      return { name: `${label} • Neural HD`, quality: "studio" };
    }
    const v = findBestVoice(langCode);
    if (!v) return { name: "Browser Default", quality: "basic" };
    const s = scoreVoice(v, langCode);
    const quality = s >= 120 ? "neural" : s >= 60 ? "good" : "basic";
    return { name: v.name, lang: v.lang, voiceURI: v.voiceURI, quality };
  }

  function stopSpeech() {
    queueToken++;
    playQueue = [];
    queueRunning = false;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (activeBufferSource) {
      try { activeBufferSource.stop(0); } catch (e) {}
      activeBufferSource = null;
    }
    if (activeAudioEl) {
      try { activeAudioEl.pause(); activeAudioEl.currentTime = 0; } catch (e) {}
      activeAudioEl = null;
    }
    emitPlayState(false, { reason: "stopped" });
  }

  async function preloadOne(text, langCode) {
    if (!neuralServer.available) return;
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return;
    const key = ramKey(cleaned, langCode);
    if (ramBuffers.has(key) || inflightPreloads.has(key)) return;
    inflightPreloads.add(key);
    try {
      const qs = buildServerParams(cleaned, langCode, 1.0);
      const res = await fetch(`/api/tts?${qs.toString()}`);
      if (!res.ok) return;
      const source = res.headers.get("X-Audio-Source") || "neural-backup";
      const rawSpeaker = res.headers.get("X-Audio-Speaker") || "Native Speaker";
      let speaker = rawSpeaker;
      try { speaker = decodeURIComponent(rawSpeaker); } catch (e) {}
      const arr = await res.arrayBuffer();
      const ctx = ensureRamAudioCtx();
      if (!ctx) return;
      const decoded = await ctx.decodeAudioData(arr.slice(0));
      if (ramBuffers.size > 160) {
        const firstKey = ramBuffers.keys().next().value;
        ramBuffers.delete(firstKey);
      }
      ramBuffers.set(key, { buffer: decoded, source, speaker, isHuman: source.startsWith("human-") });
    } catch (e) {
      // Ignore preload errors silently
    } finally {
      inflightPreloads.delete(key);
    }
  }

  async function preloadBatch(items) {
    if (!neuralServer.available || !Array.isArray(items) || !items.length) return;
    const slice = items.slice(0, 28).map((it) => ({
      text: cleanTextForSpeech(it.text, it.speak),
      lang: it.lang || "de-DE",
      gender: voiceConfig.neuralGender[(it.lang || "de").split("-")[0].toLowerCase()] || "female"
    })).filter((it) => it.text);
    if (!slice.length) return;

    // 1. Warm server disk cache in parallel
    try {
      await fetch("/api/tts/preload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: slice,
          prefer_human: voiceConfig.preferHuman,
          human_only: voiceConfig.humanOnly
        })
      });
    } catch (e) {}

    // 2. Pre-decode into Web Audio RAM buffers in small concurrent waves (4 at a time)
    for (let i = 0; i < slice.length; i += 4) {
      await Promise.all(slice.slice(i, i + 4).map((it) => preloadOne(it.text, it.lang)));
    }
  }

  function playFromRamBuffer(entry, rate, token) {
    return new Promise(async (resolve) => {
      if (token !== queueToken) return resolve();
      const ctx = ensureRamAudioCtx();
      if (!ctx) return resolve();
      if (ctx.state === "suspended") {
        try { await ctx.resume(); } catch (_) {}
      }
      if (token !== queueToken) return resolve();
      emitSource({ source: entry.source, speaker: entry.speaker, isHuman: entry.isHuman });
      const src = ctx.createBufferSource();
      src.buffer = entry.buffer;
      if (rate && Math.abs(rate - 1.0) > 0.01) {
        src.playbackRate.value = Math.max(0.1, Math.min(2.0, rate));
      }
      src.connect(ctx.destination);
      activeBufferSource = src;
      src.onended = () => {
        if (activeBufferSource === src) activeBufferSource = null;
        resolve();
      };
      src.start(0); // TRUE 0.0ms instantaneous hardware start!
    });
  }

  async function playAudioEntry(entry, rate, token) {
    if (token !== queueToken) return;
    emitSource({ source: entry.source, speaker: entry.speaker, isHuman: entry.isHuman });
    // Safari/iOS/Mac rock-solid path: decode via ALREADY-UNLOCKED ramAudioCtx (immune to Safari NotAllowedError after async WASM/fetch!)
    try {
      const ctx = ensureRamAudioCtx();
      if (ctx) {
        if (ctx.state === "suspended") await ctx.resume();
        let arrBuf = null;
        if (entry.blob && entry.blob.arrayBuffer) {
          arrBuf = await entry.blob.arrayBuffer();
        } else if (entry.url) {
          const r = await fetch(entry.url);
          if (r.ok) arrBuf = await r.arrayBuffer();
        }
        if (arrBuf && token === queueToken) {
          const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
          await playFromRamBuffer({ buffer: decoded, source: entry.source, speaker: entry.speaker, isHuman: entry.isHuman }, rate, token);
          return;
        }
      }
    } catch (_) {}

    return new Promise((resolve, reject) => {
      if (token !== queueToken) return resolve();
      const audio = new Audio(entry.url);
      if (rate && Math.abs(rate - 1.0) > 0.01) {
        const clamped = Math.max(0.1, Math.min(2.0, rate));
        try { audio.playbackRate = clamped; } catch (_) { audio.playbackRate = Math.max(0.5, Math.min(2.0, clamped)); }
        if ("preservesPitch" in audio) audio.preservesPitch = true;
      }
      activeAudioEl = audio;
      audio.onended = () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        resolve();
      };
      audio.onerror = () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        reject(new Error("Audio playback error"));
      };
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(reject);
    });
  }

  async function fetchServerAudio(cleaned, langCode, rate) {
    const prefix = (langCode || "de").split("-")[0].toLowerCase();
    const gender = voiceConfig.neuralGender[prefix] === "male" ? "male" : "female";
    const key = `srv|${langCode}|${gender}|${voiceConfig.preferHuman ? 1 : 0}|${voiceConfig.humanOnly ? 1 : 0}|${rate}|${cleaned}`;
    if (audioBlobCache.has(key)) return audioBlobCache.get(key);

    const qs = new URLSearchParams({
      text: cleaned,
      lang: langCode,
      gender,
      rate: String(rate),
      prefer_human: voiceConfig.preferHuman ? "1" : "0",
      human_only: voiceConfig.humanOnly ? "1" : "0"
    });
    const res = await fetch(`/api/tts?${qs.toString()}`);
    if (res.status === 404) {
      const err = new Error("no_human_recording");
      err.code = "no_human_recording";
      throw err;
    }
    if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);

    const source = res.headers.get("X-Audio-Source") || "neural-backup";
    const rawSpeaker = res.headers.get("X-Audio-Speaker") || "Native Speaker";
    let speaker = rawSpeaker;
    try { speaker = decodeURIComponent(rawSpeaker); } catch (e) {}
    const isHuman = source.startsWith("human-");

    const blob = await res.blob();
    const entry = { url: URL.createObjectURL(blob), blob, source, speaker, isHuman };
    audioBlobCache.set(key, entry);
    return entry;
  }

  async function fetchElevenLabsAudio(cleaned) {
    const vid = voiceConfig.elevenLabsVoiceId || "pNInz6obpgDQGcFmaJgB";
    const key = `11l|${vid}|${cleaned}`;
    if (audioBlobCache.has(key)) return audioBlobCache.get(key);
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(vid)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "audio/mpeg",
        "xi-api-key": voiceConfig.elevenLabsKey
      },
      body: JSON.stringify({
        text: cleaned,
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.52, similarity_boost: 0.78, style: 0.18, use_speaker_boost: true }
      })
    });
    if (!res.ok) throw new Error(`ElevenLabs HTTP ${res.status}`);
    const blob = await res.blob();
    const entry = { url: URL.createObjectURL(blob), source: "elevenlabs-studio", speaker: "ElevenLabs Studio HD", isHuman: true };
    audioBlobCache.set(key, entry);
    return entry;
  }

  async function fetchOpenAiAudio(cleaned, rate) {
    const key = `oai|${voiceConfig.openaiVoice}|${rate}|${cleaned}`;
    if (audioBlobCache.has(key)) return audioBlobCache.get(key);
    const res = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${voiceConfig.openaiApiKey}`
      },
      body: JSON.stringify({
        model: "tts-1-hd",
        voice: voiceConfig.openaiVoice || "nova",
        input: cleaned,
        speed: Math.max(0.5, Math.min(1.5, rate))
      })
    });
    if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}`);
    const blob = await res.blob();
    const entry = { url: URL.createObjectURL(blob), source: "openai-tts-hd", speaker: `OpenAI HD (${voiceConfig.openaiVoice})`, isHuman: true };
    audioBlobCache.set(key, entry);
    return entry;
  }

  function speakBrowserPromise(cleaned, langCode, rate, options, token) {
    return new Promise((resolve) => {
      if (token !== queueToken) return resolve();
      const { langLabel = "", onWarning = null } = options;
      if (!("speechSynthesis" in window)) {
        if (onWarning) onWarning("unsupported");
        return resolve();
      }
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = langCode;
      utter.rate = rate;
      const voice = findBestVoice(langCode);
      if (voice) {
        utter.voice = voice;
        emitSource({ source: "browser", speaker: voice.name, isHuman: false });
      } else if (cachedVoices.length > 0 && langLabel && !warnedLangs.has(langCode)) {
        warnedLangs.add(langCode);
        if (onWarning) onWarning("fallback", langLabel);
      }
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    });
  }

  function buildServerParams(cleaned, langCode, rate) {
    const prefix = (langCode || "de").split("-")[0].toLowerCase();
    const gender = voiceConfig.neuralGender[prefix] === "male" ? "male" : "female";
    return new URLSearchParams({
      text: cleaned,
      lang: langCode,
      gender,
      rate: String(rate),
      prefer_human: voiceConfig.preferHuman ? "1" : "0",
      human_only: voiceConfig.humanOnly ? "1" : "0"
    });
  }

  // Safari-safe direct <audio src="/api/tts?..."> playback invoked synchronously inside user gesture
  function playDirectServerAudio(cleaned, langCode, rate, token, options) {
    return new Promise((resolve, reject) => {
      if (token !== queueToken || !sharedAudioEl) return resolve();
      const qs = buildServerParams(cleaned, langCode, rate);
      const audioUrl = `/api/tts?${qs.toString()}`;
      const infoUrl = `/api/tts/info?${qs.toString()}`;

      const audio = sharedAudioEl;
      activeAudioEl = audio;
      audio.onended = null;
      audio.onerror = null;
      try { audio.pause(); } catch (e) {}

      audio.src = audioUrl;
      if (rate && Math.abs(rate - 1.0) > 0.01) {
        const clamped = Math.max(0.1, Math.min(2.0, rate));
        try { audio.playbackRate = clamped; } catch (_) { audio.playbackRate = Math.max(0.5, Math.min(2.0, clamped)); }
        if ("preservesPitch" in audio) audio.preservesPitch = true;
      } else {
        audio.playbackRate = 1.0;
      }

      audio.onended = () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        resolve();
      };
      audio.onerror = async () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        try {
          const r = await fetch(infoUrl);
          if (r.status === 404) {
            const err = new Error("no_human_recording");
            err.code = "no_human_recording";
            return reject(err);
          }
        } catch (e) {}
        reject(new Error("Audio playback error"));
      };

      // Call play() SYNCHRONOUSLY so Safari honors the user click gesture!
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch((err) => {
          // Ignore AbortError caused by clicking another word quickly
          if (err && err.name === "AbortError") resolve();
          else reject(err);
        });
      }

      // Fetch real speaker metadata in parallel for the live badge
      fetch(infoUrl)
        .then((r) => (r.ok ? r.json() : null))
        .then((info) => {
          if (info && info.ok && token === queueToken) {
            emitSource({ source: info.source, speaker: info.speaker, isHuman: Boolean(info.isHuman) });
          }
        })
        .catch(() => {});
    });
  }

  async function drainQueue(token) {
    if (queueRunning) return;
    queueRunning = true;
    while (playQueue.length > 0 && token === queueToken) {
      const job = playQueue.shift();
      try {
        if (window.QPHONON && window.QPHONON.canSpeakBrowserPhonon && window.QPHONON.canSpeakBrowserPhonon(job.langCode)) {
          const entry = await window.QPHONON.synthToBlobUrl(job.cleaned, job.langCode);
          if (entry) {
            await playAudioEntry(entry, job.rate, token);
          } else {
            await speakBrowserPromise(job.cleaned, job.langCode, job.rate, job.options, token);
          }
        } else if (voiceConfig.elevenLabsKey) {
          const entry = await fetchElevenLabsAudio(job.cleaned);
          await playAudioEntry(entry, job.rate, token);
        } else if (voiceConfig.openaiApiKey) {
          const entry = await fetchOpenAiAudio(job.cleaned, job.rate);
          await playAudioEntry(entry, job.rate, token);
        } else if (neuralServer.available) {
          const cachedRam = ramBuffers.get(ramKey(job.cleaned, job.langCode));
          if (cachedRam) {
            await playFromRamBuffer(cachedRam, job.rate, token);
          } else if (window.MADAR_IS_STATIC) {
            // On GitHub Pages, ALWAYS use fetchServerAudio (routes via window.fetch CORS bridge; <audio src="/api/tts"> would 404!)
            const entry = await fetchServerAudio(job.cleaned, job.langCode, job.rate);
            await playAudioEntry(entry, job.rate, token);
          } else {
            // Play immediately AND decode into RAM in background for 0.0ms next click!
            preloadOne(job.cleaned, job.langCode);
            await playDirectServerAudio(job.cleaned, job.langCode, job.rate, token, job.options);
          }
        } else {
          await speakBrowserPromise(job.cleaned, job.langCode, job.rate, job.options, token);
        }
      } catch (err) {
        if (err && err.code === "no_human_recording") {
          if (job.options && job.options.onWarning) job.options.onWarning("no_human", job.cleaned);
        } else if (token === queueToken && !voiceConfig.humanOnly) {
          await speakBrowserPromise(job.cleaned, job.langCode, job.rate, job.options, token);
        }
      }
      if (job.options && job.options.onEnd && token === queueToken) {
        job.options.onEnd();
      }
    }
    if (token === queueToken) {
      queueRunning = false;
      emitPlayState(false, { reason: "ended" });
    }
  }

  function speak(text, langCode, rate = 1.0, options = {}) {
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return;
    ensureRamAudioCtx(); // unlock Web Audio context synchronously inside user click!
    const cancelPrevious = options.cancelPrevious !== false;
    if (cancelPrevious) stopSpeech();
    lastSpokenJob = { text: cleaned, langCode, rate, options: Object.assign({}, options, { onEnd: undefined }) };
    const token = queueToken;
    playQueue.push({ cleaned, langCode, rate, options });
    emitPlayState(true, { text: cleaned, langCode, rate });
    drainQueue(token);
  }

  function isPlaying() {
    return Boolean(
      queueRunning ||
      activeBufferSource ||
      (activeAudioEl && !activeAudioEl.paused) ||
      ("speechSynthesis" in window && window.speechSynthesis.speaking)
    );
  }

  function replayLast(overrideRate) {
    if (!lastSpokenJob) return false;
    const r = typeof overrideRate === "number" ? overrideRate : lastSpokenJob.rate;
    speak(lastSpokenJob.text, lastSpokenJob.langCode, r, lastSpokenJob.options || {});
    return true;
  }

  function playChime(type = "complete") {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = type === "correct" ? [587.33, 880] : type === "wrong" ? [311.13, 261.63] : [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.1;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.11, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.5);
      });
    } catch (err) {}
  }

  function normalizeCompare(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ß/g, "ss")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function similarityScore(expected, actual) {
    const a = normalizeCompare(expected);
    const b = normalizeCompare(actual);
    if (!a && !b) return 100;
    if (!a || !b) return 0;
    const dist = levenshtein(a, b);
    const maxLen = Math.max(a.length, b.length);
    return Math.max(0, Math.round(((maxLen - dist) / maxLen) * 100));
  }

  function supportsRecognition() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function stopRecognition() {
    if (activeRecognition) {
      try { activeRecognition.stop(); } catch (e) {}
      activeRecognition = null;
    }
  }

  function startPronunciationCheck(langCode, expectedText, callbacks = {}) {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) {
      if (callbacks.onError) callbacks.onError("unsupported");
      return;
    }
    stopRecognition();
    stopSpeech();

    const rec = new Rec();
    rec.lang = langCode;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    activeRecognition = rec;

    if (callbacks.onStart) callbacks.onStart();

    rec.onresult = (event) => {
      const results = event.results && event.results[0];
      if (!results || !results.length) return;
      let bestTranscript = results[0].transcript || "";
      let bestScore = similarityScore(expectedText, bestTranscript);
      for (let i = 1; i < results.length; i++) {
        const alt = results[i].transcript || "";
        const s = similarityScore(expectedText, alt);
        if (s > bestScore) {
          bestScore = s;
          bestTranscript = alt;
        }
      }
      if (callbacks.onResult) callbacks.onResult(bestTranscript, bestScore);
    };

    rec.onerror = (event) => {
      if (callbacks.onError) callbacks.onError(event.error || "error");
    };

    rec.onend = () => {
      activeRecognition = null;
      if (callbacks.onEnd) callbacks.onEnd();
    };

    try {
      rec.start();
    } catch (err) {
      activeRecognition = null;
      if (callbacks.onError) callbacks.onError("start_failed");
    }
  }

  function saveProVoiceFromModal() {
    const kEl = document.getElementById("elevenLabsKeyIn");
    const vEl = document.getElementById("elevenLabsVoiceSel");
    const oEl = document.getElementById("openaiTtsKey");
    const ovEl = document.getElementById("openaiTtsVoice");
    if (kEl) voiceConfig.elevenLabsKey = (kEl.value || "").trim();
    if (vEl && vEl.value) voiceConfig.elevenLabsVoiceId = vEl.value;
    if (oEl && oEl.value.trim()) voiceConfig.openaiApiKey = oEl.value.trim();
    if (ovEl && ovEl.value) voiceConfig.openaiVoice = ovEl.value;
    clearAudioCache();
    try {
      localStorage.setItem(PRO_VOICE_KEY, JSON.stringify({
        elevenLabsKey: voiceConfig.elevenLabsKey,
        elevenLabsVoiceId: voiceConfig.elevenLabsVoiceId,
        openaiApiKey: voiceConfig.openaiApiKey,
        openaiVoice: voiceConfig.openaiVoice
      }));
    } catch (_) {}
    if (typeof window.showToast === "function") {
      window.showToast(
        voiceConfig.elevenLabsKey
          ? "🎙️ تم تفعيل أصوات استوديو ElevenLabs Ultra-Realistic بنجاح للغات الست!"
          : "🎙️ تم حفظ إعدادات الأصوات الاحترافية!",
        "ok"
      );
    }
  }

  if (typeof document !== "undefined") {
    const unlockOnce = () => { ensureRamAudioCtx(); };
    document.addEventListener("pointerdown", unlockOnce, { passive: true });
    document.addEventListener("DOMContentLoaded", () => {
      const kEl = document.getElementById("elevenLabsKeyIn");
      const vEl = document.getElementById("elevenLabsVoiceSel");
      if (kEl && voiceConfig.elevenLabsKey) kEl.value = voiceConfig.elevenLabsKey;
      if (vEl && voiceConfig.elevenLabsVoiceId) vEl.value = voiceConfig.elevenLabsVoiceId;
    });
  }

  window.QuinqueAudio = {
    detectNeuralServer,
    getNeuralServerInfo,
    onSourceChange,
    onPlayStateChange,
    isPlaying,
    replayLast,
    getLastSpoken() { return lastSpokenJob; },
    clearAudioCache,
    preloadOne,
    preloadBatch,
    setConfig,
    saveProVoiceFromModal,
    refreshVoices,
    getVoicesForLang,
    findBestVoice,
    getSelectedVoiceInfo,
    cleanTextForSpeech,
    speak,
    stopSpeech,
    playChime,
    normalizeCompare,
    similarityScore,
    supportsRecognition,
    stopRecognition,
    startPronunciationCheck
  };
})();
