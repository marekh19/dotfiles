#!/bin/bash

# @raycast.schemaVersion 1
# @raycast.title Copy Chrome URL
# @raycast.mode silent
# @raycast.packageName Browser

url=$(osascript -e 'tell application "Google Chrome" to get URL of active tab of front window') || exit 1
printf '%s' "$url" | pbcopy
echo "Copied URL"
