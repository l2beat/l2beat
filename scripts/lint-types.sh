#!/usr/bin/env bash
# Runs the lint rules that need type information. See lint/README.md.
#
# Biome reports a rule that biome.json does not enable as "info" and exits 0,
# so this script fails on any finding itself.

set -euo pipefail

output="$(biome lint --colors=off --only=nursery/noFloatingPromises \
  --only=nursery/noMisusedPromises "$@" 2>&1)" || {
  echo "$output"
  exit 1
}
echo "$output"
! grep -qE 'lint/nursery/(noFloatingPromises|noMisusedPromises)' <<<"$output"
