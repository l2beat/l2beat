# Rebuild the release

On 16 December 2026 we rebuilt Bramble 0.10.13 for Chrome from commit `829adb3ddbf090b158e4ce653a135eac1f6cedf2`. The [build guide](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/BUILDING.md) describes the Firefox package. `bun run package:extension` makes the Chrome package.

```sh
# in node:24-bookworm@sha256:8fa96264f302f58bbb13aa7339c541547b56975766ce956c875da149452a3e40, with zip installed
git clone https://github.com/starknet-innovation/bramble && cd bramble
git checkout 829adb3ddbf090b158e4ce653a135eac1f6cedf2
npm install -g bun@1.4.4
bun install --frozen-lockfile
bun run vendor:argent
bun run vendor:privacy
bun run package:extension
sha256sum artifacts/bramble-0.10.13.zip
```

Our zip and the released `bramble-0.10.13.zip` have the same SHA-256, so all 23 files in them are identical:

`9a8252631dbf695216bac0a513113113c734193a2d0b17e64a236482f6d06cd9`

## Rebuild the key module

One of these files is a prebuilt WebAssembly module, `krusty_kms_wasm_bg.wasm`. It comes from the npm package `@starknetfoundation/krusty-kms-wasm` 4.1.0. On 1 January 2027 we rebuilt it from commit `a667f8afefcef36dc56c8ade2ac57bd6e3b00a46`, which npm's build attestation names:

```sh
# in rust:1.100.1-bookworm@sha256:ee8a3230f0354f37138a93947f3e75893448215e160623e125340aa2da114b1d
# with CARGO_HOME=/home/runner/.cargo and in the folder /home/runner/work/krusty-kms, since the module holds both paths
git clone https://github.com/starknet-innovation/krusty-kms && cd krusty-kms
git checkout a667f8afefcef36dc56c8ade2ac57bd6e3b00a46
rustup target add wasm32-unknown-unknown
cargo install wasm-pack --version 0.15.0 --locked
bash .github/scripts/install-wasm-bindgen-cli.sh
cd crates/wasm
wasm-pack build --release --target web --mode no-install --scope starknetfoundation --out-dir pkg
sha256sum pkg/krusty_kms_wasm_bg.wasm
```

Both modules have the same SHA-256:

`106756a264d507811429540480cf643120bec09b7c0b82f5dd61ebbaf36fea6d`
