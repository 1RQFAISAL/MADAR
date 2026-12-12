#!/usr/bin/env bash
# MADAR Always-On Local AI (Ollama on Apple Silicon M2) — Fast IPv4 Direct Pull (Zero Stalls, Zero Homebrew!)
set -euo pipefail

APP_PATH="/Applications/Ollama.app"
OLLAMA_BIN=""

find_ollama_bin() {
  if command -v ollama >/dev/null 2>&1; then
    command -v ollama
  elif [ -x "/Applications/Ollama.app/Contents/Resources/ollama" ]; then
    echo "/Applications/Ollama.app/Contents/Resources/ollama"
  elif [ -x "$HOME/Applications/Ollama.app/Contents/Resources/ollama" ]; then
    echo "$HOME/Applications/Ollama.app/Contents/Resources/ollama"
  else
    echo ""
  fi
}

OLLAMA_BIN="$(find_ollama_bin)"

if [ -z "$OLLAMA_BIN" ]; then
  echo "⏳ جاري تحميل تطبيق Ollama الرسمي للماك..."
  TMP_DIR="$(mktemp -d)"
  trap 'rm -rf "$TMP_DIR"' EXIT
  curl -4 -fL --progress-bar "https://ollama.com/download/Ollama-darwin.zip" -o "$TMP_DIR/Ollama.zip"
  echo "📦 جاري فك الضغط وتثبيت Ollama.app..."
  unzip -q "$TMP_DIR/Ollama.zip" -d "$TMP_DIR"
  if [ -w "/Applications" ]; then
    rm -rf "/Applications/Ollama.app"
    mv "$TMP_DIR/Ollama.app" "/Applications/Ollama.app"
    APP_PATH="/Applications/Ollama.app"
  else
    mkdir -p "$HOME/Applications"
    rm -rf "$HOME/Applications/Ollama.app"
    mv "$TMP_DIR/Ollama.app" "$HOME/Applications/Ollama.app"
    APP_PATH="$HOME/Applications/Ollama.app"
  fi
  xattr -dr com.apple.quarantine "$APP_PATH" 2>/dev/null || true
  OLLAMA_BIN="$(find_ollama_bin)"
fi

echo "🚀 التأكد من تشغيل محرك Ollama المحلي على M2..."
if ! curl -sf http://127.0.0.1:11434/api/tags >/dev/null 2>&1; then
  [ -d "$APP_PATH" ] && open -g -a "$APP_PATH" || true
  sleep 2
  if ! curl -sf http://127.0.0.1:11434/api/tags >/dev/null 2>&1; then
    nohup "$OLLAMA_BIN" serve >/tmp/madar_ollama.log 2>&1 &
    sleep 3
  fi
fi

# Clean any stalled partial downloads
rm -f "$HOME/.ollama/models/blobs/"*-partial* 2>/dev/null || true

REPO="qwen2.5"
TAG="3b"
BLOBS_DIR="$HOME/.ollama/models/blobs"
MANIFEST_DIR="$HOME/.ollama/models/manifests/registry.ollama.ai/library/$REPO"
mkdir -p "$BLOBS_DIR" "$MANIFEST_DIR"

echo "⬇️ سحب نموذج $REPO:$TAG عبر IPv4 المباشر السريع (يدعم الاستكمال التلقائي بدون تعليق)..."
MANIFEST_FILE="$MANIFEST_DIR/$TAG"
curl -4 -fsSL "https://registry.ollama.ai/v2/library/$REPO/manifests/$TAG" -o "$MANIFEST_FILE"

# Parse config + layer digests via Python and download each blob with curl -4 -C -
python3 - "$MANIFEST_FILE" "$BLOBS_DIR" "$REPO" <<'PYEOF'
import json, subprocess, sys
from pathlib import Path

manifest_path, blobs_dir, repo = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
m = json.loads(manifest_path.read_text(encoding="utf-8"))
items = [m["config"]] + list(m.get("layers") or [])

for it in items:
    dig = it["digest"]
    expected = int(it.get("size") or 0)
    dest = blobs_dir / dig.replace(":", "-")
    if dest.exists() and dest.stat().st_size == expected:
        print(f"✓ موجود مسبقاً: {dig[:19]} ({expected/1e6:.1f} MB)")
        continue
    url = f"https://registry.ollama.ai/v2/library/{repo}/blobs/{dig}"
    print(f"⬇️ تحميل {dig[:19]} ({expected/1e6:.1f} MB)...")
    subprocess.run(
        ["curl", "-4", "-fL", "-C", "-", "--retry", "5", "--retry-delay", "2", "--progress-bar", url, "-o", str(dest)],
        check=True,
    )
PYEOF

echo "🔍 التحقق من تسجيل النموذج داخل Ollama..."
curl -sf http://127.0.0.1:11434/api/tags
echo ""
echo "✅ تم بنجاح! الذكاء الاصطناعي المحلي لـ مَدار ($REPO:$TAG) شغال الآن 100% مجاناً وبدون نت!"
