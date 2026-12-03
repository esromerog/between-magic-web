#!/bin/sh
# AI-made utility for taking orders: type the number of the drink, get its QR.
#
# For each order it creates a new character in the database, then runs
# generate.sh to make the QR for <base-url>/bommo/<new id> and opens it.
# Usage: qr-code/order.sh https://your-domain.com
# A local address (localhost, 192.168.x.x, ...) uses the local database,
# anything else uses maincloud. Set SERVER to override.
set -eu

base="${1:?usage: $0 <base-url, e.g. https://your-domain.com>}"
case "${base#*://}" in
  localhost*|127.*|10.*|192.168.*|*.local|*.local[:/]*) server="http://127.0.0.1:3001" ;;
  *) server="maincloud" ;;
esac
server="${SERVER:-$server}"
db=between-magic-db
dir="$(cd "$(dirname "$0")" && pwd)"
out="${OUT_DIR:-$dir/outputs}"
PATH="$HOME/.local/bin:$PATH"

# One character id per line
ids() {
  result=$(spacetime sql --no-config --server "$server" "$db" \
    "SELECT character_id FROM character" 2>/dev/null) || return 1
  printf '%s\n' "$result" | awk 'NF == 1 && $1 ~ /^[0-9]+$/ { print $1 }'
}

order() { # $1 = matcha | coffee | tea
  before=$(ids) || { echo "Can't read the database at $server." >&2; return 1; }
  error=$(spacetime call --no-config --server "$server" "$db" create_character \
    "{\"drink_base\":{\"$1\":[]},\"milk\":{\"whole\":[]},\"flavor\":{\"plain\":[]},\"temperature\":{\"hot\":[]},\"size\":{\"small\":[]}}" \
    2>&1) || { printf '%s\n' "$error" >&2; return 1; }
  after=$(ids) || { echo "Created, but couldn't read the new id." >&2; return 1; }
  new=$(printf '%s\n' "$after" | old="$before" awk '
    BEGIN { n = split(ENVIRON["old"], a, "\n"); for (i = 1; i <= n; i++) seen[a[i]] = 1 }
    NF && !seen[$1]')
  case "$new" in
    ""|*[!0-9]*)
      echo "Couldn't tell which character is this order (is someone else creating them?)." >&2
      return 1 ;;
  esac
  OUT_DIR="$out" "$dir/generate.sh" "$base" "$new" || return 1
  [ -n "${NO_OPEN:-}" ] || open "$out/$new.png"
}

echo "Database: $db on $server"
while true; do
  printf '\n1) matcha  2) latte  3) tea  q) quit\n> '
  read -r choice || break
  case "$choice" in
    1) order matcha || true ;;
    2) order coffee || true ;;
    3) order tea || true ;;
    q) break ;;
    *) echo "Type 1, 2, 3 or q." ;;
  esac
done
