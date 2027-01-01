# Rebuild the release

On 31 December 2026 we rebuilt Vizor 0.0.75 for Linux from commit `03a421f10eba0b2a4288ded9142af177d4c65452`. The settings come from the [release script](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/fastlane/linux/Fastfile) and from the released files. We used Ubuntu 22.04 with its packages of 13 December 2026, g++-12, CMake 3.31.6, Flutter 3.47.8 and Rust 1.100.1.

```sh
# in /home/runner/work/vizor-wallet-deployment/vizor-wallet-deployment/source, with HOME=/home/runner
export VIZOR_RUST_TOOLCHAIN=1.100.1 VIZOR_RELEASE_VERSION=0.0.75 VIZOR_RELEASE_BUILD_NAME=0.0.75 \
  VIZOR_RELEASE_BUILD_NUMBER=206 VIZOR_RELEASE_FLAVOR=mainnet VIZOR_RELEASE_ARCH=x86_64 \
  VIZOR_RELEASE_REPOSITORY=chainapsis/vizor-wallet VIZOR_UPDATE_CHECK_ENABLED=true \
  VIZOR_COINGECKO_PRICE_BASE_URL=https://functions.vizor.cash/api/v3 \
  VIZOR_WALLET_LINK_BACKEND_URL=https://functions.vizor.cash
fvm flutter pub get
scripts/build-linux-release.sh --flavor mainnet --build-mode release --no-archive
```

We compared the build with `usr/bin` in the released AppImage. Of 485 files, 484 are identical. The launcher `vizor` has the same code and data. Packaging changed its library path.

| File | SHA-256 |
| --- | --- |
| `Vizor-linux-x86_64.AppImage` | `3c5abc99b5ba0554201c1566fbe2a2e01b641f57277c0923ed62b4c8d26a0ed9` |
| `vizor`, released | `902aef336df192c4aa7eefe26179039dc75aa61ebb5c981d27ef5068922cc0ad` |
| `vizor`, rebuilt | `f15873b465b8f59b133d94062e8f12bfc135f825c75185a0334a35c5ab605d0c` |

The comparison leaves out the 45 files outside `usr/bin`, such as the bundled GStreamer libraries. We did not build an AppImage.
