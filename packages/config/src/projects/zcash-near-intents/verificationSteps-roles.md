## Roles in the swap contract

Call `acl_get_permissioned_accounts` with no arguments on `intents.near` through any NEAR RPC. Then read `view_account` and `view_access_key_list` for each holder. `get_policy` on `intents.sputnik-dao.near` returns the signers and the threshold.

On 2026-12-31, at NEAR block 231,544,340:

- `DAO`: `intents.sputnik-dao.near`, 3 of 5.
- `PauseManager`: `8e69c33b…55d3`, `5024319f…692c`, `9600c0ec…63ae`, `ac39364a…f538`, `e33d30ea…68d0`, `c98fb45f…1c34` and `pm.bridge.near`. None holds contract code, and each has one full-access key. The first four are signers of the multisig.
- `UnrestrictedAccountLocker`: `b6be0928…00fc` and `ac39364a…f538`.
- `UnpauseManager` and `UnrestrictedAccountUnlocker`: no holders. The [deployed source](https://github.com/near/intents/tree/16d04f6ec4401263f8914638710260da50bb46b0) also lets `DAO` resume and unlock, which leaves only the multisig.

## Roles in the Zcash connector

Make the same calls on `zcash-connector.bridge.near`. On 2026-12-31, at NEAR block 231,544,341:

- `DAO`: `rainbowbridge.sputnik-dao.near`, also the only super admin.
- `PauseManager`: `bridge-ops.near` with five full-access keys and `pm.bridge.near` with one. Neither holds contract code.
- `UnpauseManager`: no holder. The [deployed source](https://github.com/Near-One/btc-bridge/tree/de9e030b33864fc4fafd0d645ba553e366a4bb1f) gives no other role this right. The multisig must first grant the role to an account, which can then resume.

## Roles in the upgrade controller

Call `acl_get_permissioned_accounts` on `ctl-intents.near`. On 2026-12-31, at NEAR block 231,544,344:

- `Updater`, which applies a release the multisig added: `8e69c33b…55d3`.
- `Downgrader`, which rolls back to the previous release: `8e69c33b…55d3` and `ac39364a…f538`.

## Treasury of the private shard

NEAR's documentation for market makers [names the treasury](https://docs.near-intents.org/integration/market-makers/confidential-intents) that holds the tokens while they are on the private shard, `51e8f94d77b5e90dc9852ca6113771e11e8382ce69473a75e313e41665de7cbe`.

1. Call `view_account` and `view_access_key_list` for it through any NEAR RPC. On 2027-01-01, at NEAR block 231,597,218, the account had no contract code (`code_hash` is all ones) and one full-access key, `ed25519:6Wk4sb8G…odV7`.
2. Call `public_keys_of` on `intents.near` with the same account. It returns only that key, which can therefore also sign transfers inside the swap contract.
3. Call `mt_balance_of` on `intents.near` with the account and a token. It held 20,644 ZEC (`nep141:zec.omft.near`), 2,566 ETH, 19.9 million USDC and 7.7 million USDT, the last three as wrapped Ethereum tokens.

We do not know who holds the key or whether several parties share it. We found no public list of the shard's validators.
