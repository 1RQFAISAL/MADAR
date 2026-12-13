#!/usr/bin/env python3
"""
Quinque Linguae — Real-Human-First Local Audio & Platform Server
Audio Priority:
  1. Local Custom Human Recordings (audio/human/)
  2. Wikimedia Commons / Lingua Libre Real Native Recordings (CC BY-SA, WAV/MP3)
  3. Tatoeba Real Native Human Recordings (CC BY, MP3)
  4. Edge Neural HD Backup (optional; can be disabled in Human-Only Mode)
"""
import asyncio
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import html as html_lib
import http.server
import json
import os
import re
import shutil
import socket
import socketserver
import subprocess
import tempfile
import time
import urllib.parse
import urllib.request
from pathlib import Path

import edge_tts
import madar_mobile_api
import madar_os_api
import threading

PORT = int(os.environ.get("PORT", "8000"))
BASE_DIR = Path(__file__).resolve().parent
CACHE_DIR = BASE_DIR / ".audio_cache"
HUMAN_CACHE_DIR = CACHE_DIR / "human"
DICT_CACHE_DIR = CACHE_DIR / "dict"
SONG_CACHE_DIR = CACHE_DIR / "songs"
NOVEL_CACHE_DIR = CACHE_DIR / "novels"
UNI_BOOKS_DIR = CACHE_DIR / "uni_books"
HUMAN_LOCAL_DIR = BASE_DIR / "audio" / "human"
HUMAN_MANIFEST_PATH = HUMAN_LOCAL_DIR / "manifest.json"
MISS_CACHE_PATH = CACHE_DIR / "human_misses.json"
SERVER_CONFIG_PATH = CACHE_DIR / "server_config.json"
SYNC_STATE_PATH = CACHE_DIR / "madar_sync_state.json"

for d in [CACHE_DIR, HUMAN_CACHE_DIR, DICT_CACHE_DIR, SONG_CACHE_DIR, NOVEL_CACHE_DIR, UNI_BOOKS_DIR, HUMAN_LOCAL_DIR]:
    d.mkdir(parents=True, exist_ok=True)
for lang_dir in ["de", "zh", "ru", "fr", "it"]:
    (HUMAN_LOCAL_DIR / lang_dir).mkdir(parents=True, exist_ok=True)

USER_AGENT = "QuinqueLinguae/3.0 (https://localhost; educational-polyglot-app)"

NEURAL_VOICES = {
    "de": {"female": "de-DE-KatjaNeural", "male": "de-DE-ConradNeural", "label_f": "Katja (DE)", "label_m": "Conrad (DE)"},
    "zh": {"female": "zh-CN-XiaoxiaoNeural", "male": "zh-CN-YunxiNeural", "label_f": "Xiaoxiao (ZH)", "label_m": "Yunxi (ZH)"},
    "ru": {"female": "ru-RU-SvetlanaNeural", "male": "ru-RU-DmitryNeural", "label_f": "Svetlana (RU)", "label_m": "Dmitry (RU)"},
    "fr": {"female": "fr-FR-DeniseNeural", "male": "fr-FR-HenriNeural", "label_f": "Denise (FR)", "label_m": "Henri (FR)"},
    "it": {"female": "it-IT-ElsaNeural", "male": "it-IT-DiegoNeural", "label_f": "Elsa (IT)", "label_m": "Diego (IT)"},
    "en": {"female": "en-GB-SoniaNeural", "male": "en-GB-RyanNeural", "label_f": "Sonia (UK)", "label_m": "Ryan (UK)"},
}

DIALECT_VOICES = {
    "de-AT": "de-AT-IngridNeural",
    "de-CH": "de-CH-LeniNeural",
    "fr-CA": "fr-CA-SylvieNeural",
    "fr-BE": "fr-BE-CharlineNeural",
    "fr-CH": "fr-CH-ArianeNeural",
    "zh-TW": "zh-TW-HsiaoChenNeural",
    "zh-HK": "zh-HK-HiuMaanNeural",
}

TATOEBA_LANGS = {"de": "deu", "zh": "cmn", "ru": "rus", "fr": "fra", "it": "ita"}
LINGUA_LIBRE_QIDS = {
    "de": "LL-Q188 (deu)",
    "zh": "LL-Q9192 (cmn)",
    "ru": "LL-Q7737 (rus)",
    "fr": "LL-Q150 (fra)",
    "it": "LL-Q652 (ita)",
}


def norm_text(text: str) -> str:
    cleaned = re.sub(r"[^\w\s]", "", (text or "").lower(), flags=re.UNICODE)
    return re.sub(r"\s+", " ", cleaned).strip()


def load_json_file(path: Path, default):
    try:
        if path.exists():
            return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        pass
    return default


def save_json_file(path: Path, obj) -> None:
    tmp = path.with_suffix(".tmp.json")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def guess_mime(path: Path) -> str:
    ext = path.suffix.lower()
    return {
        ".mp3": "audio/mpeg",
        ".wav": "audio/wav",
        ".m4a": "audio/mp4",
        ".ogg": "audio/ogg",
        ".oga": "audio/ogg",
        ".webm": "audio/webm",
    }.get(ext, "audio/mpeg")


def find_local_human_recording(prefix: str, text: str):
    key = f"{prefix}|{norm_text(text)}"
    manifest = load_json_file(HUMAN_MANIFEST_PATH, {})
    entry = manifest.get(key)
    if entry:
        file_path = HUMAN_LOCAL_DIR / entry["relPath"]
        if file_path.exists() and file_path.stat().st_size > 0:
            return file_path, guess_mime(file_path), "human-local", entry.get("speaker", "Custom Native Recording")

    # Also allow users to simply drop files named like "Guten Morgen.mp3" in audio/human/<lang>/
    lang_folder = HUMAN_LOCAL_DIR / prefix
    target_norm = norm_text(text)
    if lang_folder.exists():
        for p in lang_folder.iterdir():
            if p.is_file() and p.suffix.lower() in {".mp3", ".wav", ".m4a", ".ogg"}:
                if norm_text(p.stem) == target_norm:
                    return p, guess_mime(p), "human-local", "Local Human Recording"
    return None


AFCONVERT_BIN = shutil.which("afconvert") or ("/usr/bin/afconvert" if Path("/usr/bin/afconvert").exists() else None)
WIKT_PREFIXES = {
    "de": ["De-", "de-"],
    "zh": ["Zh-", "zh-", "Cmn-", "cmn-"],
    "ru": ["Ru-", "ru-"],
    "fr": ["Fr-", "fr-", "Fr-Paris-"],
    "it": ["It-", "it-"],
}


def save_browser_playable_audio(raw_bytes: bytes, orig_ext: str, out_base: Path):
    """Save audio in a format playable natively in Safari + Chrome (transcodes .ogg/.oga -> .m4a via afconvert)."""
    ext = orig_ext.lower()
    if ext in {".ogg", ".oga"} and AFCONVERT_BIN:
        out_m4a = out_base.with_suffix(".m4a")
        with tempfile.TemporaryDirectory() as td:
            src_tmp = Path(td) / f"in{ext}"
            dst_tmp = Path(td) / "out.m4a"
            src_tmp.write_bytes(raw_bytes)
            res = subprocess.run([AFCONVERT_BIN, "-f", "m4af", "-d", "aac", str(src_tmp), str(dst_tmp)], capture_output=True)
            if res.returncode == 0 and dst_tmp.exists() and dst_tmp.stat().st_size > 200:
                out_m4a.write_bytes(dst_tmp.read_bytes())
                return out_m4a, ".m4a", "audio/mp4"
    out_path = out_base.with_suffix(ext)
    out_path.write_bytes(raw_bytes)
    return out_path, ext, guess_mime(out_path)


def fetch_wiktionary_human(prefix: str, text: str):
    """Fetch real human native pronunciation from Wiktionary / Wikimedia Commons (auto-converted to Safari-ready M4A if OGG)."""
    prefixes = WIKT_PREFIXES.get(prefix)
    if not prefixes:
        return None
    target_norm = norm_text(text)
    if not target_norm:
        return None

    clean_phrase = re.sub(r"[?!.,。？！…]+", "", text).strip()
    variants = list(dict.fromkeys([clean_phrase, clean_phrase.lower(), clean_phrase.capitalize()]))
    candidate_titles = []
    for pfx in prefixes:
        for v in variants:
            for ext in (".ogg", ".oga", ".wav", ".mp3"):
                candidate_titles.append(f"File:{pfx}{v}{ext}")

    # Query Commons in batches of 30 titles (fast single-roundtrip exact match)
    try:
        found_page = None
        for i in range(0, len(candidate_titles), 30):
            batch = "|".join(candidate_titles[i : i + 30])
            url = (
                "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo"
                "&iiprop=url|mime|user&format=json&titles=" + urllib.parse.quote(batch)
            )
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            data = json.loads(urllib.request.urlopen(req, timeout=10).read().decode("utf-8"))
            for page in data.get("query", {}).get("pages", {}).values():
                if "missing" not in page and page.get("imageinfo"):
                    found_page = page
                    break
            if found_page:
                break

        # Secondary check: query en.wiktionary.org entry's linked audio files for this exact word/phrase
        if not found_page and len(clean_phrase.split()) <= 3:
            wt_titles = "|".join(variants[:2])
            wt_url = (
                "https://en.wiktionary.org/w/api.php?action=query&prop=images&imlimit=40&format=json&titles="
                + urllib.parse.quote(wt_titles)
            )
            wt_data = json.loads(urllib.request.urlopen(urllib.request.Request(wt_url, headers={"User-Agent": USER_AGENT}), timeout=10).read().decode("utf-8"))
            qid = LINGUA_LIBRE_QIDS.get(prefix, "")
            matched_file = None
            for page in wt_data.get("query", {}).get("pages", {}).values():
                for img in page.get("images", []):
                    t_name = img.get("title", "")
                    lt = t_name.lower()
                    if not lt.endswith((".wav", ".mp3", ".ogg", ".oga")):
                        continue
                    if any(t_name.startswith(f"File:{pfx}") for pfx in prefixes) or (qid and t_name.startswith(f"File:{qid}-")):
                        matched_file = t_name
                        break
                if matched_file:
                    break
            if matched_file:
                c_url = (
                    "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo"
                    "&iiprop=url|mime|user&format=json&titles=" + urllib.parse.quote(matched_file)
                )
                c_data = json.loads(urllib.request.urlopen(urllib.request.Request(c_url, headers={"User-Agent": USER_AGENT}), timeout=10).read().decode("utf-8"))
                for page in c_data.get("query", {}).get("pages", {}).values():
                    if "missing" not in page and page.get("imageinfo"):
                        found_page = page
                        break

        if not found_page:
            return None

        ii = (found_page.get("imageinfo") or [{}])[0]
        file_url = ii.get("url")
        uploader = ii.get("user") or "Native Volunteer"
        title = found_page.get("title", "")
        if not file_url:
            return None

        orig_ext = Path(title).suffix.lower() or ".ogg"
        cache_id = hashlib.sha256(f"wikt|{prefix}|{target_norm}".encode("utf-8")).hexdigest()[:24]
        out_base = HUMAN_CACHE_DIR / cache_id
        meta_path = HUMAN_CACHE_DIR / f"{cache_id}.json"

        audio_req = urllib.request.Request(file_url, headers={"User-Agent": USER_AGENT})
        audio_bytes = urllib.request.urlopen(audio_req, timeout=14).read()
        if len(audio_bytes) < 400:
            return None

        saved_path, saved_ext, saved_mime = save_browser_playable_audio(audio_bytes, orig_ext, out_base)
        speaker_label = f"{uploader} (Wiktionary)"
        save_json_file(meta_path, {"source": "human-wiktionary", "speaker": speaker_label, "ext": saved_ext})
        return saved_path, saved_mime, "human-wiktionary", speaker_label
    except Exception:
        return "ERROR"


