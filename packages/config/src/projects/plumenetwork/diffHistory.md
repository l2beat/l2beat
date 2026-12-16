Generated with discovered.json: 0xd2f3c6814f01a3ba5fca9a0508e41062626f8cf4

# Diff at Mon, 14 Dec 2026 17:53:10 GMT:

- id: 1f262fc8
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796161680
- current timestamp: 1796161680

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796161680 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x05072652D73697A652063616E6e6f74206265203"]
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x27A7262caFa7AAAA2127aaa7222fA927aaAa22a9"]
    }
```

```diff
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x81be1Bf06cB9B23e8EEDa3145c3366A912DAD9D6"]
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      values.$bytecodeAddresses:
+        ["eth:0x0869E9c8c928ebe9082A690bE9A92A69a82A8869","eth:0x10D210525397D25117D393d517d0d2105391D151","eth:0x16aD566aaa05fe6977A033DE2472c05C84CAB724","eth:0x494E56414c49445f4245464F52455F5354415445","eth:0x4E4F5f46554E44535F544f5f5749544844524157","eth:0xA4892FFE3Deab25337D7D1A5b94b35dABa255451"]
    }
```

```diff
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x17E0C5fE0dFF2AE4cfC9E96d9Ccd112DaF5c0386"]
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x6F2E7F9B5Db5e4e9B5B1181D2Eb0e4972500C324","eth:0xB1F1A77AB63671a6355Fa5c8423f436118943411"]
    }
```

```diff
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0xD210b64eD9D47Ef8Acf1A3284722FcC7Fc6A1f4e"]
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverMath (eth:0xD1D75248ed95450B793d80F9fb418C2eD4c5F5e4) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ERC20Gateway (eth:0xE2C902BC61296531e556962ffC81A082b82f5F28) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x0d079b22B0B4083b9b0bDc62Bf1a4EAF4a95bDEe"]
    }
```

Generated with discovered.json: 0x8410e5b358b0a8cc94bca9b152a7fc4b6b3b47dd

# Diff at Mon, 07 Dec 2026 10:11:25 GMT:

- id: 8a6c6c20
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796161680
- current timestamp: 1796161680

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796161680 (main branch discovery), not current.

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$precompiles:
+        ["kzgPointEvaluation","modexp"]
    }
```

Generated with discovered.json: 0xa32f10d1076a0ee39b6622cb12a62c8271a49d46

# Diff at Tue, 01 Dec 2026 21:50:45 GMT:

- id: 4580e0cc
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1794868430
- current timestamp: 1796161680

## Description

Conduit Multisig 1: member added; threshold 4/10 → 4/11.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x0653A0Cc6D1Bca2d33dC5278cFEfEE7Cb2d764e7"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0xc45042b0d813ea73df335aa9aac5fde1acb8556c

# Diff at Mon, 16 Nov 2026 22:35:07 GMT:

- id: 808a7611
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1792490903
- current timestamp: 1794868430

## Description

Conduit Multisig 1: member removed; threshold 4/11 → 4/10.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.8:
-        "eth:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0xc840c505448da7da487ff6981ce825dbaf638ea3

# Diff at Tue, 20 Oct 2026 10:09:40 GMT:

- id: 0cd82ad8
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1787669003
- current timestamp: 1792490903

## Description

RollupProxy: ArbOS v51 → v61 wasm module root, executed by Conduit Multisig 1 through the UpgradeExecutor.

## Watched changes

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v51 wasmModuleRoot"
+        "ArbOS v61 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
+++ severity: HIGH
      values.wasmModuleRoot:
-        "0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499"
+        "0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97"
    }
```

Generated with discovered.json: 0xed2973636d59cccc9568320bb2e0a67b0d12bbcb

# Diff at Fri, 16 Oct 2026 09:37:49 GMT:

- id: d07dcb7e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1787669003
- current timestamp: 1787669003

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787669003 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) [orbitstack/GatewayRouter] {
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
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) [orbitstack/Bridge] {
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
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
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
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) [orbitstack/UpgradeExecutor] {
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
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x30bd91a62a0cee18e3d96d8c55fd05265e66db9c

# Diff at Sun, 04 Oct 2026 05:55:34 GMT:

- id: 702176eb
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1787669003
- current timestamp: 1787669003

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787669003 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.confirmPeriodBlocks.severity:
+        "HIGH"
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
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

Generated with discovered.json: 0x8e73a88f7b34fc16cb0c49050d4ccaf41cb5a802

# Diff at Tue, 29 Sep 2026 17:49:59 GMT:

- id: b5f5d0f7
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1787669003
- current timestamp: 1787669003

## Description

Config-related: the shared BoLD RollupProxy template now models the `anyTrustFastConfirmer` permission and names the fastConfirmer role in the owner permission. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787669003 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0x90c4e98bc07e03794cdd058fe8f9d5c473a22121

# Diff at Wed, 23 Sep 2026 05:48:26 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787669003
- current timestamp: 1787669003

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787669003 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xc404c80363e62aa9784242439ba44b9604fa9822

# Diff at Mon, 21 Sep 2026 11:24:04 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787669003
- current timestamp: 1787669003

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787669003 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta:
+        {"excessStakeReceiver":{"severity":"HIGH"},"stakeToken":{"severity":"HIGH"},"stakeAmounts":{"severity":"HIGH"},"challengePeriodBlocks":{"severity":"HIGH"},"oneStepProofEntry":{"severity":"HIGH"},"assertionChain":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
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

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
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
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x51325be0c2fbb9a8d943bb6333638d5d2ae025d2

# Diff at Fri, 18 Sep 2026 10:24:52 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787669003
- current timestamp: 1787669003

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787669003 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      critical:
+        true
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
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
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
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
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProverMath (eth:0xD1D75248ed95450B793d80F9fb418C2eD4c5F5e4) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ERC20Gateway (eth:0xE2C902BC61296531e556962ffC81A082b82f5F28) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

Generated with discovered.json: 0x25c37bd70d41e012d51c1e794e78379d4048f6e0

# Diff at Tue, 25 Aug 2026 14:44:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bba6c9e66ca2dd99590b6f233fe8f6509dc767a0 block: 1781177181
- current timestamp: 1787669003

## Description

Conduit Multisig 1: member added; threshold 4/10 → 4/11. Also config-related: the shared wasmModuleRoot type map gained the ArbOS v61 label.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x9402c42dB162d5a0927c032136f40Cc9C71853F2"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781177181 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x54b8437402d5332799f26744b5ade1599e0be00d

# Diff at Thu, 11 Jun 2026 11:27:38 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@91b2eba1ff9c1c8341d0eaf6594dac4179405ef6 block: 1780398809
- current timestamp: 1781177181

## Description

Conduit Multisig 1 dropped two signers.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "eth:0x65D1d44B8B2fE15d45A03708E0835C7E98a56007"
      values.$members.8:
-        "eth:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.multisigThreshold:
-        "4 of 12 (33%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x498089f3db96b55babbd413f2c07aa8305b6a728

# Diff at Tue, 09 Jun 2026 12:43:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780398809
- current timestamp: 1780398809

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780398809 (main branch discovery), not current.

```diff
    EOA  (eth:0x11f563dDbF266484Dd910A401A7e44299d80b1d5) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

```diff
    EOA  (eth:0x17F187D978664C96ffD655996a45e085c403AD8b) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x2E8C0869C173cC07c58186E9DeEA74314635b1E2) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x4ed0f98FB4c331e672653E832c55E0f9F402C228) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x2bc89138513af12a11637f3b97ccd3eeb6e6cc5a

# Diff at Tue, 02 Jun 2026 11:14:43 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1779719696
- current timestamp: 1780398809

## Description

Conduit Multisig 1 rotated one signer (operator key `0x3840…fd5f` → `0xcdC9…4853`); same rotation propagated across Conduit Multisigs 1/2/3 on eth/arb1/base.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xcdC931935768c0562AfE989A366a3Dc4d52F4853"
      values.$members.8:
-        "eth:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
    }
```

Generated with discovered.json: 0x2ce2d9c014e0d0b1ae30a501cb6497981ae1c485

# Diff at Mon, 25 May 2026 14:36:03 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6898129972dbc5b1b4f1389afaf9cb3fb7fd3380 block: 1777994314
- current timestamp: 1779719696

## Description

Picked up the new `ArbOS v51.1 wasmModuleRoot` label from the globalConfig type map. Config-only — chain's own wasmModuleRoot is unchanged.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994314 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x3209f897aa10124f4ecb4665aa4d26ca9e1b933e

# Diff at Fri, 15 May 2026 12:36:17 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1777994314
- current timestamp: 1777994314

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994314 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      sourceHashes.1:
-        "0x38a98fd3246d8aa8d3efab5b6fe60b4369399691b395325bcea9f939a52fddc5"
+        "0xe3bfba89667a59af2f558ead22d7fe0c142232b464bdae0f9e4b03555c7699f2"
    }
