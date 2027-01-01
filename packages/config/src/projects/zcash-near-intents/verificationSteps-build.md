# Rebuild the release

On 31 December 2026 we rebuilt Vizor 0.0.75 for Linux from commit `03a421f10eba0b2a4288ded9142af177d4c65452`. The settings come from the [release script](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/fastlane/linux/Fastfile) and from the released files. We used Ubuntu 22.04, CMake 3.31.6, Flutter 3.47.8 through fvm and Rust 1.100.1. The system packages came from `snapshot.ubuntu.com/ubuntu/20261213T000000Z`:

```sh
apt-get install -y --no-install-recommends curl git unzip zip xz-utils file python3 binutils \
  clang cmake ninja-build pkg-config g++ g++-12 lld llvm libgtk-3-dev libglib2.0-dev liblzma-dev \
  libsecret-1-dev libjsoncpp-dev libudev-dev libgstreamer1.0-dev libgstreamer-plugins-base1.0-dev \
  libssl-dev protobuf-compiler
```

Then run:


```sh
# in /home/runner/work/vizor-wallet-deployment/vizor-wallet-deployment/source, a clone of the commit, with HOME=/home/runner
export VIZOR_RUST_TOOLCHAIN=1.100.1 VIZOR_RELEASE_VERSION=0.0.75 VIZOR_RELEASE_BUILD_NAME=0.0.75 \
  VIZOR_RELEASE_BUILD_NUMBER=206 VIZOR_RELEASE_FLAVOR=mainnet VIZOR_RELEASE_ARCH=x86_64 \
  VIZOR_RELEASE_REPOSITORY=chainapsis/vizor-wallet VIZOR_UPDATE_CHECK_ENABLED=true \
  VIZOR_COINGECKO_PRICE_BASE_URL=https://functions.vizor.cash/api/v3 \
  VIZOR_WALLET_LINK_BACKEND_URL=https://functions.vizor.cash
fvm flutter pub get
scripts/build-linux-release.sh --flavor mainnet --build-mode release --no-archive
```

We compared the folder `release/bundle` below `build/linux` with `usr/bin` in the released AppImage. Of 485 files, 484 are identical. The launcher `vizor` has the same code and data. Packaging changed its library path.

| File | SHA-256 |
| --- | --- |
| `Vizor-linux-x86_64.AppImage` | `3c5abc99b5ba0554201c1566fbe2a2e01b641f57277c0923ed62b4c8d26a0ed9` |
| `vizor`, released | `902aef336df192c4aa7eefe26179039dc75aa61ebb5c981d27ef5068922cc0ad` |
| `vizor`, rebuilt | `f15873b465b8f59b133d94062e8f12bfc135f825c75185a0334a35c5ab605d0c` |

The 45 files outside `usr/bin` include second copies of app libraries. We did not compare the bundled system libraries, such as GStreamer. We did not build an AppImage.

## The contracts on NEAR

On 30 November 2026 we rebuilt the contracts from the commit, build image and command that each one names in `contract_source_metadata`. Pass the same values as `NEP330_…` variables and start from an empty `target` folder, or the hash differs. The code hash of an account is the SHA-256 of its code in base58. On NEAR, `view_account` returns it.

| Account | Source | Code hash |
| --- | --- | --- |
| `intents.near` | [near/intents `16d04f6`](https://github.com/near/intents/tree/16d04f6ec4401263f8914638710260da50bb46b0) | `BtA1BEFN…` |
| `zcash-connector.bridge.near` | [btc-bridge `de9e030`](https://github.com/Near-One/btc-bridge/tree/de9e030b33864fc4fafd0d645ba553e366a4bb1f) | `HC5VEYTb…MQZp` |
| `zcash-client.bridge.near` | btc-light-client-contract `6ac0e21` | `6kwZQAJ2…` |
| `zec.omft.near` | btc-bridge `e5666ea` | `2akS4vNt…` |

The connector changed in December, and we rebuilt the new version on 21 December 2026. `eth.omft.near` and the USDC and USDT tokens publish no build data. Commit [`e67ff50`](https://github.com/near/intents/commit/e67ff50d1068f30163b8c96a6ad3efb1975dbe50) of near/intents gives their code with Rust 1.85.0 and cargo-near 0.14.1. The code hash is `CFCLCkzf…` for `eth.omft.near` and `2VUeqHTx…` for both other tokens.
