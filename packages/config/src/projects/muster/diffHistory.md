Generated with discovered.json: 0xccc15734452afd2de18cca64515b7d665ab58a86

# Diff at Fri, 04 Dec 2026 11:27:47 GMT:

- id: 8e13a07d
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1779719548
- current timestamp: 1779719548

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      unknownControl:
+        {"unaccountedFields":["bridge","sequencerInbox"]}
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      unknownControl:
+        {"unaccountedFields":["assertionChain","excessStakeReceiver","oneStepProofEntry","stakeToken"]}
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      unknownControl:
+        {"unaccountedFields":["allowedDelayedInboxList","allowedOutboxList","inboxHistory","outboxHistory","rollup","sequencerInbox"]}
    }
```

```diff
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      unknownControl:
+        {"unaccountedFields":["bridge","challengeManager","inbox","loserStakeEscrow","outbox","rollupEventInbox","sequencerInbox","stakeToken","validatorWalletCreator"]}
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

Generated with discovered.json: 0xae39282417ae068ff3c346c98a90b37a2d80f38a

# Diff at Fri, 16 Oct 2026 09:37:48 GMT:

- id: 6aec4214
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1779719548
- current timestamp: 1779719548

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) [orbitstack/UpgradeExecutor] {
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
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) [orbitstack/Bridge] {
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
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.challengeManager:
+        {"severity":"HIGH"}
      fieldMeta.validatorWhitelistDisabled:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x34d1487c8e710af5460ca0eaa194e36cf1dc3991

# Diff at Sun, 04 Oct 2026 05:55:34 GMT:

- id: ee632656
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1779719548
- current timestamp: 1779719548

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.confirmPeriodBlocks.severity:
+        "HIGH"
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) [orbitstack/SequencerInbox] {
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

Generated with discovered.json: 0xd9a6220d7db33a9da20276f9afe76fba85c10baa

# Diff at Tue, 29 Sep 2026 17:49:58 GMT:

- id: 1ed372c3
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1779719548
- current timestamp: 1779719548

## Description

Config-related: the shared BoLD RollupProxy template now models the `anyTrustFastConfirmer` permission and names the fastConfirmer role in the owner permission. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    EOA (arb1:0x52D5E794B5a4C77Af1197EEB21ea67BEa51a238E) {
    +++ description: None
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xdda83ab336e87afe815941c8723c0f06feae8a8a

# Diff at Wed, 23 Sep 2026 05:48:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1779719548
- current timestamp: 1779719548

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x66618a3ec2a31085443361c3d45edf9aacd2c6bf

# Diff at Mon, 21 Sep 2026 11:24:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1779719548
- current timestamp: 1779719548

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta:
+        {"excessStakeReceiver":{"severity":"HIGH"},"stakeToken":{"severity":"HIGH"},"stakeAmounts":{"severity":"HIGH"},"challengePeriodBlocks":{"severity":"HIGH"},"oneStepProofEntry":{"severity":"HIGH"},"assertionChain":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.minimumAssertionPeriod.severity:
+        "HIGH"
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
      fieldMeta.rollupEventInbox:
+        {"severity":"HIGH"}
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.outbox:
+        {"severity":"HIGH"}
      fieldMeta.inbox:
+        {"severity":"HIGH"}
      fieldMeta.bridge:
+        {"severity":"HIGH"}
      fieldMeta.loserStakeEscrow:
+        {"severity":"HIGH"}
      fieldMeta.stakeToken:
+        {"severity":"HIGH"}
      fieldMeta.baseStake:
+        {"severity":"HIGH"}
      fieldMeta.validatorAfkBlocks:
+        {"severity":"HIGH"}
      fieldMeta.challengeGracePeriodBlocks:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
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
    }
```

Generated with discovered.json: 0xb6876656254a1a1e2c5cc1d3e0db45e5a89cd2bc

# Diff at Fri, 18 Sep 2026 10:24:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1779719548
- current timestamp: 1779719548

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.getValidators:
+        {"severity":"LOW"}
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.batchPosters:
+        {"severity":"LOW"}
      fieldMeta.dacKeyset:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

Generated with discovered.json: 0x9a00990d51099e346b083f66693fd141f2ac268c

# Diff at Fri, 12 Jun 2026 10:18:56 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1779719548
- current timestamp: 1779719548

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    EOA  (arb1:0x52D5E794B5a4C77Af1197EEB21ea67BEa51a238E) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xeb06930a922d3125d62a7dceb9feab5ee03190dd

# Diff at Tue, 09 Jun 2026 12:43:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1779719548
- current timestamp: 1779719548

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719548 (main branch discovery), not current.

```diff
    EOA  (arb1:0xBF199CEfC1B193E4D2ec0A4d7Fb545B3a62E642A) {
    +++ description: None
      receivedPermissions.1.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xD8099Ee073d6C023DB71efBdEB4da495f0F86844) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

Generated with discovered.json: 0x45be3ce1e463b299cd79ea6730a1dca260cd41aa

# Diff at Mon, 25 May 2026 14:34:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6898129972dbc5b1b4f1389afaf9cb3fb7fd3380 block: 1777994313
- current timestamp: 1779719548

## Description

Picked up the new `ArbOS v51.1 wasmModuleRoot` label from the globalConfig type map. Config-only — chain's own wasmModuleRoot is unchanged.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994313 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xbd59580a3c7cebe69ca11a2f10b7314b96a9a1ca

# Diff at Fri, 15 May 2026 12:36:12 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1777994313
- current timestamp: 1777994313

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994313 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x77205826da8d9f9fc88c16ff5e5d19f15f0dc037b43c41a051418acf0a8bbc3a"
+        "0x130f30b3e9318970d22dad0a549e532b9a19290ebaaad3a0ce20352ff33cc104"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      sourceHashes.1:
-        "0x38a98fd3246d8aa8d3efab5b6fe60b4369399691b395325bcea9f939a52fddc5"
+        "0xe3bfba89667a59af2f558ead22d7fe0c142232b464bdae0f9e4b03555c7699f2"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd6db03371959751fe7d2023d543e1842bb9200ff391a235ea6f7a6eba3b5ace6"
+        "0xa7a92329b6a7a74a22b00e80ded5f76b2d46cddfc3fef149bd93c941f577388b"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd5ebe4d74cb7850108973c618f80d9f0c18624f45c9e8cfc3ffa07197ca1423d"
+        "0x8342918a09a9fc42d1b623e96c5f3ba476a095f6fb99d619383113945b1aee41"
    }
```

```diff
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb54274c3341eb7cf840d05f3da649b35db6e4f7cd4e76f3e4a8f2f6d171dcd66"
+        "0x165bc2eea08646ff24d665db74c1cd2deedc703052ceccac716f25eea2c23d80"
    }