```

```diff
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd6db03371959751fe7d2023d543e1842bb9200ff391a235ea6f7a6eba3b5ace6"
+        "0xa7a92329b6a7a74a22b00e80ded5f76b2d46cddfc3fef149bd93c941f577388b"
    }
```

```diff
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb54274c3341eb7cf840d05f3da649b35db6e4f7cd4e76f3e4a8f2f6d171dcd66"
+        "0x165bc2eea08646ff24d665db74c1cd2deedc703052ceccac716f25eea2c23d80"
    }
```

```diff
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd5ebe4d74cb7850108973c618f80d9f0c18624f45c9e8cfc3ffa07197ca1423d"
+        "0x8342918a09a9fc42d1b623e96c5f3ba476a095f6fb99d619383113945b1aee41"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x77205826da8d9f9fc88c16ff5e5d19f15f0dc037b43c41a051418acf0a8bbc3a"
+        "0x130f30b3e9318970d22dad0a549e532b9a19290ebaaad3a0ce20352ff33cc104"
    }
```

Generated with discovered.json: 0x9120f49f9901004e793cda57d22f377b650abb03

# Diff at Fri, 08 May 2026 07:51:46 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777994314
- current timestamp: 1777994314

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994314 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      sourceHashes.1:
-        "0x6c09a44175196122c17b285af0789d13088361d0f4244fbe65f00f40d3036cb8"
+        "0x38a98fd3246d8aa8d3efab5b6fe60b4369399691b395325bcea9f939a52fddc5"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x33422e0ac90902db5dad442b006c9df60e262556d8ad286808d133b5429a3eb0"
+        "0xf536eecfe8b70bf9ba1ea603efcc5ee20c36b0413e4e5258494893cbde454898"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x9da1c11f886667abb57a92659891b066372dde4fe1a3eebce72c722ecf872874"
+        "0xd6db03371959751fe7d2023d543e1842bb9200ff391a235ea6f7a6eba3b5ace6"
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x7f62b9bd4a0aac711ca355a523b1d934ab93ae14c5fae5a860c0ded42ee5a3c3"
+        "0xcf23a1556783b1256851289ed1e962cbab0633dca95bc20654f016b52c1d4fae"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0x0954eC5B731501abf85766B5c6f5DE4C2B60BC44"
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      sourceHashes.0:
-        "0x951637f3a8787d8273dbd619921f256bd87a38b9d955e65c2e520772c2e0a642"
+        "0xc66527a2dd7fcfbb954018194b0db35218725aa1072451f6ec2470d103b4a0a2"
      sourceHashes.1:
-        "0x7b0429a0a98808dee6774a44d8d1ed15305ecc4b6fee4670db2d49f9caf65e51"
+        "0x865eda6aeccd46252ab6f23f58421b95f106676e38c62d4aaa768a6d5f2c26e9"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x549b7c350bf6e1da7e8aa5fda9440889a76d5611ed7c6e37411d364ee36f8d5b"
+        "0xb54274c3341eb7cf840d05f3da649b35db6e4f7cd4e76f3e4a8f2f6d171dcd66"
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sourceHashes.1:
-        "0xfc1c087eedce3e4be0593d2e01fcd357b4980c69e03399574b4606e4f3b9ee04"
+        "0xb9f7bc73978fab23b0df754fac230d706fee0d774d97b8533b62b3014d5561a8"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0xb57f3e67e08492b235337cda4f3ea0117e3e043cceaf8e9a7a51b57611ba99de"
+        "0xd9d7945b3c909d8777cc1798e1b56051640a57595cc65064235a913104f4e9e9"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xfdda77bfcb4ee6e1d88939c755d6eda90f3250c8053b15b511ad9148cce8a787"
+        "0xd5ebe4d74cb7850108973c618f80d9f0c18624f45c9e8cfc3ffa07197ca1423d"
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x82dad78abdf27e168de1ae177b8055db4167106d71273d9a3264e9898a6055e4"
+        "0x03939c3cbd6c108ea9a077f61bb7ec6c3254fe21911bf5dfdb3c0efcb636e796"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverMath (eth:0xD1D75248ed95450B793d80F9fb418C2eD4c5F5e4) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xeb0b77a8bbbb65eabcb1e26f29f9eac4db26d0b5974e37d9cc57ffc03b7be0e1"
+        "0x5bd5c472d09dfca8febfe8da2a09b7c0a1a11653ed9a4908ce4719abc68caf2b"
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x95e26ae3077f12aa3b383e87c553884e67eaf30c17ca083768d76822d0916cb8"
+        "0x77205826da8d9f9fc88c16ff5e5d19f15f0dc037b43c41a051418acf0a8bbc3a"
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract ERC20Gateway (eth:0xE2C902BC61296531e556962ffC81A082b82f5F28) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x17c9d8bf5017982cb88ab1d4f22a085c097ab9c7a910fa109fe9e7204840bef8"
+        "0xe51bf51c986c2124e5af39cc6e16ee63de27ee0cfa9b73dc4b10c49a4d994d2f"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0x089ac3cec821c0f014f284ec4ec1039ef6bc50b6ad3ee47c82e20af65cc30c33"
+        "0x30d86d66b2eba9a29c67fd3a446f636d4d7835b6d679dab61a2cfc6e10b97b23"
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

Generated with discovered.json: 0x55065496ce42e56d5da7edc6b92b55eddf2c50c3

# Diff at Tue, 05 May 2026 15:19:38 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c30884758a8f4ef4178d2eb572fb25911670bcff block: 1770391779
- current timestamp: 1777994314

## Description

Conduit Multisig 1 (`eth:0x4a496227...`) — signer `0x381624F7` removed. Threshold unchanged at 4; total signers 13 → 12 (31% → 33%). Shared multisig (referenced by multiple Conduit-managed chains).

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.1:
-        "eth:0x381624F7912BddD83dc67c6C53Ef6FE61B87Cf07"
      values.multisigThreshold:
-        "4 of 13 (31%)"
+        "4 of 12 (33%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770391779 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      deployerAddress:
-        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      deployerAddress:
-        "eth:0x0954eC5B731501abf85766B5c6f5DE4C2B60BC44"
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      deployerAddress:
-        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) {
    +++ description: None
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverMath (eth:0xD1D75248ed95450B793d80F9fb418C2eD4c5F5e4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
-        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract ERC20Gateway (eth:0xE2C902BC61296531e556962ffC81A082b82f5F28) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
-        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

Generated with discovered.json: 0x7002fb569ba3964b961e2d2c7ab240e962c9c16a

# Diff at Tue, 05 May 2026 10:22:35 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1770391779
- current timestamp: 1770391779

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770391779 (main branch discovery), not current.

```diff
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e) {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract GatewayRouter (eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      deployerAddress:
+        "eth:0x0954eC5B731501abf85766B5c6f5DE4C2B60BC44"
    }
```

```diff
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) {
    +++ description: None
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverMath (eth:0xD1D75248ed95450B793d80F9fb418C2eD4c5F5e4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x10590a5c93E8695bDb134c22f04C4d5b50755DC4"
    }
```

```diff
    contract ERC20Gateway (eth:0xE2C902BC61296531e556962ffC81A082b82f5F28) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "eth:0x5Ec32984332eaB190cA431545664320259D755d8"
    }
