# Withdrawal without Open Anonymity

On 31 December 2026 we withdrew zkAPI deposits on local forks of Ethereum from blocks 26,751,900 and 26,752,313. [OA Chat](https://github.com/OpenAnonymity/oa-chat/tree/d2aefeee1d2a8d89f085c9cde3b4073b82804489) build Z5HBXFZC made one of the deposits on the fork. We then cut the browser off from every server. The withdrawals used the browser data, an Ethereum RPC and the [SDK](https://github.com/ethereum/zkapi/tree/3342c95871e8422bb878ad40072687c241a68a5b/sdk) that OA Chat bundles.

## Read the browser data

OA Chat does not load without its server. The deposit stays in the browser profile under the name `chat.openanonymity.ai`.

1. Copy the browser profile. Serve a blank page over HTTPS on port 8443 of your computer, with any certificate.
2. Start Chromium on the copy with `--host-resolver-rules="MAP chat.openanonymity.ai 127.0.0.1:8443" --ignore-certificate-errors`. Open `https://chat.openanonymity.ai`.
3. Open the IndexedDB `zkapi-browser-wallet-fresh-20260930-mainnet-v1` in the developer tools. The only record of the store `runtime` holds `state`: deposit number, deposit secret, balance and the last signature.

The address you funded matters only for ETH left on it. Its key lies encrypted in the IndexedDB `oa-zkapi-address-funding-v1`. The page can decrypt it with the `browserKey` of the [same record](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/zkapi/services/addressFundingProvider.mjs#L83-L88).

## Build the escape

1. Clone the SDK at commit `3342c95`. The SHA-256 of `sdk/assets/proofs/withdrawal.pk` starts with `8e413980`, as in `sdk/assets/manifest.json`.
2. Read `currentRoot()`, `nextNoteId()` and `notes(id)` for every id from the [vault](https://etherscan.io/address/0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe#readContract) at one block. The leaf of a note with status 1 is `hash5(0x7a6b6170692e76322e6c656166, id, commitment, depositAmount, expiryTs)` of the [Poseidon library](https://etherscan.io/address/0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f#code). Every other leaf is zero.
3. Pass root, count and leaves to `browser_tree_path` in `sdk/wasm`. It fails if the leaves do not give the root.
4. Call `browser_prepare_withdrawal` with mode `escape`, your `state`, the path, a destination and no clearance. The config takes the charge cap and both signing keys from the vault.
5. Encode the result with `encodeWithdrawal` in `sdk/wallet.js`. Send it to the vault from any address. It uses 7.1 million gas. If the vault answers `StaleRoot()`, start again at step 2.
6. After 24 hours call `finalizeEscapeWithdrawal(id)` from any address.

## Results

| Case | Result |
| --- | --- |
| Deposit made in OA Chat, read from the browser data | The destination receives all 0.003166762 ETH |
| Request open, no bill received | The destination receives the full 0.005 ETH |
| Escape one second after the expiry | It starts and pays out |
| Stranger calls `claimExpired` during an escape | The call fails |
| Stranger calls `claimExpired` after the expiry | The treasury receives the deposit. The escape fails |
| Owner pauses before the escape starts | The escape fails |
| Owner pauses after the escape starts | The escape pays out |

With an open request the escape claims the balance from before that request. Open Anonymity can dispute it for 24 hours while its challenger runs.

We did not test a balance that Open Anonymity signed after a chat. A fork cannot produce its signature.

Ten expired deposits were still in the vault at block 26,752,313. The oldest had expired on 7 December.