```

Generated with discovered.json: 0xade72021a1c38317d1b95cf8e12d0b399c12ece6

# Diff at Fri, 08 May 2026 07:51:41 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777994313
- current timestamp: 1777994313

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994313 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x421aa98d340c2ad3e475ce29bb1e72660c213f0997591e567c0fd3d3ae2365a8"
+        "0xa8ec42edee4ac983b2d5fed2ee80ff160072927ebae439c96414a1b729fd6455"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x95e26ae3077f12aa3b383e87c553884e67eaf30c17ca083768d76822d0916cb8"
+        "0x77205826da8d9f9fc88c16ff5e5d19f15f0dc037b43c41a051418acf0a8bbc3a"
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      sourceHashes.1:
-        "0x6c09a44175196122c17b285af0789d13088361d0f4244fbe65f00f40d3036cb8"
+        "0x38a98fd3246d8aa8d3efab5b6fe60b4369399691b395325bcea9f939a52fddc5"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x9da1c11f886667abb57a92659891b066372dde4fe1a3eebce72c722ecf872874"
+        "0xd6db03371959751fe7d2023d543e1842bb9200ff391a235ea6f7a6eba3b5ace6"
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xfdda77bfcb4ee6e1d88939c755d6eda90f3250c8053b15b511ad9148cce8a787"
+        "0xd5ebe4d74cb7850108973c618f80d9f0c18624f45c9e8cfc3ffa07197ca1423d"
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x549b7c350bf6e1da7e8aa5fda9440889a76d5611ed7c6e37411d364ee36f8d5b"
+        "0xb54274c3341eb7cf840d05f3da649b35db6e4f7cd4e76f3e4a8f2f6d171dcd66"
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0x6ce471861570d55dc6e9a09337d990c13efb0c7abb47f36a5de48a9a7086f6e8"
+        "0x6aedbb6059216584b86626e8ce4bc3f123bb7cdf3890b83063e1d3ef2b16be19"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xeb0b77a8bbbb65eabcb1e26f29f9eac4db26d0b5974e37d9cc57ffc03b7be0e1"
+        "0x5bd5c472d09dfca8febfe8da2a09b7c0a1a11653ed9a4908ce4719abc68caf2b"
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0xbce819ea96dfba398ca731b4457e9b9a01621df028c459eb74b15b6a687130b1"
+        "0x29acc2652c0eb213e1a10f1c211600303d26e856116587d65e6fb4d40f0e6bae"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      sourceHashes.0:
-        "0x951637f3a8787d8273dbd619921f256bd87a38b9d955e65c2e520772c2e0a642"
+        "0xc66527a2dd7fcfbb954018194b0db35218725aa1072451f6ec2470d103b4a0a2"
      sourceHashes.1:
-        "0x7b0429a0a98808dee6774a44d8d1ed15305ecc4b6fee4670db2d49f9caf65e51"
+        "0x865eda6aeccd46252ab6f23f58421b95f106676e38c62d4aaa768a6d5f2c26e9"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0xb57f3e67e08492b235337cda4f3ea0117e3e043cceaf8e9a7a51b57611ba99de"
+        "0xd9d7945b3c909d8777cc1798e1b56051640a57595cc65064235a913104f4e9e9"
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

Generated with discovered.json: 0xab0fdf1eab0b9541103fa1c2669715b8c1a089b0

# Diff at Tue, 05 May 2026 15:19:57 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c30884758a8f4ef4178d2eb572fb25911670bcff block: 1774433287
- current timestamp: 1777994313

## Description

Operational role rotation across muster's Arbitrum-Orbit infra:
- **UpgradeExecutor** (`arb1:0x10083F68...`) — EXECUTOR_ROLE member 0: `0xc47a4C5F` → `0x52D5E794`.
- **RollupProxy** (`arb1:0xE383D432...`) — validator 0: `0x26C9cC56` → `0xD8099Ee0`.
- **SequencerInbox** (`arb1:0xfb27e42E...`) — batchPosterManager + batchPoster 0: `0x922bc2d9` → `0xBF199CEf`. DAC keyset BLS signature 0 also rotated (single signer key change).

## Watched changes

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "arb1:0xc47a4C5F37eD1b78128A913f68f1711ea097aE24"
+        "arb1:0x52D5E794B5a4C77Af1197EEB21ea67BEa51a238E"
      values.executors.0:
-        "arb1:0xc47a4C5F37eD1b78128A913f68f1711ea097aE24"
+        "arb1:0x52D5E794B5a4C77Af1197EEB21ea67BEa51a238E"
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      values.getValidators.0:
-        "arb1:0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
+        "arb1:0xD8099Ee073d6C023DB71efBdEB4da495f0F86844"
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosterManager:
-        "arb1:0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
+        "arb1:0xBF199CEfC1B193E4D2ec0A4d7Fb545B3a62E642A"
      values.batchPosters.0:
-        "arb1:0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
+        "arb1:0xBF199CEfC1B193E4D2ec0A4d7Fb545B3a62E642A"
      values.dacKeyset.blsSignatures.0:
-        "YAvPkaef4hf3zNeyzlRuxt0SkWz8qbJuOHEi9I8eMxUrQ7mhMmz7wi7BgpHpsPB9tBEOz/mKpGHi1aQeHcxG0QWODhT8oWHlcUvMvgpO2dhXSK6cRjDlOZy4mBXrjMJVBBOgjAkpi4UetNc2w6tyNcOa9lRekf8obnO+HHUjxiczyon2S5KCxkvtDbsEZZHeiweLET02229SZ0KZ2WksOgXQX48WeA3C4lU93vqCQQKtK9G+PEqi8ZzYfdeIi7LRUQFwcK5OoazKObLJprc1b5WkE8q9k/hiAXvhNTXJB92LSevLu/QXGYwarYzjlWkKiQBsjoKmITWIclydZCQl7dP9ooCHB3pafue9Ude9ZoXsolpU8J8Hs+aUSwqJ7uhPYg=="
+        "YBYaUY7AvF5PtkUaFCaeQM9zo/r6sZe1gP+22XnliFgSZLiBS6GCXtaAnZz50bCZgQyCkrmg7MCk67L7f968JMwB3OFrJsBBt/mo3puJB6eao3uLyuneuMNF1TF9qFJhbwG1FbrM2gNxf+KkxAnasWdhjAc2rtPNP2sEVjeHw2+ceWop+h0eEB6AkbQLKOCFuQ2zLkjsMunrqzBkdXCGkubQhqOMNll62dshemSYNaSrz70YpS81f8tzQc3W8GxbChgj44gcHk0xHp7QLxAXhQuGTAPkA/2ph3IbnUc6sElLbG5nFRPXEi9ctZ3kwzjt3wW6L/oH2rkxMLOkRg2aZAsyondNLlzOSB3nzL0MdCQRsIbIEtd7YOZohg8aX0EK7A=="
      values.keySetUpdates:
-        2
+        3
      values.setIsBatchPosterCount:
-        3
+        5
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774433287 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

Generated with discovered.json: 0xa8d900051df3d36f83fd31a1dd7ffe5bcb073bc0

# Diff at Tue, 05 May 2026 10:22:29 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1774433287
- current timestamp: 1774433287

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774433287 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Inbox (arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract ProxyAdmin (arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x37D07D97673c79afe3b92548175Af47488E28694) {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract RollupEventInbox (arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract Bridge (arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Outbox (arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract SequencerInbox (arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

Generated with discovered.json: 0x9b2f5179f5751b95a8605a1d8651544600f63389

# Diff at Wed, 25 Mar 2026 10:09:21 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1772723758
- current timestamp: 1774433287

## Description

Challenge period (confirmPeriodBlocks) drastically reduced from 7200 to 150 L1 blocks (from ~24 hours to ~30 minutes).

## Watched changes

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
+++ description: Challenge period. (Number of ETHEREUM blocks until a node is confirmed, even for L3s).
      values.confirmPeriodBlocks:
-        7200
+        150
    }
```