```

Generated with discovered.json: 0x56114fe84662c55c641ff6c95caa5571ec04fa5c

# Diff at Fri, 06 Feb 2026 15:30:44 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@79ed122ff93f3ecacc6642a02e5352d633b2da3b block: 1769514598
- current timestamp: 1770391779

## Description

Migration from classic Arbitrum Nitro to BoLD dispute protocol. 

RollupProxy is replaced with a new RollupProxyBoLD at a new address (same code as Arbitrum One BoLD). ChallengeManager is replaced with an EdgeChallengeManager implementing the BoLD edge-based challenge system, and all OneStepProver contracts are replaced with new deployments. ArbOS version is now v51. The validator whitelist remains enabled with a single validator, and validatorAfkBlocks is set to ~427M years (effectively disabling the AFK escape hatch). confirmPeriodBlocks is 40320 (~5.6 days). Challenge stakes are 0.1 WETH (vs 555/79 WETH on Arbitrum One). loserStakeEscrow points to the sole validator address.

All infrastructure contracts (Bridge, Inbox, Outbox, SequencerInbox, RollupEventInbox) are upgraded with BoLD-era changes. Since Plume uses a custom gas token (PLUME), these are the ERC20 variants of the BoLD contracts - the first deployment of this combination. The ERC20 BoLD variants differ from Arbitrum One's ETH BoLD contracts in: token decimal normalization, safeTransferFrom for token escrow, fee token pricer integration, and ERC20-specific spending report logic.

SequencerInbox: Celestia DA support is removed (CELESTIA_MESSAGE_HEADER_FLAG deleted). Delay buffer system is enabled (isDelayBufferable: true). delayBlocks increased from 5760 to 7200. New feeTokenPricer field added (currently set to zero address). New batch posting functions with delay proofs added.

ERC20RollupEventInbox: _currentDataCostToReport now queries the SequencerInbox's feeTokenPricer for exchange rate-based data cost reporting (previously always returned 0).

Bridge: Added zero-amount transfer guards in _transferFunds and _executeLowLevelCall. Added Messages.isValidDelayedAccPreimage helper for delay buffer proof validation.

New ERC20Bridge_BoLD, ERC20Inbox_BoLD, and ERC20RollupEventInbox_BoLD shapes added to templates.

Disco diffs (Arbitrum BoLD ETH vs Plume BoLD ERC20 - shows what the ERC20 gas token variants add):
- Bridge: https://disco.l2beat.com/diff/eth:0x93e8f92327bFa8096F5F6ee5f2a49183D3B3b898/eth:0x81be1Bf06cB9B23e8EEDa3145c3366A912DAD9D6
- Inbox: https://disco.l2beat.com/diff/eth:0x7C058ad1D0Ee415f7e7f30e62DB1BCf568470a10/eth:0xD210b64eD9D47Ef8Acf1A3284722FcC7Fc6A1f4e
- RollupEventInbox: https://disco.l2beat.com/diff/eth:0x6D576E220Cb44C3E8eF75D0EfBeb1Ff041e2E4A5/eth:0x0d079b22B0B4083b9b0bDc62Bf1a4EAF4a95bDEe

Old vs new Plume implementation diffs:
- Bridge: https://disco.l2beat.com/diff/eth:0xd7FD189F1652378f32dA3db7926e51a7b0344797/eth:0x81be1Bf06cB9B23e8EEDa3145c3366A912DAD9D6
- ERC20Inbox: https://disco.l2beat.com/diff/eth:0x81eEEbb902693A3a90948Fe0A661aedb35271054/eth:0xD210b64eD9D47Ef8Acf1A3284722FcC7Fc6A1f4e
- ERC20RollupEventInbox: https://disco.l2beat.com/diff/eth:0xb0f031Cd10598c6b4C33FcE1675F26CF937091da/eth:0x0d079b22B0B4083b9b0bDc62Bf1a4EAF4a95bDEe
- SequencerInbox: https://disco.l2beat.com/diff/eth:0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50/eth:0x6F2E7F9B5Db5e4e9B5B1181D2Eb0e4972500C324
- Outbox: https://disco.l2beat.com/diff/eth:0x1f24EDD5161f82588007f33B72b0b28e46cCE878/eth:0x17E0C5fE0dFF2AE4cfC9E96d9Ccd112DaF5c0386

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProofEntry (eth:0x0537c93dA3b1f8A525204165d1d93De0534c262f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    EOA  (eth:0x11f563dDbF266484Dd910A401A7e44299d80b1d5) {
    +++ description: None
      receivedPermissions.0.role:
-        ".validators"
+        ".getValidators"
      receivedPermissions.0.from:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
    }
```

```diff
    contract Bridge (eth:0x35381f63091926750F43b2A7401B083263aDEF83) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x73087d4667e81f676a10708feb2774bab3a9a558a1987b8ac4f112cc464bba96"
+        "0x7f62b9bd4a0aac711ca355a523b1d934ab93ae14c5fae5a860c0ded42ee5a3c3"
      values.$implementation:
-        "eth:0xd7FD189F1652378f32dA3db7926e51a7b0344797"
+        "eth:0x81be1Bf06cB9B23e8EEDa3145c3366A912DAD9D6"
      values.$pastUpgrades.1:
+        ["2026-02-05T09:16:35.000Z","0x91f946c6c2aaa8d2d87616f38d39514c8c08650703eb12010de9968db16bed4f",["eth:0x81be1Bf06cB9B23e8EEDa3145c3366A912DAD9D6"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
      implementationNames.eth:0xd7FD189F1652378f32dA3db7926e51a7b0344797:
-        "ERC20Bridge"
      implementationNames.eth:0x81be1Bf06cB9B23e8EEDa3145c3366A912DAD9D6:
+        "ERC20Bridge"
    }
```

```diff
-   Status: DELETED
    contract RollupProxy (eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","role":".owner","via":[{"address":"eth:0xd688dabDBb14D673898689135a23a174560c8C04"}]}
      receivedPermissions.0.via.0:
+        {"address":"eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"}
      receivedPermissions.0.role:
-        ".owner"
+        "admin"
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.0.from:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e"
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6","role":"admin","via":[{"address":"eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"},{"address":"eth:0xd688dabDBb14D673898689135a23a174560c8C04"}]}
    }
```

```diff
-   Status: DELETED
    contract OneStepProver0 (eth:0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract Outbox (eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$implementation:
-        "eth:0x1f24EDD5161f82588007f33B72b0b28e46cCE878"
+        "eth:0x17E0C5fE0dFF2AE4cfC9E96d9Ccd112DaF5c0386"
      values.$pastUpgrades.1:
+        ["2026-02-05T09:16:35.000Z","0x91f946c6c2aaa8d2d87616f38d39514c8c08650703eb12010de9968db16bed4f",["eth:0x17E0C5fE0dFF2AE4cfC9E96d9Ccd112DaF5c0386"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
      implementationNames.eth:0x1f24EDD5161f82588007f33B72b0b28e46cCE878:
-        "ERC20Outbox"
      implementationNames.eth:0x17E0C5fE0dFF2AE4cfC9E96d9Ccd112DaF5c0386:
+        "ERC20Outbox"
    }
```

```diff
-   Status: DELETED
    contract ValidatorUtils (eth:0x84eA2523b271029FFAeB58fc6E6F1435a280db44)
    +++ description: This contract implements view only utilities for validators.
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (eth:0x856EA788977Bc771E8Ca87471baeC507A0f54771)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (eth:0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe) as source of truth for the DA referenced by the fault proof.
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x4030f12794a5a07697b98400d423a426b39fd6f2320b39ee377d700d4fafdc58"
+        "0xb57f3e67e08492b235337cda4f3ea0117e3e043cceaf8e9a7a51b57611ba99de"
      values.$implementation:
-        "eth:0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50"
+        "eth:0x6F2E7F9B5Db5e4e9B5B1181D2Eb0e4972500C324"
      values.$pastUpgrades.3:
+        ["2026-02-05T09:16:35.000Z","0x91f946c6c2aaa8d2d87616f38d39514c8c08650703eb12010de9968db16bed4f",["eth:0x6F2E7F9B5Db5e4e9B5B1181D2Eb0e4972500C324"]]
      values.$upgradeCount:
-        3
+        4
      values.CELESTIA_MESSAGE_HEADER_FLAG:
-        "0x63"
      values.maxTimeVariation.delayBlocks:
-        5760
+        7200
      values.reader4844:
-        "eth:0x58f9a83EF35a241bcAc7EC4fB6e7DBcE2A1D1125"
+        "eth:0xB1F1A77AB63671a6355Fa5c8423f436118943411"
      values.rollup:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
      values.feeTokenPricer:
+        "eth:0x0000000000000000000000000000000000000000"
      values.isDelayBufferable:
+        true
      implementationNames.eth:0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50:
-        "SequencerInbox"
      implementationNames.eth:0x6F2E7F9B5Db5e4e9B5B1181D2Eb0e4972500C324:
+        "SequencerInbox"
    }
```

```diff
-   Status: DELETED
    contract ChallengeManager (eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
    contract Inbox (eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
+        "0x82dad78abdf27e168de1ae177b8055db4167106d71273d9a3264e9898a6055e4"
      values.$implementation:
-        "eth:0x81eEEbb902693A3a90948Fe0A661aedb35271054"
+        "eth:0xD210b64eD9D47Ef8Acf1A3284722FcC7Fc6A1f4e"
      values.$pastUpgrades.3:
+        ["2026-02-05T09:16:35.000Z","0x91f946c6c2aaa8d2d87616f38d39514c8c08650703eb12010de9968db16bed4f",["eth:0xD210b64eD9D47Ef8Acf1A3284722FcC7Fc6A1f4e"]]
      values.$upgradeCount:
-        3
+        4
      implementationNames.eth:0x81eEEbb902693A3a90948Fe0A661aedb35271054:
-        "ERC20Inbox"
      implementationNames.eth:0xD210b64eD9D47Ef8Acf1A3284722FcC7Fc6A1f4e:
+        "ERC20Inbox"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMath (eth:0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract ProxyAdmin (eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC) {
    +++ description: None
      directlyReceivedPermissions.0:
+        {"permission":"upgrade","from":"eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e","role":"admin"}
      directlyReceivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (eth:0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract UpgradeExecutor (eth:0xd688dabDBb14D673898689135a23a174560c8C04) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      directlyReceivedPermissions.1.from:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
      directlyReceivedPermissions.2.from:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
    }
```

