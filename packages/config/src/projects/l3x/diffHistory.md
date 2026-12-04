Generated with discovered.json: 0xa40b88ad43217e6a9513ca6e2ca06188fca0adde

# Diff at Fri, 04 Dec 2026 11:27:45 GMT:

- id: 089e7696
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1734957965
- current timestamp: 1734957965

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract Outbox (arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract ChallengeManager (arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      unknownControl:
+        {"unaccountedFields":["bridge","osp","resultReceiver","sequencerInbox"]}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract ERC20Gateway (arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","inbox","l2BeaconProxyFactory","router"]}
    }
```

```diff
    contract Bridge (arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      unknownControl:
+        {"unaccountedFields":["allowedDelayedInboxList","allowedOutboxList","inboxHistory","outboxHistory","rollup","sequencerInbox"]}
    }
```

```diff
    contract Inbox (arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      unknownControl:
+        {"unaccountedFields":["bridge","sequencerInbox"]}
    }
```

```diff
    contract GatewayRouter (arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","defaultGateway","inbox","owner"]}
    }
```

```diff
    contract RollupProxy (arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) [orbitstack/RollupProxy] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      unknownControl:
+        {"unaccountedFields":["bridge","challengeManager","inbox","loserStakeEscrow","outbox","rollupEventInbox","sequencerInbox","validatorUtils","validatorWalletCreator"]}
    }
```

```diff
    contract SequencerInbox (arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract RollupEventInbox (arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

Generated with discovered.json: 0xcf567711ff1ff114ab3db5e9e4a804f6eb71e823

# Diff at Fri, 16 Oct 2026 09:37:47 GMT:

- id: 83b1258d
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1734957965
- current timestamp: 1734957965

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract Outbox (arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.executors.severity:
-        "LOW"
+        "MEDIUM"
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Bridge (arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allowedOutboxList.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allowedDelayedInboxList.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Inbox (arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract GatewayRouter (arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.defaultGateway:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SequencerInbox (arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupEventInbox (arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xf37eb66b1493b4dd3429bae2134563cfd7957633

# Diff at Sun, 04 Oct 2026 05:55:33 GMT:

- id: 65917b1a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1734957965
- current timestamp: 1734957965

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract SequencerInbox (arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.isUsingFeeToken:
-        {"severity":"HIGH"}
      fieldMeta.isDelayBufferable:
-        {"severity":"HIGH"}
      fieldMeta.batchPosterManager.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x44c89133ff6cd71e4b5954ac809042c20d437fea

# Diff at Wed, 23 Sep 2026 05:47:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1734957965
- current timestamp: 1734957965

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe24568d144be1c16e5d019cf267852de4b49a1e4

# Diff at Mon, 21 Sep 2026 11:24:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1734957965
- current timestamp: 1734957965

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract Outbox (arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ChallengeManager (arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x58a6261c83c2766f749641902ad6fdb695ea189d2747f073b57a8f35b9a547e5"
+        "0x72ed0e123083a10eef0939ecb6899f4fbda72b467caa37db25448ce083def16d"
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract ProxyAdmin (arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract ERC20Gateway (arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x12b277cae4866b3d1f1772fcb7f861dc23247452179f0736c9dbe7012f6c14f6"
+        "0xbcc7c87f75509deb2df1f6e2f6388514c4bdb5807f953974c9687b19d36b2475"
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x526a6E634aD36bB0007c4422586c135F1F9B525a) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x731b4466319a83c95ce227d1a6c85aa03864f5d2bed03bda186843033a8b8d61"
+        "0x13ab817e67a0680a82db07e445e215447f8dd5e73fe768fd279d90db12ba3fb0"
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract Bridge (arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0xb920455f1e366c7a89719abdd8d8174e4e7d353f2d4b7dea11b0571bf9526eae"
+        "0xee14083a0b352490f5722c13dd14921389ef859f1789815b19964e628a4d1bad"
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract ValidatorUtils (arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract OneStepProver0 (arb1:0x800dA62bE6626127F71B34E795286C34C04D6712) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x20330713abbbcf0219ef7d1c0aa3a6ede1b421f14c9d21b25c973e54fb75f5df"
+        "0x40fa649159c7f695ddbdf6201ca7c6b1d8bb8b3b294e5cfac30cd8551ec996eb"
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract Inbox (arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x99872d99b7163c705118e0a168f99728c3c7089581779077707271cdaad30be3"
+        "0xb43394330c77456a88b2e4a30aa59f48ece4d33f987fa757b82a10827b3e2cb3"
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract GatewayRouter (arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x61cc407871b0c56af41887c99354633d150e4586f0a6d237c6efd10966b17bd7"
+        "0x4600f997060ae2ef832240d3416d7837131270d347c85a9227f193804349f0d1"
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (arb1:0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xf3479c667d20b1c17ea2573dc7fe09e4315a3e20bc09d31bc92603520cc962cc"
+        "0x017970e6e1d77ee334ff45848114ade0209d7c4960e3585b73d52e90f3deaa89"
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupProxy (arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) [orbitstack/RollupProxy] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.0:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
+        "0xb739f8156f36efd1dca81c7048413241da1e5bf4a5f98001523a474136b8defd"
      sourceHashes.1:
-        "0xfbf01ed91f0ada67ada9da90349955390605db30f011c04fc849ea93d40d9587"
+        "0x51ce6bf680f5b36c0120cbff0d73a95937c6e02256074f12257dead0f042b230"
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract SequencerInbox (arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x2cc916f2eb90ce56fac766b51bcd6c7d00c3206dd36ced242c4941113e999a54"
      fieldMeta.maxTimeVariation.severity:
+        "HIGH"
      fieldMeta.isUsingFeeToken:
+        {"severity":"HIGH"}
      fieldMeta.isDelayBufferable:
+        {"severity":"HIGH"}
      fieldMeta.rollup:
+        {"severity":"HIGH"}
      fieldMeta.bridge:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batchPosterManager:
+        {"severity":"HIGH"}
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract RollupEventInbox (arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProverHostIo (arb1:0xc555b2F1D559Fbb854569b33640990D178F94747) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x5b0a5e16100b7e163dcf39dc6a9034f12a7bad7a475cdffc73054b937be0683d"
+        "0x894bb53dab85fcacd34782be5a3c2804a8203dc5cd9f44845e314e3dd8503774"
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract OneStepProverMath (arb1:0xe8709022B9C9D7347856c75910fe07e10C904446) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb2555ede3dfe7d6df28bd96d12a0113b658c213c7ce4e34fa539df7497bc51a1"
+        "0x22d2c6cc08caa5b975100584550a01298f1a0c5f039957010c2c58d0a1fe7577"
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

Generated with discovered.json: 0xa334d858f25296bd5e019311bfcaf03289147916

# Diff at Fri, 18 Sep 2026 10:24:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1734957965
- current timestamp: 1734957965

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract Outbox (arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract ChallengeManager (arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract ERC20Gateway (arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (arb1:0x526a6E634aD36bB0007c4422586c135F1F9B525a) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Bridge (arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (arb1:0x800dA62bE6626127F71B34E795286C34C04D6712) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Inbox (arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract GatewayRouter (arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProofEntry (arb1:0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) [orbitstack/RollupProxy] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.validators:
+        {"severity":"LOW"}
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.batchPosters:
+        {"severity":"LOW"}
      fieldMeta.dacKeyset:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (arb1:0xc555b2F1D559Fbb854569b33640990D178F94747) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (arb1:0xe8709022B9C9D7347856c75910fe07e10C904446) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

Generated with discovered.json: 0x086fc525e7c2c98fefc59470f530703b647c5e11

# Diff at Fri, 12 Jun 2026 10:18:52 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1734957965
- current timestamp: 1734957965

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    EOA  (arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xd73f1535de123916b3c11dc8ad0378e5742edc79

# Diff at Tue, 09 Jun 2026 12:43:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1734957965
- current timestamp: 1734957965

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    EOA  (arb1:0xd987004738Ae33732ecf68613b1b7aFd1df7C11c) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xfc48f0786b3fA7353F63Acc40973857554A51cA2) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

Generated with discovered.json: 0xa54723325efc69a5d031263783f0a7cd18e080e3

# Diff at Mon, 05 Jan 2026 17:44:31 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1734957965
- current timestamp: 1734957965

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x4b7848d6f93984f00f46d4db705f68e3fa397952

# Diff at Fri, 26 Sep 2025 12:50:04 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1734957965
- current timestamp: 1734957965

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1734957965 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xce876fb317644986d6054ec5859511aa4eea5e10

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xe37bebaf4246d0f238fcaa289b7d97d9e1ec4fbe

# Diff at Mon, 14 Jul 2025 12:44:18 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
      values.$pastUpgrades.0.2.0:
-        "0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
      values.bridge:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      implementationNames.0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5:
-        "TransparentUpgradeableProxy"
      implementationNames.0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
-        "Outbox"
      implementationNames.arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
+        "Outbox"
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0x211C9893653Aea2088E34765e7039617E95fD8fD"
+        "arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
+        "arb1:0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
      values.$pastUpgrades.0.2.0:
-        "0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
+        "arb1:0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
      values.bridge:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.osp:
-        "0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8"
+        "arb1:0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8"
      values.resultReceiver:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      values.sequencerInbox:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      implementationNames.0x211C9893653Aea2088E34765e7039617E95fD8fD:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d:
-        "ChallengeManager"
      implementationNames.arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d:
+        "ChallengeManager"
    }
```

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.owner:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      implementationNames.0x29994207C5AeDc83F27c5dc16E468f328832d42d:
-        "ProxyAdmin"
      implementationNames.arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x460E0a28a1DcE5a15811C3F5775D1e8fd0a08278) {
    +++ description: None
      address:
-        "0x460E0a28a1DcE5a15811C3F5775D1e8fd0a08278"
+        "arb1:0x460E0a28a1DcE5a15811C3F5775D1e8fd0a08278"
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.$pastUpgrades.0.2.0:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      values.executors.0:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      implementationNames.0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3:
-        "TransparentUpgradeableProxy"
      implementationNames.0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1:
-        "UpgradeExecutor"
      implementationNames.arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1:
+        "UpgradeExecutor"
    }
```

```diff
    contract ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0x4fF3E70f30f0394Ad62428751Fe3858740595908"
+        "arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
+        "arb1:0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
      values.$pastUpgrades.0.2.0:
-        "0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
+        "arb1:0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
      values.counterpartGateway:
-        "0x76df9F5004F38aC74D0cE664027a1E718AA45E97"
+        "arb1:0x76df9F5004F38aC74D0cE664027a1E718AA45E97"
      values.inbox:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      values.l2BeaconProxyFactory:
-        "0xcEF5F518d69F0DAf71b8Daa27B570FC48eE51bC8"
+        "arb1:0xcEF5F518d69F0DAf71b8Daa27B570FC48eE51bC8"
      values.router:
-        "0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
+        "arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x4fF3E70f30f0394Ad62428751Fe3858740595908:
-        "TransparentUpgradeableProxy"
      implementationNames.0x1d720642e63cB0f50be637e16E0f78B2D1b93f16:
-        "L1ERC20Gateway"
      implementationNames.arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x1d720642e63cB0f50be637e16E0f78B2D1b93f16:
+        "L1ERC20Gateway"
    }
```

```diff
    contract OneStepProverMemory (0x526a6E634aD36bB0007c4422586c135F1F9B525a) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x526a6E634aD36bB0007c4422586c135F1F9B525a"
+        "arb1:0x526a6E634aD36bB0007c4422586c135F1F9B525a"
      implementationNames.0x526a6E634aD36bB0007c4422586c135F1F9B525a:
-        "OneStepProverMemory"
      implementationNames.arb1:0x526a6E634aD36bB0007c4422586c135F1F9B525a:
+        "OneStepProverMemory"
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"
+        "arb1:0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"
      values.$pastUpgrades.0.2.0:
-        "0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"
+        "arb1:0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      values.rollup:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      values.sequencerInbox:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      implementationNames.0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44:
-        "TransparentUpgradeableProxy"
      implementationNames.0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0:
-        "Bridge"
      implementationNames.arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0:
+        "Bridge"
    }
```

```diff
    EOA  (0x5e31608B400F45846043E93747D72A1a02c5a2f5) {
    +++ description: None
      address:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      implementationNames.0x6c21303F5986180B1394d2C89f3e883890E2867b:
-        "ValidatorUtils"
      implementationNames.arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b:
+        "ValidatorUtils"
    }
```

```diff
    EOA  (0x76df9F5004F38aC74D0cE664027a1E718AA45E97) {
    +++ description: None
      address:
-        "0x76df9F5004F38aC74D0cE664027a1E718AA45E97"
+        "arb1:0x76df9F5004F38aC74D0cE664027a1E718AA45E97"
    }
```

```diff
    contract OneStepProver0 (0x800dA62bE6626127F71B34E795286C34C04D6712) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x800dA62bE6626127F71B34E795286C34C04D6712"
+        "arb1:0x800dA62bE6626127F71B34E795286C34C04D6712"
      implementationNames.0x800dA62bE6626127F71B34E795286C34C04D6712:
-        "OneStepProver0"
      implementationNames.arb1:0x800dA62bE6626127F71B34E795286C34C04D6712:
+        "OneStepProver0"
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
+        "arb1:0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
      values.$pastUpgrades.0.2.0:
-        "0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
+        "arb1:0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
      values.bridge:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.getProxyAdmin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.sequencerInbox:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      implementationNames.0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F:
-        "TransparentUpgradeableProxy"
      implementationNames.0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA:
-        "Inbox"
      implementationNames.arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA:
+        "Inbox"
    }
```

```diff
    contract GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
+        "arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x9c84a387930853D963892D299153B0d5840dc1F5"
+        "arb1:0x9c84a387930853D963892D299153B0d5840dc1F5"
      values.$pastUpgrades.0.2.0:
-        "0x9c84a387930853D963892D299153B0d5840dc1F5"
+        "arb1:0x9c84a387930853D963892D299153B0d5840dc1F5"
      values.counterpartGateway:
-        "0x460E0a28a1DcE5a15811C3F5775D1e8fd0a08278"
+        "arb1:0x460E0a28a1DcE5a15811C3F5775D1e8fd0a08278"
      values.defaultGateway:
-        "0x4fF3E70f30f0394Ad62428751Fe3858740595908"
+        "arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      values.inbox:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      values.owner:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf:
-        "TransparentUpgradeableProxy"
      implementationNames.0x9c84a387930853D963892D299153B0d5840dc1F5:
-        "L1GatewayRouter"
      implementationNames.arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x9c84a387930853D963892D299153B0d5840dc1F5:
+        "L1GatewayRouter"
    }
```

```diff
    contract OneStepProofEntry (0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8"
+        "arb1:0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8"
      values.prover0:
-        "0x800dA62bE6626127F71B34E795286C34C04D6712"
+        "arb1:0x800dA62bE6626127F71B34E795286C34C04D6712"
      values.proverHostIo:
-        "0xc555b2F1D559Fbb854569b33640990D178F94747"
+        "arb1:0xc555b2F1D559Fbb854569b33640990D178F94747"
      values.proverMath:
-        "0xe8709022B9C9D7347856c75910fe07e10C904446"
+        "arb1:0xe8709022B9C9D7347856c75910fe07e10C904446"
      values.proverMem:
-        "0x526a6E634aD36bB0007c4422586c135F1F9B525a"
+        "arb1:0x526a6E634aD36bB0007c4422586c135F1F9B525a"
      implementationNames.0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8:
-        "OneStepProofEntry"
      implementationNames.arb1:0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8:
+        "OneStepProofEntry"
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      values.$admin:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      values.$implementation.0:
-        "0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
+        "arb1:0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
      values.$implementation.1:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "arb1:0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
      values.$pastUpgrades.0.2.0:
-        "0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
+        "arb1:0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
      values.$pastUpgrades.0.2.1:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "arb1:0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
      values.bridge:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.challengeManager:
-        "0x211C9893653Aea2088E34765e7039617E95fD8fD"
+        "arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD"
      values.inbox:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      values.loserStakeEscrow:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
+        "arb1:0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      values.outbox:
-        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      values.owner:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      values.rollupEventInbox:
-        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
      values.sequencerInbox:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
+        "arb1:0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
      values.validatorUtils:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.validatorWalletCreator:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "arb1:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      implementationNames.0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e:
-        "RollupProxy"
      implementationNames.0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754:
-        "RollupAdminLogic"
      implementationNames.0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A:
-        "RollupUserLogic"
      implementationNames.arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e:
+        "RollupProxy"
      implementationNames.arb1:0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754:
+        "RollupAdminLogic"
      implementationNames.arb1:0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A:
+        "RollupUserLogic"
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
+        "arb1:0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
      values.$pastUpgrades.0.2.0:
-        "0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
+        "arb1:0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.batchPosters.0:
-        "0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
+        "arb1:0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
      values.bridge:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.reader4844:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      implementationNames.0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653:
-        "TransparentUpgradeableProxy"
      implementationNames.0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa:
-        "SequencerInbox"
      implementationNames.arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa:
+        "SequencerInbox"
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
      values.$admin:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      values.$implementation:
-        "0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
+        "arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
      values.$pastUpgrades.0.2.0:
-        "0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
+        "arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
      values.bridge:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      values.rollup:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      implementationNames.0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15:
-        "TransparentUpgradeableProxy"
      implementationNames.0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C:
-        "RollupEventInbox"
      implementationNames.arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C:
+        "RollupEventInbox"
    }
```

```diff
    contract OneStepProverHostIo (0xc555b2F1D559Fbb854569b33640990D178F94747) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xc555b2F1D559Fbb854569b33640990D178F94747"
+        "arb1:0xc555b2F1D559Fbb854569b33640990D178F94747"
      implementationNames.0xc555b2F1D559Fbb854569b33640990D178F94747:
-        "OneStepProverHostIo"
      implementationNames.arb1:0xc555b2F1D559Fbb854569b33640990D178F94747:
+        "OneStepProverHostIo"
    }
```

```diff
    EOA  (0xcEF5F518d69F0DAf71b8Daa27B570FC48eE51bC8) {
    +++ description: None
      address:
-        "0xcEF5F518d69F0DAf71b8Daa27B570FC48eE51bC8"
+        "arb1:0xcEF5F518d69F0DAf71b8Daa27B570FC48eE51bC8"
    }
```

```diff
    EOA  (0xd987004738Ae33732ecf68613b1b7aFd1df7C11c) {
    +++ description: None
      address:
-        "0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
+        "arb1:0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
    }
```

```diff
    contract OneStepProverMath (0xe8709022B9C9D7347856c75910fe07e10C904446) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xe8709022B9C9D7347856c75910fe07e10C904446"
+        "arb1:0xe8709022B9C9D7347856c75910fe07e10C904446"
      implementationNames.0xe8709022B9C9D7347856c75910fe07e10C904446:
-        "OneStepProverMath"
      implementationNames.arb1:0xe8709022B9C9D7347856c75910fe07e10C904446:
+        "OneStepProverMath"
    }
```

```diff
    EOA  (0xfc48f0786b3fA7353F63Acc40973857554A51cA2) {
    +++ description: None
      address:
-        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
+        "arb1:0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
    }
```

```diff
+   Status: CREATED
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x526a6E634aD36bB0007c4422586c135F1F9B525a)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x800dA62bE6626127F71B34E795286C34C04D6712)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0xc555b2F1D559Fbb854569b33640990D178F94747)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xe8709022B9C9D7347856c75910fe07e10C904446)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

Generated with discovered.json: 0xb80b2170b645b4d367e07e936c6568af1cdc1e3f

# Diff at Fri, 04 Jul 2025 12:19:06 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x211C9893653Aea2088E34765e7039617E95fD8fD"
+        "arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      directlyReceivedPermissions.3.from:
-        "arbitrum:0x4fF3E70f30f0394Ad62428751Fe3858740595908"
+        "arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      directlyReceivedPermissions.4.from:
-        "arbitrum:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      directlyReceivedPermissions.5.from:
-        "arbitrum:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      directlyReceivedPermissions.6.from:
-        "arbitrum:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
+        "arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      directlyReceivedPermissions.7.from:
-        "arbitrum:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      directlyReceivedPermissions.8.from:
-        "arbitrum:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
    }
```

```diff
    EOA  (0x5e31608B400F45846043E93747D72A1a02c5a2f5) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.0.from:
-        "arbitrum:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      receivedPermissions.1.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.1.from:
-        "arbitrum:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "arb1:0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      receivedPermissions.2.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.2.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.2.from:
-        "arbitrum:0x211C9893653Aea2088E34765e7039617E95fD8fD"
+        "arb1:0x211C9893653Aea2088E34765e7039617E95fD8fD"
      receivedPermissions.3.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.3.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.3.from:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.4.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.4.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.4.from:
-        "arbitrum:0x4fF3E70f30f0394Ad62428751Fe3858740595908"
+        "arb1:0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      receivedPermissions.5.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.5.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.5.from:
-        "arbitrum:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "arb1:0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      receivedPermissions.6.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.6.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.6.from:
-        "arbitrum:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "arb1:0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      receivedPermissions.7.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.7.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.7.from:
-        "arbitrum:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
+        "arb1:0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      receivedPermissions.8.via.0.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.8.from:
-        "arbitrum:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      receivedPermissions.9.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.9.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.9.from:
-        "arbitrum:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      receivedPermissions.10.via.1.address:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions.10.via.0.address:
-        "arbitrum:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "arb1:0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      receivedPermissions.10.from:
-        "arbitrum:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "arb1:0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "arb1:0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    EOA  (0xd987004738Ae33732ecf68613b1b7aFd1df7C11c) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "arb1:0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
    }
```

```diff
    EOA  (0xfc48f0786b3fA7353F63Acc40973857554A51cA2) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "arb1:0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
    }
```

Generated with discovered.json: 0x551adc94ab7010fe1326f535301bca7caa3f65f7

# Diff at Wed, 18 Jun 2025 12:22:02 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 287771362
- current block number: 287771362

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xb04c05b214f5f4b7ef0adc043c64ff060310215a

# Diff at Tue, 27 May 2025 08:31:06 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.2:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.1:
-        "0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"
+        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.0:
-        "0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e"
+        "0xfbf01ed91f0ada67ada9da90349955390605db30f011c04fc849ea93d40d9587"
    }
```

Generated with discovered.json: 0x44f8a7662f2e4c25a9cb795a7abed5c9bbca4a5d

# Diff at Fri, 23 May 2025 09:41:12 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 287771362
- current block number: 287771362

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      directlyReceivedPermissions.8.role:
+        "admin"
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x5e31608B400F45846043E93747D72A1a02c5a2f5) {
    +++ description: None
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".executors"
    }
```

```diff
    EOA  (0xd987004738Ae33732ecf68613b1b7aFd1df7C11c) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

```diff
    EOA  (0xfc48f0786b3fA7353F63Acc40973857554A51cA2) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

Generated with discovered.json: 0xdb3ae30c38a6329ae1226a3cb9b22343269a5cac

# Diff at Tue, 06 May 2025 10:57:03 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 287771362
- current block number: 287771362

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    EOA  (0x5e31608B400F45846043E93747D72A1a02c5a2f5) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x0d5a2a55957d61f9c4a50856ab1b9b4250c9d6fc

# Diff at Fri, 02 May 2025 17:25:19 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x8a5604b14ecf078f61cbe3c08466a18e79b42ff8

# Diff at Tue, 29 Apr 2025 08:19:20 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 287771362
- current block number: 287771362

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"interact","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"}]},{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"}]},{"permission":"validate","to":"0xfc48f0786b3fA7353F63Acc40973857554A51cA2","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"sequence","to":"0xd987004738Ae33732ecf68613b1b7aFd1df7C11c","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
    }
```

Generated with discovered.json: 0xccf26b7c6d3cf46906bd877b0ceac69f04bf9c22

# Diff at Thu, 06 Mar 2025 09:39:12 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 287771362
- current block number: 287771362

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0x0143c305dd2bdfd7b34406545f5b3da5e9f5aa45

# Diff at Tue, 04 Mar 2025 10:40:26 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        206923576
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        206923576
    }
```

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      sinceBlock:
+        206923576
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        206923576
    }
```

```diff
    contract ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sinceBlock:
+        206931299
    }
```

```diff
    contract OneStepProverMemory (0x526a6E634aD36bB0007c4422586c135F1F9B525a) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        190342586
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        206923576
    }
```

```diff
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b) {
    +++ description: This contract implements view only utilities for validators.
      sinceBlock:
+        150599283
    }
```

```diff
    contract OneStepProver0 (0x800dA62bE6626127F71B34E795286C34C04D6712) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        190342557
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        206923576
    }
```

```diff
    contract GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sinceBlock:
+        206931299
    }
```

```diff
    contract OneStepProofEntry (0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        190342678
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        206923576
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sinceBlock:
+        206923576
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        206923576
    }
```

```diff
    contract OneStepProverHostIo (0xc555b2F1D559Fbb854569b33640990D178F94747) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        190342647
    }
```

```diff
    contract OneStepProverMath (0xe8709022B9C9D7347856c75910fe07e10C904446) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        190342616
    }
```

Generated with discovered.json: 0x9d8febbc8d0026bca010a3e8b3fe2eeeaf2fe178

# Diff at Thu, 27 Feb 2025 11:47:29 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      name:
-        "L1ERC20Gateway"
+        "ERC20Gateway"
      displayName:
-        "ERC20Gateway"
    }
```

```diff
    contract GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      name:
-        "L1GatewayRouter"
+        "GatewayRouter"
      displayName:
-        "GatewayRouter"
    }
```

Generated with discovered.json: 0x75587ce8f95a2689f1b8d0a5779fe62b8705905e

# Diff at Fri, 21 Feb 2025 14:12:29 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 287771362
- current block number: 287771362

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xfec3c8ce043cf738a435bb70c103282cd8debf6a

# Diff at Thu, 20 Feb 2025 12:22:47 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2b8072d8f4ddd728fac7a5e6cf8717962af378f block: 287771362
- current block number: 287771362

## Description

Config related: Bold templates added

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0xb2647e73af4196eb8d00d8911501d67ae3e58661

# Diff at Tue, 04 Feb 2025 12:33:55 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 287771362
- current block number: 287771362

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x22a37687db6344c4a0621a40f075d641b0f8ed4f

# Diff at Mon, 20 Jan 2025 11:10:31 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 287771362
- current block number: 287771362

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      directlyReceivedPermissions.8.target:
-        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
      directlyReceivedPermissions.8.from:
+        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
      directlyReceivedPermissions.7.target:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      directlyReceivedPermissions.7.from:
+        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      directlyReceivedPermissions.6.target:
-        "0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      directlyReceivedPermissions.6.from:
+        "0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      directlyReceivedPermissions.5.target:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      directlyReceivedPermissions.5.from:
+        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      directlyReceivedPermissions.4.target:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      directlyReceivedPermissions.4.from:
+        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      directlyReceivedPermissions.3.target:
-        "0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      directlyReceivedPermissions.3.from:
+        "0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      directlyReceivedPermissions.2.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      directlyReceivedPermissions.2.from:
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      directlyReceivedPermissions.1.target:
-        "0x211C9893653Aea2088E34765e7039617E95fD8fD"
      directlyReceivedPermissions.1.from:
+        "0x211C9893653Aea2088E34765e7039617E95fD8fD"
      directlyReceivedPermissions.0.target:
-        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      directlyReceivedPermissions.0.from:
+        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      directlyReceivedPermissions.2.target:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      directlyReceivedPermissions.2.from:
+        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      directlyReceivedPermissions.1.target:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      directlyReceivedPermissions.1.from:
+        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
      directlyReceivedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
      directlyReceivedPermissions.0.from:
+        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
      issuedPermissions.2.to:
+        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
      issuedPermissions.2.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.1.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.target:
-        "0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
      issuedPermissions.0.to:
+        "0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
      issuedPermissions.0.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
    }
```

Generated with discovered.json: 0xad406276ae58fa8b0f98199625badcf2a3009daa

# Diff at Wed, 08 Jan 2025 10:44:58 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@20bf0eaa1dce373e2c004314fef59d2d1bdf5502 block: 287771362
- current block number: 287771362

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287771362 (main branch discovery), not current.

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
+        "Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0x15dbcdf6cf65c4411f3c09c8bb853665d3a4c154

# Diff at Mon, 23 Dec 2024 12:48:21 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 279490279
- current block number: 287771362

## Description

Config related: Celestia-Nitro wmroot added.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279490279 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287:
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x7819f17d52e7a8481a481c537fd41b8d47742b4c

# Diff at Thu, 05 Dec 2024 11:58:56 GMT:

- chain: arbitrum
- author: Piotr Szlachciak (<szlachciak.piotr@gmail.com>)
- comparing to: main@f9ded76f7930b0c86788e4c4595d553b165b87d1 block: 279490279
- current block number: 279490279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279490279 (main branch discovery), not current.

```diff
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b) {
    +++ description: This contract implements view only utilities for validators.
      template:
+        "orbitstack/ValidatorUtils"
      description:
+        "This contract implements view only utilities for validators."
    }
```

Generated with discovered.json: 0xf70517752715e52d8e47ec84f762b24c84bb3978

# Diff at Fri, 29 Nov 2024 11:28:49 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9776abb8b1f960f6f1ec6ec27558b5eff7eb5b87 block: 279490279
- current block number: 279490279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279490279 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      fieldMeta.minimumAssertionPeriod:
+        {"description":"Minimum time delta between newly created nodes (stateUpdates). This is checked on `stakeOnNewNode()`. Format is number of ETHEREUM blocks, even for L3s. "}
    }
```

Generated with discovered.json: 0x30cfa45816477ac9ff370b0c2cf72cab626df62b

# Diff at Fri, 15 Nov 2024 08:18:17 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a00c2a67d12a174a45864b549412045028598606 block: 270183736
- current block number: 270183736

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 270183736 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      description:
-        "Central contract defining the access control for upgrading the system contract implementations."
+        "Central contract defining the access control permissions for upgrading the system contract implementations."
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      template:
+        "orbitstack/Inbox"
      description:
+        "Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds."
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      template:
+        "orbitstack/GatewayRouter"
      displayName:
+        "GatewayRouter"
      description:
+        "This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging."
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
-        {"permission":"upgrade","target":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","delay":0}]}
      issuedPermissions.2.permission:
-        "propose"
+        "validate"
      issuedPermissions.1.permission:
-        "configure"
+        "upgrade"
      issuedPermissions.1.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.permission:
-        "challenge"
+        "configure"
      issuedPermissions.0.target:
-        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.0:
+        {"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.maxTimeVariation.description:
-        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after the `delayBlocks` window (Sequencer-only) has passed."
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      template:
+        "orbitstack/RollupEventInbox"
      description:
+        "Helper contract sending configuration data over the bridge during the systems initialization."
    }
```

Generated with discovered.json: 0x089440c0f5081a954fc5949e6071de0780e294d0

# Diff at Mon, 04 Nov 2024 08:07:46 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@950c85bf556f084c302d2b03100375cf3c7ed376 block: 270183736
- current block number: 270183736

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 270183736 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","target":"0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"}
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      directlyReceivedPermissions.1.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      template:
+        "orbitstack/ERC20Gateway"
      displayName:
+        "ERC20Gateway"
      description:
+        "Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract."
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x5e31608B400F45846043E93747D72A1a02c5a2f5","via":[{"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","delay":0}]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "propose"
      issuedPermissions.2.target:
-        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
+        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
      issuedPermissions.2.via.0:
-        {"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","delay":0}
      issuedPermissions.1.permission:
-        "propose"
+        "configure"
      issuedPermissions.1.target:
-        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.1.via.0:
+        {"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
+++ description: Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed.
      values.maxTimeVariation:
-        [5760,48,86400,3600]
+        {"delayBlocks":5760,"futureBlocks":48,"delaySeconds":86400,"futureSeconds":3600}
      values.postsBlobs:
+        false
      fieldMeta.maxTimeVariation.description:
-        "Struct: delayBlocks, futureBlocks, delaySeconds, futureSeconds. onlyRollupOwner settable. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
    }
```

Generated with discovered.json: 0x4ff3d1afef0c5ac638090bb4a5ca7df1de532773

# Diff at Sat, 02 Nov 2024 07:30:05 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@93f317513d51e26ce3003e34f6a9147b7f41eb7a block: 267470320
- current block number: 270183736

## Description

Discovery refresh to apply template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267470320 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      template:
+        "orbitstack/Outbox"
      description:
+        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1."
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      template:
+        "orbitstack/Bridge"
      description:
+        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0x3617be0a7f20aec1d2982d14a83f44a66e5e5681

# Diff at Tue, 29 Oct 2024 13:22:03 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 267470320
- current block number: 267470320

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267470320 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.confirmPeriodBlocks.description:
-        "Challenge period. (Number of blocks until a node is confirmed)."
+        "Challenge period. (Number of ETHEREUM blocks until a node is confirmed, even for L3s)."
    }
```

Generated with discovered.json: 0xad9f0ddacae90bf5bfd20d798b6f65d21518d952

# Diff at Tue, 29 Oct 2024 08:10:51 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd2750779d294ea31d352eac7a7f2e0e655f6440 block: 267470320
- current block number: 267470320

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267470320 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0x211C9893653Aea2088E34765e7039617E95fD8fD","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0x4fF3E70f30f0394Ad62428751Fe3858740595908","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"},{"permission":"upgrade","target":"0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]},{"permission":"upgrade","target":"0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","target":"0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"}
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.2.via.0:
+        {"address":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","delay":0}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.1.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0x5e31608B400F45846043E93747D72A1a02c5a2f5"
      issuedPermissions.0.via.1:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
    }
```

Generated with discovered.json: 0xb916659369a3d4b37526c84ff266b1bbb6f514a1

# Diff at Mon, 28 Oct 2024 14:08:18 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@846d03afee15838cf7b18315c02ebdb6a2071f6c block: 267470320
- current block number: 267470320

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267470320 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      values.executors:
+        ["0x5e31608B400F45846043E93747D72A1a02c5a2f5"]
    }
```

Generated with discovered.json: 0x13b8278c48370210d7661822a2b80a2e273bae41

# Diff at Fri, 25 Oct 2024 10:01:49 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e7501f424c0cea9b5438386ee76e509448999836 block: 258882110
- current block number: 267470320

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"},{"permission":"upgrade","target":"0x211C9893653Aea2088E34765e7039617E95fD8fD"},{"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"permission":"upgrade","target":"0x4fF3E70f30f0394Ad62428751Fe3858740595908"},{"permission":"upgrade","target":"0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"},{"permission":"upgrade","target":"0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"},{"permission":"upgrade","target":"0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"},{"permission":"upgrade","target":"0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"},{"permission":"upgrade","target":"0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"},{"permission":"upgrade","target":"0x211C9893653Aea2088E34765e7039617E95fD8fD"},{"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"},{"permission":"upgrade","target":"0x4fF3E70f30f0394Ad62428751Fe3858740595908"},{"permission":"upgrade","target":"0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"},{"permission":"upgrade","target":"0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"},{"permission":"upgrade","target":"0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"},{"permission":"upgrade","target":"0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"},{"permission":"upgrade","target":"0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"}]
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x4fF3E70f30f0394Ad62428751Fe3858740595908","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x211C9893653Aea2088E34765e7039617E95fD8fD","via":[{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]}
      receivedPermissions.0.target:
-        "0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"
+        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
      receivedPermissions.0.via:
+        [{"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d"}]
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.1.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      issuedPermissions.0.via.0:
+        {"address":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","delay":0}
    }
```

Generated with discovered.json: 0xba91a412005ebf738eda016315a3b0604b888459

# Diff at Wed, 23 Oct 2024 14:36:44 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9cc37d16a5f0b172bb41f98d8a970963e5ca4afb block: 258882110
- current block number: 258882110

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      template:
+        "orbitstack/ChallengeManager"
      description:
+        "Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor."
    }
```

```diff
-   Status: DELETED
    contract ValidatorWalletCreator (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF)
    +++ description: None
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      template:
+        "orbitstack/UpgradeExecutor"
      description:
+        "Central contract defining the access control for upgrading the system contract implementations."
    }
```

```diff
    contract OneStepProverMemory (0x526a6E634aD36bB0007c4422586c135F1F9B525a) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMemory"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProver0 (0x800dA62bE6626127F71B34E795286C34C04D6712) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProver0"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
-   Status: DELETED
    contract  (0x82709E8564ce17707a7C8420c9e48e9a8A88bfc1)
    +++ description: None
```

```diff
    contract OneStepProofEntry (0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProofEntry"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      description:
-        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
+        "Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators)."
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","via":[]}
      issuedPermissions.1.permission:
-        "validate"
+        "propose"
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0xfc48f0786b3fA7353F63Acc40973857554A51cA2"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "ArbOS v20 wasmModuleRoot"
+        "0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4"
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
+        "ArbOS v20 wasmModuleRoot"
      fieldMeta.arbOsFromWmRoot:
+        {"description":"ArbOS version derived from known wasmModuleRoots."}
      fieldMeta.setValidatorCount:
+        {"description":"Increments on each Validator change."}
      fieldMeta.challenges:
+        {"description":"Emitted on createChallenge() in RollupUserLogic."}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      description:
-        "State batches / commitments get posted here."
+        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
    }
```

```diff
    contract OneStepProverHostIo (0xc555b2F1D559Fbb854569b33640990D178F94747) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverHostIo"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProverMath (0xe8709022B9C9D7347856c75910fe07e10C904446) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMath"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

Generated with discovered.json: 0xe845c2949d97f3ae2a2cc261e694144bbb6d518f

# Diff at Mon, 21 Oct 2024 12:51:19 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 258882110
- current block number: 258882110

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      descriptions:
-        ["Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."]
      description:
+        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      descriptions:
-        ["State batches / commitments get posted here."]
      description:
+        "State batches / commitments get posted here."
    }
```

Generated with discovered.json: 0x60875b2ed0902a71d76c620d794ec305ea0c0994

# Diff at Mon, 21 Oct 2024 11:13:09 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 258882110
- current block number: 258882110

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"]
      values.$pastUpgrades.0.1:
-        ["0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"]
      values.$pastUpgrades.0.1:
-        ["0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
      values.$pastUpgrades.0.1:
-        ["0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"]
      values.$pastUpgrades.0.1:
-        ["0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"]
+        "0x325e5d768bde71c89bb5e9ef015901fc78ba3302cabfbb21296bc6cf26b96b6e"
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"]
      values.$pastUpgrades.0.1:
-        ["0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"]
      values.$pastUpgrades.0.1:
-        ["0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x9c84a387930853D963892D299153B0d5840dc1F5"]
      values.$pastUpgrades.0.1:
-        ["0x9c84a387930853D963892D299153B0d5840dc1F5"]
+        "0x325e5d768bde71c89bb5e9ef015901fc78ba3302cabfbb21296bc6cf26b96b6e"
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades.0.2:
+        ["0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754","0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"]
      values.$pastUpgrades.0.1:
-        ["0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754","0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      values.$pastUpgrades.0.2:
+        ["0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"]
      values.$pastUpgrades.0.1:
-        ["0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"]
      values.$pastUpgrades.0.1:
-        ["0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"]
+        "0xf00fc951c098a8288fe0ee80973a1391153e3c6b1c9a61b9a7e2a1b5cd31cfdb"
    }
```

Generated with discovered.json: 0xc103b184e1e91b033286f3e915ad79251b003621

# Diff at Wed, 16 Oct 2024 11:44:01 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 258882110
- current block number: 258882110

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions.1:
+        {"permission":"validate","target":"0xfc48f0786b3fA7353F63Acc40973857554A51cA2","via":[]}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.0.target:
-        "0x29994207C5AeDc83F27c5dc16E468f328832d42d"
+        "0xd987004738Ae33732ecf68613b1b7aFd1df7C11c"
    }
```

Generated with discovered.json: 0x1867dded0ef7cf37a42f10ef455f3fd9069f7754

# Diff at Mon, 14 Oct 2024 10:58:42 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 258882110
- current block number: 258882110

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x28eec040eca7563195b19e22e11429d0f977820bfb60ac52e567ffde3c92cf77"]
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x58a6261c83c2766f749641902ad6fdb695ea189d2747f073b57a8f35b9a547e5"]
    }
```

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      sourceHashes:
+        ["0xf944f88083f41ff959fefbdcd6fc3ae633692b072b8497fb14cbdd843eded490"]
    }
```

```diff
    contract ValidatorWalletCreator (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: None
      sourceHashes:
+        ["0x4ef3473c840bed3b4c6258271a494794c1545f0d0f13c6a386d1e39e6180d67c"]
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"]
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x12b277cae4866b3d1f1772fcb7f861dc23247452179f0736c9dbe7012f6c14f6"]
    }
```

```diff
    contract OneStepProverMemory (0x526a6E634aD36bB0007c4422586c135F1F9B525a) {
    +++ description: None
      sourceHashes:
+        ["0x731b4466319a83c95ce227d1a6c85aa03864f5d2bed03bda186843033a8b8d61"]
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xb920455f1e366c7a89719abdd8d8174e4e7d353f2d4b7dea11b0571bf9526eae"]
    }
```

```diff
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b) {
    +++ description: None
      sourceHashes:
+        ["0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"]
    }
```

```diff
    contract OneStepProver0 (0x800dA62bE6626127F71B34E795286C34C04D6712) {
    +++ description: None
      sourceHashes:
+        ["0x20330713abbbcf0219ef7d1c0aa3a6ede1b421f14c9d21b25c973e54fb75f5df"]
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x99872d99b7163c705118e0a168f99728c3c7089581779077707271cdaad30be3"]
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x61cc407871b0c56af41887c99354633d150e4586f0a6d237c6efd10966b17bd7"]
    }
```

```diff
    contract OneStepProofEntry (0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8) {
    +++ description: None
      sourceHashes:
+        ["0xf3479c667d20b1c17ea2573dc7fe09e4315a3e20bc09d31bc92603520cc962cc"]
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      sourceHashes:
+        ["0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca","0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e","0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"]
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"]
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xcd37abd5bdcc8c37cbf37dcfa4889d5b238388344d913b3a48914f659e0d627b"]
    }
```

```diff
    contract OneStepProverHostIo (0xc555b2F1D559Fbb854569b33640990D178F94747) {
    +++ description: None
      sourceHashes:
+        ["0x5b0a5e16100b7e163dcf39dc6a9034f12a7bad7a475cdffc73054b937be0683d"]
    }
```

```diff
    contract OneStepProverMath (0xe8709022B9C9D7347856c75910fe07e10C904446) {
    +++ description: None
      sourceHashes:
+        ["0xb2555ede3dfe7d6df28bd96d12a0113b658c213c7ce4e34fa539df7497bc51a1"]
    }
```

Generated with discovered.json: 0xf2ca8f5596762fdd77e7997e2c32ff059facb59b

# Diff at Tue, 01 Oct 2024 11:12:39 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 258882110
- current block number: 258882110

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 258882110 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"]]]
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"]]]
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]]]
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:34:15.000Z",["0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"]]]
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"]]]
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"]]]
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:34:15.000Z",["0x9c84a387930853D963892D299153B0d5840dc1F5"]]]
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754","0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"]]]
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-02T03:01:47.000Z",["0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"]]]
    }
```

Generated with discovered.json: 0x9bf243d521935f7f6817aaef16cf2059d4e2d90c

# Diff at Mon, 30 Sep 2024 09:52:27 GMT:

- chain: arbitrum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@eec6993b988ab9a9f325d04da2e9717ed24ad0b9 block: 245519490
- current block number: 258882110

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 245519490 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      usedTypes.0.arg.0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39:
+        "ArbOS v32 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x03ed7b5df9a9b2e31845d34b89ea7a984c465ac9

# Diff at Sun, 01 Sep 2024 08:46:57 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bee35b6cff7c52634ae8667cbb331e18ad4ec17a block: 245519490
- current block number: 245519490

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 245519490 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4"
+        "ArbOS v20 wasmModuleRoot"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0xbb9d58e9527566138b682f3a207c0976d5359837f6e330f4017434cca983ff41":"ArbOS v1-rc1 wasmModuleRoot","0x9d68e40c47e3b87a8a7e6368cc52915720a6484bb2f47ceabad7e573e3a11232":"ArbOS v2.1 wasmModuleRoot","0x53c288a0ca7100c0f2db8ab19508763a51c7fd1be125d376d940a65378acaee7":"ArbOS v3 wasmModuleRoot","0x588762be2f364be15d323df2aa60ffff60f2b14103b34823b6f7319acd1ae7a3":"ArbOS v3.1 wasmModuleRoot","0xcfba6a883c50a1b4475ab909600fa88fc9cceed9e3ff6f43dccd2d27f6bd57cf":"ArbOS v3.2 wasmModuleRoot","0xa24ccdb052d92c5847e8ea3ce722442358db4b00985a9ee737c4e601b6ed9876":"ArbOS v4 wasmModuleRoot","0x1e09e6d9e35b93f33ed22b2bc8dc10bbcf63fdde5e8a1fb8cc1bcd1a52f14bd0":"ArbOS v5 wasmModuleRoot","0x3848eff5e0356faf1fc9cafecb789584c5e7f4f8f817694d842ada96613d8bab":"ArbOS v6 wasmModuleRoot","0x53dd4b9a3d807a8cbb4d58fbfc6a0857c3846d46956848cae0a1cc7eca2bb5a8":"ArbOS v7 wasmModuleRoot","0x2b20e1490d1b06299b222f3239b0ae07e750d8f3b4dedd19f500a815c1548bbc":"ArbOS v7.1 wasmModuleRoot","0xd1842bfbe047322b3f3b3635b5fe62eb611557784d17ac1d2b1ce9c170af6544":"ArbOS v9 wasmModuleRoot","0x6b94a7fc388fd8ef3def759297828dc311761e88d8179c7ee8d3887dc554f3c3":"ArbOS v10 wasmModuleRoot","0xda4e3ad5e7feacb817c21c8d0220da7650fe9051ece68a3f0b1c5d38bbb27b21":"ArbOS v10.1 wasmModuleRoot","0x0754e09320c381566cc0449904c377a52bd34a6b9404432e80afd573b67f7b17":"ArbOS v10.2 wasmModuleRoot","0xf559b6d4fa869472dabce70fe1c15221bdda837533dfd891916836975b434dec":"ArbOS v10.3 wasmModuleRoot","0xf4389b835497a910d7ba3ebfb77aa93da985634f3c052de1290360635be40c4a":"ArbOS v11 wasmModuleRoot","0x68e4fe5023f792d4ef584796c84d710303a5e12ea02d6e37e2b5e9c4332507c4":"ArbOS v11.1 wasmModuleRoot","0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4":"ArbOS v20 wasmModuleRoot","0xb0de9cb89e4d944ae6023a3b62276e54804c242fd8c4c2d8e6cc4450f5fa8b1b":"ArbOS v30 wasmModuleRoot","0x260f5fa5c3176a856893642e149cf128b5a8de9f828afec8d11184415dd8dc69":"ArbOS v31 wasmModuleRoot"}}]
    }
```

Generated with discovered.json: 0x1f47a686405f9b2443a4f243d60a963aa5c0b9ce

# Diff at Fri, 30 Aug 2024 08:06:09 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 245519490
- current block number: 245519490

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 245519490 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      receivedPermissions.8.via:
-        []
      receivedPermissions.7.via:
-        []
      receivedPermissions.6.via:
-        []
      receivedPermissions.5.via:
-        []
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xad72bf714c0b2b3add04509d7b5c65ba7789d1aa

# Diff at Fri, 23 Aug 2024 09:57:05 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 245519490
- current block number: 245519490

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 245519490 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0x230ecf8abe39719c70117f127faf066d3d6ed4ee

# Diff at Thu, 22 Aug 2024 11:59:56 GMT:

- chain: arbitrum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@bf2d0ebf21a279d76dfafc24de12b751244afaf6 block: 234834723
- current block number: 245519490

## Description

New handler now fetching BLS signature keys of DAC members.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 234834723 (main branch discovery), not current.

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      values.dacKeyset.blsSignatures:
+        ["YBT6gR4Iev6/xEpkYjRd1d1okX4QpeqeJ10i9A0Zx85cw7vwmH+brEvz+kyByjz53A7AdTBJjlmBSlRgABQmhsF+e+gT7j2ZIGfnIKLC7TKOYBJRYmS1PXOMp41GT/DgnBB5JBXemsSjuPknRlhLqHpc3MsBppwxejZtGlAB9EWVU3egk5DyLii7Jki9z9j5ZgSLIG3VR4MOQqySxwMKp/5lFe2K4v7zK8DgX9o/scX3EhDURW796SIFzuzi6w9kSQrCJtLRV0DFkzKZap2GzZqDvxHOVMeB7tXEuCasEqEvg1HAfS36G8i/hqoRI2HByRKaa5l+kekO7irjv8faA5nrU1zfp9Yo4CPISBSXt58vkji96OTDxGzCfvm4M3BMvw=="]
    }
```

Generated with discovered.json: 0xbcf3740f7c36eaf130707ac4ddd54a123bcf9b5d

# Diff at Wed, 21 Aug 2024 10:07:29 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 234834723
- current block number: 234834723

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 234834723 (main branch discovery), not current.

```diff
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5","0x211C9893653Aea2088E34765e7039617E95fD8fD","0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","0x4fF3E70f30f0394Ad62428751Fe3858740595908","0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44","0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf","0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653","0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5","via":[]},{"permission":"upgrade","target":"0x211C9893653Aea2088E34765e7039617E95fD8fD","via":[]},{"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","via":[]},{"permission":"upgrade","target":"0x4fF3E70f30f0394Ad62428751Fe3858740595908","via":[]},{"permission":"upgrade","target":"0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44","via":[]},{"permission":"upgrade","target":"0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","via":[]},{"permission":"upgrade","target":"0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf","via":[]},{"permission":"upgrade","target":"0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653","via":[]},{"permission":"upgrade","target":"0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15","via":[]}]
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"]}
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e","via":[]}]
    }
```

```diff
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","via":[]}]
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

```diff
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x29994207C5AeDc83F27c5dc16E468f328832d42d","via":[]}]
    }
```

Generated with discovered.json: 0xadd225afa97308b1e1513672bbc302d2ad43225b

# Diff at Fri, 09 Aug 2024 12:03:36 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 234834723
- current block number: 234834723

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 234834723 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      assignedPermissions.upgrade.8:
-        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
+        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
      assignedPermissions.upgrade.7:
-        "0x211C9893653Aea2088E34765e7039617E95fD8fD"
+        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
      assignedPermissions.upgrade.6:
-        "0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653"
+        "0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
      assignedPermissions.upgrade.5:
-        "0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"
+        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
      assignedPermissions.upgrade.4:
-        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
+        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
      assignedPermissions.upgrade.3:
-        "0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F"
+        "0x4fF3E70f30f0394Ad62428751Fe3858740595908"
      assignedPermissions.upgrade.2:
-        "0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf"
+        "0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"
      assignedPermissions.upgrade.1:
-        "0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44"
+        "0x211C9893653Aea2088E34765e7039617E95fD8fD"
      assignedPermissions.upgrade.0:
-        "0x4fF3E70f30f0394Ad62428751Fe3858740595908"
+        "0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5"
    }
```

Generated with discovered.json: 0x855dc40786c6a76e4d08171d3015f37d61f6d806

# Diff at Fri, 09 Aug 2024 10:13:35 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 234834723
- current block number: 234834723

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 234834723 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5","0x211C9893653Aea2088E34765e7039617E95fD8fD","0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3","0x4fF3E70f30f0394Ad62428751Fe3858740595908","0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44","0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf","0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653","0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15"]
      assignedPermissions.upgrade:
+        ["0x4fF3E70f30f0394Ad62428751Fe3858740595908","0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44","0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf","0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F","0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5","0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15","0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653","0x211C9893653Aea2088E34765e7039617E95fD8fD","0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3"]
    }
```

```diff
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"]
      assignedPermissions.upgrade:
+        ["0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e"]
    }
