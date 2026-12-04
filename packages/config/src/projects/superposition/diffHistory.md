Generated with discovered.json: 0x746590bbc7cc38aeddaa334ebe623604205e5f86

# Diff at Fri, 04 Dec 2026 11:27:56 GMT:

- id: 3b1a0467
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1788816904
- current timestamp: 1788816904

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      unknownControl:
+        {"unaccountedFields":["bridge","sequencerInbox"]}
    }
```

```diff
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract ERC20Gateway (arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","inbox","l2BeaconProxyFactory","router"]}
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      unknownControl:
+        {"unaccountedFields":["assertionChain","excessStakeReceiver","oneStepProofEntry","stakeToken"]}
    }
```

```diff
    contract GatewayRouter (arb1:0x9FE42A08751E8566A0918807bF2870594bf22806) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","defaultGateway","inbox","owner"]}
    }
```

```diff
    contract Outbox (arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      unknownControl:
+        {"unaccountedFields":["allowedDelayedInboxList","allowedOutboxList","inboxHistory","outboxHistory","rollup","sequencerInbox"]}
    }
```

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      unknownControl:
+        {"unaccountedFields":["bridge","challengeManager","inbox","loserStakeEscrow","outbox","rollupEventInbox","sequencerInbox","stakeToken","validatorWalletCreator"]}
    }
```

Generated with discovered.json: 0xdeb6dd9208f1a17cc7729743092bce00dd2383bf

# Diff at Fri, 16 Oct 2026 09:37:51 GMT:

- id: 6d29b7a5
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1788816904
- current timestamp: 1788816904

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) [orbitstack/UpgradeExecutor] {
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
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract GatewayRouter (arb1:0x9FE42A08751E8566A0918807bF2870594bf22806) [orbitstack/GatewayRouter] {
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
    contract Outbox (arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) [orbitstack/Bridge] {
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
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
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

Generated with discovered.json: 0x8ca5802edd4fb3cd45d3bc8c3eaa95cd04fb6087

# Diff at Sun, 04 Oct 2026 05:55:37 GMT:

- id: dc468312
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1788816904
- current timestamp: 1788816904

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) [orbitstack/SequencerInbox] {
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

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.confirmPeriodBlocks.severity:
+        "HIGH"
    }
```

Generated with discovered.json: 0x92a0d0b24b1b646d9f677f54acabc3db392885e6

# Diff at Tue, 29 Sep 2026 17:50:02 GMT:

- id: af0aabac
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1788816904
- current timestamp: 1788816904

## Description

Config-related: the shared BoLD RollupProxy template now models the `anyTrustFastConfirmer` permission (the fast confirmer now shows it) and names the fastConfirmer role in the owner permission. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract Superposition Multisig (arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer"}]
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    EOA (arb1:0xd76a3aCEd4115B017301C54C211EC36aA5E37e05) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer","via":[{"address":"arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]}
    }
```

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x8f1f454afd9dd4435ab81449fc5230a2c6a6fbc6

# Diff at Wed, 23 Sep 2026 05:49:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1788816904
- current timestamp: 1788816904

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x9c6d8b59fe0c30be1b18a068b5b726ea1bbee495

# Diff at Mon, 21 Sep 2026 11:24:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1788816904
- current timestamp: 1788816904

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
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
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta:
+        {"excessStakeReceiver":{"severity":"HIGH"},"stakeToken":{"severity":"HIGH"},"stakeAmounts":{"severity":"HIGH"},"challengePeriodBlocks":{"severity":"HIGH"},"oneStepProofEntry":{"severity":"HIGH"},"assertionChain":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract GatewayRouter (arb1:0x9FE42A08751E8566A0918807bF2870594bf22806) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Outbox (arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) [orbitstack/SequencerInbox] {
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

```diff
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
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
    }
```

Generated with discovered.json: 0xcfe5685f3103b9fb9c3ec74d06e4f5605109a234

# Diff at Fri, 18 Sep 2026 10:24:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1788816904
- current timestamp: 1788816904

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816904 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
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
    contract ERC20Gateway (arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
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
    contract ProxyAdmin (arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract GatewayRouter (arb1:0x9FE42A08751E8566A0918807bF2870594bf22806) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract Outbox (arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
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
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) [orbitstack/SequencerInbox] {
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
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.getValidators:
+        {"severity":"LOW"}
      critical:
+        true
    }
```

Generated with discovered.json: 0xf5eff3fcce373d15ecd101e0d47cf9eda9755835

# Diff at Mon, 07 Sep 2026 21:36:11 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e97c778bc0927037cecd6f24f2fb42b7a1703e60 block: 1787669012
- current timestamp: 1788816904

## Description

Conduit Multisig 2: member added; threshold 4/10 → 4/11.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "arb1:0x9402c42dB162d5a0927c032136f40Cc9C71853F2"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0xc52f88d328f3427af115811182f2e3a94fa5f8c1

# Diff at Tue, 25 Aug 2026 14:44:40 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bba6c9e66ca2dd99590b6f233fe8f6509dc767a0 block: 1781177218
- current timestamp: 1787669012

## Description

Config-related: the shared wasmModuleRoot type map gained the ArbOS v61 label. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781177218 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x9acbeeab5d4141aeeafea2ccbd59cb9241e59ec0

# Diff at Thu, 11 Jun 2026 11:28:24 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@91b2eba1ff9c1c8341d0eaf6594dac4179405ef6 block: 1780398840
- current timestamp: 1781177218

## Description

Conduit Multisig 2 dropped one signer.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "arb1:0x65D1d44B8B2fE15d45A03708E0835C7E98a56007"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0xe227fd2a974ddf1bd4d86ea5192220d417964249

# Diff at Tue, 09 Jun 2026 12:43:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780398840
- current timestamp: 1780398840

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780398840 (main branch discovery), not current.

```diff
    EOA  (arb1:0x336dD5a1aB948058E4c699fD7732c2AA78C10d90) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x79F4b4f9103298460486EC644499Df9985E34170) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x7CD925c107dE5C06C100F2084bFA0422F21140f0) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0x936cCC684c091b20806fA3C6668F7F1fD2B3C772) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xa65100caA20c06Bd278D83C60475ec4F69b23dc1) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xbE119cCc44373B15517e921e9a7D54362250662D) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xD327b75C2CA829835b2B5EA9535827e9a06a480B) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xD6433a681832BD2020fc6d984Efb5f57fe9ac155) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xd76a3aCEd4115B017301C54C211EC36aA5E37e05) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x73adc77684ac8d9463802e7c71280051959f16b5

# Diff at Tue, 02 Jun 2026 11:15:24 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1779719746
- current timestamp: 1780398840

## Description

Conduit Multisig 2 rotated one signer (operator key `0x3840…fd5f` → `0xcdC9…4853`); same rotation propagated across Conduit Multisigs 1/2/3 on eth/arb1/base.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "arb1:0xcdC931935768c0562AfE989A366a3Dc4d52F4853"
      values.$members.8:
-        "arb1:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
    }
```

Generated with discovered.json: 0x92a740f3d38092c2f56b51bcf66e3192276399f7

# Diff at Mon, 25 May 2026 14:36:58 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6898129972dbc5b1b4f1389afaf9cb3fb7fd3380 block: 1777390996
- current timestamp: 1779719746

## Description

Picked up the new `ArbOS v51.1 wasmModuleRoot` label from the globalConfig type map. Config-only — chain's own wasmModuleRoot is unchanged.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390996 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x5e8da387a155a3cf23d3a245b5cc70a01ade27cf

# Diff at Fri, 15 May 2026 12:36:55 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1777390996
- current timestamp: 1777390996

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390996 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x77205826da8d9f9fc88c16ff5e5d19f15f0dc037b43c41a051418acf0a8bbc3a"
+        "0x130f30b3e9318970d22dad0a549e532b9a19290ebaaad3a0ce20352ff33cc104"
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
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      sourceHashes.1:
-        "0x38a98fd3246d8aa8d3efab5b6fe60b4369399691b395325bcea9f939a52fddc5"
+        "0xe3bfba89667a59af2f558ead22d7fe0c142232b464bdae0f9e4b03555c7699f2"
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

Generated with discovered.json: 0x6ce1790d69e96ebe9c3aac103ceb9fb23af5647c

# Diff at Fri, 08 May 2026 07:52:26 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777390996
- current timestamp: 1777390996

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390996 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x95e26ae3077f12aa3b383e87c553884e67eaf30c17ca083768d76822d0916cb8"
+        "0x77205826da8d9f9fc88c16ff5e5d19f15f0dc037b43c41a051418acf0a8bbc3a"
    }
```

```diff
    contract Superposition Multisig (arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x421aa98d340c2ad3e475ce29bb1e72660c213f0997591e567c0fd3d3ae2365a8"
+        "0xa8ec42edee4ac983b2d5fed2ee80ff160072927ebae439c96414a1b729fd6455"
    }
```