```diff
    contract RollupEventInbox (eth:0xf576102530749344D2f4C04D15C2B8609c7897ea) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0x35bd9f6436158f2147578ce95b85de68f435e81f1f3ed3858f7523a8c4825a1a"
+        "0x089ac3cec821c0f014f284ec4ec1039ef6bc50b6ad3ee47c82e20af65cc30c33"
      values.$implementation:
-        "eth:0xb0f031Cd10598c6b4C33FcE1675F26CF937091da"
+        "eth:0x0d079b22B0B4083b9b0bDc62Bf1a4EAF4a95bDEe"
      values.$pastUpgrades.1:
+        ["2026-02-05T09:16:35.000Z","0x91f946c6c2aaa8d2d87616f38d39514c8c08650703eb12010de9968db16bed4f",["eth:0x0d079b22B0B4083b9b0bDc62Bf1a4EAF4a95bDEe"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8"
      implementationNames.eth:0xb0f031Cd10598c6b4C33FcE1675F26CF937091da:
-        "ERC20RollupEventInbox"
      implementationNames.eth:0x0d079b22B0B4083b9b0bDc62Bf1a4EAF4a95bDEe:
+        "ERC20RollupEventInbox"
    }
```

```diff
+   Status: CREATED
    contract EdgeChallengeManager (eth:0x0AFA44077796B9F14ecDAE817403ACb255B5983e)
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (eth:0x29efff3EfE3E01A3F69011a054C33410edFc2283)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract RollupProxy (eth:0x4eD3F488a5a4417839BbC39712EB76D8Aaee6eE8)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
```

```diff
+   Status: CREATED
    contract OneStepProver0 (eth:0x7368F782E109518fD3914e8b315eE45E51C15835)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (eth:0x91cB57F200Bd5F897E41C164425Ab4DB0991A64f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (eth:0xD1D75248ed95450B793d80F9fb418C2eD4c5F5e4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (eth:0xDdaD5E59D056078A4E67a9d42e21Ce8057F22D60)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../Bridge/ERC20Bridge.sol                         |  306 +-
 .../ChallengeManager.sol => /dev/null              |  994 -----
 .../EdgeChallengeManager/EdgeChallengeManager.sol  | 3193 +++++++++++++
 .../TransparentUpgradeableProxy.p.sol              |   18 +-
 .../Inbox/ERC20Inbox.sol                           |  430 +-
 .../OneStepProofEntry.sol                          |  656 +--
 .../{.flat@1769514598 => .flat}/OneStepProver0.sol |  502 ++-
 .../OneStepProverHostIo.sol                        | 1840 ++------
 .../OneStepProverMath.sol                          |  101 +-
 .../OneStepProverMemory.sol                        |  421 +-
 .../Outbox/ERC20Outbox.sol                         |  104 +-
 .../RollupEventInbox/ERC20RollupEventInbox.sol     |   73 +-
 .../RollupProxy/RollupAdminLogic.1.sol             | 2809 ++++++------
 .../RollupProxy/RollupProxy.p.sol                  |   91 +-
 .../RollupProxy/RollupUserLogic.2.sol              | 4700 ++++++++++----------
 .../SequencerInbox/SequencerInbox.sol              |  957 ++--
 .../ValidatorUtils.sol => /dev/null                |  323 --
 17 files changed, 9433 insertions(+), 8085 deletions(-)
```

Generated with discovered.json: 0xe8cc4f5f4b5cbcac4f049b19755e0a5a03f966ff

# Diff at Tue, 27 Jan 2026 11:51:40 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@01c924f177b66fde012756076e94adb03520b757 block: 1768984455
- current timestamp: 1769514598

## Description

New member added to Conduit Multisig 1, increasing from 4 of 12 to 4 of 13 threshold.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.0:
+        "eth:0xA9FCCc53F1c9095DA867Bd648683F8bdCcc78d09"
      values.multisigThreshold:
-        "4 of 12 (33%)"
+        "4 of 13 (31%)"
    }
```

Generated with discovered.json: 0x32c4ca1d036a937c779c0dc4f977a91b52889d38

# Diff at Wed, 21 Jan 2026 08:35:18 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@a72aa7d50f1dddc0c7a6eae7f60679fc94e4eabf block: 1768566203
- current timestamp: 1768984455

## Description

New member conduit msig.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.0:
+        "eth:0x381624F7912BddD83dc67c6C53Ef6FE61B87Cf07"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 12 (33%)"
    }
```

Generated with discovered.json: 0xe4807a34937a262aa40fb0e2b9343623d9a23c59

# Diff at Fri, 16 Jan 2026 12:24:40 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5858fbf220b5dda1ab2a19f029fdd9eb700ca7fa block: 1764933819
- current timestamp: 1768566203

## Description

Conduit Multisig 1 added a new signer, increasing members from 10 to 11 (threshold remains 4).

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.0:
+        "eth:0x6BB4249858Ee19b6ABC071AD26bEe690baa783A6"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x8b492edecd838b75bc7f87597de86caff84ce7f5

# Diff at Mon, 05 Jan 2026 17:44:54 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1764933819
- current timestamp: 1764933819

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764933819 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xfc0bc8d69f5bda492e252f5a882483d23d72f4e0

# Diff at Fri, 05 Dec 2025 11:24:43 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1edf3e71cea32596658a3ea017cea9df6408b77c block: 1763554901
- current timestamp: 1764933819

## Description

Conduit multisig key rotation.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.0:
+        "eth:0x2103c69696CB2D3779f5445393808239034E911c"
      values.$members.0:
-        "eth:0xFe0ab87ebE03DD0bF52DaF34Dfda6639c335e2d4"
+        "eth:0x65D1d44B8B2fE15d45A03708E0835C7E98a56007"
      values.$members.4:
-        "eth:0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
    }
```

Generated with discovered.json: 0x704dc62b655e89a3585b1e31a3fab2a3a89ecefd

# Diff at Wed, 19 Nov 2025 12:22:47 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@2b637644c92662f812c5b3f8fe7a2b8a31d11187 block: 1759480939
- current timestamp: 1763554901

## Description

No more a Celestia L2.

## Watched changes

```diff
    contract RollupProxy (eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "Celestia Nitro 3.3.2 wasmModuleRoot"
+        "ArbOS v32 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3"
+        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
    }
```

```diff
    contract SequencerInbox (eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x63"
+        "0x88"
    }
```

Generated with discovered.json: 0x9ecd307004856831c5b98e58daaf5aafbd223ed0

# Diff at Fri, 03 Oct 2025 08:43:32 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1757943756
- current timestamp: 1759480939

## Description

Member removed from multisig.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.2:
-        "eth:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x1b76e929ba29c73e93d1473cc5a6bba9b85f4558

# Diff at Fri, 26 Sep 2025 13:07:43 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1757943756
- current timestamp: 1757943756

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1757943756 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x35330a6ce6a601ca56ef0a3181869de2acb600ef

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xf597ebd995438b34d62280db01e2b074e811e08a

# Diff at Tue, 26 Aug 2025 13:31:59 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e10932be0db538f3a760bbc29232375f08915af7 block: 1755009465
- current timestamp: 1756214657

## Description

Conduit msig: removed one address

## Watched changes

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.2:
-        "eth:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.multisigThreshold:
-        "4 of 12 (33%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0xd5b7229f2da21312b67d439ffda88ea481d20289

# Diff at Tue, 12 Aug 2025 14:42:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1752237035
- current timestamp: 1755009465

## Description

Conduit Multisig 1 signer added.

## Watched changes

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.0:
+        "eth:0xFe0ab87ebE03DD0bF52DaF34Dfda6639c335e2d4"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 12 (33%)"
    }
```

Generated with discovered.json: 0x7ee885d5ec4ef888a2c0a973af3399196eb50175

# Diff at Mon, 14 Jul 2025 12:45:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22895948
- current block number: 22895948

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22895948 (main branch discovery), not current.

```diff
    EOA  (0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7) {
    +++ description: None
      address:
-        "0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7"
+        "eth:0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7"
    }
```

