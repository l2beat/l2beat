## Roles in the swap contract

Call `acl_get_permissioned_accounts` with no arguments on `intents.near` through any NEAR RPC. Blocks of past days need an archive node, such as `https://archival-rpc.mainnet.near.org`. Then read `view_account` and `view_access_key_list` for each holder. `get_policy` on `intents.sputnik-dao.near` returns the signers and the threshold.

On 2026-12-31, at NEAR block 231,544,340:

- `DAO`: `intents.sputnik-dao.near`, 3 of 5.
- `PauseManager`: `8e69c33b…55d3`, `5024319f…692c`, `9600c0ec…63ae`, `ac39364a…f538`, `e33d30ea…68d0`, `c98fb45f…1c34` and `pm.bridge.near`. None holds contract code, and each has one full-access key. `e33d30ea…68d0` has five more keys, none of which can call the swap contract. The first four are signers of the multisig.
- `UnrestrictedAccountLocker`: `b6be0928…00fc` and `ac39364a…f538`.
- `UnpauseManager`, `UnrestrictedAccountUnlocker` and `UnrestrictedAccountManager`: no holders. The deployed source also lets `DAO` [resume](https://github.com/near/intents/blob/16d04f6ec4401263f8914638710260da50bb46b0/contracts/defuse/src/contract/mod.rs#L74-L78) and [unlock](https://github.com/near/intents/blob/16d04f6ec4401263f8914638710260da50bb46b0/contracts/defuse/src/contract/accounts/force.rs#L35-L38), which leaves only the multisig.

## Roles in the Zcash connector

Make the same calls on `zcash-connector.bridge.near`. On 2026-12-31, at NEAR block 231,544,341:

- `DAO`: `rainbowbridge.sputnik-dao.near`, 3 of 5, also the only super admin. Its policy shows the ratio 2/5, and the contract [asks for one vote more](https://github.com/near-daos/sputnik-dao-contract/blob/main/sputnikdao2/src/policy.rs#L98-L105).
- `PauseManager`: `bridge-ops.near` with five full-access keys and a sixth that can call any function of the connector, and `pm.bridge.near` with one. Neither holds contract code.
- `UnpauseManager`: no holder. The [deployed source](https://github.com/Near-One/btc-bridge/blob/de9e030b33864fc4fafd0d645ba553e366a4bb1f/contracts/satoshi-bridge/src/lib.rs#L178) gives no other role this right. The multisig must first grant the role to an account, which can then resume.

Relayers post Zcash headers, credit deposits and request withdrawals. New relayers stake 1,000 NEAR and wait seven days, during which the Rainbow Bridge multisig can reject them.

## Roles in the upgrade controller

Call `acl_get_permissioned_accounts` on `ctl-intents.near`. On 2026-12-31, at NEAR block 231,544,344:

- `Updater`, which applies a release the multisig added: `8e69c33b…55d3`.
- `Downgrader`, which rolls back to the previous release: `8e69c33b…55d3` and `ac39364a…f538`.

## Treasury of the private shard

NEAR's documentation for market makers [names the treasury](https://docs.near-intents.org/integration/market-makers/confidential-intents) that holds the tokens while they are on the private shard, `51e8f94d77b5e90dc9852ca6113771e11e8382ce69473a75e313e41665de7cbe`.

1. Call `view_account` and `view_access_key_list` for it through any NEAR RPC. On 2027-01-01, at NEAR block 231,597,218, the account had no contract code (`code_hash` is all ones) and one full-access key, `ed25519:6Wk4sb8G…odV7`.
2. Call `public_keys_of` on `intents.near` with the same account. It returns only that key, which can therefore also sign transfers inside the swap contract.
3. Call `mt_balance_of` on `intents.near` with the account and a token. It held 20,644 ZEC (`nep141:zec.omft.near`), 2,566 ETH, 19.9 million USDC and 7.7 million USDT, the last three as wrapped Ethereum tokens (`nep141:eth.omft.near`, `nep141:eth-0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.omft.near`, `nep141:eth-0xdac17f958d2ee523a2206206994597c13d831ec7.omft.near`).

We do not know who holds the key or whether several parties share it. We found no public list of the shard's validators.
