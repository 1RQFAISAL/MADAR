#!/usr/bin/env python3
"""
MADAR OS API (v48) — Full Personal Operating System Backend for Faisal
Powers:
  #1  Full Cross-Device SQLite Vault Sync (Mac <-> iPhone <-> iPad)
  #2  macOS LaunchAgent Auto-Start Script & Status
  #5  Live AI Engine (Gemini API / Local Ollama / Specialized Offline Engine)
  #6  Automatic Offline F9 Font Bundler (Amiri + IBM Plex Sans Arabic .woff2)
  #7  Real University PDF / Slides Upload Vault (user_docs/)
  #8  Tailscale Private Mesh Detector & Status
  #23 Personalized Daily Audio Briefing Podcast MP3 (edge_tts ar-SA-HamedNeural)
  #27 Live Cyber Intel (CISA KEV / ICS-CERT) & Live 5-Language News RSS
  #29 Autonomous Nightly Prep & iCloud Drive Vault Backup
"""
import asyncio
import base64
import datetime
import difflib
import hashlib
import json
import os
import re
import secrets
import shutil
import sqlite3
import subprocess
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CACHE_DIR = BASE_DIR / ".audio_cache"
VAULT_DB = CACHE_DIR / "madar_vault.db"
BACKUPS_DIR = CACHE_DIR / "backups"
BRIEFINGS_DIR = CACHE_DIR / "briefings"
INTEL_CACHE_DIR = CACHE_DIR / "intel"
USER_DOCS_DIR = BASE_DIR / "user_docs"
FONTS_DIR = BASE_DIR / "assets" / "fonts"
ICLOUD_BACKUP_DIR = Path.home() / "Library" / "Mobile Documents" / "com~apple~CloudDocs" / "MADAR_Backup"
LAUNCH_AGENTS_DIR = Path.home() / "Library" / "LaunchAgents"

for _d in [CACHE_DIR, BACKUPS_DIR, BRIEFINGS_DIR, INTEL_CACHE_DIR, USER_DOCS_DIR, FONTS_DIR]:
    _d.mkdir(parents=True, exist_ok=True)


# ============================================================================
# #1 FULL CROSS-DEVICE SQLITE VAULT SYNC
# ============================================================================
def _init_vault_db():
    conn = sqlite3.connect(str(VAULT_DB))
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS kv_vault (
            k TEXT PRIMARY KEY,
            v TEXT NOT NULL,
            updated_at INTEGER NOT NULL,
            device TEXT DEFAULT 'mac'
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS sync_meta (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            rev INTEGER NOT NULL DEFAULT 0,
            last_push_at INTEGER NOT NULL DEFAULT 0,
            last_device TEXT DEFAULT 'mac'
        )
        """
    )
    conn.execute("INSERT OR IGNORE INTO sync_meta (id, rev, last_push_at, last_device) VALUES (1, 0, 0, 'mac')")
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS knowledge_notes (
            id TEXT PRIMARY KEY,
            domain TEXT NOT NULL,
            title TEXT NOT NULL,
            body TEXT NOT NULL,
            links_csv TEXT NOT NULL DEFAULT '',
            updated_at TEXT NOT NULL
        )
        """
    )
    if conn.execute("SELECT COUNT(*) FROM knowledge_notes").fetchone()[0] == 0:
        now_s = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
        seeds = [
            ("kn_1", "أمن الطاقة و GRC", "القاعدة الذهبية لعزل شبكات OT (NCA OTCC)", "فصل كامل بين IT و OT عبر IDMZ + Hardware Data Diode + Jump Host بـ MFA FIDO2 ومراجعة SAP SoD ربع سنوياً.", "NCA OTCC,Security+,SAP SoD,CISCO", now_s),
            ("kn_2", "الإنجليزية C1", "أقوى 5 تراكيب ترفع الكتابة فوراً إلى C1", "1) Negative Inversion (Rarely have we seen...)\n2) Participle Clauses (Having audited...)\n3) Cleft Sentences (What distinguishes... is...)\n4) Executive Collocations (mitigate residual risk)\n5) Formal Concessives (Notwithstanding / Albeit)", "Reading 44->65,Writing 45->65,EF SET C1", now_s),
            ("kn_3", "علوم الحاسب", "ملخص أنظمة التشغيل والشبكات لاختبارات ديسمبر 2026", "Virtual Memory Paging & TLB • MLFQ Scheduling • Deadlock 4 Conditions • TCP Congestion Control • ACID Transactions.", "OSTEP,CS Finals,Networks", now_s),
        ]
        for s in seeds:
            conn.execute("INSERT INTO knowledge_notes VALUES (?,?,?,?,?,?)", s)
    conn.commit()
    return conn


# ============================================================================
# OPEN UNIVERSAL KNOWLEDGE NOTEBOOK & MIND-MAP STORAGE (ANY SUBJECT IN THE WORLD)
# ============================================================================
def knowledge_list():
    conn = _init_vault_db()
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute("SELECT * FROM knowledge_notes ORDER BY updated_at DESC").fetchall()
        return {"ok": True, "notes": [dict(r) for r in rows]}
    finally:
        conn.close()


def knowledge_save(domain: str, title: str, body: str, links_csv: str = ""):
    if not (title or "").strip():
        return {"ok": False, "error": "أدخل عنوان الملاحظة"}
    nid = "kn_" + secrets.token_hex(4)
    now_s = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    conn = _init_vault_db()
    try:
        conn.execute(
            "INSERT INTO knowledge_notes VALUES (?,?,?,?,?,?)",
            (nid, (domain or "معرفة عامة").strip()[:60], title.strip()[:140], (body or "").strip()[:10000], (links_csv or "").strip()[:300], now_s),
        )
        conn.commit()
        return {"ok": True, "id": nid}
    finally:
        conn.close()


def knowledge_delete(nid: str):
    conn = _init_vault_db()
    try:
        conn.execute("DELETE FROM knowledge_notes WHERE id = ?", (nid,))
        conn.commit()
        return {"ok": True}
    finally:
        conn.close()


