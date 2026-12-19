# Checking a frozen zk.money v5 refund

Desktop 0.13.0 [loads a separate Aztec 5.2.0 client](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/generation-v5/source.json). Its [adapter](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/generation-v5/adapter/index.ts#L344-L367) looks up the freeze block by archive root. Using the latest block would give the wrong state.

## Check the recovery client

Compare `resources/web/generations/v5` in the [Linux AppImage](https://github.com/aztec-labs-eng/zkmoney-public/releases/tag/desktop-v0.13.0) with the [published generation bundle](https://github.com/aztec-labs-eng/zkmoney/releases/tag/source-generations). Choose protocol 11 with input hash `ff7745c01b2a`. All 114 files matched byte for byte. This checks which bundle shipped. It does not establish a reproducible source build.

| File | SHA-256 |
| --- | --- |
| `zkmoney-desktop-linux-x86_64.AppImage` | `b19141c64915ca567a9da4ff029a8fe8d844147ed284dededf6ce17cf534c03d` |
| `generation-v5-aeedab65e3716c119c9815f9713edcc3c5dbd39a-protocol-11-ff7745c01b2a.tar.zst` | `f4eee7a2d944c50a63b709ff22625fec0752ea1c44268fb2fa7dae28f73c966d` |

In the bundle’s `assets/refund_authorization-aWGQ3JOD.js`, find `witnessReferenceBlockNumber`. It adds one to the frozen block number. In `assets/frozen_notes-Btw0xow4.js`, follow that value into `getBlockHashMembershipWitness`. The same file passes each note hash to `getNoteHashMembershipWitness` and each nullifier to `getLowNullifierMembershipWitness`. Both calls use the frozen block hash. A remote node can group these requests by session. A different client could use the archive root directly if its node [supports that query](https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/yarn-project/snapshot-service/src/snapshot_world_state_queries.ts#L116-L149).

## Verify the state against Ethereum

1. At [Ethereum block 26,663,007](https://etherscan.io/block/26663007), read `$freezeCheckpointNumber()` and `$freezeArchive()` from the [DAI](https://etherscan.io/address/0xdf410ad448A0f7165181FBdB32f8896f4a0d9449#readContract) and [sUSDS](https://etherscan.io/address/0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f#readContract) portals. Both give checkpoint 118925 and root `0x103a50a830507b89a1c34cafa4060a839d437f85df3c63e0e8e6b3f832c545d7`.
2. Query [the hosted v5 snapshot](https://v5-snapshot.oxide.zk.money) with `aztec_getBlockData` and parameters `[{"archive":"<root>"}]`. Compare with `aztec_getCheckpointsData` using `[{"from":118925,"limit":1}]`. The checkpoint ends at block 140331. The service reported block 160735 as its tip on 19 December 2026.
3. Hash the v5 header fields in serialization order with Poseidon2, prepending 4195546849. Expect `0x12be8c5f16605cdbb761f20ae4989952bbf67676713d7a576040628078f8d59a`.
4. Call `aztec_getBlockHashMembershipWitness` with `[{"number":140332},"<block hash>"]`. The next header commits to the archive **after** block 140331. Decode the base64 result as a 32-byte big-endian index and 30 sibling fields. Starting at index 140331, hash each pair as `Poseidon2(2982624097, left, right)`, consuming index bits from the lowest up. The result equals both portals’ root.
5. For a sample absence check, call `aztec_getLowNullifierMembershipWitness` with `[{"hash":"<block hash>"},"<test value>"]`. Use 32 bytes of `0x11`. Check that the returned nullifier and next key strictly bracket that value. Hash the nullifier, next key and next index together with Poseidon2. Decode the sibling path, skipping the four-byte length. From index 913984, fold 42 pairs with prefix 1157584160. The result matches the header’s nullifier root, `0x2b315bf03cd37d16f7f2ac6252398a723aa010e0959174cf0769635b6a503d55`.

## Compare an independent blob archive

[Syncing v5 from Ethereum](https://docs.aztec.network/operate/v5.2.0/operators/setup/syncing_best_practices) requires historical blobs. The following samples check availability and integrity at specific checkpoints. They do not establish continuous coverage.

1. Read `CheckpointProposed` from the [v5 rollup](https://etherscan.io/address/0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34#code). Check its archive against `archiveAt(checkpointNumber)` at Ethereum block 26,663,007. All six matched.
2. Each proposal below names one versioned blob hash. Fetch the hex string from `https://api.blobscan.com/blobs/<hash>/data`. Decode it as 131,072 bytes. With [@aztec/blob-lib 5.2.0](https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/yarn-project/blob-lib/src/blob.ts#L39-L49), call `Blob.fromBlobBuffer(bytes)` and `getEthVersionedBlobHash()`. Require equality with both the transaction and the event.
3. Run [decodeCheckpointBlobDataFromBuffer](https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/yarn-project/blob-lib/src/encoding/checkpoint_blob_data.ts#L83-L88). Compare the previous archive, note, nullifier, public data and message roots at the freeze with the header above. All five matched. The next block’s `lastArchiveRoot` matches the portals, but its nullifier root already differs.

| Checkpoint proposal | Aztec blocks | Note hashes | Nullifiers | Private logs |
| --- | --- | ---: | ---: | ---: |
| [1](https://etherscan.io/tx/0x4c3eacc10a8b4fb9303a1dc394497e6d70e9d806043e41e7fc0089ac4d29ddcf#eventlog) | 1 | 0 | 0 | 0 |
| [60,000](https://etherscan.io/tx/0x961704d30f67324cd41f1a878cbf1621433ba4b7666e7916e8899815eb2d7890#eventlog) | 72,481 | 0 | 0 | 0 |
| [110,012](https://etherscan.io/tx/0x6d47cfb0ffb24f6f3d02e959807d6d6aa99cca211bafdb0e0fb28ecda6f399af#eventlog) | 129,496–129,498 | 6 | 20 | 13 |
| [110,013](https://etherscan.io/tx/0x6c0a0517b3fe2fb2726f44c5e368c7ccc5249da2c5474fb4507fe88beb4d0b55#eventlog) | 129,499 | 1 | 3 | 2 |
| [118,925](https://etherscan.io/tx/0xbb49533d6515377a3fd4d493c0dc1fcb6dd995459dbae99e1a9969c3b6b27061#eventlog) | 140,331 | 0 | 0 | 0 |
| [118,926](https://etherscan.io/tx/0xaabb04fe990537217c99ba81ce43f8d3f8da421668c57372b8a9731b1177dd52#eventlog) | 140,332 | 0 | 2 | 0 |

## Trace earlier note hashes into the frozen state

Take the first note hash in each of blocks 129,496 through 129,499. These are public Aztec records. We do not know which application created them or who owned the notes.

1. Each block contains one transaction. Pad its note hashes to 64 leaves with zeros and hash ordered pairs with Poseidon2 prefix 2982624097. This gives the first six levels of each path.
2. Ask the hosted snapshot for `aztec_getNoteHashMembershipWitness` with `[{"number":<source block>},"<note hash>"]`. Repeat with `{"hash":"<frozen block hash>"}` as the first parameter. Decode the 32-byte index and 42 siblings as for the archive path.
3. Expect indices 5,549,824, 5,549,888, 5,549,952 and 5,550,016. The first six siblings matched the blob data in all eight paths. Fold the remaining 36 levels against each source block’s note root and the frozen root `0x2219be2d344e002e640b44866a85c5dad5163e38ee6b380cad7d011db0ebfaad`.

The paths prove inclusion. Establishing that a particular note was unspent also requires its owner’s nullifier and an absence proof at the freeze.

## Check who can submit an existing proof

Use historical `eth_call` with sender `0x0000000000000000000000000000000000001234`. Preserve the proof, recipient data and enclave signature. No transaction needs broadcasting.

| Route | Portal calldata | Block before settlement | Settlement block |
| --- | --- | --- | --- |
| DAI to Ethereum | [Direct refundFrozenNotes call](https://etherscan.io/tx/0x06aa0bd57b2a4386c9f19ff9e34ca4959e3b934f522e5df79d78db0b1b856236) | 26,276,230 | 26,276,231 |
| sUSDS to v6 | [Nested refundFrozenNotes call](https://etherscan.io/tx/0x0525bbf639f7416871a27a104f551cdd6babc0ba1b9f38f2413f59863e47275c) | 26,278,894 | 26,278,895 |

For each row, call the corresponding v5 portal directly. For the nested call, decode the tuple at selector `0x6338e7e7` and re-encode it with the portal ABI. Each call succeeded before settlement and reverted afterward with `RefundNullifierAlreadySpent` (`0x15164f6d`).

## Remaining recovery test

Restore a complete v5 history independently of the hosted snapshot. Replay it and check both portal roots before serving the wallet. The [snapshot verification guide](https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/yarn-project/snapshot-service/README.md#L65-L79) explains why checking prebuilt trees alone trusts the supplied block records. Test a fresh owner scan and refund proof with the original service offline. Both historical calls above reused existing enclave signatures.