Generated with discovered.json: 0x236b49642d69d88688ed21d5b04ca08237c2c0e0

# Diff at Thu, 05 Mar 2026 15:17:38 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4100d91208092499341e9181894e315cc8ef1f26 block: 1753341899
- current timestamp: 1772723758

## Description

EXECUTOR_ROLE on the UpgradeExecutor changed from `0xCa9c...` to `0xc47a...`. This EOA controls all upgrade permissions for the system.

## Watched changes

```diff
    contract UpgradeExecutor (arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
+        "arb1:0xc47a4C5F37eD1b78128A913f68f1711ea097aE24"
      values.executors.0:
-        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
+        "arb1:0xc47a4C5F37eD1b78128A913f68f1711ea097aE24"
    }
```

```diff
    EOA  (arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","role":".owner","via":[{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0x37D07D97673c79afe3b92548175Af47488E28694","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864","role":"admin","via":[{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","from":"arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA","role":"admin","via":[{"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"},{"address":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]}]
      controlsMajorityOfUpgradePermissions:
-        true
      directlyReceivedPermissions:
-        [{"permission":"act","from":"arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36","role":".executors"}]
    }
```

Generated with discovered.json: 0x667fd2569f8cd9e1b3534aea5330c9f0978d71df

# Diff at Mon, 05 Jan 2026 17:44:43 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1753341899
- current timestamp: 1753341899

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753341899 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xc47d280b83fb63b11584efb9584410adfadf50be

# Diff at Fri, 26 Sep 2025 12:57:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1753341899
- current timestamp: 1753341899

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753341899 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xb31e0314f640e4a15a9821e17adc8d31a97a2a43

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x5b1987ccf20330138eadbc2bac4997da9d1952ef

# Diff at Thu, 24 Jul 2025 07:59:53 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e68e856ed444c9f5c0e702b0c18473a575f2e74a block: 342007871
- current block number: 360996679

## Description

Upgrade to permissioned BoLD with a single validator on standard contracts (except SequencerInbox, see below).

SequencerInbox: add feeTokenPricer role who can set the conversion rate from arb gas to L3 gas token, which is irrelevant for muster as it uses ETH ([diff to arbitrum one]](https://disco.l2beat.com/diff/eth:0x98a58ADAb0f8A66A1BF4544d804bc0475dff32c7/arb1:0xfEB2537afD8519d16d0CcEa741A70f97f3D4288B))

## Watched changes

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      directlyReceivedPermissions.1.from:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
      directlyReceivedPermissions.2.from:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
    }
```

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
+        "0x421aa98d340c2ad3e475ce29bb1e72660c213f0997591e567c0fd3d3ae2365a8"
      values.$implementation:
-        "arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
+        "arb1:0xDD262dfDf2FCe29696f54eC5bB82C6994Ec2F639"
      values.$pastUpgrades.2:
+        ["2025-07-17T02:43:49.000Z","0x3f73498578e6ec5c6869f292790ee4500dabf3b6ae1f6a60dd84f297dc7a5886",["arb1:0xDD262dfDf2FCe29696f54eC5bB82C6994Ec2F639"]]
      values.$upgradeCount:
-        2
+        3
      implementationNames.arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447:
-        "Inbox"
      implementationNames.arb1:0xDD262dfDf2FCe29696f54eC5bB82C6994Ec2F639:
+        "Inbox"
    }
```

```diff
    EOA  (0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298) {
    +++ description: None
      receivedPermissions.0.role:
-        ".validators"
+        ".getValidators"
      receivedPermissions.0.from:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"arb1:0x37D07D97673c79afe3b92548175Af47488E28694","role":"admin"}
      directlyReceivedPermissions.5:
-        {"permission":"upgrade","from":"arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: This contract implements view only utilities for validators.
```

```diff
-   Status: DELETED
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0xcd37abd5bdcc8c37cbf37dcfa4889d5b238388344d913b3a48914f659e0d627b"
+        "0x6ce471861570d55dc6e9a09337d990c13efb0c7abb47f36a5de48a9a7086f6e8"
      values.$implementation:
-        "arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
+        "arb1:0xf4d69939895E5f1d1ddCa96E5f93A878c80368c3"
      values.$pastUpgrades.1:
+        ["2025-07-17T02:43:49.000Z","0x3f73498578e6ec5c6869f292790ee4500dabf3b6ae1f6a60dd84f297dc7a5886",["arb1:0xf4d69939895E5f1d1ddCa96E5f93A878c80368c3"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
      implementationNames.arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C:
-        "RollupEventInbox"
      implementationNames.arb1:0xf4d69939895E5f1d1ddCa96E5f93A878c80368c3:
+        "RollupEventInbox"
    }
```

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0xb920455f1e366c7a89719abdd8d8174e4e7d353f2d4b7dea11b0571bf9526eae"
+        "0xbce819ea96dfba398ca731b4457e9b9a01621df028c459eb74b15b6a687130b1"
      values.$implementation:
-        "arb1:0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0"
+        "arb1:0x81F6f682cA9bB29D759ce12d7067E1c6EF533096"
      values.$pastUpgrades.1:
