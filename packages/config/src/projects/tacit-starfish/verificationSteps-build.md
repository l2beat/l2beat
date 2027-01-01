# Rebuild the release

On 29 December 2026 we rebuilt the page of tacit.wei from commit `14a7d928a515a985a41998ef601b5827820ed89b`. We followed the [build guide](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/build/tacit-v2-dapp/README.md#build-and-verify) in the Docker image `node:22`, with esbuild 0.28.2:

```sh
git clone https://github.com/z0r0z/tacit && cd tacit
git checkout 14a7d928a515a985a41998ef601b5827820ed89b
npm ci --ignore-scripts
node build/tacit-v2-dapp/build.mjs
sha256sum build/tacit-v2-dapp/dist/tacit-v2.html
```

The file has 952,343 bytes and equals `html()` of the [page contract](https://etherscan.io/address/0x000000007B0abD51C00a2f8ECfC625d983FD1eCA#readContract#F20). Both have this SHA-256:

`188fcde2e20982cc0582955c0b74a5482778dbf5ee254e0baef2ed35a6797e84`

The build takes the WebAssembly wallet core from the repository. We rebuilt that core from `contracts/starfish/wallet` on 17 December 2026, with Rust 1.100.1 and wasm-bindgen 0.2.130. It matched byte for byte:

`42c4adcb7856d1851af18afd2b4e6b91f453bc01c226e75cb6cdd2610e18ee8e`

The core embeds its build paths. Use `/root/pass3/src` for the source and `/root/beta-final/rust/cargo` as `CARGO_HOME`:

```sh
export CARGO_HOME=/root/beta-final/rust/cargo
rustup toolchain install 1.100.1 --profile minimal --target wasm32-unknown-unknown
cargo +1.100.1 install wasm-bindgen-cli --version 0.2.130 --locked
git clone https://github.com/z0r0z/tacit /root/pass3/src && cd /root/pass3/src
git checkout 14a7d928a515a985a41998ef601b5827820ed89b && cd contracts/starfish/wallet
cargo +1.100.1 build --release --locked --lib --target wasm32-unknown-unknown --no-default-features --features wasm
$CARGO_HOME/bin/wasm-bindgen --target web --out-dir out --out-name tacit_wallet_v2 target/wasm32-unknown-unknown/release/tacit_wallet_v2.wasm
sha256sum out/tacit_wallet_v2_bg.wasm
```

We did not rebuild the fonts and the bundled JavaScript libraries.
