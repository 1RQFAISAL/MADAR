#!/usr/bin/env bash
set -euo pipefail

ROOT="/Users/vr/Desktop/MADAR"
VENV_PIP="$ROOT/.venv/bin/pip"
MODELS_DIR="$ROOT/.audio_cache/sherpa_models"
mkdir -p "$MODELS_DIR"

echo "⏳ [1/3] تثبيت محرك sherpa-onnx المحلي (ARM64 Apple Silicon)..."
"$VENV_PIP" install -q "sherpa-onnx<2.0"

echo "⏳ [2/3] تحميل نموذج Kokoro-82M v1.1 INT8 للصينية (ماندرين • 103 صوت استوديو أوفلاين)..."
if [ ! -f "$MODELS_DIR/kokoro-int8-multi-lang-v1_1/model.int8.onnx" ]; then
  curl -fL --progress-bar "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-int8-multi-lang-v1_1.tar.bz2" -o "$MODELS_DIR/kokoro_zh.tar.bz2"
  tar -xjf "$MODELS_DIR/kokoro_zh.tar.bz2" -C "$MODELS_DIR"
  rm -f "$MODELS_DIR/kokoro_zh.tar.bz2"
fi

echo "⏳ [3/3] تحميل نموذج Piper Neural للروسية (Irina Medium • أوفلاين على M2)..."
if [ ! -f "$MODELS_DIR/vits-piper-ru_RU-irina-medium/ru_RU-irina-medium.onnx" ]; then
  curl -fL --progress-bar "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-ru_RU-irina-medium.tar.bz2" -o "$MODELS_DIR/piper_ru.tar.bz2"
  tar -xjf "$MODELS_DIR/piper_ru.tar.bz2" -C "$MODELS_DIR"
  rm -f "$MODELS_DIR/piper_ru.tar.bz2"
fi

echo "✅ تم تثبيت محركات النطق المحلية الأوفلاين للصينية (Kokoro-82M) والروسية (Piper Neural) بنجاح!"
ls -lh "$MODELS_DIR"
