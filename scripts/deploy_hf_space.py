#!/usr/bin/env python3
"""1-Command Auto-Deployer for MADAR 17-Language Cloud Voice Studio on Hugging Face Spaces."""
import argparse
import json
import os
import shutil
import subprocess
import tempfile
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPACE_SRC = ROOT / "hf_space_voice"
SPACE_NAME = "madar-voice-studio"


def hf_api(method: str, url: str, token: str, payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            body = r.read().decode("utf-8", "ignore")
            return r.status, (json.loads(body) if body.strip().startswith("{") else body)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "ignore")
        return e.code, body


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write-token", default=os.environ.get("HF_WRITE_TOKEN", ""))
    args = ap.parse_args()
    w_tok = (args.write_token or "").strip()
    if not w_tok:
        raise SystemExit("❌ Missing --write-token (or HF_WRITE_TOKEN env var)")

    st, who = hf_api("GET", "https://huggingface.co/api/whoami-v2", w_tok)
    if st != 200 or not isinstance(who, dict) or not who.get("name"):
        raise SystemExit(f"❌ Invalid Hugging Face token (HTTP {st}): {who}")
    user = who["name"]
    repo_id = f"{user}/{SPACE_NAME}"
    print(f"👤 Authenticated as: {user} -> deploying Space: {repo_id}")

    # 1. Create Docker Space (idempotent: 409 means already exists)
    st, res = hf_api("POST", "https://huggingface.co/api/repos/create", w_tok, {
        "type": "space",
        "name": SPACE_NAME,
        "sdk": "docker",
        "private": False,
    })
    if st not in (200, 201, 409):
        raise SystemExit(f"❌ Failed creating Space (HTTP {st}): {res}")
    print(f"📦 Space ready (HTTP {st})")

    # 2. Inject Faisal's Read HF_TOKEN as a hidden Space Secret (never exposed in code!)
    read_tok_path = Path.home() / ".cache/huggingface/token"
    secret_tok = read_tok_path.read_text().strip() if read_tok_path.exists() else w_tok
    st, res = hf_api("POST", f"https://huggingface.co/api/spaces/{repo_id}/secrets", w_tok, {
        "key": "HF_TOKEN",
        "value": secret_tok,
        "description": "Read token for Gradium Phonon 40M gated languages",
    })
    print(f"🔐 HF_TOKEN secret configured (HTTP {st})")

    # 3. Push Space files via clean temp git repo
    with tempfile.TemporaryDirectory() as td:
        repo_dir = Path(td) / "space"
        remote_url = f"https://{user}:{w_tok}@huggingface.co/spaces/{repo_id}"
        subprocess.run(["git", "clone", remote_url, str(repo_dir)], check=True)
        for fname in ("README.md", "Dockerfile", "app.py"):
            shutil.copy2(SPACE_SRC / fname, repo_dir / fname)
        subprocess.run(["git", "-C", str(repo_dir), "config", "user.name", user], check=True)
        subprocess.run(["git", "-C", str(repo_dir), "config", "user.email", f"{user}@users.noreply.huggingface.co"], check=True)
        subprocess.run(["git", "-C", str(repo_dir), "add", "README.md", "Dockerfile", "app.py"], check=True)
        diff = subprocess.run(["git", "-C", str(repo_dir), "diff", "--cached", "--quiet"])
        if diff.returncode != 0:
            subprocess.run(["git", "-C", str(repo_dir), "commit", "-m", "Deploy MADAR 17-Language Cloud Voice Studio"], check=True)
            subprocess.run(["git", "-C", str(repo_dir), "push", "origin", "main"], check=True)
            print("🚀 Pushed Space files to Hugging Face!")
        else:
            print("ℹ️ Space files already up to date.")

    space_url = f"https://{user.lower()}-{SPACE_NAME}.hf.space"
    print(f"✅ LIVE SPACE URL: {space_url}")
    print(f"📊 BUILD STATUS:   https://huggingface.co/spaces/{repo_id}")


if __name__ == "__main__":
    main()