```diff
    contract OneStepProofEntry (0x0537c93dA3b1f8A525204165d1d93De0534c262f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x0537c93dA3b1f8A525204165d1d93De0534c262f"
+        "eth:0x0537c93dA3b1f8A525204165d1d93De0534c262f"
      values.prover0:
-        "0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482"
+        "eth:0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482"
      values.proverHostIo:
-        "0x856EA788977Bc771E8Ca87471baeC507A0f54771"
+        "eth:0x856EA788977Bc771E8Ca87471baeC507A0f54771"
      values.proverMath:
-        "0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5"
+        "eth:0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5"
      values.proverMem:
-        "0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe"
+        "eth:0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe"
      implementationNames.0x0537c93dA3b1f8A525204165d1d93De0534c262f:
-        "OneStepProofEntry"
      implementationNames.eth:0x0537c93dA3b1f8A525204165d1d93De0534c262f:
+        "OneStepProofEntry"
    }
```

```diff
    EOA  (0x11f563dDbF266484Dd910A401A7e44299d80b1d5) {
    +++ description: None
      address:
-        "0x11f563dDbF266484Dd910A401A7e44299d80b1d5"
+        "eth:0x11f563dDbF266484Dd910A401A7e44299d80b1d5"
    }
```

```diff
    EOA  (0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03) {
    +++ description: None
      address:
-        "0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03"
+        "eth:0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03"
    }
```

```diff
    contract GatewayRouter (0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
+        "eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
+        "eth:0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
      values.$pastUpgrades.0.2.0:
-        "0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
+        "eth:0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
      values.counterpartGateway:
-        "0xEFE6F45507C24Bb85Fa25d417fe7d43763b9dE3d"
+        "eth:0xEFE6F45507C24Bb85Fa25d417fe7d43763b9dE3d"
      values.defaultGateway:
-        "0xE2C902BC61296531e556962ffC81A082b82f5F28"
+        "eth:0xE2C902BC61296531e556962ffC81A082b82f5F28"
      values.inbox:
-        "0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
      values.owner:
-        "0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0:
-        "L1OrbitGatewayRouter"
      implementationNames.eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0:
+        "L1OrbitGatewayRouter"
    }
```

```diff
    EOA  (0x17F187D978664C96ffD655996a45e085c403AD8b) {
    +++ description: None
      address:
-        "0x17F187D978664C96ffD655996a45e085c403AD8b"
+        "eth:0x17F187D978664C96ffD655996a45e085c403AD8b"
    }
```

```diff
    EOA  (0x2E8C0869C173cC07c58186E9DeEA74314635b1E2) {
    +++ description: None
      address:
-        "0x2E8C0869C173cC07c58186E9DeEA74314635b1E2"
+        "eth:0x2E8C0869C173cC07c58186E9DeEA74314635b1E2"
    }
```

```diff
    EOA  (0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779) {
    +++ description: None
      address:
-        "0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779"
+        "eth:0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779"
    }
```

```diff
    contract Bridge (0x35381f63091926750F43b2A7401B083263aDEF83) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0xd7FD189F1652378f32dA3db7926e51a7b0344797"
+        "eth:0xd7FD189F1652378f32dA3db7926e51a7b0344797"
      values.$pastUpgrades.0.2.0:
-        "0xd7FD189F1652378f32dA3db7926e51a7b0344797"
+        "eth:0xd7FD189F1652378f32dA3db7926e51a7b0344797"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "eth:0xf576102530749344D2f4C04D15C2B8609c7897ea"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+        "eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "eth:0xf576102530749344D2f4C04D15C2B8609c7897ea"
      values.nativeToken:
-        "0x4C1746A800D224393fE2470C70A35717eD4eA5F1"
+        "eth:0x4C1746A800D224393fE2470C70A35717eD4eA5F1"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+        "eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
      values.rollup:
-        "0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      values.sequencerInbox:
-        "0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      implementationNames.0x35381f63091926750F43b2A7401B083263aDEF83:
-        "TransparentUpgradeableProxy"
      implementationNames.0xd7FD189F1652378f32dA3db7926e51a7b0344797:
-        "ERC20Bridge"
      implementationNames.eth:0x35381f63091926750F43b2A7401B083263aDEF83:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xd7FD189F1652378f32dA3db7926e51a7b0344797:
+        "ERC20Bridge"
    }
```

```diff
    contract RollupProxy (0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      values.$admin:
-        "0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      values.$implementation.0:
-        "0x431cEb4EC80752304E7f19E72eb599074Cf5A202"
+        "eth:0x431cEb4EC80752304E7f19E72eb599074Cf5A202"
      values.$implementation.1:
-        "0x973Eb5A5993717A6b1C28Aa6D7b1dBF97a538e54"
+        "eth:0x973Eb5A5993717A6b1C28Aa6D7b1dBF97a538e54"
      values.$pastUpgrades.0.2.0:
-        "0x431cEb4EC80752304E7f19E72eb599074Cf5A202"
+        "eth:0x431cEb4EC80752304E7f19E72eb599074Cf5A202"
      values.$pastUpgrades.0.2.1:
-        "0x973Eb5A5993717A6b1C28Aa6D7b1dBF97a538e54"
+        "eth:0x973Eb5A5993717A6b1C28Aa6D7b1dBF97a538e54"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.challengeManager:
-        "0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
+        "eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
      values.inbox:
-        "0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
      values.loserStakeEscrow:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.outbox:
-        "0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+        "eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
      values.owner:
-        "0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      values.rollupEventInbox:
-        "0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "eth:0xf576102530749344D2f4C04D15C2B8609c7897ea"
      values.sequencerInbox:
-        "0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7"
+        "eth:0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7"
      values.validators.1:
-        "0x11f563dDbF266484Dd910A401A7e44299d80b1d5"
+        "eth:0x11f563dDbF266484Dd910A401A7e44299d80b1d5"
      values.validators.2:
-        "0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03"
+        "eth:0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03"
      values.validators.3:
-        "0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779"
+        "eth:0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779"
      values.validators.4:
-        "0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf"
+        "eth:0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf"
      values.validators.5:
-        "0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C"
+        "eth:0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C"
      values.validators.6:
-        "0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66"
+        "eth:0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66"
      values.validators.7:
-        "0xa017149a752BDd8723a09Cd6f40c388D38B8d202"
+        "eth:0xa017149a752BDd8723a09Cd6f40c388D38B8d202"
      values.validators.8:
-        "0xd1e56283216127E1F40A3752735C94A13d97bc92"
+        "eth:0xd1e56283216127E1F40A3752735C94A13d97bc92"
      values.validatorUtils:
-        "0x84eA2523b271029FFAeB58fc6E6F1435a280db44"
+        "eth:0x84eA2523b271029FFAeB58fc6E6F1435a280db44"
      values.validatorWalletCreator:
-        "0x0A5eC2286bB15893d5b8f320aAbc823B2186BA09"
+        "eth:0x0A5eC2286bB15893d5b8f320aAbc823B2186BA09"
      implementationNames.0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC:
-        "RollupProxy"
      implementationNames.0x431cEb4EC80752304E7f19E72eb599074Cf5A202:
-        "RollupAdminLogic"
      implementationNames.0x973Eb5A5993717A6b1C28Aa6D7b1dBF97a538e54:
-        "RollupUserLogic"
      implementationNames.eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC:
+        "RollupProxy"
      implementationNames.eth:0x431cEb4EC80752304E7f19E72eb599074Cf5A202:
+        "RollupAdminLogic"
      implementationNames.eth:0x973Eb5A5993717A6b1C28Aa6D7b1dBF97a538e54:
+        "RollupUserLogic"
    }
```

```diff
    EOA  (0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f) {
    +++ description: None
      address:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "eth:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
    }
```

```diff
    EOA  (0x3955A911411cfae01c8B6Fd0D57c08DfE4428e38) {
    +++ description: None
      address:
-        "0x3955A911411cfae01c8B6Fd0D57c08DfE4428e38"
+        "eth:0x3955A911411cfae01c8B6Fd0D57c08DfE4428e38"
    }
```

```diff
    EOA  (0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf) {
    +++ description: None
      address:
-        "0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf"
+        "eth:0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      address:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
      values.$members.1:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "eth:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.$members.2:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "eth:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.$members.3:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "eth:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.4:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "eth:0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.5:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "eth:0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
      values.$members.6:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "eth:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.7:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "eth:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.8:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "eth:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.9:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "eth:0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.10:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "eth:0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      implementationNames.0x4a4962275DF8C60a80d3a25faEc5AA7De116A746:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe) {
    +++ description: None
      address:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "eth:0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
    }
```

```diff
    EOA  (0x4ed0f98FB4c331e672653E832c55E0f9F402C228) {
    +++ description: None
      address:
-        "0x4ed0f98FB4c331e672653E832c55E0f9F402C228"
+        "eth:0x4ed0f98FB4c331e672653E832c55E0f9F402C228"
    }
```

```diff
    EOA  (0x50930d652266EF4127FA3A1906B7Cb9951076628) {
    +++ description: None
      address:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "eth:0x50930d652266EF4127FA3A1906B7Cb9951076628"
    }
```

