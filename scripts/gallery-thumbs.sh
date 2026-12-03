#!/usr/bin/env bash
# Generates the smaller "-xs" gallery thumbnails from the existing "-sm" ones (requires libvips).
# Run scripts/avif.sh afterwards to create the .avif versions.
# Widths must match XS_WIDTH in src/components/Gallery.tsx. Re-run after adding a photo to `gallery`.
set -euo pipefail
cd "$(dirname "$0")/.."

media=public/media
# Only the entries inside `export const gallery: Photo[] = [ ... ]` in src/content.ts.
awk '/^export const gallery/{on=1; next} on && /^\]/{exit} on' src/content.ts |
  while IFS= read -r line; do
    src=$(grep -oP "src: '\K[^']+" <<<"$line") || continue
    if [[ $line == *"wide: true"* ]]; then width=760
    elif [[ $line == *"tall: true"* ]]; then width=360
    else width=480
    fi
    vipsthumbnail "$media/$src-sm.webp" --size "${width}x" -o "$PWD/$media/$src-xs.webp[Q=72,strip]" 2> >(grep -v openslide >&2)
    echo "$src-xs.webp (${width}w)"
  done