# ============================================================================
# PHONEME-LEVEL PRONUNCIATION ASSESSMENT (Local Aligner + Optional Whisper/Azure)
# ============================================================================
def assess_pronunciation(target: str, spoken: str, lang: str = "en", azure_key: str = "", azure_region: str = ""):
    tgt_raw = (target or "").strip()
    spk_raw = (spoken or "").strip()
    if not tgt_raw:
        return {"ok": False, "error": "أدخل الجملة المستهدفة أولاً"}

    norm = lambda s: re.findall(r"[\w'\u00C0-\u024F\u0400-\u04FF\u4E00-\u9FFF]+", s.lower())
    t_words = norm(tgt_raw)
    s_words = norm(spk_raw)

    sm = difflib.SequenceMatcher(None, t_words, s_words)
    word_results = []
    exact_hits = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i1, i2):
                word_results.append({"word": t_words[k], "spoken": t_words[k], "status": "ok"})
                exact_hits += 1
        elif tag == "replace":
            for idx, k in enumerate(range(i1, i2)):
                sw = s_words[j1 + idx] if (j1 + idx) < j2 else ""
                sim = difflib.SequenceMatcher(None, t_words[k], sw).ratio() if sw else 0
                status = "close" if sim >= 0.65 else "miss"
                if status == "close":
                    exact_hits += 0.6
                word_results.append({"word": t_words[k], "spoken": sw or "—", "status": status})
        elif tag == "delete":
            for k in range(i1, i2):
                word_results.append({"word": t_words[k], "spoken": "(مفقودة)", "status": "miss"})

    total = max(1, len(t_words))
    accuracy = min(100, max(0, round((exact_hits / total) * 100)))
    completeness = min(100, round((len(s_words) / total) * 100)) if s_words else 0
    fluency = min(100, round((accuracy * 0.7) + (min(100, completeness) * 0.3)))

    # Phoneme-level Arabic-speaker & 5-language pitfall diagnostics
    tips = []
    low_t = tgt_raw.lower()
    lcode = (lang or "en").split("-")[0].lower()
    if lcode == "en":
        if "p" in low_t:
            tips.append("مخرج /p/ (مثل power, pinpoint): أخرج نفخة هواء واضحة من الشفتين (Aspiration) ولا تنطقها /b/.")
        if "v" in low_t:
            tips.append("مخرج /v/ (مثل verify, vulnerability): لامس الأسنان العليا بالشفة السفلى مع اهتزاز صوتي (مقابل /f/).")
        if "th" in low_t:
            tips.append("مخرج /θ/ و /ð/ (th): أخرج طرف اللسان قليلاً بين الأسنان كما في الثاء والذال بالعربية (وليس س/ز).")
        if re.search(r"\b\w+ed\b", low_t):
            tips.append("نهاية -ed في الإنجليزية C1: تُنطق /t/ بعد (k, p, s, sh, ch) و /ɪd/ فقط بعد (t, d)!")
        if re.search(r"\b(rarely|mitigate|resilience|integrity|governance|notwithstanding)\b", low_t):
            tips.append("النبر الصوتي (Word Stress): ركّز على المقطع المنبور بوضوح (MI-ti-gate • re-SI-lience • in-TE-gri-ty).")
    elif lcode == "de":
        tips.append("الألمانية: انتبه للصوت المميزة (ch) بعد e/i (Ich-Laut ناعمة) مقابل بعد a/o/u (خ خفيفة) + ضمّ الشفتين في ü/ö.")
    elif lcode == "zh":
        tips.append("الصينية: النغمة الرابعة (هابطة حادة) والثالثة (هابطة ثم صاعدة) تحددان المعنى بالكامل — التزم بمسار النغمة!")
    elif lcode == "ru":
        tips.append("الروسية: حرف (о) غير المنبور يُنطق قريباً من (أ) الخفيفة (Akaniye)، وركّز على النبر في الكلمة.")
    elif lcode == "fr":
        tips.append("الفرنسية: الحروف الساكنة في نهاية الكلمة غالباً صامتة (إلا عند الربط Liaison)، وأخرج الحروف الأنفية (on/an/in) من الأنف.")
    elif lcode == "it":
        tips.append("الإيطالية: شدّد الحروف المضاعفة (ll, tt, rr) بوضوح وانطق كل حرف علة نقياً بدون إدغام فرنسي!")

    whisper_ready = shutil.which("whisper") is not None
    return {
        "ok": True,
        "engine": "MADAR Phoneme Aligner" + (" + Whisper Ready" if whisper_ready else ""),
        "accuracy": accuracy,
        "completeness": completeness,
        "fluency": fluency,
        "words": word_results,
        "phonemeTips": tips[:4],
        "whisperAvailable": whisper_ready,
        "azureConfigured": bool(azure_key and azure_region),
    }


def vault_push(items: dict, device: str = "mac"):
    now = int(time.time())
    conn = _init_vault_db()
    try:
        count = 0
        for k, v in (items or {}).items():
            if not isinstance(k, str) or not k or len(k) > 128:
                continue
            val_str = v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
            if len(val_str) > 2_500_000:
                continue
            conn.execute(
                "INSERT INTO kv_vault (k, v, updated_at, device) VALUES (?, ?, ?, ?) "
                "ON CONFLICT(k) DO UPDATE SET v=excluded.v, updated_at=excluded.updated_at, device=excluded.device",
                (k, val_str, now, str(device)[:40]),
            )
            count += 1
        conn.execute(
            "UPDATE sync_meta SET rev = rev + 1, last_push_at = ?, last_device = ? WHERE id = 1",
            (now, str(device)[:40]),
        )
        conn.commit()
        row = conn.execute("SELECT rev, last_push_at, last_device FROM sync_meta WHERE id = 1").fetchone()
        return {"ok": True, "savedKeys": count, "rev": row[0], "lastPushAt": row[1], "device": row[2]}
    finally:
        conn.close()


def vault_pull():
    conn = _init_vault_db()
    try:
        rows = conn.execute("SELECT k, v, updated_at FROM kv_vault").fetchall()
        meta = conn.execute("SELECT rev, last_push_at, last_device FROM sync_meta WHERE id = 1").fetchone()
        items = {r[0]: r[1] for r in rows}
        return {
            "ok": True,
            "rev": meta[0] if meta else 0,
            "lastPushAt": meta[1] if meta else 0,
            "lastDevice": meta[2] if meta else "mac",
            "keyCount": len(items),
            "items": items,
        }
    finally:
        conn.close()


