#!/usr/bin/env bash
# Compile a few small programs with a Perry package and compare each with Node. / 用套件編譯幾個小程式,逐一與 Node 比對。
#   scripts/check-kit.sh <path of perry>
set -uo pipefail
perry=$1; dir=$(cd "$(dirname "$0")/kit" && pwd); work=$(mktemp -d); bad=0; "$perry" --version || exit 1
for file in "$dir"/*.mts; do
  name=$(basename "$file" .mts); cp "$file" "$work/"; cd "$work" || exit 1
  node "$name.mts" > "$name.node" 2>&1; "$perry" compile "$name.mts" -o "$name" > "$name.log" 2>&1 || { echo "FAIL $name: does not compile"; tail -20 "$name.log"; bad=1; continue; }
  "./$name" > "$name.perry" 2>&1; code=$?
  if [[ $code == 0 ]] && cmp -s "$name.node" "$name.perry"; then echo "ok   $name"; else echo "FAIL $name: exit $code"; diff "$name.node" "$name.perry" | head -20; bad=1; fi
done
exit $bad
