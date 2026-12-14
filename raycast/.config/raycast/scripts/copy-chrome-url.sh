#!/bin/bash

# @raycast.schemaVersion 1
# @raycast.title Copy Chrome URL
# @raycast.mode silent
# @raycast.packageName Browser

osascript <<'EOF'
tell application "Google Chrome"
    set the clipboard to URL of active tab of front window
end tell
EOF
