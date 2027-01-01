# Rebuild the release

On 1 January 2027 we rebuilt Vizor 0.0.76 for Linux from commit `0f881918f5c7eb2aa99c77a77effe52fe7e0b906`. The settings come from the [release script](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/fastlane/linux/Fastfile) and from the released files. We used Ubuntu 22.04, CMake 3.31.6, Flutter 3.47.8 through fvm and Rust 1.100.1. The system packages came from `snapshot.ubuntu.com/ubuntu/20261213T000000Z`:

```sh
apt-get install -y --no-install-recommends curl git unzip zip xz-utils file python3 binutils \
  clang cmake ninja-build pkg-config g++ g++-12 lld llvm libgtk-3-dev libglib2.0-dev liblzma-dev \
  libsecret-1-dev libjsoncpp-dev libudev-dev libgstreamer1.0-dev libgstreamer-plugins-base1.0-dev \
  libssl-dev protobuf-compiler
```

Then run:


```sh
# in /home/runner/work/vizor-wallet-deployment/vizor-wallet-deployment/source, a clone of the commit, with HOME=/home/runner
export VIZOR_RUST_TOOLCHAIN=1.100.1 VIZOR_RELEASE_VERSION=0.0.76 VIZOR_RELEASE_BUILD_NAME=0.0.76 \
  VIZOR_RELEASE_BUILD_NUMBER=208 VIZOR_RELEASE_FLAVOR=mainnet VIZOR_RELEASE_ARCH=x86_64 \
  VIZOR_RELEASE_REPOSITORY=chainapsis/vizor-wallet VIZOR_UPDATE_CHECK_ENABLED=true \
  VIZOR_COINGECKO_PRICE_BASE_URL=https://functions.vizor.cash/api/v3 \
  VIZOR_WALLET_LINK_BACKEND_URL=https://functions.vizor.cash
fvm flutter pub get
scripts/build-linux-release.sh --flavor mainnet --build-mode release --no-archive
```

We compared the folder `release/bundle` below `build/linux` with `usr/bin` in the released AppImage. Of 485 files, 484 are identical. The launcher `vizor` has the same code and data. Packaging changed its library path.

| File | SHA-256 |
| --- | --- |
| `Vizor-linux-x86_64.AppImage` | `eac91b537a5d1496c62697aaf83a381ee0fe4a0bfb67773a763b40de1314a674` |
| `vizor`, released | `902aef336df192c4aa7eefe26179039dc75aa61ebb5c981d27ef5068922cc0ad` |
| `vizor`, rebuilt | `f15873b465b8f59b133d94062e8f12bfc135f825c75185a0334a35c5ab605d0c` |

The nine second copies of app libraries in `usr/lib` are identical too. We did not compare the bundled system libraries, such as GStreamer. We did not build an AppImage.

## Rebuild Zodl's wallet library

