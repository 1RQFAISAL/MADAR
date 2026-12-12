#!/usr/bin/env bash
# MADAR OS (#2 Auto-Start + #29 Nightly Prep Agent) Installer for macOS
set -euo pipefail

PROJECT_DIR="/Users/vr/Desktop/quinque-linguae"
PYTHON_BIN="$PROJECT_DIR/.venv/bin/python"
LAUNCH_DIR="$HOME/Library/LaunchAgents"
SERVER_PLIST="$LAUNCH_DIR/com.faisal.madar.server.plist"
NIGHTLY_PLIST="$LAUNCH_DIR/com.faisal.madar.nightly.plist"

mkdir -p "$LAUNCH_DIR"

cat > "$SERVER_PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.faisal.madar.server</string>
  <key>ProgramArguments</key>
  <array>
    <string>$PYTHON_BIN</string>
    <string>$PROJECT_DIR/server.py</string>
  </array>
  <key>WorkingDirectory</key>
  <string>$PROJECT_DIR</string>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>$PROJECT_DIR/.audio_cache/madar_server.log</string>
  <key>StandardErrorPath</key>
  <string>$PROJECT_DIR/.audio_cache/madar_server_err.log</string>
</dict>
</plist>
EOF

cat > "$NIGHTLY_PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.faisal.madar.nightly</string>
  <key>ProgramArguments</key>
  <array>
    <string>$PYTHON_BIN</string>
    <string>-c</string>
    <string>import sys; sys.path.insert(0, '$PROJECT_DIR'); import madar_os_api; madar_os_api.backup_to_icloud(); madar_os_api.cache_offline_fonts(); madar_os_api.generate_daily_briefing_mp3()</string>
  </array>
  <key>WorkingDirectory</key>
  <string>$PROJECT_DIR</string>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>23</integer>
    <key>Minute</key>
    <integer>30</integer>
  </dict>
</dict>
</plist>
EOF

launchctl unload "$SERVER_PLIST" 2>/dev/null || true
launchctl load "$SERVER_PLIST"
launchctl unload "$NIGHTLY_PLIST" 2>/dev/null || true
launchctl load "$NIGHTLY_PLIST"

echo "✅ تم تفعيل التشغيل التلقائي لـ مَدار (24/7) + الوكيل الليلي للنسخ الاحتياطي الساعة 11:30 مساءً!"
