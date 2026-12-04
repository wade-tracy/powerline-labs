#!/usr/bin/env bash
# Renders the logo SVG to PNGs at the exact sizes the site uses, with Inkscape.
# Chrome draws the thin tower lines harshly at small sizes on 1x screens, so the
# site shows these Inkscape-rendered PNGs instead of the SVG.
#
# Usage: npm run render-logo
# Re-run whenever app/assets/logo/powerline-labs-lockup.svg changes, or when a new size or colour is needed
# (add it to SIZES below and to PowerlineLogo.vue).
set -euo pipefail

INKSCAPE="${INKSCAPE:-/Applications/Inkscape.app/Contents/MacOS/inkscape}"
SRC="app/assets/logo/powerline-labs-lockup.svg"
OUT="public/logo"

# height-in-css-px  tone  fill-colour
SIZES=(
  "36 dark #0f172a"   # header and phone menu (slate-900)
  "30 light #f8fafc"  # footer (slate-50)
)

cd "$(dirname "$0")/.."
mkdir -p "$OUT"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# viewBox="minx miny width height" -> aspect ratio
read -r vb_w vb_h < <(grep -o 'viewBox="[^"]*"' "$SRC" | head -1 | tr -d '"' | awk '{print $3, $4}')

for entry in "${SIZES[@]}"; do
  read -r h tone colour <<<"$entry"
  sed "s/currentColor/$colour/g" "$SRC" >"$tmp/logo.svg"
  # Fix the 1x width to a whole pixel and scale it exactly, so every density has the same shape.
  w=$(awk -v h="$h" -v W="$vb_w" -v H="$vb_h" 'BEGIN { printf "%d", (h * W / H) + 0.5 }')
  for s in 1 2 3; do
    file="$OUT/powerline-labs-$h-$tone@${s}x.png"
    "$INKSCAPE" "$tmp/logo.svg" --export-type=png --export-width=$((w * s)) --export-height=$((h * s)) \
      --export-filename="$file" >/dev/null 2>&1
    echo "$file ($((w * s))x$((h * s)))"
  done
done