```

Generated with discovered.json: 0x23b1b07480aa71c423e4e6160254c8664bf0c911

# Diff at Tue, 30 Jul 2024 11:17:10 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 234834723
- current block number: 234834723

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 234834723 (main branch discovery), not current.

```diff
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      fieldMeta:
+        {"confirmPeriodBlocks":{"description":"Challenge period. (Number of blocks until a node is confirmed)."},"wasmModuleRoot":{"description":"Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions."}}
    }
```

```diff
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653) {
    +++ description: State batches / commitments get posted here.
      fieldMeta:
+        {"maxTimeVariation":{"description":"Struct: delayBlocks, futureBlocks, delaySeconds, futureSeconds. onlyRollupOwner settable. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."}}
    }
```

Generated with discovered.json: 0xd37664082f460fc8558e6d56b77f4c2fe7e01081

# Diff at Mon, 22 Jul 2024 10:10:13 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 234834723

## Description

Initial discovery: Orbit stack L3 on Arbitrum with 1/1 DAC and EOA Admin. Prelaunch escrows (multichain) added. 

## Initial discovery

```diff
+   Status: CREATED
    contract Outbox (0x1526DAacDAf3EE81E5ae087E0DA8677E8c677CE5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x211C9893653Aea2088E34765e7039617E95fD8fD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x29994207C5AeDc83F27c5dc16E468f328832d42d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorWalletCreator (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x4D0D8724ff2303A1679689a9Cc8e2A62f821e0E3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Gateway (0x4fF3E70f30f0394Ad62428751Fe3858740595908)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x526a6E634aD36bB0007c4422586c135F1F9B525a)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (0x59E088d827CB7983Cd0CC64312E472D7cc8a4F44)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x800dA62bE6626127F71B34E795286C34C04D6712)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Inbox (0x80de5c4ccDfb7b6a250A9588C2d80F62a2B7d13F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1GatewayRouter (0x817C8Da480bC6b42a5FA88A26e9eD8c0c03968Cf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0x82709E8564ce17707a7C8420c9e48e9a8A88bfc1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xb20107bfB36D3B5AcA534aCAfbd8857b10b402a8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (0xb75A0a5812303cBB198d4f0BcA7CA38f17b8783e)
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xB9450b512Fd3454e9C1a2593C5DF9E71344b5653)
    +++ description: State batches / commitments get posted here.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xc40e1DdDDc4837e63Bfb21EF34d3Ca4A6c78fD15)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0xc555b2F1D559Fbb854569b33640990D178F94747)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xe8709022B9C9D7347856c75910fe07e10C904446)
    +++ description: None
```

