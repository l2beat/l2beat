# Withdrawal recovery on v6

## Check a registered passkey

Desktop serves `wallet.zk.money` locally. Existing passkeys belong to `auth.zk.money`. For a signature, [WebAuthn](https://www.w3.org/TR/webauthn-3/#sctn-related-origins) checks that the second host authorizes the first. [Desktop 0.1.28](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/docs/account/web-passkey-rps.md#desktop) fetched that authorization over the public network. [Desktop 0.1.37](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/README.md?plain=1#L15-L32) serves it locally for the same domains.

We ran steps 2 to 4 with the launcher of 0.1.33. The launcher of 0.1.37 differs from it only in the version number.

1. Extract the [Linux x86-64 AppImage](https://github.com/aztec-labs-eng/zkmoney/releases/tag/v0.1.37). Its SHA-256 is `853362e0a89af98c421ac69f3185b1a4ebce33da91edd34f673e2dbc8aab592f`. All ten JavaScript files under `src` in `resources/app.asar` matched the release source. Check [which hosts the launcher serves](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/src/main.js#L190-L204) and the [local response](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/src/server.js#L403-L418). This comparison covers the launcher only.
2. Run [the launcher test](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/scripts/smoke-test.js#L616-L629). In `packages/web-wallet-desktop` use `npm ci --workspaces=false`, then `node scripts/smoke-test.js`. A request for `/.well-known/webauthn` on the passkey host returned HTTP 200 with only the wallet origin listed.
3. Repeat with a blank test page and two local test domains. Use the release’s `createLocalHttpsServer` and `buildChromeArguments`. In Chromium 156.0.8078.4 from Chrome for Testing, register a disposable virtual passkey from the wallet page. Reload twice and request a signature with a fresh challenge each time. The server received three policy requests. Both signatures used the registered credential.
4. As a control, use a second virtual credential registered directly on its own test domain. With no policy file available, that origin could still sign. The sibling wallet origin got `SecurityError`.

The test establishes that an existing passkey works across reloads with the local policy. It does not restore a funded Desktop account or test passkey synchronization between devices.

## Check independent fee options

These steps need a test script of your own.

[Desktop 0.1.37 checks the recipient and loads a sponsor](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L865-L892). Call `burnContext` with the release’s [screening client](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/screening/PredicateScreeningService.ts#L60-L98) and a local test response. HTTP 503 stopped the flow with `screening.unavailable`. A negative verdict produced `withdraw.addressBlocked`. A positive verdict reached sponsor selection. The [0.1.28 flow](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L700-L742) gave the same results. We ran both checks with 0.1.33, which holds the same code as 0.1.37 here.

The [0.6.2 CLI](https://github.com/aztec-labs-eng/zkmoney-cli/releases/tag/zkmoney-cli-v0.6.2) uses [sponsorship for withdrawals](https://github.com/aztec-labs-eng/zkmoney-cli/blob/6a8db9f3c049a9e67fdb0ad1e7381c621dffa64b/cli/src/runtime/withdraw.ts#L518-L557). Its [account commands](https://github.com/aztec-labs-eng/zkmoney-cli/blob/6a8db9f3c049a9e67fdb0ad1e7381c621dffa64b/cli/src/commands/account.ts#L27-L145) create a passkey or read a CLI account. They offer no import for an existing browser passkey. The [Oxide withdrawal script](https://github.com/aztec-labs-eng/oxide/blob/65a5c8135a2941e90a3ae2666084b211bbf9c05e/yarn-project/scripts/src/ops/withdraw_initiate.ts#L32-L48) uses [test accounts](https://github.com/aztec-labs-eng/oxide/blob/65a5c8135a2941e90a3ae2666084b211bbf9c05e/yarn-project/deploy-lib/src/setup.ts#L139-L155).

To check the SDK separately from these clients, use [sendToken](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/token/TokenService.ts#L406-L505) and [exitToL1Private](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/token/TokenService.ts#L626-L765) in the 0.1.37 source. We ran the steps with 0.1.33. The cited code is the same in both, except that 0.1.37 passes one option less to the batch.

1. Use a test account and a raw amount. Replace token and metadata reads, withdrawal planning, enclave batch construction and network dispatch with test doubles. Keep [fee selection and merging](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/ServiceBase.ts#L210-L232) and the [wallet default](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/obsidion/ObsidionWallet.ts#L556-L562).
2. Both calls without explicit send options reached `FeeUnavailableError`. Repeat with the [Fee Juice claim](#select-the-fee-payer-offline) as `sendOptions.fee.paymentMethod` and explicit gas settings. Check the payment method entering [batch construction](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/tee/teeOperation.ts#L452-L461). Return that method in the batch’s fee options, as the [builder does](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/tee/teeOperation.ts#L554-L559).
3. Inspect the options at the simulated send. Both retained the original fee method and gas settings. Its execution payload named the account as fee payer and called `claim_and_end_setup` on address 3.

This tests fee selection through dispatch. It did not spend Fee Juice, prove a new transaction or obtain a new enclave signature. The settlement below used an existing proof.

A sponsor pays the gas of your transactions on Aztec if you hold a registered name or a voucher from a registered account. Desktop stalls if the sponsor runs out of funds or fees exceed its allowance.

## Identify the payout contracts

Use an RPC that serves old blocks. On 1 January 2027 `https://eth.drpc.org` did, PublicNode did not. Start from the Ethereum contracts below. At [block 26,663,007](https://etherscan.io/block/26663007), call `PORTAL()` and `ASSET()` on each plain payout contract. Compare with the portal address and its `UNDERLYING()`. Read the Aztec token from `L2_TOKEN()`.

| Asset | Ethereum portal | Plain payout contract | Aztec token |
| --- | --- | --- | --- |
| DAI | [Portal](https://etherscan.io/address/0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042#readContract) | [Executor](https://etherscan.io/address/0x91446a27F07441677503CcE9e09FD052Eb404241#readContract) | `0x11d2bed21a36289fd6f6a6af93a546b5be7115caf957f0f700f42d56e25fe0a3` |
| sUSDS | [Portal](https://etherscan.io/address/0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8#readContract) | [Executor](https://etherscan.io/address/0xF4e5723fadccb2c809109F434e3398c68a8662D0#readContract) | `0x2905e147613fbf166db8a599524724b1fedce4d97caaf55a9d9b174ba2dc18ac` |

Both portals name the same [rollup](https://etherscan.io/address/0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f#code) and [signer registry](https://etherscan.io/address/0x8b705C3519169F29850D156574ec377B686bd9CD#code). Each executor’s `FEE()` returned 10¹⁷ base units. These checks require a known starting address. They cannot authenticate a new list supplied to the wallet.

Since 23 December 2026 Desktop pays out through one [MultiStepExecutor](https://etherscan.io/address/0xb1CCd623cbc0a7342dc4a79EA54806Dad998C742#code) for all portals. The plain payout contracts still work.

## Finish a proven DAI withdrawal

1. Read the [settlement transaction](https://etherscan.io/tx/0x22ec7541e3d3d037b2fd1f688d21b87db3018c5db8c9b00510e4935d2189c253#eventlog). Decode the nested `withdraw` call beginning at selector `0x5bfb35f4` with the DAI portal ABI. Check the signed checkpoint number (61,984) and the executor above.
2. Re-encode the tuple unchanged. Use historical `eth_call` to the portal from `0x0000000000000000000000000000000000001234`. The call succeeded at block 26,662,883 and reverted at 26,662,884 with `OxidePortal__WithdrawalAlreadyClaimed` (`0x0472644e`).
3. Repeat steps 1 and 2 with a [settlement through the MultiStepExecutor](https://etherscan.io/tx/0xff1802a9c218cf2739d96ac853cc8b96917b56ec5c63f39426369145f405b0c0#eventlog). The call succeeded at block 26,751,497 and reverted at 26,751,498 with the same error.
4. Decode the recipient and tip amount of the first settlement from the two words of `userPayload`. The executor reads the tip recipient separately from `relayerPayload`. In the receipt, follow 9 DAI into the executor. It sent 8.8 DAI to the recipient, 0.1 to the fee beneficiary and 0.1 as a tip.

## Start a new withdrawal

The [wallet checks the recipient and loads a sponsor](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L878-L892) before burning the notes. The [account](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/contracts/contracts/alpha/alpha_account/src/main.nr#L82-L94) accepts [Fee Juice already held or claimed in the transaction](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/contracts/contracts/alpha/lib/src/utils.nr#L23-L33).

The [wallet’s default send method](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/obsidion/ObsidionWallet.ts#L556-L562) throws `FeeUnavailableError` without explicit fee options. Two checks show how far a replacement client can get.

### Fund the account

This [Fee Juice deposit](https://etherscan.io/tx/0x6d00c31d32b92748ed6277250d34a27f58cf12555952253a94278e723b69cc75#eventlog) is a separate example. It does not establish how the DAI withdrawal was funded.

1. Match the transfer of 25 × 10¹⁸ base units into the [fee portal](https://etherscan.io/address/0x534361be805CA30Bdb6404eC5E6cDAFFB3E9f3b3#code) to `DepositToAztecPublic`. Read the destination Aztec account from `to`.
2. Find `MessageSent` at index 2,786 in the [inbox](https://etherscan.io/address/0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD#code). Define `H` as a zero byte followed by the first 31 bytes of SHA-256. Check that `H(abi.encodeWithSignature("claim(bytes32,uint256)", to, amount))` equals the message content.
3. The inbox aliases the fee portal to address 3. The Aztec fee token also has address 3. Compute `H(abi.encode(address(3), uint256(1), bytes32(uint256(3)), uint256(2070860440), content, secretHash, index))`. Both events give the same key, `0x00fc5d2e9e466d21cf7f1fa431af08dab3c7e6ef2d26d9255da396fcc84f93ae`.

### Select the fee payer offline

This step needs a test script of your own.

In the wallet’s pinned SDK, call [BaseWallet.completeFeeOptions](https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/yarn-project/wallet-sdk/src/base-wallet/base_wallet.ts#L280-L301) with a test sender. Supply gas limits and price caps locally. Let a stub node return `txsLimits.gas` from `getNodeInfo`. Omitting `feePayer` selects an existing Fee Juice balance. The sender’s address selects a claim and a different address selects an external payer.

Build a [claim](https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/yarn-project/aztec.js/src/fee/fee_juice_payment_method_with_claim.ts) with a test secret, amount 1 and leaf index 1. Its execution payload calls `claim_and_end_setup` on address 3 with the sender and secret. This checks call construction only.

## Recover a late withdrawal

You can [recover the funds](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L180-L196) of a late withdrawal that converts DAI or adds ETH, of a [stuck savings move](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L146-L149) and of a failed transfer through Across. A recovery publishes the amount together with the Ethereum account that owns your name.

## Burn and signed checkpoint

Use the DAI settlement above. Retrieve both proposals’ blobs from an archive such as `https://api.blobscan.com/blobs/<versioned hash>/data` and check their versioned hashes against Ethereum and the rollup’s `CheckpointProposed` events. Decode each with `decodeCheckpointBlobDataFromBuffer` from `@aztec-labs/blob-lib@6.0.0`.

- [Checkpoint 61,973](https://etherscan.io/tx/0x7f085660f2655a5089e68d16cd105d8feda7926600362fb8b45d3711ef198a6b#eventlog) contains Aztec block 97,000. Its only transaction has one message to Ethereum.
- [Checkpoint 61,984](https://etherscan.io/tx/0xc3b40cdfe1ce4249d40aaf32ea2722643b8a31daa2b2930ed8a5b6febe7890cd#eventlog) contains empty block 97,011. The enclave signed against this later archive root. Both checkpoints belong to epoch 2,626.

### Check the payout instructions

1. Check that `H(userPayload)` equals `content.userPayloadHash` in the portal call. Encode the five content fields in order with the selector for `withdraw(address,bytes32,uint256,uint256,uint256)`. Apply `H` to get `contentHash`.
2. Compute `H(abi.encodePacked(L2_TOKEN, uint256(2070860440), address(portal), uint256(1), contentHash))`. The result matches both the blob message and the [outbox](https://etherscan.io/address/0xFD2a12658A82d7156DA56c7A8d49A69fC966c8D1#code) event `MessageConsumed`, giving `0x00d6a0bcb5e087d8f9e0fcc195ec1731ab59a2b6ec9a8fdbe680b52f09ea7b33`.
3. Start at leaf 20. For each of the five siblings in `path`, apply `H` to the concatenated pair, sibling first for odd indices. Halve the index, rounding down. At Ethereum block 26,662,883 the result matches the root in `getRootData(2626, 32)`.

### Check the enclave signature

At that block the rollup’s latest proven checkpoint was 61,984. Read `archiveAt(61984)` and compare it with the second proposal. Compute the full SHA-256 digest of `abi.encodePacked(uint8(2), address(TEE_REGISTRY), archiveRoot, withdrawalId, messageHash)`. Recover the signer from `teeSignature` with that digest. The registry’s `isTeeRegistered` returned true for `0x04Ffc6aD66934937737DD5Fea303bd0903B7625e`.

The replay reuses this signature. A new withdrawal needs its own authorization.

## Windows and macOS builds

On 31 December 2026 we unpacked the other installers of Desktop 0.1.37 without running them.

| File | SHA-256 |
| --- | --- |
| `zkmoney-desktop-mac-arm64.dmg` | `442942871bb693517b8a3b558ea57daa59547f904af426d6008190be0831066b` |
| `zkmoney-desktop-mac-x64.dmg` | `f0a96dcd308fff08203f2d715953828af0b003b0b8ebc9fc920e797ff347b25c` |
| `zkmoney-desktop-windows-setup.exe` | `9541ac23033f4995301122a4e4bf8352a6a6b273e7875813059eae527f0a37d6` |

1. Unpack the files with 7-Zip. On Windows the app sits in `$PLUGINSDIR/app-64.7z` inside the installer. In the DMG files leave out the names that contain `:com.apple`. Compare the 482 files of `resources/web` with the Linux AppImage of the same release. All matched.
2. Compare the launcher `app.asar`. It is identical on macOS. On Windows 14 of its 84 files differ only in line endings.
3. Compare the runtime with [Electron 43.8.7](https://github.com/electron/electron/releases/tag/v43.8.7). The code matched. Names, icons and signature data differ. The Windows app adds `elevate.exe`, which we did not compare. For macOS compare the apps in the DMG files with Electron's zip files.
4. Look for a developer signature. Windows has none, and neither macOS app names a developer. Both systems [warn at the first start](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/README.md?plain=1#L283-L289). Compare the hash before you confirm.

## App with false contract lists

On 31 December 2026 we started Desktop 0.1.37 for Linux several times without an account. The app loads two files from Aztec Labs, the profile `https://cdn.zk.money/profiles/v6/current.json` and the contract list `https://cdn.zk.money/manifest/v6/v6-prod/releases.json`. The shipped copy is the profile inside the installer. We replaced the address of the DAI portal in both answers with a made-up one. For that, `CHROME_PATH` names a script that starts Chrome with a debugging port.

1. Default settings, profile and contract list changed. The app asked Ethereum about the made-up portal and showed no warning.
2. Shipped copy on, profile changed. The wallet page did not fetch the profile and asked only about the real portal. The [launcher still requests the profile](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/src/main.js#L241-L243) at each start and does not use its addresses.
3. Shipped copy on, contract list changed. The app stopped with "Something went wrong". The browser console names the cause, "no deployment for pinned portal".
4. On 25 December 2026 we opened Endpoint Settings of Desktop 0.1.33 from the tray icon, turned on "Use the shipped copy, whatever the live service says" and chose "Save and relaunch". The app showed the notice. It fetched the contract list and the list for v5.

The portal names the registry that [vouches for the enclave's key](https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/yarn-project/oxide-client/src/fleet_signer.ts#L169-L190). Without the shipped copy, Aztec Labs can name a false portal and make the app encrypt your payments to its own key. `OBSIDION_BOOT_FROM_BAKED_PROFILE=1` sets the same switch at the start. On 31 December 2026 the shipped and the live profile were the same document.

The profile names the portal and [the code of your account](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/config-client/src/toContractServiceConfig.ts#L25-L71). The contract list [arrives without a signature](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/oxide/index.ts#L711-L744).

The app always fetches [the list for v5](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/config-client/src/walletProfile.ts#L183-L207) live. A separate unsigned list switches on withdrawals through Across, a bridge. Across receives the amount and route for a quote and later the [transaction hash](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/bridgeOutQuote.ts#L294-L307). The wallet reads the payout through a public endpoint of the destination chain, which the settings cannot change.

## App without the account service

On 31 December 2026 we ran Desktop 0.1.37 for Linux with an unfunded test account. We changed the answers of the Ethereum endpoint and one answer of the Aztec node in the browser, as if the account's name were registered.

1. Open the Accounts or Wallet screen with no server blocked. `account.zk.money` received the key ID at once and then every 60 seconds. XMTP received it at each start. The requests to `account.zk.money` stopped on the Withdraw screen.
2. Enter a recipient under Withdraw. `wallet.zk.money/svc/predicate` and PublicNode's Optimism endpoint received the address within a second. Returning to Wallet sent the key ID again.
3. Point `account.zk.money` and `api.production.xmtp.network` to `0.0.0.0` in the hosts file and start Desktop. It opened the saved account and showed the balance. The withdrawal accepted a recipient and reached the amount. No DNS query and no connection went to either host.

On 24 December 2026 we ran two more checks with Desktop 0.1.33.

1. Start with an empty profile and only the account service blocked. The passkey of the account signed in.
2. Repeat over NymVPN with a random exit and only the account service blocked. The withdrawal reached the amount again. Two of nine exits got HTTP 403 from `wallet.zk.money`, which stops the recipient check. Another exit worked.

We did not submit a withdrawal. In the source, the [withdrawal](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L878-L892) and the v5 refund never call the account service. The invite row on the [Accounts](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet/src/ui/portfolio/PortfolioScreen/PortfolioScreen.tsx#L118) and [Wallet](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet/src/ui/wallet/WalletScreen/WalletScreen.tsx#L146) screens sends it the key ID [every minute](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/invite/loadInvite.ts#L31-L41). After you sign, the app [returns to Wallet](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/withdrawScreenFlow.ts#L570-L581) by itself.

The messaging network XMTP carries requests between contacts and receives an identifier of your account (key ID). Its operator [shuts the network down](https://blog.xmtp.org/self-hosted-xmtp/) on 1 February 2027.

PublicNode's Optimism endpoint receives each recipient entered on the Withdraw page and each address typed into a recipient search or new contact. That lookup finds accounts of the crypto card ether.fi Cash.

The screening server passes each withdrawal address to the company [Predicate](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/address-screening.md?plain=1#L3-L18), which checks it against a sanctions policy.

## Withdraw without Aztec Labs

On 31 December 2026 we checked which steps you can do if Aztec Labs is gone and Aztec's sequencers keep running.

| Step | With what | Tested |
| --- | --- | --- |
| Sign with your passkey | Desktop | [Browser test](#check-a-registered-passkey) |
| Read your balance | Your own Aztec and Ethereum nodes, plus a saved contract list | [Desktop stops without the list](#app-without-the-contract-list) |
| Get an enclave signature | The approved image on your own AWS account | [Registration replayed](#register-an-enclave) |
| Pay the Aztec fee | A client that spends Fee Juice | [Simulated](#check-independent-fee-options) |
| Pay out on Ethereum | Any wallet with ETH | [Settlements replayed](#finish-a-proven-dai-withdrawal) |

We did not run all steps together. One account registered all four enclaves.

### App without the contract list

We started Desktop 0.1.37 with a saved test account, the shipped copy on and `cdn.zk.money` pointed to `0.0.0.0`. The account opened. The app could not load the DAI token and sent no request to any Ethereum or Aztec node. With `cdn.zk.money` reachable it asked both. With all Aztec Labs hosts blocked it stopped with "zk.money cannot reach the network".

[Aztec Labs' own instructions](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/exit.md?plain=1#L50-L53) say that a withdrawal still needs its address screening and its fee sponsor.

The [contract list](https://cdn.zk.money/manifest/v6/v6-prod/releases.json) loads live, even with the shipped configuration on. To replace the list, turn that setting off and enter another Configuration URL.

### Register an enclave

[Oxide's guide](https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/enclave/index.md) covers build, start and registration. Build the image with [build-enclave.sh](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/scripts/build-enclave.sh). The keccak256 hash of its PCR0 must equal `PCR0_HASH()` of the TeeRegistry. We tested only the registration:

1. Fork Ethereum at block 26,703,749. Check that `isTeeRegistered(0x7A52F47737A36DAD5Eae0f93233cc72DF0064091)` on the [TeeRegistry](https://etherscan.io/address/0x8b705C3519169F29850D156574ec377B686bd9CD) returns false.
2. Give a fresh address ETH with `anvil_setBalance`. From it, send the calls of the next seven transactions to the registry again, unchanged. They stand in blocks 26,703,750 to 26,703,758. The [last one](https://etherscan.io/tx/0x3593acfd92bf0a722abf48abbf846fc0264f588b5ef39908f7fbe5d0c6697036) is `registerTee`.
3. All seven succeed and use 77 million gas together. The registry then returns true.

A new enclave needs its own attestation from AWS. Register it [within an hour](https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/enclave/register.md?plain=1#L9) of its start. Its signatures count once the registration is in a proven Aztec block. Then enter its address in Desktop as "Enclave URL" under Endpoints. We did not start one.

## Freeze the portals

1. Fork Ethereum at block 26,751,497. Call `freeze()` on the [DAI portal](https://etherscan.io/address/0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042) from a fresh address. It reverts with `OxidePortal__RollupStillCanonical`.
2. `REGISTRY()` of the portal names Aztec's registry. Act as its `owner()` with `anvil_impersonateAccount`, give it ETH and call `addRollup`. Use `anvil_setCode` for a contract whose `getVersion()` returns an unused number.
3. Call `freeze()` again from the fresh address. It succeeds and records checkpoint 76,634.
4. Take the nested `withdraw` call of [this settlement](https://etherscan.io/tx/0xff1802a9c218cf2739d96ac853cc8b96917b56ec5c63f39426369145f405b0c0) and send it to the DAI portal from the fresh address. The withdrawal was proven before the freeze and still pays out.

## Refund v6 notes after a freeze

Desktop 0.1.37 refunds only deployments [on another rollup than its own](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/oxide/index.ts#L557-L572), such as v5. A v6 refund needs a client built from [Oxide's library](https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/sdk/refunds.md).

We ran Oxide's own test at commit [fe1400f](https://github.com/aztec-labs-eng/oxide/tree/fe1400faafcb10529fff9c7b8abe33157b5cefb6) in a container without network. It needs the Aztec 6.0.0 toolchain and ran within 5 GB of memory.

1. Build the repository as its [README](https://github.com/aztec-labs-eng/oxide/blob/fe1400faafcb10529fff9c7b8abe33157b5cefb6/README.md) says, with `./bootstrap.sh`. In `yarn-project/end-to-end` run `yarn test:e2e src/e2e_frozen_notes_refund.test.ts`.
2. The test starts a local Aztec network, deposits, freezes the portals and refunds the notes with real refund proofs. All 16 cases passed.
3. One account refunds with the second of its two passkeys. A repeated refund and a refund with a foreign passkey fail.
4. Run `src/e2e_oxide_portal/frozen_withdrawals.test.ts` the same way. A withdrawal proven before the freeze pays out. One started after it fails and leaves its notes to a refund.

The test uses its own root certificate instead of AWS's and runs the enclave's code outside Nitro. No v6 refund exists on Ethereum.

A refund reads Aztec's state at the freeze. You need an archive node of the old rollup or a [snapshot](https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/portal/freeze.md?plain=1#L43-L56) made while one still runs.

## Waiting time of a withdrawal

A withdrawal can be paid out on Ethereum once Aztec has proven the checkpoint that contains it. We measured this wait for every checkpoint of the [rollup](https://etherscan.io/address/0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f#code) from block 26,160,102 to [block 26,755,713](https://etherscan.io/block/26755713), 1 January 2027.

1. Read `CheckpointProposed`, `L2ProofVerified` and `PrunedPending`.
2. For each proof take the oldest checkpoint it covers. The wait is the time between both transactions.

The rollup took 77,390 checkpoints. The longest wait was 1.1 hours. The longest time without any proof was 1.6 hours, on 4 December 2026. On one occasion the rollup dropped checkpoints that had no proof in time. A withdrawal in such a checkpoint has to be included again.