+        ["2025-07-17T02:43:49.000Z","0x3f73498578e6ec5c6869f292790ee4500dabf3b6ae1f6a60dd84f297dc7a5886",["arb1:0x81F6f682cA9bB29D759ce12d7067E1c6EF533096"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
      implementationNames.arb1:0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0:
-        "Bridge"
      implementationNames.arb1:0x81F6f682cA9bB29D759ce12d7067E1c6EF533096:
+        "Bridge"
    }
```

```diff
    EOA  (0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9) {
    +++ description: None
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.0.from:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
      receivedPermissions.3.via.0:
+        {"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}
      receivedPermissions.3.from:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x37D07D97673c79afe3b92548175Af47488E28694"
      receivedPermissions.7.via.0:
-        {"address":"arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}
      receivedPermissions.7.from:
-        "arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
    }
```

```diff
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sourceHashes.1:
-        "0x28eec040eca7563195b19e22e11429d0f977820bfb60ac52e567ffde3c92cf77"
+        "0x9e054d18af00f58f7fa36e7a0fd5b04b9dacfb8c411d84c3591e57aa72faff9d"
      values.$implementation:
-        "arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "arb1:0x4ca08847418DE7860a6da0De2e5536F1Cd78458A"
      values.$pastUpgrades.1:
+        ["2025-07-17T02:43:49.000Z","0x3f73498578e6ec5c6869f292790ee4500dabf3b6ae1f6a60dd84f297dc7a5886",["arb1:0x4ca08847418DE7860a6da0De2e5536F1Cd78458A"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
      implementationNames.arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
-        "Outbox"
      implementationNames.arb1:0x4ca08847418DE7860a6da0De2e5536F1Cd78458A:
+        "Outbox"
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
+        "0xb57f3e67e08492b235337cda4f3ea0117e3e043cceaf8e9a7a51b57611ba99de"
      values.$implementation:
-        "arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
+        "arb1:0xfEB2537afD8519d16d0CcEa741A70f97f3D4288B"
      values.$pastUpgrades.3:
+        ["2025-07-17T02:43:49.000Z","0x3f73498578e6ec5c6869f292790ee4500dabf3b6ae1f6a60dd84f297dc7a5886",["arb1:0xfEB2537afD8519d16d0CcEa741A70f97f3D4288B"]]
      values.$upgradeCount:
-        3
+        4
      values.maxTimeVariation.delayBlocks:
-        5760
+        7200
      values.rollup:
-        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0xE383D432F039f4377CC9AA003FfaE4c814936864"
      values.feeTokenPricer:
+        "arb1:0x0000000000000000000000000000000000000000"
      values.isDelayBufferable:
+        true
      implementationNames.arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2:
-        "SequencerInbox"
      implementationNames.arb1:0xfEB2537afD8519d16d0CcEa741A70f97f3D4288B:
+        "SequencerInbox"
    }
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EdgeChallengeManager (0x37D07D97673c79afe3b92548175Af47488E28694)
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x583F8BA007580c83EFB4B02C66694096cD5c56d1)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x61006c8566fac9a3315F646dA4624C00BbCF15E4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract RollupProxy (0xE383D432F039f4377CC9AA003FfaE4c814936864)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
```

## Source code changes

```diff
.../{.flat@342007871 => .flat}/Bridge/Bridge.sol   |  305 +-
 .../ChallengeManager.sol => /dev/null              |  994 -----
 .../EdgeChallengeManager/EdgeChallengeManager.sol  | 3193 +++++++++++++
 .../TransparentUpgradeableProxy.p.sol              |   18 +-
 .../{.flat@342007871 => .flat}/Inbox/Inbox.sol     |  581 +--
 .../OneStepProofEntry.sol                          |  656 +--
 .../{.flat@342007871 => .flat}/OneStepProver0.sol  |  502 ++-
 .../OneStepProverHostIo.sol                        |  643 +--
 .../OneStepProverMath.sol                          |  101 +-
 .../OneStepProverMemory.sol                        |  421 +-
 .../{.flat@342007871 => .flat}/Outbox/Outbox.sol   |  114 +-
 .../RollupEventInbox/RollupEventInbox.sol          |   79 +-
 .../RollupProxy/RollupAdminLogic.1.sol             | 2809 ++++++------
 .../RollupProxy/RollupProxy.p.sol                  |   91 +-
 .../RollupProxy/RollupUserLogic.2.sol              | 4700 ++++++++++----------
 .../SequencerInbox/SequencerInbox.sol              | 1030 +++--
 .../ValidatorUtils.sol => /dev/null                |  323 --
 17 files changed, 9530 insertions(+), 7030 deletions(-)
```

Generated with discovered.json: 0x90101620d440b9c15729be073f134b4b8e5355d5

# Diff at Mon, 14 Jul 2025 12:44:18 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 342007871
- current block number: 342007871

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 342007871 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.$implementation:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.$pastUpgrades.0.2.0:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      values.executors.0:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      implementationNames.0x10083F68A4aEC72c567661616bd6036D3a6d1B36:
-        "TransparentUpgradeableProxy"
      implementationNames.0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1:
-        "UpgradeExecutor"
      implementationNames.arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1:
+        "UpgradeExecutor"
    }
```

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.$implementation:
-        "0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
+        "arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
      values.$pastUpgrades.0.2.0:
-        "0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
+        "arb1:0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
      values.$pastUpgrades.1.2.0:
-        "0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
+        "arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
      values.bridge:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.getProxyAdmin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.sequencerInbox:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      implementationNames.0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447:
-        "Inbox"
      implementationNames.arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447:
+        "Inbox"
    }
```

```diff
    EOA  (0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298) {
    +++ description: None
      address:
-        "0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
+        "arb1:0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
    }
```

```diff
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x33c1514Bf90e202d242C299b37C60f908aa206D4"
+        "arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4"
      implementationNames.0x33c1514Bf90e202d242C299b37C60f908aa206D4:
-        "OneStepProverHostIo"
      implementationNames.arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4:
+        "OneStepProverHostIo"
    }
```

```diff
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      address:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.owner:
-        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      implementationNames.0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4:
-        "ProxyAdmin"
      implementationNames.arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4:
+        "ProxyAdmin"
    }
```

```diff
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x54E0923782b701044444De5d8c3A45aC890b0881"
+        "arb1:0x54E0923782b701044444De5d8c3A45aC890b0881"
      implementationNames.0x54E0923782b701044444De5d8c3A45aC890b0881:
-        "OneStepProver0"
      implementationNames.arb1:0x54E0923782b701044444De5d8c3A45aC890b0881:
+        "OneStepProver0"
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
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      values.$admin:
-        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      values.$implementation.0:
-        "0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446"
+        "arb1:0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446"
      values.$implementation.1:
-        "0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77"
+        "arb1:0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77"
      values.$pastUpgrades.0.2.0:
-        "0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
+        "arb1:0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
      values.$pastUpgrades.0.2.1:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "arb1:0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
      values.$pastUpgrades.1.2.0:
-        "0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446"
+        "arb1:0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446"
      values.$pastUpgrades.1.2.1:
-        "0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77"
+        "arb1:0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.challengeManager:
-        "0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
+        "arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      values.inbox:
-        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      values.loserStakeEscrow:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.outbox:
-        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      values.owner:
-        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      values.rollupEventInbox:
-        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      values.sequencerInbox:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
+        "arb1:0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
      values.validatorUtils:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.validatorWalletCreator:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "arb1:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      implementationNames.0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1:
-        "RollupProxy"
      implementationNames.0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446:
-        "RollupAdminLogic"
      implementationNames.0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77:
-        "RollupUserLogic"
      implementationNames.arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1:
+        "RollupProxy"
      implementationNames.arb1:0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446:
+        "RollupAdminLogic"
      implementationNames.arb1:0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77:
+        "RollupUserLogic"
    }
```

```diff
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.$implementation:
-        "0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
+        "arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
      values.$pastUpgrades.0.2.0:
-        "0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
+        "arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C"
      values.bridge:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.rollup:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      implementationNames.0x8987777757a91Ed09912D7A5B8430bbAC2cf153C:
-        "TransparentUpgradeableProxy"
      implementationNames.0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C:
-        "RollupEventInbox"
      implementationNames.arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xF40C24bA346aA459ED28e196D4A46Cf17174bD6C:
+        "RollupEventInbox"
    }
```

```diff
    EOA  (0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117) {
    +++ description: None
      address:
-        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
+        "arb1:0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
    }
```

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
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
-        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      values.rollup:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      values.sequencerInbox:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      implementationNames.0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1:
-        "TransparentUpgradeableProxy"
      implementationNames.0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0:
-        "Bridge"
      implementationNames.arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xB23214f241bdEb275f7dCBfbb1EA79349101d4B0:
+        "Bridge"
    }
```

```diff
    EOA  (0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9) {
    +++ description: None
      address:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
+        "arb1:0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.$implementation:
-        "0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
      values.$pastUpgrades.0.2.0:
-        "0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
      values.bridge:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      implementationNames.0xD17550876106645988051ffDd31dFc3cDaA29F9c:
-        "TransparentUpgradeableProxy"
      implementationNames.0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
-        "Outbox"
      implementationNames.arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
+        "Outbox"
    }
```

```diff
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xD89d54007079071cBA859127318b9F34eeB78049"
+        "arb1:0xD89d54007079071cBA859127318b9F34eeB78049"
      values.prover0:
-        "0x54E0923782b701044444De5d8c3A45aC890b0881"
+        "arb1:0x54E0923782b701044444De5d8c3A45aC890b0881"
      values.proverHostIo:
-        "0x33c1514Bf90e202d242C299b37C60f908aa206D4"
+        "arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4"
      values.proverMath:
-        "0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4"
+        "arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4"
      values.proverMem:
-        "0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881"
+        "arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881"
      implementationNames.0xD89d54007079071cBA859127318b9F34eeB78049:
-        "OneStepProofEntry"
      implementationNames.arb1:0xD89d54007079071cBA859127318b9F34eeB78049:
+        "OneStepProofEntry"
    }
```

```diff
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4"
+        "arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4"
      implementationNames.0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4:
-        "OneStepProverMath"
      implementationNames.arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4:
+        "OneStepProverMath"
    }
```

```diff
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
+        "arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.$implementation:
-        "0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
+        "arb1:0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
      values.$pastUpgrades.0.2.0:
-        "0x09824fe72BFF474d16D9c2774432E381BBD60662"
+        "arb1:0x09824fe72BFF474d16D9c2774432E381BBD60662"
      values.$pastUpgrades.1.2.0:
-        "0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
+        "arb1:0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
      values.$pastUpgrades.2.2.0:
-        "0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
+        "arb1:0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
      values.bridge:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.osp:
-        "0xD89d54007079071cBA859127318b9F34eeB78049"
+        "arb1:0xD89d54007079071cBA859127318b9F34eeB78049"
      values.resultReceiver:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      values.sequencerInbox:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      implementationNames.0xE8c7770db364e57b2A4f5344d51b7f490aE9163A:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED:
-        "ChallengeManager"
      implementationNames.arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED:
+        "ChallengeManager"
    }
```

```diff
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881"
+        "arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881"
      implementationNames.0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881:
-        "OneStepProverMemory"
      implementationNames.arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881:
+        "OneStepProverMemory"
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      values.$admin:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      values.$implementation:
-        "0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
+        "arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
      values.$pastUpgrades.0.2.0:
-        "0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
+        "arb1:0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
      values.$pastUpgrades.1.2.0:
-        "0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
+        "arb1:0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
      values.$pastUpgrades.2.2.0:
-        "0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
+        "arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
      values.batchPosterManager:
-        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
+        "arb1:0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
      values.batchPosters.0:
-        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
+        "arb1:0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
      values.bridge:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      values.reader4844:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      implementationNames.0xfb27e42E964F3364630F76D62EB295ae792BD4FA:
-        "TransparentUpgradeableProxy"
      implementationNames.0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2:
-        "SequencerInbox"
      implementationNames.arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2:
+        "SequencerInbox"
    }
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

Generated with discovered.json: 0x6dd6ea7f1cfd3999a3d0b8550796793f5913bde8

# Diff at Fri, 04 Jul 2025 12:19:10 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 342007871
- current block number: 342007871

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 342007871 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
    }
```

```diff
    EOA  (0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
    }
```

```diff
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      directlyReceivedPermissions.3.from:
-        "arbitrum:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      directlyReceivedPermissions.4.from:
-        "arbitrum:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      directlyReceivedPermissions.5.from:
-        "arbitrum:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
+        "arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      directlyReceivedPermissions.6.from:
-        "arbitrum:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
    }
```

```diff
    EOA  (0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      receivedPermissions.1.from:
-        "arbitrum:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
    }
```

```diff
    EOA  (0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.0.from:
-        "arbitrum:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      receivedPermissions.1.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.1.from:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.2.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.2.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.2.from:
-        "arbitrum:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "arb1:0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      receivedPermissions.3.via.0.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.3.from:
-        "arbitrum:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "arb1:0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      receivedPermissions.4.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.4.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.4.from:
-        "arbitrum:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "arb1:0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      receivedPermissions.5.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.5.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.5.from:
-        "arbitrum:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "arb1:0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      receivedPermissions.6.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.6.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.6.from:
-        "arbitrum:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "arb1:0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      receivedPermissions.7.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.7.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.7.from:
-        "arbitrum:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
+        "arb1:0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      receivedPermissions.8.via.1.address:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      receivedPermissions.8.via.0.address:
-        "arbitrum:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
+        "arb1:0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      receivedPermissions.8.from:
-        "arbitrum:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "arb1:0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
+        "arb1:0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
    }
```