```diff
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0x6ce471861570d55dc6e9a09337d990c13efb0c7abb47f36a5de48a9a7086f6e8"
+        "0x6aedbb6059216584b86626e8ce4bc3f123bb7cdf3890b83063e1d3ef2b16be19"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x9da1c11f886667abb57a92659891b066372dde4fe1a3eebce72c722ecf872874"
+        "0xd6db03371959751fe7d2023d543e1842bb9200ff391a235ea6f7a6eba3b5ace6"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xfdda77bfcb4ee6e1d88939c755d6eda90f3250c8053b15b511ad9148cce8a787"
+        "0xd5ebe4d74cb7850108973c618f80d9f0c18624f45c9e8cfc3ffa07197ca1423d"
    }
```

```diff
    contract ERC20Gateway (arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x12b277cae4866b3d1f1772fcb7f861dc23247452179f0736c9dbe7012f6c14f6"
+        "0xbcc7c87f75509deb2df1f6e2f6388514c4bdb5807f953974c9687b19d36b2475"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      sourceHashes.1:
-        "0x6c09a44175196122c17b285af0789d13088361d0f4244fbe65f00f40d3036cb8"
+        "0x38a98fd3246d8aa8d3efab5b6fe60b4369399691b395325bcea9f939a52fddc5"
    }
```

```diff
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x549b7c350bf6e1da7e8aa5fda9440889a76d5611ed7c6e37411d364ee36f8d5b"
+        "0xb54274c3341eb7cf840d05f3da649b35db6e4f7cd4e76f3e4a8f2f6d171dcd66"
    }
```

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract GatewayRouter (arb1:0x9FE42A08751E8566A0918807bF2870594bf22806) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x61cc407871b0c56af41887c99354633d150e4586f0a6d237c6efd10966b17bd7"
+        "0x4600f997060ae2ef832240d3416d7837131270d347c85a9227f193804349f0d1"
    }
```

```diff
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xeb0b77a8bbbb65eabcb1e26f29f9eac4db26d0b5974e37d9cc57ffc03b7be0e1"
+        "0x5bd5c472d09dfca8febfe8da2a09b7c0a1a11653ed9a4908ce4719abc68caf2b"
    }
```

```diff
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0xb57f3e67e08492b235337cda4f3ea0117e3e043cceaf8e9a7a51b57611ba99de"
+        "0xd9d7945b3c909d8777cc1798e1b56051640a57595cc65064235a913104f4e9e9"
    }
```

```diff
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0xbce819ea96dfba398ca731b4457e9b9a01621df028c459eb74b15b6a687130b1"
+        "0x29acc2652c0eb213e1a10f1c211600303d26e856116587d65e6fb4d40f0e6bae"
    }
```

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      sourceHashes.0:
-        "0x951637f3a8787d8273dbd619921f256bd87a38b9d955e65c2e520772c2e0a642"
+        "0xc66527a2dd7fcfbb954018194b0db35218725aa1072451f6ec2470d103b4a0a2"
      sourceHashes.1:
-        "0x7b0429a0a98808dee6774a44d8d1ed15305ecc4b6fee4670db2d49f9caf65e51"
+        "0x865eda6aeccd46252ab6f23f58421b95f106676e38c62d4aaa768a6d5f2c26e9"
    }
```

Generated with discovered.json: 0xd11d8e6798afe2419e4563683c55512291488217

# Diff at Tue, 05 May 2026 10:23:11 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777390996
- current timestamp: 1777390996

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390996 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract Superposition Multisig (arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) {
    +++ description: None
      deployerAddress:
+        "arb1:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
    }
```

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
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
    contract ERC20Gateway (arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d) {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      deployerAddress:
+        "arb1:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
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
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      deployerAddress:
+        "arb1:0x5553a23a71Bc7985c8E58Ca08072D2Fa9D1D1F4c"
    }
```

```diff
    contract ProxyAdmin (arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) {
    +++ description: None
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract GatewayRouter (arb1:0x9FE42A08751E8566A0918807bF2870594bf22806) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract Outbox (arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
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
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "arb1:0xB23558BC6C234F5A51A95F142Fe66f4f9f4D621a"
    }
```

```diff
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      deployerAddress:
+        "arb1:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

Generated with discovered.json: 0x423a5e0741063327d905557adf73abd8bcb5bbb1

# Diff at Tue, 28 Apr 2026 15:45:48 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0695512a70f7175257fb7756eb2008702d3f0dc5 block: 1770824047
- current timestamp: 1777390996

## Description

Conduit Multisig 2 (`arb1:0x79C2abE3...`) — signer `0x381624F7` removed. Threshold unchanged at 4; total signers 12 → 11 (33% → 36%). Same shared multisig change observed on `ethereal`.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.1:
-        "arb1:0x381624F7912BddD83dc67c6C53Ef6FE61B87Cf07"
      values.multisigThreshold:
-        "4 of 12 (33%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0xe161e5243a656b82dae0ecf51fa179a95b302131

# Diff at Wed, 11 Feb 2026 15:35:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@2e859859d90363aa5bf619da50a94cddbc1e3894 block: 1769514673
- current timestamp: 1770824047

## Description

Upgrade to BoLD dispute protocol and ArbOS v51 "Dia" (nitro-contracts v3.1.0+).

RollupProxy replaced with a new BoLD-enabled contract (`isPostBoLD: true`). Assertion-based state management replaces the old node-based system. Validators stake 0.1 ETH (WETH), validator whitelist remains enabled.

ChallengeManager replaced with EdgeChallengeManager implementing the BoLD multi-level bisection protocol: block-level edges (height 67M), 1 big-step level (height 524K), small-step edges (height 8.4M), with 0.1 ETH stake for big-step and small-step edges.

All core contracts upgraded: Bridge, Inbox, Outbox, RollupEventInbox, SequencerInbox. SequencerInbox gains delay buffer support (`isDelayBufferable: true`, currently set to max/disabled) and `feeTokenPricer` field. `delayBlocks` increased from 5760 to 7200.

All four OneStepProvers and OneStepProofEntry replaced with new versions. ValidatorUtils removed (no longer needed in BoLD).

ArbOS updated to v51 "Dia" (wasmModuleRoot `0x8a7513bf...`), adding Ethereum Fusaka support (secp256r1, BLS12-381, CLZ opcode), improved gas pricing, and native token mint/burn support.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProverHostIo (arb1:0x0446E34D1cC4eBA5F336627BaAe82332c8607043)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract ValidatorUtils (arb1:0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a)
    +++ description: This contract implements view only utilities for validators.
```

```diff
    contract Superposition Multisig (arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"fastconfirm","from":"arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer"},{"permission":"validate","from":"arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","role":".validators"}]
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (arb1:0x23264394923E4aEB990234180c37Bf757667C6f7)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract Inbox (arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
+        "0x421aa98d340c2ad3e475ce29bb1e72660c213f0997591e567c0fd3d3ae2365a8"
      values.$implementation:
-        "arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
+        "arb1:0xDD262dfDf2FCe29696f54eC5bB82C6994Ec2F639"
      values.$pastUpgrades.2:
+        ["2026-02-09T10:02:37.000Z","0x751323d2760fa1c2226a1dcb621436fc55e1dcd4966ec8aa6845111e72b76db0",["arb1:0xDD262dfDf2FCe29696f54eC5bB82C6994Ec2F639"]]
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
    contract RollupEventInbox (arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$implementation:
-        "arb1:0x5596878012fD140Bc2Cdadb07E1543E51279C3E3"
+        "arb1:0xf4d69939895E5f1d1ddCa96E5f93A878c80368c3"
      values.$pastUpgrades.1:
+        ["2026-02-09T10:02:37.000Z","0x751323d2760fa1c2226a1dcb621436fc55e1dcd4966ec8aa6845111e72b76db0",["arb1:0xf4d69939895E5f1d1ddCa96E5f93A878c80368c3"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
      implementationNames.arb1:0x5596878012fD140Bc2Cdadb07E1543E51279C3E3:
-        "RollupEventInbox"
      implementationNames.arb1:0xf4d69939895E5f1d1ddCa96E5f93A878c80368c3:
+        "RollupEventInbox"
    }
```

```diff
-   Status: DELETED
    contract RollupProxy (arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (arb1:0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract UpgradeExecutor (arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      directlyReceivedPermissions.1.from:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
      directlyReceivedPermissions.2.from:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMath (arb1:0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract ChallengeManager (arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.0.from:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
      receivedPermissions.3:
-        {"permission":"upgrade","from":"arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","role":"admin","via":[{"address":"arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"}]}
      receivedPermissions.6.from:
-        "arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d"
      receivedPermissions.10:
+        {"permission":"upgrade","from":"arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075","role":"admin","via":[{"address":"arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"}]}
    }
```

```diff
    contract ProxyAdmin (arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) {
    +++ description: None
      directlyReceivedPermissions.4.from:
-        "arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d"
    }
```

