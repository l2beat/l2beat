# Rebuild the release

zk.money Desktop 0.1.37 refunds v5 balances with a separate v5 client. We rebuilt that client on 24 December 2026 from the source of Desktop 0.1.33, commit `9213be557b5ebe906f739a0dac3032f38d554070`. The [recipe](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client) uses Aztec 5.2.0 and this command:

```sh
CI=true node packages/generation-v5/scripts/build.mjs
```

All 114 files matched. Our notes record this result, we kept no log of the run. Desktop 0.1.37 ships the same 114 files in `resources/web/generations/v5`.

On 30 December 2026 we rebuilt the rest of the wallet from the [0.1.37 release workflow](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/.github/workflows/release-web-wallet-desktop.yml), commit `68246549410ec9b3a631207c8a2efc1176776363`. All 482 files in `resources/web` are identical. For that run we took the v5 client from Aztec Labs' [published archive](https://github.com/aztec-labs-eng/zkmoney/releases/tag/source-generations).

| File | SHA-256 |
| --- | --- |
| `zkmoney-desktop-linux-x86_64.AppImage` | `853362e0a89af98c421ac69f3185b1a4ebce33da91edd34f673e2dbc8aab592f` |
| `manifest.json` of the v5 client, released and rebuilt | `960f7cea2f99c87fb994fa41cd0dd03ff5bb7ef5c53cee00c6e266d09b74750d` |

We did not build an AppImage. On 1 January 2027 we compared its runtime with the official [Electron 43.8.7](https://github.com/electron/electron/releases/tag/v43.8.7). Of Electron's 74 files, 72 are identical and packaging leaves out two. The launcher's source files [match the repository](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey). The `VITE_` settings are not in the repository. We read them from the released app.

## Contracts and verifiers

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](https://ethbeat.org/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits.