```diff
    contract OneStepProver0 (0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482"
+        "eth:0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482"
      implementationNames.0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482:
-        "OneStepProver0"
      implementationNames.eth:0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482:
+        "OneStepProver0"
    }
```

```diff
    EOA  (0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C) {
    +++ description: None
      address:
-        "0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C"
+        "eth:0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C"
    }
```

```diff
    contract Outbox (0x7e4627bC114Fcd12ba912103279FD2858E644E71) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+        "eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0x1f24EDD5161f82588007f33B72b0b28e46cCE878"
+        "eth:0x1f24EDD5161f82588007f33B72b0b28e46cCE878"
      values.$pastUpgrades.0.2.0:
-        "0x1f24EDD5161f82588007f33B72b0b28e46cCE878"
+        "eth:0x1f24EDD5161f82588007f33B72b0b28e46cCE878"
      values.bridge:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      implementationNames.0x7e4627bC114Fcd12ba912103279FD2858E644E71:
-        "TransparentUpgradeableProxy"
      implementationNames.0x1f24EDD5161f82588007f33B72b0b28e46cCE878:
-        "ERC20Outbox"
      implementationNames.eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x1f24EDD5161f82588007f33B72b0b28e46cCE878:
+        "ERC20Outbox"
    }
```

```diff
    EOA  (0x81175155D85377C337d92f1FA52Da166C3A4E7Ac) {
    +++ description: None
      address:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract ValidatorUtils (0x84eA2523b271029FFAeB58fc6E6F1435a280db44) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0x84eA2523b271029FFAeB58fc6E6F1435a280db44"
+        "eth:0x84eA2523b271029FFAeB58fc6E6F1435a280db44"
      implementationNames.0x84eA2523b271029FFAeB58fc6E6F1435a280db44:
-        "ValidatorUtils"
      implementationNames.eth:0x84eA2523b271029FFAeB58fc6E6F1435a280db44:
+        "ValidatorUtils"
    }
```

```diff
    contract OneStepProverHostIo (0x856EA788977Bc771E8Ca87471baeC507A0f54771) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (eth:0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe) as source of truth for the DA referenced by the fault proof.
      address:
-        "0x856EA788977Bc771E8Ca87471baeC507A0f54771"
+        "eth:0x856EA788977Bc771E8Ca87471baeC507A0f54771"
      description:
-        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe) as source of truth for the DA referenced by the fault proof."
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (eth:0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe) as source of truth for the DA referenced by the fault proof."
      values.BLOBSTREAM:
-        "0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe"
+        "eth:0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe"
      implementationNames.0x856EA788977Bc771E8Ca87471baeC507A0f54771:
-        "OneStepProverHostIo"
      implementationNames.eth:0x856EA788977Bc771E8Ca87471baeC507A0f54771:
+        "OneStepProverHostIo"
    }
```

```diff
    EOA  (0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D) {
    +++ description: None
      address:
-        "0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D"
+        "eth:0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D"
    }
```

```diff
    contract SequencerInbox (0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50"
+        "eth:0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50"
      values.$pastUpgrades.0.2.0:
-        "0x46FaF6838Bbf770986f073348D41881D5e54Fb0F"
+        "eth:0x46FaF6838Bbf770986f073348D41881D5e54Fb0F"
      values.$pastUpgrades.1.2.0:
-        "0xaEd84B70Be8117112a5aa0d93a7fBff463A03b18"
+        "eth:0xaEd84B70Be8117112a5aa0d93a7fBff463A03b18"
      values.$pastUpgrades.2.2.0:
-        "0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50"
+        "eth:0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.batchPosters.0:
-        "0x17F187D978664C96ffD655996a45e085c403AD8b"
+        "eth:0x17F187D978664C96ffD655996a45e085c403AD8b"
      values.batchPosters.1:
-        "0x2E8C0869C173cC07c58186E9DeEA74314635b1E2"
+        "eth:0x2E8C0869C173cC07c58186E9DeEA74314635b1E2"
      values.batchPosters.2:
-        "0x4ed0f98FB4c331e672653E832c55E0f9F402C228"
+        "eth:0x4ed0f98FB4c331e672653E832c55E0f9F402C228"
      values.batchPosters.3:
-        "0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C"
+        "eth:0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C"
      values.batchPosters.4:
-        "0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D"
+        "eth:0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D"
      values.batchPosters.5:
-        "0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe"
+        "eth:0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe"
      values.batchPosters.6:
-        "0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e"
+        "eth:0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e"
      values.batchPosters.7:
-        "0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e"
+        "eth:0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e"
      values.batchPosters.8:
-        "0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36"
+        "eth:0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36"
      values.bridge:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.reader4844:
-        "0x58f9a83EF35a241bcAc7EC4fB6e7DBcE2A1D1125"
+        "eth:0x58f9a83EF35a241bcAc7EC4fB6e7DBcE2A1D1125"
      values.rollup:
-        "0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      implementationNames.0x85eC1b9138a8b9659A51e2b51bb0861901040b59:
-        "TransparentUpgradeableProxy"
      implementationNames.0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50:
-        "SequencerInbox"
      implementationNames.eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xC1fB0cCa6e751dEe25e3D537D309d336E8304d50:
+        "SequencerInbox"
    }
```

```diff
    EOA  (0x860e06Fe384D1A3340111e7D142E02642178c053) {
    +++ description: None
      address:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "eth:0x860e06Fe384D1A3340111e7D142E02642178c053"
    }
```

```diff
    contract ChallengeManager (0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
+        "eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0x531c78AA0e0126Cef52c2027AA026Aa6e2929194"
+        "eth:0x531c78AA0e0126Cef52c2027AA026Aa6e2929194"
      values.$pastUpgrades.0.2.0:
-        "0xDD9Dd7505a48c96D5De169Bec9573A5cc8e11A38"
+        "eth:0xDD9Dd7505a48c96D5De169Bec9573A5cc8e11A38"
      values.$pastUpgrades.1.2.0:
-        "0x531c78AA0e0126Cef52c2027AA026Aa6e2929194"
+        "eth:0x531c78AA0e0126Cef52c2027AA026Aa6e2929194"
      values.bridge:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.osp:
-        "0x0537c93dA3b1f8A525204165d1d93De0534c262f"
+        "eth:0x0537c93dA3b1f8A525204165d1d93De0534c262f"
      values.resultReceiver:
-        "0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      values.sequencerInbox:
-        "0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      implementationNames.0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6:
-        "TransparentUpgradeableProxy"
      implementationNames.0x531c78AA0e0126Cef52c2027AA026Aa6e2929194:
-        "ChallengeManager"
      implementationNames.eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x531c78AA0e0126Cef52c2027AA026Aa6e2929194:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C) {
    +++ description: None
      address:
-        "0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C"
+        "eth:0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C"
    }
```

```diff
    contract Inbox (0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0x81eEEbb902693A3a90948Fe0A661aedb35271054"
+        "eth:0x81eEEbb902693A3a90948Fe0A661aedb35271054"
      values.$pastUpgrades.0.2.0:
-        "0x85a77E293a81d4C35F304951e41378E5e43d1f53"
+        "eth:0x85a77E293a81d4C35F304951e41378E5e43d1f53"
      values.$pastUpgrades.1.2.0:
-        "0x6C051397fee2d79ccf92d1f3c5c6547fEBD838F4"
+        "eth:0x6C051397fee2d79ccf92d1f3c5c6547fEBD838F4"
      values.$pastUpgrades.2.2.0:
-        "0x81eEEbb902693A3a90948Fe0A661aedb35271054"
+        "eth:0x81eEEbb902693A3a90948Fe0A661aedb35271054"
      values.bridge:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.getProxyAdmin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.sequencerInbox:
-        "0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      implementationNames.0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D:
-        "TransparentUpgradeableProxy"
      implementationNames.0x81eEEbb902693A3a90948Fe0A661aedb35271054:
-        "ERC20Inbox"
      implementationNames.eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x81eEEbb902693A3a90948Fe0A661aedb35271054:
+        "ERC20Inbox"
    }
```

```diff
    EOA  (0x982056C3214C4fbf59Ef97Cf4Be5107b17cb4F75) {
    +++ description: None
      address:
-        "0x982056C3214C4fbf59Ef97Cf4Be5107b17cb4F75"
+        "eth:0x982056C3214C4fbf59Ef97Cf4Be5107b17cb4F75"
    }
```

```diff
    contract OneStepProverMath (0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5"
+        "eth:0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5"
      implementationNames.0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5:
-        "OneStepProverMath"
      implementationNames.eth:0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5:
+        "OneStepProverMath"
    }
```

