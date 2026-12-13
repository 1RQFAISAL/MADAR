#!/usr/bin/env python3
"""MADAR Cloud Voice Studio — 17-Language Neural TTS (Gradium Phonon 15-lang + Kokoro-82M ZH + Piper RU)."""
import hashlib
import http.server
import json
import os
import socketserver
import threading
import urllib.parse
import wave
from pathlib import Path

import numpy as np
import ptts
import sherpa_onnx

PORT = int(os.environ.get("PORT", "7860"))
CACHE_DIR = Path("/tmp/madar_voice_cache")
CACHE_DIR.mkdir(parents=True, exist_ok=True)
MODELS_DIR = Path("/app/models")

PHONON_MODELS = {
    "en": "hf://gradium/phonon-31m-en",
    "ar": "hf://gradium/phonon-40m-ar",
    "fr": "hf://gradium/phonon-40m-fr",
    "de": "hf://gradium/phonon-40m-de",
    "it": "hf://gradium/phonon-40m-it",
    "es": "hf://gradium/phonon-40m-es",
    "pt": "hf://gradium/phonon-40m-pt",
    "ja": "hf://gradium/phonon-40m-ja",
    "ko": "hf://gradium/phonon-40m-ko",
    "nl": "hf://gradium/phonon-40m-nl",
    "pl": "hf://gradium/phonon-40m-pl",
    "sv": "hf://gradium/phonon-40m-sv",
    "no": "hf://gradium/phonon-40m-no",
    "fi": "hf://gradium/phonon-40m-fi",
    "hi": "hf://gradium/phonon-40m-hi",
}

_PHONON_LOCK = threading.Lock()
_PHONON_ENGINES = {}
_SHERPA_LOCK = threading.Lock()
_SHERPA_ENGINES = {}

ALLOWED_ORIGINS = {
    "https://1rqfaisal.github.io",
    "http://localhost:8000",
    "http://127.0.0.1:8000",
}