```diff
-   Status: DELETED
    contract OneStepProver0 (arb1:0x91F12800C6b5b4e7d88fE785558213F8EF3F4586)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract Outbox (arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$implementation:
-        "arb1:0x643c72c3d141409B253B65C443beAD40a5b44702"
+        "arb1:0x4ca08847418DE7860a6da0De2e5536F1Cd78458A"
      values.$pastUpgrades.1:
+        ["2026-02-09T10:02:37.000Z","0x751323d2760fa1c2226a1dcb621436fc55e1dcd4966ec8aa6845111e72b76db0",["arb1:0x4ca08847418DE7860a6da0De2e5536F1Cd78458A"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
      implementationNames.arb1:0x643c72c3d141409B253B65C443beAD40a5b44702:
-        "Outbox"
      implementationNames.arb1:0x4ca08847418DE7860a6da0De2e5536F1Cd78458A:
+        "Outbox"
    }
```

```diff
    EOA  (arb1:0xd76a3aCEd4115B017301C54C211EC36aA5E37e05) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"fastconfirm","from":"arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer","via":[{"address":"arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]}
      receivedPermissions.1:
-        {"permission":"validate","from":"arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","role":".validators","via":[{"address":"arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]}
      receivedPermissions.2.role:
-        ".validators"
+        ".getValidators"
      receivedPermissions.2.from:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
    }
```

```diff
    contract SequencerInbox (arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
+        "0xb57f3e67e08492b235337cda4f3ea0117e3e043cceaf8e9a7a51b57611ba99de"
      values.$implementation:
-        "arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
+        "arb1:0xfEB2537afD8519d16d0CcEa741A70f97f3D4288B"
      values.$pastUpgrades.2:
+        ["2026-02-09T10:02:37.000Z","0x751323d2760fa1c2226a1dcb621436fc55e1dcd4966ec8aa6845111e72b76db0",["arb1:0xfEB2537afD8519d16d0CcEa741A70f97f3D4288B"]]
      values.$upgradeCount:
-        2
+        3
      values.maxTimeVariation.delayBlocks:
-        5760
+        7200
      values.rollup:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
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
    contract Bridge (arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x55f3048e868b865115b52aeb3d84b856d34786d8c32f79ae01314c2d0ea8b6aa"
+        "0xbce819ea96dfba398ca731b4457e9b9a01621df028c459eb74b15b6a687130b1"
      values.$implementation:
-        "arb1:0xe3Ba68E1c99314464768b60915c03aE446210df1"
+        "arb1:0x81F6f682cA9bB29D759ce12d7067E1c6EF533096"
      values.$pastUpgrades.1:
+        ["2026-02-09T10:02:37.000Z","0x751323d2760fa1c2226a1dcb621436fc55e1dcd4966ec8aa6845111e72b76db0",["arb1:0x81F6f682cA9bB29D759ce12d7067E1c6EF533096"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075"
      implementationNames.arb1:0xe3Ba68E1c99314464768b60915c03aE446210df1:
-        "Bridge"
      implementationNames.arb1:0x81F6f682cA9bB29D759ce12d7067E1c6EF533096:
+        "Bridge"
    }
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EdgeChallengeManager (arb1:0x6aD424c3eBB11502FC72876106D9b3a562A64e7d)
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract RollupProxy (arb1:0xf3C4a84a948658D012C915Ad4bb4b501F6C3c075)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
```

## Source code changes

```diff
.../{.flat@1769514673 => .flat}/Bridge/Bridge.sol  |  283 +-
 .../ChallengeManager.sol => /dev/null              |  994 -----
 .../EdgeChallengeManager/EdgeChallengeManager.sol  | 3193 +++++++++++++
 .../TransparentUpgradeableProxy.p.sol              |   18 +-
 .../{.flat@1769514673 => .flat}/Inbox/Inbox.sol    |  581 +--
 .../OneStepProofEntry.sol                          |  656 +--
 .../{.flat@1769514673 => .flat}/OneStepProver0.sol |  502 ++-
 .../OneStepProverHostIo.sol                        |  643 +--
 .../OneStepProverMath.sol                          |  101 +-
 .../OneStepProverMemory.sol                        |  421 +-
 .../{.flat@1769514673 => .flat}/Outbox/Outbox.sol  |  100 +-
 .../RollupEventInbox/RollupEventInbox.sol          |   52 +-
 .../RollupProxy/RollupAdminLogic.1.sol             | 2809 ++++++------
 .../RollupProxy/RollupProxy.p.sol                  |   91 +-
 .../RollupProxy/RollupUserLogic.2.sol              | 4700 ++++++++++----------
 .../SequencerInbox/SequencerInbox.sol              | 1030 +++--
 .../ValidatorUtils.sol => /dev/null                |  323 --
 17 files changed, 9477 insertions(+), 7020 deletions(-)
```

Generated with discovered.json: 0xe3ae1d6bf40485194d1a278fdccb3775f630af5d

# Diff at Tue, 27 Jan 2026 11:53:55 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@01c924f177b66fde012756076e94adb03520b757 block: 1768984920
- current timestamp: 1769514673

## Description

New member added to Conduit Multisig 2, increasing from 4 of 11 to 4 of 12 threshold.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.0:
+        "arb1:0xA9FCCc53F1c9095DA867Bd648683F8bdCcc78d09"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 12 (33%)"
    }
```

Generated with discovered.json: 0xd4d71babf6d3a2dc5b59df934279b677785a2cf0

# Diff at Wed, 21 Jan 2026 08:43:07 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@a72aa7d50f1dddc0c7a6eae7f60679fc94e4eabf block: 1768566204
- current timestamp: 1768984920

## Description

New member conduit msig2.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.0:
+        "arb1:0x381624F7912BddD83dc67c6C53Ef6FE61B87Cf07"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x852a51213f9ef1e34bc3fa7b3913a3d08ff988df

# Diff at Fri, 16 Jan 2026 12:24:44 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5858fbf220b5dda1ab2a19f029fdd9eb700ca7fa block: 1768216345
- current timestamp: 1768566204

## Description

Conduit Multisig 2 added a new signer, increasing members from 9 to 10 (threshold remains 4).

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.0:
+        "arb1:0x6BB4249858Ee19b6ABC071AD26bEe690baa783A6"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x44829ee9c392d88cfee5a6809537dfd2a21ab668

# Diff at Mon, 12 Jan 2026 11:22:33 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c2812ac033718c9db96c3996581a53eda6b78cb0 block: 1765379730
- current timestamp: 1768216345

## Description

Conduit Multisig 2 member removed (10 → 9 members).

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.5:
-        "arb1:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0xd3450add6479ca477928df82b6da795f57ba5522

# Diff at Mon, 05 Jan 2026 17:45:30 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1765379730
- current timestamp: 1765379730

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765379730 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xd8706021cb41e0b5e88d8b83db0d73468fba9fe9

# Diff at Wed, 10 Dec 2025 15:16:55 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@87479478fee0d2fb1eb3c2a36f88a2ceeb4087df block: 1759481287
- current timestamp: 1765379730

## Description

Conduit multisig added member.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.0:
+        "arb1:0x2103c69696CB2D3779f5445393808239034E911c"
      values.$members.0:
-        "arb1:0xFe0ab87ebE03DD0bF52DaF34Dfda6639c335e2d4"
+        "arb1:0x65D1d44B8B2fE15d45A03708E0835C7E98a56007"
      values.$members.3:
-        "arb1:0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
    }
```

Generated with discovered.json: 0x6a55101c8739110a45468ee24c22701e15aeefce

# Diff at Fri, 03 Oct 2025 08:49:22 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1758210408
- current timestamp: 1759481287

## Description

Member removed from multisig.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.2:
-        "arb1:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0xad41214dc9df2622e2ec081ad4c071d2473f6a15

# Diff at Fri, 26 Sep 2025 14:14:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1758210408
- current timestamp: 1758210408

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758210408 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x2eebeddc1397b09201b8c6542d2e13c92977479a

# Diff at Thu, 18 Sep 2025 15:48:05 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@0bdfa87489b47d7662c688d0c187b81dffc81e27 block: 1756452867
- current timestamp: 1758210408

## Description

Update to ArbOS v40.

## Watched changes

```diff
    contract RollupProxy (arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v32 wasmModuleRoot"
+        "ArbOS v40 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
+        "0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a"
    }
```

Generated with discovered.json: 0x1708c0bedb12e7755a4d82f12471a05f0e2afa4c

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x269102a8633bb605e137e8a021ea57052f8f268b

# Diff at Fri, 29 Aug 2025 07:38:22 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e68cba094085f7ab7e642304a942701f260f19fb block: 1755013885
- current timestamp: 1756452867

## Description

Conduit msig changes.

## Watched changes

```diff
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.2:
-        "arb1:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.multisigThreshold:
-        "4 of 12 (33%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x64d2e593f74d03897a96cd56d99326db20eb2ddb

# Diff at Tue, 12 Aug 2025 15:53:27 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1752237564
- current timestamp: 1755013885

## Description

Conduit Multisig signer added.

## Watched changes

```diff
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.0:
+        "arb1:0xFe0ab87ebE03DD0bF52DaF34Dfda6639c335e2d4"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 12 (33%)"
    }
