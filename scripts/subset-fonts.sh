#!/usr/bin/env bash
# Builds src/fonts/ from the @fontsource-variable packages (requires fonttools: `pip install fonttools brotli`).
# The stock "latin-ext" files are 14–18 KB each and the site only needs the Czech letters out of them,
# so each is cut down to a "czech" subset; the "latin" files are copied unchanged.
# The unicode-range of the czech @font-face rules in src/index.css must match CZECH below.
set -euo pipefail
cd "$(dirname "$0")/.."

# Č č Ď ď Ě ě Ň ň Ř ř Š š Ť ť Ů ů Ž ž — the Czech letters that live outside the latin subset.
CZECH="U+010C-010F,U+011A-011B,U+0147-0148,U+0158-0159,U+0160-0161,U+0164-0165,U+016E-016F,U+017D-017E"

mkdir -p src/fonts
for family in bricolage-grotesque geist geist-mono; do
  files=node_modules/@fontsource-variable/$family/files
  cp "$files/$family-latin-wght-normal.woff2" "src/fonts/$family-latin.woff2"
  pyftsubset "$files/$family-latin-ext-wght-normal.woff2" --unicodes="$CZECH" --flavor=woff2 \
    --layout-features='*' --output-file="src/fonts/$family-czech.woff2"
done
ls -l src/fonts