def write_pcm16_wav(samples, sample_rate: int, out_path: Path):
    arr = np.asarray(samples, dtype=np.float32)
    pcm = (np.clip(arr, -1.0, 1.0) * 32767.0).astype("<i2")
    tmp = out_path.with_suffix(".tmp.wav")
    with wave.open(str(tmp), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(int(sample_rate))
        wf.writeframes(pcm.tobytes())
    tmp.replace(out_path)


def get_sherpa(pfx: str):
    if pfx in _SHERPA_ENGINES:
        return _SHERPA_ENGINES[pfx]
    if pfx == "zh":
        mdir = MODELS_DIR / "kokoro-int8-multi-lang-v1_1"
        lex = ",".join(str(mdir / f) for f in ("lexicon-us-en.txt", "lexicon-zh.txt") if (mdir / f).exists())
        fsts = ",".join(str(mdir / f) for f in ("date-zh.fst", "number-zh.fst", "phone-zh.fst") if (mdir / f).exists())
        kw = dict(
            model=str(mdir / "model.int8.onnx"),
            voices=str(mdir / "voices.bin"),
            tokens=str(mdir / "tokens.txt"),
            data_dir=str(mdir / "espeak-ng-data"),
            lexicon=lex,
        )
        try:
            kcfg = sherpa_onnx.OfflineTtsKokoroModelConfig(dict_dir=str(mdir / "dict"), **kw)
        except TypeError:
            kcfg = sherpa_onnx.OfflineTtsKokoroModelConfig(**kw)
        cfg = sherpa_onnx.OfflineTtsConfig(
            model=sherpa_onnx.OfflineTtsModelConfig(kokoro=kcfg, num_threads=2, provider="cpu"),
            rule_fsts=fsts,
            max_num_sentences=1,
        )
        inst = sherpa_onnx.OfflineTts(cfg)
        _SHERPA_ENGINES["zh"] = inst
        return inst
    if pfx == "ru":
        mdir = MODELS_DIR / "vits-piper-ru_RU-irina-medium"
        vcfg = sherpa_onnx.OfflineTtsVitsModelConfig(
            model=str(mdir / "ru_RU-irina-medium.onnx"),
            tokens=str(mdir / "tokens.txt"),
            data_dir=str(mdir / "espeak-ng-data"),
        )
        cfg = sherpa_onnx.OfflineTtsConfig(
            model=sherpa_onnx.OfflineTtsModelConfig(vits=vcfg, num_threads=2, provider="cpu"),
            max_num_sentences=1,
        )
        inst = sherpa_onnx.OfflineTts(cfg)
        _SHERPA_ENGINES["ru"] = inst
        return inst
    return None


def synth_any(text: str, lang: str, gender: str = "female", speed: float = 1.0, hf_token: str = ""):
    pfx = (lang or "en").split("-")[0].lower()
    spd = max(0.6, min(1.5, float(speed or 1.0)))
    if pfx in ("zh", "ru"):
        sid = (95 if gender == "male" else 45) if pfx == "zh" else 0
        ck = hashlib.sha256(f"sh|{pfx}|{sid}|{spd:.2f}|{text}".encode("utf-8")).hexdigest()[:28]
        out = CACHE_DIR / f"sh_{ck}.wav"
        spk = "Kokoro-82M v1.1 (ZH Cloud)" if pfx == "zh" else "Piper Neural Irina (RU Cloud)"
        if out.exists() and out.stat().st_size > 100:
            return out, "sherpa-cloud", spk
        with _SHERPA_LOCK:
            inst = get_sherpa(pfx)
            audio = inst.generate(text, sid=sid, speed=spd)
            if not audio or not getattr(audio, "samples", None):
                raise RuntimeError("Sherpa generation returned empty samples")
            write_pcm16_wav(audio.samples, audio.sample_rate, out)
        return out, "sherpa-cloud", spk

    repo = PHONON_MODELS.get(pfx)
    if not repo:
        raise ValueError(f"Unsupported language: {pfx}")
    ck = hashlib.sha256(f"ph|{pfx}|{text}".encode("utf-8")).hexdigest()[:28]
    out = CACHE_DIR / f"ph_{ck}.wav"
    spk = f"Gradium Phonon ({pfx.upper()} 24kHz Cloud)"
    if out.exists() and out.stat().st_size > 100:
        return out, "phonon-cloud", spk
    with _PHONON_LOCK:
        if hf_token and not os.environ.get("HF_TOKEN"):
            os.environ["HF_TOKEN"] = hf_token
        inst = _PHONON_ENGINES.get(pfx)
        if inst is None:
            ref = ptts.DEFAULT_MODEL if pfx == "en" else repo
            inst = ptts.TTS(ref, lang=pfx, quant="q8_0", device="cpu")
            _PHONON_ENGINES[pfx] = inst
        tmp = out.with_suffix(".tmp.wav")
        inst.save(str(tmp), text)
        tmp.replace(out)
    return out, "phonon-cloud", spk


class VoiceHandler(http.server.BaseHTTPRequestHandler):
    def _cors_headers(self):
        origin = (self.headers.get("Origin") or "").strip().rstrip("/")
        if origin in ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
        else:
            self.send_header("Access-Control-Allow-Origin", "https://1rqfaisal.github.io")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Expose-Headers", "X-Audio-Source, X-Audio-Speaker")
        self.send_header("Vary", "Origin")

    def _send_json(self, code: int, obj: dict):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self._cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _send_wav(self, wav_path: Path, source: str, speaker: str):
        raw = wav_path.read_bytes()
        self.send_response(200)
        self._cors_headers()
        self.send_header("Content-Type", "audio/wav")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "public, max-age=86400")
        self.send_header("X-Audio-Source", source)
        self.send_header("X-Audio-Speaker", speaker)
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors_headers()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path in ("/", "/health", "/api/tts/status"):
            self._send_json(200, {
                "ok": True,
                "engine": "MADAR Cloud Voice Studio (17 Languages)",
                "phonon": True,
                "sherpa": True,
                "hfTokenSet": bool(os.environ.get("HF_TOKEN")),
                "languages": list(PHONON_MODELS.keys()) + ["zh", "ru"],
            })
            return
        if parsed.path == "/api/tts":
            params = urllib.parse.parse_qs(parsed.query)
            text = (params.get("text", [""])[0] or "").strip()
            lang = (params.get("lang", ["en"])[0] or "en").strip()
            gender = (params.get("gender", ["female"])[0] or "female").strip()
            try:
                rate = float(params.get("rate", ["1.0"])[0])
            except ValueError:
                rate = 1.0
            if not text or len(text) > 600:
                self._send_json(400, {"ok": False, "error": "Invalid text"})
                return
            try:
                wav, src, spk = synth_any(text, lang, gender, rate)
                self._send_wav(wav, src, spk)
            except Exception as exc:
                self._send_json(503, {"ok": False, "error": str(exc)})
            return
        self._send_json(404, {"ok": False, "error": "Not found"})

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/phonon/synth":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
            text = (payload.get("text") or "").strip()
            lang = (payload.get("lang") or "en").strip()
            gender = (payload.get("gender") or "female").strip()
            hf_tok = (payload.get("hfToken") or "").strip()
            if not text or len(text) > 1000:
                self._send_json(400, {"ok": False, "error": "Invalid text"})
                return
            wav, src, spk = synth_any(text, lang, gender, 1.0, hf_tok)
            self._send_wav(wav, src, spk)
        except Exception as exc:
            self._send_json(503, {"ok": False, "error": str(exc)})

    def log_message(self, fmt, *args):
        print(f"[MADAR-VOICE] {self.address_string()} - {fmt % args}", flush=True)


class ThreadedServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    print(f"🎙️ MADAR Cloud Voice Studio (17 Languages) starting on 0.0.0.0:{PORT}", flush=True)
    srv = ThreadedServer(("0.0.0.0", PORT), VoiceHandler)
    srv.serve_forever()
