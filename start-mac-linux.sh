#!/usr/bin/env bash
# SpeakSteps — تشغيل محلي على localhost:8100
cd "$(dirname "$0")" || exit 1
PORT="${PORT:-8100}"

if command -v python3 >/dev/null 2>&1; then PY=python3
elif command -v python >/dev/null 2>&1; then PY=python
else
  echo "❌ Python مش موجود. حمّله من https://www.python.org/downloads/"
  echo "   أو افتح ملف speaksteps.html بالدبل كليك (من غير سيرفر)."
  read -r -p "اضغط Enter للخروج..." _
  exit 1
fi

echo "============================================"
echo "  SpeakSteps · English from zero"
echo "============================================"
echo "السيرفر شغال على: http://localhost:$PORT"
echo "سيب الشباك ده مفتوح وانت بتتمرن · للإيقاف: Ctrl+C"
echo
( sleep 1; (command -v open >/dev/null && open "http://localhost:$PORT") || (command -v xdg-open >/dev/null && xdg-open "http://localhost:$PORT") ) >/dev/null 2>&1 &
$PY -m http.server "$PORT" --bind 127.0.0.1
