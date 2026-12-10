#!/usr/bin/env bash
# Signs and verifies leanSPHINCS signatures with fresh random keys, using the
# implementation EIP-8504 names at its pinned commit, and prints their size.
# Each signature must verify, and fail once a bit is flipped or the message
# changes. Needs Rust 1.95 or later.
#
#   scripts/pq-costs/measure-signature.sh
set -euo pipefail

COMMIT=92a97c919b2f2d6fe09853090b6b23f781ecec07
RAW="https://raw.githubusercontent.com/leanEthereum/leanVM/$COMMIT/crates"
DIR=$(mktemp -d)
trap 'rm -rf "$DIR"' EXIT

mkdir -p "$DIR/crates/keccak256/src" "$DIR/crates/lean_sphincs/src" "$DIR/measure/src"
for f in lanes.rs lib.rs positions.rs single_avx512.rs; do
  curl -fsSL "$RAW/keccak256/src/$f" -o "$DIR/crates/keccak256/src/$f"
done
for f in fors.rs hash.rs lib.rs scheme.rs wots.rs; do
  curl -fsSL "$RAW/lean_sphincs/src/$f" -o "$DIR/crates/lean_sphincs/src/$f"
done

# The two crates in a workspace of their own, without leanVM's benches and lints.
cat > "$DIR/Cargo.toml" <<'EOF'
[workspace]
members = ["crates/keccak256", "crates/lean_sphincs", "measure"]
resolver = "3"

[workspace.package]
version = "0.1.0"
edition = "2024"

[workspace.dependencies]
keccak256 = { path = "crates/keccak256" }
lean_sphincs = { path = "crates/lean_sphincs" }
EOF
for crate in keccak256 lean_sphincs; do
  {
    printf '[package]\nname = "%s"\nversion.workspace = true\nedition.workspace = true\n' "$crate"
    [ "$crate" = lean_sphincs ] && printf '\n[dependencies]\nkeccak256.workspace = true\n'
  } > "$DIR/crates/$crate/Cargo.toml"
done
printf '[package]\nname = "measure"\nversion.workspace = true\nedition.workspace = true\n\n[dependencies]\nlean_sphincs.workspace = true\n' > "$DIR/measure/Cargo.toml"

cat > "$DIR/measure/src/main.rs" <<'EOF'
use lean_sphincs::{LeanSphincsSignature, key_gen, sign, verify};
use std::io::Read;

fn random<const L: usize>() -> [u8; L] {
    let mut out = [0u8; L];
    std::fs::File::open("/dev/urandom").unwrap().read_exact(&mut out).unwrap();
    out
}

fn main() {
    for round in 0..5 {
        let secret_key = random::<32>();
        let message = random::<32>();
        let pk = key_gen(&secret_key);
        let bytes = sign(&secret_key, &message).to_bytes();
        let valid = verify(&pk, &message, &LeanSphincsSignature::from_bytes(&bytes));
        let mut flipped = bytes;
        flipped[round * 1000] ^= 1;
        let rejects_flip = !verify(&pk, &message, &LeanSphincsSignature::from_bytes(&flipped));
        let rejects_other =
            !verify(&pk, &random::<32>(), &LeanSphincsSignature::from_bytes(&bytes));
        assert!(valid && rejects_flip && rejects_other);
        println!(
            "key {round}: public key {} B, signature {} B, verifies, rejects a flipped bit and another message",
            pk.to_bytes().len(),
            bytes.len()
        );
    }
}
EOF

cargo run --release --quiet --manifest-path "$DIR/Cargo.toml" -p measure
