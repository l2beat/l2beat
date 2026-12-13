#!/usr/bin/env bash
# Prints the pinned ethereum/lean-sphincs spec's signature size and cost model,
# then runs the repo's TypeScript leanSPHINCS test suite (which checks the
# official formal/Tests/Spec.lean KAT byte for byte plus bit-flip and
# wrong-message rejection).
#
#   scripts/pq-costs/measure-signature.sh
set -euo pipefail

COMMIT=e03316dff00781c6e11a9ddaba15d3f6b63a87d5
RAW="https://raw.githubusercontent.com/ethereum/lean-sphincs/$COMMIT"
DIR=$(mktemp -d)
trap 'rm -rf "$DIR"' EXIT

mkdir -p "$DIR/scripts" "$DIR/evm"
curl -fsSL "$RAW/scripts/scheme.py" -o "$DIR/scripts/scheme.py"
curl -fsSL "$RAW/evm/gas.json" -o "$DIR/evm/gas.json"

python3 "$DIR/scripts/scheme.py"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
pnpm --dir "$ROOT" exec mocha src/pages/pqai/leansphincs/crypto/leanSphincs.test.ts