```

Generated with discovered.json: 0x99aac94f7aa4e0a9c3fd5e96394047258d2e99c1

# Diff at Mon, 14 Jul 2025 12:44:22 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 356574051
- current block number: 356574051

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 356574051 (main branch discovery), not current.

```diff
    EOA  (0x026919DbCFab70a2A45775088C933331A7B25Ac6) {
    +++ description: None
      address:
-        "0x026919DbCFab70a2A45775088C933331A7B25Ac6"
+        "arb1:0x026919DbCFab70a2A45775088C933331A7B25Ac6"
    }
```

```diff
    contract OneStepProverHostIo (0x0446E34D1cC4eBA5F336627BaAe82332c8607043) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x0446E34D1cC4eBA5F336627BaAe82332c8607043"
+        "arb1:0x0446E34D1cC4eBA5F336627BaAe82332c8607043"
      implementationNames.0x0446E34D1cC4eBA5F336627BaAe82332c8607043:
-        "OneStepProverHostIo"
      implementationNames.arb1:0x0446E34D1cC4eBA5F336627BaAe82332c8607043:
+        "OneStepProverHostIo"
    }
```

```diff
    EOA  (0x053970A9AA9638F54370764E6E9c7B2f5854Ef21) {
    +++ description: None
      address:
-        "0x053970A9AA9638F54370764E6E9c7B2f5854Ef21"
+        "arb1:0x053970A9AA9638F54370764E6E9c7B2f5854Ef21"
    }
```

```diff
    contract ValidatorUtils (0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a"
+        "arb1:0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a"
      implementationNames.0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a:
-        "ValidatorUtils"
      implementationNames.arb1:0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a:
+        "ValidatorUtils"
    }
```

```diff
    EOA  (0x0C79a90C94E1C1091D7D3a188730105be00798f9) {
    +++ description: None
      address:
-        "0x0C79a90C94E1C1091D7D3a188730105be00798f9"
+        "arb1:0x0C79a90C94E1C1091D7D3a188730105be00798f9"
    }
```

```diff
    EOA  (0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E) {
    +++ description: None
      address:
-        "0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E"
+        "arb1:0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E"
    }
```

```diff
    contract Superposition Multisig (0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) {
    +++ description: None
      address:
-        "0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
+        "arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "arb1:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
+        "arb1:0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
      implementationNames.0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43:
+        "GnosisSafeProxy"
      implementationNames.arb1:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    contract OneStepProofEntry (0x23264394923E4aEB990234180c37Bf757667C6f7) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x23264394923E4aEB990234180c37Bf757667C6f7"
+        "arb1:0x23264394923E4aEB990234180c37Bf757667C6f7"
      values.prover0:
-        "0x91F12800C6b5b4e7d88fE785558213F8EF3F4586"
+        "arb1:0x91F12800C6b5b4e7d88fE785558213F8EF3F4586"
      values.proverHostIo:
-        "0x0446E34D1cC4eBA5F336627BaAe82332c8607043"
+        "arb1:0x0446E34D1cC4eBA5F336627BaAe82332c8607043"
      values.proverMath:
-        "0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5"
+        "arb1:0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5"
      values.proverMem:
-        "0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351"
+        "arb1:0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351"
      implementationNames.0x23264394923E4aEB990234180c37Bf757667C6f7:
-        "OneStepProofEntry"
      implementationNames.arb1:0x23264394923E4aEB990234180c37Bf757667C6f7:
+        "OneStepProofEntry"
    }
```

```diff
    contract Inbox (0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
+        "arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
      values.$pastUpgrades.0.2.0:
-        "0xD2ed924DC094abBE7ea47D872C2a8625A803c2c8"
+        "arb1:0xD2ed924DC094abBE7ea47D872C2a8625A803c2c8"
      values.$pastUpgrades.1.2.0:
-        "0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
+        "arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
      values.bridge:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.getProxyAdmin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.sequencerInbox:
-        "0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      implementationNames.0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447:
-        "Inbox"
      implementationNames.arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447:
+        "Inbox"
    }
```

```diff
    contract RollupEventInbox (0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x5596878012fD140Bc2Cdadb07E1543E51279C3E3"
+        "arb1:0x5596878012fD140Bc2Cdadb07E1543E51279C3E3"
      values.$pastUpgrades.0.2.0:
-        "0x5596878012fD140Bc2Cdadb07E1543E51279C3E3"
+        "arb1:0x5596878012fD140Bc2Cdadb07E1543E51279C3E3"
      values.bridge:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.rollup:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      implementationNames.0x31F535A566FE1Ef994858cf4D97b1207fC7388A8:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5596878012fD140Bc2Cdadb07E1543E51279C3E3:
-        "RollupEventInbox"
      implementationNames.arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x5596878012fD140Bc2Cdadb07E1543E51279C3E3:
+        "RollupEventInbox"
    }
```

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      values.$admin:
-        "0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      values.$implementation.0:
-        "0x87A5B85A1C26512898AeB01038F0e64539C6761F"
+        "arb1:0x87A5B85A1C26512898AeB01038F0e64539C6761F"
      values.$implementation.1:
-        "0x4916F2075d54e03855959B09B41aD442B2966d20"
+        "arb1:0x4916F2075d54e03855959B09B41aD442B2966d20"
      values.$pastUpgrades.0.2.0:
-        "0x87A5B85A1C26512898AeB01038F0e64539C6761F"
+        "arb1:0x87A5B85A1C26512898AeB01038F0e64539C6761F"
      values.$pastUpgrades.0.2.1:
-        "0x4916F2075d54e03855959B09B41aD442B2966d20"
+        "arb1:0x4916F2075d54e03855959B09B41aD442B2966d20"
      values.anyTrustFastConfirmer:
-        "0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
+        "arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
      values.bridge:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.challengeManager:
-        "0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
      values.inbox:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      values.loserStakeEscrow:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.outbox:
-        "0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+        "arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
      values.owner:
-        "0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      values.rollupEventInbox:
-        "0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
      values.sequencerInbox:
-        "0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0x026919DbCFab70a2A45775088C933331A7B25Ac6"
+        "arb1:0x026919DbCFab70a2A45775088C933331A7B25Ac6"
      values.validators.1:
-        "0x053970A9AA9638F54370764E6E9c7B2f5854Ef21"
+        "arb1:0x053970A9AA9638F54370764E6E9c7B2f5854Ef21"
      values.validators.2:
-        "0x0C79a90C94E1C1091D7D3a188730105be00798f9"
+        "arb1:0x0C79a90C94E1C1091D7D3a188730105be00798f9"
      values.validators.3:
-        "0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E"
+        "arb1:0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E"
      values.validators.4:
-        "0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
+        "arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
      values.validators.5:
-        "0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB"
+        "arb1:0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB"
      values.validators.6:
-        "0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7"
+        "arb1:0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7"
      values.validators.7:
-        "0x83433d51B327392aA694455231D2db092eE2A5Db"
+        "arb1:0x83433d51B327392aA694455231D2db092eE2A5Db"
      values.validators.8:
-        "0xB180d28c01D3248C3fa88d67154a5070e5039135"
+        "arb1:0xB180d28c01D3248C3fa88d67154a5070e5039135"
      values.validators.9:
-        "0xC929c820dC03C2a22e44F440721Af3c835e071fc"
+        "arb1:0xC929c820dC03C2a22e44F440721Af3c835e071fc"
      values.validators.10:
-        "0xD47FB043557CB2289B31d813dd4BC1223C91f872"
+        "arb1:0xD47FB043557CB2289B31d813dd4BC1223C91f872"
      values.validators.11:
-        "0xEBe1766201dd69A09a2953B08081829E90f4a8d3"
+        "arb1:0xEBe1766201dd69A09a2953B08081829E90f4a8d3"
      values.validators.12:
-        "0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
+        "arb1:0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
      values.validators.13:
-        "0xe7685c09633B47Fe123ff47ebeA903C3763924a2"
+        "arb1:0xe7685c09633B47Fe123ff47ebeA903C3763924a2"
      values.validators.14:
-        "0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822"
+        "arb1:0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822"
      values.validatorUtils:
-        "0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a"
+        "arb1:0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a"
      values.validatorWalletCreator:
-        "0x27a722f5Ba1E7119a48A990eE5C262413249eB2B"
+        "arb1:0x27a722f5Ba1E7119a48A990eE5C262413249eB2B"
      implementationNames.0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4:
-        "RollupProxy"
      implementationNames.0x87A5B85A1C26512898AeB01038F0e64539C6761F:
-        "RollupAdminLogic"
      implementationNames.0x4916F2075d54e03855959B09B41aD442B2966d20:
-        "RollupUserLogic"
      implementationNames.arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4:
+        "RollupProxy"
      implementationNames.arb1:0x87A5B85A1C26512898AeB01038F0e64539C6761F:
+        "RollupAdminLogic"
      implementationNames.arb1:0x4916F2075d54e03855959B09B41aD442B2966d20:
+        "RollupUserLogic"
    }
```

```diff
    EOA  (0x336dD5a1aB948058E4c699fD7732c2AA78C10d90) {
    +++ description: None
      address:
-        "0x336dD5a1aB948058E4c699fD7732c2AA78C10d90"
+        "arb1:0x336dD5a1aB948058E4c699fD7732c2AA78C10d90"
    }
```