def fetch_lingualibre_human(prefix: str, text: str):
    qid = LINGUA_LIBRE_QIDS.get(prefix)
    if not qid:
        return None
    target_norm = norm_text(text)
    if not target_norm:
        return None

    query = f"{qid} {text}"
    url = (
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6"
        "&gsrlimit=8&prop=imageinfo&iiprop=url|mime|user&format=json&gsrsearch="
        + urllib.parse.quote(query)
    )
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        data = json.loads(urllib.request.urlopen(req, timeout=10).read().decode("utf-8"))
        pages = data.get("query", {}).get("pages", {})
        for page in pages.values():
            title = page.get("title", "")
            if not title.startswith(f"File:{qid}-"):
                continue
            # Prefer WAV/MP3 so Safari + Chrome both play natively!
            lower_title = title.lower()
            if not (lower_title.endswith(".wav") or lower_title.endswith(".mp3")):
                continue
            stem = title[len(f"File:{qid}-"):]
            stem = re.sub(r"\.(wav|mp3)$", "", stem, flags=re.IGNORECASE)
            # Lingua Libre pattern: "<Speaker>-<phrase>"
            if "-" not in stem:
                continue
            speaker, recorded_phrase = stem.split("-", 1)
            if norm_text(recorded_phrase) != target_norm:
                continue
            ii = (page.get("imageinfo") or [{}])[0]
            file_url = ii.get("url")
            if not file_url:
                continue
            ext = ".wav" if lower_title.endswith(".wav") else ".mp3"
            cache_id = hashlib.sha256(f"ll|{prefix}|{target_norm}".encode("utf-8")).hexdigest()[:24]
            out_path = HUMAN_CACHE_DIR / f"{cache_id}{ext}"
            meta_path = HUMAN_CACHE_DIR / f"{cache_id}.json"
            if not out_path.exists() or out_path.stat().st_size == 0:
                audio_req = urllib.request.Request(file_url, headers={"User-Agent": USER_AGENT})
                audio_bytes = urllib.request.urlopen(audio_req, timeout=14).read()
                if len(audio_bytes) < 500:
                    continue
                out_path.write_bytes(audio_bytes)
            speaker_label = f"{speaker} (Lingua Libre)"
            save_json_file(meta_path, {"source": "human-lingualibre", "speaker": speaker_label, "ext": ext})
            return out_path, guess_mime(out_path), "human-lingualibre", speaker_label
    except Exception:
        return "ERROR"
    return None


def fetch_tatoeba_human(prefix: str, text: str):
    tat_lang = TATOEBA_LANGS.get(prefix)
    if not tat_lang:
        return None
    target_norm = norm_text(text)
    if not target_norm:
        return None

    url = (
        f"https://tatoeba.org/en/api_v0/search?from={tat_lang}&has_audio=yes&sort=words&query="
        + urllib.parse.quote(text)
    )
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        data = json.loads(urllib.request.urlopen(req, timeout=10).read().decode("utf-8"))
        for item in data.get("results", []):
            if norm_text(item.get("text", "")) != target_norm:
                continue
            audios = item.get("audios") or []
            if not audios:
                continue
            aud = audios[0]
            aud_id = aud.get("id")
            author = aud.get("author") or "Native Volunteer"
            if not aud_id:
                continue
            cache_id = hashlib.sha256(f"tat|{prefix}|{target_norm}".encode("utf-8")).hexdigest()[:24]
            out_path = HUMAN_CACHE_DIR / f"{cache_id}.mp3"
            meta_path = HUMAN_CACHE_DIR / f"{cache_id}.json"
            if not out_path.exists() or out_path.stat().st_size == 0:
                dl_url = f"https://tatoeba.org/audio/download/{aud_id}"
                audio_req = urllib.request.Request(dl_url, headers={"User-Agent": USER_AGENT})
                audio_bytes = urllib.request.urlopen(audio_req, timeout=14).read()
                if len(audio_bytes) < 500:
                    continue
                out_path.write_bytes(audio_bytes)
            speaker_label = f"{author} (Tatoeba)"
            save_json_file(meta_path, {"source": "human-tatoeba", "speaker": speaker_label, "ext": ".mp3"})
            return out_path, "audio/mpeg", "human-tatoeba", speaker_label
    except Exception:
        return "ERROR"
    return None


def fetch_forvo_human(prefix: str, text: str):
    """Official Forvo API (requires user's own Forvo API key saved in Voice Studio)."""
    cfg = load_json_file(SERVER_CONFIG_PATH, {})
    api_key = (cfg.get("forvoApiKey") or "").strip()
    if not api_key:
        return None
    target_norm = norm_text(text)
    if not target_norm:
        return None
    # Official Forvo API language codes match our prefixes (de, zh, ru, fr, it)
    url = (
        f"https://apifree.forvo.com/key/{urllib.parse.quote(api_key)}/format/json/"
        f"action/word-pronunciations/word/{urllib.parse.quote(text)}/language/{prefix}/order/rate-desc/limit/1"
    )
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        data = json.loads(urllib.request.urlopen(req, timeout=10).read().decode("utf-8"))
        items = data.get("items") or []
        if not items:
            return None
        top = items[0]
        mp3_url = top.get("pathmp3")
        username = top.get("username") or "Native Speaker"
        if not mp3_url:
            return None
        cache_id = hashlib.sha256(f"forvo|{prefix}|{target_norm}".encode("utf-8")).hexdigest()[:24]
        out_path = HUMAN_CACHE_DIR / f"{cache_id}.mp3"
        meta_path = HUMAN_CACHE_DIR / f"{cache_id}.json"
        if not out_path.exists() or out_path.stat().st_size == 0:
            audio_bytes = urllib.request.urlopen(urllib.request.Request(mp3_url, headers={"User-Agent": USER_AGENT}), timeout=12).read()
            if len(audio_bytes) < 500:
                return None
            out_path.write_bytes(audio_bytes)
        speaker_label = f"{username} (Forvo)"
        save_json_file(meta_path, {"source": "human-forvo", "speaker": speaker_label, "ext": ".mp3"})
        return out_path, "audio/mpeg", "human-forvo", speaker_label
    except Exception:
        return "ERROR"


def find_or_fetch_human_audio(prefix: str, text: str):
    # 1. Local custom uploaded/dropped human recordings always win
    local_hit = find_local_human_recording(prefix, text)
    if local_hit:
        return local_hit

    target_norm = norm_text(text)
    # 2. Check cached Forvo / Wiktionary / Lingua Libre / Tatoeba human files first (instant!)
    for tag in ["forvo", "wikt", "ll", "tat"]:
        cache_id = hashlib.sha256(f"{tag}|{prefix}|{target_norm}".encode("utf-8")).hexdigest()[:24]
        meta_path = HUMAN_CACHE_DIR / f"{cache_id}.json"
        if meta_path.exists():
            meta = load_json_file(meta_path, {})
            audio_path = HUMAN_CACHE_DIR / f"{cache_id}{meta.get('ext', '.mp3')}"
            if audio_path.exists() and audio_path.stat().st_size > 0:
                return audio_path, guess_mime(audio_path), meta.get("source", "human-cached"), meta.get("speaker", "Native Speaker")

    # 3. Avoid repeated network misses for sentences without online human recordings
    miss_key = f"{prefix}|{target_norm}"
    misses = load_json_file(MISS_CACHE_PATH, {})
    if misses.get(miss_key):
        return None

    # 4. Query Official Forvo (if key) + Tatoeba + Lingua Libre + Wiktionary IN PARALLEL for max speed!
    with ThreadPoolExecutor(max_workers=4) as pool:
        f_forvo = pool.submit(fetch_forvo_human, prefix, text)
        f_tat = pool.submit(fetch_tatoeba_human, prefix, text)
        f_ll = pool.submit(fetch_lingualibre_human, prefix, text)
        f_wikt = pool.submit(fetch_wiktionary_human, prefix, text)
        forvo_res = f_forvo.result()
        if forvo_res and forvo_res != "ERROR":
            return forvo_res
        tat_res = f_tat.result()
        if tat_res and tat_res != "ERROR":
            return tat_res
        ll_res = f_ll.result()
        if ll_res and ll_res != "ERROR":
            return ll_res
        wikt_res = f_wikt.result()
        if wikt_res and wikt_res != "ERROR":
            return wikt_res

    # Only cache a miss if no upstream timed out / errored
    if forvo_res is None and tat_res is None and ll_res is None and wikt_res is None:
        misses[miss_key] = True
        save_json_file(MISS_CACHE_PATH, misses)
    return None


def resolve_neural_voice(lang_code: str, gender: str) -> str:
    prefix = (lang_code or "de").split("-")[0].lower()
    pack = NEURAL_VOICES.get(prefix, NEURAL_VOICES["de"])
    g = "male" if (gender or "").lower() == "male" else "female"
    return pack[g]


def rate_to_edge_str(rate_val: float) -> str:
    clamped = max(0.5, min(1.5, rate_val))
    pct = int(round((clamped - 1.0) * 100))
    return f"{pct:+d}%"


async def synthesize_neural_mp3(text: str, voice: str, rate_str: str, out_path: Path) -> None:
    tmp_path = out_path.with_suffix(".tmp.mp3")
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate_str)
    await comm.save(str(tmp_path))
    tmp_path.replace(out_path)


# ==================== GRADIUM PHONON 15-LANGUAGE LOCAL ENGINE (v66) ====================
try:
    import ptts as _ptts_mod
except Exception:
    _ptts_mod = None

