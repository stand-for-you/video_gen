#!/bin/bash
# Prepare a runner for rendering: Lora font installed for the browser and copied to public/fonts,
# and paper/grain textures made if missing.
# Usage: bash ci/prepare.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p fonts public/fonts "$HOME/.local/share/fonts"
for n in Lora Lora-Italic; do   # work folder without the font: fetch it (SIL Open Font Licence, Google Fonts repo)
  if [ ! -s "fonts/$n.ttf" ]; then
    u="https://raw.githubusercontent.com/google/fonts/main/ofl/lora/${n}%5Bwght%5D.ttf"
    curl -fsSL --retry 3 -o "fonts/$n.ttf" "$u" || { echo "WARNING: could not get $n.ttf; a fallback font will be used"; rm -f "fonts/$n.ttf"; }
  fi
done
for n in Lora Lora-Italic; do
  if [ -s "fonts/$n.ttf" ]; then
    cp "fonts/$n.ttf" "$HOME/.local/share/fonts/$n.ttf"
    [ -s "public/fonts/$n.ttf" ] || cp "fonts/$n.ttf" "public/fonts/$n.ttf"
  fi
done
fc-cache -f "$HOME/.local/share/fonts" > /dev/null 2>&1 || true
if [ ! -s public/paper.jpg ] || [ ! -s public/grain0.png ]; then
  python3 -c "import numpy, PIL" 2>/dev/null || pip install -q numpy pillow
  python3 tools/make_textures.py
fi
echo "prepare OK"