```diff
    EOA  (0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f) {
    +++ description: None
      address:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "arb1:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
    }
```

```diff
    contract OneStepProverMemory (0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351"
+        "arb1:0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351"
      implementationNames.0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351:
-        "OneStepProverMemory"
      implementationNames.arb1:0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351:
+        "OneStepProverMemory"
    }
```

```diff
    contract UpgradeExecutor (0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0xb6298031A9536600EBB8B59f3DD24b0e33d86008"
+        "arb1:0xb6298031A9536600EBB8B59f3DD24b0e33d86008"
      values.$pastUpgrades.0.2.0:
-        "0xb6298031A9536600EBB8B59f3DD24b0e33d86008"
+        "arb1:0xb6298031A9536600EBB8B59f3DD24b0e33d86008"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
+        "arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
      values.executors.0:
-        "0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
+        "arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
      implementationNames.0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8:
-        "TransparentUpgradeableProxy"
      implementationNames.0xb6298031A9536600EBB8B59f3DD24b0e33d86008:
-        "UpgradeExecutor"
      implementationNames.arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xb6298031A9536600EBB8B59f3DD24b0e33d86008:
+        "UpgradeExecutor"
    }
```

```diff
    contract OneStepProverMath (0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5"
+        "arb1:0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5"
      implementationNames.0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5:
-        "OneStepProverMath"
      implementationNames.arb1:0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5:
+        "OneStepProverMath"
    }
```

```diff
    EOA  (0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe) {
    +++ description: None
      address:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "arb1:0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
    }
```

```diff
    EOA  (0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5) {
    +++ description: None
      address:
-        "0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5"
+        "arb1:0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5"
    }
```

```diff
    EOA  (0x50930d652266EF4127FA3A1906B7Cb9951076628) {
    +++ description: None
      address:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "arb1:0x50930d652266EF4127FA3A1906B7Cb9951076628"
    }
```

```diff
    EOA  (0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885) {
    +++ description: None
      address:
-        "0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885"
+        "arb1:0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885"
    }
```

```diff
    EOA  (0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31) {
    +++ description: None
      address:
-        "0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31"
+        "arb1:0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31"
    }
```

```diff
    EOA  (0x5494dB62F5F799F49e05a0F5B7925D699fa32c6f) {
    +++ description: None
      address:
-        "0x5494dB62F5F799F49e05a0F5B7925D699fa32c6f"
+        "arb1:0x5494dB62F5F799F49e05a0F5B7925D699fa32c6f"
    }
```

```diff
    EOA  (0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a) {
    +++ description: None
      address:
-        "0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a"
+        "arb1:0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a"
    }
```

```diff
    contract ERC20Gateway (0x62bEd4b862254789825Cd6F2352aa2b76B16145e) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
+        "arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
+        "arb1:0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
      values.$pastUpgrades.0.2.0:
-        "0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
+        "arb1:0x1d720642e63cB0f50be637e16E0f78B2D1b93f16"
      values.counterpartGateway:
-        "0x705818fEbefB70Ff0997438E472C7B565eF8c6B1"
+        "arb1:0x705818fEbefB70Ff0997438E472C7B565eF8c6B1"
      values.inbox:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      values.l2BeaconProxyFactory:
-        "0x7F2b69D356D0Cd03e32015E0E48F8085a864E143"
+        "arb1:0x7F2b69D356D0Cd03e32015E0E48F8085a864E143"
      values.router:
-        "0x9FE42A08751E8566A0918807bF2870594bf22806"
+        "arb1:0x9FE42A08751E8566A0918807bF2870594bf22806"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x62bEd4b862254789825Cd6F2352aa2b76B16145e:
-        "TransparentUpgradeableProxy"
      implementationNames.0x1d720642e63cB0f50be637e16E0f78B2D1b93f16:
-        "L1ERC20Gateway"
      implementationNames.arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x1d720642e63cB0f50be637e16E0f78B2D1b93f16:
+        "L1ERC20Gateway"
    }
```

```diff
    contract ChallengeManager (0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x2A8ccC4829c0323b470357cffDaD492C789f9315"
+        "arb1:0x2A8ccC4829c0323b470357cffDaD492C789f9315"
      values.$pastUpgrades.0.2.0:
-        "0x2A8ccC4829c0323b470357cffDaD492C789f9315"
+        "arb1:0x2A8ccC4829c0323b470357cffDaD492C789f9315"
      values.bridge:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.osp:
-        "0x23264394923E4aEB990234180c37Bf757667C6f7"
+        "arb1:0x23264394923E4aEB990234180c37Bf757667C6f7"
      values.resultReceiver:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      values.sequencerInbox:
-        "0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      implementationNames.0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d:
-        "TransparentUpgradeableProxy"
      implementationNames.0x2A8ccC4829c0323b470357cffDaD492C789f9315:
-        "ChallengeManager"
      implementationNames.arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x2A8ccC4829c0323b470357cffDaD492C789f9315:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB) {
    +++ description: None
      address:
-        "0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB"
+        "arb1:0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB"
    }
```

```diff
    EOA  (0x705818fEbefB70Ff0997438E472C7B565eF8c6B1) {
    +++ description: None
      address:
-        "0x705818fEbefB70Ff0997438E472C7B565eF8c6B1"
+        "arb1:0x705818fEbefB70Ff0997438E472C7B565eF8c6B1"
    }
```

```diff
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      address:
-        "0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
+        "arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "arb1:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
      values.$members.1:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "arb1:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.$members.2:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "arb1:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.$members.3:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "arb1:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.4:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "arb1:0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
      values.$members.5:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "arb1:0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.6:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "arb1:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.7:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "arb1:0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.8:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "arb1:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.9:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "arb1:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.10:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "arb1:0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      implementationNames.0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56:
+        "GnosisSafeProxy"
      implementationNames.arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x79F4b4f9103298460486EC644499Df9985E34170) {
    +++ description: None
      address:
-        "0x79F4b4f9103298460486EC644499Df9985E34170"
+        "arb1:0x79F4b4f9103298460486EC644499Df9985E34170"
    }
```

```diff
    EOA  (0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7) {
    +++ description: None
      address:
-        "0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7"
+        "arb1:0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7"
    }
```

```diff
    EOA  (0x7CD925c107dE5C06C100F2084bFA0422F21140f0) {
    +++ description: None
      address:
-        "0x7CD925c107dE5C06C100F2084bFA0422F21140f0"
+        "arb1:0x7CD925c107dE5C06C100F2084bFA0422F21140f0"
    }
```

```diff
    EOA  (0x7F2b69D356D0Cd03e32015E0E48F8085a864E143) {
    +++ description: None
      address:
-        "0x7F2b69D356D0Cd03e32015E0E48F8085a864E143"
+        "arb1:0x7F2b69D356D0Cd03e32015E0E48F8085a864E143"
    }
```

```diff
    EOA  (0x81175155D85377C337d92f1FA52Da166C3A4E7Ac) {
    +++ description: None
      address:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "arb1:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    EOA  (0x83433d51B327392aA694455231D2db092eE2A5Db) {
    +++ description: None
      address:
-        "0x83433d51B327392aA694455231D2db092eE2A5Db"
+        "arb1:0x83433d51B327392aA694455231D2db092eE2A5Db"
    }
```

```diff
    contract ProxyAdmin (0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) {
    +++ description: None
      address:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.owner:
-        "0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      implementationNames.0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E:
-        "ProxyAdmin"
      implementationNames.arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x860e06Fe384D1A3340111e7D142E02642178c053) {
    +++ description: None
      address:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "arb1:0x860e06Fe384D1A3340111e7D142E02642178c053"
    }
```

```diff
    contract OneStepProver0 (0x91F12800C6b5b4e7d88fE785558213F8EF3F4586) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x91F12800C6b5b4e7d88fE785558213F8EF3F4586"
+        "arb1:0x91F12800C6b5b4e7d88fE785558213F8EF3F4586"
      implementationNames.0x91F12800C6b5b4e7d88fE785558213F8EF3F4586:
-        "OneStepProver0"
      implementationNames.arb1:0x91F12800C6b5b4e7d88fE785558213F8EF3F4586:
+        "OneStepProver0"
    }
```

```diff
    EOA  (0x936cCC684c091b20806fA3C6668F7F1fD2B3C772) {
    +++ description: None
      address:
-        "0x936cCC684c091b20806fA3C6668F7F1fD2B3C772"
+        "arb1:0x936cCC684c091b20806fA3C6668F7F1fD2B3C772"
    }
```