PHONON_LANG_MODELS = {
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
_PHONON_INSTANCES = {}
_PHONON_LOCK = threading.Lock()
PHONON_CACHE_DIR = CACHE_DIR / "phonon"
PHONON_CACHE_DIR.mkdir(parents=True, exist_ok=True)


def synthesize_phonon_wav(text: str, lang_prefix: str, hf_token: str = ""):
    if _ptts_mod is None:
        return None
    pfx = (lang_prefix or "en").split("-")[0].lower()
    repo = PHONON_LANG_MODELS.get(pfx)
    if not repo:
        return None
    cfg = load_json_file(SERVER_CONFIG_PATH, {})
    tok = (hf_token or cfg.get("hfToken") or os.environ.get("HF_TOKEN") or "").strip()
    if pfx != "en" and not tok:
        # Gated 40M checkpoints require HF_TOKEN unless already cached locally
        pass
    ck = hashlib.sha256(f"phonon|{pfx}|{text}".encode("utf-8")).hexdigest()[:28]
    wav_path = PHONON_CACHE_DIR / f"{ck}.wav"
    if wav_path.exists() and wav_path.stat().st_size > 100:
        return wav_path
    with _PHONON_LOCK:
        if tok:
            os.environ["HF_TOKEN"] = tok
        inst = _PHONON_INSTANCES.get(pfx)
        if inst is None:
            model_ref = _ptts_mod.DEFAULT_MODEL if pfx == "en" else repo
            inst = _ptts_mod.TTS(model_ref, lang=pfx, quant="q8_0", device="cpu")
            _PHONON_INSTANCES[pfx] = inst
        tmp_wav = wav_path.with_suffix(".tmp.wav")
        inst.save(str(tmp_wav), text)
        tmp_wav.replace(wav_path)
    return wav_path


# ==================== LOCAL OFFLINE NEURAL TTS FOR CHINESE (KOKORO-82M) & RUSSIAN (PIPER) ====================
try:
    import sherpa_onnx as _sherpa_mod
    import numpy as _np_mod
    import wave as _wave_mod
except Exception:
    _sherpa_mod = None
    _np_mod = None
    _wave_mod = None

SHERPA_MODELS_DIR = CACHE_DIR / "sherpa_models"
_SHERPA_INSTANCES = {}
_SHERPA_LOCK = threading.Lock()


def _write_pcm16_wav(samples, sample_rate: int, out_path: Path):
    arr = _np_mod.asarray(samples, dtype=_np_mod.float32)
    pcm = (_np_mod.clip(arr, -1.0, 1.0) * 32767.0).astype("<i2")
    tmp = out_path.with_suffix(".tmp.wav")
    with _wave_mod.open(str(tmp), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(int(sample_rate))
        wf.writeframes(pcm.tobytes())
    tmp.replace(out_path)


def _get_sherpa_engine(pfx: str):
    if _sherpa_mod is None or _np_mod is None:
        return None
    if pfx in _SHERPA_INSTANCES:
        return _SHERPA_INSTANCES[pfx]
    if pfx == "zh":
        mdir = SHERPA_MODELS_DIR / "kokoro-int8-multi-lang-v1_1"
        model_file = mdir / "model.int8.onnx"
        if not model_file.exists():
            return None
        lex_list = [str(mdir / f) for f in ("lexicon-us-en.txt", "lexicon-zh.txt") if (mdir / f).exists()]
        fst_list = [str(mdir / f) for f in ("date-zh.fst", "number-zh.fst", "phone-zh.fst") if (mdir / f).exists()]
        kokoro_kw = dict(
            model=str(model_file),
            voices=str(mdir / "voices.bin"),
            tokens=str(mdir / "tokens.txt"),
            data_dir=str(mdir / "espeak-ng-data"),
            lexicon=",".join(lex_list),
        )
        if (mdir / "dict").exists():
            try:
                kokoro_cfg = _sherpa_mod.OfflineTtsKokoroModelConfig(dict_dir=str(mdir / "dict"), **kokoro_kw)
            except TypeError:
                kokoro_cfg = _sherpa_mod.OfflineTtsKokoroModelConfig(**kokoro_kw)
        else:
            kokoro_cfg = _sherpa_mod.OfflineTtsKokoroModelConfig(**kokoro_kw)
        cfg = _sherpa_mod.OfflineTtsConfig(
            model=_sherpa_mod.OfflineTtsModelConfig(kokoro=kokoro_cfg, num_threads=4, provider="cpu"),
            rule_fsts=",".join(fst_list),
            max_num_sentences=1,
        )
        inst = _sherpa_mod.OfflineTts(cfg)
        _SHERPA_INSTANCES["zh"] = inst
        return inst
    if pfx == "ru":
        mdir = SHERPA_MODELS_DIR / "vits-piper-ru_RU-irina-medium"
        model_file = mdir / "ru_RU-irina-medium.onnx"
        if not model_file.exists():
            return None
        vits_cfg = _sherpa_mod.OfflineTtsVitsModelConfig(
            model=str(model_file),
            tokens=str(mdir / "tokens.txt"),
            data_dir=str(mdir / "espeak-ng-data"),
        )
        cfg = _sherpa_mod.OfflineTtsConfig(
            model=_sherpa_mod.OfflineTtsModelConfig(vits=vits_cfg, num_threads=4, provider="cpu"),
            max_num_sentences=1,
        )
        inst = _sherpa_mod.OfflineTts(cfg)
        _SHERPA_INSTANCES["ru"] = inst
        return inst
    return None


def synthesize_sherpa_zh_ru_wav(text: str, lang_prefix: str, gender: str = "female", speed: float = 1.0):
    pfx = (lang_prefix or "").split("-")[0].lower()
    if pfx not in ("zh", "ru") or _sherpa_mod is None:
        return None, ""
    sid = (95 if gender == "male" else 45) if pfx == "zh" else 0
    spd = max(0.6, min(1.5, float(speed or 1.0)))
    ck = hashlib.sha256(f"sherpa|{pfx}|{sid}|{spd:.2f}|{text}".encode("utf-8")).hexdigest()[:28]
    wav_path = PHONON_CACHE_DIR / f"sh_{ck}.wav"
    label = "Kokoro-82M v1.1 (ZH 24kHz M2)" if pfx == "zh" else "Piper Neural Irina (RU 22kHz M2)"
    if wav_path.exists() and wav_path.stat().st_size > 100:
        return wav_path, label
    with _SHERPA_LOCK:
        inst = _get_sherpa_engine(pfx)
        if inst is None:
            return None, ""
        audio = inst.generate(text, sid=sid, speed=spd)
        if not audio or not getattr(audio, "samples", None):
            return None, ""
        _write_pcm16_wav(audio.samples, audio.sample_rate, wav_path)
    return wav_path, label


WIKT_LANG_NAMES = {
    "de": "German",
    "zh": "Chinese",
    "ru": "Russian",
    "fr": "French",
    "it": "Italian",
}


def strip_html_tags(raw: str) -> str:
    txt = re.sub(r"<(style|script)[^>]*>.*?</\1>", "", raw or "", flags=re.IGNORECASE | re.DOTALL)
    txt = re.sub(r"<[^>]+>", "", txt)
    txt = html_lib.unescape(txt)
    return re.sub(r"\s+", " ", txt).strip()


MYMEMORY_CODES = {"de": "de", "zh": "zh-CN", "ru": "ru", "fr": "fr", "it": "it", "en": "en", "ar": "ar"}
WIKT_T_CODES = {"de": ["de"], "zh": ["cmn", "zh"], "ru": ["ru"], "fr": ["fr"], "it": ["it"]}


def detect_query_lang(word: str, target_prefix: str) -> str:
    if re.search(r"[\u0600-\u06FF]", word):
        return "ar"
    if re.search(r"[\u4e00-\u9fff]", word):
        return "zh"
    if re.search(r"[\u0400-\u04FF]", word):
        return "ru"
    # Latin script: if target is zh or ru, query must be English (to translate into zh/ru)
    if target_prefix in ("zh", "ru"):
        return "en"
    return "latin"


def gtx_translate(text: str, src: str, dst: str) -> str:
    """Fast reliable translation fallback (handles zh/ru/de/fr/it <-> ar/en seamlessly)."""
    if not text or src == dst:
        return text
    s_code = "zh-CN" if src == "zh" else src
    d_code = "zh-CN" if dst == "zh" else dst
    try:
        u = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl={urllib.parse.quote(s_code)}&tl={urllib.parse.quote(d_code)}&dt=t&q=" + urllib.parse.quote(text[:900])
        req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
        data = json.loads(urllib.request.urlopen(req, timeout=7).read().decode("utf-8", "ignore"))
        if isinstance(data, list) and data and isinstance(data[0], list):
            tr = "".join(str(seg[0]) for seg in data[0] if isinstance(seg, list) and seg and seg[0]).strip()
            if tr:
                return tr
    except Exception:
        pass
    return ""


def mymemory_translate(text: str, src: str, dst: str, return_alts: bool = False):
    if not text or src == dst:
        return (text, []) if return_alts else text
    s_code = MYMEMORY_CODES.get(src, src)
    d_code = MYMEMORY_CODES.get(dst, dst)
    try:
        u = "https://api.mymemory.translated.net/get?q=" + urllib.parse.quote(text) + "&langpair=" + urllib.parse.quote(f"{s_code}|{d_code}")
        data = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": USER_AGENT}), timeout=6).read().decode("utf-8"))
        primary = html_lib.unescape((data.get("responseData") or {}).get("translatedText") or "").strip()
        if "MYMEMORY WARNING" in primary.upper():
            primary = ""

        # For single-word lookups, pick the cleanest concise exact match from matches[]
        single_word = " " not in text.strip()
        candidates = []
        for m in (data.get("matches") or []):
            tr = html_lib.unescape(str(m.get("translation") or "")).strip()
            score = float(m.get("match") or 0)
            if not tr or score < 0.9 or "MYMEMORY" in tr.upper():
                continue
            # Filter noisy mixed-script English junk for non-Latin targets
            if dst == "zh" and re.search(r"[A-Za-z]", tr):
                continue
            if dst == "ru" and not re.search(r"[\u0400-\u04FF]", tr):
                continue
            if dst == "ar" and not re.search(r"[\u0600-\u06FF]", tr):
                continue
            # Strip trailing punctuation on single word translations
            tr_clean = re.sub(r"[.!?,。；;:]+$", "", tr).strip()
            if tr_clean and tr_clean.lower() not in [c[0].lower() for c in candidates]:
                candidates.append((tr_clean, score))

        if single_word and candidates:
            # Prefer concise 1-word/short matches over accidental full sentences (e.g. 下雨 over 雨越来越大了)
            candidates.sort(key=lambda x: (len(x[0].split()) > 2, len(x[0]) > 16, -x[1], len(x[0])))
            best = candidates[0][0]
            alts = [c[0] for c in candidates[1:5]]
            return (best, alts) if return_alts else best

        alts = [c[0] for c in candidates if c[0].lower() != primary.lower()][:4]
        if not primary:
            primary = gtx_translate(text, src, dst)
        return (primary, alts) if return_alts else primary
    except Exception:
        fb = gtx_translate(text, src, dst)
        return (fb, []) if return_alts else fb


def fetch_wiktionary_translations_from_en(en_word: str, target_prefix: str):
    """Pull clean dictionary translations from en.wiktionary.org for an English word (checking main + /translations subpage)."""
    codes = WIKT_T_CODES.get(target_prefix, [target_prefix])
    found = []
    for title in (en_word, en_word.lower(), f"{en_word.lower()}/translations"):
        try:
            u = "https://en.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&titles=" + urllib.parse.quote(title)
            d = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": USER_AGENT}), timeout=6).read().decode("utf-8"))
            for p in d.get("query", {}).get("pages", {}).values():
                if "missing" in p:
                    continue
                wt = (p.get("revisions") or [{}])[0].get("slots", {}).get("main", {}).get("*", "")
                for c in codes:
                    for m in re.findall(r"\{\{t\+?\+?\|" + re.escape(c) + r"\|([^|}\[\]]+)", wt):
                        clean_m = re.sub(r"[\u0301]", "", m).strip()  # strip Russian stress accent for clean lookup
                        if clean_m and clean_m not in found and len(clean_m) < 40:
                            found.append(clean_m)
            if found:
                break
        except Exception:
            continue
    return found[:6]


def heuristic_syllables(word: str, prefix: str):
    """Clean fallback syllable splitter when Wiktionary doesn't include an explicit {{hyphenation|...}} tag."""
    clean = re.sub(r"[?!.,。？！…]+", "", (word or "")).strip()
    if not clean:
        return [], 0
    if prefix == "zh":
        chars = [c for c in clean if not c.isspace()]
        return chars, 0
    if " " in clean:
        parts = [p for p in clean.split() if p]
        return parts, 0

    vowels = "aeiouyäöüàèéìòùâêîôûœаеёиоуыэюя"
    syllables = []
    cur = ""
    i = 0
    low = clean.lower()
    while i < len(clean):
        cur += clean[i]
        if low[i] in vowels:
            # absorb diphthong / vowel pair
            if i + 1 < len(clean) and low[i + 1] in vowels and low[i : i + 2] in {"ei", "ie", "eu", "äu", "au", "ou", "oi", "ai", "ui", "ia", "io", "ua", "ue"}:
                i += 1
                cur += clean[i]
            # look ahead at consonant cluster before next vowel
            j = i + 1
            while j < len(clean) and low[j] not in vowels:
                j += 1
            if j < len(clean):
                cons_len = j - (i + 1)
                if cons_len >= 2:
                    # keep 1 consonant with current syllable
                    cur += clean[i + 1]
                    i += 1
                syllables.append(cur)
                cur = ""
        i += 1
    if cur:
        if syllables and not any(ch in vowels for ch in cur.lower()):
            syllables[-1] += cur
        else:
            syllables.append(cur)

    if not syllables:
        return [clean], 0
    # Typical default stress index per language
    if prefix == "fr":
        stress = len(syllables) - 1
    elif prefix == "it":
        stress = max(0, len(syllables) - 2)
    else:
        stress = 0
    return syllables, stress


def extract_wiktionary_lang_meta(prefix: str, target_word: str):
    """Extract strict target-language IPA, Syllables/Hyphenation, Synonyms, Antonyms & Definitions from Wiktionary."""
    lang_name = WIKT_LANG_NAMES.get(prefix, "German")
    info = {"ipa": "", "pinyin": "", "syllables": [], "stress": 0, "synonyms": [], "antonyms": [], "definitions": []}

    # 1) Fetch raw Wikitext for exact target-language section
    wt_section = ""
    for cand in list(dict.fromkeys([target_word, target_word.lower(), target_word.capitalize()])):
        try:
            u = "https://en.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&titles=" + urllib.parse.quote(cand)
            d = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": USER_AGENT}), timeout=6).read().decode("utf-8"))
            for p in d.get("query", {}).get("pages", {}).values():
                if "missing" in p:
                    continue
                full_wt = (p.get("revisions") or [{}])[0].get("slots", {}).get("main", {}).get("*", "")
                m = re.search(rf"==\s*{re.escape(lang_name)}\s*==(.*?)(?=\n==[^=]|$)", full_wt, flags=re.DOTALL)
                if m:
                    wt_section = m.group(1)
                    break
            if wt_section:
                break
        except Exception:
            continue

    if wt_section:
        # IPA
        ipa_m = re.search(r"\{\{IPA\|[^|}]+\|([^|}]+)", wt_section)
        if ipa_m:
            info["ipa"] = ipa_m.group(1).strip()
        # Mandarin Pinyin
        if prefix == "zh":
            py_m = re.search(r"\|m=([^|\n}]+)", wt_section)
            if py_m:
                info["pinyin"] = py_m.group(1).split(",")[0].strip()
        # Hyphenation / Syllables
        hyph_m = re.search(r"\{\{(?:hyphenation|hyph)\|[^|}]+\|([^}]+)\}\}", wt_section)
        if hyph_m:
            raw_parts = [x.strip() for x in hyph_m.group(1).split("|") if x.strip() and "=" not in x]
            if raw_parts:
                info["syllables"] = raw_parts
        # Synonyms & Antonyms from {{syn|...}} / {{ant|...}}
        for syn_m in re.findall(r"\{\{(?:syn|synonyms)\|[^|}]+\|([^}]+)\}\}", wt_section):
            for tok in syn_m.split("|"):
                tok = re.sub(r"<[^>]+>", "", tok).strip()
                if tok and "=" not in tok and tok not in info["synonyms"]:
                    info["synonyms"].append(tok)
        for ant_m in re.findall(r"\{\{(?:ant|antonyms)\|[^|}]+\|([^}]+)\}\}", wt_section):
            for tok in ant_m.split("|"):
                tok = re.sub(r"<[^>]+>", "", tok).strip()
                if tok and "=" not in tok and tok not in info["antonyms"]:
                    info["antonyms"].append(tok)
        # Also parse ====Synonyms==== and ====Antonyms==== list sections
        for sec_name, dest_key in (("Synonyms", "synonyms"), ("Antonyms", "antonyms")):
            sm = re.search(rf"====?\s*{sec_name}\s*====?(.*?)(?=\n===|$)", wt_section, flags=re.DOTALL)
            if sm:
                for link in re.findall(r"\[\[([^\]|#]+)", sm.group(1)):
                    clean_l = link.strip()
                    if clean_l and ":" not in clean_l and clean_l not in info[dest_key]:
                        info[dest_key].append(clean_l)

    # 2) Fetch strict target-language definitions via REST API (NEVER fallback to "other"!)
    for cand in list(dict.fromkeys([target_word, target_word.lower(), target_word.capitalize()])):
        try:
            w_url = "https://en.wiktionary.org/api/rest_v1/page/definition/" + urllib.parse.quote(cand)
            req = urllib.request.Request(w_url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
            w_data = json.loads(urllib.request.urlopen(req, timeout=6).read().decode("utf-8"))
            sections = []
            for key, vals in w_data.items():
                if not isinstance(vals, list):
                    continue
                for sec in vals:
                    if not isinstance(sec, dict):
                        continue
                    sec_lang = (sec.get("language") or "").lower()
                    if key == prefix or lang_name.lower() in sec_lang:
                        sections.append(sec)
            for sec in sections[:4]:
                pos = sec.get("partOfSpeech") or "Entry"
                defs = []
                for d_item in (sec.get("definitions") or [])[:4]:
                    plain = strip_html_tags(d_item.get("definition") or "")
                    if plain:
                        defs.append(plain)
                if defs:
                    info["definitions"].append({"pos": pos, "meanings": defs})
            if info["definitions"]:
                break
        except Exception:
            continue

    # Fallback syllables if Wiktionary lacked {{hyphenation|...}}
    if not info["syllables"]:
        syls, stress = heuristic_syllables(target_word, prefix)
        info["syllables"] = syls
        info["stress"] = stress
    else:
        _, stress = heuristic_syllables(target_word, prefix)
        info["stress"] = min(stress, max(0, len(info["syllables"]) - 1))

    info["synonyms"] = info["synonyms"][:8]
    info["antonyms"] = info["antonyms"][:8]
    return info


def lookup_word_online(prefix: str, word: str):
    """Bidirectional In-App Dictionary: translates EN/AR -> target word, extracts IPA, syllables, synonyms, antonyms & Tatoeba examples."""
    clean = (word or "").strip()
    if not clean:
        return {"ok": False, "error": "Empty query"}

    cache_id = hashlib.sha256(f"dict_v3|{prefix}|{clean.lower()}".encode("utf-8")).hexdigest()[:24]
    cache_path = DICT_CACHE_DIR / f"{cache_id}.json"
    if cache_path.exists():
        cached = load_json_file(cache_path, None)
        if cached:
            return cached

    q_lang = detect_query_lang(clean, prefix)
    target_word = clean
    alt_translations = []
    english_meaning = ""
    arabic_meaning = ""

    # Step 1: Determine whether query needs translation into target_prefix
    if q_lang == "ar":
        arabic_meaning = clean
        tr, alts = mymemory_translate(clean, "ar", prefix, return_alts=True)
        if tr:
            target_word = tr
            alt_translations = alts
        english_meaning = mymemory_translate(clean, "ar", "en")
    elif q_lang == "en":
        english_meaning = clean
        tr, alts = mymemory_translate(clean, "en", prefix, return_alts=True)
        wt_trs = fetch_wiktionary_translations_from_en(clean, prefix)
        if tr:
            target_word = tr
            alt_translations = list(dict.fromkeys(alts + wt_trs))
        elif wt_trs:
            target_word = wt_trs[0]
            alt_translations = wt_trs[1:]
        arabic_meaning = mymemory_translate(clean, "en", "ar")
    elif q_lang == "latin":
        # Check if clean is actually an English word being translated into de/fr/it (e.g. "book" -> "libro", "happy" -> "glücklich")
        tr_from_en, alts_en = mymemory_translate(clean, "en", prefix, return_alts=True)
        direct_meta = extract_wiktionary_lang_meta(prefix, clean)
        # If English->Target produced a DIFFERENT word (like book->libro, happy->glücklich, rain->Regen), translate it!
        if tr_from_en and tr_from_en.lower() != clean.lower() and (not direct_meta["definitions"] or clean.lower() in {"book", "happy", "rain", "water", "good", "time", "work", "fast", "gift", "hand", "name", "kind", "ring", "land", "gold", "cold", "warm", "fine", "note", "date", "part", "bank", "park"}):
            english_meaning = clean
            target_word = tr_from_en
            wt_trs = fetch_wiktionary_translations_from_en(clean, prefix)
            alt_translations = list(dict.fromkeys(alts_en + wt_trs))
            arabic_meaning = mymemory_translate(clean, "en", "ar")
        elif direct_meta["definitions"]:
            target_word = clean
            english_meaning = direct_meta["definitions"][0]["meanings"][0].split(";")[0][:90]
            arabic_meaning = mymemory_translate(clean, prefix, "ar")
        else:
            english_meaning = clean
            if tr_from_en:
                target_word = tr_from_en
                alt_translations = alts_en
            arabic_meaning = mymemory_translate(clean, "en", "ar")
    else:
        # Query is already in zh or ru target script
        target_word = clean
        arabic_meaning = mymemory_translate(clean, prefix, "ar")

    # Step 2: Fetch full target-language metadata + Tatoeba bilingual examples IN PARALLEL
    def fetch_tatoeba_examples(term: str):
        tat_lang = TATOEBA_LANGS.get(prefix)
        out = []
        if not tat_lang:
            return out
        try:
            t_url = (
                f"https://tatoeba.org/en/api_v0/search?from={tat_lang}&to=eng&sort=words&query="
                + urllib.parse.quote(term)
            )
            t_data = json.loads(urllib.request.urlopen(urllib.request.Request(t_url, headers={"User-Agent": USER_AGENT}), timeout=8).read().decode("utf-8"))
            seen = set()
            for item in (t_data.get("results") or [])[:8]:
                sent = (item.get("text") or "").strip()
                if not sent or sent in seen:
                    continue
                eng = ""
                for grp in (item.get("translations") or []):
                    if isinstance(grp, list):
                        for tr in grp:
                            if tr.get("lang") == "eng" and tr.get("text"):
                                eng = tr["text"]
                                break
                    if eng:
                        break
                seen.add(sent)
                out.append({"target": sent, "english": eng, "hasHumanAudio": bool(item.get("audios"))})
                if len(out) >= 4:
                    break
        except Exception:
            pass
        return out

    with ThreadPoolExecutor(max_workers=2) as pool:
        f_meta = pool.submit(extract_wiktionary_lang_meta, prefix, target_word)
        f_ex = pool.submit(fetch_tatoeba_examples, target_word)
        meta = f_meta.result()
        examples = f_ex.result()

    if not english_meaning:
        if meta["definitions"]:
            english_meaning = meta["definitions"][0]["meanings"][0].split(";")[0][:90]
        else:
            english_meaning = mymemory_translate(target_word, prefix, "en")

    # Guarantee Arabic meaning even for zh/ru pairs where direct zh->ar may miss
    if not arabic_meaning and english_meaning:
        arabic_meaning = mymemory_translate(english_meaning, "en", "ar") or ""

    # Merge alternative translations as extra synonyms when helpful
    synonyms = list(dict.fromkeys(meta["synonyms"] + [a for a in alt_translations if a.lower() != target_word.lower()]))[:8]

    result = {
        "ok": True,
        "query": clean,
        "word": target_word,
        "lang": prefix,
        "englishMeaning": english_meaning,
        "arabicMeaning": arabic_meaning,
        "ipa": meta["ipa"],
        "pinyin": meta["pinyin"],
        "syllables": meta["syllables"],
        "stress": meta["stress"],
        "synonyms": synonyms,
        "antonyms": meta["antonyms"],
        "definitions": meta["definitions"],
        "examples": examples,
    }

    if result["word"] and (result["definitions"] or result["examples"] or result["arabicMeaning"] or result["englishMeaning"]):
        save_json_file(cache_path, result)
    return result


ITUNES_COUNTRIES = {"de": "DE", "fr": "FR", "it": "IT", "ru": "RU", "zh": "TW"}


def fetch_song_preview(term: str, lang: str = "fr"):
    """Fetch official Apple Music / iTunes studio .m4a preview & album art (cached locally)."""
    key = hashlib.sha256(f"{lang}|{term.lower()}".encode("utf-8")).hexdigest()[:24]
    cache_path = SONG_CACHE_DIR / f"{key}.json"
    if cache_path.exists():
        cached = load_json_file(cache_path, None)
        if cached:
            return cached

    country = ITUNES_COUNTRIES.get(lang, "US")
    for ctry in (country, "US"):
        try:
            u = f"https://itunes.apple.com/search?term={urllib.parse.quote(term)}&media=music&entity=song&limit=5&country={ctry}"
            req = urllib.request.Request(u, headers={"User-Agent": USER_AGENT})
            raw = urllib.request.urlopen(req, timeout=8).read().decode("utf-8")
            data = json.loads(raw)
            results = data.get("results") or []
            for item in results:
                if item.get("previewUrl"):
                    art = (item.get("artworkUrl100") or "").replace("100x100bb", "400x400bb")
                    out = {
                        "ok": True,
                        "previewUrl": item.get("previewUrl"),
                        "artworkUrl": art,
                        "trackName": item.get("trackName") or term,
                        "artistName": item.get("artistName") or "",
                        "collectionName": item.get("collectionName") or "",
                        "trackViewUrl": item.get("trackViewUrl") or "",
                    }
                    save_json_file(cache_path, out)
                    return out
        except Exception:
            continue
    return {"ok": False, "previewUrl": "", "artworkUrl": "", "trackName": term}


def parse_lrc_lines(lrc_text: str):
    """Parse standard [mm:ss.xx] LRC synced lyrics into [{time, text}] sorted by time."""
    out = []
    if not lrc_text:
        return out
    for raw in lrc_text.splitlines():
        matches = list(re.finditer(r"\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]", raw))
        if not matches:
            continue
        lyric = raw[matches[-1].end():].strip()
        if not lyric:
            continue
        for m in matches:
            mm = int(m.group(1))
            ss = int(m.group(2))
            ms_str = m.group(3) or "0"
            frac = int(ms_str) / (1000.0 if len(ms_str) == 3 else 100.0 if len(ms_str) == 2 else 10.0)
            out.append({"time": round(mm * 60 + ss + frac, 2), "text": lyric})
    out.sort(key=lambda x: x["time"])
    return out


def fetch_lrclib_lyrics(title: str, artist: str = ""):
    """Fetch full-length time-synced LRC lyrics from LRCLIB (Spotify/Apple Music/YouTube Music synced)."""
    queries = []
    if title and artist:
        queries.append(f"{artist} {title}")
    if title:
        queries.append(title)
    for q in queries:
        try:
            u = f"https://lrclib.net/api/search?{urllib.parse.urlencode({'q': q})}"
            req = urllib.request.Request(u, headers={"User-Agent": "QuinqueLinguae/2.0"})
            data = json.loads(urllib.request.urlopen(req, timeout=8).read().decode("utf-8", "ignore"))
            if not isinstance(data, list) or not data:
                continue
            hit = next((x for x in data if x.get("syncedLyrics")), None) or next((x for x in data if x.get("plainLyrics")), None)
            if not hit:
                continue
            synced = parse_lrc_lines(hit.get("syncedLyrics") or "")
            plain = [ln.strip() for ln in (hit.get("plainLyrics") or "").splitlines() if ln.strip()]
            return {
                "found": True,
                "synced": synced,
                "plain": plain,
                "duration": float(hit.get("duration") or 0),
                "trackName": hit.get("trackName") or title,
                "artistName": hit.get("artistName") or artist,
            }
        except Exception:
            continue
    return {"found": False, "synced": [], "plain": [], "duration": 0}


def resolve_youtube_videos(query: str, max_ids: int = 4):
    """Resolve real embeddable YouTube videoIds verified via YouTube oEmbed (no 'video unavailable')."""
    vids = []
    try:
        u = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(query)
        req = urllib.request.Request(
            u,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36",
                "Accept-Language": "en-US,en;q=0.9",
            },
        )
        html = urllib.request.urlopen(req, timeout=8).read().decode("utf-8", "ignore")
        candidates = list(dict.fromkeys(re.findall(r'"videoId":"([A-Za-z0-9_-]{11})"', html)))[:8]
        for vid in candidates:
            try:
                oe_url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json"
                oe = urllib.request.urlopen(urllib.request.Request(oe_url, headers={"User-Agent": USER_AGENT}), timeout=4)
                if oe.status == 200:
                    vids.append(vid)
                    if len(vids) >= max_ids:
                        break
            except Exception:
                continue
    except Exception:
        pass
    return vids


def fetch_song_full(term: str, artist: str = "", lang: str = "fr"):
    """Full-length song engine: YouTube embeddable full track + LRCLIB full synced lyrics + Apple Music/Spotify metadata."""
    clean_term = (term or "").strip()
    clean_artist = (artist or "").strip()
    key = hashlib.sha256(f"full_v2|{lang}|{clean_term.lower()}|{clean_artist.lower()}".encode("utf-8")).hexdigest()[:24]
    cache_path = SONG_CACHE_DIR / f"full_{key}.json"
    if cache_path.exists():
        cached = load_json_file(cache_path, None)
        if cached and (cached.get("youtubeIds") or cached.get("syncedLyrics") or cached.get("previewUrl")):
            return cached

    full_q = f"{clean_term} {clean_artist}".strip()
    with ThreadPoolExecutor(max_workers=3) as pool:
        f_yt = pool.submit(resolve_youtube_videos, f"{full_q} official audio", 4)
        f_lrc = pool.submit(fetch_lrclib_lyrics, clean_term, clean_artist)
        f_it = pool.submit(fetch_song_preview, full_q, lang)
        yt_ids = f_yt.result()
        lrc = f_lrc.result()
        it = f_it.result()

    if not yt_ids:
        yt_ids = resolve_youtube_videos(full_q, 4)

    track_name = it.get("trackName") or lrc.get("trackName") or clean_term
    artist_name = it.get("artistName") or lrc.get("artistName") or clean_artist
    enc_q = urllib.parse.quote(f"{track_name} {artist_name}".strip())

    out = {
        "ok": True,
        "trackName": track_name,
        "artistName": artist_name,
        "collectionName": it.get("collectionName") or "",
        "artworkUrl": it.get("artworkUrl") or "",
        "previewUrl": it.get("previewUrl") or "",
        "duration": lrc.get("duration") or 0,
        "youtubeId": yt_ids[0] if yt_ids else "",
        "youtubeIds": yt_ids,
        "syncedLyrics": lrc.get("synced") or [],
        "plainLyrics": lrc.get("plain") or [],
        "links": {
            "youtubeMusic": f"https://music.youtube.com/search?q={enc_q}",
            "appleMusic": it.get("trackViewUrl") or f"https://music.apple.com/search?term={enc_q}",
            "spotify": f"https://open.spotify.com/search/{enc_q}",
        },
    }
    save_json_file(cache_path, out)
    return out


def search_songs_global(query: str, lang: str = ""):
    """Global live song search across Apple Music/iTunes + LRCLIB (finds ANY song even outside the 500 library)."""
    q = (query or "").strip()
    if not q:
        return {"ok": False, "items": []}

    items = []
    seen = set()

    def search_itunes():
        res_list = []
        ctry = ITUNES_COUNTRIES.get(lang, "US")
        try:
            u = f"https://itunes.apple.com/search?term={urllib.parse.quote(q)}&media=music&entity=song&limit=12&country={ctry}"
            data = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": USER_AGENT}), timeout=8).read().decode("utf-8", "ignore"))
            for it in (data.get("results") or []):
                t = (it.get("trackName") or "").strip()
                a = (it.get("artistName") or "").strip()
                if not t:
                    continue
                res_list.append({
                    "title": t,
                    "artist": a,
                    "album": it.get("collectionName") or "",
                    "year": str(it.get("releaseDate") or "")[:4],
                    "artworkUrl": (it.get("artworkUrl100") or "").replace("100x100bb", "400x400bb"),
                    "durationSec": round((it.get("trackTimeMillis") or 0) / 1000),
                    "previewUrl": it.get("previewUrl") or "",
                    "source": "Apple Music",
                })
        except Exception:
            pass
        return res_list

    def search_lrclib():
        res_list = []
        try:
            u = f"https://lrclib.net/api/search?{urllib.parse.urlencode({'q': q})}"
            data = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "QuinqueLinguae/2.0"}), timeout=8).read().decode("utf-8", "ignore"))
            for it in (data[:8] if isinstance(data, list) else []):
                t = (it.get("trackName") or "").strip()
                a = (it.get("artistName") or "").strip()
                if not t:
                    continue
                res_list.append({
                    "title": t,
                    "artist": a,
                    "album": it.get("albumName") or "",
                    "year": "",
                    "artworkUrl": "",
                    "durationSec": int(it.get("duration") or 0),
                    "hasSyncedLyrics": bool(it.get("syncedLyrics")),
                    "source": "LRCLIB Synced",
                })
        except Exception:
            pass
        return res_list

    with ThreadPoolExecutor(max_workers=2) as pool:
        f1 = pool.submit(search_itunes)
        f2 = pool.submit(search_lrclib)
        it_list = f1.result()
        lrc_list = f2.result()

    for row in it_list + lrc_list:
        sig = f"{row['title'].lower()}|{row['artist'].lower()}"
        if sig in seen:
            continue
        seen.add(sig)
        items.append(row)
    return {"ok": True, "query": q, "items": items[:14]}


