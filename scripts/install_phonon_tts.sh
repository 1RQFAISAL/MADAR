#!/usr/bin/env bash
# Install Gradium Phonon (ptts Rust/Python engine) locally on MacBook Air M2
# Supports ALL 15 Phonon languages (ar, en, fr, de, it, es, pt, ja, ko, nl, pl, sv, no, fi, hi) at 120x real-time!
set -euo pipefail
cd /Users/vr/Desktop/MADAR
echo "⏳ جاري تثبيت محرك Gradium Phonon (ptts) داخل بيئة مَدار على معالج M2..."
.venv/bin/pip install --upgrade ptts
echo ""
echo "✅ تم تثبيت ptts بنجاح!"
echo "💡 لتشغيل الإنجليزية (Apache 2.0 بدون مفتاح):"
echo "   .venv/bin/ptts --lang en 'Hello Faisal from Gradium Phonon!' -o /tmp/test_en.wav"
echo ""
echo "💡 لتشغيل العربية وباقي الـ 14 لغة (Phonon 40M — 74MB q8):"
echo "   1) وافق مرة واحدة على الشروط في: https://huggingface.co/gradium/phonon-40m-ar"
echo "   2) احفظ توكن Hugging Face: export HF_TOKEN='hf_...'"
echo "   3) اختبر العربية: .venv/bin/ptts --model hf://gradium/phonon-40m-ar --lang ar 'بل أصبح أداةً يوميةً نصنع بها أعمالنا بسرعةٍ ودقةٍ أكبر' -o /tmp/test_ar.wav"