Generated with discovered.json: 0xb2ef2644beaac01f74c9c1cceaed684d97d74f11

# Diff at Wed, 18 Jun 2025 12:22:03 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 342007871
- current block number: 342007871

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 342007871 (main branch discovery), not current.

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xc538bdfc95d1ec5878fcc820e4d000133fe61b51

# Diff at Fri, 30 May 2025 06:08:49 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 324576418
- current block number: 342007871

## Description

dac 1 -> 2 members.

## Watched changes

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.dacKeyset.blsSignatures.0:
-        "YBGtv/cSOrjaYb4sgmbUZtClzsM63PDWhe3uEDaPBolgse9IHjyuxotHgD9Lk6xy9Afu1nDrBZ2Bs8hxNwLloekcRSykEwhWC+1z3WvDeVATzaoG1Tz0qQUkYxNoJLxyrBhvcfCSmDqCPlOL7PW3rwN98KJwG6HX1dJF0dM2BXVe7AZgO9JYNxQ16GqywnVMbQwkRkzwtFgBcWLR4wdZlZJDaU5Te7h4SgIURKTZ8g5AC1fIr6dEemMisLdCtyuK0BIUWjPbLJwYJRogplS7rHCvbRoMpMCTbJBfUDA84du3/h2PADv7TxTJ0y6PVhAqJwTbaXHMIvlq2WTNgf3F1gn6JkGnn9p/nim0rxYtbYcOzqIwv4bmd2DvmUyXCCWnbA=="
+        "YAvPkaef4hf3zNeyzlRuxt0SkWz8qbJuOHEi9I8eMxUrQ7mhMmz7wi7BgpHpsPB9tBEOz/mKpGHi1aQeHcxG0QWODhT8oWHlcUvMvgpO2dhXSK6cRjDlOZy4mBXrjMJVBBOgjAkpi4UetNc2w6tyNcOa9lRekf8obnO+HHUjxiczyon2S5KCxkvtDbsEZZHeiweLET02229SZ0KZ2WksOgXQX48WeA3C4lU93vqCQQKtK9G+PEqi8ZzYfdeIi7LRUQFwcK5OoazKObLJprc1b5WkE8q9k/hiAXvhNTXJB92LSevLu/QXGYwarYzjlWkKiQBsjoKmITWIclydZCQl7dP9ooCHB3pafue9Ude9ZoXsolpU8J8Hs+aUSwqJ7uhPYg=="
      values.keySetUpdates:
-        1
+        2
    }
```

Generated with discovered.json: 0x1a2ae68aff2998ec21eb36aba3c222f0782ece66

# Diff at Tue, 27 May 2025 08:31:07 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 324576418
- current block number: 324576418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 324576418 (main branch discovery), not current.

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.2:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.1:
-        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
+        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.0:
-        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
+        "0x86c7032e0f4b5468f1eb92c79b73ab4c7f053fc7bdfc88fdd360e2fe7baa1072"
    }
```

Generated with discovered.json: 0x20d621aae1e0d0681c0cc43dff28e189d682f69b

# Diff at Fri, 23 May 2025 09:41:12 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 324576418
- current block number: 324576418

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 324576418 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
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
    EOA  (0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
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
    EOA  (0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117) {
    +++ description: None
      receivedPermissions.1.role:
+        ".batchPosterManager"
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

```diff
    EOA  (0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9) {
    +++ description: None
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
+        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      receivedPermissions.6.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.6.via.1:
+        {"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
+        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.from:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
+        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.from:
-        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
+        "0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
+        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.from:
-        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
+        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
+        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      receivedPermissions.0.via.1:
-        {"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}
      receivedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".executors"
    }
```

Generated with discovered.json: 0xdc450229ea4170bfa08ddc432031472115cfda96

# Diff at Tue, 06 May 2025 10:57:03 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 324576418
- current block number: 324576418

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 324576418 (main branch discovery), not current.

```diff
    EOA  (0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x9739b18229454129fc712c2cea156b062b2bf5a2

# Diff at Fri, 02 May 2025 17:25:20 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 324576418
- current block number: 324576418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 324576418 (main branch discovery), not current.

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x6af9b3582314ddb30a5d8a39c83627584d5d6b80

# Diff at Tue, 29 Apr 2025 08:19:20 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 324576418
- current block number: 324576418

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 324576418 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"interact","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}]},{"permission":"validate","to":"0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

```diff
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

```diff
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"interact","to":"0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117","description":"Add/remove batchPosters (Sequencers).","via":[]},{"permission":"sequence","to":"0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}]
    }
```

Generated with discovered.json: 0x51bb16658c1004e8d82e25c659ca3ec59c4c0650

# Diff at Wed, 09 Apr 2025 13:42:32 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@45b707d5b88f76d72dd5f8252dbef76321c2f829 block: 323453444
- current block number: 324576418

## Description

Add and remove a staker to call forceRefundStaker in the meantime:
1) https://app.blocksec.com/explorer/tx/arbitrum/0x97c9635d50f195c8436470235f2cd2cff763957e7dead93a7b37102611dd9881
2) https://app.blocksec.com/explorer/tx/arbitrum/0x40f73d3fed810719174d95929bc997e0d4ab616a3b8a6d997fa19ef15d1cf503
3) https://app.blocksec.com/explorer/tx/arbitrum/0xe7519bdb47cdd3c541a8ad00f66eaa0f594dba07e4a9dac2a4b9a368bc1205de
4) https://app.blocksec.com/explorer/tx/arbitrum/0x6dd01c6e9dba54dc9d6588afedca7ecb782beb0a5f130553ecd5aa036c225bab
5) https://app.blocksec.com/explorer/tx/arbitrum/0xb8f3289bf52ec4879e501862935da01642b1b02b62ec697e414c0c3052d9bb08

## Watched changes

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        3
+        5
      values.stakerCount:
-        2
+        1
    }
