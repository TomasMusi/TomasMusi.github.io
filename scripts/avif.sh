#!/usr/bin/env bash
# Generates an .avif next to every photo in public/media (requires ImageMagick + libavif's avifenc).
# The pages serve AVIF through <picture> and fall back to the .webp, so both files must exist.
# Video posters are skipped: <video poster> has no fallback mechanism. Re-run after adding photos
# (and after scripts/gallery-thumbs.sh); files that are already up to date are left alone.
set -euo pipefail
cd "$(dirname "$0")/../public/media"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for webp in *.webp; do
  name=${webp%.webp}
  [[ $name == *poster* ]] && continue
  [[ -f $name.avif && $name.avif -nt $webp ]] && continue
  magick "$webp" "$tmp/$name.png"
  avifenc -q 55 -s 4 -y 420 "$tmp/$name.png" "$name.avif" >/dev/null
  echo "$name.avif"
done
