# Frozen refund on v5

Desktop 0.13.0 [loads a separate Aztec 5.2.0 client](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/generation-v5/source.json). Its [adapter](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/generation-v5/adapter/index.ts#L344-L367) looks up the freeze block by archive root. Using the latest block would give the wrong state.

## Direct refund route

[Desktop 0.1.37](https://github.com/aztec-labs-eng/zkmoney/releases/tag/v0.1.37) includes a recovery client for the v5 portals. It [serves the passkey policy locally](../zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey). Extract the AppImage with `--appimage-extract`. Under `resources/web/generations/v5`, compare the 113 files listed in `manifest.json` with their SHA-256 digests. All matched. This bundle uses Aztec 5.2.0. Its manifest names `protocol` 12 and `inputs` `7924c2d0bd29`. The older bundle below uses protocol 11.

Steps 2 and 4 need a test script of your own. We ran them with Desktop 0.1.33. The cited code is the same in 0.1.37.

1. Check the [profile settings](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/src/config.js#L36-L54). The client can use the bundled profile or one the holder supplies. The profile points to a separate list of deployed contracts. A replacement needs a trusted copy of that list.
2. Call [probeAccountResiduals](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/migration/probeAccountResiduals.ts#L199-L251) with a test account, a local archive URL and empty holdings. Return HTTP 403 or 503 for the [contract list](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/migration/historicDeployments.ts#L41-L49). Both stopped the scan before it read notes. HTTP 200 reached the parser.
3. The [withdrawal screen](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet/src/ui/withdraw/OldVersionWithdrawScreen/OldVersionWithdrawScreen.tsx#L220-L233) requires recipient clearance even when you pay gas. The [refund function](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/frozenExitRun.ts#L67-L121) sends each batch through the holder’s Ethereum wallet. This route needs neither the v6 sponsor nor a relay.
4. Run `runFrozenExit` with one synthetic note of 120 base units and a test Ethereum wallet. Keep [batch selection](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/migration/FrozenMetadataMigrationSource.ts#L267-L316) and [nextFrozenSelfRefund](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/migration/FrozenRefundMigrationRuntime.ts#L808-L836). Substitute test data for note discovery, proof construction and transaction submission. The builder received the wallet address and zero relay tip. One successful receipt recorded 120 refunded units. A reverted receipt recorded none.

The contract checks the enclave signature and the proof. The enclave must run the approved image. The DAI image [can be rebuilt](./verificationSteps-enclave.md), the sUSDS image could not. The proof checks the [holder’s signature](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/migration/FrozenRefundMigrationRuntime.ts#L576-L625). We checked the archive, refund flow and historical Ethereum calls separately. We did not produce a new proof from a holder’s private note.

[One refund](https://etherscan.io/tx/0x06aa0bd57b2a4386c9f19ff9e34ca4959e3b934f522e5df79d78db0b1b856236) used 2.6 million gas. Desktop [calculates the cost it shows](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/migration/FrozenRefundMigrationRuntime.ts#L857-L877) with about 1 million.

## Rebuild the recovery client

On 24 December 2026 we built the client from the public source of Desktop 0.1.33. Its manifest and all 113 listed files matched the release byte for byte. Desktop 0.1.37 ships the same files, and its source of the client is unchanged. The build compiles no Noir and uses the contract and circuit artifacts stored in the two repositories.

1. Start an amd64 Linux container with Node 24.22.3, pnpm 9.14.4 and Foundry 1.8.5. The [release workflow](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/.github/workflows/release-web-wallet-desktop.yml) names the other tools. Install Aztec 5.2.0 with `aztec-up install 5.2.0` and put its `bin`, `internal-bin` and `node_modules/.bin` folders first in `PATH`.
2. Clone [the wallet](https://github.com/aztec-labs-eng/zkmoney) to `/home/runner/work/zkmoney/zkmoney` and check out `9213be557b5ebe906f739a0dac3032f38d554070`. The build puts absolute paths into its output.
3. Without a GitHub SSH key, run `git config --global url.https://github.com/.insteadOf git@github.com:`. Then run `node packages/generation-v5/scripts/build.mjs` with `CI=true`.
4. Extract the [AppImage](https://github.com/aztec-labs-eng/zkmoney/releases/tag/v0.1.37) and compare `packages/generation-v5/dist` with `resources/web/generations/v5`. The SHA-256 of `manifest.json` is `960f7cea2f99c87fb994fa41cd0dd03ff5bb7ef5c53cee00c6e266d09b74750d`.

## Check the recovery client

Compare `resources/web/generations/v5` in the [Linux AppImage](https://github.com/aztec-labs-eng/zkmoney-public/releases/tag/desktop-v0.13.0) with the [published generation bundle](https://github.com/aztec-labs-eng/zkmoney/releases/tag/source-generations). Choose protocol 11 with input hash `ff7745c01b2a`. All 114 files matched byte for byte. This checks which bundle shipped. It does not establish a reproducible source build.

| File | SHA-256 |
| --- | --- |
| `zkmoney-desktop-linux-x86_64.AppImage` | `b19141c64915ca567a9da4ff029a8fe8d844147ed284dededf6ce17cf534c03d` |
| `generation-v5-aeedab65e3716c119c9815f9713edcc3c5dbd39a-protocol-11-ff7745c01b2a.tar.zst` | `f4eee7a2d944c50a63b709ff22625fec0752ea1c44268fb2fa7dae28f73c966d` |

In the bundle’s `assets/refund_authorization-aWGQ3JOD.js`, find `witnessReferenceBlockNumber`. It adds one to the frozen block number. In `assets/frozen_notes-Btw0xow4.js`, follow that value into `getBlockHashMembershipWitness`. The same file passes each note hash to `getNoteHashMembershipWitness` and each nullifier to `getLowNullifierMembershipWitness`. Both calls use the frozen block hash. A remote node can group these requests by session.

## Restore the v5 snapshot

The [desktop guide](https://docs.zk.money/docs/desktop#old-network) points to [Arweave](https://arweave.ar.io/MVo3KqBjIuJgZYSmvkZU2_atf1PRKoxQ6DOb4R0DnLI/). On 19 December 2026, arweave.ar.io, ardrive.net and arweave.net served identical checksum lists.

1. Fetch `SHA256SUMS` and the seven files it lists. Check the list’s SHA-256 against `c2b2e32c67e7cfc991c7c9f755ac2820eef9260a581c692d8e1e5a0de21fd6f9`, then run `sha256sum -c SHA256SUMS`. All seven matched. These checks identify the download. Ethereum supplies the trusted roots.
2. Check the portal addresses in `manifest.json` against the contracts below. Follow the bundle’s `README.md` to serve a local copy with `recover.sh`. The download has 2.7 GB and needs about 10 GB of free disk space. To use the copy, enter the printed address in Desktop as "Old network node URL" under Endpoints. Set `L1_RPC_URL` to your own Ethereum RPC. The default uses prebuilt trees. For a full replay, use `bash recover.sh --replay --dir <new-directory>`.
3. Point an empty Aztec 5.2.0 private execution environment (PXE) at the local service. Follow the [sync test](https://github.com/aztec-labs-eng/oxide/blob/0d7a82466053467ad0266b7f8d32c9ea6a750129/yarn-project/snapshot-service/src/snapshot_wallet.test.ts#L15-L36), replacing the fixture with the downloaded snapshot. With proving disabled, the PXE reached block 160735. At block 140331, [both token classes](./verificationSteps-token.md) matched the class derived from the bundled token artifact.

### Check the block records independently

On 20 December 2026 we rebuilt all five trees from genesis using the Arweave block records. The replay used the bundled Aztec 5.2.0 service without the prebuilt world state.

1. Start with an empty data directory. Extract only `archiver.tar.zst` into it. Run the bundled snapshot service’s `verify --data-dir <dir> --scratch-dir <dir> --l1-rpc <your Ethereum RPC> --portal <DAI> --portal <sUSDS>` without `--use-snapshot-trees`. The [replay](https://github.com/aztec-labs-eng/oxide/blob/0d7a82466053467ad0266b7f8d32c9ea6a750129/yarn-project/snapshot-service/src/snapshot_world_state.ts#L55-L103) applies each block and adds the checkpoint’s incoming messages at its first block.
2. Check the archive, note, nullifier, public data and message trees against the block records. The service reached block 160735 and read back one private log from each of 8,271 blocks that emitted one.
3. Compare the archive roots at the freeze and tip against Ethereum as described below. We also repeated the archive proof, sample nullifier absence proof and eight note proofs using the rebuilt trees. All matched.

### Archive, notes and logs

The following checks use the block records directly. They cover every indexed private log.

1. Read the blocks in order with `SnapshotDataSource.getBlocks`, 50 at a time. Recompute each header hash as below. Start the archive with the genesis header hash at index zero. Append the hashes in block order. Pad with zero leaves to depth 30 and hash pairs with prefix 2982624097.
2. For each transaction, append its note hashes in order and pad to 64 with zeros. Use the same pair hash to depth 42. Check the next free index against each header. Compare the roots at both heights below. The archive roots matched `archiveAt(checkpoint)` on the v5 rollup. The note roots matched the corresponding headers.
3. Check the [block data commitment](https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/yarn-project/archiver/src/l1/data_retrieval.ts#L120-L135). Start a new `SpongeBlob` per checkpoint. Absorb `block.toBlobFields()` for each block. Squeeze a copy and compare it with that header’s `spongeBlobHash`.
4. Group private logs by their first field. For each block, call `getPrivateLogsByTags` with that block as the inclusive start and the next as the exclusive end. Compare each result’s fields, transaction hash and position with the block body. All matched.

| Aztec block | Checkpoint | Transactions | Note hashes | Private logs | Blocks with private logs |
| --- | --- | ---: | ---: | ---: | ---: |
| 140331 (freeze) | 118925 | 101,773 | 12,768 | 26,993 | 8,249 |
| 160735 (tip) | 139329 | 101,796 | 12,797 | 27,057 | 8,271 |

These totals cover all v5 applications. The tip archive root was `0x0f1b26d4cb2429a1c22e5752c0c91e0d33f92f8d15b0cfb09d189acbef42369b`.

## Verify the state against Ethereum

Use an RPC that serves old blocks. On 1 January 2027 `https://eth.drpc.org` did, PublicNode did not.

1. At [Ethereum block 26,670,654](https://etherscan.io/block/26670654), read `$freezeCheckpointNumber()` and `$freezeArchive()` from the [DAI](https://etherscan.io/address/0xdf410ad448A0f7165181FBdB32f8896f4a0d9449#readContract) and [sUSDS](https://etherscan.io/address/0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f#readContract) portals. Both give checkpoint 118925 and root `0x103a50a830507b89a1c34cafa4060a839d437f85df3c63e0e8e6b3f832c545d7`.
   Read `archiveAt(118925)` and `archiveAt(139329)` on the [v5 rollup](https://etherscan.io/address/0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34#readContract). The first matches both portals. The second matches the rebuilt tip.
2. Query the local snapshot with `aztec_getBlockData` and parameters `[{"archive":"<root>"}]`. Compare with `aztec_getCheckpointsData` using `[{"from":118925,"limit":1}]`. The checkpoint ends at block 140331.
3. Hash the 22 header fields in the order of the response from step 2 with Poseidon2, prepending 4195546849. Expect `0x12be8c5f16605cdbb761f20ae4989952bbf67676713d7a576040628078f8d59a`.
4. Call `aztec_getBlockHashMembershipWitness` with `[{"number":140332},"<block hash>"]`. The [service subtracts one](https://github.com/aztec-labs-eng/oxide/blob/0d7a82466053467ad0266b7f8d32c9ea6a750129/yarn-project/snapshot-service/src/snapshot_world_state_queries.ts#L115-L125) from the numeric argument. It reads the archive at block 140331 without fetching block 140332. Decode the base64 result as a 32-byte big-endian index and 30 sibling fields. Starting at index 140331, hash each pair as `Poseidon2(2982624097, left, right)`, consuming index bits from the lowest up. The result equals both portals’ root.
5. For a sample absence check, call `aztec_getLowNullifierMembershipWitness` with `[{"hash":"<block hash>"},"<test value>"]`. Use 32 bytes of `0x11`. Check that the returned nullifier and next key strictly bracket that value. Hash the nullifier, next key and next index in this order with Poseidon2, without a prefix. Decode the sibling path, skipping the four-byte length. From index 913984, fold 42 pairs with prefix 1157584160. The result matches the header’s nullifier root, `0x2b315bf03cd37d16f7f2ac6252398a723aa010e0959174cf0769635b6a503d55`.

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

## Earlier note hashes

Take the first note hash in each of blocks 129,496 through 129,499. These are public Aztec records. We do not know which application created them or who owned the notes.

1. Each block contains one transaction. Pad its note hashes to 64 leaves with zeros and hash ordered pairs with Poseidon2 prefix 2982624097. This gives the first six levels of each path.
2. Ask the local snapshot for `aztec_getNoteHashMembershipWitness` with `[{"number":<source block>},"<note hash>"]`. Repeat with `{"hash":"<frozen block hash>"}` as the first parameter. Decode the 32-byte index and 42 siblings as for the archive path.
3. Expect indices 5,549,824, 5,549,888, 5,549,952 and 5,550,016. The first six siblings matched the blob data in all eight paths. Fold the remaining 36 levels against each source block’s note root and the frozen root `0x2219be2d344e002e640b44866a85c5dad5163e38ee6b380cad7d011db0ebfaad`.

All eight note paths, the archive path and the sample nullifier path matched the hosted snapshot `https://v5-snapshot.oxide.zk.money` byte for byte. It answers only JSON-RPC requests. Establishing that a particular note was unspent also requires its owner’s nullifier and an absence proof at the freeze.

## Open proof submission

Use historical `eth_call` with sender `0x0000000000000000000000000000000000001234`. Preserve the proof, recipient data and enclave signature. No transaction needs broadcasting.

| Route | Portal calldata | Block before settlement | Settlement block |
| --- | --- | --- | --- |
| DAI to Ethereum | [Direct refundFrozenNotes call](https://etherscan.io/tx/0x06aa0bd57b2a4386c9f19ff9e34ca4959e3b934f522e5df79d78db0b1b856236) | 26,276,230 | 26,276,231 |
| sUSDS to v6 | [Nested refundFrozenNotes call](https://etherscan.io/tx/0x0525bbf639f7416871a27a104f551cdd6babc0ba1b9f38f2413f59863e47275c) | 26,278,894 | 26,278,895 |

For each row, call the corresponding v5 portal directly. For the nested call, decode the tuple at selector `0x6338e7e7` and re-encode it with the portal ABI. Each call succeeded before settlement and reverted afterward with `OxidePortal__RefundNullifierAlreadySpent` (`0x15164f6d`).