def translate_lines_batch(lines: list, src_lang: str = "fr"):
    """Parallel Arabic + English translation for full song lyrics or full novel pages (disk-cached)."""
    clean_lines = [str(x or "").strip() for x in (lines or [])[:45]]
    sig = hashlib.sha256((src_lang + "\n" + "\n".join(clean_lines)).encode("utf-8")).hexdigest()[:24]
    cpath = DICT_CACHE_DIR / f"trbatch_{sig}.json"
    if cpath.exists():
        cached = load_json_file(cpath, None)
        if cached:
            return cached

    src = src_lang if src_lang in {"de", "fr", "it", "ru", "zh", "es", "en", "ar", "ja", "ko"} else "auto"

    def do_line(txt):
        if not txt or len(txt) < 2:
            return {"orig": txt, "ar": "", "en": ""}
        src_eff = src
        if src_eff == "auto":
            if re.search(r"[\u4e00-\u9fff]", txt):
                src_eff = "zh"
            elif re.search(r"[\u0400-\u04FF]", txt):
                src_eff = "ru"
            elif re.search(r"[\u0600-\u06FF]", txt):
                src_eff = "ar"
            else:
                src_eff = "en"
        ar = txt if src_eff == "ar" else (mymemory_translate(txt[:480], src_eff, "ar") or "")
        en = txt if src_eff == "en" else (mymemory_translate(txt[:480], src_eff, "en") or "")
        return {"orig": txt, "ar": ar, "en": en}

    with ThreadPoolExecutor(max_workers=6) as pool:
        translated = list(pool.map(do_line, clean_lines))

    res = {"ok": True, "lines": translated}
    save_json_file(cpath, res)
    return res


