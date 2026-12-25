# Recovery without the list service

The [RailOxide 0.3.0-rc.4 planner](https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/crates/wallet-ops/src/utxos.rs#L90-L111) excludes notes without a valid Private Proof of Innocence (PPoI) status. The [wallet library](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/core/src/utxo.rs#L110-L116) treats a missing status as ineligible. Changing the gas payer leaves that check in place.

## Pin the inputs

Read Ethereum at [block 26,659,359](https://etherscan.io/block/26659359) on 18 December 2026. Use only synthetic deposits and disposable keys in the following local replay.

1. Read the [proxy](https://etherscan.io/address/0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9#readProxyContract) implementation slot, fees and `getVerificationKey(1,1)`. Check that the slot points to [RailgunSmartWallet](https://etherscan.io/address/0xD662C4B1F22AcEb0BEaCdf3A493De6f478686A0C#code).
2. Copy the implementation’s runtime code to the proxy address on an empty Anvil chain, ID 31337. Copy [WETH](https://etherscan.io/address/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2#code) and the linked [two-input](https://etherscan.io/address/0xF5fE83643dd42d408c19B938866fA441C6c52563#code) and [three-input](https://etherscan.io/address/0xafd3fC0396f793B35e433BBE0E1160329BF0ABD3#code) hash libraries to their Ethereum addresses.
3. Call `initializeRailgunLogic` on the local contract with test owner and treasury accounts. Set both fees to the observed 25 basis points, the NFT fee to zero and the verification key to the one read above.
4. Fetch the [01x01 proving files](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/resources/metadata/artifact-cids.json). After Brotli decompression, compare each SHA-256 digest with the [wallet’s hashes](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/resources/metadata/artifact-v2-hashes.json).

## Recover and spend each note

Use only the local node once the inputs are in place. Keep separate phrases for the sender and recipient. Use a fresh gas payer for each spend. The code for keys and hashes is in [shared_key.rs](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/core/src/crypto/shared_key.rs), [railgun.rs](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/core/src/crypto/railgun.rs) and [notes.rs](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/core/src/notes.rs).

1. Derive [account zero](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/src/keys.rs#L125-L151) for each phrase. Wrap 1 test ETH, approve the pool and call `shield` with the sender’s encrypted note randomness.
2. Start from the sender’s phrase and the [Shield log](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/src/scan.rs#L717-L750). Decrypt the randomness, recompute the commitment and check the credited value of 0.9975 WETH.
3. Rebuild the depth-16 tree in event order. Start empty branches at the contract’s `ZERO_VALUE` and hash pairs with Poseidon. Compare the resulting root with `merkleRoot()` before each spend.
4. Spend the full note into one [encrypted recipient note](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/src/notes.rs#L40-L123). Use tree zero, the local chain ID, no adapter and `unshield = NONE`. Sign the [public inputs](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/src/tx/types.rs#L378-L393). Prove the [transaction witness](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/src/prover.rs#L94-L173) with snarkjs and submit via `transact`.
5. Start from the recipient’s phrase and the public logs. [Decrypt the Transact output](https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/railgun-wallet/src/scan.rs#L470-L492) and check its commitment. Repeat the spend with `unshield = NORMAL`, the payout address as the output note public key and no encrypted outputs.

## Expected results

Both spends succeeded without a PPoI request, list snapshot or broadcaster. The destination received 0.99500625 WETH after both fees. The pool ended empty. Changing the bound adapter parameters invalidated each proof. Replaying either spend failed with `Note already spent`. A different phrase could not open the payment.

The replay used a separate implementation of the wallet’s note format and fresh contract storage. It tested spending and recovery, not a full Ethereum history sync. The gas payers were prefunded locally. Their real funding history and the size of the anonymity set require separate checks.