Zodl 3.25.1 for Android takes the library `libzcashwalletsdk.so`, with the keys and the sync, prebuilt. On 1 January 2027 we built it from [zodl-android-wallet-sdk v9.2.0](https://github.com/zodl-inc/zodl-android-wallet-sdk/tree/b369c6c8acf58e8d7bc9f90f0cb6dced6b72aa77), commit `b369c6c8acf58e8d7bc9f90f0cb6dced6b72aa77`. Upstream starts cargo through Gradle. We made the same call without Gradle:

```sh
# in rust:1.99.1-bookworm@sha256:e6f2cff35d0f309acf8433b4f05878ed77092602c5065cc81801177da0bb3a9c
# with CARGO_HOME=/home/runner/.cargo, since the library holds that path
# NDK: android-ndk-r27-linux.zip from Google, unpacked. WRAPPER: linker-wrapper.sh and .py from rust-android-gradle 0.9.6
export ANDROID_NDK=$NDK ANDROID_NDK_HOME=$NDK ANDROID_NDK_ROOT=$NDK; chmod +x $WRAPPER/linker-wrapper.sh
git clone https://github.com/zodl-inc/zodl-android-wallet-sdk && cd zodl-android-wallet-sdk
git checkout b369c6c8acf58e8d7bc9f90f0cb6dced6b72aa77 && cd backend-lib
rustup target add aarch64-linux-android && cargo fetch --locked
B=$NDK/toolchains/llvm/prebuilt/linux-x86_64/bin; T=aarch64-linux-android; CC=$B/${T}27-clang
env CARGO_NDK_MAJOR_VERSION=27 CARGO_TARGET_AARCH64_LINUX_ANDROID_LINKER=$WRAPPER/linker-wrapper.sh \
  CC_$T=$CC CXX_$T=$CC++ AR_$T=$B/llvm-ar CLANG_PATH=$CC RUSTFLAGS='--cfg zcash_voting' \
  RUST_ANDROID_GRADLE_PYTHON_COMMAND=python3 RUST_ANDROID_GRADLE_LINKER_WRAPPER_PY=$WRAPPER/linker-wrapper.py \
  RUST_ANDROID_GRADLE_CC=$CC RUST_ANDROID_GRADLE_CC_LINK_ARG=-Wl,-z,max-page-size=16384 \
  cargo build --release --target=$T --features slipstream
$B/llvm-strip --strip-unneeded -o libzcashwalletsdk.so target/$T/release/libzcashwalletsdk.so
```

For armv7 use the target `armv7-linux-androideabi`, the compiler `armv7a-linux-androideabi27-clang` and the variable `CARGO_TARGET_ARMV7_LINUX_ANDROIDEABI_LINKER`. Both libraries equal those in the released APK:

| File | SHA-256 |
| --- | --- |
| `app-zcashmainnet-foss-release.apk` | `32d056ba21b355bc49aafedd6278f1de4fa1114fe74b5b9e41b4c7a0a03d7bba` |
| `lib/arm64-v8a/libzcashwalletsdk.so`, released and rebuilt | `b27b35b5aa98d68fb1675b227a5211d8f119c823c0ab879a67a27b75240d95a8` |
| `lib/armeabi-v7a/libzcashwalletsdk.so`, released and rebuilt | `5d6be157ce009f147d92fe2755b4b071eedb442a3a0f89c7c6aceae669f9340c` |

[F-Droid](https://f-droid.org/packages/co.electriccoin.zcash.foss/) rebuilds releases and publishes one only if it equals the file on GitHub. On 1 January 2027 its newest was 3.25.0. Its file equals GitHub's, SHA-256 `765eea98b473e5fc791820aeef7f442f0f89e567a26eefa7b7f3e534bbad41a7`, and holds the same `libzcashwalletsdk.so`. We did not rebuild the rest of 3.25.1. Five more libraries come prebuilt: Keystone's `libur_registry_ffi.so`, for hardware wallets, the camera's barcode reader and three from AndroidX.

## The contracts on NEAR

On 30 November 2026 we rebuilt the contracts from the commit, build image and command that each one names in `contract_source_metadata`. Pass the same values as `NEP330_…` variables and start from an empty `target` folder, or the hash differs. The code hash of an account is the SHA-256 of its code in base58. On NEAR, `view_account` returns it.

| Account | Source | Code hash |
| --- | --- | --- |
| `intents.near` | [near/intents `16d04f6`](https://github.com/near/intents/tree/16d04f6ec4401263f8914638710260da50bb46b0) | `BtA1BEFN…` |
| `zcash-connector.bridge.near` | [btc-bridge `de9e030`](https://github.com/Near-One/btc-bridge/tree/de9e030b33864fc4fafd0d645ba553e366a4bb1f) | `HC5VEYTb…MQZp` |
| `zcash-client.bridge.near` | btc-light-client-contract `6ac0e21` | `6kwZQAJ2…` |
| `zec.omft.near` | btc-bridge `e5666ea` | `2akS4vNt…` |

The connector changed in December, and we rebuilt the new version on 21 December 2026. `eth.omft.near` and the USDC and USDT tokens publish no build data. Commit [`e67ff50`](https://github.com/near/intents/commit/e67ff50d1068f30163b8c96a6ad3efb1975dbe50) of near/intents gives their code with Rust 1.85.0 and cargo-near 0.14.1. The code hash is `CFCLCkzf…` for `eth.omft.near` and `2VUeqHTx…` for both other tokens.
