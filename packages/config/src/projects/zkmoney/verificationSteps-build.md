# Rebuild the release

zk.money Desktop 0.1.37 refunds v5 balances with a separate v5 client. we rebuilt that client on 24 December 2026 from the source of Desktop 0.1.33, commit `9213be557b5ebe906f739a0dac3032f38d554070`. The [recipe](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client) uses Aztec 5.2.0 and this command:

```sh
CI=true node packages/generation-v5/scripts/build.mjs
```

All 114 files matched. Our notes record this result, we kept no log of the run. Desktop 0.1.37 ships the same 114 files in `resources/web/generations/v5`.

On 30 December 2026 we rebuilt the rest of the wallet from the [0.1.37 release workflow](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/.github/workflows/release-web-wallet-desktop.yml), commit `68246549410ec9b3a631207c8a2efc1176776363`. All 482 files in `resources/web` are identical, the v5 client included.

| File | SHA-256 |
| --- | --- |
| `zkmoney-desktop-linux-x86_64.AppImage` | `853362e0a89af98c421ac69f3185b1a4ebce33da91edd34f673e2dbc8aab592f` |
| `manifest.json` of the v5 client, released and rebuilt | `960f7cea2f99c87fb994fa41cd0dd03ff5bb7ef5c53cee00c6e266d09b74750d` |

We did not build an AppImage or compare its Electron runtime and launcher. The `VITE_` settings are not in the repository. We read them from the released app.