GUTENBERG_LANG_NAMES = {
    "de": ("german", "deutsch"),
    "fr": ("french", "français"),
    "it": ("italian", "italiano"),
    "ru": ("russian", "русский"),
    "zh": ("chinese", "中文"),
}


def discover_gutenberg_ids(title: str):
    """Return top Project Gutenberg book ID candidates for a title."""
    try:
        u = "https://www.gutenberg.org/ebooks/search/?query=" + urllib.parse.quote(title)
        req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
        html = urllib.request.urlopen(req, timeout=8).read().decode("utf-8", "ignore")
        return list(dict.fromkeys(re.findall(r'href="/ebooks/(\d+)"', html)))[:5]
    except Exception:
        return []


def download_gutenberg_raw(gid: str):
    txt_path = NOVEL_CACHE_DIR / f"pg_{gid}.txt"
    if txt_path.exists() and txt_path.stat().st_size > 500:
        return txt_path.read_text(encoding="utf-8", errors="ignore")
    urls = [
        f"https://www.gutenberg.org/cache/epub/{gid}/pg{gid}.txt",
        f"https://www.gutenberg.org/files/{gid}/{gid}-0.txt",
    ]
    for u in urls:
        try:
            req = urllib.request.Request(u, headers={"User-Agent": USER_AGENT})
            raw_text = urllib.request.urlopen(req, timeout=12).read().decode("utf-8", errors="ignore")
            if len(raw_text) > 500:
                txt_path.write_text(raw_text, encoding="utf-8")
                return raw_text
        except Exception:
            continue
    return ""


def gutenberg_matches_lang(raw_text: str, lang: str) -> bool:
    """Ensure the fetched Gutenberg edition is truly in the target language (NOT an English translation!)."""
    if not lang or lang not in GUTENBERG_LANG_NAMES:
        return True
    head = raw_text[:3500].lower()
    m = re.search(r"language:\s*([^\r\n]+)", head)
    if m:
        declared = m.group(1).strip().lower()
        expected = GUTENBERG_LANG_NAMES[lang]
        return any(tok in declared for tok in expected)
    return True