```

Generated with discovered.json: 0xc858637d978412f3489052ed888978a1c8dbf748

# Diff at Sun, 06 Apr 2025 07:31:03 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02dea11f7707601873600e275c4e2b7792c1a190 block: 311763335
- current block number: 323453444

## Description

Operators change, no change to implementations.

## Watched changes

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.to:
-        "0xa213e1A202C49C4AC17C43Fc57aA469ebd897F40"
+        "0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        1
+        3
      values.stakerCount:
-        1
+        2
      values.validators.0:
-        "0xa213e1A202C49C4AC17C43Fc57aA469ebd897F40"
+        "0x26C9cC5681Dc8CfA7d0CD2F52769479b54612298"
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9","via":[{"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"},{"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.1.to:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
+        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
      issuedPermissions.1.via.1:
-        {"address":"0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"}
      issuedPermissions.1.via.0:
-        {"address":"0x10083F68A4aEC72c567661616bd6036D3a6d1B36"}
      issuedPermissions.1.description:
+        "Add/remove batchPosters (Sequencers)."
      issuedPermissions.0.to:
-        "0xa91279538ADfcD8E47ec74e50Cd02d9498cD039a"
+        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
      values.batchPosters.0:
-        "0xa91279538ADfcD8E47ec74e50Cd02d9498cD039a"
+        "0x922bc2d9dd1c4fd0a08460DD8d3E29BfD5b99117"
      values.setIsBatchPosterCount:
-        1
+        3
    }
```

Generated with discovered.json: 0x812be40299b3f77da694a3f4e7362f9e110cb4da

# Diff at Thu, 06 Mar 2025 14:23:44 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@454ef41fea41bcea030780b23fd1f11519ff78d2 block: 311763335
- current block number: 311763335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 311763335 (main branch discovery), not current.

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0x588536590ab8f4b8686048a4a37fab4be1acea17

# Diff at Thu, 06 Mar 2025 09:39:13 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 311763335
- current block number: 311763335

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 311763335 (main branch discovery), not current.

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f","0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0xD17550876106645988051ffDd31dFc3cDaA29F9c"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0xd97a06af3c8440752b7b963c7ade7b37850ea172

# Diff at Tue, 04 Mar 2025 10:40:27 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 311763335
- current block number: 311763335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 311763335 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        159001296
    }
```

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        159001296
    }
```

```diff
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        244802957
    }
```

```diff
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      sinceBlock:
+        159001296
    }
```

```diff
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        244802857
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
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        159001296
    }
```

```diff
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        159001296
    }
```

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        159001296
    }
```

```diff
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        159001296
    }
```

```diff
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        244802990
    }
```

```diff
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        244802923
    }
```

```diff
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        159001296
    }
```

```diff
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        244802890
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sinceBlock:
+        159001296
    }
```

Generated with discovered.json: 0x71a846e87d73fd70a834ebac0584c601b05a41bd

# Diff at Mon, 03 Mar 2025 09:15:50 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f23dcb100957b0b121d62148a4d586788383af80 block: 287772645
- current block number: 311763335

## Description

Minor upgrade of SequencerInbox and Inbox contracts to new versions with minimal diff to known versions.

## Watched changes

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x99872d99b7163c705118e0a168f99728c3c7089581779077707271cdaad30be3"
+        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
      values.$implementation:
-        "0x8f6406781cC955398C45a48DcEfeEBDb2c8e2CaA"
+        "0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
      values.$pastUpgrades.1:
+        ["2025-03-03T05:22:43.000Z","0xbae64b5a7223e9cf01a270c58a776e2fed92644fe0bb85855be7a805d40008b2",["0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"]]
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
      values.$implementation:
-        "0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
+        "0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
      values.$pastUpgrades.2:
+        ["2025-03-03T05:22:43.000Z","0xbae64b5a7223e9cf01a270c58a776e2fed92644fe0bb85855be7a805d40008b2",["0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"]]
      values.$upgradeCount:
-        2
+        3
    }
```

## Source code changes

```diff
.../{.flat@287772645 => .flat}/Inbox/Inbox.sol     | 52 +++++++++++++++++-----
 .../SequencerInbox/SequencerInbox.sol              | 24 +++++++---
 2 files changed, 59 insertions(+), 17 deletions(-)
```

Generated with discovered.json: 0xefe3f9bd28bef2209986d82e75019d6fe9589d2e

# Diff at Fri, 21 Feb 2025 14:12:32 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 287772645
- current block number: 287772645

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287772645 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x38920c3172a22779e3add3c3466e04b32d50659f

# Diff at Tue, 04 Feb 2025 12:33:56 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 287772645
- current block number: 287772645

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287772645 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x7d78ced168233df643cecfe0af09dc59b87871d7

# Diff at Mon, 20 Jan 2025 11:10:32 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 287772645
- current block number: 287772645

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287772645 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      directlyReceivedPermissions.2.target:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      directlyReceivedPermissions.2.from:
+        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      directlyReceivedPermissions.1.target:
-        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      directlyReceivedPermissions.1.from:
+        "0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1"
      directlyReceivedPermissions.0.target:
-        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
      directlyReceivedPermissions.0.from:
+        "0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4"
    }
```

```diff
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4) {
    +++ description: None
      directlyReceivedPermissions.6.target:
-        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      directlyReceivedPermissions.6.from:
+        "0xfb27e42E964F3364630F76D62EB295ae792BD4FA"
      directlyReceivedPermissions.5.target:
-        "0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      directlyReceivedPermissions.5.from:
+        "0xE8c7770db364e57b2A4f5344d51b7f490aE9163A"
      directlyReceivedPermissions.4.target:
-        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      directlyReceivedPermissions.4.from:
+        "0xD17550876106645988051ffDd31dFc3cDaA29F9c"
      directlyReceivedPermissions.3.target:
-        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      directlyReceivedPermissions.3.from:
+        "0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1"
      directlyReceivedPermissions.2.target:
-        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      directlyReceivedPermissions.2.from:
+        "0x8987777757a91Ed09912D7A5B8430bbAC2cf153C"
      directlyReceivedPermissions.1.target:
-        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      directlyReceivedPermissions.1.from:
+        "0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f"
      directlyReceivedPermissions.0.target:
-        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
      directlyReceivedPermissions.0.from:
+        "0x10083F68A4aEC72c567661616bd6036D3a6d1B36"
    }
```

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xa213e1A202C49C4AC17C43Fc57aA469ebd897F40"
      issuedPermissions.2.to:
+        "0xa213e1A202C49C4AC17C43Fc57aA469ebd897F40"
      issuedPermissions.2.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.1.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xCa9c24bf165D375A62E62b9fb8F138E19A957Aa9"
      issuedPermissions.0.target:
-        "0xa91279538ADfcD8E47ec74e50Cd02d9498cD039a"
      issuedPermissions.0.to:
+        "0xa91279538ADfcD8E47ec74e50Cd02d9498cD039a"
      issuedPermissions.0.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
    }
```

Generated with discovered.json: 0x9e6a649da14b6bc374a767216c7649533830d309

# Diff at Wed, 08 Jan 2025 10:44:59 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@20bf0eaa1dce373e2c004314fef59d2d1bdf5502 block: 287772645
- current block number: 287772645

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287772645 (main branch discovery), not current.