```diff
    contract GatewayRouter (0x9FE42A08751E8566A0918807bF2870594bf22806) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0x9FE42A08751E8566A0918807bF2870594bf22806"
+        "arb1:0x9FE42A08751E8566A0918807bF2870594bf22806"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x9c84a387930853D963892D299153B0d5840dc1F5"
+        "arb1:0x9c84a387930853D963892D299153B0d5840dc1F5"
      values.$pastUpgrades.0.2.0:
-        "0x9c84a387930853D963892D299153B0d5840dc1F5"
+        "arb1:0x9c84a387930853D963892D299153B0d5840dc1F5"
      values.counterpartGateway:
-        "0x5494dB62F5F799F49e05a0F5B7925D699fa32c6f"
+        "arb1:0x5494dB62F5F799F49e05a0F5B7925D699fa32c6f"
      values.defaultGateway:
-        "0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
+        "arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
      values.inbox:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      values.owner:
-        "0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x9FE42A08751E8566A0918807bF2870594bf22806:
-        "TransparentUpgradeableProxy"
      implementationNames.0x9c84a387930853D963892D299153B0d5840dc1F5:
-        "L1GatewayRouter"
      implementationNames.arb1:0x9FE42A08751E8566A0918807bF2870594bf22806:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x9c84a387930853D963892D299153B0d5840dc1F5:
+        "L1GatewayRouter"
    }
```

```diff
    EOA  (0xA0737fea60F0601A192E3d2c98865A883ab0bda2) {
    +++ description: None
      address:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "arb1:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
    }
```

```diff
    EOA  (0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038) {
    +++ description: None
      address:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "arb1:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
    }
```

```diff
    EOA  (0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4) {
    +++ description: None
      address:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "arb1:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
    }
```

```diff
    contract Outbox (0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+        "arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x643c72c3d141409B253B65C443beAD40a5b44702"
+        "arb1:0x643c72c3d141409B253B65C443beAD40a5b44702"
      values.$pastUpgrades.0.2.0:
-        "0x643c72c3d141409B253B65C443beAD40a5b44702"
+        "arb1:0x643c72c3d141409B253B65C443beAD40a5b44702"
      values.bridge:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      implementationNames.0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798:
-        "TransparentUpgradeableProxy"
      implementationNames.0x643c72c3d141409B253B65C443beAD40a5b44702:
-        "Outbox"
      implementationNames.arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x643c72c3d141409B253B65C443beAD40a5b44702:
+        "Outbox"
    }
```

```diff
    EOA  (0xa65100caA20c06Bd278D83C60475ec4F69b23dc1) {
    +++ description: None
      address:
-        "0xa65100caA20c06Bd278D83C60475ec4F69b23dc1"
+        "arb1:0xa65100caA20c06Bd278D83C60475ec4F69b23dc1"
    }
```

```diff
    EOA  (0xB180d28c01D3248C3fa88d67154a5070e5039135) {
    +++ description: None
      address:
-        "0xB180d28c01D3248C3fa88d67154a5070e5039135"
+        "arb1:0xB180d28c01D3248C3fa88d67154a5070e5039135"
    }
```

```diff
    EOA  (0xbE119cCc44373B15517e921e9a7D54362250662D) {
    +++ description: None
      address:
-        "0xbE119cCc44373B15517e921e9a7D54362250662D"
+        "arb1:0xbE119cCc44373B15517e921e9a7D54362250662D"
    }
```

```diff
    EOA  (0xC929c820dC03C2a22e44F440721Af3c835e071fc) {
    +++ description: None
      address:
-        "0xC929c820dC03C2a22e44F440721Af3c835e071fc"
+        "arb1:0xC929c820dC03C2a22e44F440721Af3c835e071fc"
    }
```

```diff
    EOA  (0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F) {
    +++ description: None
      address:
-        "0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F"
+        "arb1:0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F"
    }
```

```diff
    EOA  (0xD327b75C2CA829835b2B5EA9535827e9a06a480B) {
    +++ description: None
      address:
-        "0xD327b75C2CA829835b2B5EA9535827e9a06a480B"
+        "arb1:0xD327b75C2CA829835b2B5EA9535827e9a06a480B"
    }
```

```diff
    EOA  (0xD47FB043557CB2289B31d813dd4BC1223C91f872) {
    +++ description: None
      address:
-        "0xD47FB043557CB2289B31d813dd4BC1223C91f872"
+        "arb1:0xD47FB043557CB2289B31d813dd4BC1223C91f872"
    }
```

```diff
    EOA  (0xD6433a681832BD2020fc6d984Efb5f57fe9ac155) {
    +++ description: None
      address:
-        "0xD6433a681832BD2020fc6d984Efb5f57fe9ac155"
+        "arb1:0xD6433a681832BD2020fc6d984Efb5f57fe9ac155"
    }
```

```diff
    EOA  (0xd76a3aCEd4115B017301C54C211EC36aA5E37e05) {
    +++ description: None
      address:
-        "0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
+        "arb1:0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
    }
```

```diff
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
+        "arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
      values.$pastUpgrades.0.2.0:
-        "0xb4b1389DaC96eA8681D7e8aC479F3a9E7eD14766"
+        "arb1:0xb4b1389DaC96eA8681D7e8aC479F3a9E7eD14766"
      values.$pastUpgrades.1.2.0:
-        "0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
+        "arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.batchPosters.0:
-        "0x336dD5a1aB948058E4c699fD7732c2AA78C10d90"
+        "arb1:0x336dD5a1aB948058E4c699fD7732c2AA78C10d90"
      values.batchPosters.1:
-        "0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5"
+        "arb1:0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5"
      values.batchPosters.2:
-        "0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885"
+        "arb1:0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885"
      values.batchPosters.3:
-        "0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31"
+        "arb1:0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31"
      values.batchPosters.4:
-        "0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a"
+        "arb1:0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a"
      values.batchPosters.5:
-        "0x79F4b4f9103298460486EC644499Df9985E34170"
+        "arb1:0x79F4b4f9103298460486EC644499Df9985E34170"
      values.batchPosters.6:
-        "0x7CD925c107dE5C06C100F2084bFA0422F21140f0"
+        "arb1:0x7CD925c107dE5C06C100F2084bFA0422F21140f0"
      values.batchPosters.7:
-        "0x936cCC684c091b20806fA3C6668F7F1fD2B3C772"
+        "arb1:0x936cCC684c091b20806fA3C6668F7F1fD2B3C772"
      values.batchPosters.8:
-        "0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F"
+        "arb1:0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F"
      values.batchPosters.9:
-        "0xD327b75C2CA829835b2B5EA9535827e9a06a480B"
+        "arb1:0xD327b75C2CA829835b2B5EA9535827e9a06a480B"
      values.batchPosters.10:
-        "0xD6433a681832BD2020fc6d984Efb5f57fe9ac155"
+        "arb1:0xD6433a681832BD2020fc6d984Efb5f57fe9ac155"
      values.batchPosters.11:
-        "0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc"
+        "arb1:0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc"
      values.batchPosters.12:
-        "0xa65100caA20c06Bd278D83C60475ec4F69b23dc1"
+        "arb1:0xa65100caA20c06Bd278D83C60475ec4F69b23dc1"
      values.batchPosters.13:
-        "0xbE119cCc44373B15517e921e9a7D54362250662D"
+        "arb1:0xbE119cCc44373B15517e921e9a7D54362250662D"
      values.bridge:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.reader4844:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      implementationNames.0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0:
-        "TransparentUpgradeableProxy"
      implementationNames.0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2:
-        "SequencerInbox"
      implementationNames.arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2:
+        "SequencerInbox"
    }
```

```diff
    EOA  (0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc) {
    +++ description: None
      address:
-        "0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc"
+        "arb1:0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc"
    }
```

```diff
    EOA  (0xe7685c09633B47Fe123ff47ebeA903C3763924a2) {
    +++ description: None
      address:
-        "0xe7685c09633B47Fe123ff47ebeA903C3763924a2"
+        "arb1:0xe7685c09633B47Fe123ff47ebeA903C3763924a2"
    }
```

```diff
    EOA  (0xEBe1766201dd69A09a2953B08081829E90f4a8d3) {
    +++ description: None
      address:
-        "0xEBe1766201dd69A09a2953B08081829E90f4a8d3"
+        "arb1:0xEBe1766201dd69A09a2953B08081829E90f4a8d3"
    }
```

```diff
    contract Bridge (0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      values.$admin:
-        "0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      values.$implementation:
-        "0xe3Ba68E1c99314464768b60915c03aE446210df1"
+        "arb1:0xe3Ba68E1c99314464768b60915c03aE446210df1"
      values.$pastUpgrades.0.2.0:
-        "0xe3Ba68E1c99314464768b60915c03aE446210df1"
+        "arb1:0xe3Ba68E1c99314464768b60915c03aE446210df1"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+        "arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+        "arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
      values.rollup:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      values.sequencerInbox:
-        "0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      implementationNames.0xEca0fEB4aA6112a3923823559e7197294Bc49CC7:
-        "TransparentUpgradeableProxy"
      implementationNames.0xe3Ba68E1c99314464768b60915c03aE446210df1:
-        "Bridge"
      implementationNames.arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xe3Ba68E1c99314464768b60915c03aE446210df1:
+        "Bridge"
    }
```

```diff
    EOA  (0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C) {
    +++ description: None
      address:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "arb1:0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
    }
```

```diff
    EOA  (0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0) {
    +++ description: None
      address:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "arb1:0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
    }
```