def fetch_gutenberg_novel_page(gutenberg_id: str, page: int = 1, title: str = "", lang: str = "de"):
    """Fetch & paginate a FULL public-domain classic novel in its TRUE ORIGINAL LANGUAGE + parallel AR/EN translation."""
    gid = (gutenberg_id or "").strip()
    raw_text = ""

    if gid.isdigit():
        cand = download_gutenberg_raw(gid)
        if cand and gutenberg_matches_lang(cand, lang):
            raw_text = cand
        else:
            gid = ""  # Reject wrong-language (e.g. English translation) edition!

    if not raw_text and title:
        for orig_gid in discover_gutenberg_ids(title):
            if orig_gid and orig_gid.isdigit():
                cand = download_gutenberg_raw(orig_gid)
                if cand and gutenberg_matches_lang(cand, lang):
                    gid = orig_gid
                    raw_text = cand
                    break

    if not raw_text:
        return {"ok": False, "error": "Could not locate original-language public-domain text"}

    # Strip standard Project Gutenberg header & footer
    start_m = re.search(r"\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK.*?\*\*\*", raw_text, re.I)
    if start_m:
        raw_text = raw_text[start_m.end():]
    end_m = re.search(r"\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK.*", raw_text, re.I)
    if end_m:
        raw_text = raw_text[:end_m.start()]

    # Clean into readable dense literary paragraphs, strictly filtering out transcriber notes, typo lists & TOC!
    skip_re = re.compile(
        r"(produced by|transcriber|project gutenberg|e-?text prepared|this ebook|scanned by|updated editions|"
        r"copyright|isbn|table of contents|list of illustrations|untitled illustration|following typos|"
        r"missing punctuation|typo|nota del|avvertenza|convenzioni|corsivo|grassetto|chap\.\s*page|inhalt|sommaire)",
        re.I,
    )
    raw_paras = [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\r?\n\s*\r?\n", raw_text)]
    paras = [
        p for p in raw_paras
        if len(p) >= 85
        and not p.isupper()
        and not skip_re.search(p)
        and p.count("_") < 6
        and not re.match(r"^(chapter|chapitre|capitolo|kapitel|глава|indice|contents)\b", p, re.I)
    ]
    if not paras:
        paras = [p for p in raw_paras if len(p) >= 35 and not skip_re.search(p)]

    # Group into dense tall hardcover volume pages (5 paragraphs per page!)
    per_page = 5
    total_pages = max(1, (len(paras) + per_page - 1) // per_page)
    safe_page = min(max(1, page), total_pages)
    slice_paras = paras[(safe_page - 1) * per_page : safe_page * per_page]

    # Parallel Arabic & English literary translation for the right page
    tr = translate_lines_batch(slice_paras, lang)
    ar_paras = [x["ar"] for x in tr.get("lines", [])]
    en_paras = [x["en"] for x in tr.get("lines", [])]

    return {
        "ok": True,
        "gutenbergId": gid,
        "page": safe_page,
        "totalPages": total_pages,
        "paragraphs": slice_paras,
        "arParagraphs": ar_paras,
        "enParagraphs": en_paras,
    }


def fetch_youtube_captions(video_id: str, lang: str = "fr"):
    """Fetch real timed subtitles for ANY YouTube video + translate to Arabic & English (Language Reactor style)."""
    vid = re.sub(r"[^A-Za-z0-9_-]", "", (video_id or "").strip())[:11]
    if len(vid) != 11:
        return {"ok": False, "error": "Invalid YouTube video ID", "lines": []}

    cpath = SONG_CACHE_DIR / f"ytcap_{vid}_{lang}.json"
    if cpath.exists():
        cached = load_json_file(cpath, None)
        if cached and cached.get("lines"):
            return cached

    lines = []
    title = ""
    try:
        u = f"https://www.youtube.com/watch?v={vid}"
        req = urllib.request.Request(
            u,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36",
                "Accept-Language": "en-US,en;q=0.9",
            },
        )
        html = urllib.request.urlopen(req, timeout=10).read().decode("utf-8", "ignore")
        tm = re.search(r"<title>(.*?)</title>", html, re.S)
        if tm:
            title = html_lib.unescape(tm.group(1)).replace(" - YouTube", "").strip()

        m = re.search(r'"captionTracks":(\[.*?\])', html)
        if m:
            tracks = json.loads(m.group(1))
            chosen = None
            for tr in tracks:
                lc = (tr.get("languageCode") or "").lower()
                if lc == lang or lc.startswith(lang + "-"):
                    chosen = tr
                    break
            if not chosen and tracks:
                chosen = tracks[0]
            if chosen and chosen.get("baseUrl"):
                cap_url = chosen["baseUrl"] + "&fmt=json3"
                cap_raw = urllib.request.urlopen(urllib.request.Request(cap_url, headers={"User-Agent": USER_AGENT}), timeout=10).read().decode("utf-8", "ignore")
                cap_json = json.loads(cap_raw)
                for ev in (cap_json.get("events") or []):
                    segs = ev.get("segs") or []
                    txt = "".join(s.get("utf8", "") for s in segs).replace("\n", " ").strip()
                    if not txt or len(txt) < 2:
                        continue
                    t_sec = round((ev.get("tStartMs") or 0) / 1000.0, 2)
                    dur_sec = round((ev.get("dDurationMs") or 3200) / 1000.0, 2)
                    lines.append({"time": t_sec, "end": round(t_sec + max(1.2, dur_sec), 2), "text": txt})
                    if len(lines) >= 36:
                        break
    except Exception:
        pass

    if lines:
        tr = translate_lines_batch([x["text"] for x in lines], lang)
        tr_rows = tr.get("lines") or []
        for idx, item in enumerate(lines):
            if idx < len(tr_rows):
                item["ar"] = tr_rows[idx].get("ar") or ""
                item["en"] = tr_rows[idx].get("en") or ""
        out = {"ok": True, "videoId": vid, "title": title, "lines": lines}
        save_json_file(cpath, out)
        return out

    return {"ok": True, "videoId": vid, "title": title, "lines": [], "note": "no_captions"}


def translate_to_all_5(text: str):
    """Translate any Arabic or English phrase into all 5 target languages in parallel."""
    clean = (text or "").strip()
    is_ar = bool(re.search(r"[\u0600-\u06FF]", clean))
    src = "ar" if is_ar else "en"
    targets = ["de", "zh", "ru", "fr", "it"]

    def do_one(tgt):
        tr = mymemory_translate(clean, src, tgt) or ""
        syl, stress = heuristic_syllables(tr, tgt)
        return tgt, {"text": tr, "syllables": syl, "stress": stress}

    out = {}
    with ThreadPoolExecutor(max_workers=5) as pool:
        for k, v in pool.map(do_one, targets):
            out[k] = v
    return {"ok": True, "query": clean, "sourceLang": src, "translations": out}


def call_optional_ai_tutor(question: str, lang: str, provider: str, api_key: str):
    """Optional flexible AI tutor gateway using user's own OpenAI or Gemini API key."""
    sys_msg = f"You are an expert polyglot tutor for Quinque Linguae (German, Mandarin, Russian, French, Italian). Answer concisely in Arabic with clear examples for language '{lang}'."
    try:
        if provider == "gemini":
            u = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={urllib.parse.quote(api_key)}"
            body = json.dumps({"contents": [{"parts": [{"text": sys_msg + "\n\nUser: " + question}]}]}).encode("utf-8")
            req = urllib.request.Request(u, data=body, headers={"Content-Type": "application/json", "User-Agent": USER_AGENT})
            res = json.loads(urllib.request.urlopen(req, timeout=18).read().decode("utf-8"))
            txt = res["candidates"][0]["content"]["parts"][0]["text"]
            return {"ok": True, "reply": txt}
        else:
            u = "https://api.openai.com/v1/chat/completions"
            body = json.dumps({
                "model": "gpt-4o-mini",
                "messages": [{"role": "system", "content": sys_msg}, {"role": "user", "content": question}],
                "max_tokens": 420,
            }).encode("utf-8")
            req = urllib.request.Request(u, data=body, headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}", "User-Agent": USER_AGENT})
            res = json.loads(urllib.request.urlopen(req, timeout=18).read().decode("utf-8"))
            txt = res["choices"][0]["message"]["content"]
            return {"ok": True, "reply": txt}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


_RATE_LOCK = threading.Lock()
_RATE_BUCKETS = {}

OFFICIAL_UNI_PDF_URLS = [
    "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
    "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf",
    "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf",
    "https://www.cl.cam.ac.uk/archive/rja14/Papers/SEv3.pdf",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-integrity.pdf",
]


def _precache_all_official_pdfs():
    """Download & verify all 9 official academic PDF textbooks locally for 100% offline study."""
    for url in OFFICIAL_UNI_PDF_URLS:
        try:
            key = hashlib.sha256(url.encode("utf-8")).hexdigest()[:24]
            pdf_path = UNI_BOOKS_DIR / f"{key}.pdf"
            if pdf_path.exists() and pdf_path.stat().st_size > 10240:
                continue
            req = urllib.request.Request(
                url,
                headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15"},
            )
            with urllib.request.urlopen(req, timeout=45) as resp:
                data = resp.read(65 * 1024 * 1024)
            if data and data[:5].startswith(b"%PDF"):
                pdf_path.write_bytes(data)
        except Exception:
            pass


class QuinqueHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def _is_blocked_static_path(self, path: str) -> bool:
        raw = urllib.parse.unquote(path or "/")
        if ".." in raw or "\\" in raw:
            return True
        parts = [p for p in raw.split("/") if p]
        # Block all dotfiles/hidden dirs (.audio_cache, .venv, .git, .env) & private server dirs
        if any(p.startswith(".") for p in parts):
            return True
        if parts and parts[0].lower() in ("scripts", "user_docs", "__pycache__"):
            return True
        low = raw.lower()
        blocked_exts = (".py", ".pyc", ".sh", ".db", ".sqlite", ".sqlite3", ".log", ".plist", ".env", ".key", ".pem")
        if any(low.endswith(ext) for ext in blocked_exts):
            return True
        return False

    def _check_rate_limit(self, limit_per_min: int = 180) -> bool:
        ip = (self.client_address[0] if self.client_address else "local")
        now = time.time()
        with _RATE_LOCK:
            arr = [t for t in _RATE_BUCKETS.get(ip, []) if now - t < 60.0]
            if len(arr) >= limit_per_min:
                _RATE_BUCKETS[ip] = arr
                return False
            arr.append(now)
            _RATE_BUCKETS[ip] = arr
        return True

    def _is_trusted_origin(self, origin: str) -> bool:
        if not origin:
            return False
        o_low = origin.strip().lower().rstrip("/")
        if o_low == "https://1rqfaisal.github.io":
            return True
        parsed_o = urllib.parse.urlparse(o_low)
        o_host = (parsed_o.netloc or "").lower()
        return o_host.startswith("localhost:") or o_host.startswith("127.0.0.1:") or o_host in ("localhost", "127.0.0.1")

    def _check_same_origin_post(self) -> bool:
        origin = (self.headers.get("Origin") or "").strip()
        if not origin:
            return True
        host = (self.headers.get("Host") or "").strip().lower()
        o_host = (urllib.parse.urlparse(origin).netloc or "").lower()
        return (o_host == host) or self._is_trusted_origin(origin)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def end_headers(self):
        origin = (self.headers.get("Origin") or "").strip()
        if self._is_trusted_origin(origin):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
            self.send_header("Access-Control-Expose-Headers", "X-Audio-Source, X-Audio-Speaker")
            self.send_header("Access-Control-Allow-Private-Network", "true")
            self.send_header("Vary", "Origin")
        if not self.path.startswith("/api/tts?"):
            self.send_header("Cache-Control", "no-cache")
        # OWASP Security Hardening Headers (v56)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "geolocation=(), payment=(), usb=()")
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("X-XSS-Protection", "1; mode=block")
        super().end_headers()

    def send_json(self, code: int, obj) -> None:
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_audio_bytes(self, audio_bytes: bytes, mime: str, source: str, speaker: str) -> None:
        total = len(audio_bytes)
        range_hdr = self.headers.get("Range")
        start, end = 0, total - 1
        status = 200

        if range_hdr and range_hdr.startswith("bytes="):
            try:
                spec = range_hdr.split("=", 1)[1].split(",")[0].strip()
                s_str, e_str = spec.split("-", 1)
                if s_str:
                    start = int(s_str)
                if e_str:
                    end = min(int(e_str), total - 1)
                elif not s_str:
                    start = max(0, total - int(e_str))
                if 0 <= start <= end < total:
                    status = 206
            except Exception:
                start, end, status = 0, total - 1, 200

        chunk = audio_bytes[start : end + 1]
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Accept-Ranges", "bytes")
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{total}")
        self.send_header("Content-Length", str(len(chunk)))
        self.send_header("X-Audio-Source", source)
        self.send_header("X-Audio-Speaker", urllib.parse.quote(speaker))
        self.send_header("Access-Control-Expose-Headers", "X-Audio-Source, X-Audio-Speaker")
        self.send_header("Cache-Control", "public, max-age=31536000")
        self.end_headers()
        self.wfile.write(chunk)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if not parsed.path.startswith("/api/") and self._is_blocked_static_path(parsed.path):
            self.send_json(403, {"ok": False, "error": "Forbidden"})
            return
        if parsed.path.startswith("/api/") and not self._check_rate_limit(240):
            self.send_json(429, {"ok": False, "error": "Rate limit exceeded"})
            return

        if parsed.path == "/api/tts/status":
            manifest = load_json_file(HUMAN_MANIFEST_PATH, {})
            self.send_json(200, {
                "ok": True,
                "engine": "human-first-neural-backup",
                "humanSources": ["local-custom", "tatoeba", "lingua-libre"],
                "customCount": len(manifest),
                "voices": NEURAL_VOICES,
            })
            return

        if parsed.path == "/api/tts/info":
            params = urllib.parse.parse_qs(parsed.query)
            text = (params.get("text", [""])[0] or "").strip()
            lang = (params.get("lang", ["de-DE"])[0] or "de-DE").strip()
            gender = (params.get("gender", ["female"])[0] or "female").strip()
            prefer_human = (params.get("prefer_human", ["1"])[0] or "1") != "0"
            human_only = (params.get("human_only", ["0"])[0] or "0") == "1"
            prefix = lang.split("-")[0].lower()
            if prefer_human:
                hit = find_or_fetch_human_audio(prefix, text)
                if hit:
                    _, _, src, spk = hit
                    self.send_json(200, {"ok": True, "source": src, "speaker": spk, "isHuman": True})
                    return
            if human_only:
                self.send_json(404, {"ok": False, "reason": "no_human_recording"})
                return
            pack = NEURAL_VOICES.get(prefix, NEURAL_VOICES["de"])
            spk = pack["label_m"] if gender == "male" else pack["label_f"]
            self.send_json(200, {"ok": True, "source": "neural-backup", "speaker": f"{spk} (Neural Backup)", "isHuman": False})
            return

        if parsed.path == "/api/lookup":
            params = urllib.parse.parse_qs(parsed.query)
            word = (params.get("word", [""])[0] or "").strip()
            lang = (params.get("lang", ["de"])[0] or "de").split("-")[0].lower()
            if not word or len(word) > 120:
                self.send_json(400, {"ok": False, "error": "Invalid lookup query"})
                return
            self.send_json(200, lookup_word_online(lang, word))
            return

        if parsed.path == "/api/song_preview":
            params = urllib.parse.parse_qs(parsed.query)
            term = (params.get("term", [""])[0] or "").strip()
            lang = (params.get("lang", ["fr"])[0] or "fr").split("-")[0].lower()
            if not term:
                self.send_json(400, {"ok": False, "error": "Missing term"})
                return
            self.send_json(200, fetch_song_preview(term, lang))
            return

        if parsed.path == "/api/song_full":
            params = urllib.parse.parse_qs(parsed.query)
            term = (params.get("term", [""])[0] or "").strip()
            artist = (params.get("artist", [""])[0] or "").strip()
            lang = (params.get("lang", ["fr"])[0] or "fr").split("-")[0].lower()
            if not term:
                self.send_json(400, {"ok": False, "error": "Missing term"})
                return
            self.send_json(200, fetch_song_full(term, artist, lang))
            return

        if parsed.path == "/api/song_search":
            params = urllib.parse.parse_qs(parsed.query)
            q = (params.get("q", [""])[0] or "").strip()
            lang = (params.get("lang", [""])[0] or "").split("-")[0].lower()
            if not q:
                self.send_json(400, {"ok": False, "error": "Missing q"})
                return
            self.send_json(200, search_songs_global(q, lang))
            return

        if parsed.path == "/api/novel":
            params = urllib.parse.parse_qs(parsed.query)
            gid = (params.get("gutenberg_id", [""])[0] or "").strip()
            title = (params.get("title", [""])[0] or "").strip()
            lang = (params.get("lang", ["de"])[0] or "de").split("-")[0].lower()
            try:
                page = max(1, int(params.get("page", ["1"])[0]))
            except ValueError:
                page = 1
            if not gid.isdigit() and not title:
                self.send_json(400, {"ok": False, "error": "Invalid gutenberg_id or title"})
                return
            self.send_json(200, fetch_gutenberg_novel_page(gid, page, title, lang))
            return

        if parsed.path == "/api/yt_captions":
            params = urllib.parse.parse_qs(parsed.query)
            vid = (params.get("v", [""])[0] or "").strip()
            lang = (params.get("lang", ["fr"])[0] or "fr").split("-")[0].lower()
            self.send_json(200, fetch_youtube_captions(vid, lang))
            return

        if parsed.path == "/api/translate_all":
            params = urllib.parse.parse_qs(parsed.query)
            text = (params.get("text", [""])[0] or "").strip()
            if not text or len(text) > 220:
                self.send_json(400, {"ok": False, "error": "Invalid text"})
                return
            self.send_json(200, translate_to_all_5(text))
            return

        if parsed.path == "/api/audio/custom":
            manifest = load_json_file(HUMAN_MANIFEST_PATH, {})
            items = [{"key": k, **v} for k, v in manifest.items()]
            self.send_json(200, {"ok": True, "items": items})
            return

        if parsed.path == "/api/tts":
            params = urllib.parse.parse_qs(parsed.query)
            text = (params.get("text", [""])[0] or "").strip()
            lang = (params.get("lang", ["de-DE"])[0] or "de-DE").strip()
            gender = (params.get("gender", ["female"])[0] or "female").strip()
            human_only = (params.get("human_only", ["0"])[0] or "0") == "1"
            prefer_human = (params.get("prefer_human", ["1"])[0] or "1") != "0"
            try:
                rate_val = float(params.get("rate", ["1.0"])[0])
            except ValueError:
                rate_val = 1.0

            if not text or len(text) > 500:
                self.send_error(400, "Invalid text parameter")
                return

            prefix = lang.split("-")[0].lower()

            # 1) Try Real Human Recording First!
            if prefer_human:
                human_hit = find_or_fetch_human_audio(prefix, text)
                if human_hit:
                    file_path, mime, source, speaker = human_hit
                    self.send_audio_bytes(file_path.read_bytes(), mime, source, speaker)
                    return

            if human_only:
                self.send_json(404, {"ok": False, "reason": "no_human_recording"})
                return

            # 1B) Try Local 100% Offline Neural Engines on Apple M2:
            # - Gradium Phonon (15 languages, 0.37s on M2 CPU, 24kHz WAV)
            # - Kokoro-82M v1.1 INT8 (Chinese Mandarin) & Piper Neural Irina (Russian)
            if _ptts_mod is not None and prefix in PHONON_LANG_MODELS:
                try:
                    ph_wav = synthesize_phonon_wav(text, prefix)
                    if ph_wav and ph_wav.exists():
                        self.send_audio_bytes(ph_wav.read_bytes(), "audio/wav", "phonon-local", f"Gradium Phonon ({prefix.upper()} 24kHz)")
                        return
                except Exception:
                    pass
            if _sherpa_mod is not None and prefix in ("zh", "ru"):
                try:
                    sh_wav, sh_lbl = synthesize_sherpa_zh_ru_wav(text, prefix, gender, rate_val)
                    if sh_wav and sh_wav.exists():
                        self.send_audio_bytes(sh_wav.read_bytes(), "audio/wav", "sherpa-local", sh_lbl)
                        return
                except Exception:
                    pass

            # 2) Fallback: Studio Neural HD Backup (supports regional dialect override)
            dialect = (params.get("dialect", [""])[0] or "").strip()
            voice = DIALECT_VOICES.get(dialect) or resolve_neural_voice(lang, gender)
            rate_str = rate_to_edge_str(rate_val)
            cache_key = hashlib.sha256(f"{voice}|{rate_str}|{text}".encode("utf-8")).hexdigest()[:28]
            mp3_path = CACHE_DIR / f"{cache_key}.mp3"

            try:
                if not mp3_path.exists() or mp3_path.stat().st_size == 0:
                    asyncio.run(synthesize_neural_mp3(text, voice, rate_str, mp3_path))
                pack = NEURAL_VOICES.get(prefix, NEURAL_VOICES["de"])
                spk = pack["label_m"] if gender == "male" else pack["label_f"]
                self.send_audio_bytes(mp3_path.read_bytes(), "audio/mpeg", "neural-backup", f"{spk} (Neural Backup)")
            except Exception as exc:
                self.send_json(502, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/uni_pdf":
            params = urllib.parse.parse_qs(parsed.query)
            target_url = (params.get("url", [""])[0] or "").strip()
            allowed_hosts = {
                "nvlpubs.nist.gov", "csrc.nist.gov", "www.cl.cam.ac.uk", "cl.cam.ac.uk",
                "pages.cs.wisc.edu", "css.csail.mit.edu", "ocw.mit.edu",
                "toc.cryptobook.us", "www.bsi.bund.de", "nca.gov.sa",
                "fa24.cs161.org", "sp25.cs161.org", "textbook.cs161.org"
            }
            u = urllib.parse.urlparse(target_url)
            if u.scheme not in {"http", "https"} or (u.hostname or "").lower() not in allowed_hosts:
                self.send_json(400, {"ok": False, "error": "Unsupported academic PDF host"})
                return
            key = hashlib.sha256(target_url.encode("utf-8")).hexdigest()[:24]
            pdf_path = UNI_BOOKS_DIR / f"{key}.pdf"
            try:
                if not pdf_path.exists() or pdf_path.stat().st_size < 1024:
                    req = urllib.request.Request(
                        target_url,
                        headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15"}
                    )
                    with urllib.request.urlopen(req, timeout=35) as resp:
                        data = resp.read(65 * 1024 * 1024)
                    if not data or not data[:5].startswith(b"%PDF"):
                        self.send_json(502, {"ok": False, "error": "Upstream URL did not return a direct PDF"})
                        return
                    pdf_path.write_bytes(data)
                pdf_bytes = pdf_path.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "application/pdf")
                self.send_header("Content-Disposition", "inline")
                self.send_header("Content-Length", str(len(pdf_bytes)))
                self.send_header("Cache-Control", "public, max-age=86400")
                self.end_headers()
                self.wfile.write(pdf_bytes)
            except Exception as exc:
                self.send_json(502, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/network_info":
            self.send_json(200, madar_mobile_api.get_network_info(PORT))
            return

        if parsed.path == "/api/widget/university":
            synced = load_json_file(SYNC_STATE_PATH, {})
            self.send_json(200, madar_mobile_api.build_university_widget_payload(synced))
            return

        if parsed.path == "/api/widget/languages":
            synced = load_json_file(SYNC_STATE_PATH, {})
            self.send_json(200, madar_mobile_api.build_languages_widget_payload(synced))
            return

        if parsed.path == "/api/calendar/madar_2027.ics":
            synced = load_json_file(SYNC_STATE_PATH, {})
            ics_bytes = madar_mobile_api.build_ics_calendar(synced)
            self.send_response(200)
            self.send_header("Content-Type", "text/calendar; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="madar_2027_schedule.ics"')
            self.send_header("Content-Length", str(len(ics_bytes)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(ics_bytes)
            return

        if parsed.path == "/api/calendar/madar_languages_2027.ics":
            ics_bytes = madar_mobile_api.build_languages_ics_calendar()
            self.send_response(200)
            self.send_header("Content-Type", "text/calendar; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="madar_languages_2027.ics"')
            self.send_header("Content-Length", str(len(ics_bytes)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(ics_bytes)
            return

        if parsed.path in ("/api/widget/scriptable_uni.js", "/api/widget/scriptable_lang.js"):
            net = madar_mobile_api.get_network_info(PORT)
            host_hdr = self.headers.get("Host") or ""
            base_url = f"http://{host_hdr}" if host_hdr and not host_hdr.startswith("localhost") and not host_hdr.startswith("127.") else net["lanUrl"]
            if parsed.path.endswith("uni.js"):
                js_code = madar_mobile_api.build_scriptable_uni_widget(base_url)
                fname = "MADAR_University_Widget.js"
            else:
                js_code = madar_mobile_api.build_scriptable_lang_widget(base_url)
                fname = "MADAR_Daily_Languages_Widget.js"
            raw = js_code.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript; charset=utf-8")
            self.send_header("Content-Disposition", f'attachment; filename="{fname}"')
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)
            return

        # ==================== MADAR OS v48 GET ENDPOINTS ====================
        if parsed.path == "/api/vault/pull":
            self.send_json(200, madar_os_api.vault_pull())
            return

        if parsed.path == "/api/docs/list":
            self.send_json(200, madar_os_api.docs_list())
            return

        if parsed.path.startswith("/api/docs/file/"):
            fname = urllib.parse.unquote(parsed.path.split("/api/docs/file/", 1)[1])
            fp = madar_os_api.docs_get_path(fname)
            if not fp:
                self.send_json(404, {"ok": False, "error": "Document not found"})
                return
            data = fp.read_bytes()
            ext = fp.suffix.lower()
            ctype = "application/pdf" if ext == ".pdf" else ("image/png" if ext == ".png" else ("image/jpeg" if ext in (".jpg", ".jpeg") else "text/plain; charset=utf-8"))
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return

        if parsed.path.startswith("/api/briefing/file/"):
            fname = urllib.parse.unquote(parsed.path.split("/api/briefing/file/", 1)[1])
            fp = madar_os_api.briefing_get_path(fname)
            if not fp:
                self.send_json(404, {"ok": False, "error": "Briefing audio not found"})
                return
            data = fp.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Accept-Ranges", "bytes")
            self.end_headers()
            self.wfile.write(data)
            return

        if parsed.path == "/api/system/status":
            self.send_json(200, madar_os_api.get_system_status(PORT))
            return

        if parsed.path == "/api/intel/cyber":
            self.send_json(200, madar_os_api.get_cyber_intel())
            return

        if parsed.path == "/api/intel/news":
            self.send_json(200, madar_os_api.get_lang_news())
            return

        if parsed.path == "/api/knowledge/list":
            self.send_json(200, madar_os_api.knowledge_list())
            return

        if parsed.path == "/api/novels/status":
            cached = [p.stem for p in NOVEL_CACHE_DIR.glob("*.json") if p.stat().st_size > 200]
            self.send_json(200, {"ok": True, "cachedCount": len(cached), "cachedIds": cached[:200]})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if not self._check_rate_limit(120):
            self.send_json(429, {"ok": False, "error": "Rate limit exceeded"})
            return
        if not self._check_same_origin_post():
            self.send_json(403, {"ok": False, "error": "Cross-origin POST blocked (CSRF protection)"})
            return
        if parsed.path == "/api/sync/state":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                cur = load_json_file(SYNC_STATE_PATH, {})
                if isinstance(payload, dict):
                    cur.update(payload)
                    save_json_file(SYNC_STATE_PATH, cur)
                self.send_json(200, {"ok": True})
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        # ==================== MADAR OS v48 POST ENDPOINTS ====================
        if parsed.path == "/api/vault/push":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                res = madar_os_api.vault_push(payload.get("items") or {}, payload.get("device") or "web")
                self.send_json(200, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/docs/upload":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 35 * 1024 * 1024:
                    self.send_json(400, {"ok": False, "error": "Invalid file size"})
                    return
                payload = json.loads(self.rfile.read(length).decode("utf-8"))
                res = madar_os_api.docs_upload(
                    payload.get("filename") or "lecture.pdf",
                    payload.get("course") or "GENERAL",
                    payload.get("dataBase64") or "",
                    payload.get("notes") or "",
                )
                self.send_json(200 if res.get("ok") else 400, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/docs/delete":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                self.send_json(200, madar_os_api.docs_delete(payload.get("id") or ""))
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/system/cache_fonts":
            self.send_json(200, madar_os_api.cache_offline_fonts())
            return

        if parsed.path == "/api/system/backup_icloud":
            self.send_json(200, madar_os_api.backup_to_icloud())
            return

        if parsed.path == "/api/briefing/generate":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                res = madar_os_api.generate_daily_briefing_mp3(
                    payload.get("script") or "",
                    payload.get("realm") or "both",
                )
                self.send_json(200, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/ai/chat":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                res = madar_os_api.ai_chat(
                    payload.get("prompt") or "",
                    payload.get("persona") or "ciso",
                    payload.get("geminiKey") or "",
                    payload.get("history") or [],
                    payload.get("groqKey") or "",
                )
                self.send_json(200 if res.get("ok") else 400, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/en/grade_essay":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                res = madar_os_api.grade_english_essay(
                    payload.get("text") or "",
                    payload.get("promptTitle") or "",
                    payload.get("geminiKey") or "",
                    payload.get("groqKey") or "",
                )
                self.send_json(200 if res.get("ok") else 400, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/speech/assess":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                res = madar_os_api.assess_pronunciation(
                    payload.get("target") or "",
                    payload.get("spoken") or "",
                    payload.get("lang") or "en",
                    payload.get("azureKey") or "",
                    payload.get("azureRegion") or "",
                )
                self.send_json(200 if res.get("ok") else 400, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/knowledge/save":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                res = madar_os_api.knowledge_save(
                    payload.get("domain") or "",
                    payload.get("title") or "",
                    payload.get("body") or "",
                    payload.get("links") or "",
                )
                self.send_json(200 if res.get("ok") else 400, res)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/knowledge/delete":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                self.send_json(200, madar_os_api.knowledge_delete(payload.get("id") or ""))
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/novels/precache_pack":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                books = (payload.get("books") or [])[:25]

                def _cache_books():
                    for b in books:
                        try:
                            gid = str(b.get("gid") or "").strip()
                            title = str(b.get("title") or "").strip()
                            lang = str(b.get("lang") or "de").strip()
                            if gid.isdigit() or title:
                                fetch_gutenberg_novel_page(gid, 1, title, lang)
                        except Exception:
                            pass

                threading.Thread(target=_cache_books, daemon=True).start()
                self.send_json(200, {"ok": True, "queued": len(books)})
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/ocr_image":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 14 * 1024 * 1024:
                    self.send_json(400, {"ok": False, "error": "Image too large (max 10MB)"})
                    return
                payload = json.loads(self.rfile.read(length).decode("utf-8"))
                b64 = str(payload.get("dataBase64") or "").strip()
                lang = (payload.get("lang") or "de").split("-")[0].lower()
                if "," in b64:
                    b64 = b64.split(",", 1)[1]
                raw_img = base64.b64decode(b64)
                tmp_path = CACHE_DIR / f"ocr_tmp_{int(time.time() * 1000)}.img"
                tmp_path.write_bytes(raw_img)
                ocr_bin = CACHE_DIR / "vision_ocr"
                lang_map = {"de": "de-DE", "fr": "fr-FR", "it": "it-IT", "ru": "ru-RU", "zh": "zh-Hans", "en": "en-US", "ar": "ar-SA"}
                lang_hint = lang_map.get(lang, "de-DE")
                try:
                    proc = subprocess.run([str(ocr_bin), str(tmp_path), lang_hint], capture_output=True, text=True, timeout=45)
                    raw_lines = [ln.strip() for ln in (proc.stdout or "").splitlines() if len(ln.strip()) >= 2][:24]
                finally:
                    try:
                        tmp_path.unlink()
                    except Exception:
                        pass
                if not raw_lines:
                    self.send_json(200, {"ok": True, "lines": [], "note": "No text detected in image"})
                    return
                tr = translate_lines_batch(raw_lines, lang)
                self.send_json(200, {"ok": True, "lang": lang, "lines": tr.get("lines") or []})
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/tts/preload":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                items = (payload.get("items") or [])[:30]
                prefer_human = bool(payload.get("prefer_human", True))
                human_only = bool(payload.get("human_only", False))

                def warm_one(it):
                    txt = (it.get("text") or "").strip()
                    lang = (it.get("lang") or "de-DE").strip()
                    gender = (it.get("gender") or "female").strip()
                    if not txt:
                        return False
                    pfx = lang.split("-")[0].lower()
                    if prefer_human:
                        hit = find_or_fetch_human_audio(pfx, txt)
                        if hit:
                            return True
                    if human_only:
                        return False
                    voice = resolve_neural_voice(lang, gender)
                    rate_str = rate_to_edge_str(1.0)
                    ck = hashlib.sha256(f"{voice}|{rate_str}|{txt}".encode("utf-8")).hexdigest()[:28]
                    mp3 = CACHE_DIR / f"{ck}.mp3"
                    if not mp3.exists() or mp3.stat().st_size == 0:
                        asyncio.run(synthesize_neural_mp3(txt, voice, rate_str, mp3))
                    return True

                with ThreadPoolExecutor(max_workers=6) as pool:
                    list(pool.map(warm_one, items))
                self.send_json(200, {"ok": True, "warmed": len(items)})
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/audio/config":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                cfg = load_json_file(SERVER_CONFIG_PATH, {})
                if "forvoApiKey" in payload:
                    cfg["forvoApiKey"] = str(payload.get("forvoApiKey") or "").strip()
                if "hfToken" in payload:
                    hf_tok = str(payload.get("hfToken") or "").strip()
                    cfg["hfToken"] = hf_tok
                    if hf_tok:
                        os.environ["HF_TOKEN"] = hf_tok
                save_json_file(SERVER_CONFIG_PATH, cfg)
                try:
                    os.chmod(SERVER_CONFIG_PATH, 0o600)
                except Exception:
                    pass
                # Clear negative misses so Forvo can be queried for previously missed words
                if cfg.get("forvoApiKey") and MISS_CACHE_PATH.exists():
                    MISS_CACHE_PATH.unlink()
                self.send_json(200, {
                    "ok": True,
                    "hasForvoKey": bool(cfg.get("forvoApiKey")),
                    "hfConfigured": bool(cfg.get("hfToken") or os.environ.get("HF_TOKEN")),
                    "phononInstalled": bool(_ptts_mod is not None),
                })
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/phonon/synth":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                txt = (payload.get("text") or "").strip()
                lang = (payload.get("lang") or "en").strip()
                hf_tok = (payload.get("hfToken") or "").strip()
                gender = (payload.get("gender") or "female").strip()
                if not txt:
                    self.send_json(400, {"ok": False, "error": "Missing text"})
                    return
                pfx = lang.split("-")[0].lower()
                wav_path = None
                src_hdr = "gradium-phonon-local"
                spk_hdr = f"Gradium Phonon ({pfx.upper()} 24kHz M2)"
                if pfx in ("zh", "ru") and _sherpa_mod is not None:
                    wav_path, spk_hdr = synthesize_sherpa_zh_ru_wav(txt, pfx, gender, 1.0)
                    src_hdr = "sherpa-local"
                elif _ptts_mod is not None and pfx in PHONON_LANG_MODELS:
                    wav_path = synthesize_phonon_wav(txt, lang, hf_tok)
                if not wav_path or not wav_path.exists():
                    self.send_json(503, {"ok": False, "error": "Offline TTS engine not ready for this language"})
                    return
                data = wav_path.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "audio/wav")
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "public, max-age=86400")
                self.send_header("X-Audio-Source", src_hdr)
                self.send_header("X-Audio-Speaker", spk_hdr)
                self.end_headers()
                self.wfile.write(data)
            except Exception as exc:
                self.send_json(503, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/translate_lines":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                lines = payload.get("lines") or []
                lang = (payload.get("lang") or "fr").split("-")[0].lower()
                self.send_json(200, translate_lines_batch(lines, lang))
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path == "/api/ai_tutor":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                payload = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
                question = (payload.get("question") or payload.get("prompt") or "").strip()
                lang = (payload.get("lang") or "de").strip()
                provider = (payload.get("provider") or "openai").strip().lower()
                api_key = (payload.get("apiKey") or "").strip()
                if not question or not api_key:
                    self.send_json(400, {"ok": False, "error": "Missing question or API key"})
                    return
                self.send_json(200, call_optional_ai_tutor(question, lang, provider, api_key))
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return

        if parsed.path != "/api/audio/upload":
            self.send_error(404, "Not found")
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 12 * 1024 * 1024:
                self.send_json(400, {"ok": False, "error": "File too large (max 10MB)"})
                return
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            lang = (payload.get("lang") or "de").split("-")[0].lower()
            text = (payload.get("text") or "").strip()
            speaker = (payload.get("speaker") or "Human Native Speaker").strip()
            filename = (payload.get("filename") or "recording.mp3").strip()
            b64 = payload.get("dataBase64") or ""

            if lang not in TATOEBA_LANGS or not text or not b64:
                self.send_json(400, {"ok": False, "error": "Missing lang, text, or audio data"})
                return

            ext = Path(filename).suffix.lower()
            if ext not in {".mp3", ".wav", ".m4a", ".ogg", ".webm"}:
                ext = ".mp3"

            raw_bytes = base64.b64decode(b64)
            target_norm = norm_text(text)
            file_id = hashlib.sha256(f"{lang}|{target_norm}".encode("utf-8")).hexdigest()[:20]
            rel_path = f"{lang}/{file_id}{ext}"
            out_path = HUMAN_LOCAL_DIR / rel_path
            out_path.write_bytes(raw_bytes)

            manifest = load_json_file(HUMAN_MANIFEST_PATH, {})
            key = f"{lang}|{target_norm}"
            manifest[key] = {"lang": lang, "text": text, "speaker": speaker, "relPath": rel_path}
            save_json_file(HUMAN_MANIFEST_PATH, manifest)

            # Clear any prior miss entry
            misses = load_json_file(MISS_CACHE_PATH, {})
            if key in misses:
                del misses[key]
                save_json_file(MISS_CACHE_PATH, misses)

            self.send_json(200, {"ok": True, "key": key, "relPath": rel_path})
        except Exception as exc:
            self.send_json(500, {"ok": False, "error": str(exc)})


class DualStackThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True
    address_family = socket.AF_INET6

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


def main():
    # Automatically cache F9 offline fonts (.woff2) & all 9 official academic PDFs in background
    threading.Thread(target=madar_os_api.cache_offline_fonts, daemon=True).start()
    threading.Thread(target=_precache_all_official_pdfs, daemon=True).start()
    try:
        server = DualStackThreadingHTTPServer(("::", PORT), QuinqueHandler)
        print(f"Quinque Linguae Human-First Audio Server listening on http://localhost:{PORT}", flush=True)
    except OSError:
        class IPv4Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
            daemon_threads = True
            allow_reuse_address = True
        server = IPv4Server(("0.0.0.0", PORT), QuinqueHandler)
        print(f"Quinque Linguae Human-First Audio Server listening on http://127.0.0.1:{PORT}", flush=True)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()


if __name__ == "__main__":
    main()