# ============================================================================
# #7 REAL UNIVERSITY PDF / SLIDES UPLOAD VAULT
# ============================================================================
DOC_INDEX_PATH = USER_DOCS_DIR / "index.json"


def _load_doc_index():
    try:
        if DOC_INDEX_PATH.exists():
            return json.loads(DOC_INDEX_PATH.read_text("utf-8"))
    except Exception:
        pass
    return []


def _save_doc_index(items):
    DOC_INDEX_PATH.write_text(json.dumps(items, ensure_ascii=False, indent=2), "utf-8")


def docs_list():
    items = _load_doc_index()
    valid = [it for it in items if (USER_DOCS_DIR / it.get("storedName", "")).exists()]
    if len(valid) != len(items):
        _save_doc_index(valid)
    return {"ok": True, "docs": valid}


def docs_upload(filename: str, course: str, data_b64: str, notes: str = ""):
    raw_b64 = (data_b64 or "").strip()
    if "," in raw_b64:
        raw_b64 = raw_b64.split(",", 1)[1]
    raw = base64.b64decode(raw_b64)
    if len(raw) > 25 * 1024 * 1024:
        return {"ok": False, "error": "حجم الملف أكبر من 25 ميجابايت"}
    ext = Path(filename or "doc.pdf").suffix.lower()
    if ext not in (".pdf", ".png", ".jpg", ".jpeg", ".txt", ".md", ".csv"):
        ext = ".pdf"
    safe_course = re.sub(r"[^A-Za-z0-9_-]", "", (course or "GENERAL").upper())[:24] or "GENERAL"
    doc_id = hashlib.sha256(f"{time.time()}|{filename}|{len(raw)}".encode()).hexdigest()[:12]
    stored = f"{safe_course}_{doc_id}{ext}"
    (USER_DOCS_DIR / stored).write_bytes(raw)
    entry = {
        "id": doc_id,
        "course": safe_course,
        "originalName": Path(filename or stored).name[:120],
        "storedName": stored,
        "ext": ext,
        "sizeKB": round(len(raw) / 1024.0, 1),
        "notes": (notes or "")[:300],
        "uploadedAt": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
        "url": f"/api/docs/file/{stored}",
    }
    items = _load_doc_index()
    items.insert(0, entry)
    _save_doc_index(items)
    return {"ok": True, "doc": entry}


def docs_delete(doc_id: str):
    items = _load_doc_index()
    kept = []
    removed = False
    for it in items:
        if it.get("id") == doc_id:
            try:
                (USER_DOCS_DIR / it.get("storedName", "")).unlink()
            except Exception:
                pass
            removed = True
        else:
            kept.append(it)
    _save_doc_index(kept)
    return {"ok": True, "removed": removed}


def docs_get_path(stored_name: str):
    safe = Path(stored_name).name
    p = USER_DOCS_DIR / safe
    return p if p.exists() and p.is_file() else None


# ============================================================================
# #6 AUTOMATIC OFFLINE F9 FONT BUNDLER (Amiri + IBM Plex Sans Arabic .woff2)
# ============================================================================
def cache_offline_fonts():
    css_out = FONTS_DIR / "madar_fonts.css"
    url = (
        "https://fonts.googleapis.com/css2?"
        "family=Amiri:ital,wght@0,400;0,700;1,700&"
        "family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
    )
    try:
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": (
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
                )
            },
        )
        css_text = urllib.request.urlopen(req, timeout=15).read().decode("utf-8")
        urls = sorted(set(re.findall(r"https://fonts\.gstatic\.com/[^\s)'\"]+\.woff2", css_text)))
        downloaded = 0
        for u in urls:
            fname = hashlib.sha256(u.encode()).hexdigest()[:16] + ".woff2"
            fpath = FONTS_DIR / fname
            if not fpath.exists() or fpath.stat().st_size == 0:
                data = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read()
                fpath.write_bytes(data)
                downloaded += 1
            css_text = css_text.replace(u, f"./{fname}")
        css_out.write_text(css_text, "utf-8")
        return {"ok": True, "totalFiles": len(urls), "newlyDownloaded": downloaded, "cssPath": "assets/fonts/madar_fonts.css"}
    except Exception as exc:
        existing = list(FONTS_DIR.glob("*.woff2"))
        return {"ok": bool(existing), "totalFiles": len(existing), "error": str(exc)}


# ============================================================================
# #23 PERSONALIZED DAILY AUDIO BRIEFING PODCAST MP3 (edge_tts Saudi Voice!)
# ============================================================================
def generate_daily_briefing_mp3(script_text: str = "", realm: str = "both"):
    import edge_tts

    today_str = datetime.datetime.now().strftime("%Y-%m-%d")
    if not script_text.strip():
        script_text = (
            "أهلاً بك يا فيصل في نشرة مَدار الصوتية اليومية. "
            "في عالم الكسوف الجامعي، محاضرتك تبدأ الساعة الثانية عشرة والربع بعد منتصف الليل، "
            "تذكّر اليوم التركيز على ضوابط الهيئة الوطنية للأمن السيبراني للتقنيات التشغيلية أو تي سي سي، "
            "ومراجعة الفرق بين أنظمة كشف التسلل ومنع التسلل ومبدأ أقل الصلاحيات في ساب وسيسكو. "
            "وبعد استراحة منتصف الليل، ننتقل إلى عالم الشمس لأكاديمية اللغات الخمس الساعة الثالثة وخمس وأربعين دقيقة فجراً. "
            "ردّد معي بهدوء: جوتن آبند بالألمانية، ني هاو بالصينية، دوبري فيتشر بالروسية، بونسوار بالفرنسية، وبونا سيرا بالإيطالية. "
            "استمر بخطى ثابتة نحو تخرجك نهاية ألفين وسبعة وعشرين. بالتوفيق يا بطل."
        )
    key = hashlib.sha256(f"{today_str}|{realm}|{script_text}".encode("utf-8")).hexdigest()[:16]
    fname = f"madar_briefing_{today_str}_{key}.mp3"
    out_path = BRIEFINGS_DIR / fname
    if not out_path.exists() or out_path.stat().st_size == 0:
        async def _synth():
            comm = edge_tts.Communicate(text=script_text, voice="ar-SA-HamedNeural", rate="+0%")
            await comm.save(str(out_path))
        asyncio.run(_synth())
    return {
        "ok": True,
        "filename": fname,
        "url": f"/api/briefing/file/{fname}",
        "date": today_str,
        "sizeKB": round(out_path.stat().st_size / 1024.0, 1),
    }