```diff
    EOA  (0xF3313C48BD8E17b823d5498D62F37019dFEA647D) {
    +++ description: None
      address:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "arb1:0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
    }
```

```diff
    EOA  (0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822) {
    +++ description: None
      address:
-        "0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822"
+        "arb1:0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822"
    }
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x0446E34D1cC4eBA5F336627BaAe82332c8607043)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract Superposition Multisig (0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x23264394923E4aEB990234180c37Bf757667C6f7)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x31F535A566FE1Ef994858cf4D97b1207fC7388A8)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x62bEd4b862254789825Cd6F2352aa2b76B16145e)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x91F12800C6b5b4e7d88fE785558213F8EF3F4586)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0x9FE42A08751E8566A0918807bF2870594bf22806)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract Outbox (0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract Bridge (0xEca0fEB4aA6112a3923823559e7197294Bc49CC7)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

Generated with discovered.json: 0xa8d6c5d1575538471e73945320b4891719684ab2

# Diff at Fri, 11 Jul 2025 12:39:33 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6f02976fdd9466dab085b947bf3c4d28ccef1010 block: 350405633
- current block number: 356574051

## Description

operator addresses changed.

## Watched changes

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        3
+        4
      values.stakerCount:
-        2
+        1
      values.validators.8:
-        "0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B"
    }
```

```diff
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosters.5:
-        "0x583e2c664c868611a6e3F1D6dcbc8aA00DE43a7f"
      values.setIsBatchPosterCount:
-        2
+        3
    }
```

Generated with discovered.json: 0x62787b7d4baba9527a017685584c250f49d88f5a

# Diff at Fri, 04 Jul 2025 12:19:23 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 350405633
- current block number: 350405633

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 350405633 (main branch discovery), not current.

```diff
    EOA  (0x026919DbCFab70a2A45775088C933331A7B25Ac6) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x053970A9AA9638F54370764E6E9c7B2f5854Ef21) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x0C79a90C94E1C1091D7D3a188730105be00798f9) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    contract Superposition Multisig (0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x336dD5a1aB948058E4c699fD7732c2AA78C10d90) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    contract UpgradeExecutor (0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x583e2c664c868611a6e3F1D6dcbc8aA00DE43a7f) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      receivedPermissions.1.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.1.from:
-        "arbitrum:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      receivedPermissions.2.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.2.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.2.from:
-        "arbitrum:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
      receivedPermissions.3.via.0.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.3.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      receivedPermissions.4.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.4.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.4.from:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.5.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.5.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.5.from:
-        "arbitrum:0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
+        "arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
      receivedPermissions.6.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.6.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.6.from:
-        "arbitrum:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
      receivedPermissions.7.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.7.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.7.from:
-        "arbitrum:0x9FE42A08751E8566A0918807bF2870594bf22806"
+        "arb1:0x9FE42A08751E8566A0918807bF2870594bf22806"
      receivedPermissions.8.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.8.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.8.from:
-        "arbitrum:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+        "arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
      receivedPermissions.9.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.9.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.9.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      receivedPermissions.10.via.1.address:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      receivedPermissions.10.via.0.address:
-        "arbitrum:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
+        "arb1:0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"
      receivedPermissions.10.from:
-        "arbitrum:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
    }
```

```diff
    EOA  (0x79F4b4f9103298460486EC644499Df9985E34170) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x7CD925c107dE5C06C100F2084bFA0422F21140f0) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0x83433d51B327392aA694455231D2db092eE2A5Db) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    contract ProxyAdmin (0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "arb1:0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "arb1:0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
+        "arb1:0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"
      directlyReceivedPermissions.3.from:
-        "arbitrum:0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
+        "arb1:0x62bEd4b862254789825Cd6F2352aa2b76B16145e"
      directlyReceivedPermissions.4.from:
-        "arbitrum:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "arb1:0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
      directlyReceivedPermissions.5.from:
-        "arbitrum:0x9FE42A08751E8566A0918807bF2870594bf22806"
+        "arb1:0x9FE42A08751E8566A0918807bF2870594bf22806"
      directlyReceivedPermissions.6.from:
-        "arbitrum:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
+        "arb1:0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798"
      directlyReceivedPermissions.7.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
      directlyReceivedPermissions.8.from:
-        "arbitrum:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
+        "arb1:0xEca0fEB4aA6112a3923823559e7197294Bc49CC7"
    }
```

```diff
    EOA  (0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0x936cCC684c091b20806fA3C6668F7F1fD2B3C772) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xa65100caA20c06Bd278D83C60475ec4F69b23dc1) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xB180d28c01D3248C3fa88d67154a5070e5039135) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0xbE119cCc44373B15517e921e9a7D54362250662D) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xC929c820dC03C2a22e44F440721Af3c835e071fc) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xD327b75C2CA829835b2B5EA9535827e9a06a480B) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xD47FB043557CB2289B31d813dd4BC1223C91f872) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0xD6433a681832BD2020fc6d984Efb5f57fe9ac155) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xd76a3aCEd4115B017301C54C211EC36aA5E37e05) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
+        "arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
+        "arb1:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
      receivedPermissions.1.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      receivedPermissions.2.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
+        "arb1:0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0"
    }
```

```diff
    EOA  (0xe7685c09633B47Fe123ff47ebeA903C3763924a2) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0xEBe1766201dd69A09a2953B08081829E90f4a8d3) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

```diff
    EOA  (0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "arb1:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
    }
```

Generated with discovered.json: 0xed48d3b171717a345e3a1ba5eaaff3428540f8e5

# Diff at Mon, 23 Jun 2025 15:26:46 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@399f5abaefa11c25467c604969aa558f53a49aa0 block: 343818182
- current block number: 350405633

## Description

Conduit: add 14 permissioned sequencers / validators.

## Watched changes

```diff
    contract Superposition Multisig (0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) {
    +++ description: None
      values.$members.0:
-        "0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B"
+        "0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
    }
```

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        2
+        3
      values.stakerCount:
-        1
+        2
      values.validators.15:
+        "0x053970A9AA9638F54370764E6E9c7B2f5854Ef21"
      values.validators.14:
+        "0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
      values.validators.13:
+        "0xB180d28c01D3248C3fa88d67154a5070e5039135"
      values.validators.12:
+        "0xC929c820dC03C2a22e44F440721Af3c835e071fc"
      values.validators.11:
+        "0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B"
      values.validators.10:
+        "0x0C79a90C94E1C1091D7D3a188730105be00798f9"
      values.validators.9:
+        "0x1B15bb40898Ca818E28C0448Ebac4165d5Dd0b5E"
      values.validators.8:
+        "0xD47FB043557CB2289B31d813dd4BC1223C91f872"
      values.validators.7:
+        "0xe7685c09633B47Fe123ff47ebeA903C3763924a2"
      values.validators.6:
+        "0xf8b74E847cCa2EfF5E939B9B948Bf889F3DC0822"
      values.validators.5:
+        "0x026919DbCFab70a2A45775088C933331A7B25Ac6"
      values.validators.4:
+        "0x83433d51B327392aA694455231D2db092eE2A5Db"
      values.validators.3:
+        "0xEBe1766201dd69A09a2953B08081829E90f4a8d3"
      values.validators.2:
+        "0x6963d94D76D5315158B47DE0B0Ce1fd6E0F61bcB"
      values.validators.1:
-        "0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"
+        "0xd76a3aCEd4115B017301C54C211EC36aA5E37e05"
      values.validators.0:
-        "0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B"
+        "0x7Be767aFca580360eBD3dAD924B4D688daBCdaD7"
    }
```

```diff
    EOA  (0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B) {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"fastconfirm","from":"arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer","via":[{"address":"arbitrum:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]}
      receivedPermissions.1:
-        {"permission":"validate","from":"arbitrum:0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","role":".validators","via":[{"address":"arbitrum:0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]}
    }
```

```diff
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosters.14:
+        "0x936cCC684c091b20806fA3C6668F7F1fD2B3C772"
      values.batchPosters.13:
+        "0x54A51C10a3EF82Cb6B0fB6B1418882472e56Ff1a"
      values.batchPosters.12:
+        "0x50E91cb65a605E1b8B73be1fD558Fe40aBE59A31"
      values.batchPosters.11:
+        "0xE31C47980a005B6E6d6c93212388ff7e9721D2Fc"
      values.batchPosters.10:
+        "0x79F4b4f9103298460486EC644499Df9985E34170"
      values.batchPosters.9:
+        "0xCe957F6aFadFFA08dAa90cE5b47208C02a9b9B4F"
      values.batchPosters.8:
+        "0x7CD925c107dE5C06C100F2084bFA0422F21140f0"
      values.batchPosters.7:
+        "0xD6433a681832BD2020fc6d984Efb5f57fe9ac155"
      values.batchPosters.6:
+        "0xbE119cCc44373B15517e921e9a7D54362250662D"
      values.batchPosters.5:
+        "0x583e2c664c868611a6e3F1D6dcbc8aA00DE43a7f"
      values.batchPosters.4:
+        "0xD327b75C2CA829835b2B5EA9535827e9a06a480B"
      values.batchPosters.3:
+        "0x4e597125DB0aDC355F084d09B945DBfc6B8e9BE5"
      values.batchPosters.2:
+        "0x336dD5a1aB948058E4c699fD7732c2AA78C10d90"
      values.batchPosters.1:
+        "0xa65100caA20c06Bd278D83C60475ec4F69b23dc1"
      values.batchPosters.0:
-        "0x583e2c664c868611a6e3F1D6dcbc8aA00DE43a7f"
+        "0x50A4EB12BFbf3B83FFb5c2a6378e35Cd83e6d885"
      values.setIsBatchPosterCount:
-        1
+        2
    }
```

