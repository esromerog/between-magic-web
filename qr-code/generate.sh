#!/bin/sh
# AI-made utility to create qr-codes based on the character IDs
#
# Generates one QR code PNG per character id.
# Each QR encodes <base-url>/bommo/<id> and is saved as <id>.png.
# Usage: qr-code/generate.sh https://your-domain.com <id> [id...]
# Output goes to qr-code/outputs (git-ignored), or $OUT_DIR if set.
set -eu

usage="usage: $0 <base-url, e.g. https://your-domain.com> <character-id> [id...]"
base="${1:?$usage}"
shift
[ "$#" -gt 0 ] || { echo "$usage" >&2; exit 1; }
base="${base%/}"
# Without a scheme, phones read the QR as plain text and open a web search.
case "$base" in
  http://*|https://*) ;;
  *) base="https://$base" ;;
esac
root="$(cd "$(dirname "$0")/.." && pwd)"
out="${OUT_DIR:-$root/qr-code/outputs}"
mkdir -p "$out"

for id in "$@"; do
  url="$base/bommo/$id"
  # -l L : lowest error correction -> fewest modules -> biggest squares
  # -s 40: 40px per module, -m 2: 2-module quiet zone
  # transparent background (RGBA), black modules
  qrencode -l L -m 2 -s 40 \
    --foreground=000000FF --background=00000000 \
    -o "$out/$id.png" "$url"
  echo "$id -> $url"
done
