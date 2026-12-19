# Checking a frozen zk.money v5 refund

Desktop 0.13.0 [loads a separate Aztec 5.2.0 client](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/generation-v5/source.json). Its [adapter](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/generation-v5/adapter/index.ts#L344-L367) looks up the freeze block by archive root. Using the latest block would give the wrong state.

## Verify the state against Ethereum

1. At [Ethereum block 26,663,007](https://etherscan.io/block/26663007), read `$freezeCheckpointNumber()` and `$freezeArchive()` from the [DAI](https://etherscan.io/address/0xdf410ad448A0f7165181FBdB32f8896f4a0d9449#readContract) and [sUSDS](https://etherscan.io/address/0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f#readContract) portals. Both give checkpoint 118925 and root `0x103a50a830507b89a1c34cafa4060a839d437f85df3c63e0e8e6b3f832c545d7`.
2. Query [the hosted v5 snapshot](https://v5-snapshot.oxide.zk.money) with `aztec_getBlockData` and parameters `[{"archive":"<root>"}]`. Compare with `aztec_getCheckpointsData` using `[{"from":118925,"limit":1}]`. The checkpoint ends at block 140331. The service reported block 160735 as its tip on 19 December 2026.
3. Hash the v5 header fields in serialization order with Poseidon2, prepending 4195546849. Expect `0x12be8c5f16605cdbb761f20ae4989952bbf67676713d7a576040628078f8d59a`.
4. Call `aztec_getBlockHashMembershipWitness` with `[{"number":140332},"<block hash>"]`. The next header commits to the archive **after** block 140331. Decode the base64 result as a 32-byte big-endian index and 30 sibling fields. Starting at index 140331, hash each pair as `Poseidon2(2982624097, left, right)`, consuming index bits from the lowest up. The result equals both portals’ root.
5. For a sample absence check, call `aztec_getLowNullifierMembershipWitness` with `[{"hash":"<block hash>"},"<test value>"]`. Use 32 bytes of `0x11`. Check that the returned nullifier and next key strictly bracket that value. Hash the nullifier, next key and next index together with Poseidon2. Decode the sibling path, skipping the four-byte length. From index 913984, fold 42 pairs with prefix 1157584160. The result matches the header’s nullifier root, `0x2b315bf03cd37d16f7f2ac6252398a723aa010e0959174cf0769635b6a503d55`.

## Check who can submit an existing proof

Use historical `eth_call` with sender `0x0000000000000000000000000000000000001234`. Preserve the proof, recipient data and enclave signature. No transaction needs broadcasting.

| Route | Portal calldata | Block before settlement | Settlement block |
| --- | --- | --- | --- |
| DAI to Ethereum | [Direct refundFrozenNotes call](https://etherscan.io/tx/0x06aa0bd57b2a4386c9f19ff9e34ca4959e3b934f522e5df79d78db0b1b856236) | 26,276,230 | 26,276,231 |
| sUSDS to v6 | [Nested refundFrozenNotes call](https://etherscan.io/tx/0x0525bbf639f7416871a27a104f551cdd6babc0ba1b9f38f2413f59863e47275c) | 26,278,894 | 26,278,895 |

For each row, call the corresponding v5 portal directly. For the nested call, decode the tuple at selector `0x6338e7e7` and re-encode it with the portal ABI. Each call succeeded before settlement and reverted afterward with `RefundNullifierAlreadySpent` (`0x15164f6d`).

These checks used a hosted snapshot and existing signatures. Independent recovery still needs a separately available archive, a scan of the owner’s notes and a fresh proof and signature.