Generated with discovered.json: 0xf614ee282edde3460ddb59663e6f96e9d73ffe81

# Diff at Wed, 18 Jun 2025 12:22:06 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 343818182
- current block number: 343818182

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 343818182 (main branch discovery), not current.

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xdac25ffc2b4ed83cd572cb0d4eceaee16b037338

# Diff at Wed, 04 Jun 2025 12:24:49 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@243ef5b7e32e78ae0ff8985c4f129996d0c48c80 block: 331092539
- current block number: 343818182

## Description

conduit multisig signer change.

## Watched changes

```diff
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
    +++ description: None
      values.$members.10:
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.9:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.8:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.7:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.6:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x541c4e15ecd350e4f4c79f01366e07557999d3fa

# Diff at Tue, 27 May 2025 08:31:13 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 331092539
- current block number: 331092539

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 331092539 (main branch discovery), not current.

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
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

Generated with discovered.json: 0x4bcb8babf5e5dd10a369e13079a4562e38f12d8b

# Diff at Fri, 23 May 2025 09:41:13 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 331092539
- current block number: 331092539

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 331092539 (main branch discovery), not current.

```diff
    contract Superposition Multisig (0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43) {
    +++ description: None
      directlyReceivedPermissions.1.permission:
-        "validate"
+        "fastconfirm"
      directlyReceivedPermissions.1.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      directlyReceivedPermissions.1.role:
+        ".anyTrustFastConfirmer"
      directlyReceivedPermissions.0.permission:
-        "fastconfirm"
+        "validate"
      directlyReceivedPermissions.0.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      directlyReceivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract UpgradeExecutor (0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) {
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
    EOA  (0x583e2c664c868611a6e3F1D6dcbc8aA00DE43a7f) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

```diff
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) {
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
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
+        "0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
      receivedPermissions.3.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.3.via.1:
+        {"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d"
+        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.from:
-        "0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55"
+        "0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x31F535A566FE1Ef994858cf4D97b1207fC7388A8"
+        "0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4"
      receivedPermissions.0.via.1:
-        {"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}
      receivedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".executors"
    }
```

```diff
    contract ProxyAdmin (0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E) {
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
    EOA  (0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B) {
    +++ description: None
      receivedPermissions.2.permission:
-        "validate"
+        "fastconfirm"
      receivedPermissions.2.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      receivedPermissions.2.role:
+        ".anyTrustFastConfirmer"
      receivedPermissions.1.role:
+        ".validators"
      receivedPermissions.1.via:
+        [{"address":"0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]
      receivedPermissions.0.permission:
-        "fastconfirm"
+        "validate"
      receivedPermissions.0.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      receivedPermissions.0.via:
-        [{"address":"0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]
      receivedPermissions.0.role:
+        ".validators"
    }
```

Generated with discovered.json: 0x6f14078ee698bcc6e60077ececdbcdeb6feb691e

# Diff at Fri, 02 May 2025 17:25:22 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 331092539
- current block number: 331092539

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 331092539 (main branch discovery), not current.

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x7516723f6d5a23b9376580169def7eea1660ca7e

# Diff at Tue, 29 Apr 2025 08:19:21 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 331092539
- current block number: 331092539

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 331092539 (main branch discovery), not current.

```diff
    contract Inbox (0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract RollupEventInbox (0x31F535A566FE1Ef994858cf4D97b1207fC7388A8) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"fastconfirm","to":"0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","via":[{"address":"0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]},{"permission":"interact","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"}]},{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"}]},{"permission":"validate","to":"0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]},{"permission":"validate","to":"0x8eA8BaebDC5B88d9977aa8232a41667C8A72C33B","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43"}]}]
    }
```

```diff
    contract UpgradeExecutor (0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract ERC20Gateway (0x62bEd4b862254789825Cd6F2352aa2b76B16145e) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract ChallengeManager (0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract GatewayRouter (0x9FE42A08751E8566A0918807bF2870594bf22806) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract Outbox (0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"sequence","to":"0x583e2c664c868611a6e3F1D6dcbc8aA00DE43a7f","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

```diff
    contract Bridge (0xEca0fEB4aA6112a3923823559e7197294Bc49CC7) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56","via":[{"address":"0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8"},{"address":"0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E"}]}]
    }
```

Generated with discovered.json: 0xab1dee4a2df5dda02e026acc8d97f0abb7c07227

# Diff at Mon, 28 Apr 2025 12:18:11 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@640aad31846aa48203969768d234f58dfd9896e5 block: 322777194
- current block number: 331092539

## Description

Minor Arbitrum upgrade [3.1.0](https://github.com/OffchainLabs/nitro-contracts/releases/tag/v3.1.0) that everyone is doing atm.

## Watched changes

```diff
    contract Inbox (0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.0:
-        "0x086015cafdc216efb33a7f807a00f5a4754faaa6ba74a8f21e0f4601ae8e198b"
+        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
      values.$implementation:
-        "0xD2ed924DC094abBE7ea47D872C2a8625A803c2c8"
+        "0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"
      values.$pastUpgrades.1:
+        ["2025-04-25T21:55:46.000Z","0xb219997f52a5ffaeb50fb6de4b69cefdd4f1844879a102820ce0878df63bc80b",["0x6C6cf18f13C3e9b969e3acE6b8F21DfF95d4D447"]]
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.0:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
      values.$implementation:
-        "0xb4b1389DaC96eA8681D7e8aC479F3a9E7eD14766"
+        "0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"
      values.$pastUpgrades.1:
+        ["2024-09-06T17:37:00.000Z","0xefcb1edf464c3c7aadfa482d49e0f4398846f219229bb62017e6589619a83c99",["0xb4b1389DaC96eA8681D7e8aC479F3a9E7eD14766"]]
      values.$pastUpgrades.0.2:
-        ["0xb4b1389DaC96eA8681D7e8aC479F3a9E7eD14766"]
+        "0xb219997f52a5ffaeb50fb6de4b69cefdd4f1844879a102820ce0878df63bc80b"
      values.$pastUpgrades.0.1:
-        "2024-09-06T17:37:00.000Z"
+        ["0x066a4D939302470Bd83F1868A1Ae2485Fe75ccF2"]
      values.$pastUpgrades.0.0:
-        "0xefcb1edf464c3c7aadfa482d49e0f4398846f219229bb62017e6589619a83c99"
+        "2025-04-25T21:55:46.000Z"
      values.$upgradeCount:
-        1
+        2
    }
```

## Source code changes

```diff
.../{.flat@322777194 => .flat}/Inbox/Inbox.sol     | 19 +++++++++++++++--
 .../SequencerInbox/SequencerInbox.sol              | 24 +++++++++++++++-------
 2 files changed, 34 insertions(+), 9 deletions(-)
```

Generated with discovered.json: 0x462c9c0c8a892133544e4ce2f7dc48b55e1f6019

# Diff at Fri, 04 Apr 2025 08:55:32 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 322777194

## Description

Initial discovery of a standard AnyTrust L3 on Arbitrum (Conduit).

## Initial discovery

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x0446E34D1cC4eBA5F336627BaAe82332c8607043)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x08Ca9925b88c54100568c8d41eFAF8Fecc695d3a)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract Superposition Multisig (0x1B2B1Eb3e4b24903BeEbcAEDdCee5A953f79Fa43)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x23264394923E4aEB990234180c37Bf757667C6f7)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0x2EAf07A964c6601c4fAefd6D8969DF0B84f65e55)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x31F535A566FE1Ef994858cf4D97b1207fC7388A8)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x325Dd0279Ba31bC346BA80F3D00628deFa2EacD4)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x4012CF2dce28079c8F7f92CecB2E494F4AcB9351)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x458B2e28fb08258ef5Fdc11a4De5289A04A5eCf8)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x461bDAfaaba542C6eCcEa882BdF85542Ed7158C5)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x62bEd4b862254789825Cd6F2352aa2b76B16145e)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x665ADB1fF9D9C7535cf6A72d58c3Bc25F32D841d)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 2 (0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x83a4d6f7aEcBb9eABd3733b610b58403dc29910E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x91F12800C6b5b4e7d88fE785558213F8EF3F4586)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0x9FE42A08751E8566A0918807bF2870594bf22806)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract Outbox (0xa4b3B4D5f7976a8D283864ea83f1Bb3D815b1798)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xe0064A9fb8e45BfD8e5aB1cE7523888814A096E0)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract Bridge (0xEca0fEB4aA6112a3923823559e7197294Bc49CC7)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

