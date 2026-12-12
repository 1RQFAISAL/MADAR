#!/usr/bin/env bash
# Publish latest MADAR updates live to https://1rqfaisal.github.io/MADAR/
set -euo pipefail
cd /Users/vr/Desktop/MADAR
MSG="${1:-Update MADAR online platform}"
git add -A
if git diff --cached --quiet; then
  echo "✅ لا توجد تغييرات جديدة — النسخة على https://1rqfaisal.github.io/MADAR/ محدّثة بالفعل!"
  exit 0
fi
git commit -m "$MSG"
git push origin main
echo "🚀 تم النشر أونلاين بنجاح! خلال 30 ثانية تتحدث منصتك على: https://1rqfaisal.github.io/MADAR/"
