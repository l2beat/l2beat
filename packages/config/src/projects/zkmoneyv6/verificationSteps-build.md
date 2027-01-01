# Rebuild the release

On 30 December 2026 we rebuilt the wallet in zk.money Desktop 0.1.37 from commit `68246549410ec9b3a631207c8a2efc1176776363`. We followed the bundle job of the [release workflow](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/.github/workflows/release-web-wallet-desktop.yml) in `/home/runner/work/zkmoney/zkmoney`. The tools were Node 24.22.2, pnpm 9.14.4, Aztec 6.0.0 and Foundry 1.8.5.

Two inputs are not in the repository:

- The `VITE_` settings and the network profile 0.38.0, which we read from the released app.
- The v5 client `generation-v5-aeedab65e3716c119c9815f9713edcc3c5dbd39a-protocol-12-7924c2d0bd29.tar.zst`, a [published archive](https://github.com/aztec-labs-eng/zkmoney/releases/tag/source-generations).

All 482 files in the AppImage's `resources/web` are identical, 114 of them from the v5 client.

The AppImage has this SHA-256:

`853362e0a89af98c421ac69f3185b1a4ebce33da91edd34f673e2dbc8aab592f`

We did not compare its other 83 files: the Electron runtime, the launcher `app.asar` and the build time. The build takes compiled contracts and circuits from the repository.
