#!/bin/sh
# Prints cv.html to public/Nenad-Blagov-CV.pdf with headless Chrome (macOS).
# That is the only copy: the site's Download CV buttons serve it.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE=$(mktemp -d)
trap 'rm -rf "$PROFILE"' EXIT
"$CHROME" --headless=new --disable-gpu --user-data-dir="$PROFILE" --no-pdf-header-footer \
  --print-to-pdf="$PWD/../public/Nenad-Blagov-CV.pdf" "file://$PWD/cv.html" 2>/dev/null