```diff
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
+        "Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0x27bd9a7f1bc751713e3f219e572f72c52f375dbb

# Diff at Mon, 23 Dec 2024 12:51:43 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 281500429
- current block number: 287772645

## Description

Config related: Celestia-Nitro wmroot added.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 281500429 (main branch discovery), not current.

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287:
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x9a66bc07a25b43b4c12b94cbc3b159d078b9d47e

# Diff at Thu, 05 Dec 2024 12:00:30 GMT:

- chain: arbitrum
- author: Piotr Szlachciak (<szlachciak.piotr@gmail.com>)
- comparing to: main@f9ded76f7930b0c86788e4c4595d553b165b87d1 block: 281500429
- current block number: 281500429

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 281500429 (main branch discovery), not current.

```diff
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b) {
    +++ description: This contract implements view only utilities for validators.
      template:
+        "orbitstack/ValidatorUtils"
      description:
+        "This contract implements view only utilities for validators."
    }
```

Generated with discovered.json: 0x44f4c1b24e8af572b96658927b1f6c9452d50a10

# Diff at Thu, 05 Dec 2024 05:54:42 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7dc480bf5499525d0b44afce03521538ecc8ec73 block: 280604955
- current block number: 281500429

## Description

ArbOS v32 upgrade to known contracts.

## Watched changes

```diff
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
-   Status: DELETED
    contract OneStepProver0 (0x1135265fE014D3FA32B3507E325642B92aFFeAEb)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0x4811500e0d376Fa8d2EA3CCb7c61E0afB4F5A7f1)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      template:
-        "orbitstack/RollupProxy"
+        "orbitstack/RollupProxy_fastConfirm"
      sourceHashes.2:
-        "0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"
+        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
      sourceHashes.1:
-        "0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e"
+        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      values.$implementation.1:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77"
      values.$implementation.0:
-        "0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
+        "0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446"
      values.$pastUpgrades.1:
+        ["2024-12-05T04:29:03.000Z","0xdaae549a35b2064e654124fc32994920b8bdd00e742f59008a9525b89c73d43d",["0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446","0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77"]]
      values.$upgradeCount:
-        1
+        2
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v20 wasmModuleRoot"
+        "ArbOS v32 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4"
+        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
      values.anyTrustFastConfirmer:
+        "0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x89AF7C4C2198c426cFe6E86de0680A0850503e06)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0x99a2A31300816C1FA3f40818AC9280fe7271F878)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0xDf94F0474F205D086dbc2e66D69a856FCf520622)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x7e1cd1e10119e118ffaa576ddbe1c0f9810a0859a4bf2f65a4ff596c0ed4183d"
+        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
      values.$implementation:
-        "0x09824fe72BFF474d16D9c2774432E381BBD60662"
+        "0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
      values.$pastUpgrades.2:
+        ["2024-12-05T04:29:03.000Z","0xdaae549a35b2064e654124fc32994920b8bdd00e742f59008a9525b89c73d43d",["0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"]]
      values.$pastUpgrades.1:
+        ["2024-12-05T02:15:22.000Z","0x8a0aa7e1ead9754bdbb27cba33355e9af40b996a929c359b5d9eefc4ff193649",["0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"]]
      values.$upgradeCount:
-        1
+        3
      values.osp:
-        "0x99a2A31300816C1FA3f40818AC9280fe7271F878"
+        "0xD89d54007079071cBA859127318b9F34eeB78049"
    }
```

```diff
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x08792f333db7e8a060c38033f92e3fc10c30e2648c56fc49c7460ee1c94343a0"
+        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
      values.$implementation:
-        "0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
+        "0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"
      values.$pastUpgrades.1:
+        ["2024-12-05T02:15:22.000Z","0x8a0aa7e1ead9754bdbb27cba33355e9af40b996a929c359b5d9eefc4ff193649",["0x18ed2d5bF7c5943bFd20a2995b9879E30c9E8dDa"]]
      values.$upgradeCount:
-        1
+        2
      values.batchPosterManager:
+        "0x0000000000000000000000000000000000000000"
      values.BROTLI_MESSAGE_HEADER_FLAG:
+        "0x00"
      values.DAS_MESSAGE_HEADER_FLAG:
+        "0x80"
      values.DATA_BLOB_HEADER_FLAG:
+        "0x50"
      values.isUsingFeeToken:
+        false
      values.reader4844:
+        "0x0000000000000000000000000000000000000000"
      values.TREE_DAS_MESSAGE_HEADER_FLAG:
+        "0x08"
      values.ZERO_HEAVY_MESSAGE_HEADER_FLAG:
+        "0x20"
    }
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../ChallengeManager/ChallengeManager.sol          | 404 ++++++---
 .../OneStepProofEntry.sol                          | 485 ++++++++--
 .../{.flat@280604955 => .flat}/OneStepProver0.sol  | 765 +++++++++++-----
 .../OneStepProverHostIo.sol                        | 999 +++++++++++++++++----
 .../OneStepProverMath.sol                          |  65 +-
 .../OneStepProverMemory.sol                        | 315 +++++--
 .../RollupProxy/RollupAdminLogic.1.sol             | 370 +++++---
 .../RollupProxy/RollupUserLogic.2.sol              | 415 ++++++---
 .../SequencerInbox/SequencerInbox.sol              | 662 ++++++++++----
 9 files changed, 3374 insertions(+), 1106 deletions(-)
```

Generated with discovered.json: 0x3045a66e02138f41fe484915d98e2223fb801650

# Diff at Mon, 02 Dec 2024 15:21:12 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 280604955

## Description

Initial discovery of a standard orbit stack L3 with EOA admin.

## Initial discovery

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x10083F68A4aEC72c567661616bd6036D3a6d1B36)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x1135265fE014D3FA32B3507E325642B92aFFeAEb)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0x18BB8310E3a3DF4EFcCb6B3E9AeCB8bE6d4af07f)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x37119EAcFBc1c83DDAf80F6705b6B19630C101C4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x4811500e0d376Fa8d2EA3CCb7c61E0afB4F5A7f1)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (0x73CA76d9B04661604fF950fB8DBc9f18F1B853f1)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x8987777757a91Ed09912D7A5B8430bbAC2cf153C)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x89AF7C4C2198c426cFe6E86de0680A0850503e06)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x99a2A31300816C1FA3f40818AC9280fe7271F878)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Bridge (0xB0EC3C1368AF7d9C2CAE6B7f8E022Cc14d59D2b1)
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract Outbox (0xD17550876106645988051ffDd31dFc3cDaA29F9c)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xDf94F0474F205D086dbc2e66D69a856FCf520622)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xE8c7770db364e57b2A4f5344d51b7f490aE9163A)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xfb27e42E964F3364630F76D62EB295ae792BD4FA)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