```diff
    EOA  (0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66) {
    +++ description: None
      address:
-        "0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66"
+        "eth:0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66"
    }
```

```diff
    EOA  (0xa017149a752BDd8723a09Cd6f40c388D38B8d202) {
    +++ description: None
      address:
-        "0xa017149a752BDd8723a09Cd6f40c388D38B8d202"
+        "eth:0xa017149a752BDd8723a09Cd6f40c388D38B8d202"
    }
```

```diff
    EOA  (0xA0737fea60F0601A192E3d2c98865A883ab0bda2) {
    +++ description: None
      address:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "eth:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
    }
```

```diff
    EOA  (0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038) {
    +++ description: None
      address:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "eth:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
    }
```

```diff
    EOA  (0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4) {
    +++ description: None
      address:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "eth:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
    }
```

```diff
    EOA  (0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe) {
    +++ description: None
      address:
-        "0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe"
+        "eth:0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe"
    }
```

```diff
    contract ProxyAdmin (0xb90fe445014e74eA5aA7681291212bfEa37031CC) {
    +++ description: None
      address:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.owner:
-        "0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      implementationNames.0xb90fe445014e74eA5aA7681291212bfEa37031CC:
-        "ProxyAdmin"
      implementationNames.eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e) {
    +++ description: None
      address:
-        "0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e"
+        "eth:0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e"
    }
```

```diff
    EOA  (0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36) {
    +++ description: None
      address:
-        "0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36"
+        "eth:0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36"
    }
```

```diff
    contract OneStepProverMemory (0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe"
+        "eth:0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe"
      implementationNames.0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe:
-        "OneStepProverMemory"
      implementationNames.eth:0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe:
+        "OneStepProverMemory"
    }
```

```diff
    EOA  (0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e) {
    +++ description: None
      address:
-        "0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e"
+        "eth:0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e"
    }
```

```diff
    EOA  (0xd1e56283216127E1F40A3752735C94A13d97bc92) {
    +++ description: None
      address:
-        "0xd1e56283216127E1F40A3752735C94A13d97bc92"
+        "eth:0xd1e56283216127E1F40A3752735C94A13d97bc92"
    }
```

```diff
    contract UpgradeExecutor (0xd688dabDBb14D673898689135a23a174560c8C04) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0x011d8F10fbC20C14B453768253CdFF7EB5B96917"
+        "eth:0x011d8F10fbC20C14B453768253CdFF7EB5B96917"
      values.$pastUpgrades.0.2.0:
-        "0x011d8F10fbC20C14B453768253CdFF7EB5B96917"
+        "eth:0x011d8F10fbC20C14B453768253CdFF7EB5B96917"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.executors.0:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.0xd688dabDBb14D673898689135a23a174560c8C04:
-        "TransparentUpgradeableProxy"
      implementationNames.0x011d8F10fbC20C14B453768253CdFF7EB5B96917:
-        "UpgradeExecutor"
      implementationNames.eth:0xd688dabDBb14D673898689135a23a174560c8C04:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x011d8F10fbC20C14B453768253CdFF7EB5B96917:
+        "UpgradeExecutor"
    }
```

```diff
    contract ERC20Gateway (0xE2C902BC61296531e556962ffC81A082b82f5F28) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0xE2C902BC61296531e556962ffC81A082b82f5F28"
+        "eth:0xE2C902BC61296531e556962ffC81A082b82f5F28"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
+        "eth:0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
      values.$pastUpgrades.0.2.0:
-        "0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
+        "eth:0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
      values.counterpartGateway:
-        "0x3955A911411cfae01c8B6Fd0D57c08DfE4428e38"
+        "eth:0x3955A911411cfae01c8B6Fd0D57c08DfE4428e38"
      values.inbox:
-        "0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
      values.l2BeaconProxyFactory:
-        "0x982056C3214C4fbf59Ef97Cf4Be5107b17cb4F75"
+        "eth:0x982056C3214C4fbf59Ef97Cf4Be5107b17cb4F75"
      values.router:
-        "0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
+        "eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0xE2C902BC61296531e556962ffC81A082b82f5F28:
-        "TransparentUpgradeableProxy"
      implementationNames.0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848:
-        "L1OrbitERC20Gateway"
      implementationNames.eth:0xE2C902BC61296531e556962ffC81A082b82f5F28:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848:
+        "L1OrbitERC20Gateway"
    }
```

```diff
    EOA  (0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C) {
    +++ description: None
      address:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "eth:0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
    }
```

```diff
    EOA  (0xEFE6F45507C24Bb85Fa25d417fe7d43763b9dE3d) {
    +++ description: None
      address:
-        "0xEFE6F45507C24Bb85Fa25d417fe7d43763b9dE3d"
+        "eth:0xEFE6F45507C24Bb85Fa25d417fe7d43763b9dE3d"
    }
```

```diff
    EOA  (0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0) {
    +++ description: None
      address:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "eth:0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
    }
```

```diff
    EOA  (0xF3313C48BD8E17b823d5498D62F37019dFEA647D) {
    +++ description: None
      address:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "eth:0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
    }
```

```diff
    contract RollupEventInbox (0xf576102530749344D2f4C04D15C2B8609c7897ea) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "eth:0xf576102530749344D2f4C04D15C2B8609c7897ea"
      values.$admin:
-        "0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      values.$implementation:
-        "0xb0f031Cd10598c6b4C33FcE1675F26CF937091da"
+        "eth:0xb0f031Cd10598c6b4C33FcE1675F26CF937091da"
      values.$pastUpgrades.0.2.0:
-        "0xb0f031Cd10598c6b4C33FcE1675F26CF937091da"
+        "eth:0xb0f031Cd10598c6b4C33FcE1675F26CF937091da"
      values.bridge:
-        "0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      values.rollup:
-        "0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      implementationNames.0xf576102530749344D2f4C04D15C2B8609c7897ea:
-        "TransparentUpgradeableProxy"
      implementationNames.0xb0f031Cd10598c6b4C33FcE1675F26CF937091da:
-        "ERC20RollupEventInbox"
      implementationNames.eth:0xf576102530749344D2f4C04D15C2B8609c7897ea:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xb0f031Cd10598c6b4C33FcE1675F26CF937091da:
+        "ERC20RollupEventInbox"
    }
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x0537c93dA3b1f8A525204165d1d93De0534c262f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract Bridge (0x35381f63091926750F43b2A7401B083263aDEF83)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Outbox (0x7e4627bC114Fcd12ba912103279FD2858E644E71)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x84eA2523b271029FFAeB58fc6E6F1435a280db44)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x856EA788977Bc771E8Ca87471baeC507A0f54771)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (eth:0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe) as source of truth for the DA referenced by the fault proof.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0x85eC1b9138a8b9659A51e2b51bb0861901040b59)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract Inbox (0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xb90fe445014e74eA5aA7681291212bfEa37031CC)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xd688dabDBb14D673898689135a23a174560c8C04)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0xE2C902BC61296531e556962ffC81A082b82f5F28)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xf576102530749344D2f4C04D15C2B8609c7897ea)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

Generated with discovered.json: 0x2945411739de17ed8f5c423e93aa9fd822a21fdc

# Diff at Fri, 11 Jul 2025 12:30:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6f02976fdd9466dab085b947bf3c4d28ccef1010 block: 22744044
- current block number: 22895948

## Description

operator addresses removed.

## Watched changes

```diff
    contract RollupProxy (0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        2
+        3
      values.stakerCount:
-        2
+        1
      values.validators.5:
-        "0x8976384B54ecFeb9DEa150881008Ac43EFb27dE3"
    }
```

```diff
    contract SequencerInbox (0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosters.5:
-        "0x934653eC7C396f16069D6CDaC0960e699af14B3D"
      values.setIsBatchPosterCount:
-        2
+        3
    }
```

Generated with discovered.json: 0x0c551f90df90b9905ed6c1d1d907e060e9ba143f

# Diff at Fri, 04 Jul 2025 12:19:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22744044
- current block number: 22744044

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22744044 (main branch discovery), not current.

```diff
    EOA  (0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0x11f563dDbF266484Dd910A401A7e44299d80b1d5) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0x17F187D978664C96ffD655996a45e085c403AD8b) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0x2E8C0869C173cC07c58186E9DeEA74314635b1E2) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      receivedPermissions.1.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.1.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.1.from:
-        "ethereum:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
+        "eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
      receivedPermissions.2.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.2.from:
-        "ethereum:0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.3.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      receivedPermissions.4.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.4.from:
-        "ethereum:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+        "eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
      receivedPermissions.5.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.5.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      receivedPermissions.6.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.6.from:
-        "ethereum:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
+        "eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
      receivedPermissions.7.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.7.from:
-        "ethereum:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
      receivedPermissions.8.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.8.from:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.9.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.9.from:
