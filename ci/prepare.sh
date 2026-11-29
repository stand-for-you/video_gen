#!/bin/bash
# Prepare a runner (or local environment) for rendering:
# ensures Lora + any shipped TTF/OTF fonts are installed and generates paper/grain textures if needed.
set -e
cd "$(dirname "$0")/.."
mkdir -p fonts public/fonts "$HOME/.local/share/fonts"

if [ ! -s fonts/Lora.ttf ]; then
  curl -sSL --retry 3 -o fonts/Lora.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/lora/Lora%5Bwght%5D.ttf" || true
fi
if [ ! -s fonts/Lora-Italic.ttf ]; then
  curl -sSL --retry 3 -o fonts/Lora-Italic.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/lora/Lora-Italic%5Bwght%5D.ttf" || true
fi
for t in fonts/Lora.ttf fonts/Lora-Italic.ttf; do
  if [ -f "$t" ]; then
    python3 -c "import sys; sys.exit(0 if open('$t','rb').read(4) in (b'\\x00\\x01\\x00\\x00', b'OTTO', b'true') else 1)" 2>/dev/null || rm -f "$t"
  fi
done

for src_dir in public/fonts fonts; do
  if [ -d "$src_dir" ]; then
    for ttf in "$src_dir"/*.ttf "$src_dir"/*.otf; do
      [ -s "$ttf" ] || continue
      cp -f "$ttf" "$HOME/.local/share/fonts/$(basename "$ttf")"
    done
  fi
done
fc-cache -f "$HOME/.local/share/fonts" > /dev/null 2>&1 || true

if [ -f tools/make_textures.py ] && { [ ! -s public/paper.jpg ] || [ ! -s public/grain0.png ]; }; then
  python3 -c "import numpy, PIL" 2>/dev/null || pip install -q numpy pillow
  python3 tools/make_textures.py
fi
echo "prepare OK"