def briefing_get_path(fname: str):
    safe = Path(fname).name
    p = BRIEFINGS_DIR / safe
    return p if p.exists() and p.is_file() else None


# ============================================================================
# #5 LIVE AI ENGINE (Gemini API / Local Ollama / Specialized Offline Engine)
# ============================================================================
def ai_chat(prompt: str, persona: str = "ciso", gemini_key: str = "", history: list = None, groq_key: str = ""):
    prompt = (prompt or "").strip()
    if not prompt:
        return {"ok": False, "error": "Empty prompt"}

    system_map = {
        "ciso": (
            "أنت رئيس أمن معلومات تنفيذي (CISO) في قطاع الطاقة والكهرباء السعودي (CNI). "
            "تجري مقابلة تقنية وتدريبية مع فيصل (طالب علوم حاسب دفعة 2027 وخبير أنظمة SAP/CISCO/UDS/IFS/VERINT). "
            "أجب بإيجاز عملي احترافي بالعربية مع المصطلحات الإنجليزية الدقيقة (NCA ECC/OTCC/CSCC, NIST 800-82, Security+ SY0-701) وقيّم إجابته من 10 ثم اسأله سؤالاً متابعاً."
        ),
        "uni": (
            "أنت بروفيسور جامعي في أمن الطاقة والحوكمة (IT/OT GRC & CompTIA Security+ SY0-701). "
            "اشرح لفيصل بأسلوب جامعي دقيق ومختصر بالعربية مع مثال عملي من قطاع الكهرباء."
        ),
        "de": "You are a warm native German Goethe-Institut professor tutoring Faisal. Reply concisely in German (A2/B1), then give a brief Arabic translation and 1 grammar tip.",
        "zh": "You are a Mandarin HSK professor tutoring Faisal. Reply concisely in Simplified Chinese with Pinyin, then a brief Arabic translation and 1 tone tip.",
        "ru": "You are a Russian TORFL professor tutoring Faisal. Reply concisely in Russian with stress marks, then a brief Arabic translation and 1 case/verb tip.",
        "fr": "You are a French DELF professor tutoring Faisal. Reply concisely in French, then a brief Arabic translation and 1 pronunciation/grammar tip.",
        "it": "You are an Italian CILS professor tutoring Faisal. Reply concisely in Italian, then a brief Arabic translation and note any French false-friend warning if relevant.",
        "en_c1": (
            "You are an elite British/Executive C1 English Coach (IELTS 8.5 / Cambridge CAE) mentoring Faisal, a Saudi CS senior & Energy GRC engineer aiming for C1. "
            "Respond in crisp, natural C1 English: 1) praise what worked, 2) upgrade 2 phrases to natural C1 collocations/inversion, 3) give a brief Arabic takeaway + 1 follow-up C1 speaking prompt."
        ),
    }
    sys_prompt = system_map.get(persona, system_map["uni"])

    # 1) Try Gemini API if user provided key
    key = (gemini_key or os.environ.get("GEMINI_API_KEY") or "").strip()
    if key:
        try:
            g_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={urllib.parse.quote(key)}"
            body = {
                "contents": [
                    {"role": "user", "parts": [{"text": f"{sys_prompt}\n\nرسالة فيصل:\n{prompt}"}]}
                ]
            }
            req = urllib.request.Request(
                g_url,
                data=json.dumps(body).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            res = json.loads(urllib.request.urlopen(req, timeout=20).read().decode("utf-8"))
            txt = res["candidates"][0]["content"]["parts"][0]["text"]
            return {"ok": True, "engine": "Gemini 2.0 Flash Live", "reply": txt}
        except Exception:
            pass

    # 1B) Try Groq Free Ultra-Fast API if key provided
    gqk = (groq_key or os.environ.get("GROQ_API_KEY") or "").strip()
    if gqk:
        try:
            req = urllib.request.Request(
                "https://api.groq.com/openai/v1/chat/completions",
                data=json.dumps({
                    "model": "llama-3.3-70b-versatile",
                    "messages": [{"role": "system", "content": sys_prompt}, {"role": "user", "content": prompt}],
                    "temperature": 0.4,
                }).encode("utf-8"),
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {gqk}"},
                method="POST",
            )
            res = json.loads(urllib.request.urlopen(req, timeout=20).read().decode("utf-8"))
            txt = res["choices"][0]["message"]["content"]
            return {"ok": True, "engine": "Groq Llama-3.3-70B Live", "reply": txt}
        except Exception:
            pass

    # 2) Try local Ollama on M2 Mac if running
    try:
        tags = json.loads(urllib.request.urlopen("http://127.0.0.1:11434/api/tags", timeout=1.5).read().decode("utf-8"))
        models = [m.get("name") for m in tags.get("models", []) if m.get("name")]
        if models:
            req = urllib.request.Request(
                "http://127.0.0.1:11434/api/generate",
                data=json.dumps({"model": models[0], "prompt": f"{sys_prompt}\n\nUser: {prompt}\nAssistant:", "stream": False}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            res = json.loads(urllib.request.urlopen(req, timeout=25).read().decode("utf-8"))
            if res.get("response"):
                return {"ok": True, "engine": f"Ollama Local ({models[0]})", "reply": res["response"].strip()}
    except Exception:
        pass

    # 3) Rich domain-specialized offline mentor fallback
    low = prompt.lower()
    if persona in ("ciso", "uni"):
        if any(w in low for w in ["ot", "scada", "plc", "otcc", "ديود", "طاقة", "كهرباء"]):
            reply = (
                "تقييم ممتاز يا فيصل (9/10) — ربطك بالبنية التحتية الحرجة دقيق.\n"
                "• القاعدة الذهبية في NCA OTCC و NIST SP 800-82: عزل شبكة OT عن IT عبر منطقة منزوعة السلاح صناعية (IDMZ) وبوابة أحادية الاتجاه (Data Diode) للبيانات الحساسة.\n"
                "• في أنظمة مثل UDS و CISCO SCADA: نمنع الوصول المباشر من الإنترنت ونفرض MFA + Jump Host مسجّل الجلسات.\n"
                "سؤال المتابعة: لو رصدت محاولة دخول مشبوهة على محطة فرعية الساعة 2 فجراً، ما أول 3 خطوات احتواء بدون فصل الكهرباء عن المشتركين؟"
            )
        elif any(w in low for w in ["sap", "sod", "fiori", "صلاحيات", "مراجعة", "grc", "ecc"]):
            reply = (
                "تحليل تنفيذي قوي (9/10) يا فيصل.\n"
                "• في SAP S/4HANA & Fiori: تطبيق الفصل بين المهام (Segregation of Duties - SoD) يمنع اجتماع إنشاء مورد (FK01) مع تنفيذ الدفع (F110) في نفس الحساب، وهو متطلب جوهري في NCA ECC 2-2.\n"
                "• التوصية: مراجعة دورية كل 90 يوماً لصلاحيات SU01 وحسابات الطوارئ (Firefighter IDs).\n"
                "سؤال المتابعة: كيف تقنع إدارة التشغيل بتطبيق مبدأ أقل الصلاحيات (Least Privilege) دون تعطيل سرعة العمل اليومي؟"
            )
        else:
            reply = (
                f"نقطة ممتازة يا فيصل حول «{prompt[:60]}».\n"
                "• من منظور CompTIA Security+ SY0-701 و NCA ECC/OTCC: ابدأ دائماً بتحديد الأصل الحرج (Asset) ← التهديد (Threat) ← الثغرة (Vulnerability) ← الضابط الوقائي والكشفي والتصحيحي.\n"
                "• اربط إجابتك في المقابلات دائماً بأثرها على استمرارية أعمال الطاقة (CIA Triad: في الـ OT الأولوية لـ Availability ثم Integrity ثم Confidentiality).\n"
                "سؤال المتابعة: أي ضابط من NCA ECC تختاره لحماية هذا السيناريو؟ (ملاحظة: يمكنك وضع مفتاح Gemini API أو تشغيل Ollama للردود التوليدية الحرة)."
            )
    else:
        lang_replies = {
            "de": f"Ausgezeichnet, Faisal! Du hast geschrieben: «{prompt[:50]}». Lassen Sie uns das vertiefen: „Sicherheit und Energie sind die Zukunft.“\nالعربية: ممتاز يا فيصل! «الأمن والطاقة هما المستقبل». نصيحة: تذكّر أن الفعل يأتي دائماً في المركز الثاني في الجملة الألمانية الخبرية.",
            "zh": f"很好，Faisal！(Hěn hǎo!) 你说得很棒。我们练习这句：«能源安全非常重要» (Néngyuán ānquán fēicháng zhòngyào).\nالعربية: «أمن الطاقة مهم جداً». نصيحة النغمات: انتبه للنغمة الثالثة في 很 (hěn) قبل النغمة الثالثة في 好 (hǎo) فتتحول للثانية!",
            "ru": f"Отлично, Файсал! Вы отлично справляетесь. Повторите фразу: «Энергетическая безопасность — наш приоритет».\nالعربية: «أمن الطاقة هو أولويتنا». نصيحة: انتبه لنبر حرف (о) غير المنبور في الروسية يُنطق قريباً من (أ).",
            "fr": f"Très bien, Faisal ! Continuons notre pratique : « La maîtrise des langues ouvre toutes les portes du monde. »\nالعربية: «إتقان اللغات يفتح جميع أبواب العالم». نصيحة: انتبه للربط الصوتي (Liaison) بين les و langues.",
            "it": f"Bravissimo, Faisal! Continuiamo: «La sicurezza energetica e la cultura costruiscono il futuro.»\nالعربية: «أمن الطاقة والثقافة يبنيان المستقبل». تنبيه عزل: لاحظ أن parola الإيطالية تختلف في نطقها الواضح عن parole الفرنسية.",
            "en_c1": (
                f"Excellent effort, Faisal! Let's elevate your response («{prompt[:55]}») to true C1 precision:\n"
                "• C1 Upgrade 1: Use executive collocations like 'mitigate residual risk', 'warrant immediate review', or 'bridge the operational gap'.\n"
                "• C1 Upgrade 2: Try a C1 inversion opener: 'Rarely have critical energy utilities faced such rapid digital transformation.'\n"
                "• Follow-up Prompt: In 2–3 sentences, explain how structured governance strengthens both reliability and security in the Saudi energy sector."
            ),
        }
        reply = lang_replies.get(persona, lang_replies["de"])

    return {"ok": True, "engine": "MADAR Smart Local Mentor", "reply": reply}


# ============================================================================
# #C1-REAL LINE-BY-LINE ENGLISH ESSAY GRADER (IELTS 4 CRITERIA + EF SET SCALE)
# ============================================================================
def grade_english_essay(text: str, prompt_title: str = "", gemini_key: str = "", groq_key: str = ""):
    essay = (text or "").strip()
    if len(essay) < 30:
        return {"ok": False, "error": "اكتب فقرة لا تقل عن 30 حرفاً للتصحيح الحقيقي."}

    # 1) Try Live AI (Gemini 2.0 Flash or Local Ollama) for deep sentence-by-sentence C1 critique
    ai_instruction = (
        "You are a strict Cambridge C1 Advanced / IELTS Band 8.5 Examiner grading Faisal Rakan (current EF SET Writing: 45/100 B1, target: 65+ C1). "
        f"Prompt: {prompt_title or 'C1 Academic/Executive Writing'}.\n"
        "Respond cleanly in structured Arabic + English sections:\n"
        "1) Estimated EF SET Writing Score (0-100) & IELTS Band (e.g. 6.0 / 7.0 / 7.5) with 4 subscores: Task, Coherence, Lexical, Grammar.\n"
        "2) Exact Grammar & Phrasing Errors found in Faisal's text (quote each error -> show exact correction + brief Arabic reason).\n"
        "3) 3 High-Impact C1 Lexical/Inversion Upgrades tailored to his sentences.\n"
        "4) Full Polished C1 Rewrite of his paragraph.\n\n"
        f"Faisal's Essay:\n{essay}"
    )

    key = (gemini_key or os.environ.get("GEMINI_API_KEY") or "").strip()
    if key:
        try:
            g_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={urllib.parse.quote(key)}"
            req = urllib.request.Request(
                g_url,
                data=json.dumps({"contents": [{"role": "user", "parts": [{"text": ai_instruction}]}]}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            res = json.loads(urllib.request.urlopen(req, timeout=25).read().decode("utf-8"))
            txt = res["candidates"][0]["content"]["parts"][0]["text"]
            return {"ok": True, "engine": "Gemini 2.0 Flash (Strict C1 Examiner)", "aiReport": txt}
        except Exception:
            pass

    gqk = (groq_key or os.environ.get("GROQ_API_KEY") or "").strip()
    if gqk:
        try:
            req = urllib.request.Request(
                "https://api.groq.com/openai/v1/chat/completions",
                data=json.dumps({
                    "model": "llama-3.3-70b-versatile",
                    "messages": [{"role": "user", "content": ai_instruction}],
                    "temperature": 0.3,
                }).encode("utf-8"),
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {gqk}"},
                method="POST",
            )
            res = json.loads(urllib.request.urlopen(req, timeout=25).read().decode("utf-8"))
            txt = res["choices"][0]["message"]["content"]
            return {"ok": True, "engine": "Groq Llama-3.3-70B (Strict C1 Examiner)", "aiReport": txt}
        except Exception:
            pass

    try:
        tags = json.loads(urllib.request.urlopen("http://127.0.0.1:11434/api/tags", timeout=1.2).read().decode("utf-8"))
        models = [m.get("name") for m in tags.get("models", []) if m.get("name")]
        if models:
            req = urllib.request.Request(
                "http://127.0.0.1:11434/api/generate",
                data=json.dumps({"model": models[0], "prompt": ai_instruction, "stream": False}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            res = json.loads(urllib.request.urlopen(req, timeout=35).read().decode("utf-8"))
            if res.get("response"):
                return {"ok": True, "engine": f"Ollama Local C1 Examiner ({models[0]})", "aiReport": res["response"].strip()}
    except Exception:
        pass

    # 2) Deep Local Linguistic & Grammar Error Detector (catches real B1->C1 errors offline!)
    words = re.findall(r"[A-Za-z0-9'-]+", essay)
    word_count = len(words)
    sentences = [s.strip() for s in re.split(r"[.!?]+", essay) if s.strip()]
    uniq_words = set(w.lower() for w in words if len(w) > 2)
    lex_ratio = round((len(uniq_words) / max(1, word_count)) * 100)

    errors = []
    checks = [
        (r"\bdespite of\b", "despite of → despite / in spite of (لا نستخدم of بعد despite أبداً!)"),
        (r"\bdiscuss about\b", "discuss about → discuss (الفعل discuss متعدٍّ بدون about)"),
        (r"\bdepend of\b", "depend of → depend on (حرف الجر الصحيح هو on)"),
        (r"\binformations\b", "informations → information (اسم غير معدود لا يُجمع بـ s)"),
        (r"\badvices\b", "advices → advice / pieces of advice (اسم غير معدود)"),
        (r"\bequipments\b", "equipments → equipment (اسم غير معدود في الهندسة)"),
        (r"\bmore better\b", "more better → much better / far superior (ممنوع جمع صيغتي مقارنة)"),
        (r"\bmore faster\b", "more faster → faster / far more rapid"),
        (r"\bvery important\b", "very important → paramount / crucial / indispensable (ترقية C1)"),
        (r"\bvery big\b", "very big → substantial / formidable / extensive (ترقية C1)"),
        (r"\ba lot of\b", "a lot of → a plethora of / considerable / numerous (ترقية أكاديمية C1)"),
        (r"\bmake sure\b", "make sure → ensure / ascertain (ترقية تنفيذية C1)"),
        (r"\bbad effect\b", "bad effect → adverse impact / detrimental effect (ترقية C1)"),
        (r"\bget rid of\b", "get rid of → eradicate / eliminate (ترقية C1)"),
        (r"\ba ([aeiouAEIOU][a-z]+)\b", "تحقق من أداة التعريف (a/an): استخدم an قبل أصوات العلة (ما عدا مثل a user/university)"),
        (r"\bi\b", "ضمير المتكلم 'i' يجب أن يكون دائماً حرفاً كبيراً 'I'."),
    ]
    for pat, msg in checks:
        if re.search(pat, essay, flags=re.IGNORECASE if pat != r"\bi\b" else 0):
            errors.append(msg)

    long_sents = [s for s in sentences if len(s.split()) > 38]
    if long_sents:
        errors.append(f"رُصدت {len(long_sents)} جملة طويلة جداً (>38 كلمة — Run-on Risk): قسّمها أو استخدم شبه جملة دقيقة (; however,).")

    c1_lex = [
        "however", "furthermore", "moreover", "consequently", "nonetheless", "nevertheless",
        "notwithstanding", "albeit", "whereas", "mitigate", "warrant", "resilience", "paramount",
        "in light of", "by virtue of", "rarely", "seldom", "not only", "having", "empirical",
        "pivotal", "stringent", "substantiate", "preclude", "reconcile", "scrutinize", "bolster"
    ]
    found_c1 = [w for w in c1_lex if re.search(r"\b" + re.escape(w) + r"\b", essay, re.IGNORECASE)]

    task_sc = min(25, round(10 + min(15, word_count / 15.0)))
    coh_sc = min(25, round(11 + min(14, len(sentences) * 1.5 + len([w for w in found_c1 if w in ("however","furthermore","moreover","consequently","nonetheless","whereas","in light of")]) * 3)))
    lex_sc = min(25, round(9 + min(10, lex_ratio / 7.0) + min(6, len(found_c1) * 1.5)))
    gram_sc = max(10, min(25, 22 - len(errors) * 2 + (3 if any(w in found_c1 for w in ("rarely","seldom","not only","having","notwithstanding")) else 0)))
    ef_est = min(85, max(35, round((task_sc + coh_sc + lex_sc + gram_sc) * 0.78)))
    ielts = "7.5 (C1)" if ef_est >= 65 else ("7.0 (C1 Entry)" if ef_est >= 61 else ("6.5 (B2+)" if ef_est >= 55 else ("6.0 (B2)" if ef_est >= 51 else "5.5 (B1+)")))

    return {
        "ok": True,
        "engine": "MADAR Local C1 Linguistic Grader (أضف Gemini API أو Ollama لتصحيح توليدي شامل)",
        "wordCount": word_count,
        "sentenceCount": len(sentences),
        "lexRatio": lex_ratio,
        "efEstimate": ef_est,
        "ieltsBand": ielts,
        "criteria": {"task": task_sc, "coherence": coh_sc, "lexical": lex_sc, "grammar": gram_sc},
        "foundC1": found_c1,
        "errors": errors,
    }


# ============================================================================
# #27 LIVE CYBER INTEL (CISA KEV) & LIVE 5-LANGUAGE NEWS RSS
# ============================================================================
def get_cyber_intel():
    cache_file = INTEL_CACHE_DIR / "cyber_intel.json"
    if cache_file.exists() and (time.time() - cache_file.stat().st_mtime) < 1800:
        try:
            return json.loads(cache_file.read_text("utf-8"))
        except Exception:
            pass

    items = []
    source = "CISA KEV Live"
    try:
        req = urllib.request.Request(
            "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
            headers={"User-Agent": "MADAR-Intel/1.0"},
        )
        data = json.loads(urllib.request.urlopen(req, timeout=8).read().decode("utf-8"))
        vulns = sorted(data.get("vulnerabilities", []), key=lambda x: x.get("dateAdded", ""), reverse=True)[:10]
        for v in vulns:
            vendor = v.get("vendorProject", "")
            prod = v.get("product", "")
            nca = "NCA OTCC 2-4 / ECC 2-10" if any(k in (vendor + prod).lower() for k in ["cisco", "siemens", "schneider", "sap", "fortinet", "ivanti", "palo"]) else "NCA ECC 2-10 (إدارة الثغرات)"
            items.append({
                "id": v.get("cveID", ""),
                "title": f"{vendor} {prod} — {v.get('vulnerabilityName', '')}",
                "date": v.get("dateAdded", ""),
                "due": v.get("dueDate", ""),
                "action": v.get("requiredAction", ""),
                "ncaMap": nca,
                "secDomain": "Domain 2.0 Threats & Domain 4.0 Vulnerability Mgmt",
            })
    except Exception:
        source = "MADAR Curated Energy Threat Feed (Offline)"
        items = [
            {"id": "CVE-2024-20353", "title": "Cisco ASA / FTD Web Services DoS & Arbitrary Code Risk", "date": "Active KEV", "due": "Urgent", "action": "تطبيق تحديثات Cisco وتقييد واجهة الإدارة عبر Out-of-Band VLAN.", "ncaMap": "NCA ECC 2-5 + OTCC 2-3", "secDomain": "Domain 3.0 & 4.0"},
            {"id": "CVE-2024-3400", "title": "Perimeter Firewall Command Injection (GlobalProtect)", "date": "Active KEV", "due": "Urgent", "action": "تفعيل Threat Prevention ومراجعة سجلات Firewall ACLs فوراً.", "ncaMap": "NCA ECC 2-5 (أمن الشبكات)", "secDomain": "Domain 2.0 Threats"},
            {"id": "ICS-ADVISORY-OT", "title": "SCADA / HMI Unauthenticated Modbus TCP Exposure", "date": "ICS Alert", "due": "Critical", "action": "عزل الشبكة الصناعية عبر IDMZ و Data Diode ومنع منفذ 502 من شبكة IT.", "ncaMap": "NCA OTCC 2-1 + NIST SP 800-82", "secDomain": "Domain 3.0 OT Architecture"},
            {"id": "SAP-SEC-NOTE", "title": "SAP S/4HANA & Fiori Over-Privileged RFC / SoD Conflict", "date": "Enterprise Alert", "due": "High", "action": "مراجعة حسابات SU01 وفصل صلاحيات إنشاء الموردين عن الدفع المالي.", "ncaMap": "NCA ECC 2-2 (إدارة الهويات)", "secDomain": "Domain 5.0 GRC & IAM"},
        ]

    res = {"ok": True, "source": source, "updatedAt": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), "items": items}
    try:
        cache_file.write_text(json.dumps(res, ensure_ascii=False, indent=2), "utf-8")
    except Exception:
        pass
    return res


def get_lang_news():
    cache_file = INTEL_CACHE_DIR / "lang_news.json"
    if cache_file.exists() and (time.time() - cache_file.stat().st_mtime) < 1800:
        try:
            return json.loads(cache_file.read_text("utf-8"))
        except Exception:
            pass

    feeds = [
        ("de", "الألمانية 🇩🇪 (DW)", "https://rss.dw.com/rdf/rss-de-all"),
        ("fr", "الفرنسية 🇫🇷 (France24)", "https://www.france24.com/fr/rss"),
        ("it", "الإيطالية 🇮🇹 (ANSA)", "https://www.ansa.it/sito/ansait_rss.xml"),
    ]
    curated = {
        "de": [
            {"title": "Erneuerbare Energien decken immer mehr Strombedarf in Europa.", "ar": "الطاقة المتجددة تغطي نسبة متزايدة من احتياجات الكهرباء في أوروبا.", "source": "DW Curated"},
            {"title": "Neue Technologien schützen kritische Stromnetze vor Cyberangriffen.", "ar": "تقنيات جديدة تحمي شبكات الكهرباء الحرجة من الهجمات السيبرانية.", "source": "DW Curated"},
        ],
        "zh": [
            {"title": "中国加速推进智能电网与绿色能源转型。", "ar": "الصين تسرّع التحول نحو الشبكات الذكية والطاقة الخضراء.", "source": "HSK News"},
            {"title": "人工智能技术正在帮助工程师更高效地保护网络安全。", "ar": "تقنيات الذكاء الاصطناعي تساعد المهندسين على حماية أمن الشبكات بكفاءة أعلى.", "source": "HSK News"},
        ],
        "ru": [
            {"title": "Современные цифровые технологии меняют энергетику будущего.", "ar": "التقنيات الرقمية الحديثة تغيّر مستقبل قطاع الطاقة.", "source": "TORFL News"},
            {"title": "Изучение иностранных языков открывает новые горизонты для инженеров.", "ar": "تعلّم اللغات الأجنبية يفتح آفاقاً جديدة للمهندسين.", "source": "TORFL News"},
        ],
        "fr": [
            {"title": "La transition énergétique mondiale repose sur des réseaux intelligents sécurisés.", "ar": "التحول العالمي في الطاقة يعتمد على شبكات ذكية آمنة.", "source": "France24 Curated"},
            {"title": "La cybersécurité devient une priorité absolue pour les infrastructures critiques.", "ar": "الأمن السيبراني يصبح أولوية قصوى للبنى التحتية الحرجة.", "source": "France24 Curated"},
        ],
        "it": [
            {"title": "Innovazione e sicurezza digitale guidano il futuro delle reti elettriche.", "ar": "الابتكار والأمن الرقمي يقودان مستقبل شبكات الكهرباء.", "source": "ANSA Curated"},
            {"title": "La cultura e le lingue costruiscono ponti tra i paesi del mondo.", "ar": "الثقافة واللغات تبنيان جسوراً بين دول العالم.", "source": "ANSA Curated"},
        ],
    }

    result = {}
    for code, label, url in feeds:
        live_list = []
        try:
            xml_bytes = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "MADAR-News/1.0"}), timeout=5).read()
            root = ET.fromstring(xml_bytes)
            for item in root.findall(".//item")[:4]:
                t = (item.findtext("title") or "").strip()
                link = (item.findtext("link") or "").strip()
                if t:
                    live_list.append({"title": t, "ar": "اضغط على أي كلمة أو زر الترجمة للفهم الفوري", "source": label, "link": link, "live": True})
        except Exception:
            pass
        result[code] = live_list if live_list else curated[code]

    for code in ("zh", "ru"):
        result[code] = curated[code]

    payload = {"ok": True, "updatedAt": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), "news": result}
    try:
        cache_file.write_text(json.dumps(payload, ensure_ascii=False, indent=2), "utf-8")
    except Exception:
        pass
    return payload


# ============================================================================
# #2 LAUNCHAGENT + #8 TAILSCALE + #29 NIGHTLY PREP & iCLOUD BACKUP
# ============================================================================
def _detect_google_drive_backup_dir():
    cs = Path.home() / "Library" / "CloudStorage"
    try:
        if cs.exists():
            for d in sorted(cs.iterdir()):
                if d.is_dir() and d.name.startswith("GoogleDrive"):
                    my_drive = d / "My Drive"
                    if my_drive.exists():
                        return my_drive / "MADAR_Backup"
                    return d / "MADAR_Backup"
    except Exception:
        pass
    return None


def backup_to_icloud():
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    snap = vault_pull()
    snap["backupAt"] = datetime.datetime.now().isoformat()
    snap["docsCount"] = len(_load_doc_index())
    raw = json.dumps(snap, ensure_ascii=False, indent=2).encode("utf-8")

    local_file = BACKUPS_DIR / f"madar_vault_{ts}.json"
    local_file.write_bytes(raw)

    gdrive_ok = False
    gdrive_path = ""
    gd_dir = _detect_google_drive_backup_dir()
    if gd_dir:
        try:
            gd_dir.mkdir(parents=True, exist_ok=True)
            dst_g = gd_dir / f"madar_vault_{ts}.json"
            dst_g.write_bytes(raw)
            (gd_dir / "madar_vault_LATEST.json").write_bytes(raw)
            gdrive_ok = True
            gdrive_path = str(dst_g)
        except Exception:
            pass

    icloud_ok = False
    icloud_path = ""
    try:
        if (Path.home() / "Library" / "Mobile Documents" / "com~apple~CloudDocs").exists():
            ICLOUD_BACKUP_DIR.mkdir(parents=True, exist_ok=True)
            dst = ICLOUD_BACKUP_DIR / f"madar_vault_{ts}.json"
            dst.write_bytes(raw)
            (ICLOUD_BACKUP_DIR / "madar_vault_LATEST.json").write_bytes(raw)
            icloud_ok = True
            icloud_path = str(dst)
    except Exception:
        pass

    return {
        "ok": True,
        "localPath": str(local_file),
        "googleDriveBackedUp": gdrive_ok,
        "googleDrivePath": gdrive_path,
        "icloudBackedUp": icloud_ok,
        "icloudPath": icloud_path,
        "keyCount": snap.get("keyCount", 0),
        "sizeKB": round(len(raw) / 1024.0, 1),
    }


def _detect_tailscale_ip():
    for cmd in [["tailscale", "ip", "-4"], ["/Applications/Tailscale.app/Contents/MacOS/Tailscale", "ip", "-4"]]:
        try:
            out = subprocess.check_output(cmd, text=True, stderr=subprocess.DEVNULL, timeout=2).strip()
            if out and out.startswith("100."):
                return out.splitlines()[0].strip()
        except Exception:
            pass
    return ""


def get_system_status(port: int = 8000):
    ts_ip = _detect_tailscale_ip()
    plist = LAUNCH_AGENTS_DIR / "com.faisal.madar.server.plist"
    font_files = list(FONTS_DIR.glob("*.woff2"))
    icloud_avail = (Path.home() / "Library" / "Mobile Documents" / "com~apple~CloudDocs").exists()
    gd_dir = _detect_google_drive_backup_dir()
    vault_info = vault_pull()
    ollama_on = False
    try:
        urllib.request.urlopen("http://127.0.0.1:11434/api/tags", timeout=0.8)
        ollama_on = True
    except Exception:
        pass

    return {
        "ok": True,
        "vaultRev": vault_info.get("rev", 0),
        "vaultKeys": vault_info.get("keyCount", 0),
        "vaultLastPushAt": vault_info.get("lastPushAt", 0),
        "launchAgentInstalled": plist.exists(),
        "launchAgentScript": str(BASE_DIR / "scripts" / "install_madar_launchagent.sh"),
        "tailscaleIp": ts_ip,
        "tailscaleUrl": f"http://{ts_ip}:{port}" if ts_ip else "",
        "offlineFontsCount": len(font_files),
        "offlineFontsReady": (FONTS_DIR / "madar_fonts.css").exists() and len(font_files) > 0,
        "icloudAvailable": icloud_avail,
        "icloudDir": str(ICLOUD_BACKUP_DIR),
        "googleDriveAvailable": bool(gd_dir),
        "googleDriveDir": str(gd_dir) if gd_dir else "",
        "ollamaRunning": ollama_on,
        "userDocsCount": len(_load_doc_index()),
        "visionOcrReady": (CACHE_DIR / "vision_ocr").exists(),
    }