-        "ethereum:0xE2C902BC61296531e556962ffC81A082b82f5F28"
+        "eth:0xE2C902BC61296531e556962ffC81A082b82f5F28"
      receivedPermissions.10.via.1.address:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      receivedPermissions.10.via.0.address:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      receivedPermissions.10.from:
-        "ethereum:0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "eth:0xf576102530749344D2f4C04D15C2B8609c7897ea"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
    }
```

```diff
    EOA  (0x4ed0f98FB4c331e672653E832c55E0f9F402C228) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0x8976384B54ecFeb9DEa150881008Ac43EFb27dE3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0x934653eC7C396f16069D6CDaC0960e699af14B3D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0xa017149a752BDd8723a09Cd6f40c388D38B8d202) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    EOA  (0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    contract ProxyAdmin (0xb90fe445014e74eA5aA7681291212bfEa37031CC) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
+        "eth:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x35381f63091926750F43b2A7401B083263aDEF83"
+        "eth:0x35381f63091926750F43b2A7401B083263aDEF83"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
+        "eth:0x7e4627bC114Fcd12ba912103279FD2858E644E71"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
+        "eth:0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
+        "eth:0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"
+        "eth:0xd688dabDBb14D673898689135a23a174560c8C04"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xE2C902BC61296531e556962ffC81A082b82f5F28"
+        "eth:0xE2C902BC61296531e556962ffC81A082b82f5F28"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "eth:0xf576102530749344D2f4C04D15C2B8609c7897ea"
    }
```

```diff
    EOA  (0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "eth:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
    }
```

```diff
    EOA  (0xd1e56283216127E1F40A3752735C94A13d97bc92) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

```diff
    contract UpgradeExecutor (0xd688dabDBb14D673898689135a23a174560c8C04) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
+        "eth:0xb90fe445014e74eA5aA7681291212bfEa37031CC"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
+        "eth:0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC"
    }
```

Generated with discovered.json: 0xc48a4cd264e2cda905e8b49a6ee122265ea6e05b

# Diff at Fri, 20 Jun 2025 06:57:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@70109db050355e01a50f54497c60fdd17bbdbc2d block: 22687092
- current block number: 22744044

## Description

Add 9 batchposters and validators (conduit).

## Watched changes

```diff
    contract RollupProxy (0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        1
+        2
      values.stakerCount:
-        1
+        2
      values.validators.9:
+        "0x006F5B7E2D58fb4E53DEdaB8802FCdf2a5441DC7"
      values.validators.8:
+        "0x8976384B54ecFeb9DEa150881008Ac43EFb27dE3"
      values.validators.7:
+        "0x8fbEf9f7554aec9CCf62b88D86aE1C91F1599F7C"
      values.validators.6:
+        "0x16C1D3b4aDB6f0F468FCE7b802cE5AA0A2B06d03"
      values.validators.5:
+        "0x401Ba2e5037e3d8D1c32E77Dfd371501618604Bf"
      values.validators.4:
+        "0xa017149a752BDd8723a09Cd6f40c388D38B8d202"
      values.validators.3:
+        "0x9DFaA1770bcE35EaB6a163D3cDE6cA1F3Ff7eA66"
      values.validators.2:
+        "0xd1e56283216127E1F40A3752735C94A13d97bc92"
      values.validators.1:
+        "0x11f563dDbF266484Dd910A401A7e44299d80b1d5"
      values.validators.0:
-        "0x8976384B54ecFeb9DEa150881008Ac43EFb27dE3"
+        "0x33Bf8bF5aF3579D0E2305302409A5b6b4173c779"
    }
```

```diff
    contract SequencerInbox (0x85eC1b9138a8b9659A51e2b51bb0861901040b59) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosters.9:
+        "0x85e70D857F6Fad7AD4ffc3fC95FD0fd8C396A09D"
      values.batchPosters.8:
+        "0x4ed0f98FB4c331e672653E832c55E0f9F402C228"
      values.batchPosters.7:
+        "0x74a0d46BA4F69cAB77A459f8B12dc531c7DaBf3C"
      values.batchPosters.6:
+        "0xb9B2AeAe8D160a5bF9cb7FE7B2c8B58c0293FD5e"
      values.batchPosters.5:
+        "0x934653eC7C396f16069D6CDaC0960e699af14B3D"
      values.batchPosters.4:
+        "0x2E8C0869C173cC07c58186E9DeEA74314635b1E2"
      values.batchPosters.3:
+        "0xCEEAEC6b7e010fE1Ac253Ebd6f93eEBF9249Cd7e"
      values.batchPosters.2:
+        "0xA4f98Ac0E083C79BAB53A3895082e8a4fbf12CDe"
      values.batchPosters.1:
+        "0xc7ef93FE91D4658bb422B11C5f8Ae17ae3B86D36"
      values.batchPosters.0:
-        "0x934653eC7C396f16069D6CDaC0960e699af14B3D"
+        "0x17F187D978664C96ffD655996a45e085c403AD8b"
      values.setIsBatchPosterCount:
-        1
+        2
    }
```

Generated with discovered.json: 0xbc8bf251ce2690c59ab7f06357cd5053ae8730d0

# Diff at Wed, 18 Jun 2025 12:23:41 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22687092
- current block number: 22687092

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22687092 (main branch discovery), not current.

```diff
    contract RollupProxy (0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x419e9c1bdbdc3d01d1f35383068eb30fe6265f07

# Diff at Thu, 12 Jun 2025 14:57:53 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@707672ae07dec8237e8d9167089f62214e63e78c block: 22687092
- current block number: 22687092

## Description

Added ERC20 gateway.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22687092 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59","role":"admin","via":[{"address":"ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"},{"address":"ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0xf576102530749344D2f4C04D15C2B8609c7897ea","role":"admin","via":[{"address":"ethereum:0xb90fe445014e74eA5aA7681291212bfEa37031CC"},{"address":"ethereum:0xd688dabDBb14D673898689135a23a174560c8C04"}]}
      receivedPermissions.8.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "ethereum:0x35381f63091926750F43b2A7401B083263aDEF83"
      receivedPermissions.7.from:
-        "ethereum:0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "ethereum:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
      receivedPermissions.6.from:
-        "ethereum:0x35381f63091926750F43b2A7401B083263aDEF83"
+        "ethereum:0xE2C902BC61296531e556962ffC81A082b82f5F28"
    }
```

```diff
    contract ProxyAdmin (0xb90fe445014e74eA5aA7681291212bfEa37031CC) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"ethereum:0xf576102530749344D2f4C04D15C2B8609c7897ea","role":"admin"}
      directlyReceivedPermissions.6.from:
-        "ethereum:0x85eC1b9138a8b9659A51e2b51bb0861901040b59"
+        "ethereum:0x35381f63091926750F43b2A7401B083263aDEF83"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xf576102530749344D2f4C04D15C2B8609c7897ea"
+        "ethereum:0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x35381f63091926750F43b2A7401B083263aDEF83"
+        "ethereum:0xE2C902BC61296531e556962ffC81A082b82f5F28"
    }
```

```diff
+   Status: CREATED
    contract GatewayRouter (0x17551CBD1ed02768b00D5Bd198c2D86a4c7ee43d)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0xE2C902BC61296531e556962ffC81A082b82f5F28)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

Generated with discovered.json: 0x24ece6c1daee9d67f101f3d207a9de23743165f9

# Diff at Thu, 12 Jun 2025 08:03:20 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- current block number: 22687092

## Description

Initial discovery.

## Initial discovery

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x0537c93dA3b1f8A525204165d1d93De0534c262f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Bridge (0x35381f63091926750F43b2A7401B083263aDEF83)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x35c60Cc77b0A8bf6F938B11bd3E9D319a876c2aC)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x6982e35C878cD2b5aF8Dcf06f33c4EfB01D6f482)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Outbox (0x7e4627bC114Fcd12ba912103279FD2858E644E71)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x84eA2523b271029FFAeB58fc6E6F1435a280db44)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x856EA788977Bc771E8Ca87471baeC507A0f54771)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (0x7Cf3876F681Dbb6EdA8f6FfC45D66B996Df08fAe) as source of truth for the DA referenced by the fault proof.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0x85eC1b9138a8b9659A51e2b51bb0861901040b59)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x8c66A25752e70D6BD6b4090D2E31ca37cf77caE6)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract Inbox (0x943fc691242291B74B105e8D19bd9E5DC2fcBa1D)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x9c40D14A2FC3f0A2f5fe804436f8e312224472C5)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xb90fe445014e74eA5aA7681291212bfEa37031CC)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xcaBf38d8eADdE0BC6C91655242AFB4Da92a63FCe)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xd688dabDBb14D673898689135a23a174560c8C04)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xf576102530749344D2f4C04D15C2B8609c7897ea)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

