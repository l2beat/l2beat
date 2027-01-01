# Rebuild the release

On 30 December 2026 we rebuilt the wallet in zk.money Desktop 0.1.37 from commit `68246549410ec9b3a631207c8a2efc1176776363`. We followed the bundle job of the [release workflow](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/.github/workflows/release-web-wallet-desktop.yml) in `/home/runner/work/zkmoney/zkmoney`. The tools were Node 24.22.2 (the repository names 24.22.3), pnpm 9.14.4, Aztec 6.0.0 and Foundry 1.8.5.

Three inputs are not in the repository:

- The `VITE_` settings that the workflow takes from GitHub's `secrets` and `vars`. We read them from the released app.
- The network profile 0.38.0, which Aztec Labs [serves](https://cdn.zk.money/profiles/v6/0.38.0.json).
- The v5 client `generation-v5-aeedab65e3716c119c9815f9713edcc3c5dbd39a-protocol-12-7924c2d0bd29.tar.zst`, a [published archive](https://github.com/aztec-labs-eng/zkmoney/releases/tag/source-generations).

These are the steps of the workflow, without its tokens:

```sh
git clone --branch v0.1.37 https://github.com/aztec-labs-eng/zkmoney.git && cd zkmoney
git -c url.https://github.com/aztec-labs-eng/.insteadOf=git@github.com:aztec-labs-eng/ submodule update --init vendor/oxide
corepack enable && pnpm install --frozen-lockfile
pnpm build-contracts
OXIDE_REFUND_CIRCUITS=required pnpm build:web-deps
# unpack the v5 client into packages/generation-v5/dist and export the VITE_ settings
source packages/tooling/deployctl/bash/lib/web_common.sh && load_wallet_target_env prod
export DESKTOP_PAGE_HOSTNAME=wallet.zk.money
SKIP_MONOREPO_BUILD=1 REQUIRE_SOURCE_GENERATIONS=true ./packages/web-wallet-desktop/scripts/build-web.sh
```

The build loads the newest network profile, on 1 January 2027 still 0.38.0. A later profile gives other files. The result is in `packages/web-wallet-desktop/web`. All 482 files in the AppImage's `resources/web` are identical, 114 of them from the v5 client.

The AppImage has this SHA-256:

`853362e0a89af98c421ac69f3185b1a4ebce33da91edd34f673e2dbc8aab592f`

The build does not cover its other 83 files. On 1 January 2027 we compared its runtime with the official [Electron 43.8.7](https://github.com/electron/electron/releases/tag/v43.8.7). Of Electron's 74 files, 72 are identical and packaging leaves out two. Not compared are the start script, six system libraries, the icon, the build time and the launcher's 67 npm files, such as node-forge. The launcher's ten source files [match the repository](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey). The build takes compiled contracts and circuits from the repository.

## Other builds

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](https://ethbeat.org/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [enclave build](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image) rebuilds the approved image, whose PCR0 hash the TeeRegistry holds. The v5 recovery client has [its own recipe](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client).
