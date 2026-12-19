# Checking zk.money v6 withdrawal recovery

## Identify the payout contracts

Start from the Ethereum contracts below. At [block 26,663,007](https://etherscan.io/block/26663007), call `PORTAL()` and `ASSET()` on each plain payout contract. Compare with the portal address and its `UNDERLYING()`. Read the Aztec token from `L2_TOKEN()`.

| Asset | Ethereum portal | Plain payout contract | Aztec token |
| --- | --- | --- | --- |
| DAI | [Portal](https://etherscan.io/address/0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042#readContract) | [Executor](https://etherscan.io/address/0x91446a27F07441677503CcE9e09FD052Eb404241#readContract) | `0x11d2bed21a36289fd6f6a6af93a546b5be7115caf957f0f700f42d56e25fe0a3` |
| sUSDS | [Portal](https://etherscan.io/address/0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8#readContract) | [Executor](https://etherscan.io/address/0xF4e5723fadccb2c809109F434e3398c68a8662D0#readContract) | `0x2905e147613fbf166db8a599524724b1fedce4d97caaf55a9d9b174ba2dc18ac` |

Both portals name the same [rollup](https://etherscan.io/address/0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f#code) and [signer registry](https://etherscan.io/address/0x8b705C3519169F29850D156574ec377B686bd9CD#code). Each executor’s `FEE()` returned 10¹⁷ base units. These checks require a known starting address. They cannot authenticate a new list supplied to the wallet.

## Finish a proven DAI withdrawal

1. Read the [settlement transaction](https://etherscan.io/tx/0x22ec7541e3d3d037b2fd1f688d21b87db3018c5db8c9b00510e4935d2189c253#eventlog). Decode the nested `withdraw` call beginning at selector `0x5bfb35f4` with the DAI portal ABI. Check the signed checkpoint number (61,984) and the executor above.
2. Re-encode the tuple unchanged. Use historical `eth_call` to the portal from `0x0000000000000000000000000000000000001234`. The call succeeded at block 26,662,883 and reverted at 26,662,884 with `WithdrawalAlreadyClaimed` (`0x0472644e`).
3. Decode the recipient and tip amount from the two words of `userPayload`. The executor reads the tip recipient separately from `relayerPayload`. In the receipt, follow 9 DAI into the executor. It sent 8.8 DAI to the recipient, 0.1 to the fee beneficiary and 0.1 as a tip.

## Start a new withdrawal

The [wallet checks the recipient and loads a sponsor](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L718-L742) before burning the notes. The [account](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/contracts/contracts/alpha/alpha_account/src/main.nr#L82-L94) accepts [Fee Juice already held or claimed in the transaction](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/contracts/contracts/alpha/lib/src/utils.nr#L23-L33).

The [wallet’s default send method](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/sdk/src/obsidion/ObsidionWallet.ts#L548-L555) throws `FeeUnavailableError` without explicit fee options. Two checks show how far a replacement client can get.

### Fund the account

This [Fee Juice deposit](https://etherscan.io/tx/0x6d00c31d32b92748ed6277250d34a27f58cf12555952253a94278e723b69cc75#eventlog) is a separate example. It does not establish how the DAI withdrawal was funded.

1. Match the transfer of 25 × 10¹⁸ base units into the [fee portal](https://etherscan.io/address/0x534361be805CA30Bdb6404eC5E6cDAFFB3E9f3b3#code) to `DepositToAztecPublic`. Read the destination Aztec account from `to`.
2. Find `MessageSent` at index 2,786 in the [inbox](https://etherscan.io/address/0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD#code). Define `H` as a zero byte followed by the first 31 bytes of SHA-256. Check that `H(abi.encodeWithSignature("claim(bytes32,uint256)", to, amount))` equals the message content.
3. The inbox aliases the fee portal to address 3. The Aztec fee token also has address 3. Compute `H(abi.encode(address(3), uint256(1), bytes32(uint256(3)), uint256(2070860440), content, secretHash, index))`. Both events give the same key, `0x00fc5d2e9e466d21cf7f1fa431af08dab3c7e6ef2d26d9255da396fcc84f93ae`.

### Select the fee payer offline

In the wallet’s pinned SDK, call [BaseWallet.completeFeeOptions](https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/yarn-project/wallet-sdk/src/base-wallet/base_wallet.ts#L280-L301) with a test sender. Supply gas limits and price caps locally. Omitting `feePayer` selects an existing Fee Juice balance. The sender’s address selects a claim and a different address selects an external payer.

Build a [claim](https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/yarn-project/aztec.js/src/fee/fee_juice_payment_method_with_claim.ts) with a test secret, amount 1 and leaf index 1. Its execution payload calls `claim_and_end_setup` on address 3 with the sender and secret. This checks call construction only.

## Distinguish the burn from the signed checkpoint

Use the DAI settlement above. Retrieve both proposals’ blobs from an archive and check their versioned hashes against Ethereum and the rollup’s `CheckpointProposed` events. Decode each with `decodeCheckpointBlobDataFromBuffer` from `@aztec-labs/blob-lib@6.0.0`.

- [Checkpoint 61,973](https://etherscan.io/tx/0x7f085660f2655a5089e68d16cd105d8feda7926600362fb8b45d3711ef198a6b#eventlog) contains Aztec block 97,000. Its only transaction has one message to Ethereum.
- [Checkpoint 61,984](https://etherscan.io/tx/0xc3b40cdfe1ce4249d40aaf32ea2722643b8a31daa2b2930ed8a5b6febe7890cd#eventlog) contains empty block 97,011. The enclave signed against this later archive root. Both checkpoints belong to epoch 2,626.

### Check the payout instructions

1. Check that `H(userPayload)` equals `content.userPayloadHash` in the portal call. Encode the five content fields in order with the selector for `withdraw(address,bytes32,uint256,uint256,uint256)`. Apply `H` to get `contentHash`.
2. Compute `H(abi.encodePacked(L2_TOKEN, uint256(2070860440), address(portal), uint256(1), contentHash))`. The result matches both the blob message and the [outbox](https://etherscan.io/address/0xFD2a12658A82d7156DA56c7A8d49A69fC966c8D1#code) event `MessageConsumed`, giving `0x00d6a0bcb5e087d8f9e0fcc195ec1731ab59a2b6ec9a8fdbe680b52f09ea7b33`.
3. Start at leaf 20. For each of the five siblings in `path`, apply `H` to the concatenated pair, sibling first for odd indices. Halve the index, rounding down. At Ethereum block 26,662,883 the result matches the root in `getRootData(2626, 32)`.

### Check the enclave signature

At that block the rollup’s latest proven checkpoint was 61,984. Read `archiveAt(61984)` and compare it with the second proposal. Compute the full SHA-256 digest of `abi.encodePacked(uint8(2), address(TEE_REGISTRY), archiveRoot, withdrawalId, messageHash)`. Recover the signer from `teeSignature` with that digest. The registry’s `isTeeRegistered` returned true for `0x04Ffc6aD66934937737DD5Fea303bd0903B7625e`.

The replay reuses this signature. An independent client still needs to recover the notes, spend Fee Juice, make a payment, prove a fresh burn and obtain a new signature.
